// components/<Name>/README.md: the summary and the rules from texts/, the rest from the code: the stories, the
// properties, the tokens and the pages of the component
import fs from "node:fs";
import path from "node:path";
import designTokens from "../../../../Client/scripts/design-tokens.js";
import { componentsOf } from "./bundle.mjs";
import { CLIENT, HERE, posix } from "./paths.mjs";
import { fileOf, propsOf } from "./props.mjs";

const PAGES_SHOWN = 12;
const readable = name => name.replace(/([a-z\d])([A-Z])/g, "$1 $2").replace(/ ([A-Z])(?=[a-z])/g, (all, letter) => " " + letter.toLowerCase());
const cell = text => String(text).replaceAll("|", "\\|").replace(/\s+/g, " ");
const relative = file => posix(path.relative(CLIENT, file));

// file -> the files that import it
const importers = () => {
  const found = new Map();
  for (const [file, text] of designTokens.sourceFiles()) {
    if (!/\.jsx?$/.test(file)) continue;
    for (const [, from] of text.matchAll(/(?:from|require\()\s*["'](\.[^"']+)["']/g)) {
      const target = fileOf(posix(path.join(path.dirname(file), from)));
      if (target) found.set(relative(target), (found.get(relative(target)) ?? new Set()).add(file));
    }
  }
  return found;
};

const pagesOf = (file, imported) => {
  const seen = new Set([file]);
  const queue = [file];
  while (queue.length) for (const user of imported.get(queue.pop()) ?? []) if (!seen.has(user)) { seen.add(user); queue.push(user); }
  return [...seen].filter(one => one.startsWith("src/pages/")).map(one => path.posix.basename(one, ".js")).sort();
};

// texts/components/<Name>.md: "was:", "summary:", an empty line, the rules
export const readTexts = names => {
  const summaries = JSON.parse(fs.readFileSync(path.join(HERE, "texts/summaries.json"), "utf8"));
  const texts = new Map(Object.entries(summaries).map(([name, summary]) => [name, { summary, rules: "" }]));
  const folder = path.join(HERE, "texts/components");
  for (const file of fs.readdirSync(folder)) {
    const [head, ...body] = fs.readFileSync(path.join(folder, file), "utf8").replaceAll("\r\n", "\n").split("\n\n");
    const value = key => new RegExp(`^${key}: (.+)$`, "m").exec(head)?.[1];
    texts.set(path.basename(file, ".md"), { summary: value("summary"), was: value("was"), rules: body.join("\n\n").trim() });
  }
  const unknown = [...texts.keys()].filter(name => !names.includes(name));
  const without = names.filter(name => !texts.get(name)?.summary);
  if (unknown.length || without.length) throw new Error(`texts/: ${unknown.length ? `no such component: ${unknown.join(", ")}. ` : ""}${without.length ? `no summary for: ${without.join(", ")}` : ""}`);
  return texts;
};

export const makeReadmes = (cards, tokens) => {
  const mains = cards.filter(card => card.name === card.main);
  const texts = readTexts(mains.map(card => card.name));
  const components = componentsOf(cards);
  const imported = importers();
  const readmes = new Map();
  for (const card of cards) {
    const { entry } = card;
    if (card.name !== card.main) {
      readmes.set(card.name, `\`${card.main}\` in a window ${{ Phone: "375px wide, a phone", Tablet: "768px wide, a tablet", Laptop: "1051px wide, the narrowest that still has the menu" }[card.screen]}. The rules, the properties and the code are in the README of \`${card.main}\`.\n\n${storiesTable([card])}\n`);
      continue;
    }
    const { summary, was, rules } = texts.get(card.name);
    const parts = [summary];
    if (was && was !== card.name) parts.push(`In the first version of this system: \`${was}\`.`);
    if (rules) parts.push(rules);
    const family = cards.filter(other => other.main === card.name);
    parts.push(`## Examples\n\nStories of \`Client/${entry.file}\`.${entry.about ? ` ${entry.about.replace(/([^.])$/, "$1.")}` : ""}\n\n${storiesTable(family)}`);
    const own = components.filter(component => component.entry === entry);
    if (own.length) {
      parts.push(`## In code\n\n${own.map(({ name, from, what }) => `\`\`\`js\nimport ${what === "default" ? name : what === name ? `{ ${what} }` : `{ ${what} as ${name} }`} from "../${from.replace(/^src\//, "")}";\n\`\`\``).join("\n\n")}\n\nIn \`bundle.js\`: ${own.map(({ name }) => `\`AVS4YOU.${name}\``).join(", ")}, inside \`AVS4YOU.Site\`, which gives the texts and the page context.`);
      for (const component of own) {
        const props = propsOf(component);
        if (props.length) parts.push(`### Properties${own.length > 1 ? ` of ${component.name}` : ""}\n\n| Property | Type | Default | Note |\n|---|---|---|---|\n${props.map(prop => `| \`${prop.name}\`${prop.required ? " (required)" : ""} | ${prop.type ? `\`${cell(prop.type)}\`` : ""} | ${prop.initial ? `\`${cell(prop.initial)}\`` : ""} | ${cell(prop.note)} |`).join("\n")}`);
      }
      const folders = [...new Set(own.map(({ from }) => relative(path.dirname(fileOf(from)))))];
      const isIn = file => folders.some(folder => folder === "src/components" ? own.some(({ from }) => file.startsWith(from)) : file.startsWith(`${folder}/`));
      const used = tokens.filter(token => token.uses.some(([file]) => isIn(file)));
      if (used.length) parts.push(`## Tokens\n\n${used.map(token => `\`${token.name}\``).join(", ")}`);
      const pages = [...new Set(own.flatMap(({ from }) => pagesOf(relative(fileOf(from)), imported)))].sort();
      if (pages.length) parts.push(`## Where it is\n\nOn ${pages.length} ${pages.length === 1 ? "page" : "pages"}: ${pages.slice(0, PAGES_SHOWN).map(page => `\`${page}\``).join(", ")}${pages.length > PAGES_SHOWN ? ` and ${pages.length - PAGES_SHOWN} more` : ""}.`);
    }
    readmes.set(card.name, `${parts.join("\n\n")}\n`);
  }
  return { readmes, texts };
};

