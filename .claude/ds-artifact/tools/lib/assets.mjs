// project/assets: the logos, icons and badges as files. A group is a folder of the site; what more than one file of the
// site uses comes from the list that the Storybook makes (virtual:shared-pictures).
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import siteData from "../../../../Client/.storybook/site-data.mjs";
import { CLIENT, HERE, PROJECT } from "./paths.mjs";

const IMAGES = "src/images/";
const GROUPS = [
  // The published name of a logo says its colour
  { name: "Logos", tile: "l", folders: ["common/"], files: /^logo(-black)?\.svg$/, rename: { "logo.svg": "avs4you-logo-white.svg", "logo-black.svg": "avs4you-logo-black.svg" } },
  { name: "Icons", tile: "m", folders: ["common/icons/", "main-page/icons/"], files: /\.svg$/ },
  { name: "Awards", tile: "m", folders: ["main-page/awards/"], files: /\.(png|webp)$/ },
  { name: "Flags", tile: "s", folders: ["common/languages/"], files: /\.svg$/ },
  { name: "Social", tile: "s", folders: ["common/social/"], files: /\.svg$/ },
];

const shared = () => {
  const { code } = siteData().load.call({ addWatchFile() {} }, "\0virtual:shared-pictures");
  return [...code.matchAll(/^(?:export const pictures = \[)?\{ \.\.\.(\{.*?\}), src: picture\d+ \}/gm)].map(found => JSON.parse(found[1]));
};

export const writeAssets = () => {
  const groups = GROUPS.map(({ name, tile, folders, files, rename = {} }) => ({
    name, tile,
    files: folders.flatMap(folder => fs.readdirSync(path.join(CLIENT, IMAGES, folder)).filter(file => files.test(file)).sort().map(file => ({ source: IMAGES + folder + file, name: rename[file] ?? file }))),
  }));
  const taken = new Set(groups.flatMap(group => group.files.map(file => file.source)));
  const rest = shared().filter(({ file, copies }) => ![file, ...copies].some(one => taken.has(one)));
  groups.push({ name: "Program pictures", tile: "m", files: rest.filter(one => one.isProgram).map(({ file }) => ({ source: file })) });
  groups.push({ name: "Shared pictures", tile: "m", files: rest.filter(one => !one.isProgram).map(({ file }) => ({ source: file })) });
  for (const group of groups) {
    const folder = path.join(PROJECT, "assets", group.name);
    fs.mkdirSync(folder, { recursive: true });
    const names = new Map();
    for (const file of group.files) {
      file.name ??= path.basename(file.source);
      const content = fs.readFileSync(path.join(CLIENT, file.source));
      const hash = crypto.createHash("sha1").update(content).digest("hex");
      // Two different pictures with one name: the second gets the name of its folder before it
      if (names.has(file.name) && names.get(file.name) !== hash) file.name = `${path.basename(path.dirname(file.source))}-${file.name}`;
      names.set(file.name, hash);
      fs.writeFileSync(path.join(folder, file.name), content);
    }
    fs.copyFileSync(path.join(HERE, "texts/assets", `${group.name}.md`), path.join(folder, "README.md"));
    group.names = [...names.keys()].sort();
  }
  // The pictures themselves are not in git: they are in Client/ already. This list says which file is which
  const sources = Object.fromEntries(groups.flatMap(group => group.files.map(file => [`${group.name}/${file.name}`, `Client/${file.source}`])));
  fs.writeFileSync(path.join(HERE, "asset-sources.json"), JSON.stringify(sources, null, 1) + "\n");
  return groups;
};
