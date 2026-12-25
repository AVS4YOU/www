#!/usr/bin/env node
// "Was / is": every item of an earlier version (its files in tools/out/was) against project/. Writes tools/out/INVENTORY.md (what
// the earlier version holds) and tools/out/WAS-IS.md. An item that is not carried over as it was needs a reason in
// texts/changes.json; without one it is reported as missing and the exit code is 1
import fs from "node:fs";
import path from "node:path";
import { HERE, OUT, PROJECT } from "./lib/paths.mjs";

const WAS = path.join(OUT, "was");
const read = (folder, file) => fs.readFileSync(path.join(folder, file), "utf8").replaceAll("\r\n", "\n");
const json = (folder, file) => JSON.parse(read(folder, file));
const texts = file => json(path.join(HERE, "texts"), file);

// { "why": [the first letters of the names of the items] }; a longer beginning goes before a shorter one
const reasons = Object.entries(texts("changes.json")).flatMap(([why, keys]) => keys.map(key => ({ key, why }))).sort((a, b) => b.key.length - a.key.length);
const examples = texts("was-examples.json");
const cards = json(OUT, "cards.json");
const renamed = new Map(fs.readdirSync(path.join(HERE, "texts/components")).map(file => [/^was: (.+)$/m.exec(read(path.join(HERE, "texts/components"), file))?.[1], path.basename(file, ".md")]));
const groups = [];
const used = new Set();
const section = name => { const items = []; groups.push({ name, items }); return items; };
// The old names of the components in a text, replaced by the names of the code
const rename = text => text.replace(/\b[A-Z][A-Za-z]+\b/g, word => renamed.get(word) ?? word);
const plain = text => text.replace(/\s+/g, " ").toLowerCase();
// What the new README says in another place: the file is in "In code", and the classes avs-* are gone with the drawings
const withoutPlaces = text => rename(text).replace(/^\*\*Source\.\*\*[^:]*:\s*/, "").replace(/ \| `avs-[^|]*\|/, " |").replace(" | Class |", " |").replace(/ \(`avs-[^)]*\)/, "").trim();
// key names the item in changes.json; easy is a reason that the comparison finds by itself
const add = (items, key, was, same, now = "", easy = "") => {
  const found = reasons.find(reason => key.startsWith(reason.key));
  const why = same ? "" : easy || (found?.why ?? "");
  if (why && !easy) used.add(found.key);
  items.push({ key, was, now, state: same ? "equal" : why ? "changed" : "missing", why });
};

