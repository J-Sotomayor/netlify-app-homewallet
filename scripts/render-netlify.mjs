import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const clientDirectory = resolve(projectRoot, "dist/client");
const serverEntry = resolve(projectRoot, "dist/server/index.js");
const outputDirectory = resolve(projectRoot, "netlify-dist");

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });
await cp(clientDirectory, outputDirectory, { recursive: true });

const workerUrl = pathToFileURL(serverEntry);
workerUrl.searchParams.set("netlify-build", Date.now().toString());
const { default: worker } = await import(workerUrl.href);

const response = await worker.fetch(
  new Request("https://homewallet.netlify.app/", {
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

if (!response.ok) {
  throw new Error(`No se pudo generar la página para Netlify (${response.status}).`);
}

let html = await response.text();

// Netlify sirve directamente las imágenes públicas. La ruta de optimización
// pertenece al worker de Cloudflare y no existe en la salida estática.
html = html.replace(
  /\/_next\/image\?url=([^"&]+)(?:&amp;|&)w=\d+(?:&amp;|&)q=\d+/g,
  (_match, encodedUrl) => decodeURIComponent(encodedUrl),
);

await writeFile(resolve(outputDirectory, "index.html"), html, "utf8");

console.log(`Salida de Netlify generada en ${outputDirectory}`);
