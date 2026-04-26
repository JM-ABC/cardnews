# Claude Code 바이브코딩 카드뉴스 구현 플랜

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** LinkedIn용 Claude Code 바이브코딩 카드뉴스 9장을 1080×1080px PNG로 완성한다.

**Architecture:** 공유 CSS 템플릿을 기반으로 카드별 HTML 파일을 생성하고, Puppeteer로 각 카드를 PNG로 캡처한다. 모든 카드는 `cards/` 디렉토리에 HTML, `output/` 디렉토리에 PNG로 저장한다.

**Tech Stack:** HTML/CSS (카드 디자인), Node.js + Puppeteer (PNG 캡처), 폰트: Noto Sans KR (Google Fonts)

---

## 파일 구조

```
카드뉴스/
├── cards/
│   ├── shared.css          ← 공유 스타일 (색상, 타이포, 간격)
│   ├── card-01-cover.html
│   ├── card-02-painpoint.html
│   ├── card-03-step01.html
│   ├── card-04-step01-5.html
│   ├── card-05-step02.html
│   ├── card-06-step03.html
│   ├── card-07-step04.html
│   ├── card-08-step05.html
│   └── card-09-cta.html
├── output/
│   ├── 20260312_클로드코드바이브코딩_01.png
│   ├── ...
│   └── 20260312_클로드코드바이브코딩_09.png
├── capture.js              ← Puppeteer 캡처 스크립트
├── package.json
└── docs/
    ├── plans/...
    └── superpowers/specs/...
```

---

## 디자인 토큰 (spec 기준)

```
배경:         #FFFFFF (기본), #FAFAFE (페인포인트), #0D0D0D (표지)
텍스트:       #1A1A2E
포인트:       #7C3AED
하이라이트BG: rgba(124,58,237,0.08)  ← #7C3AED14
터미널 초록:  #28c840
Safe Zone:   80px 사방
카드 크기:    1080×1080px
```

---

## Task 1: 프로젝트 초기화

**Files:**
- Create: `cards/shared.css`
- Create: `package.json`
- Create: `capture.js`

**Step 1: package.json 생성**

```bash
cd "c:/Users/USER/Desktop/카드뉴스"
npm init -y
npm install puppeteer
```

Expected: `node_modules/` 생성, `package.json` 업데이트

**Step 2: shared.css 작성**

```css
/* cards/shared.css */
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700;900&display=swap');

* { margin: 0; padding: 0; box-sizing: border-box; }

.card {
  width: 1080px;
  height: 1080px;
  position: relative;
  overflow: hidden;
  font-family: 'Noto Sans KR', sans-serif;
  background: #FFFFFF;
}

/* Safe Zone */
.safe {
  position: absolute;
  top: 80px; left: 80px; right: 80px; bottom: 80px;
}

/* 포인트 컬러 */
:root {
  --purple: #7C3AED;
  --purple-light: rgba(124,58,237,0.08);
  --purple-border: rgba(124,58,237,0.12);
  --dark: #1A1A2E;
  --gray: #555555;
  --terminal-bg: #0D0D0D;
  --terminal-green: #28c840;
}

/* STEP 레이블 */
.step-label {
  font-size: 26px;
  font-weight: 700;
  color: var(--purple);
  letter-spacing: 2px;
  margin-bottom: 32px;
}

/* 카드 제목 */
.card-title {
  font-size: 52px;
  font-weight: 800;
  color: var(--dark);
  line-height: 1.25;
  margin-bottom: 28px;
}

/* 본문 */
.card-body {
  font-size: 28px;
  font-weight: 400;
  color: var(--dark);
  line-height: 1.7;
  margin-bottom: 32px;
}

/* 하이라이트 박스 */
.highlight {
  background: var(--purple-light);
  border-left: 6px solid var(--purple);
  border-radius: 12px;
  padding: 20px 28px;
  font-size: 26px;
  font-weight: 700;
  color: var(--dark);
  margin-bottom: 28px;
}

/* 터미널 블록 */
.terminal {
  background: var(--terminal-bg);
  border-radius: 12px;
  padding: 24px 28px;
  font-family: 'Courier New', monospace;
  font-size: 24px;
  line-height: 1.8;
  color: #AAAAAA;
}
.terminal .prompt { color: var(--terminal-green); }
.terminal .input  { color: #FFFFFF; }

/* 우상단 장식 */
.deco-corner {
  position: absolute;
  top: 0; right: 0;
  width: 200px; height: 200px;
  background: var(--purple);
  opacity: 0.06;
  border-radius: 0 0 0 200px;
}

/* 아이템 행 (3분할 등) */
.row {
  display: flex;
  gap: 20px;
}
.pill {
  flex: 1;
  background: #F8F8FF;
  border-radius: 12px;
  padding: 20px 16px;
  text-align: center;
  font-size: 22px;
  color: var(--dark);
}
.pill strong { color: var(--purple); display: block; margin-bottom: 6px; font-size: 24px; }
.pill.active { background: var(--purple-light); color: var(--purple); font-weight: 700; }
```

