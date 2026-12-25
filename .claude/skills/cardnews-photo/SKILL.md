---
name: cardnews-photo
description: Use when creating 카드뉴스 in the photo-chip style — full-bleed photos, highlight chips, hand-drawn marks, question headlines, 해요체 card copy. Default style for LinkedIn/Instagram decks since 2026-11-09 (쿠팡 3분기 덱). Trigger on "카드뉴스 만들어줘", "포토 칩 스타일", "쿠팡 3분기 스타일", "테니스픽 느낌", or any new deck unless the user names Black Edition / 기본 1:1.
---

# 카드뉴스 — 포토 칩 스타일

사진을 크게 깔고, 형광 칩과 손그림 표시로 핵심을 짚고, 질문형 제목과 말하는 투 본문으로 읽히게 만드는 스타일.
레퍼런스: 테니스픽 인스타 게시물(instagram.com/p/DfVbRq5kn7y). 기준 덱: `cards/coupang3q26-*` (2026-11-09, 사용자 "너무 좋아" 승인).

기존 `cardnews` 스킬(Black Edition·기본 1:1)과 별개다. 캡처·검사 스크립트는 `cardnews` 스킬 것을 그대로 쓴다.

## 시작 전 확인

| 항목 | 기본값 |
|---|---|
| 캔버스 | 1080×1350 (4:5) |
| 포인트 컬러 | 주제 기업 브랜드 컬러. `--accent`(칩·그래프), `--accent-lt`(어두운 배경 위 강조 글자, accent보다 한 톤 밝게) |
| 장수 | 6~8장. 사진 장과 그래프 장을 번갈아 배치 |
| 배포 채널 | LinkedIn은 PNG 낱장 이미지로 올린다. **PDF(문서 게시물)는 만들지 않는다** (반응률 급락) |

## 내용 원칙

- **장 구성은 사용자 블로그 글 흐름을 따른다.** 참고 기사의 프레임·표현을 옮기지 않는다. 기사는 사실 확인용.
- 1장 제목은 덱 전체가 답하는 **질문**으로 (예: "쿠팡은 왜 지금 대만에 더 투자할까요?").
- 1장 사진은 글의 주인공 쪽(한국 기업이면 한국 현장 사진). 해외 이야기는 뒤쪽 장에 해당 국가 이미지.
- 숫자는 블로그 최종본(사실 확인 끝난 것)에서만 가져온다. 새 숫자를 쓰면 출처를 확인하고 사용자에게 알린다.
- 곁가지 문장은 넣지 않는다 (예: 장 주제와 무관한 경쟁사 매출 한 줄).
- 마지막 장 마무리 문구: "여러분 생각은 어떠세요? 댓글로 나눠주세요." ("현장에서 보시는 의견" 같은 어색한 표현 쓰지 않음)

## 문구 규칙 (기존 cardnews와 다름)

- **카드 문구는 해요체.** 칩·제목·본문 모두. `check-cards.js`의 "해요체" ERROR는 이 스타일에선 의도된 것이니 무시한다 (다른 ERROR·WARN은 확인).
- 제목은 질문형 또는 짧은 사실형, 2줄 이내. 강조어는 `<em>` (accent-lt 색).
- 본문은 2~3문장, 한 문장 한 줄. 핵심 숫자만 `<b>`.
- 칩은 짧은 사실 한 줄 ("세 분기 연속 영업손실", "대만 와우 회원 1년 새 2배 이상").
- 블로그 톤 금지어(가르치는 말투, "읽혀요", 과장 동사, "比" 등)는 그대로 지킨다.

## 레이아웃 두 가지

### 사진 장 (`templates/photo-card.html`)
- 사진: 위쪽 640~1000px 높이 전면, `object-fit: cover`, 아래로 `#0A0A0A`까지 그라데이션. 맨 위도 살짝 어둡게(로고 가독성).
- 왼쪽 위: 로고 `커머스의 모든 것` 한 줄 + `COMMERCE INSIGHT`. 오른쪽 위: 선택적으로 `● 카테고리`.
- 아래 텍스트 블록: 칩 → 제목 → 본문. 사진과 텍스트 사이가 비지 않게 `top`/`bottom`을 눈으로 맞춘다.
- 손그림: 사진 속 핵심 하나를 원으로 감쌀 수 있다(본문 장에서만). **1장(훅)에는 손그림을 넣지 않는다** (화살표·동그라미 모두 사용자가 삭제 요청, 2026-11-10).

### 그래프 장 (`templates/chart-card.html`)
- 배경은 어둡게. 오른쪽 위에 칩 두 줄(말하는 투, 예: "매출은 1년 새 10.7% 늘었어요" / "그런데 영업손실 6,423억원").
- 가운데 SVG 그래프(전체 폭 952px). 범례 대신 손그림 점선 화살표 + 흰 라벨로 직접 가리키거나, 핵심 지점을 손그림 원으로 표시.
- 아래: 질문형 제목 + 본문 2~3줄.
- 원·화살표가 숫자 라벨을 가리지 않는지 반드시 확인.

### 공통
- 하단 푸터: 왼쪽 사진 출처(있을 때), 오른쪽 `0X / 전체`. 브랜드명은 넣지 않는다(왼쪽 위 로고 하나만). 검사 스크립트용으로 `<span class="brandname">커머스의 모든 것</span>`을 숨김 처리해 둔다.
- 손그림 선은 같은 path를 두 번 그린다: 아래 `#0A0A0A` 두꺼운 그림자(opacity .55) + 위 색 선. `stroke-linecap/linejoin: round`.
- 원본 사진 600~700px도 괜찮다(사용자 확인). 이미지는 `assets/<덱접두사>-<이름>.png|jpg`로 아스키 파일명 저장.

## 작업 순서

1. 블로그 최종본을 읽고 장 구성(사진 장/그래프 장)과 제목을 먼저 잡는다.
2. 이미지 수집: 기사 사진(출처 표기), 기업 사이트·앱 캡처(Puppeteer), 공식 프로모션 이미지. 기사 사진을 그대로 덱 전체에 쓰지 말고 장마다 다른 출처를 섞는다.
3. 카드 작성: `examples/coupang3q26_gen.py`처럼 파이썬 생성 스크립트 하나로 전 장을 만들면 CSS가 일관된다. scratchpad에 두고 `cards/<접두사>-NN-<역할>.html`로 출력.
4. 캡처: `node .claude/skills/cardnews/scripts/capture.js --prefix <접두사> --date YYYYMMDD --title <제목> --out <scratchpad>/out` 후 `output/`로 복사 (output의 PNG가 열려 있으면 잠겨서 바로 저장이 실패한다).
5. 검사: `node .claude/skills/cardnews/scripts/check-cards.js --prefix <접두사>` (해요체 ERROR는 무시) + **PNG를 전부 열어 눈으로 확인**: 잘림, 겹침, 빈 공간, 푸터 위치.
6. 캡션: `output/YYYYMMDD_제목_caption.md`. LinkedIn 본문 + 첫 댓글(블로그 링크·오픈채팅·출처·사진 출처). 규칙은 `cardnews/references/captions.md`.
