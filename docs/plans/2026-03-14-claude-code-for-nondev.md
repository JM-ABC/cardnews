# 비개발자를 위한 Claude Code 활용법 카드뉴스 구현 플랜

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 8장 LinkedIn 카드뉴스 PNG 파일 생성 (1080×1080px)

**Architecture:** 기존 `cards/` 디렉토리에 `nondev-` 접두사로 HTML 파일 8개 추가, `capture-nondev.js`로 PNG 일괄 캡처. 기존 `shared.css` 재사용.

**Tech Stack:** HTML/CSS, Puppeteer (Node.js), Google Fonts (Noto Sans KR)

---

## 사전 확인

- 작업 디렉토리: `c:/Users/USER/Desktop/카드뉴스/`
- 기존 파일 참고: `cards/shared.css`, `cards/card-01-cover.html`
- 출력 디렉토리: `output/` (이미 존재)
- Puppeteer 설치 확인: `node -e "require('puppeteer')"` — 에러 없으면 OK

---

## Task 1: 1장 표지 (nondev-01-cover.html)

**Files:**
- Create: `cards/nondev-01-cover.html`

**Step 1: 파일 생성**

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
.titlebar-label { font-size: 22px; color: #555; margin-left: 16px; letter-spacing: 1px; }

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
  font-size: 72px;
  font-weight: 900;
  color: #FFFFFF;
  line-height: 1.25;
  font-family: 'Noto Sans KR', sans-serif;
  margin-bottom: 32px;
}
.sub { font-size: 26px; color: #444; }
.tag {
  display: inline-block;
  background: rgba(124,58,237,0.18);
  border: 1px solid rgba(124,58,237,0.5);
  border-radius: 8px;
  padding: 8px 24px;
  font-size: 22px;
  color: #a78bfa;
  margin-bottom: 20px;
}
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
    <div class="title">비개발자도<br>할 수 있는<br>실전 활용법</div>
    <div class="tag">이커머스 뉴스레터 자동화 실제 사례</div>
    <div class="sub">코드 없이 업무 자동화, 진짜 됩니다</div>
  </div>
</div>
</body>
</html>
```

**Step 2: 브라우저에서 열어 확인**

`cards/nondev-01-cover.html`을 브라우저에서 열어 레이아웃 확인. 텍스트가 1080×1080 범위 안에 들어오고 잘리지 않으면 OK.

**Step 3: 커밋**

```bash
git add cards/nondev-01-cover.html
git commit -m "feat: 비개발자 카드뉴스 1장 표지 추가"
```

---

## Task 2: 2장 STEP 01 — Claude Code 시작하기 (nondev-02-step01.html)

**Files:**
- Create: `cards/nondev-02-step01.html`

**Step 1: 파일 생성**

```html
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<link rel="stylesheet" href="shared.css">
<style>
body { width:1080px; height:1080px; overflow:hidden; background:#fff; }

.compare-row {
  display: flex;
  gap: 24px;
  margin-bottom: 36px;
}
.compare-box {
  flex: 1;
  border-radius: 16px;
  padding: 32px 28px;
}
.compare-box.bad {
  background: #fff5f5;
  border-left: 6px solid #ef4444;
}
.compare-box.good {
  background: #f0fdf4;
  border-left: 6px solid #22c55e;
}
.compare-label {
  font-size: 24px;
  font-weight: 800;
  margin-bottom: 12px;
}
.compare-label.red  { color: #ef4444; }
.compare-label.green{ color: #16a34a; }
.compare-text {
  font-size: 26px;
  color: #333;
  line-height: 1.6;
}

.install-steps {
  display: flex;
  gap: 16px;
  margin-bottom: 36px;
}
.install-step {
  flex: 1;
  text-align: center;
  background: #f8f0ff;
  border-radius: 14px;
  padding: 24px 16px;
}
.install-num {
  font-size: 28px;
  font-weight: 900;
  color: #7C3AED;
  margin-bottom: 8px;
}
.install-text {
  font-size: 22px;
  color: #1A1A2E;
  line-height: 1.5;
}
</style>
</head>
<body>
<div class="card">
  <div class="deco-corner"></div>
  <div class="safe">
    <div class="step-label">STEP 01</div>
    <div class="card-title">Claude Code<br>시작하기</div>

    <div class="compare-row">
      <div class="compare-box bad">
        <div class="compare-label red">❌ 터미널</div>
        <div class="compare-text">명령어를<br>알아야 진입 가능</div>
      </div>
      <div class="compare-box good">
        <div class="compare-label green">✅ VS Code 익스텐션</div>
        <div class="compare-text">채팅창에<br>말로 바로 시작</div>
      </div>
    </div>

    <div class="install-steps">
      <div class="install-step">
        <div class="install-num">①</div>
        <div class="install-text">VS Code<br>설치</div>
      </div>
      <div class="install-step">
        <div class="install-num">②</div>
        <div class="install-text">Claude Code<br>익스텐션 설치</div>
      </div>
      <div class="install-step">
        <div class="install-num">③</div>
        <div class="install-text">채팅창<br>오픈</div>
      </div>
    </div>

    <div class="highlight">💡 비개발자는 익스텐션으로 — 훨씬 쉽습니다</div>
  </div>
</div>
</body>
</html>
```

**Step 2: 브라우저에서 열어 확인**

요소가 safe zone 안에 들어오고 비교 박스가 나란히 배치되는지 확인.

**Step 3: 커밋**

```bash
git add cards/nondev-02-step01.html
git commit -m "feat: 비개발자 카드뉴스 2장 STEP01 추가"
```

---

## Task 3: 3장 STEP 02 — CLAUDE.md로 맥락 세팅하기 (nondev-03-step02.html)

**Files:**
- Create: `cards/nondev-03-step02.html`

**Step 1: 파일 생성**

```html
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<link rel="stylesheet" href="shared.css">
<style>
body { width:1080px; height:1080px; overflow:hidden; background:#fff; }

.file-block {
  background: #0D0D0D;
  border-radius: 16px;
  overflow: hidden;
  margin-bottom: 36px;
}
.file-header {
  background: #1a1a1a;
  padding: 16px 28px;
  font-family: 'Courier New', monospace;
  font-size: 22px;
  color: #555;
  display: flex;
  align-items: center;
  gap: 10px;
}
.file-header .dot { width:14px; height:14px; border-radius:50%; }
.file-header .dot.r { background:#FF5F57; }
.file-header .dot.y { background:#FFBD2E; }
.file-header .dot.g { background:#28C840; }
.file-body {
  padding: 28px 32px;
  font-family: 'Courier New', monospace;
  font-size: 26px;
  line-height: 1.9;
}
.file-comment { color: #555; }
.file-value   { color: #FFFFFF; }

.desc {
  font-size: 26px;
  color: #555;
  line-height: 1.7;
  margin-bottom: 32px;
}
</style>
</head>
<body>
<div class="card">
  <div class="deco-corner"></div>
  <div class="safe">
    <div class="step-label">STEP 02</div>
    <div class="card-title">CLAUDE.md로<br>맥락 세팅하기</div>

    <div class="desc">한 번 써두면 매번 설명 안 해도 됩니다.</div>

    <div class="file-block">
      <div class="file-header">
        <div class="dot r"></div>
        <div class="dot y"></div>
        <div class="dot g"></div>
        &nbsp;CLAUDE.md
      </div>
      <div class="file-body">
        <div class="file-comment"># 내 업무</div>
        <div class="file-value">이커머스 MD</div>
        <div class="file-comment"># 왜 필요한가</div>
        <div class="file-value">국내외 유통 뉴스를</div>
        <div class="file-value">놓치지 않고 아카이빙</div>
      </div>
    </div>

    <div class="highlight">💡 "왜 필요한지" 쓰면 Claude가 방향을 잡습니다</div>
  </div>
</div>
</body>
</html>
```

**Step 2: 브라우저에서 확인**

CLAUDE.md 파일 블록이 터미널 스타일로 렌더링되는지 확인.

**Step 3: 커밋**

```bash
git add cards/nondev-03-step02.html
git commit -m "feat: 비개발자 카드뉴스 3장 STEP02 추가"
```

---

## Task 4: 4장 STEP 03 — 업무를 말로 요청하기 (nondev-04-step03.html)

**Files:**
- Create: `cards/nondev-04-step03.html`

**Step 1: 파일 생성**

```html
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<link rel="stylesheet" href="shared.css">
<style>
body { width:1080px; height:1080px; overflow:hidden; background:#fff; }

.desc {
  font-size: 26px;
  color: #555;
  line-height: 1.7;
  margin-bottom: 32px;
}
.tip-row {
  display: flex;
  gap: 16px;
  margin-bottom: 32px;
}
.tip-pill {
  background: rgba(124,58,237,0.08);
  border: 1px solid rgba(124,58,237,0.2);
  border-radius: 50px;
  padding: 14px 28px;
  font-size: 22px;
  color: #7C3AED;
  font-weight: 700;
}
</style>
</head>
<body>
<div class="card">
  <div class="deco-corner"></div>
  <div class="safe">
    <div class="step-label">STEP 03</div>
    <div class="card-title">업무를 말로<br>요청하기</div>

    <div class="desc">코딩 지식 없어도 됩니다.<br>하는 일을 그대로 설명하면 돼요.</div>

    <div class="terminal" style="margin-bottom:36px">
      <span class="prompt">$ </span><span class="input">"최근 7일 이커머스/FMCG</span><br>
      <span class="input">&nbsp;&nbsp;국내외 뉴스 긁어와서</span><br>
      <span class="input">&nbsp;&nbsp;번역, 요약, 인사이트</span><br>
      <span class="input">&nbsp;&nbsp;정리해줘"</span>
    </div>

    <div class="tip-row">
      <div class="tip-pill">최근 7일</div>
      <div class="tip-pill">번역 포함</div>
      <div class="tip-pill">인사이트</div>
    </div>

    <div class="highlight">💡 구체적일수록 결과가 좋아집니다</div>
  </div>
</div>
</body>
</html>
```

**Step 2: 브라우저에서 확인**

터미널 블록과 태그 행이 safe zone 안에 들어오는지 확인.

**Step 3: 커밋**

```bash
git add cards/nondev-04-step03.html
git commit -m "feat: 비개발자 카드뉴스 4장 STEP03 추가"
```

---

## Task 5: 5장 STEP 04 — 코드를 자동화하기 (nondev-05-step04.html)

**Files:**
- Create: `cards/nondev-05-step04.html`

**Step 1: 파일 생성**

```html
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<link rel="stylesheet" href="shared.css">
<style>
body { width:1080px; height:1080px; overflow:hidden; background:#fff; }

.desc {
  font-size: 26px;
  color: #555;
  line-height: 1.7;
  margin-bottom: 32px;
}
.stack-row {
  display: flex;
  gap: 20px;
  margin-bottom: 36px;
}
.stack-item {
  flex: 1;
  background: #f8f0ff;
  border: 2px solid rgba(124,58,237,0.2);
  border-radius: 16px;
  padding: 28px 20px;
  text-align: center;
}
.stack-icon { font-size: 40px; margin-bottom: 12px; }
.stack-name {
  font-size: 24px;
  font-weight: 800;
  color: #7C3AED;
  margin-bottom: 8px;
}
.stack-desc { font-size: 20px; color: #555; line-height: 1.5; }

.flow-row {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 32px;
}
.flow-pill {
  flex: 1;
  background: rgba(124,58,237,0.08);
  border-radius: 12px;
  padding: 20px 16px;
  text-align: center;
  font-size: 22px;
  font-weight: 700;
  color: #1A1A2E;
}
.flow-pill.done { background: #7C3AED; color: #fff; }
.flow-arrow { font-size: 28px; color: #bbb; }
</style>
</head>
<body>
<div class="card">
  <div class="deco-corner"></div>
  <div class="safe">
    <div class="step-label">STEP 04</div>
    <div class="card-title">코드를<br>자동화하기</div>

    <div class="stack-row">
      <div class="stack-item">
        <div class="stack-icon">⚙️</div>
        <div class="stack-name">GitHub Actions</div>
        <div class="stack-desc">자동 실행<br>스케줄링</div>
      </div>
      <div class="stack-item">
        <div class="stack-icon">✉️</div>
        <div class="stack-name">Resend</div>
        <div class="stack-desc">월 3,000건<br>무료 발송</div>
      </div>
      <div class="stack-item">
        <div class="stack-icon">📋</div>
        <div class="stack-name">Notion DB</div>
        <div class="stack-desc">뉴스레터<br>아카이빙</div>
      </div>
    </div>

    <div class="flow-row">
      <div class="flow-pill">Claude가<br>코드 생성</div>
      <div class="flow-arrow">→</div>
      <div class="flow-pill">GitHub에<br>올리기</div>
      <div class="flow-arrow">→</div>
      <div class="flow-pill done">자동 실행 ✅</div>
    </div>

    <div class="highlight">💡 코드 이해 안 해도 됩니다 — Claude가 설명해줍니다</div>
  </div>
</div>
</body>
</html>
```

**Step 2: 브라우저에서 확인**

스택 3개 아이템이 나란히 배치되고 플로우 화살표가 잘 보이는지 확인.

**Step 3: 커밋**

```bash
git add cards/nondev-05-step04.html
git commit -m "feat: 비개발자 카드뉴스 5장 STEP04 추가"
```

---

## Task 6: 6장 STEP 05 — 결과 확인 & 반복 개선 (nondev-06-step05.html)

**Files:**
- Create: `cards/nondev-06-step05.html`

**Step 1: 파일 생성**

```html
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<link rel="stylesheet" href="shared.css">
<style>
body { width:1080px; height:1080px; overflow:hidden; background:#fff; }

.desc {
  font-size: 26px;
  color: #555;
  line-height: 1.7;
  margin-bottom: 32px;
}
.exchange {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 36px;
}
.bubble {
  border-radius: 16px;
  padding: 28px 32px;
  font-size: 26px;
  line-height: 1.6;
  position: relative;
}
.bubble.user {
  background: #f8f8f8;
  border: 1px solid #e8e8e8;
  color: #333;
  margin-right: 80px;
}
.bubble.user::before {
  content: "나";
  font-size: 18px;
  font-weight: 800;
  color: #888;
  display: block;
  margin-bottom: 8px;
}
.bubble.ai {
  background: rgba(124,58,237,0.08);
  border-left: 6px solid #7C3AED;
  color: #1A1A2E;
  margin-left: 80px;
}
.bubble.ai::before {
  content: "Claude";
  font-size: 18px;
  font-weight: 800;
  color: #7C3AED;
  display: block;
  margin-bottom: 8px;
}
</style>
</head>
<body>
<div class="card">
  <div class="deco-corner"></div>
  <div class="safe">
    <div class="step-label">STEP 05</div>
    <div class="card-title">결과 확인 &<br>반복 개선</div>

    <div class="exchange">
      <div class="bubble user">
        "이번 뉴스레터 제목 톤이<br>너무 딱딱해, 좀 더 친근하게 바꿔줘"
      </div>
      <div class="bubble ai">
        수정 완료했습니다. 3가지 버전으로<br>만들어드렸어요 ✓
      </div>
    </div>

    <div class="highlight">💡 "원하는 대로 됐어?" — 이게 판단 기준의 전부</div>
  </div>
</div>
</body>
</html>
```

**Step 2: 브라우저에서 확인**

말풍선이 좌우 교차 배치로 잘 보이는지 확인.

**Step 3: 커밋**

```bash
git add cards/nondev-06-step05.html
git commit -m "feat: 비개발자 카드뉴스 6장 STEP05 추가"
```

---

## Task 7: 7장 실전 사례 (nondev-07-case.html)

**Files:**
- Create: `cards/nondev-07-case.html`

**Step 1: 파일 생성**

```html
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<link rel="stylesheet" href="shared.css">
<style>
body { width:1080px; height:1080px; overflow:hidden; background:#fff; }

.case-label {
  font-size: 24px;
  font-weight: 700;
  color: #1A1A2E;
  letter-spacing: 1px;
  margin-bottom: 16px;
}
.case-title {
  font-size: 48px;
  font-weight: 800;
  color: #1A1A2E;
  line-height: 1.3;
  margin-bottom: 36px;
}
.steps {
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 36px;
}
.step-row {
  display: flex;
  align-items: flex-start;
  gap: 24px;
}
.step-circle {
  width: 52px; height: 52px;
  border-radius: 50%;
  background: #7C3AED;
  color: #fff;
  font-size: 24px;
  font-weight: 900;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 4px;
}
.step-content {
  font-size: 26px;
  color: #333;
  line-height: 1.6;
}
.step-content strong { color: #7C3AED; font-weight: 700; }
</style>
</head>
<body>
<div class="card">
  <div class="deco-corner"></div>
  <div class="safe">
    <div class="case-label">이커머스 뉴스레터 자동화</div>
    <div class="case-title">실제로 이렇게<br>만들었습니다</div>

    <div class="steps">
      <div class="step-row">
        <div class="step-circle">1</div>
        <div class="step-content">
          터미널에서 <strong>"최근 7일 유통 뉴스<br>수집 → 번역 → 요약 → 인사이트"</strong> 요청
        </div>
      </div>
      <div class="step-row">
        <div class="step-circle">2</div>
        <div class="step-content">
          AI가 짠 코드 → <strong>GitHub Actions</strong> 자동화<br>
          가비아 도메인 + <strong>Resend</strong> 연결 (월 3천건 무료)
        </div>
      </div>
      <div class="step-row">
        <div class="step-circle">3</div>
        <div class="step-content">
          이메일로만 휘발 안 되게<br><strong>Notion DB</strong>에 자동 아카이빙
        </div>
      </div>
    </div>

    <div class="highlight">💡 코딩 없이 실제 서비스 수준의 자동화 완성</div>
  </div>
</div>
</body>
</html>
```

**Step 2: 브라우저에서 확인**

3단계 원형 번호가 세로로 잘 배치되는지, 텍스트가 잘리지 않는지 확인.

**Step 3: 커밋**

```bash
git add cards/nondev-07-case.html
git commit -m "feat: 비개발자 카드뉴스 7장 실전사례 추가"
```

---

## Task 8: 8장 CTA (nondev-08-cta.html)

**Files:**
- Create: `cards/nondev-08-cta.html`

**Step 1: 파일 생성**

```html
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<link rel="stylesheet" href="shared.css">
<style>
body { width:1080px; height:1080px; overflow:hidden; background:#fff; }

.cta-title {
  font-size: 48px;
  font-weight: 800;
  color: #1A1A2E;
  margin-bottom: 40px;
}
.summary-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 44px;
}
.summary-row {
  display: flex;
  align-items: center;
  gap: 24px;
}
.summary-num {
  font-size: 30px;
  font-weight: 900;
  color: #7C3AED;
  width: 60px;
  flex-shrink: 0;
}
.summary-text {
  font-size: 28px;
  color: #1A1A2E;
  line-height: 1.4;
}
.summary-divider {
  height: 1px;
  background: rgba(124,58,237,0.12);
  margin-left: 84px;
}
.cta-box {
  background: #7C3AED;
  border-radius: 16px;
  padding: 32px 36px;
  font-size: 28px;
  font-weight: 700;
  color: #fff;
  text-align: center;
  line-height: 1.5;
  margin-bottom: 28px;
}
.follow-row {
  display: flex;
  gap: 20px;
  justify-content: center;
}
.follow-pill {
  background: rgba(124,58,237,0.08);
  border-radius: 50px;
  padding: 12px 28px;
  font-size: 22px;
  color: #7C3AED;
  font-weight: 700;
}
</style>
</head>
<body>
<div class="card">
  <div class="deco-corner"></div>
  <div class="safe">
    <div class="cta-title">오늘의 핵심 요약</div>

    <div class="summary-list">
      <div class="summary-row">
        <div class="summary-num">01</div>
        <div class="summary-text">Claude Code 시작하기 (VS Code 익스텐션)</div>
      </div>
      <div class="summary-divider"></div>
      <div class="summary-row">
        <div class="summary-num">02</div>
        <div class="summary-text">CLAUDE.md로 맥락 세팅하기</div>
      </div>
      <div class="summary-divider"></div>
      <div class="summary-row">
        <div class="summary-num">03</div>
        <div class="summary-text">업무를 말로 요청하기</div>
      </div>
      <div class="summary-divider"></div>
      <div class="summary-row">
        <div class="summary-num">04</div>
        <div class="summary-text">코드를 자동화로 연결하기</div>
      </div>
      <div class="summary-divider"></div>
      <div class="summary-row">
        <div class="summary-num">05</div>
        <div class="summary-text">결과 확인 & 반복 개선</div>
      </div>
    </div>

    <div class="cta-box">💬 어떤 업무를 자동화하고 싶으세요?<br>댓글로 알려주세요!</div>

    <div class="follow-row">
      <div class="follow-pill">💾 저장해두기</div>
      <div class="follow-pill">🔔 팔로우</div>
    </div>
  </div>
</div>
</body>
</html>
```

**Step 2: 브라우저에서 확인**

5단계 목록, 구분선, CTA 박스가 모두 safe zone 안에 들어오는지 확인.

**Step 3: 커밋**

```bash
git add cards/nondev-08-cta.html
git commit -m "feat: 비개발자 카드뉴스 8장 CTA 추가"
```

---

## Task 9: 캡처 스크립트 생성 및 PNG 출력 (capture-nondev.js)

**Files:**
- Create: `capture-nondev.js`

**Step 1: 캡처 스크립트 생성**

```js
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
```

**Step 2: PNG 생성 실행**

```bash
node capture-nondev.js
```

예상 출력:
```
✓ output/20260314_비개발자클로드코드_01.png
✓ output/20260314_비개발자클로드코드_02.png
✓ output/20260314_비개발자클로드코드_03.png
✓ output/20260314_비개발자클로드코드_04.png
✓ output/20260314_비개발자클로드코드_05.png
✓ output/20260314_비개발자클로드코드_06.png
✓ output/20260314_비개발자클로드코드_07.png
✓ output/20260314_비개발자클로드코드_08.png

✅ 전체 완료!
```

**Step 3: output/ 폴더에서 PNG 8개 확인**

`output/` 폴더를 열어 `20260314_비개발자클로드코드_01~08.png` 8개 파일 생성 확인.

각 PNG를 열어 다음 확인:
- 1080×1080px 정사각형
- 텍스트 잘림 없음
- 퍼플 컬러 정상 적용
- 폰트(Noto Sans KR) 정상 로드

**Step 4: 최종 커밋**

```bash
git add capture-nondev.js
git commit -m "feat: 비개발자 카드뉴스 캡처 스크립트 및 PNG 생성 완료"
```

---

## 트러블슈팅

**폰트 로드 안 됨 (Noto Sans KR 미적용):**
- 인터넷 연결 확인 (Google Fonts CDN 필요)
- `waitForNetworkIdle` 시간 증가: `{ idleTime: 1500 }` 으로 변경

**텍스트 잘림:**
- 해당 카드 HTML에서 `font-size` 줄이거나 `line-height` 조정
- safe zone 기준: `top:80px; left:80px; right:80px; bottom:80px`

**Puppeteer 에러:**
```bash
npm install puppeteer
```
