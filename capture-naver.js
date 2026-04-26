// capture-naver.js
const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const cards = [
  { file: 'naver-01-cover',      out: '20260405_네이버플러스스토어MAU_01' },
  { file: 'naver-02-background', out: '20260405_네이버플러스스토어MAU_02' },
  { file: 'naver-03-ai',         out: '20260405_네이버플러스스토어MAU_03' },
  { file: 'naver-04-ndelivery',  out: '20260405_네이버플러스스토어MAU_04' },
  { file: 'naver-05-kurly',      out: '20260405_네이버플러스스토어MAU_05' },
  { file: 'naver-06-fullfunnel', out: '20260405_네이버플러스스토어MAU_06' },
  { file: 'naver-07-checklist',  out: '20260405_네이버플러스스토어MAU_07' },
  { file: 'naver-08-cta',        out: '20260405_네이버플러스스토어MAU_08' },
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