**Step 3: capture.js 작성**

```js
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
```

**Step 4: 검증**

```bash
node -e "require('./capture.js')" 2>&1 | head -5
```
Expected: puppeteer import 성공 (에러 없음)

---

## Task 2: 1장 — 표지 카드

**Files:**
- Create: `cards/card-01-cover.html`

**Step 1: HTML 작성**

```html
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
* { margin:0; padding:0; box-sizing:border-box; }
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@700;900&display=swap');

body, .card {
  width: 1080px; height: 1080px;
  background: #0D0D0D;
  font-family: 'Courier New', monospace;
  overflow: hidden;
  position: relative;
}

/* 터미널 상단 바 */
.titlebar {
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 56px;
  background: #1A1A1A;
  display: flex;
  align-items: center;
  padding: 0 28px;
  gap: 12px;
}
.dot { width: 18px; height: 18px; border-radius: 50%; }
.dot.red   { background: #FF5F57; }
.dot.yellow{ background: #FFBD2E; }
.dot.green { background: #28C840; }
.titlebar-label {
  font-size: 22px;
  color: #555;
  margin-left: 16px;
  letter-spacing: 1px;
}

/* 중앙 콘텐츠 */
.center {
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -48%);
  text-align: center;
  width: 860px;
}
.label {
  font-size: 26px;
  color: #7C3AED;
  font-weight: 700;
  letter-spacing: 4px;
  margin-bottom: 32px;
}
.title {
  font-size: 76px;
  font-weight: 900;
  color: #FFFFFF;
  line-height: 1.25;
  font-family: 'Noto Sans KR', sans-serif;
  margin-bottom: 32px;
}
.sub {
  font-size: 28px;
  color: #444;
}
.cursor { color: #7C3AED; }
</style>
</head>
<body>
<div class="card">
  <div class="titlebar">
    <div class="dot red"></div>
    <div class="dot yellow"></div>
    <div class="dot green"></div>
    <span class="titlebar-label">claude-code — bash</span>
  </div>
  <div class="center">
    <div class="label">CLAUDE CODE</div>
    <div class="title">Claude Code로<br>바이브코딩<br>오늘 시작하는 5단계</div>
    <div class="sub">코드 한 줄 안 써도 됩니다 <span class="cursor">▌</span></div>
  </div>
</div>
</body>
</html>
```

**Step 2: 브라우저에서 시각 검증**

`cards/card-01-cover.html` 을 브라우저로 열어 확인:
- [ ] 다크 배경
- [ ] 터미널 상단 바 (빨강/노랑/초록 점)
- [ ] 퍼플 CLAUDE CODE 레이블
- [ ] 흰색 제목 3줄
- [ ] 80px safe zone 내에 텍스트 배치

---

## Task 3: 2장 — 페인포인트 카드

**Files:**
- Create: `cards/card-02-painpoint.html`

