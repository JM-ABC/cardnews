# 카드뉴스

LinkedIn용 카드뉴스를 HTML로 제작하고 PNG로 자동 캡처하는 툴.

---

## 제작 과정

```
1. 기획        →  주제·타겟·핵심 메시지·카드 구성(8장) 결정
2. 디자인 스펙  →  색상·타이포·레이아웃 토큰 정의 (design.md)
3. HTML 카드   →  카드별 HTML + shared.css로 디자인 구현
4. PNG 캡처   →  Puppeteer로 1080×1350px PNG 자동 추출
5. 발행        →  LinkedIn 업로드
```

각 시리즈는 `docs/plans/`에 기획 문서, `docs/superpowers/specs/`에 디자인 스펙을 먼저 작성한 뒤 구현합니다.

---

## 디자인 스킬

### 레이아웃
- **1080×1350px 세로형 (4:5)** — LinkedIn 피드 최적 비율
- **Safe Zone 80px** — 피드 크롭 방지
- 상단 40~45%: 텍스트 (배지 + 제목 + 본문)
- 하단 45~50%: 시각 블록 (풀 width 세로 스택)

### 색상 시스템
| 항목 | 값 |
|------|-----|
| 배경 | 다크 네이비 `#111827` |
| 제목 | 흰색 `#F9FAFB` |
| 본문 | 밝은 회색 `#D1D5DB` |
| 포인트 (기본) | 퍼플 `#A855F7` — 시리즈마다 교체 |
| 카드 내부 박스 | `#1F2937` / 테두리 `#374151` |
| 배경 글로우 | `radial-gradient` 포인트 컬러 15% opacity |

### 타이포그래피
- **폰트:** GmarketSans → Pretendard → Noto Sans KR
- 표지 제목 62px / 카드 제목 52~58px / 본문 34px
- **굵기 대비 원칙:** 본문 400 → 핵심 수치 600 → 최중요 키워드 700+흰색
- 한 문장 내 강조는 최대 1~2개

### 컴포넌트
- **아이템 행:** 이모지(48px) + label(Bold) + desc(gray) 조합
- **하이라이트 박스:** 포인트 컬러 좌측 보더 + 반투명 배경
- **비교 박스:** 부정(레드 계열) / 긍정(포인트 컬러) 대비
- **카드 슬라이드 구조:** 8장 고정 (표지 → 페인포인트 → 포인트 3~5개 → CTA)

---

## 구조

```
cards/      # 카드뉴스 HTML 소스 (시리즈별)
output/     # 캡처된 PNG 결과물
docs/       # 기획 및 디자인 문서
capture*.js # 시리즈별 Puppeteer 캡처 스크립트
design.md   # 디자인 스펙 (공통 가이드)
```

## 시리즈

| 파일 접두사 | 주제 |
|------------|------|
| `card-` | Claude Code 바이브코딩 |
| `nondev-` | 비개발자를 위한 Claude Code |
| `ai-` | AI 활용 전략 |
| `notebook-` | Google NotebookLM |
| `coupang-` | 쿠팡 물류 전략 |
| `naver-` | 네이버 커머스 전략 |
| `war-` | 커머스 전쟁 |

---

## 사용법

```bash
# 패키지 설치
npm install

# 특정 시리즈 캡처
node capture.js          # Claude Code 바이브코딩
node capture-nondev.js   # 비개발자용
node capture-ai.js       # AI 전략
node capture-notebook.js # NotebookLM
node capture-coupang.js  # 쿠팡
node capture-naver.js    # 네이버
node capture-war.js      # 커머스 전쟁
```

캡처된 PNG는 `output/` 폴더에 `YYYYMMDD_시리즈명_01.png` 형식으로 저장됩니다.

## 새 시리즈 만들기

1. `docs/plans/`에 기획 문서 작성
2. `cards/`에 HTML 파일 추가 (`시리즈명-01-cover.html` ~ `08-cta.html`)
3. `cards/shared.css` 공통 스타일 참고, 포인트 컬러만 교체
4. `capture.js` 복사해서 경로 수정
5. `node capture-시리즈명.js` 실행
