// capture-nondev.js
const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const cards = [
  { file: 'nondev-01-cover',  out: '20260314_비개발자클로드코드_01' },
  { file: 'nondev-02-step01', out: '20260314_비개발자클로드코드_02' },
  { file: 'nondev-03-step02', out: '20260314_비개발자클로드코드_03' },
  { file: 'nondev-04-step03', out: '20260314_비개발자클로드코드_04' },
  { file: 'nondev-05-step04', out: '20260314_비개발자클로드코드_05' },
  { file: 'nondev-06-step05', out: '20260314_비개발자클로드코드_06' },
  { file: 'nondev-07-case',   out: '20260314_비개발자클로드코드_07' },
  { file: 'nondev-08-cta',    out: '20260314_비개발자클로드코드_08' },
];

(async () => {
  fs.mkdirSync('output', { recursive: true });
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setViewport({ width: 1080, height: 1080, deviceScaleFactor: 2 });

  for (const card of cards) {
    const filePath = path.resolve(`cards/${card.file}.html`);
    await page.goto(`file://${filePath}`);
    await page.waitForNetworkIdle({ idleTime: 500 });
    const outPath = `output/${card.out}.png`;
    await page.screenshot({ path: outPath, clip: { x:0, y:0, width:1080, height:1080 } });
    console.log(`✓ ${outPath}`);
  }

  await browser.close();
  console.log('\n✅ 전체 완료!');
})();