**Step 1: HTML 작성**

```html
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
* { margin:0; padding:0; box-sizing:border-box; }
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;700;800&display=swap');

body, .card {
  width: 1080px; height: 1080px;
  background: #FAFAFE;
  font-family: 'Noto Sans KR', sans-serif;
  overflow: hidden;
  position: relative;
}
.center {
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  width: 860px;
}
.emoji { font-size: 100px; margin-bottom: 40px; }
.quote {
  font-size: 44px;
  font-weight: 800;
  color: #1A1A2E;
  line-height: 1.45;
  margin-bottom: 40px;
}
.desc {
  font-size: 30px;
  color: #555;
  line-height: 1.8;
  margin-bottom: 48px;
}
.highlight {
  background: rgba(124,58,237,0.08);
  border-radius: 16px;
  padding: 24px 40px;
  display: inline-block;
}
.highlight span {
  font-size: 32px;
  font-weight: 700;
  color: #7C3AED;
}
</style>
</head>
<body>
<div class="card">
  <div class="center">
    <div class="emoji">🤯</div>
    <div class="quote">"AI한테 만들어달라고 했더니<br>코드 덩어리만 주네요"</div>
    <div class="desc">
      코드를 어디에 붙여넣는지도 모르고<br>
      오류가 나도 뭘 해야 할지 막막하고<br>
      결국 탭 닫기...
    </div>
    <div class="highlight">
      <span>Claude Code는 다릅니다.</span>
    </div>
  </div>
</div>
</body>
</html>
```

**Step 2: 시각 검증**
- [ ] 연한 배경 `#FAFAFE`
- [ ] 이모지 100px
- [ ] 인용문 굵게
- [ ] 퍼플 하이라이트 박스

---

## Task 4: 3~8장 — STEP 카드 (공통 템플릿 활용)

**Files:**
- Create: `cards/card-03-step01.html`
- Create: `cards/card-04-step01-5.html`
- Create: `cards/card-05-step02.html`
- Create: `cards/card-06-step03.html`
- Create: `cards/card-07-step04.html`
- Create: `cards/card-08-step05.html`

각 카드는 아래 베이스 구조를 사용하고 `<!-- CONTENT -->` 부분만 교체한다.

**베이스 구조:**

```html
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
* { margin:0; padding:0; box-sizing:border-box; }
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;700;800&display=swap');

body, .card {
  width: 1080px; height: 1080px;
  background: #FFFFFF;  /* 4장만 #F8F0FF */
  font-family: 'Noto Sans KR', sans-serif;
  position: relative; overflow: hidden;
}
/* 4장만: border: 6px solid #7C3AED; */

.deco {
  position: absolute; top: 0; right: 0;
  width: 200px; height: 200px;
  background: #7C3AED; opacity: 0.06;
  border-radius: 0 0 0 200px;
}
.safe {
  position: absolute;
  top: 80px; left: 80px; right: 80px; bottom: 80px;
}
.step-label {
  font-size: 26px; font-weight: 700;
  color: #7C3AED; letter-spacing: 2px;
  margin-bottom: 28px;
}
.card-title {
  font-size: 52px; font-weight: 800;
  color: #1A1A2E; line-height: 1.25;
  margin-bottom: 28px;
}
.card-body {
  font-size: 28px; color: #444;
  line-height: 1.75; margin-bottom: 28px;
}
.highlight {
  background: rgba(124,58,237,0.08);
  border-left: 6px solid #7C3AED;
  border-radius: 12px;
  padding: 20px 28px;
  font-size: 24px; font-weight: 700;
  color: #1A1A2E; margin-bottom: 24px;
}
.terminal {
  background: #0D0D0D; border-radius: 12px;
  padding: 24px 28px;
  font-family: 'Courier New', monospace;
  font-size: 24px; line-height: 1.8; color: #AAA;
}
.terminal .g { color: #28C840; }
.terminal .w { color: #FFF; }
.row { display: flex; gap: 20px; }
.pill {
  flex: 1; background: #F8F8FF;
  border-radius: 12px; padding: 20px 12px;
  text-align: center; font-size: 22px; color: #555;
}
.pill strong { color: #7C3AED; display: block; font-size: 24px; margin-bottom: 6px; }
.pill.active { background: rgba(124,58,237,0.1); color: #7C3AED; font-weight: 700; }
.skill-row {
  display: flex; align-items: center; gap: 16px;
  background: #F8F0FF; border-radius: 10px;
  padding: 16px 20px; margin-bottom: 12px;
}
.skill-row .icon { font-size: 28px; }
.skill-row .text { font-size: 24px; color: #1A1A2E; }
.skill-row .text strong { color: #7C3AED; }
.compare { display: flex; gap: 16px; align-items: center; }
.compare .box {
  flex: 1; border-radius: 12px;
  padding: 20px; text-align: center;
  font-size: 26px; font-weight: 700;
}
.box.red   { background: #FFF0F0; color: #E53E3E; }
.box.green { background: #F0FFF4; color: #38A169; }
.compare .arrow { font-size: 40px; color: #CCC; }
.loop { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }
.loop .step-box {
  background: #F8F0FF; border-radius: 10px;
  padding: 16px 24px; font-size: 24px;
  font-weight: 700; color: #7C3AED;
}
.loop .step-box.done { background: #7C3AED; color: #FFF; }
.loop .arr { font-size: 32px; color: #7C3AED; }
</style>
</head>
<body>
<div class="card">
  <div class="deco"></div>
  <div class="safe">
    <!-- CONTENT -->
  </div>
</div>
</body>
</html>
```

