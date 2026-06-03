# 당근마켓 실적 분석 — Black Edition v2 디자인 스펙

## 캔버스

| 항목 | 값 |
|---|---|
| 크기 | 1080 × 1350 px (4:5 세로형) |
| 출력 해상도 | 2160 × 2700 px (deviceScaleFactor: 2) |
| 포맷 | PNG |
| 배경색 | `#0A0A0A` |
| 캡처 도구 | Puppeteer (Node.js), `waitUntil: networkidle0` |
| 출력 경로 | `output/YYYYMMDD_당근실적v2_0X.png` |

---

## 컬러 팔레트

| 역할 | 값 |
|---|---|
| Background | `#0A0A0A` |
| Text primary | `#FFFFFF` |
| Accent (당근 오렌지) | `#FF7C1A` |
| Text muted | `#888` |
| Text dimmer | `#555` |
| Footer text | `#2A2A2A` |
| Border strong | `#111` |
| Border medium | `#161616` |
| Border subtle | `#1A1A1A` |
| SVG decoration | `#0D0D0D` ~ `#1E1E1E` (단계별) |

---

## 타이포그래피

| 요소 | 크기 | 굵기 | 색상 | 비고 |
|---|---|---|---|---|
| card-no | 28px | 800 | `#FF7C1A` | letter-spacing: 2px |
| eyebrow | 28px | 700 | `#FF7C1A` | letter-spacing: 4px, uppercase |
| title (커버) | 96px | 900 | `#FFFFFF` | line-height: 1.1, letter-spacing: -3px |
| title (표준) | 80px | 900 | `#FFFFFF` | line-height: 1.1, letter-spacing: -2px |
| title em | — | — | `#FF7C1A` | font-style: normal |
| subtitle | 34px | 400 | `#888` | line-height: 1.6 |
| hero-number | 144px | 900 | `#FFFFFF` | letter-spacing: -5px |
| hero-unit (em) | 80px | 900 | `#FF7C1A` | letter-spacing: -2px |
| hero-growth-val | 36px | 800 | `#FF7C1A` | — |
| hero-growth-txt | 28px | 500 | `#777` | — |
| stat-val | 52px | 900 | `#FFFFFF` | letter-spacing: -1px |
| stat-chg | 24px | 700 | `#FF7C1A` | — |
| stat-name | 30px | 500 | `#777` | — |
| insight-title | 44px | 900 | `#FFFFFF` | line-height: 1.2 |
| insight-desc | 30px | 400 | `#888` | line-height: 1.5 |
| insight-num | 26px | 800 | `#FF7C1A` | letter-spacing: 2px |
| sum-title | 38px | 800 | `#FFFFFF` | — |
| sum-num | 52px | 900 | `#FF7C1A` | — |
| footer | 22px | 600 | `#2A2A2A` | letter-spacing: 1px |

**폰트 패밀리:** `'Pretendard', 'Noto Sans KR', sans-serif`  
**CDN:** `https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css`

---

## 레이아웃 패턴

### Type A — Absolute (카드 01, 02, 04, 05, 06)

SVG 비주얼이 카드 전체에 배경처럼 깔리고, 텍스트 존이 하단에 고정되는 구조.

```
.card        position: relative; overflow: hidden;
.top-bar     position: absolute; top: 56px; left: 64px; right: 64px;
.visual-zone position: absolute; top: [카드별 상이]; left: 0; right: 0;
.text-zone   position: absolute; bottom: 56px; left: 64px; right: 64px;
.footer      inside .text-zone — padding-top: 20px; border-top: 1px solid #1A1A1A;
```

### Type B — Flex Column (카드 03, 07, 08)

헤더 존 + 콘텐츠 존(flex:1) + 푸터가 수직으로 쌓이는 구조.

```
.card         display: flex; flex-direction: column;
.top-bar      padding: 56px 64px 0; flex-shrink: 0;
.header-zone  padding: 48px 64px; border-bottom: 1px solid #161616; flex-shrink: 0;
.content-zone flex: 1; padding: 0 64px; justify-content: space-around;
.footer       padding: 20px 64px 56px; border-top: 1px solid #1A1A1A; flex-shrink: 0;
```

