// capture-notebook.js
const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const DATE = '20260328';

const cards = [
  { file: 'notebook-01-cover',   out: `${DATE}_NotebookLM활용가이드_01` },
  { file: 'notebook-02-what',    out: `${DATE}_NotebookLM활용가이드_02` },
  { file: 'notebook-03-overview',out: `${DATE}_NotebookLM활용가이드_03` },
  { file: 'notebook-04-source',  out: `${DATE}_NotebookLM활용가이드_04` },
  { file: 'notebook-05-qa',      out: `${DATE}_NotebookLM활용가이드_05` },
  { file: 'notebook-06-audio',   out: `${DATE}_NotebookLM활용가이드_06` },
  { file: 'notebook-07-usecase', out: `${DATE}_NotebookLM활용가이드_07` },
  { file: 'notebook-08-cta',     out: `${DATE}_NotebookLM활용가이드_08` },
];

(async () => {
  fs.mkdirSync('output', { recursive: true });
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setViewport({ width: 1080, height: 1350, deviceScaleFactor: 2 });

  for (const card of cards) {
    const filePath = path.resolve(`cards/${card.file}.html`);
    await page.goto(`file://${filePath}`);
    await page.waitForNetworkIdle({ idleTime: 800 });
    const outPath = `output/${card.out}.png`;
    await page.screenshot({ path: outPath, clip: { x: 0, y: 0, width: 1080, height: 1350 } });
    console.log(`✓ ${outPath}`);
  }

  await browser.close();
  console.log('\n✅ NotebookLM 카드뉴스 캡처 완료!');
})();
