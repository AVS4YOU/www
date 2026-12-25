// tools/out/index.html: the whole system on one page, to look at it from disk before anything is published
import fs from "node:fs";
import path from "node:path";
import { toHtml } from "./markdown.mjs";
import { HERE, OUT, PROJECT } from "./paths.mjs";

export const frameOf = name => `frames/${name}.html`;

// The document of a preview with what the page of the artifact puts into its head
export const writeFrames = (names, libraries, frameCss) => {
  fs.rmSync(path.join(OUT, "frames"), { recursive: true, force: true });
  fs.mkdirSync(path.join(OUT, "frames"), { recursive: true });
  fs.writeFileSync(path.join(OUT, "frames/tokens.css"), frameCss);
  const scripts = [...libraries, "components/bundle.js"].map(file => `<script src="../../../project/${file}"></script>`).join("");
  for (const name of names) {
    const preview = fs.readFileSync(path.join(PROJECT, "components", name, "preview.html"), "utf8");
    const live = preview.includes("AVS4YOU.show");
    fs.writeFileSync(path.join(OUT, frameOf(name)), `<!doctype html><html lang="en" data-theme="light"><head><meta charset="utf-8"><link rel="stylesheet" href="tokens.css"><link rel="stylesheet" href="../../../project/components/bundle.css">${live ? scripts : ""}</head><body>${preview.split("\n").slice(1).join("\n").replace(/<!doctype html>|<\/?(html|head|body)[^>]*>|<meta charset[^>]*>/gi, "")}</body></html>`);
  }
};

export const writeViewer = ({ title, groups, tokens, sections, assets }) => {
  const swatches = tokens.color.tokens.map(token => `<div class="token"><i style="background:${token.value}"></i><b>${token.name}</b><code>${token.value}</code><p>${token.usage}</p></div>`).join("");
  const styles = tokens.type.groups.map(group => `<h3>${group.name}</h3>${group.styles.map(style => `<div class="style"><span style="font:${style.fontWeight} ${style.fontSize}/${style.lineHeight} 'Open Sans'">${style.sample}</span><small><b>${style.name}</b> ${style.fontSize} / ${style.lineHeight} / ${style.fontWeight}. ${style.usage}</small></div>`).join("")}`).join("");
  const others = Object.entries(tokens).filter(([, family]) => Array.isArray(family?.tokens) && family !== tokens.color).map(([name, family]) => `<h3>${name}</h3><table>${family.tokens.map(token => `<tr><td><b>${token.name}</b></td><td><code>${token.value}</code></td><td>${token.usage}</td></tr>`).join("")}</table>`).join("");
  const card = one => `<section id="${one.name}"><h2>${one.name}</h2><p class="about">${one.width} × ${one.height}</p><div class="stage" style="--w:${one.width};--h:${one.height}"><iframe loading="lazy" title="${one.name}" src="${frameOf(one.name)}" style="width:${one.width}px;height:${one.height}px"></iframe></div><details><summary>README</summary>${one.readme ? toHtml(one.readme) : ""}</details></section>`;
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${title}</title><meta name="viewport" content="width=device-width"><link rel="stylesheet" href="frames/tokens.css">
${fs.readFileSync(path.join(HERE, "site/viewer.html"), "utf8").replace("{{nav}}", [
    `<b>Guide</b>${sections.map(section => `<a href="#${section.id}">${section.title}</a>`).join("")}`,
    `<b>Foundations</b><a href="#tokens-colour">Colours</a><a href="#tokens-type">Type</a><a href="#tokens-other">Spacing and the rest</a>`,
    ...groups.map(group => `<b>${group.name}</b>${group.cards.map(one => `<a href="#${one.name}">${one.name}</a>`).join("")}`),
    `<b>Assets</b>${assets.map(group => `<a href="#assets-${group.name.replaceAll(" ", "-")}">${group.name}</a>`).join("")}`,
  ].join("")).replace("{{main}}", () => [
    ...sections.map(section => `<section id="${section.id}">${toHtml(section.text)}</section>`),
    `<section id="tokens-colour"><h2>Colours</h2><div class="tokens">${swatches}</div></section><section id="tokens-type"><h2>Type</h2>${styles}</section><section id="tokens-other"><h2>Spacing and the rest</h2>${others}</section>`,
    ...groups.map(group => `<h1>${group.name}</h1>${group.cards.map(card).join("")}`),
    ...assets.map(group => `<section id="assets-${group.name.replaceAll(" ", "-")}"><h2>${group.name}</h2>${toHtml(fs.readFileSync(path.join(PROJECT, "assets", group.name, "README.md"), "utf8"))}<div class="files">${group.names.map(name => `<figure><img loading="lazy" src="../../project/assets/${encodeURIComponent(group.name)}/${encodeURIComponent(name)}" alt=""><figcaption>${name}</figcaption></figure>`).join("")}</div></section>`),
  ].join("\n"))}`;
  fs.writeFileSync(path.join(OUT, "index.html"), html);
};