**각 카드 CONTENT:**

### 3장 — STEP 01

```html
<div class="step-label">STEP 01</div>
<div class="card-title">VS Code에서<br>Claude Code 켜기</div>
<div class="card-body">VS Code를 열고 Extensions 탭에서 "Claude Code"를 검색해 설치하세요. 채팅창이 열리면 준비 완료.</div>
<div class="highlight">💡 VS Code 없으면 code.visualstudio.com 에서 무료 설치</div>
<div class="row">
  <div class="pill"><strong>① VS Code</strong>설치</div>
  <div class="pill"><strong>② Claude Code</strong>익스텐션</div>
  <div class="pill active"><strong>③ 채팅창</strong>오픈 ✅</div>
</div>
```

### 4장 — STEP 01.5 ✨ (배경 #F8F0FF, 테두리 6px #7C3AED)

```html
<div class="step-label">STEP 01.5 ✨</div>
<div class="card-title">Superpowers<br>플러그인 추가하기</div>
<div class="card-body">Claude Code 채팅창에서 버튼 하나로 전문가 스킬이 추가돼요. 한 번만 하면 영구 적용.</div>
<div style="background:#7C3AED;border-radius:12px;padding:20px 28px;text-align:center;margin-bottom:24px">
  <span style="color:#fff;font-size:28px;font-weight:800">Superpowers 플러그인 설치</span>
</div>
<div class="skill-row"><span class="icon">🧠</span><div class="text"><strong>/brainstorming</strong> — 아이디어를 설계도로</div></div>
<div class="skill-row"><span class="icon">👁️</span><div class="text"><strong>/visual brainstorming</strong> — 시각적으로 아이디어 탐색</div></div>
<div class="highlight" style="margin-top:16px">💡 "/" 입력하면 전체 명령어 목록이 나와요</div>
```

### 5장 — STEP 02

```html
<div class="step-label">STEP 02</div>
<div class="card-title">업무 상황을<br>그대로 설명하기</div>
<div class="card-body">동료에게 부탁하듯 말하면 돼요. 전문 용어 없이 상황과 원하는 결과만 설명하면 Claude Code가 알아서 만들어요.</div>
<div class="highlight">💡 "무엇을 입력하면 무엇이 나오는지" 한 문장으로</div>
<div class="terminal">
  <span class="g">&gt;</span> <span class="w">상품명을 입력하면<br>&nbsp;&nbsp;상세페이지 문구를<br>&nbsp;&nbsp;3가지 버전으로 뽑아주는<br>&nbsp;&nbsp;도구 만들어줘</span>
</div>
```

