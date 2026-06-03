// capture-karrot.js
const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const cards = [
  { file: 'karrot-01-cover',      out: '20260602_당근실적_01' },
  { file: 'karrot-02-background', out: '20260602_당근실적_02' },
  { file: 'karrot-03-numbers',    out: '20260602_당근실적_03' },
  { file: 'karrot-04-revenue',    out: '20260602_당근실적_04' },
  { file: 'karrot-05-services',   out: '20260602_당근실적_05' },
  { file: 'karrot-06-flywheel',   out: '20260602_당근실적_06' },
  { file: 'karrot-07-insight',    out: '20260602_당근실적_07' },
  { file: 'karrot-08-cta',        out: '20260602_당근실적_08' },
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
  console.log('\n✅ 전체 완료!');
})();
