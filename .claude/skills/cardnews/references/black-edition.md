# Black Edition 스펙 (1080×1350)

실적·비즈니스 인사이트 콘텐츠용 4:5 세로형.

> **이 값들의 출처**: 다이소·지마켓·이마트쿠팡이츠·쿠팡2Q26 4개 덱 34장의 CSS를 실측해 다수값으로 확정했다.
> 두 곳만 다수결을 따르지 않는다 — **좌우 padding 80px**(2026-09-01 상향 규칙이 다수인 64px보다 우선)과
> **note-line 30px/`#999`**(같은 시점 규칙). 지마켓 덱은 폰트가 한 단계 큰 초기 변형이라 기준에서 제외했다.

## 캔버스

| 항목 | 값 |
|---|---|
| 크기 | 1080 × 1350 px |
| 출력 | 2160 × 2700 px (deviceScaleFactor 2), PNG |
| 배경 | `#0A0A0A` |
| 폰트 | `'Pretendard', 'Noto Sans KR', sans-serif` |
| CDN | `https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css` |

## 컬러

| 역할 | 값 |
|---|---|
| 배경 | `#0A0A0A` |
| 본문 강조 텍스트 | `#FFFFFF` |
| accent (포인트) | 주제 브랜드 컬러 — `--accent` 변수 하나로 관리 |
| 설명문 | `#888` |
| 보조 라벨 | `#777` |
| 히어로 라벨 | `#555` |
| 상단 브랜드명 | `#444` |
| note-line | `#999` |
| 푸터 | `#2A2A2A` |
| 배경 데코 | 본문 `#0F0F0F` / CTA `#0D0D0D` |
| 구분선 | 강 `#111` · 중 `#161616` · 약 `#1A1A1A` |

`#999`(note-line)를 `#888`(ins-desc)보다 살짝 밝게 두는 건 의도된 위계다 — note-line이 "종합 코멘트" 자리임을 보이게 한다.

기존 덱 accent: 다이소 `#ED1941` · 지마켓 `#00C400` · 쿠팡 `#346AFF` · 이마트쿠팡이츠 `#4971DF`

## 타이포그래피

| 요소 | 크기 | 굵기 | 색 | 기타 |
|---|---|---|---|---|
| `.card-no` | 28 | 800 | accent | ls 2px |
| `.brand` | 24 | 500 | `#444` | — |
| `.eyebrow` | 28 | 700 | accent | ls 4px, mb 16px |
| `.title` (본문) | **76** | 900 | `#FFFFFF` | lh 1.15, ls -2px, mb 24px |
| `.title` (커버) | **92** | 900 | `#FFFFFF` | lh 1.1, ls -3px |
| `.title em` | — | — | accent | `font-style: normal` |
| `.subtitle` | 34 | 400 | `#888` | lh 1.6, mb 32px |
| `.hero-label` | 24 | 600 | `#555` | ls 3px, mb 12px |
| `.hero-num` | 128 | 900 | `#FFFFFF` | lh 1, ls -4px, mb 16px |
| `.growth-val` | 34 | 800 | accent | — |
| `.growth-txt` | 28 | 500 | `#777` | — |
| `.stat-val` | 48 | 900 | `#FFFFFF` | ls -1px |
| `.stat-chg` | 24 | 700 | accent | — |
| `.stat-name` | 30 | 500 | `#777` | — |
| `.ins-num` | 26 | 800 | accent | ls 2px, mb 12px |
| `.ins-title` | 42 | 900 | `#FFFFFF` | lh 1.2, mb 10px |
| `.ins-desc` | 30 | 400 | `#888` | lh 1.5 |
| `.note-line p` | 30 | 400 | `#999` | lh 1.6 |
| `.sum-num` | 46 | 900 | accent | lh 1 |
| `.sum-title` | 30 | 800 | `#FFFFFF` | — |
| `.cta-q` | 34 | 700 | `#FFFFFF` | lh 1.5, mb 10px |
| `.cta-hint` | 28 | 400 | `#888` | — |
| `.footer` | 22 | 600 | `#2A2A2A` | ls 1px |
| `.bg-deco` (본문) | 260 | 900 | `#0F0F0F` | ls -10px, lh 1 |
| `.bg-deco` (CTA) | 340 | 900 | `#0D0D0D` | ls -15px, lh 1 |

**subtitle·설명류가 답답해 보이면** 34px/30px에서 한 단계 키우는 걸 먼저 고려한다. 헤드라인만 시원하고 설명문이 작으면 균형이 깨진 것이다.

## 간격