### 6장 — STEP 03

```html
<div class="step-label">STEP 03</div>
<div class="card-title">진행 중 묻는 말에<br>Y 또는 "계속해줘"</div>
<div class="card-body">Claude Code는 작업 중 "이렇게 해도 될까요?"라고 확인을 요청해요. Y를 입력하거나 "계속해줘"라고 하면 됩니다.</div>
<div class="highlight">💡 오류가 나도 "이 오류 고쳐줘"라고 하면 알아서 수정</div>
<div class="compare">
  <div class="box red">Claude Code가<br>확인 요청</div>
  <div class="arrow">→</div>
  <div class="box green">"Y" 또는<br>"계속해줘"</div>
</div>
```

### 7장 — STEP 04

```html
<div class="step-label">STEP 04</div>
<div class="card-title">결과물 확인하는<br>2가지 방법</div>
<div class="highlight" style="margin-bottom:20px">
  🖥️ <strong>로컬 확인 — 즉시</strong><br>
  <span style="font-weight:400;font-size:22px">만들어진 파일 더블클릭 → 브라우저에서 바로 열림</span>
</div>
<div class="highlight" style="margin-bottom:24px">
  🌐 <strong>링크 공유 — 1분 배포</strong><br>
  <span style="font-weight:400;font-size:22px">netlify.com/drop 폴더 드래그 → 계정 없이 공개 URL 생성</span>
</div>
<div class="highlight">"원하는 대로 작동해?" — 이게 판단 기준의 전부</div>
```

### 8장 — STEP 05

```html
<div class="step-label">STEP 05</div>
<div class="card-title">스펙 문서로<br>관리하기</div>
<div class="card-body">만들기 전에 /brainstorming으로 스펙을 먼저 잡으세요. 방향이 고정되면 수정이 줄고, 팀에 공유하기도 쉬워요.</div>
<div class="loop" style="margin-bottom:28px">
  <div class="step-box">/brainstorming</div>
  <div class="arr">→</div>
  <div class="step-box">스펙 문서</div>
  <div class="arr">→</div>
  <div class="step-box done">실행 ✅</div>
</div>
<div class="highlight">💡 말로 만들다 막히면 스펙부터 — 이게 프로의 방식</div>
```

**Step 2: 각 카드 브라우저 시각 검증 체크리스트**

- [ ] Safe zone(80px) 내에 모든 텍스트 배치됨
- [ ] 4장: 퍼플 테두리 + 연보라 배경 적용됨
- [ ] 터미널 블록: 다크 배경 + 초록 프롬프트
- [ ] 하이라이트 박스: 퍼플 왼쪽 테두리 + 연보라 배경

---

## Task 5: 9장 — CTA 카드

**Files:**
- Create: `cards/card-09-cta.html`

**Step 1: HTML 작성**

