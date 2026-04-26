// capture.js
const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const cards = [
  { file: 'card-01-cover',     out: '20260312_클로드코드바이브코딩_01' },
  { file: 'card-02-painpoint', out: '20260312_클로드코드바이브코딩_02' },
  { file: 'card-03-step01',    out: '20260312_클로드코드바이브코딩_03' },
  { file: 'card-04-step01-5',  out: '20260312_클로드코드바이브코딩_04' },
  { file: 'card-05-step02',    out: '20260312_클로드코드바이브코딩_05' },
  { file: 'card-06-step03',    out: '20260312_클로드코드바이브코딩_06' },
  { file: 'card-07-step04',    out: '20260312_클로드코드바이브코딩_07' },
  { file: 'card-08-step05',    out: '20260312_클로드코드바이브코딩_08' },
  { file: 'card-09-cta',       out: '20260312_클로드코드바이브코딩_09' },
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
