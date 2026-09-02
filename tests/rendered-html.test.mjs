import assert from "node:assert/strict";
import { access, readFile, stat } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the complete HomeWallet landing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html lang="es">/i);
  assert.match(html, /<title>HomeWallet \| Finanzas claras para tu hogar<\/title>/i);
  assert.match(html, /El dinero del hogar/);
  assert.match(html, /Requisitos/);
  assert.match(html, /Android 6\.0 o posterior/);
  assert.match(html, /Android 10 o posterior/);
  assert.match(html, /href="\/download\/HomeWallet-1\.0\.16\+17-release\.apk"/);
  assert.match(html, /homewallet-social-preview\.png/);
  assert.doesNotMatch(html, /Your site is taking shape|Starter Project|codex-preview/i);
});

test("keeps release metadata, download storage, and brand assets configured", async () => {
  const [layout, page, worker, hosting] = await Promise.all([
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../worker/index.ts", import.meta.url), "utf8"),
    readFile(new URL("../.openai/hosting.json", import.meta.url), "utf8"),
  ]);

  assert.match(layout, /HomeWallet \| Finanzas claras para tu hogar/);
  assert.match(layout, /locale: "es_EC"/);
  assert.match(page, /HomeWallet-1\.0\.16\+17-release\.apk/);
  assert.match(page, /Versión 1\.0\.16/);
  assert.match(page, /compilación 17/);
  assert.match(page, /98,0 MB/);
  assert.match(page, /AES-256-GCM/);
  assert.match(worker, /APK_BUCKET\.get\(apkFileName\)/);
  assert.match(worker, /`\/download\/\$\{apkFileName\}`/);
  assert.match(worker, /application\/vnd\.android\.package-archive/);
  assert.doesNotMatch(worker, /release-upload|APK_UPLOAD_TOKEN/);
  assert.deepEqual(JSON.parse(hosting), {
    project_id: "appgprj_6a7b50df6fc88191a3c184fefe251fb5",
    d1: null,
    r2: "APK_BUCKET",
  });

  await Promise.all([
    access(new URL("../public/assets/homewallet-logo.svg", import.meta.url)),
    access(new URL("../public/assets/homewallet-app-icon.png", import.meta.url)),
    access(new URL("../public/assets/homewallet-dashboard.png", import.meta.url)),
    access(new URL("../public/assets/homewallet-social-preview.png", import.meta.url)),
    access(new URL("../public/download/HomeWallet-1.0.16+17-release.apk", import.meta.url)),
  ]);
});

test("generates a self-contained static entry point for Netlify", async () => {
  const html = await readFile(
    new URL("../netlify-dist/index.html", import.meta.url),
    "utf8",
  );

  assert.match(html, /<title>HomeWallet \| Finanzas claras para tu hogar<\/title>/i);
  assert.match(html, /href="\/download\/HomeWallet-1\.0\.16\+17-release\.apk"/);
  assert.match(html, /src="\/assets\/homewallet-dashboard\.png"/);
  assert.doesNotMatch(html, /\/_next\/image\?/);

  await Promise.all([
    access(new URL("../netlify-dist/_next/static", import.meta.url)),
    access(new URL("../netlify-dist/assets/homewallet-logo.svg", import.meta.url)),
    access(new URL("../netlify-dist/download/HomeWallet-1.0.16+17-release.apk", import.meta.url)),
  ]);

  const [sourceApk, publishedApk] = await Promise.all([
    stat(new URL("../public/download/HomeWallet-1.0.16+17-release.apk", import.meta.url)),
    stat(new URL("../netlify-dist/download/HomeWallet-1.0.16+17-release.apk", import.meta.url)),
  ]);
  assert.equal(sourceApk.size, 102_732_200);
  assert.equal(publishedApk.size, sourceApk.size);
});
