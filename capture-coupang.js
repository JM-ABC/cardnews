// capture-coupang.js
const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const DATE = '20260328';

const cards = [
  { file: 'coupang-01-cover',    out: `${DATE}_전쟁뉴스쿠팡매출_01` },
  { file: 'coupang-02-context',  out: `${DATE}_전쟁뉴스쿠팡매출_02` },
  { file: 'coupang-03-overview', out: `${DATE}_전쟁뉴스쿠팡매출_03` },
  { file: 'coupang-04-rocket',   out: `${DATE}_전쟁뉴스쿠팡매출_04` },
  { file: 'coupang-05-stock',    out: `${DATE}_전쟁뉴스쿠팡매출_05` },
  { file: 'coupang-06-fresh',    out: `${DATE}_전쟁뉴스쿠팡매출_06` },
  { file: 'coupang-07-naver',    out: `${DATE}_전쟁뉴스쿠팡매출_07` },
  { file: 'coupang-08-cta',      out: `${DATE}_전쟁뉴스쿠팡매출_08` },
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
  console.log('\n✅ 쿠팡 시리즈 캡처 완료!');
})();
