// capture-ai.js
const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const cards = [
  { file: 'ai-01-cover',    out: '20260316_AI뭘하고싶은데_01' },
  { file: 'ai-02-painpoint', out: '20260316_AI뭘하고싶은데_02' },
  { file: 'ai-03-pivot',    out: '20260316_AI뭘하고싶은데_03' },
  { file: 'ai-04-reason1',  out: '20260316_AI뭘하고싶은데_04' },
  { file: 'ai-05-reason2',  out: '20260316_AI뭘하고싶은데_05' },
  { file: 'ai-06-reason3',  out: '20260316_AI뭘하고싶은데_06' },
  { file: 'ai-07-summary',  out: '20260316_AI뭘하고싶은데_07' },
  { file: 'ai-08-cta',      out: '20260316_AI뭘하고싶은데_08' },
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
