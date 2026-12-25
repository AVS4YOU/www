#!/usr/bin/env node
// Builds the files of the design system into project/ and a page to look at them, tools/out/index.html. It publishes
// nothing. How it works and what may be changed where: CONTRACT.md
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { writeAssets } from "./lib/assets.mjs";
import { visit } from "./lib/browser.mjs";
import { makeBundle, NAMESPACE, PICTURES_GLOBAL } from "./lib/bundle.mjs";
import { CLIENT, HERE, OUT, PROJECT } from "./lib/paths.mjs";
import { makeReadmes, makeTypes } from "./lib/readme.mjs";
import { cardsOf, readStories, widthOf } from "./lib/stories.mjs";
import { writeTokens } from "./lib/tokens.mjs";
import { frameOf, writeFrames, writeViewer } from "./lib/viewer.mjs";

const TITLE = "AVS4You — дизайн-система";
// What the page of the artifact takes, in bytes
const LIMITS = { "components/bundle.js": 6e6, "components/bundle.css": 2e6, "components/index.d.ts": 1.5e6, library: 2e6, readme: 64e3, preview: 256e3, section: 200e3 };
const HEIGHT = { least: 40, most: 4000 };
const DRAWINGS = "Drawings, not in the code";

const write = (file, text) => {
  const limit = LIMITS[file] ?? (file.includes("/lib/") ? LIMITS.library : file.startsWith("components/") ? (file.endsWith(".md") ? LIMITS.readme : LIMITS.preview) : LIMITS.section);
  const size = Buffer.byteLength(text);
  if (size > limit) throw new Error(`${file}: ${size} bytes, the limit is ${limit}`);
  fs.mkdirSync(path.dirname(path.join(PROJECT, file)), { recursive: true });
  fs.writeFileSync(path.join(PROJECT, file), text);
};
const step = text => console.log(`${((performance.now()) / 1000).toFixed(1).padStart(5)} s  ${text}`);

step("styles and pictures of the site");
for (const script of ["build-css.js", "build-pictures.js"]) execFileSync(process.execPath, [path.join(CLIENT, "scripts", script)], { cwd: CLIENT, stdio: ["ignore", "ignore", "inherit"] });
fs.rmSync(PROJECT, { recursive: true, force: true });

const cards = cardsOf(readStories());
const { tokens, all, frameCss } = writeTokens(TITLE);
const assets = writeAssets();
const { readmes, texts } = makeReadmes(cards, all);

step(`${cards.length} cards: compiling the components`);
const bundle = await makeBundle(cards);
const components = cards.map(({ name }) => ({ name }));
const mockups = fs.readdirSync(path.join(HERE, "texts/mockups"), { withFileTypes: true }).filter(entry => entry.isDirectory()).map(entry => entry.name);
const text = file => fs.readFileSync(path.join(HERE, "texts", file), "utf8").replaceAll("\r\n", "\n");
write("components/bundle.js", `/* @ds-bundle: ${JSON.stringify({ format: 4, namespace: NAMESPACE, components })} */\n${bundle.js}`);
write("components/bundle.css", `${bundle.css}\n${text("mockups/mockups.css")}`);
write("components/index.d.ts", makeTypes(cards));
const libraries = bundle.libraries.map((code, i) => ({ name: `pictures-${i + 1}`, version: "1.0.0", global: PICTURES_GLOBAL, file: `components/lib/pictures-${i + 1}.js`, code }));
for (const { file, code } of libraries) write(file, code);

