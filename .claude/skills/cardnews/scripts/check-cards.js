#!/usr/bin/env node
// 카드뉴스 발행 전 검사 — 눈으로 훑으면 놓치는 것들을 기계적으로 잡는다.
//
//   node .claude/skills/cardnews/scripts/check-cards.js --prefix daiso
//
// ERROR (exit 1): 푸터 누락 / 카드 본문 해요체 / 유니코드 원문자 / title 3줄 이상
// WARN  (exit 0): 같은 덱 안에서 반복 셀렉터의 CSS 값이 갈리는 경우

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
const cardsDir = args.cards || 'cards';
const FOOTER = args.footer || '커머스의 모든 것';

if (!prefix) {
  console.error('사용법: check-cards.js --prefix <카드접두사> [--cards cards] [--footer "커머스의 모든 것"]');
  process.exit(2);
}

const pattern = new RegExp('^' + prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '-(\\d{2})-.*\\.html$');
const files = fs.readdirSync(cardsDir)
  .map(f => { const m = pattern.exec(f); return m ? { file: f, no: m[1] } : null; })
  .filter(Boolean)
  .sort((a, b) => a.no.localeCompare(b.no));

if (files.length === 0) {
  console.error(`${cardsDir}/${prefix}-NN-*.html 에 해당하는 카드가 없습니다.`);
  process.exit(1);
}

const errors = [];
const warns = [];

// ---- 텍스트를 클래스 맥락과 함께 뽑아낸다 -------------------------------
// note-line(종합 코멘트)과 CTA(독자에게 거는 말)는 해요체가 규칙상 허용이라
// 어느 엘리먼트 안의 텍스트인지 알아야 판정할 수 있다.
function extractText(html) {
  const body = html
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '');

  const chunks = [];
  const stack = [];
  const tagRe = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)((?:"[^"]*"|'[^']*'|[^>'"])*)(\/?)>/g;
  let last = 0, m;

  const push = (text, end) => {
    const t = text.replace(/&nbsp;/g, ' ').replace(/&[a-z]+;/g, ' ').trim();
    if (t) chunks.push({ text: t, classes: stack.flatMap(s => s.classes), index: end });
  };

  while ((m = tagRe.exec(body))) {
    push(body.slice(last, m.index), m.index);
    last = tagRe.lastIndex;
    const [, closing, tag, attrs, selfClose] = m;
    const VOID = ['br', 'img', 'hr', 'input', 'meta', 'link', 'path', 'circle', 'rect', 'line', 'polygon', 'stop', 'use'];
    if (closing) {
      for (let i = stack.length - 1; i >= 0; i--) {
        if (stack[i].tag === tag.toLowerCase()) { stack.splice(i); break; }
      }
    } else if (!selfClose && !VOID.includes(tag.toLowerCase())) {
      const cm = /class\s*=\s*"([^"]*)"|class\s*=\s*'([^']*)'/i.exec(attrs || '');
      const classes = cm ? (cm[1] || cm[2]).split(/\s+/).filter(Boolean) : [];
      stack.push({ tag: tag.toLowerCase(), classes });
    }
  }
  push(body.slice(last), body.length);
  return chunks;
}

// 해요체 종결. "~해요/어요/네요/예요..." 뒤에 문장부호나 끝이 오는 경우만.
const POLITE = /[가-힣](?:해|아|어|여|워|예|에|네|세|려|봐|와|이에)요(?=[.!?…,)\]"'」』\s]|$)/;
// note-line 은 해요체가 기본값, CTA 요청문("~해주세요")도 허용 (CLAUDE.md 예외)
const POLITE_OK = /(^|-)(note|cta|action)/;
const CIRCLED = /[①-⑳㉑-㉟㊱-㊿⓪]/;

