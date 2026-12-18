import { execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const buildDir = path.join(root, 'build');
const ssrDir = path.join(root, '.ssr-dist');
const viteBin = path.join(root, 'node_modules', 'vite', 'bin', 'vite.js');

function runVite(args) {
  execFileSync(process.execPath, [viteBin, ...args], {
    cwd: root,
    stdio: 'inherit',
  });
}

await fs.rm(ssrDir, { recursive: true, force: true });

// 1. Build client bundle
runVite(['build']);

// 2. Build SSR bundle for prerendering
runVite(['build', '--ssr', 'src/entry-server.jsx', '--outDir', '.ssr-dist']);

// 3. Render PT HTML into build/index.html
const serverEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
const { render } = await import(serverEntryUrl);
const appHtml = render();

if (!appHtml || !appHtml.includes('Máximo González')) {
  throw new Error('Prerendered HTML is empty or missing expected content');
}

const htmlPath = path.join(buildDir, 'index.html');
const template = await fs.readFile(htmlPath, 'utf8');
if (!template.includes('<!--app-html-->')) {
  throw new Error('build/index.html is missing <!--app-html--> placeholder');
}

const finalHtml = template.replace('<!--app-html-->', appHtml);
await fs.writeFile(htmlPath, finalHtml, 'utf8');

// 4. Cleanup temporary SSR directory
await fs.rm(ssrDir, { recursive: true, force: true });

// 5. Print bundle summary
const assetsDir = path.join(buildDir, 'assets');
const assetFiles = await fs.readdir(assetsDir);
console.log('\n--- Build Bundle Summary ---');
const indexStat = await fs.stat(htmlPath);
console.log(`build/index.html: ${(indexStat.size / 1024).toFixed(2)} KB`);
for (const file of assetFiles) {
  const st = await fs.stat(path.join(assetsDir, file));
  console.log(`build/assets/${file}: ${(st.size / 1024).toFixed(2)} KB`);
}
