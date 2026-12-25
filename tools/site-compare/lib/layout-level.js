// Level 2: the page as a browser draws it. Uses Chrome or Edge installed on the machine.
const { chromium } = require("playwright-core");
const { align } = require("./diff");
const { pool } = require("./http");
const { squash, stripHash, pictureName, INLINE, safeDecode } = require("./normalize");

// The pages load analytics and affiliate scripts (src/components/analytics-scripts, gatsby-ssr.js) and
// these load more. A list of what is allowed is used instead of a list of what is blocked: a tracker
// nobody has thought of is blocked too. Everything not here is refused, and named in the report.
const ALLOWED_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com", "imgs.avs4you.com"];

// Playwright waits without a limit for a script that hangs or a tab that is gone, so the limits are here.
// An ordinary view takes 3-15 s.
const VIEW_LIMIT_MS = 60000;
const CLOSE_LIMIT_MS = 5000;
const QUIET_MS = 500; // no request open for so long: the page has loaded what it wanted
const QUIET_LIMIT_MS = 5000;

const EXACT_PX = 0.1; // smaller than what is visible: rounding of the browser
const SHIFT_PX = 1.05;

const launch = async allowedHosts => {
  // The second lock after the request filter: the browser cannot even find any other host
  const rules = ["MAP * ~NOTFOUND", ...allowedHosts.map(host => `EXCLUDE ${host}`)].join(", ");
  const args = [`--host-resolver-rules=${rules}`, "--mute-audio"];
  const failures = [];
  for (const channel of ["chrome", "msedge"]) {
    try { return { browser: await chromium.launch({ channel, args }), channel }; } catch (error) { failures.push(`${channel}: ${error.message.split("\n")[0]}`); }
  }
  throw new Error(`Chrome or Edge is needed for --layout. ${failures.join("; ")}`);
};

// Runs in the page before its scripts: carousels and countdowns move by setInterval, and the two
// copies would be caught at different slides.
const freezeTimers = () => {
  const original = window.setInterval;
  window.setInterval = (work, delay, ...rest) => (delay >= 900 ? 0 : original(work, delay, ...rest));
};

const readElements = () => {
  const own = element => (element.innerText || element.textContent || "").replace(/\s+/g, " ").trim();
  const framework = /^(___gatsby|gatsby-|__next|next-)/;
  return [...document.body.querySelectorAll("h1,h2,h3,h4,h5,h6,p,li,span,label,a,img,button,input,select,textarea,[id]")]
    .filter(element => !framework.test(element.id) && !element.closest("noscript,svg svg") && !["SCRIPT", "STYLE", "IFRAME"].includes(element.tagName))
    .map(element => {
      const box = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      return {
        tag: element.tagName.toLowerCase(), id: element.id, text: own(element).slice(0, 80),
        src: element.currentSrc || element.src || "", alt: element.alt || "",
        broken: element.tagName === "IMG" && element.complete && !element.naturalWidth && !!element.getAttribute("src"),
        x: box.left + window.scrollX, y: box.top + window.scrollY, width: box.width, height: box.height,
        color: style.color, background: style.backgroundColor, picture: style.backgroundImage, "font size": style.fontSize, "font weight": style.fontWeight,
      };
    });
};

const settle = async page => {
  await page.addStyleTag({ content: "*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important;caret-color:transparent!important}" });
  // Lazy pictures load when they come into view
  await page.evaluate(async () => {
    const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
    // Two drawn frames on every screen: links and pictures notice that they are visible only when a frame is drawn
    const drawn = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight * 0.8) { window.scrollTo(0, y); await drawn(); await pause(60); }
    window.scrollTo(0, 0);
    const pictures = [...document.images].filter(image => !image.complete && image.getClientRects().length);
    await Promise.race([Promise.all(pictures.map(image => new Promise(resolve => { image.onload = image.onerror = resolve; }))), pause(8000)]);
    await Promise.race([document.fonts.ready, pause(8000)]);
    await pause(700);
  });
};

const withLimit = (work, ms, message) => {
  let timer;
  const limit = new Promise((resolve, reject) => { timer = setTimeout(() => reject(new Error(message)), ms); });
  return Promise.race([work, limit]).finally(() => clearTimeout(timer));
};
// Closing something that is broken must neither fail nor hold the run
const closeQuietly = target => withLimit(target.close(), CLOSE_LIMIT_MS, "not closed").catch(() => {});

