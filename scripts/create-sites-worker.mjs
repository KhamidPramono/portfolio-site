import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const serverDirectory = fileURLToPath(new URL('../dist/server/', import.meta.url));
const entryPath = fileURLToPath(new URL('../dist/server/index.js', import.meta.url));

const worker = `export default {
  async fetch(request, env) {
    if (env?.ASSETS && typeof env.ASSETS.fetch === 'function') {
      return env.ASSETS.fetch(request);
    }

    return new Response('Static asset binding is unavailable.', {
      status: 503,
      headers: { 'content-type': 'text/plain; charset=utf-8' },
    });
  },
};
`;

await mkdir(serverDirectory, { recursive: true });
await writeFile(entryPath, worker, 'utf8');
