/* ==========================================================================
   A tiny static file server for local development.

   LinguaOS has no build step and no backend: this only exists because
   browsers refuse to load ES modules from file://. Node's standard library
   is enough, so there is nothing to install.

   Usage: node server.mjs
          node server.mjs --port 3000
          PORT=3000 node server.mjs
   ========================================================================== */

import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));

function flag(name) {
    const index = process.argv.indexOf(`--${name}`);
    return index === -1 ? undefined : process.argv[index + 1];
}

const port = Number(flag("port") || process.env.PORT) || 8000;
const host = flag("host") || process.env.HOST || "127.0.0.1";

const MIME = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".mjs": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".webmanifest": "application/manifest+json; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".webp": "image/webp",
    ".ico": "image/x-icon",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".ttf": "font/ttf",
    ".otf": "font/otf",
    ".txt": "text/plain; charset=utf-8",
    ".map": "application/json; charset=utf-8",
    ".wasm": "application/wasm",
    ".mp3": "audio/mpeg",
    ".ogg": "audio/ogg",
    ".mp4": "video/mp4",
    ".webm": "video/webm",
    ".pdf": "application/pdf"
};

function send(res, status, text) {
    res.writeHead(status, {
        "Content-Type": "text/plain; charset=utf-8",
        "Content-Length": Buffer.byteLength(text)
    });
    res.end(text);
}

const server = createServer(async (request, response) => {
    if (request.method !== "GET" && request.method !== "HEAD") {
        response.setHeader("Allow", "GET, HEAD");
        send(response, 405, "Method not allowed");
        return;
    }

    let pathname;

    try {
        pathname = decodeURIComponent(
            new URL(request.url, `http://${request.headers.host || "localhost"}`).pathname
        );
    } catch (error) {
        send(response, 400, "Bad request");
        return;
    }

    let target = path.resolve(root, "." + pathname);

    /* Never serve anything outside this folder. */
    if (target !== root && !target.startsWith(root + path.sep)) {
        send(response, 403, "Forbidden");
        return;
    }

    let info = await stat(target).catch(() => null);

    if (info && info.isDirectory()) {
        target = path.join(target, "index.html");
        info = await stat(target).catch(() => null);
    }

    if (!info || !info.isFile()) {
        send(response, 404, "Not found");
        return;
    }

    const type = MIME[path.extname(target).toLowerCase()] || "application/octet-stream";

    response.writeHead(200, {
        "Content-Type": type,
        "Content-Length": info.size,
        "Cache-Control": "no-cache"
    });

    if (request.method === "HEAD") {
        response.end();
        return;
    }

    const stream = createReadStream(target);

    stream.on("error", () => {
        response.destroy();
    });

    stream.pipe(response);
});

server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
        console.error(`Port ${port} is already in use. Try: npm start -- --port 3000`);
    } else {
        console.error(error);
    }
    process.exit(1);
});

server.listen(port, host, () => {
    console.log(`LinguaOS is running at http://${host}:${port}/`);
    console.log("Press Ctrl+C to stop.");
});
