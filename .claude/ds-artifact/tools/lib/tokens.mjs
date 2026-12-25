// project/tokens.json and tokens.css from src/styles/tokens.scss, with the notes of texts/token-notes.json
import fs from "node:fs";
import path from "node:path";
import siteData from "../../../../Client/.storybook/site-data.mjs";
import { HERE, PROJECT } from "./paths.mjs";

const read = name => JSON.parse(fs.readFileSync(path.join(HERE, "texts", name), "utf8"));
// kind of tokens.scss -> family of tokens.json
const FAMILIES = { spacing: "spacing", radius: "radius", shadow: "shadow", breakpoint: "breakpoint", container: "container", "font-size": "font-size", "font-weight": "font-weight" };
const FONTS = [
  { family: "Open Sans", from: "@fontsource-variable/open-sans/files/open-sans-latin-wght-normal.woff2", file: "OpenSans.woff2", weight: "300 800" },
  { family: "Open Sans", from: "@fontsource-variable/open-sans/files/open-sans-latin-wght-italic.woff2", file: "OpenSans-Italic.woff2", weight: "300 800", style: "italic" },
  { family: "Creepster", from: "@fontsource/creepster/files/creepster-latin-400-normal.woff2", file: "Creepster.woff2", weight: "400" },
  { family: "Sora", from: "@fontsource/sora/files/sora-latin-700-normal.woff2", file: "Sora-Bold.woff2", weight: "700" },
  { family: "Unbounded", from: "@fontsource/unbounded/files/unbounded-latin-300-normal.woff2", file: "Unbounded-Light.woff2", weight: "300" },
  { family: "Unbounded", from: "@fontsource/unbounded/files/unbounded-latin-800-normal.woff2", file: "Unbounded-ExtraBold.woff2", weight: "800" },
];

export const readGroups = () => JSON.parse(siteData().load.call({ addWatchFile() {} }, "\0virtual:design-tokens").code.replace(/^export default /, "").replace(/;$/, ""));

export const writeTokens = title => {
  const groups = readGroups();
  const all = groups.flatMap(group => group.tokens);
  const notes = read("token-notes.json");
  const unknown = Object.keys(notes).filter(name => !all.some(token => token.name === name));
  if (unknown.length) throw new Error(`texts/token-notes.json: not in tokens.scss: ${unknown.join(", ")}`);

  const usage = token => {
    const role = token.usage.replace(/^Site: ./, start => start.at(-1).toUpperCase());
    const uses = token.uses.reduce((sum, [, count]) => sum + count, 0);
    const where = uses === 0 ? "Not used in the code yet." : `In the code: ${uses} ${uses === 1 ? "use" : "uses"} in ${token.uses.length} ${token.uses.length === 1 ? "file" : "files"}, most in \`${token.uses[0][0].replace(/^src\//, "")}\`.`;
    return `${notes[token.name] ?? `${role}.`} ${where}`;
  };
  const listOf = kind => groups.filter(group => group.kind === kind).flatMap(group => group.tokens);
  const entry = token => ({ name: token.name, value: token.value, usage: usage(token) });

  const styles = read("type-styles.json");
  const has = (kind, value) => listOf(kind).some(token => token.value === String(value));
  for (const style of styles.groups.flatMap(group => group.styles)) {
    if (!has("font-size", style.fontSize)) throw new Error(`texts/type-styles.json: ${style.name}: ${style.fontSize} is not a font size of tokens.scss`);
    if (!has("font-weight", style.fontWeight)) throw new Error(`texts/type-styles.json: ${style.name}: ${style.fontWeight} is not a weight of tokens.scss`);
  }

  const sans = listOf("font-family").find(token => token.name === "font-sans").value.replaceAll("'", '"');
  const fonts = FONTS.map(({ family, file, weight, style }) => ({ family, file: `fonts/${file}`, weight, ...(style ? { style } : {}) }));
  fs.mkdirSync(path.join(PROJECT, "fonts"), { recursive: true });
  for (const { from, file } of FONTS) fs.copyFileSync(path.join(HERE, "tools/node_modules", from), path.join(PROJECT, "fonts", file));

  const tokens = {
    name: "AVS4YOU",
    version: 2,
    color: { themes: [{ id: "light", name: "Light" }], tokens: listOf("colour").map(entry) },
    type: { fonts, families: { sans, promo: styles.promo }, groups: styles.groups },
    ...Object.fromEntries(Object.entries(FAMILIES).map(([kind, family]) => [family, { tokens: listOf(kind).map(entry) }])),
  };
  fs.writeFileSync(path.join(PROJECT, "tokens.json"), JSON.stringify(tokens, null, 1) + "\n");

  const variables = kinds => kinds.flatMap(kind => listOf(kind)).map(token => `--${token.name}:${token.value};`).join("");
  const faces = place => fonts.map(font => `@font-face{font-family:"${font.family}";src:url("${place(font.file)}") format("woff2");font-weight:${font.weight};font-style:${font.style ?? "normal"};font-display:block}`).join("\n");
  const css = [
    `/* ${title} — generated from tokens.json */`,
    `:root,[data-theme="light"]{${variables(["colour", "shadow"])}}`,
    `:root{${variables(["spacing", "radius", "breakpoint", "container", "font-size", "font-weight"])}--font-sans:${sans};--font-promo:${styles.promo};}`,
    ...styles.groups.flatMap(group => group.styles.map(style => `.${style.name}{font-family:var(--font-${group.family});font-size:${style.fontSize};line-height:${style.lineHeight};font-weight:${style.fontWeight}}`)),
  ].join("\n");
  fs.writeFileSync(path.join(PROJECT, "tokens.css"), `${css}\n${faces(file => file)}\n`);
  // For looking at a preview from disk: a frame without an origin may not read a font file, so the fonts are inside
  const inside = faces(file => `data:font/woff2;base64,${fs.readFileSync(path.join(PROJECT, file)).toString("base64")}`);
  return { tokens, all, frameCss: `${css}\n${inside}\n` };
};