const visit = async (browser, base, item, width, allowedHosts) => {
  const blocked = new Set(), consoleErrors = [], failed = [];
  let context;
  const work = async () => {
    context = await browser.newContext({ viewport: { width, height: width < 768 ? 812 : 900 }, serviceWorkers: "block", reducedMotion: "reduce" });
    await context.route("**/*", route => {
      const { protocol, hostname } = new URL(route.request().url());
      if (!/^https?:$/.test(protocol) || allowedHosts.includes(hostname)) return route.continue().catch(() => {});
      blocked.add(hostname);
      return route.abort("blockedbyclient").catch(() => {});
    });
    await context.addInitScript(freezeTimers);
    const page = await context.newPage();
    const crash = new Promise((resolve, reject) => page.on("crash", () => reject(new Error("the tab crashed"))));
    return Promise.race([crash, readPage(page)]);
  };

  const readPage = async page => {
    const local = url => stripHash(url.startsWith(base) ? url.slice(base.length) : url);
    page.on("console", message => {
      // Failed requests are listed separately, with their addresses
      if (message.type() === "error" && !/^Failed to load resource/.test(message.text())) consoleErrors.push(squash(message.text()).replaceAll(base, "").slice(0, 400));
    });
    page.on("pageerror", error => consoleErrors.push(squash(`Uncaught ${error.message}`).slice(0, 400)));
    page.on("response", response => { if (response.status() >= 400) failed.push(`${response.status()} ${local(response.url())}`); });
    page.on("requestfailed", request => {
      const reason = (request.failure() || {}).errorText || "";
      if (!/BLOCKED_BY_CLIENT|ERR_ABORTED/.test(reason) && allowedHosts.includes(new URL(request.url()).hostname)) failed.push(`${reason} ${local(request.url())}`);
    });

    // A request that is still open when the page is read would be seen on one side and missed on the other
    const open = new Set();
    let lastChange = Date.now();
    page.on("request", request => { open.add(request); lastChange = Date.now(); });
    ["requestfinished", "requestfailed"].forEach(event => page.on(event, request => { open.delete(request); lastChange = Date.now(); }));
    const quiet = async () => {
      const until = Date.now() + QUIET_LIMIT_MS;
      while (Date.now() < until && (open.size || Date.now() - lastChange < QUIET_MS)) await new Promise(resolve => setTimeout(resolve, 100));
    };

    const answer = await page.goto(base + item.address, { waitUntil: "load", timeout: VIEW_LIMIT_MS });
    // An error answer of the hosting is XML: Chrome shows it in a viewer of its own, which is no page to measure
    const type = answer.headers()["content-type"] || "no content type";
    if (!type.includes("html")) throw new Error(`answers ${answer.status()} with ${type}, not a page`);
    await quiet(); // the scripts of the page have started
    await settle(page);
    await quiet();
    const elements = await page.evaluate(readElements);
    const { height, sideScroll } = await page.evaluate(() => {
      window.scrollTo(50, 0);
      const moved = window.scrollX > 0;
      window.scrollTo(0, 0);
      return { height: document.documentElement.scrollHeight, sideScroll: moved };
    });
    return { status: answer.status(), elements, height, sideScroll, blocked: [...blocked], consoleErrors: [...new Set(consoleErrors)], failed: [...new Set(failed)] };
  };

  try {
    return await withLimit(work(), VIEW_LIMIT_MS, `no result in ${VIEW_LIMIT_MS / 1000} s`);
  } catch (error) {
    return { error: error.message.split("\n")[0], elements: [], blocked: [...blocked], consoleErrors, failed };
  } finally {
    if (context) await closeQuietly(context);
  }
};

const describe = element =>
  `${element.tag}${element.id ? `#${element.id}` : ""} ${element.tag === "img" ? pictureName(element.src) : `"${element.text.slice(0, 50)}"`}`;

const keyOf = element => [element.tag, element.id, element.tag === "img" ? element.alt : element.text].join("|");

const backgroundPicture = value => value.replace(/url\("?([^")]*)"?\)/g, (whole, url) => (url.startsWith("data:") ? INLINE : pictureName(url)));

const compareElements = (a, b) => {
  const result = { a: a.length, b: b.length, exact: 0, shifted: 0, moved: [], changed: [], onlyA: [], onlyB: [] };
  const keyed = list => list.map(element => ({ element, key: keyOf(element) }));
  for (const pair of align(keyed(a), keyed(b), (x, y) => x.key === y.key, (x, y) => x.element.tag === y.element.tag && x.element.id === y.element.id)) {
    const left = pair.a && pair.a.element, right = pair.b && pair.b.element;
    if (!left || !right) {
      if (left) result.onlyA.push(describe(left));
      if (right) result.onlyB.push(describe(right));
      continue;
    }
    const changes = [];
    const compare = (name, x, y) => { if (x !== y) changes.push(`${name} ${x || "(none)"} -> ${y || "(none)"}`); };
    if (!pair.matched) { if (left.tag === "img") compare("alt", left.alt, right.alt); else compare("text", left.text, right.text); }
    ["color", "background", "font size", "font weight"].forEach(name => compare(name, left[name], right[name]));
    const pictures = [backgroundPicture(left.picture), backgroundPicture(right.picture)];
    if (!pictures.some(name => name.includes(INLINE))) compare("background picture", ...pictures);
    if (left.broken !== right.broken) changes.push(right.broken ? "the picture does not load in B" : "the picture does not load in A");

    const delta = name => Math.abs(left[name] - right[name]);
    const round = value => Math.round(value * 10) / 10;
    const far = ["x", "width", "height"].filter(name => delta(name) > SHIFT_PX);
    far.forEach(name => changes.push(`${name} ${round(left[name])} -> ${round(right[name])}`));
    const largest = Math.max(...["x", "y", "width", "height"].map(delta));
    if (changes.length) result.changed.push({ element: describe(left), changes });
    else if (delta("y") > SHIFT_PX) result.moved.push({ element: describe(left), changes: [`y ${round(left.y)} -> ${round(right.y)}`] });
    else if (largest > EXACT_PX) result.shifted++;
    else result.exact++;
  }
  return result;
};

