import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

export const posix = file => file.replaceAll("\\", "/");
// .claude/ds-artifact
export const HERE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
export const CLIENT = path.resolve(HERE, "../../Client");
export const OUT = path.join(HERE, "tools/out");
export const PROJECT = path.join(HERE, "project");

// Vite, sharp, Sass and React are the ones the site has
export const requireOfSite = createRequire(path.join(CLIENT, "package.json"));
export const importOfSite = name => import(pathToFileURL(requireOfSite.resolve(name)).href);
