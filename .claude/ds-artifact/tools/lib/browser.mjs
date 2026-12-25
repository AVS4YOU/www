// Opens the previews in Chrome as the page of the artifact does: a sandboxed frame without an origin, the size of the
// card. Such a frame may not read files, so the files of this folder answer for an address that does not exist
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";
import { HERE } from "./paths.mjs";

const AT_ONCE = 10;
const PATIENCE = 10000;
const HOST = "http://design-system.test/";
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8" };

// jobs: [{ name, file (inside tools/out/), width }]; look(page, frame, job) runs when the preview is drawn
export async function visit(jobs, look, { height = 800 } = {}) {
  const browser = await chromium.launch({ channel: "chrome" });
  const results = [];
  const queue = [...jobs];
  const worker = async () => {
    for (let job = queue.shift(); job; job = queue.shift()) {
      const page = await browser.newPage({ viewport: { width: job.width, height: job.height ?? height }, reducedMotion: "reduce" });
      const problems = [];
      page.on("pageerror", error => problems.push(`error: ${String(error.stack ?? error).slice(0, 300)}`));
      page.on("console", message => { if (["error", "warning"].includes(message.type())) problems.push(`${message.type()}: ${message.text().slice(0, 300)}`); });
      page.on("request", request => { if (!request.url().startsWith(HOST) && !/^(data|blob|about):/.test(request.url())) problems.push(`network: ${request.url().slice(0, 200)}`); });
      let seen;
      try {
        await page.route("**/*", route => {
          const file = path.join(HERE, decodeURIComponent(new URL(route.request().url()).pathname));
          return route.request().url().startsWith(HOST) && fs.existsSync(file) ? route.fulfill({ contentType: TYPES[path.extname(file)], body: fs.readFileSync(file) }) : route.abort();
        });
        await page.route(HOST, route => route.fulfill({ contentType: "text/html", body: "<!doctype html>" }));
        await page.goto(HOST);
        await page.addStyleTag({ content: "html,body{margin:0;height:100%}iframe{display:block;border:0;width:100%;height:100%}" });
        await page.evaluate(address => { const frame = document.createElement("iframe"); frame.setAttribute("sandbox", "allow-scripts"); frame.src = address; document.body.replaceChildren(frame); }, `${HOST}tools/out/${job.file}`);
        const frame = await (await page.waitForSelector("iframe")).contentFrame();
        if (job.live) await frame.waitForSelector("html[data-ready]", { state: "attached", timeout: PATIENCE });
        await frame.evaluate(() => document.fonts.ready.then(() => new Promise(resolve => setTimeout(resolve, 200))));
        seen = await look(page, frame, job);
      } catch (error) {
        problems.push(`error: ${String(error).slice(0, 300)}`);
      }
      results.push({ ...job, seen, problems: [...new Set(problems)] });
      await page.close();
    }
  };
  await Promise.all(Array.from({ length: AT_ONCE }, worker));
  await browser.close();
  return jobs.map(job => results.find(result => result.name === job.name));
}
