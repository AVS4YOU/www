#!/usr/bin/env node
// Checks what build.mjs has made, without the network: the files against what the "Design System" type takes, every card
// at its width, and the page index.html from disk. With --shots it also writes a picture of every card to tools/out/shots
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright-core";
import { visit } from "./lib/browser.mjs";
import { CLIENT, OUT, PROJECT } from "./lib/paths.mjs";
import { frameOf } from "./lib/viewer.mjs";

const cards = JSON.parse(fs.readFileSync(path.join(OUT, "cards.json"), "utf8"));
const shots = process.argv.includes("--shots") && path.join(OUT, "shots");
if (shots) { fs.rmSync(shots, { recursive: true, force: true }); fs.mkdirSync(shots, { recursive: true }); }
const problems = [];

// 1. The files
const read = file => fs.readFileSync(path.join(PROJECT, file), "utf8");
const index = JSON.parse(read("design-system.json"));
const tokens = JSON.parse(read("tokens.json"));
const folders = fs.readdirSync(path.join(PROJECT, "components"), { withFileTypes: true }).filter(entry => entry.isDirectory() && entry.name !== "lib").map(entry => entry.name);
for (const name of folders) {
  if (!/^[A-Za-z_]\w*$/.test(name)) problems.push(`${name}: not a name of a component`);
  const preview = read(`components/${name}/preview.html`);
  if (!/^<!-- @dsCard [^\n]*height=\d+[^\n]* -->\n/.test(preview)) problems.push(`${name}: the first line is not a card`);
  if (/<(iframe|frame|object|embed|portal|noscript)\b/i.test(preview)) problems.push(`${name}: a tag that a preview may not have`);
  if (/(src|href)="?https?:/i.test(preview)) problems.push(`${name}: an address of the network`);
  if (name !== "Cover" && !fs.existsSync(path.join(PROJECT, "components", name, "README.md"))) problems.push(`${name}: no README`);
}
for (const file of ["components/bundle.js", ...index.libraries.map(library => library.file)]) if (/<\/script|<!--/i.test(read(file))) problems.push(`${file}: </script or <!-- inside`);
const styles = read("components/bundle.css");
if (/<\/style/i.test(styles)) problems.push("bundle.css: </style inside");
if (/url\(["']?https?:|@import/i.test(styles)) problems.push("bundle.css: loads from the network");
for (const [family, { tokens: list }] of Object.entries(tokens).filter(([, value]) => Array.isArray(value?.tokens))) {
  if (list.length > 60) problems.push(`tokens.json: ${family} has ${list.length} tokens, the limit is 60`);
  for (const token of list) if (!token.usage || token.usage.length > 1000) problems.push(`tokens.json: ${token.name}: the note is empty or too long`);
}
const files = fs.readdirSync(PROJECT, { recursive: true, withFileTypes: true }).filter(entry => entry.isFile()).length;
if (files > 4080) problems.push(`${files} files, the limit is 4080`);

// 2. The cards hold every story of Client/stories
const folder = path.join(CLIENT, "stories");
const exported = fs.readdirSync(folder).filter(file => /\.stories\.jsx?$/.test(file)).reduce((sum, file) => sum + [...fs.readFileSync(path.join(folder, file), "utf8").matchAll(/^export const \w+/gm)].length, 0);
const drawn = cards.reduce((sum, card) => sum + card.stories.length, 0);
if (exported !== drawn) problems.push(`${exported} stories in Client/stories, ${drawn} on the cards`);

// 3. Every card in Chrome, in a window as high as the card, so nothing waits to be scrolled to
const checkCards = async () => {
  const jobs = cards.map(card => ({ ...card, file: frameOf(card.name), height: Math.max(600, Number(/height=(\d+)/.exec(read(`components/${card.name}/preview.html`))[1])) }));
  const results = await visit(jobs, async (page, frame, job) => {
    const seen = await frame.evaluate(() => {
      const drawnIn = canvas => [...canvas.querySelectorAll("*")].some(node => { const box = node.getBoundingClientRect(); return box.width > 1 && box.height > 1; });
      const stories = [...document.querySelectorAll(".ds-story")];
      return {
        stories: stories.map(story => story.dataset.story),
        empty: stories.filter(story => !drawnIn(story.querySelector(".ds-canvas"))).map(story => story.dataset.story),
        broken: [...document.images].filter(image => image.complete && image.getAttribute("src") && !image.naturalWidth).map(image => image.getAttribute("src").slice(0, 80)),
        wide: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        cut: stories.filter(story => { const canvas = story.querySelector(".ds-canvas-padded"); return canvas?.querySelector("table") && canvas.scrollWidth > canvas.clientWidth + 1; }).map(story => story.dataset.story),
        font: [...document.fonts].some(font => /Open Sans/.test(font.family) && font.status === "loaded"),
      };
    });
    if (shots) await page.screenshot({ path: path.join(shots, `${job.name}.png`) });
    return seen;
  });
  for (const { name, stories, seen, problems: found } of results) {
    for (const problem of found) problems.push(`${name}: ${problem}`);
    if (!seen) continue;
    const missing = stories.filter(story => !seen.stories.includes(story));
    if (missing.length) problems.push(`${name}: not drawn: ${missing.join(", ")}`);
    if (seen.empty.length) problems.push(`${name}: empty: ${seen.empty.join(", ")}`);
    if (seen.broken.length) problems.push(`${name}: pictures do not open: ${[...new Set(seen.broken)].join(", ")}`);
    if (seen.wide > 0) problems.push(`${name}: ${seen.wide}px wider than its window`);
    if (seen.cut.length) problems.push(`${name}: cut off at the right: ${seen.cut.join(", ")}`);
    if (!seen.font && name !== "Cover") problems.push(`${name}: Open Sans is not loaded`);
  }
};

// 4. The page to look at, from disk
const checkViewer = async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
  page.on("pageerror", error => problems.push(`index.html: ${String(error).slice(0, 200)}`));
  page.on("console", message => { if (message.type() === "error") problems.push(`index.html: ${message.text().slice(0, 200)}`); });
  page.on("request", request => { if (/^(https?|wss?):/.test(request.url())) problems.push(`index.html: network: ${request.url()}`); });
  await page.goto(pathToFileURL(path.join(OUT, "index.html")).href);
  // The cards load when they are scrolled to: look at a few
  for (const name of ["Button", "Header", "SupportForm"]) {
    await page.locator(`#${name}`).scrollIntoViewIfNeeded();
    await page.frameLocator(`#${name} iframe`).locator("html[data-ready]").waitFor({ state: "attached", timeout: 15000 }).catch(() => problems.push(`index.html: ${name} is not drawn`));
  }
  const frames = await page.locator("iframe").count();
  if (frames !== cards.length) problems.push(`index.html: ${frames} cards of ${cards.length}`);
  const pictures = await page.evaluate(async () => {
    const all = [...document.images];
    for (const image of all) image.loading = "eager";
    await Promise.all(all.map(image => image.decode().catch(() => {})));
    return all.filter(image => !image.naturalWidth).map(image => image.src);
  });
  if (pictures.length) problems.push(`index.html: pictures do not open: ${pictures.join(", ")}`);
  if (shots) { await page.evaluate(() => window.scrollTo(0, 0)); await page.screenshot({ path: path.join(shots, "_index.png") }); }
  await browser.close();
};

await Promise.all([checkCards(), checkViewer()]);
for (const problem of problems) console.error(problem);
const widths = Object.entries(Object.groupBy(cards, card => card.width)).map(([width, list]) => `${list.length} at ${width}px`).join(", ");
console.log(`${cards.length} cards (${widths}), ${drawn} stories, ${files} files, ${(performance.now() / 1000).toFixed(0)} s`);
console.log(problems.length ? `${problems.length} problems` : "OK: every card is drawn, no console errors, no network requests");
process.exitCode = problems.length ? 1 : 0;
