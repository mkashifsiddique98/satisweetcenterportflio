import { readFile, writeFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [] }
});
try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx');
  for (const [file, menuPage] of [['dist/index.html', false], ['dist/menu/index.html', true]]) {
    const html = await readFile(file, 'utf8');
    const emptyRoot = `<div id="root" data-page="${menuPage ? 'menu' : 'home'}"></div>`;
    if (!html.includes(emptyRoot)) throw new Error(`Could not find the root element in ${file}`);
    const markup = renderToString(createElement(App, { menuPage }));
    await writeFile(file, html.replace(emptyRoot, emptyRoot.replace('</div>', `${markup}</div>`)));
  }
} finally {
  await server.close();
}