for (const { file, no } of files) {
  const html = fs.readFileSync(cardsDir + '/' + file, 'utf8');
  const chunks = extractText(html);
  const label = `${file}`;

  // 1) 푸터
  if (!html.includes(FOOTER)) {
    errors.push(`${label}: 하단 푸터 '${FOOTER}' 누락`);
  }

  // 2) 카드 본문 해요체 (note-line·CTA 제외)
  for (const c of chunks) {
    if (c.classes.some(cl => POLITE_OK.test(cl))) continue;
    const hit = POLITE.exec(c.text);
    if (hit) {
      const where = c.classes.length ? '.' + c.classes[c.classes.length - 1] : '(클래스 없음)';
      errors.push(`${label}: 해요체 — ${where} "${c.text.slice(0, 44)}"`);
    }
  }

  // 3) 유니코드 원문자
  for (const c of chunks) {
    if (CIRCLED.test(c.text)) {
      errors.push(`${label}: 유니코드 원문자 — "${c.text.slice(0, 44)}" (일반 숫자 1 2 3 으로)`);
    }
  }

  // 4) title 3줄 이상
  const tm = /<[^>]*class\s*=\s*["'][^"']*\btitle\b[^"']*["'][^>]*>([\s\S]*?)<\/[a-zA-Z]+>/i.exec(html);
  if (tm) {
    const brs = (tm[1].match(/<br\s*\/?>/gi) || []).length;
    if (brs >= 2) errors.push(`${label}: title 이 ${brs + 1}줄 — 최대 2줄, 문구를 압축하세요`);
  }
}

// ---- 5) 덱 안에서 반복되는 셀렉터의 CSS 값 편차 -------------------------
const PROPS = ['font-size', 'font-weight', 'line-height', 'letter-spacing', 'padding', 'margin-bottom', 'gap', 'color'];
const tally = {};
for (const { file } of files) {
  const src = fs.readFileSync(cardsDir + '/' + file, 'utf8');
  const css = src.slice(src.indexOf('<style>'), src.indexOf('</style>'));
  const re = /(\.[a-zA-Z0-9_ .-]+?)\s*\{([^{}]*)\}/g;
  let m;
  while ((m = re.exec(css))) {
    const sel = m[1].trim();
    for (const decl of m[2].split(';')) {
      const i = decl.indexOf(':');
      if (i < 0) continue;
      const prop = decl.slice(0, i).trim();
      const val = decl.slice(i + 1).trim();
      if (!PROPS.includes(prop) || !val) continue;
      const k = sel + ' | ' + prop;
      tally[k] = tally[k] || {};
      (tally[k][val] = tally[k][val] || []).push(file);
    }
  }
}
// 커버(01)와 CTA(마지막 장)는 타이틀 크기·배경 데코를 일부러 다르게 쓴다.
// 그 차이까지 싸잡아 경고하면 정작 봐야 할 본문 카드 간 편차가 묻히므로 역할을 나눠 표시한다.
const roleOf = {};
for (const [i, f] of files.entries()) {
  roleOf[f.file] = i === 0 ? '커버' : (i === files.length - 1 ? 'CTA' : '본문');
}

const bodyWarns = [], edgeWarns = [];
for (const [k, vals] of Object.entries(tally)) {
  const entries = Object.entries(vals).sort((a, b) => b[1].length - a[1].length);
  const total = entries.reduce((a, b) => a + b[1].length, 0);
  if (entries.length < 2 || total < 3) continue;
  const [majVal, majFiles] = entries[0];
  const minority = entries.slice(1);
  const deviants = minority.flatMap(([, f]) => f);
  const roles = [...new Set(deviants.map(f => roleOf[f]))];
  const line =
    `${k}: 다수 ${majVal} (${majFiles.length}장) ↔ ` +
    minority.map(([v, f]) => `${v} → ${f.join(', ')}`).join(' / ');
  // 벗어난 카드가 전부 커버거나 전부 CTA면 대개 의도한 차이다.
  if (roles.length === 1 && roles[0] !== '본문') edgeWarns.push(`[${roles[0]}만] ` + line);
  else bodyWarns.push('[본문] ' + line);
}
warns.push(...bodyWarns, ...edgeWarns);

// ---- 보고 ---------------------------------------------------------------
console.log(`${prefix} — 카드 ${files.length}장 검사\n`);

if (errors.length) {
  console.log(`ERROR ${errors.length}건 (고쳐야 발행 가능)`);
  for (const e of errors) console.log('  x ' + e);
  console.log('');
}
if (warns.length) {
  console.log(`WARN ${warns.length}건 (같은 컴포넌트인데 값이 갈립니다 — 의도한 것인지 확인)`);
  for (const w of warns) console.log('  ! ' + w);
  console.log('');
}
if (!errors.length && !warns.length) console.log('통과 — 규칙 위반도 CSS 편차도 없습니다.\n');

if (errors.length) {
  console.log('CSS 를 고쳤다면 반드시 capture.js 로 재캡처해서 렌더링을 눈으로 확인하세요.');
  process.exit(1);
}
