import assert from "node:assert/strict";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the EnglishDaily homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>EnglishDaily — A Little English, Every Day<\/title>/i);
  assert.match(html, /A little English/);
  assert.match(html, /every single day/);
  assert.match(html, /Four steps\. One stronger listener/);
  assert.match(html, /Start today’s lesson/);
  assert.match(html, /og-home\.png/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
});

test("server-renders the direct daily lesson page", async () => {
  const response = await render("/daily/2026-07-22");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /<title>Meet New People with Confidence \| EnglishDaily<\/title>/i);
  assert.match(html, /Meet new people/);
  assert.match(html, /Listen for the main idea/);
  assert.match(html, /I’ve finished listening/);
  assert.match(html, /Listen · Learn · Practise · Test/);
});
