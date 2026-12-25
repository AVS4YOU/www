// Reads the story files as text: which components there are, their stories in order, the comments above them, and what a
// story file imports. This is the only list of components; check.mjs compares it with the stories that really run.
import fs from "node:fs";
import path from "node:path";
import { CLIENT, posix } from "./paths.mjs";

const FOLDER = path.join(CLIENT, "stories");
const SCREENS = { onPhone: "Phone", inPhoneBrowser: "Phone", onTablet: "Tablet", onLaptop: "Laptop" };

// "Header row item" -> "HeaderRowItem"
export const nameOf = title => title.split("/").pop().split(/[^A-Za-z0-9]+/).filter(Boolean).map(word => word[0].toUpperCase() + word.slice(1)).join("");

// The comment lines right above a line, without the "//"
const commentAbove = (lines, index) => {
  const found = [];
  for (let i = index - 1; i >= 0 && /^\s*\/\/ /.test(lines[i]); i--) found.unshift(lines[i].replace(/^\s*\/\/ /, ""));
  return found.join(" ");
};

const stateScreens = () => {
  // form-states.js: the states that every form has
  const text = fs.readFileSync(path.join(FOLDER, "form-states.js"), "utf8");
  return Object.fromEntries([...text.matchAll(/^ {2}(\w+): (\{ .*?\},$|\{[\s\S]*?^ {2}\},$)/gm)].map(([, name, body]) => [name, body]));
};

export const readStories = () => {
  const formStates = stateScreens();
  return fs.readdirSync(FOLDER).filter(name => name.endsWith(".stories.js")).sort().map(name => {
    const text = fs.readFileSync(path.join(FOLDER, name), "utf8").replaceAll("\r\n", "\n");
    const lines = text.split("\n");
    const title = /^(?:export default \{| {2})\s*title: "([^"]+)"/m.exec(text)?.[1];
    if (!title) throw new Error(`${name}: no title`);
    const bodies = {};
    const stories = [];
    lines.forEach((line, index) => {
      const story = /^export const (\w+) =/.exec(line)?.[1];
      if (!story) return;
      const end = lines.findIndex((next, i) => i >= index && /^(\S.*;|[}\])]+;)$/.test(next));
      let body = lines.slice(index, end + 1).join("\n");
      const state = /formStates\.(\w+)/.exec(body)?.[1];
      if (state) body += formStates[state];
      bodies[story] = body;
      // { ...Base, ...onPhone }: a story takes the screen of the story it is made from
      const screenOf = (key, seen = []) => {
        const helper = Object.keys(SCREENS).find(one => new RegExp(`\\.\\.\\.${one}\\b`).test(bodies[key]));
        if (helper) return SCREENS[helper];
        // PhoneVideoSoftware = programs(0), where programs() gives the screen
        const maker = /= (\w+)\(/.exec(bodies[key].split("\n")[0])?.[1];
        const made = maker && new RegExp(`^const ${maker} =[\\s\\S]*?^\\S*[)}]+;?$`, "m").exec(text)?.[0];
        const inMaker = made && Object.keys(SCREENS).find(one => made.includes(`...${one}`));
        if (inMaker) return SCREENS[inMaker];
        const parent = [...bodies[key].matchAll(/\.\.\.([A-Z]\w*)\b/g)].map(found => found[1]).find(one => bodies[one] && !seen.includes(one));
        return parent ? screenOf(parent, [...seen, key]) : "";
      };
      stories.push({ name: story, screen: screenOf(story), note: commentAbove(lines, index) });
    });
    const defaultAt = lines.findIndex(line => line.startsWith("export default {"));
    const imports = [...text.matchAll(/^import (.+?) from "(\.\.\/src\/[^"]+)";/gm)].map(([, what, from]) => ({ what, from: from.slice(3) }));
    const component = /^ {2}component: (\w+)|title: "[^"]+", component: (\w+)/m.exec(text);
    return {
      file: posix(path.relative(CLIENT, path.join(FOLDER, name))),
      title,
      group: title.includes("/") ? title.split("/")[0] : title,
      label: title.split("/").pop(),
      name: nameOf(title),
      wide: /layout: "fullscreen"|outsideMain: true/.test(text),
      about: commentAbove(lines, defaultAt),
      component: component?.[1] ?? component?.[2],
      imports,
      stories,
    };
  });
};

// The width of the window of a card. A part of a page needs a window wider than the breakpoint of the burger menu
const WIDTHS = { Phone: 375, Tablet: 768, Laptop: 1051 };
export const widthOf = card => WIDTHS[card.screen] ?? (card.entry.wide || card.entry.group === "Foundations" ? 1280 : 960);

const GROUPS = () => [.../order: \[([^\]]+)\]/.exec(fs.readFileSync(path.join(CLIENT, ".storybook/preview.js"), "utf8"))[1].matchAll(/"([^"]+)"/g)].map(found => found[1]);

// One card for a component on a wide screen and one for each narrower screen it has stories for: the width of a card
// is the width of its window, and the site changes with the window. A whole page is a card of its own.
export const cardsOf = entries => {
  const order = GROUPS();
  const cards = entries.flatMap(entry => {
    const parts = entry.group === "Templates"
      ? entry.stories.map(story => ({ ...story, part: `Page${story.name.replace(/OnPhone$/, "").replace(/^Page|Page$/g, "")}` })).map(story => ({ name: story.part + story.screen, screen: story.screen, stories: [story], main: story.part }))
      : Object.entries(Object.groupBy(entry.stories, story => story.screen)).map(([screen, stories], i, all) => ({ name: entry.name + (all.length > 1 ? screen : ""), screen, stories, main: entry.name }));
    const first = parts.find(part => !part.screen) ?? parts[0];
    return parts.map(part => ({ ...part, entry, main: parts.some(other => other.name === part.main) ? part.main : first.name }));
  });
  const names = cards.map(card => card.name);
  const twice = names.filter((name, i) => names.indexOf(name) !== i);
  if (twice.length) throw new Error(`two cards with one name: ${twice.join(", ")}`);
  return cards.sort((a, b) => order.indexOf(a.entry.group) - order.indexOf(b.entry.group) || a.entry.label.localeCompare(b.entry.label));
};
