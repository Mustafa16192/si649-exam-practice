import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "@playwright/test";
import { build, preview } from "vite";
await mkdir("qa/figures", { recursive: true });
await writeFile(
  "qa/gallery.html",
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Figure QA</title></head><body><main id="root"></main><script type="module">
import React from 'react';
import {createRoot} from 'react-dom/client';
import Figure from '../src/components/Figure.tsx';
import '../src/styles.css';
const modules=import.meta.glob('/src/content/topics/*.json',{eager:true,import:'default'});
const questions=Object.values(modules).flat().filter(q=>q.stimulus).sort((a,b)=>a.id.localeCompare(b.id));
createRoot(document.getElementById('root')).render(React.createElement('div',{style:{maxWidth:850,margin:'24px auto'}},questions.map(q=>React.createElement('section',{id:q.id,key:q.id,style:{background:'white',padding:24,marginBottom:30}},React.createElement('h2',null,q.id),React.createElement('p',null,q.prompt),React.createElement(Figure,{data:q.stimulus})))));
</script></body></html>`,
);
await build({
  build: {
    outDir: "qa/gallery-build",
    rollupOptions: { input: "qa/gallery.html" },
  },
});
const server = await preview({
  build: { outDir: "qa/gallery-build" },
  preview: { host: "127.0.0.1", port: 5175, strictPort: true },
});
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1050, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
await page.goto("http://127.0.0.1:5175/si649-exam-practice/qa/gallery.html");
await page.locator("figure").first().waitFor();
const bounds = await page.locator("svg text").evaluateAll((nodes) =>
  nodes.flatMap((n) => {
    const svg = n.closest("svg").getBoundingClientRect(),
      box = n.getBoundingClientRect();
    return box.left < svg.left - 1 ||
      box.top < svg.top - 1 ||
      box.right > svg.right + 1 ||
      box.bottom > svg.bottom + 1
      ? [
          {
            id: n.closest("section").id,
            text: n.textContent,
            box: {
              x: box.x - svg.x,
              y: box.y - svg.y,
              w: box.width,
              h: box.height,
            },
          },
        ]
      : [];
  }),
);
const figures = page.locator("section").filter({ has: page.locator("svg") });
for (let i = 0; i < (await figures.count()); i++) {
  const node = figures.nth(i);
  await node.screenshot({
    path: "qa/figures/" + (await node.getAttribute("id")) + ".png",
  });
}
await writeFile(
  "qa/figure-report.json",
  JSON.stringify(
    { errors, clippedText: bounds, figures: await figures.count() },
    null,
    2,
  ),
);
console.log(
  JSON.stringify(
    { errors, clippedText: bounds, figures: await figures.count() },
    null,
    2,
  ),
);
await browser.close();
await new Promise((resolve) => server.httpServer.close(resolve));
if (errors.length || bounds.length) process.exitCode = 1;
