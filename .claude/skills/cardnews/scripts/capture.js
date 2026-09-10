#!/usr/bin/env node
// 카드뉴스 범용 캡처 — cards/<prefix>-NN-*.html 을 번호순으로 PNG로 굽는다.
//
//   node .claude/skills/cardnews/scripts/capture.js --prefix daiso --date 20260829 --title 다이소몰
//
// 캔버스 크기는 .card 엘리먼트를 실측해서 잡으므로 1:1·4:5 구분 플래그가 필요 없다.

const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    if (!argv[i].startsWith('--')) continue;
    const key = argv[i].slice(2);
    const next = argv[i + 1];
    if (next === undefined || next.startsWith('--')) out[key] = true;
    else { out[key] = next; i++; }
  }
  return out;
}

const args = parseArgs(process.argv.slice(2));
const prefix = args.prefix;
const date = args.date;
const title = args.title;
const cardsDir = args.cards || 'cards';
const outDir = args.out || 'output';
const scale = Number(args.scale || 2);

if (!prefix || !date || !title) {
  console.error('사용법: capture.js --prefix <카드접두사> --date <YYYYMMDD> --title <제목> [--cards cards] [--out output] [--scale 2]');
  process.exit(2);
}
if (!/^\d{8}$/.test(String(date))) {
  console.error(`--date 는 YYYYMMDD 8자리여야 합니다 (받은 값: ${date})`);
  process.exit(2);
}

// <prefix>-NN-*.html 만 집는다. prefix "emartcoupang" 이 "emartcoupang-li-01-*" 을
// 삼키지 않도록 접두사 바로 뒤에 두 자리 숫자를 강제한다.
const pattern = new RegExp('^' + prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '-(\\d{2})-.*\\.html$');

const cards = fs.readdirSync(cardsDir)
  .map(f => { const m = pattern.exec(f); return m ? { file: f, no: m[1] } : null; })
  .filter(Boolean)
  .sort((a, b) => a.no.localeCompare(b.no));

if (cards.length === 0) {
  console.error(`${cardsDir}/${prefix}-NN-*.html 에 해당하는 카드가 없습니다.`);
  process.exit(1);
}

// 번호가 01부터 빠짐없이 이어지는지 — 누락은 대개 파일명 오타다.
const missing = cards
  .map((c, i) => (Number(c.no) === i + 1 ? null : `${String(i + 1).padStart(2, '0')}`))
  .filter(Boolean);
if (missing.length) {
  console.error(`카드 번호가 이어지지 않습니다. 빠진 번호: ${missing.join(', ')}`);
  console.error('찾은 카드: ' + cards.map(c => c.file).join(', '));
  process.exit(1);
}

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  const total = String(cards.length).padStart(2, '0');

  for (const card of cards) {
    const filePath = path.resolve(cardsDir, card.file);

    // 실측 전 임시 뷰포트. 최종 크기는 .card 를 재서 다시 잡는다.
    await page.setViewport({ width: 1080, height: 1350, deviceScaleFactor: scale });
    await page.goto('file://' + filePath.replace(/\\/g, '/'), { waitUntil: 'networkidle0' });

    const box = await page.evaluate(() => {
      const el = document.querySelector('.card') || document.body;
      const r = el.getBoundingClientRect();
      return { w: Math.round(r.width), h: Math.round(r.height) };
    });

    // 실측값으로 뷰포트를 다시 잡고 재로드 — 절대배치 카드가 뷰포트에 의존하는 경우가 있다.
    await page.setViewport({ width: box.w, height: box.h, deviceScaleFactor: scale });
    await page.goto('file://' + filePath.replace(/\\/g, '/'), { waitUntil: 'networkidle0' });

    const outPath = path.join(outDir, `${date}_${title}_${card.no}.png`);
    await page.screenshot({ path: outPath, clip: { x: 0, y: 0, width: box.w, height: box.h } });
    console.log(`  ${card.no}/${total}  ${box.w}x${box.h}@${scale}x  ->  ${outPath}`);
  }

  await browser.close();
  console.log(`\n완료 — ${cards.length}장을 ${outDir}/ 에 저장했습니다.`);
  console.log(`다음: node .claude/skills/cardnews/scripts/check-cards.js --prefix ${prefix}`);
})().catch(err => { console.error(err); process.exit(1); });