const storiesTable = cards => {
  const rows = cards.flatMap(card => card.stories.map(story => `| ${readable(story.name)} | \`${card.name}\` | ${cell(story.note)} |`));
  return `| Example | Card | Note |\n|---|---|---|\n${rows.join("\n")}`;
};

// components/index.d.ts
export const makeTypes = cards => {
  const type = text => text || "any";
  const blocks = componentsOf(cards).map(component => {
    const lines = propsOf(component).map(prop => `${prop.note ? `  /** ${prop.note.replaceAll("*/", "")} */\n` : ""}  ${prop.name}${prop.required ? "" : "?"}: ${/^(\w+|"[^"]*"|'[^']*'| \| )+$/.test(prop.type) ? prop.type.replace(/\bnode\b/g, "React.ReactNode").replace(/\belement\b/g, "React.ReactElement").replace(/\bfunction\b/g, "(...args: any[]) => any").replace(/\barray\b/g, "any[]") : type("")};`);
    return `/** ${component.from} */\nexport interface ${component.name}Props {\n${lines.join("\n")}\n}\nexport const ${component.name}: React.ComponentType<${component.name}Props>;`;
  });
  return `// Types of window.AVS4YOU, made from the propTypes and the code of the components: documentation, not checked.\nimport type * as React from "react";\n\n/** Gives the components the texts of the site and the page context */\nexport const Site: React.ComponentType<{ children: (site: { t: (key: string) => string; pageContext: object }) => React.ReactNode }>;\n\n${blocks.join("\n\n")}\n`;
};