const isHydrationError = text => /#(418|419|421|422|423|425)\b|errors\/(418|419|421|422|423|425)\b|hydrat|server HTML|did not match/i.test(text);

const compareView = (item, width, a, b) => {
  const view = { ...item, width, problems: [], notes: [] };
  if (a.error || b.error) {
    view.problems.push({ kind: "not-opened", text: `A: ${a.error || "opened"}; B: ${b.error || "opened"}` });
    return view;
  }
  const add = (kind, text) => view.problems.push({ kind, text });
  view.elements = compareElements(a.elements, b.elements);
  const { changed, moved, onlyA, onlyB } = view.elements;
  if (a.status !== b.status) add("status", `${a.status} -> ${b.status}`);
  if (changed.length) add("elements", `${changed.length} elements look different`);
  if (moved.length) add("elements", `${moved.length} elements are moved up or down, nothing else changed in them`);
  if (onlyA.length) add("elements", `${onlyA.length} elements are only in A`);
  if (onlyB.length) add("elements", `${onlyB.length} elements are only in B`);

  view.pageHeight = { a: a.height, b: b.height };
  if (Math.abs(a.height - b.height) > SHIFT_PX) add("page height", `${a.height} -> ${b.height} px`);
  view.sideScroll = { a: a.sideScroll, b: b.sideScroll };
  if (a.sideScroll !== b.sideScroll) add("horizontal scrollbar", b.sideScroll ? "only in B" : "only in A");

  view.consoleErrors = { a: a.consoleErrors, b: b.consoleErrors };
  b.consoleErrors.filter(text => !a.consoleErrors.includes(text)).forEach(text => add(isHydrationError(text) ? "REACT HYDRATION ERROR" : "console error", `only in B: ${text}`));
  a.consoleErrors.filter(text => !b.consoleErrors.includes(text)).forEach(text => view.notes.push(`console error only in A: ${text}`));
  view.failedRequests = { a: a.failed, b: b.failed };
  b.failed.filter(text => !a.failed.includes(text)).forEach(text => add("failed request", `only in B: ${safeDecode(text)}`));
  a.failed.filter(text => !b.failed.includes(text)).forEach(text => view.notes.push(`failed request only in A: ${safeDecode(text)}`));
  view.blocked = { a: a.blocked, b: b.blocked };
  return view;
};

const compareLayout = async (items, options, onProgress) => {
  const allowedHosts = [...new Set([new URL(options.a).hostname, new URL(options.b).hostname, new URL(options.siteUrl).hostname, ...ALLOWED_HOSTS])];
  let current = launch(allowedHosts);
  // The browser itself can go down: the next view gets a new one
  const liveBrowser = async () => {
    const used = current;
    const { browser } = await used;
    // Several views can notice it at once: only the first one starts a new browser
    if (!browser.isConnected() && current === used) current = launch(allowedHosts);
    return (await current).browser;
  };
  const { browser: first, channel } = await current;
  const version = first.version();
  try {
    // The unknown address shows an error answer of the hosting: level 1 compares it
    const jobs = items.filter(({ expectMissing }) => !expectMissing).flatMap(item => options.widths.map(width => ({ item, width })));
    let done = 0;
    const views = await pool(jobs, options.browsers, async ({ item, width }) => {
      const started = Date.now();
      const browser = await liveBrowser();
      const [a, b] = await Promise.all([options.a, options.b].map(base => visit(browser, base, item, width, allowedHosts)));
      const view = compareView(item, width, a, b);
      const verdict = a.error || b.error ? "NOT OPENED" : view.problems.length ? "different" : "same";
      onProgress(++done, jobs.length, `${item.address} ${width} px: ${verdict}, ${((Date.now() - started) / 1000).toFixed(1)} s`);
      return view;
    });
    return { browser: `${channel} ${version}`, views };
  } finally {
    await current.then(({ browser }) => closeQuietly(browser), () => {});
  }
};

module.exports = { compareLayout, launch };
