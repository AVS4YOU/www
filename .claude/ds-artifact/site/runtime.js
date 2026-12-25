// What a preview calls: AVS4YOU.show(document.getElementById("root"), "Button"). It draws the stories of one component, one
// under another, with the provider, the loaders and the decorators of .storybook/preview.js.
import React from "react";
import { createRoot } from "react-dom/client";
import preview from "../../../Client/.storybook/preview";
import cards from "virtual:cards";
import "./runtime.css";

const list = value => [].concat(value ?? []);
const readable = name => name.replace(/([a-z\d])([A-Z])/g, "$1 $2").replace(/ ([A-Z])(?=[a-z])/g, (all, letter) => " " + letter.toLowerCase());
const nextFrame = () => new Promise(resolve => setTimeout(resolve, 30));

const prepare = (meta, name, story) => {
  const parameters = { ...preview.parameters, ...meta.parameters, ...story.parameters };
  const component = story.component ?? meta.component;
  const context = {
    args: { ...meta.args, ...story.args },
    parameters,
    component,
    globals: { ...preview.initialGlobals, ...meta.globals, ...story.globals },
    name: story.name ?? readable(name),
    viewMode: "story",
    loaded: {},
  };
  const draw = story.render ?? meta.render ?? (args => React.createElement(component, args));
  // A decorator may call Story(more) or draw <Story />: both give the story what is in its argument. Story is one function
  // for all drawings: a new one would be a new component for React, and a form would lose what is typed in it
  const drawn = [...list(story.decorators), ...list(meta.decorators), ...list(preview.decorators)].reduce(
    (inner, decorator) => {
      let given = context;
      const Story = more => inner({ ...given, ...more });
      return more => {
        given = { ...context, ...more };
        return decorator(Story, given);
      };
    },
    more => draw(context.args, { ...context, ...more }),
  );
  return { context, drawn, story, meta };
};

// The site fixes a pop-up or a bar to the window and hangs a menu over the page. The box of the story takes the part of
// the window, so it is made as high as a screen, or as high as what hangs out of it.
const SCREEN = 640;
const makeRoom = canvas => {
  const { top, left, right } = canvas.getBoundingClientRect();
  // A closed menu waits beside the window: it needs no room
  const inside = node => { const box = node.getBoundingClientRect(); return box.right > left && box.left < right; };
  const all = [...canvas.querySelectorAll("*")].filter(node => node.getClientRects().length > 0 && inside(node) && node.checkVisibility({ opacityProperty: true, visibilityProperty: true }));
  const fixed = all.filter(node => getComputedStyle(node).position === "fixed");
  if (fixed.length > 0) {
    // A bar at the top needs its own height, everything else a whole screen
    canvas.style.minHeight = `${SCREEN}px`;
    const bottom = Math.max(...fixed.map(node => node.getBoundingClientRect().bottom - top));
    if (bottom < SCREEN / 2) canvas.style.minHeight = `${Math.ceil(bottom)}px`;
  }
  const hidden = node => { for (let up = node.parentElement; up && up !== canvas; up = up.parentElement) if (getComputedStyle(up).overflowY !== "visible") return true; return false; };
  const lowest = Math.max(0, ...all.filter(node => getComputedStyle(node).position !== "fixed" && !hidden(node)).map(node => node.getBoundingClientRect().bottom - top));
  if (lowest > canvas.offsetHeight) canvas.style.minHeight = `${Math.ceil(Math.min(lowest, canvas.offsetHeight + SCREEN))}px`;
};

const showStory = async (place, card, { name, note }) => {
  const { context, drawn, story, meta } = prepare(card.module.default, name, card.module[name]);
  const section = document.createElement("section");
  section.className = "ds-story";
  section.dataset.story = name;
  const title = document.createElement("p");
  title.className = "ds-story-name";
  title.textContent = context.name;
  if (note) title.appendChild(document.createElement("span")).textContent = note;
  const canvas = document.createElement("div");
  // As in Storybook: a margin around a component, none around a block of the full width of a page
  canvas.className = context.parameters.layout === "fullscreen" ? "ds-canvas" : "ds-canvas ds-canvas-padded";
  if (context.globals.backgrounds?.value === "dark") canvas.classList.add("ds-canvas-dark");
  section.append(title, canvas);
  place.append(section);

  const undo = [];
  for (const prepareStory of [preview.beforeEach, meta.beforeEach, story.beforeEach]) {
    const cleanUp = await prepareStory?.(context);
    if (typeof cleanUp === "function") undo.push(cleanUp);
  }
  for (const load of [...list(preview.loaders), ...list(meta.loaders), ...list(story.loaders)]) Object.assign(context.loaded, await load(context));
  createRoot(canvas).render(drawn());
  await nextFrame();
  await nextFrame();
  context.canvasElement = canvas;
  await (story.play ?? meta.play)?.(context);
  await nextFrame();
  makeRoom(canvas);
  for (const cleanUp of undo.reverse()) cleanUp();
};

// A frame that the visitor has not clicked yet may not move the focus: the browser refuses with an error, and the fields
// that a story fills in would stay empty. So while the stories are drawn the focus is only events, with nothing behind them.
const pretendFocus = () => {
  const { focus, blur } = HTMLElement.prototype;
  let active = null;
  const tell = (node, ...names) => names.forEach(name => node.dispatchEvent(new FocusEvent(name, { bubbles: name.startsWith("focus") && name !== "focus" })));
  HTMLElement.prototype.blur = function () { if (active === this) { active = null; tell(this, "blur", "focusout"); } };
  HTMLElement.prototype.focus = function () { if (active !== this) { active?.blur(); active = this; tell(this, "focus", "focusin"); } };
  Object.defineProperty(document, "activeElement", { configurable: true, get: () => (active?.isConnected ? active : document.body) });
  return () => { active?.blur(); Object.assign(HTMLElement.prototype, { focus, blur }); delete document.activeElement; };
};

// The sliders that move by themselves stand still for a visitor who asked for less motion
const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const every = window.setInterval;
const pauseTimers = () => {
  window.setInterval = (run, time, ...more) => every(() => { if (!lessMotion.matches) run(...more); }, time);
};

const stay = event => {
  if (event.target.closest?.("a[href]")) event.preventDefault();
};

export const show = async (place, name) => {
  const card = cards.find(one => one.name === name);
  if (!card) throw new Error(`AVS4YOU: no card named ${name}`);
  // Nothing here opens a page, sends a form or asks a server for anything
  document.addEventListener("click", stay);
  document.addEventListener("submit", event => event.preventDefault());
  window.fetch = async () => new Response("", { status: 503 });
  window.open = () => null;
  document.body.classList.add("avs4you-body");
  pauseTimers();
  const focusAgain = pretendFocus();
  // A block that opens measures its text once: with the font of the site, not the spare one
  await Promise.all([...document.fonts].map(font => font.load().catch(() => null)));
  try {
    for (const story of card.stories) await showStory(place, card, story);
    window.scrollTo(0, 0);
  } finally {
    focusAgain();
    document.documentElement.dataset.ready = "true";
  }
};

export { React, createRoot };
// The site's provider of texts and page context, for a component used outside a preview: <Site>{({ t }) => ...}</Site>
export const Site = ({ children }) => {
  const [pageContext, setPageContext] = React.useState(null);
  React.useEffect(() => { preview.loaders[0]({ globals: preview.initialGlobals, parameters: {} }).then(loaded => setPageContext(loaded.pageContext)); }, []);
  return pageContext && preview.decorators[0](site => children(site), { loaded: { pageContext }, parameters: {} });
};
