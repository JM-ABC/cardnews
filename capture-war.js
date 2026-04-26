// capture-war.js
const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const cards = [
  { file: 'war-01-cover',    out: '20260328_전쟁뉴스쿠팡매출_01' },
  { file: 'war-02-hook',     out: '20260328_전쟁뉴스쿠팡매출_02' },
  { file: 'war-03-situation',out: '20260328_전쟁뉴스쿠팡매출_03' },
  { file: 'war-04-items',    out: '20260328_전쟁뉴스쿠팡매출_04' },
  { file: 'war-05-data',     out: '20260328_전쟁뉴스쿠팡매출_05' },
  { file: 'war-06-platform', out: '20260328_전쟁뉴스쿠팡매출_06' },
  { file: 'war-07-global',   out: '20260328_전쟁뉴스쿠팡매출_07' },
  { file: 'war-08-tips',     out: '20260328_전쟁뉴스쿠팡매출_08' },
  { file: 'war-09-cta',      out: '20260328_전쟁뉴스쿠팡매출_09' },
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