// Tokens. rgba(0,0,0,0.4) and #00000066 are one colour, "0" and "0px" one length
const colourOf = value => value.replace(/\s+/g, "").replace(/rgba\((\d+),(\d+),(\d+),([\d.]+)\)/g, (all, r, g, b, a) => "#" + [r, g, b, a * 255].map(part => Math.round(part).toString(16).padStart(2, "0")).join("")).replace(/(?<![\w.#])0px/g, "0").replace(/(24px|12px|7px)0(?=#)/, "$1").toLowerCase();
const before = json(WAS, "tokens.json");
const after = json(PROJECT, "tokens.json");
for (const [family, value] of Object.entries(before)) {
  if (!Array.isArray(value?.tokens)) continue;
  const items = section(`Tokens: ${family}`);
  for (const token of value.tokens) {
    const now = after[family].tokens.find(one => one.name === token.name);
    const values = now && colourOf(now.value) === colourOf(token.value);
    const easy = !values ? "" : now.usage.startsWith(token.usage) ? "The same value, written as in tokens.scss" : now.usage.startsWith(rename(token.usage)) ? "A component has its name of the code" : "";
    add(items, token.name, `${token.value}. ${token.usage}`, now && now.value === token.value && now.usage.startsWith(token.usage), now ? `${now.value}. ${now.usage}` : "", easy);
  }
}
const type = section("Tokens: type");
for (const [name, value] of Object.entries(before.type.families)) add(type, `family ${name}`, value, after.type.families[name] === value, after.type.families[name]);
for (const group of before.type.groups) for (const style of group.styles) {
  const now = after.type.groups.find(one => one.name === group.name)?.styles.find(one => one.name === style.name);
  add(type, `style ${style.name}`, JSON.stringify(style), JSON.stringify(now) === JSON.stringify(style), JSON.stringify(now));
}

// Texts, part by part: a paragraph, a point of a list, a row of a table, a sentence of a paragraph
const partsOf = text => text.split("\n").flatMap(line => (/^\s*(\||#|```)/.test(line) ? [line] : line.split(/(?<=[.:!?])\s+(?=[A-Z*`])/))).map(part => part.replace(/^\s*([-*]|\d+\.)\s+/, "").trim()).filter(part => part && !/^\|[-|: ]+\|$/.test(part));
// Every text of the new version, for what moved from one README to another
const everywhere = fs.readdirSync(PROJECT, { recursive: true }).filter(file => file.endsWith(".md")).map(file => [file, plain(read(PROJECT, file))]);
const movedTo = part => part.length > 20 && everywhere.find(([, text]) => text.includes(plain(withoutPlaces(part))))?.[0].replaceAll("\\", "/");
const compareText = (name, key, old, now) => {
  const items = section(name);
  const all = plain(now);
  partsOf(old).forEach(part => add(items, `${key}: ${part.slice(0, 60)}`, part, all.includes(plain(part)), "", all.includes(plain(rename(part))) ? "A component has its name of the code" : all.includes(plain(withoutPlaces(part))) ? "The same text; the file is named under \"In code\", and the classes avs-* went with the drawings" : movedTo(part) ? `Moved to ${movedTo(part)}` : ""));
};
for (const file of ["README.md", "page-composition.md", "figma-diff.md"]) compareText(`Section ${file}`, file, read(WAS, file), read(PROJECT, file));

// Components: the card, the examples of the preview, the text
const list = section("Components");
const shown = section("Examples in the previews");
for (const name of fs.readdirSync(path.join(WAS, "components"), { withFileTypes: true }).filter(entry => entry.isDirectory()).map(entry => entry.name)) {
  const now = renamed.get(name) ?? name;
  const card = cards.find(one => one.name === now);
  add(list, name, /subtitle="([^"]*)"/.exec(read(WAS, `components/${name}/preview.html`))?.[1] ?? "", Boolean(card), now === name ? "" : `now \`${now}\``);
  if (!examples[name]) add(shown, `${name}: examples`, "not listed in texts/was-examples.json", false);
  for (const [what, place] of Object.entries(examples[name] ?? {})) {
    const [where, story] = place.split("/");
    add(shown, `${name}: ${what}`, what, cards.some(one => one.name === where && (!story || one.stories.includes(story))), `\`${where}\`${story ? `, ${story}` : ""}`);
  }
  if (fs.existsSync(path.join(WAS, "components", name, "README.md"))) compareText(`Text of ${name}`, name, read(WAS, `components/${name}/README.md`), read(PROJECT, `components/${now}/README.md`));
}

// Assets: from the index, because the files themselves were not downloaded
const assets = section("Assets");
for (const [name, group] of Object.entries(json(WAS, "design-system.json").assetGroups)) {
  for (const file of group.order ?? Object.keys(group.files)) {
    const place = path.join(PROJECT, "assets", name, file);
    const size = group.files[file]?.size;
    const now = fs.existsSync(place) ? fs.statSync(place).size : 0;
    add(assets, `${name}/${file}`, `${size} bytes`, now > 0 && (!size || now === size), now ? `${now} bytes` : "", now > 0 && file.endsWith(".svg") ? "The file as it is in the repository; the markup differs by some bytes" : "");
  }
  compareText(`Text of the assets ${name}`, `assets ${name}`, read(WAS, `assets/${name}/README.md`), read(PROJECT, `assets/${name}/README.md`));
}

// What is new
const oldNames = new Set(fs.readdirSync(path.join(WAS, "components")).map(name => renamed.get(name) ?? name));
const mains = cards.filter(card => !/(Phone|Tablet|Laptop)$/.test(card.name) || !cards.some(one => one.name === card.name.replace(/(Phone|Tablet|Laptop)$/, "")));
const added = [
  `Components and pages: ${mains.filter(card => !oldNames.has(card.name)).map(card => `\`${card.name}\``).join(", ")}`,
  `Cards for narrow screens: ${cards.length - mains.length}`,
  `Live examples: ${cards.reduce((sum, card) => sum + card.stories.length, 0)}`,
  ...Object.entries(after).filter(([, value]) => Array.isArray(value?.tokens)).map(([family, value]) => { const fresh = value.tokens.filter(token => !before[family]?.tokens?.some(one => one.name === token.name)); return `Tokens, ${family}: ${fresh.length}${fresh.length ? ` (${fresh.map(token => token.name).join(", ")})` : ""}`; }),
  `Text styles: ${after.type.groups.flatMap(group => group.styles).filter(style => !before.type.groups.some(group => group.styles.some(one => one.name === style.name))).map(style => style.name).join(", ")}`,
  `Font files: ${after.type.fonts.map(font => font.file).join(", ")}`,
  ...fs.readdirSync(path.join(PROJECT, "assets")).map(name => { const old = json(WAS, "design-system.json").assetGroups[name]; const files = fs.readdirSync(path.join(PROJECT, "assets", name)).filter(file => file !== "README.md"); return `Assets, ${name}: ${files.filter(file => !(old?.order ?? []).includes(file)).length} new of ${files.length}`; }),
];

const stale = reasons.map(reason => reason.key).filter(key => !used.has(key));
const count = state => groups.reduce((sum, group) => sum + group.items.filter(item => item.state === state).length, 0);
const cell = text => String(text ?? "").replaceAll("|", "\\|").replaceAll("\n", " ");
const total = groups.reduce((sum, group) => sum + group.items.length, 0);
fs.writeFileSync(path.join(OUT, "INVENTORY.md"), `# What the earlier version holds\n\n${total} items.\n\n${groups.map(group => `## ${group.name} (${group.items.length})\n\n${group.items.map(item => `- ${group.name.startsWith("Text of") || group.name.startsWith("Section ") ? "" : `**${item.key}** — `}${item.was}`).join("\n")}`).join("\n\n")}\n`);
fs.writeFileSync(path.join(OUT, "WAS-IS.md"), `# Was / is\n\n| | Items | Equal | Changed | Missing |\n|---|---|---|---|---|\n${groups.map(({ name, items }) => `| ${name} | ${items.length} | ${["equal", "changed", "missing"].map(state => items.filter(item => item.state === state).length).join(" | ")} |`).join("\n")}\n| **All** | ${total} | ${count("equal")} | ${count("changed")} | ${count("missing")} |\n\n${[["Missing", "missing"], ["Changed", "changed"]].map(([title, state]) => `## ${title}\n\n${count(state) ? `| Where | Was | Is | Why |\n|---|---|---|---|\n${groups.flatMap(group => group.items.filter(item => item.state === state).map(item => `| ${group.name} | ${cell(item.was)} | ${cell(item.now)} | ${cell(item.why)} |`)).join("\n")}` : "Nothing."}`).join("\n\n")}\n\n## New\n\n${added.map(line => `- ${line}`).join("\n")}\n`);

if (process.argv.includes("--missing")) for (const group of groups) for (const item of group.items) if (item.state === "missing") console.log(`${item.key}\n    was: ${item.was}${item.now ? `\n    is:  ${item.now}` : ""}`);
if (stale.length) console.error(`texts/changes.json: no longer needed:\n  ${stale.join("\n  ")}`);
console.log(`${total} items: ${count("equal")} equal, ${count("changed")} changed, ${count("missing")} missing`);
process.exitCode = count("missing") || stale.length ? 1 : 0;
