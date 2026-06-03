// capture-karrot-v2.js
const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const cards = [
  { file: 'karrot-v2-01-cover',      out: '20260603_당근실적v2_01' },
  { file: 'karrot-v2-02-background', out: '20260603_당근실적v2_02' },
  { file: 'karrot-v2-03-numbers',    out: '20260603_당근실적v2_03' },
  { file: 'karrot-v2-04-revenue',    out: '20260603_당근실적v2_04' },
  { file: 'karrot-v2-05-services',   out: '20260603_당근실적v2_05' },
  { file: 'karrot-v2-06-flywheel',   out: '20260603_당근실적v2_06' },
  { file: 'karrot-v2-07-insight',    out: '20260603_당근실적v2_07' },
  { file: 'karrot-v2-08-cta',        out: '20260603_당근실적v2_08' },
];

(async () => {
  fs.mkdirSync('output', { recursive: true });
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setViewport({ width: 1080, height: 1350, deviceScaleFactor: 2 });

  for (const card of cards) {
    const filePath = path.resolve(`cards/${card.file}.html`);
    await page.goto(`file://${filePath}`);
    await page.waitForNetworkIdle({ idleTime: 500 });
    const outPath = `output/${card.out}.png`;
    await page.screenshot({ path: outPath, clip: { x:0, y:0, width:1080, height:1350 } });
    console.log(`✓ ${outPath}`);
  }

  await browser.close();
  console.log('\n✅ V2 전체 완료!');
})();
