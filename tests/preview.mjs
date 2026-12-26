import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:https';
import { extname, resolve, sep } from 'node:path';
import { preview } from 'astro';

const host = '127.0.0.1';
const port = Number(process.env.STRLING_WEBSITE_PREVIEW_PORT ?? 4321);
const output = process.env.STRLING_WEBSITE_PREVIEW_OUT_DIR;
const cert = process.env.STRLING_WEBSITE_PREVIEW_CERT;
const key = process.env.STRLING_WEBSITE_PREVIEW_KEY;

if (cert && key) {
  const root = resolve(output ?? 'dist');
  const types = {
    '.css': 'text/css',
    '.html': 'text/html; charset=utf-8',
    '.ico': 'image/x-icon',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.mjs': 'application/javascript',
    '.png': 'image/png',
    '.svg': 'image/svg+xml',
    '.txt': 'text/plain',
    '.wasm': 'application/wasm',
    '.woff2': 'font/woff2',
    '.xml': 'application/xml',
    '.zip': 'application/zip',
  };
  const server = createServer(
    {
      cert: await readFile(cert),
      key: await readFile(key),
    },
    async (request, response) => {
      try {
        const path = decodeURIComponent(
          new URL(request.url, 'https://' + host).pathname,
        );
        let file = resolve(root, '.' + path);
        if (file !== root && !file.startsWith(root + sep)) {
          response.writeHead(404).end();
          return;
        }
        if ((await stat(file)).isDirectory())
          file = resolve(file, 'index.html');
        const body = await readFile(file);
        response
          .writeHead(200, {
            'Content-Type': types[extname(file)] ?? 'application/octet-stream',
            'Content-Length': body.length,
          })
          .end(request.method === 'HEAD' ? undefined : body);
      } catch {
        const fallback = await readFile(resolve(root, '404.html')).catch(
          () => undefined,
        );
        response
          .writeHead(404, {
            'Content-Type': 'text/html; charset=utf-8',
          })
          .end(request.method === 'HEAD' ? undefined : fallback);
      }
    },
  );
  server.listen(port, host);
} else {
  await preview({ outDir: output, server: { host, port } });
}
