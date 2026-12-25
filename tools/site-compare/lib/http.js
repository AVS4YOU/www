// Plain HTTP requests with a time limit and repeats, and a pool that limits how many run at once.
const zlib = require("zlib");
const { promisify } = require("util");
const gzip = promisify(zlib.gzip);

const HEADERS = { "User-Agent": "Mozilla/5.0 (compatible; site-compare/1.0)", Accept: "*/*" };
const TIMEOUT_MS = 30000;
const ATTEMPTS = 3;

const request = async (url, { method = "GET", read = false } = {}) => {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(url, { method, headers: method === "HEAD" ? { ...HEADERS, "Accept-Encoding": "identity" } : HEADERS, redirect: "manual", signal: AbortSignal.timeout(TIMEOUT_MS) });
      const body = read ? Buffer.from(await response.arrayBuffer()) : null;
      if (!read && response.body) await response.body.cancel();
      if (response.status >= 500 && attempt < ATTEMPTS) throw new Error(`status ${response.status}`);
      return { status: response.status, headers: response.headers, location: response.headers.get("location"), body };
    } catch (error) {
      if (attempt >= ATTEMPTS) return { status: 0, error: (error.cause && error.cause.code) || error.message };
      await new Promise(resolve => setTimeout(resolve, 500 * attempt));
    }
  }
};

const getPage = async url => {
  const answer = await request(url, { read: true });
  const body = answer.body || Buffer.alloc(0);
  return {
    status: answer.status,
    statusText: answer.status ? `${answer.status}${answer.location ? ` -> ${answer.location}` : ""}` : `no answer (${answer.error})`,
    html: body.toString("utf8"),
    bytes: body.length,
    gzip: body.length ? (await gzip(body)).length : 0,
  };
};

const pool = async (items, limit, work) => {
  const results = new Array(items.length);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) { const i = next++; results[i] = await work(items[i], i); }
  }));
  return results;
};

module.exports = { request, getPage, pool };