const attribute = value => value.replaceAll('"', "'").replace(/\s+/g, " ");
const previewOf = (card, height) => `<!-- @dsCard group="${attribute(card.entry.group)}" height=${height} width=${widthOf(card)} subtitle="${attribute(texts.get(card.main).summary)}" -->
<!doctype html>
<html><head><meta charset="utf-8"><style>html,body{margin:0;background:#fff}</style></head>
<body><div id="root"></div><script>${NAMESPACE}.show(document.getElementById("root"), ${JSON.stringify(card.name)})</script></body></html>
`;
for (const card of cards) {
  write(`components/${card.name}/README.md`, readmes.get(card.name));
  write(`components/${card.name}/preview.html`, previewOf(card, HEIGHT.most));
}
for (const name of mockups) {
  write(`components/${name}/README.md`, text(`mockups/${name}/README.md`));
  write(`components/${name}/preview.html`, text(`mockups/${name}/preview.html`).replace(/group="[^"]*"/, `group="${DRAWINGS}"`));
}
write("components/Cover/preview.html", text("cover.html"));

// The sections: CONTRACT.md is the brand book
const groupNames = [...new Set(cards.map(card => card.entry.group))];
const mainsOf = group => cards.filter(card => card.entry.group === group && card.name === card.main).map(card => card.name);
const stories = cards.reduce((sum, card) => sum + card.stories.length, 0);
const fill = {
  "{{numbers}}": `${tokens.color.tokens.length} colours and ${all.length - tokens.color.tokens.length} other tokens, ${cards.filter(card => card.name === card.main).length} components and pages with ${stories} live examples, three drawings, a brand book, a page guide, a Figma comparison, ${assets.reduce((sum, group) => sum + group.names.length, 0)} logos, icons and pictures.`,
  "{{groups}}": `| Group | Components |\n|---|---|\n${groupNames.map(group => `| ${group} | ${mainsOf(group).join(", ")} |`).join("\n")}\n| ${DRAWINGS} | ${mockups.join(", ")} |`,
};
const sections = ["README.md", "page-composition.md", "figma-diff.md"].map(file => {
  const content = Object.entries(fill).reduce((done, [mark, value]) => done.replace(mark, () => value), text(`sections/${file}`));
  write(file, content);
  return { id: `section-${path.basename(file, ".md")}`, title: /^# (.+)/m.exec(content)[1], text: content };
});

step("measuring the cards in Chrome");
const names = [...cards.map(card => card.name), ...mockups, "Cover"];
writeFrames(names, libraries.map(library => library.file), frameCss);
const measured = await visit(cards.map(card => ({ name: card.name, file: frameOf(card.name), width: widthOf(card), live: true })), (page, frame) => frame.evaluate(() => Math.ceil(document.getElementById("root").getBoundingClientRect().height)));
const failed = measured.filter(({ seen, problems }) => !seen || problems.length);
for (const { name, problems } of failed) console.error(`${name}: ${problems.join(" | ") || "nothing is drawn"}`);
const heights = new Map(measured.map(({ name, seen }) => [name, Math.min(HEIGHT.most, Math.max(HEIGHT.least, seen || 0))]));
for (const card of cards) write(`components/${card.name}/preview.html`, previewOf(card, heights.get(card.name)));

// The index. A picture gets its "blob" when it is uploaded, so the records of the files are filled in when the owner publishes
write("design-system.json", `${JSON.stringify({
  v: 3,
  layout: "files",
  title: TITLE,
  namespace: NAMESPACE,
  libraries: libraries.map(({ code, ...library }) => library),
  sections: {},
  groups: assets.map(group => group.name),
  assetGroups: Object.fromEntries(assets.map(({ name, tile, names: order }) => [name, { name, tile, order, files: {} }])),
  blobs: {},
}, null, 1)}\n`);

const sizeOf = name => { const [, height] = /height=(\d+)/.exec(fs.readFileSync(path.join(PROJECT, "components", name, "preview.html"), "utf8")); return Number(height); };
writeViewer({
  title: TITLE,
  tokens,
  sections,
  assets,
  groups: [
    ...groupNames.map(group => ({ name: group, cards: cards.filter(card => card.entry.group === group).map(card => ({ name: card.name, width: widthOf(card), height: heights.get(card.name), readme: readmes.get(card.name) })) })),
    { name: DRAWINGS, cards: mockups.map(name => ({ name, width: 960, height: sizeOf(name), readme: text(`mockups/${name}/README.md`) })) },
    { name: "Cover", cards: [{ name: "Cover", width: 960, height: sizeOf("Cover"), readme: "" }] },
  ],
});
fs.writeFileSync(path.join(OUT, "cards.json"), JSON.stringify([...cards.map(card => ({ name: card.name, width: widthOf(card), stories: card.stories.map(story => story.name), live: true })), ...[...mockups, "Cover"].map(name => ({ name, width: 960, stories: [], live: false }))], null, 1));

step(`bundle.js ${(bundle.js.length / 1e6).toFixed(1)} MB, bundle.css ${(bundle.css.length / 1e6).toFixed(1)} MB, pictures ${(bundle.libraries.join("").length / 1e6).toFixed(1)} MB; ${JSON.stringify(bundle.numbers)}`);
if (failed.length) { console.error(`${failed.length} cards with problems`); process.exitCode = 1; } else step(`done: ${path.relative(process.cwd(), path.join(OUT, "index.html"))}`);
