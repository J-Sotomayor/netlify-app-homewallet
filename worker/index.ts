/** Cloudflare Worker entry point for the vinext-starter template. */
import { handleImageOptimization, DEFAULT_DEVICE_SIZES, DEFAULT_IMAGE_SIZES } from "vinext/server/image-optimization";
import handler from "vinext/server/app-router-entry";

interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  APK_BUCKET: R2Bucket;
  APK_UPLOAD_TOKEN?: string;
  IMAGES: {
    input(stream: ReadableStream): {
      transform(options: Record<string, unknown>): {
        output(options: { format: string; quality: number }): Promise<{ response(): Response }>;
      };
    };
  };
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

// Image security config. SVG sources with .svg extension auto-skip the
// optimization endpoint on the client side (served directly, no proxy).
// To route SVGs through the optimizer (with security headers), set
// dangerouslyAllowSVG: true in next.config.js and uncomment below:
// const imageConfig: ImageConfig = { dangerouslyAllowSVG: true };

const worker = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/download/homewallet.apk" && (request.method === "GET" || request.method === "HEAD")) {
      const object = await env.APK_BUCKET.get("HomeWallet-v1.0.1-Android-arm64.apk");
      if (!object) {
        return new Response("La descarga estará disponible en unos instantes.", {
          status: 503,
          headers: { "content-type": "text/plain; charset=utf-8", "retry-after": "60" },
        });
      }

      const headers = new Headers();
      object.writeHttpMetadata(headers);
      headers.set("content-type", "application/vnd.android.package-archive");
      headers.set("content-disposition", 'attachment; filename="HomeWallet-v1.0.1-Android-arm64.apk"');
      headers.set("content-length", object.size.toString());
      headers.set("cache-control", "public, max-age=3600");
      headers.set("x-content-type-options", "nosniff");
      return new Response(request.method === "HEAD" ? null : object.body, { headers });
    }

    // Temporary authenticated route used only to seed the release artifact.
    // It is removed from the final published version after the first upload.
    if (url.pathname === "/internal/release-upload" && request.method === "PUT") {
      if (!env.APK_UPLOAD_TOKEN || request.headers.get("x-upload-token") !== env.APK_UPLOAD_TOKEN) {
        return new Response("Not found", { status: 404 });
      }
      const bytes = await request.arrayBuffer();
      const digest = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)))
        .map((byte) => byte.toString(16).padStart(2, "0"))
        .join("");
      if (digest !== "097edf7b07cc821e5d263356e6958938334eb1a4124083de925cde24561f2a64") {
        return Response.json({ error: "checksum_mismatch" }, { status: 400 });
      }
      await env.APK_BUCKET.put("HomeWallet-v1.0.1-Android-arm64.apk", bytes, {
        httpMetadata: {
          contentType: "application/vnd.android.package-archive",
          contentDisposition: 'attachment; filename="HomeWallet-v1.0.1-Android-arm64.apk"',
        },
        customMetadata: { version: "1.0.1", sha256: digest },
      });
      return Response.json({ ok: true, size: bytes.byteLength, sha256: digest });
    }

    if (url.pathname === "/_vinext/image") {
      const allowedWidths = [...DEFAULT_DEVICE_SIZES, ...DEFAULT_IMAGE_SIZES];
      return handleImageOptimization(request, {
        fetchAsset: (path) => env.ASSETS.fetch(new Request(new URL(path, request.url))),
        transformImage: async (body, { width, format, quality }) => {
          const result = await env.IMAGES.input(body).transform(width > 0 ? { width } : {}).output({ format, quality });
          return result.response();
        },
      }, allowedWidths);
    }

    return handler.fetch(request, env, ctx);
  },
};

export default worker;