```html
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
* { margin:0; padding:0; box-sizing:border-box; }
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;700;800&display=swap');

body, .card {
  width: 1080px; height: 1080px;
  background: #FFFFFF;
  font-family: 'Noto Sans KR', sans-serif;
  position: relative; overflow: hidden;
}
.deco-bottom {
  position: absolute; bottom: -80px; right: -80px;
  width: 400px; height: 400px;
  background: #7C3AED; opacity: 0.06;
  border-radius: 50%;
}
.safe {
  position: absolute;
  top: 80px; left: 80px; right: 80px; bottom: 80px;
}
.section-label {
  font-size: 26px; font-weight: 700;
  color: #7C3AED; letter-spacing: 2px;
  margin-bottom: 40px;
}
.summary-item {
  display: flex; align-items: center;
  gap: 20px; margin-bottom: 20px;
}
.num {
  font-size: 28px; font-weight: 700;
  color: #7C3AED; min-width: 48px;
}
.summary-text { font-size: 28px; color: #1A1A2E; }
.highlight-cta {
  background: rgba(124,58,237,0.08);
  border-left: 6px solid #7C3AED;
  border-radius: 12px;
  padding: 28px 32px;
  margin: 40px 0 32px;
}
.cta-text {
  font-size: 32px; font-weight: 700;
  color: #1A1A2E; line-height: 1.5;
}
.footer {
  display: flex; gap: 40px;
  justify-content: center;
}
.footer span { font-size: 26px; color: #888; }
</style>
</head>
<body>
<div class="card">
  <div class="deco-bottom"></div>
  <div class="safe">
    <div class="section-label">오늘의 핵심 요약</div>
    <div class="summary-item"><span class="num">01</span><span class="summary-text">VS Code에서 Claude Code 켜기</span></div>
    <div class="summary-item"><span class="num">02</span><span class="summary-text">Superpowers 플러그인 추가 ✨</span></div>
    <div class="summary-item"><span class="num">03</span><span class="summary-text">업무 상황을 그대로 설명하기</span></div>
    <div class="summary-item"><span class="num">04</span><span class="summary-text">Y 또는 "계속해줘"로 진행</span></div>
    <div class="summary-item"><span class="num">05</span><span class="summary-text">2가지 방법으로 확인 · 공유</span></div>
    <div class="summary-item"><span class="num">06</span><span class="summary-text">/brainstorming으로 스펙 먼저 잡기</span></div>
    <div class="highlight-cta">
      <div class="cta-text">"Claude Code로 뭘 만들어볼 건가요?<br>댓글로 알려주세요 💬"</div>
    </div>
    <div class="footer">
      <span>💾 저장해두기</span>
      <span>🔔 팔로우</span>
    </div>
  </div>
</div>
</body>
</html>
```

**Step 2: 시각 검증**

- [ ] 6개 요약 항목 모두 표시
- [ ] CTA 하이라이트 박스 존재
- [ ] 우하단 퍼플 원형 장식

---

## Task 6: PNG 캡처 및 최종 검수

**Files:**
- Output: `output/20260312_클로드코드바이브코딩_01.png` ~ `_09.png`

**Step 1: 전체 캡처 실행**

```bash
cd "c:/Users/USER/Desktop/카드뉴스"
node capture.js
```

Expected output:
```
✓ output/20260312_클로드코드바이브코딩_01.png
✓ output/20260312_클로드코드바이브코딩_02.png
...
✓ output/20260312_클로드코드바이브코딩_09.png

✅ 전체 완료!
```

**Step 2: 최종 체크리스트**

각 PNG를 열어 확인:
- [ ] 해상도: 2160×2160px (deviceScaleFactor:2 → 실제 2배) — LinkedIn 고해상도 대응
- [ ] 1장: 다크 터미널 테마
- [ ] 2장: 연보라 배경, 이모지 크게
- [ ] 3장: 흰 배경, 3단계 pill
- [ ] 4장: 연보라 배경 + 퍼플 테두리
- [ ] 5장: 터미널 블록 이커머스 예시
- [ ] 6장: 비교 박스 (빨강 → 초록)
- [ ] 7장: 하이라이트 박스 2개 (로컬/Netlify)
- [ ] 8장: /brainstorming → 스펙 문서 → 실행 루프
- [ ] 9장: CTA 댓글 유도 문구

**Step 3: 파일명 확인**

```bash
ls output/
```

Expected: 9개 PNG 파일, 명명 규칙 `YYYYMMDD_시리즈명_NN.png`

---

## 완료 조건

- [ ] `output/` 폴더에 9개 PNG 파일 존재
- [ ] 각 파일 2160×2160px (2x 해상도)
- [ ] 모든 텍스트 safe zone(80px) 내 배치
- [ ] 파일명 규칙 준수: `20260312_클로드코드바이브코딩_01~09.png`
