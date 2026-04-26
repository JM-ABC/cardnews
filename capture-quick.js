// capture-quick.js
const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const cards = [
  { file: 'quick-01-cover',    out: '20260426_퀵커머스2라운드_01' },
  { file: 'quick-02-hook',     out: '20260426_퀵커머스2라운드_02' },
  { file: 'quick-03-market',   out: '20260426_퀵커머스2라운드_03' },
  { file: 'quick-04-infra',    out: '20260426_퀵커머스2라운드_04' },
  { file: 'quick-05-category', out: '20260426_퀵커머스2라운드_05' },
  { file: 'quick-06-lockin',   out: '20260426_퀵커머스2라운드_06' },
  { file: 'quick-07-brand',    out: '20260426_퀵커머스2라운드_07' },
  { file: 'quick-08-cta',      out: '20260426_퀵커머스2라운드_08' },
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