---

## 공통 컴포넌트

### top-bar
- 카드 번호(`card-no`)만 좌측에 표시
- 우측 브랜드명 없음 (하단 푸터에만 표기)

### footer (전 카드 공통 규칙)
- 좌: `커머스의 모든 것`
- 우: `0X / 08`
- 절대 top-bar에 중복 표기 금지

### LinkedIn Safe Zone
- 상단 160px 이내에 핵심 정보 미배치
- 카드 01은 text-zone의 left/right를 160px로 확장

---

## 카드별 스펙

### Card 01 — Cover
- Layout: Type A
- visual-zone top: `120px`
- SVG: 1080 × 600, 라인 차트 (2023–2026 Q1 매출 추이)
- text-zone left/right: **160px** (표준 64px 아닌 넓은 여백)
- title: **96px** (커버 전용 최대 크기)
- YoY badge: `rect x=700 y=55 w=210 h=46 rx=6`, fill `rgba(255,124,26,0.18)`, stroke `rgba(255,124,26,0.55)`

### Card 02 — Background
- Layout: Type A
- visual-zone top: `140px`
- SVG: 1080 × 620, 타임라인 (2015→2025+ 마일스톤)
- text-zone left/right: 64px

### Card 03 — Numbers
- Layout: Type B
- hero-zone: `2,707억` (144px + 80px em), `+43% YoY`
- stats-zone: `justify-content: space-around`
- **stat-row padding: `12px 0`** ← 확정값
- 4개 지표: 2026 Q1 매출 / 영업이익 / 연간 거래액 성장 / 신규 가입 증가

### Card 04 — Revenue
- Layout: Type A
- visual-zone top: `80px`
- SVG: 1080 × 750, `viewBox="0 0 1080 750"`, 레이더 + 로케이션 핀 다이어그램
- SVG 내용 전체: `<g transform="translate(0, 120)">` 으로 120px 하단 이동
- text-zone bottom: `56px`

### Card 05 — Services
- Layout: Type A
- visual-zone top: `130px`
- SVG: 1080 × 620, 허브-앤-스포크 (당근 플랫폼 + 4개 버티컬)
- 버티컬: 구인구직 / 부동산 / 중고차 / 당근페이

### Card 06 — Flywheel
- Layout: Type A
- visual-zone top: `120px`
- SVG: 1080 × 620, 플라이휠 (4방향 순환 화살표 + 노드 카드)
- 노드: 이용자 접점 → 광고 수요 → 수익 발생 → 서비스 투자

### Card 07 — Insight
- Layout: Type B
- insights-zone: `justify-content: space-around`
- **insight-item padding: `28px 0`** ← 확정값
- 3개 항목: 로컬 광고 / C2B 리커머스 / 커뮤니티 바이럴
- 배경 데코: `→` 기호 (260px, `#0F0F0F`)

### Card 08 — CTA
- Layout: Type B (+ cta-zone 추가)
- summary-zone: `justify-content: space-around`
- **sum-row padding: `22px 0`** ← 확정값
- 3개 요약: ① 매출 성장 / ② 버티컬 확장 / ③ 선순환 구조
- cta-zone: padding `32px 64px`, border-top `1px solid #161616`
- 액션 버튼: 💾 저장 / 🔔 팔로우 / 💬 댓글
- 배경 데코: `×3` 기호 (340px, `#0D0D0D`, bottom: 200px right: -40px)

---

## SVG 공통 주의사항

- **`fill="none"` 필수:** `<circle>` 등 장식용 SVG 요소에 `fill` 미지정 시 기본값 `black`이 적용되어 반투명 오버레이를 가림
- 데코 동심원은 반드시 `fill="none"` + `stroke` 조합 사용
- 강조 펄스 효과: 동심원 `opacity: 0.3 → 0.15` 단계적 감쇄
- 점선 패턴: `stroke-dasharray` 값은 용도별 차등 (세밀한 연결선 `3 10` ~ 굵은 구분선 `6 8`)