| 컴포넌트 | padding |
|---|---|
| `.top-bar` | `56px 80px 0` |
| `.header-zone` | `48px 80px 44px` + `border-bottom: 1px solid #161616` |
| `.content-zone` / `.insights` / `.stats-zone` / `.summary` | `0 80px` |
| `.insight-item` | `28px 0` |
| `.stat-row` | `12px 0` |
| `.sum-row` | `16px 0`, gap 26px |
| `.note-line` | `20px 80px 0` |
| `.cta-zone` | `32px 80px` + `border-top: 1px solid #161616` |
| `.footer` | `20px 80px 56px` + `border-top: 1px solid #1A1A1A` |
| `.hero-growth` gap | 16px |
| `.stat-right` gap | 10px |

**좌우 80px이 본문형 카드의 기본값이다.** 64px은 모바일에서 여백이 좁고 답답하다는 피드백으로 2026-09-01 상향했다. 기존 덱에 64px이 많이 보이는 건 그 이전에 만든 것이다.

### 항목 수와 `justify-content`

`.content-zone`·`.stats-zone`·`.insights`·`.summary` 의 `justify-content: space-around` 는 **항목이 4개일 때를 기준으로 잡힌 값**이다. 기존 덱은 stat 4개 / insight 3개가 표준이다.

항목이 그보다 적으면 세로로 균등 분배되면서 **가운데가 텅 빈다.** 항목 수가 적을 땐 둘 중 하나로 간다.

- 항목을 표준 개수(stat 4개, insight 3개)까지 채운다 — 우선 이쪽을 시도한다
- 그래도 적으면 `justify-content: flex-start` + `gap` 으로 바꾸고 상단부터 쌓는다

렌더링해서 세로 여백이 고르게 보이는지 반드시 눈으로 확인한다.

## 레이아웃 두 종류

### Type A — Absolute

SVG 비주얼이 배경처럼 깔리고 텍스트 존이 하단에 고정. 커버·중간 비주얼 카드에 쓴다.

```
.card        position: relative; overflow: hidden;
.top-bar     position: absolute; top: 56px; left: 80px; right: 80px;
.visual-zone position: absolute; top: [카드별]; left: 0; right: 0;
.text-zone   position: absolute; bottom: 56px; left: 80px; right: 80px;
.footer      .text-zone 안에 — padding-top: 20px; border-top: 1px solid #1A1A1A;
```

### Type B — Flex Column

헤더 + 콘텐츠(flex:1) + 푸터가 수직으로 쌓임. 수치·인사이트·CTA 카드에 쓴다.

```
.card         display: flex; flex-direction: column;
.top-bar      padding: 56px 80px 0; flex-shrink: 0;
.header-zone  padding: 48px 80px 44px; border-bottom: 1px solid #161616; flex-shrink: 0;
.content-zone flex: 1; padding: 0 80px; justify-content: space-around;
.footer       padding: 20px 80px 56px; border-top: 1px solid #1A1A1A; flex-shrink: 0;
```

## LinkedIn Safe Zone

**커버(01) 카드의 text-zone 좌우는 160px로 넓힌다. 절대 줄이지 않는다.**

LinkedIn에 여러 장을 한 포스트로 올리면 피드 미리보기가 그리드/콜라주로 각 타일을 자체 크롭한다. 커버 좌측 여백을 64px로 줄였다가 미리보기에서 좌측 텍스트가 잘려나간 사례가 있다(2026-08-12: "네이버"→"이버", "커머스"→"머스"). 제목이 길어지면 여백을 줄이지 말고 폰트 크기나 문구를 조정한다.

상단 160px 이내에는 핵심 정보를 두지 않는다.

여러 장을 한 번에 올릴 계획이면 **이미지 포스트보다 PDF 문서(캐러셀) 포스트를 권장**한다 — 원본 비율 그대로 나오고 그리드 크롭이 없다.

## 공통 컴포넌트

- **top-bar** — 좌측에 `card-no`만. 우측 브랜드명은 넣지 않는다(푸터에만 표기).
- **footer** — 좌 `커머스의 모든 것`, 우 `0X / 전체장수`. 전 카드 공통.

## SVG 주의사항

- **`fill="none"` 필수** — `<circle>` 등 장식 요소에 `fill` 미지정 시 기본값 `black`이 적용돼 반투명 오버레이를 가린다. 데코 동심원은 반드시 `fill="none"` + `stroke` 조합.
- 강조 펄스: 동심원 `opacity: 0.3 → 0.15` 단계적 감쇄.
- 점선: `stroke-dasharray` 를 용도별로 차등한다 (세밀한 연결선 `3 10` ~ 굵은 구분선 `6 8`).
- 커버의 그래픽 라벨(태그)은 **가리키는 지점과 리더 라인으로 시각적으로 연결**한다. 텍스트가 그래프 위에 둥둥 떠 있으면 무엇을 가리키는지 안 잡힌다.
