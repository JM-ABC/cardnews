---
name: cardnews
description: Use when creating, editing, or re-capturing 카드뉴스 image decks for LinkedIn, Instagram, or Threads — including requests naming Black Edition, 당근 스타일, 포토 훅, 비개발자 스타일, a brand-colored deck, or a caption to accompany finished cards.
---

# 카드뉴스 제작

카드 한 장 = HTML 파일 한 개. `cards/<접두사>-NN-<역할>.html` 로 쓰고 Puppeteer로 PNG를 굽는다.
페르소나는 **커머스의 모든 것 · 15년 경력 이커머스 전문가**.

## 시작 전에 반드시 확인할 4가지

작업을 시작하기 전에 아래를 확인한다. 맥락에서 명확하면 확인 없이 진행하되, 애매하면 묻는다.

| 항목 | 왜 먼저 정해야 하나 |
|---|---|
| **스타일** | 캔버스 크기가 갈린다 (4:5 vs 1:1). 나중에 바꾸면 전 카드 재작업. |
| **배포 채널** | CTA 문구가 갈린다. LinkedIn=열린 질문형, 인스타/스레드=투표형. LinkedIn 카드에 "저장/팔로우" 액션바를 넣지 않는다. |
| **포인트 컬러** | 특정 기업 실적·서비스를 다루면 그 기업 공식 브랜드 컬러로 교체할지 확인한다. hex는 추측 금지 — 아래 "브랜드 컬러 구하기" 참고. |
| **장수** | 푸터의 `0X / 전체장수` 표기와 구성이 장수에 묶여 있다. |

## 스타일 선택

| 트리거 | 스타일 | 캔버스 | 스펙 |
|---|---|---|---|
| "Black Edition", "당근 스타일", "4:5", "세로형", 실적·비즈니스 인사이트 | **Black Edition** | 1080×1350 | `references/black-edition.md` |
| "기본 스타일", "비개발자", "Claude Code", "1:1", "정사각형" | **기본** | 1080×1080 | `references/nondev-1x1.md` |
| "포토 훅", "사진 넣은 훅/커버", "지마켓 링크드인 01 스타일" | Black Edition + 애드온 | 1080×1350 | 위 + `references/photo-hook.md` |

명시가 없고 맥락으로도 안 잡히면 시작 전에 한 번 묻는다.

## 작업 순서

1. **확인** — 위 4가지. 스펙 파일을 읽는다.
2. **구성 설계** — 장별 역할(커버 / 본문 / CTA)과 헤드라인을 먼저 잡는다. 사실·수치는 이 단계에서 원문과 대조한다.
3. **카드 작성** — `templates/` 를 복사해서 시작한다. 반복 컴포넌트는 **CSS 값을 그대로 복사**한다. 카드마다 새로 만들면 값이 조금씩 달라진다.
4. **캡처** — `node .claude/skills/cardnews/scripts/capture.js --prefix <접두사> --date YYYYMMDD --title <제목>`
5. **검증** — `node .claude/skills/cardnews/scripts/check-cards.js --prefix <접두사>` 로 기계 검사 후, **캡처된 PNG를 실제로 읽어서 눈으로 확인한다**. `references/copy-rules.md` 체크리스트를 함께 돈다.
6. **캡션** — 별도 요청이 없어도 항상 만든다. `references/captions.md` 참고, `output/YYYYMMDD_제목_caption.md` 로 저장.

CSS를 고쳤으면 4번으로 돌아가 **재캡처하고 다시 눈으로 본다.** 오버플로·줄바꿈 깨짐은 렌더링해야만 보인다.

## 절대 규칙

- **출력**: `output/YYYYMMDD_제목_0X.png`. 캡션은 같은 베이스명 + `_caption.md`.
- **푸터**: 전 카드 공통. 좌 `커머스의 모든 것`, 우 `0X / 전체장수`. top-bar에 중복 표기 금지.
- **폰트**: Pretendard (jsdelivr CDN).
- **번호**: 항상 일반 텍스트 숫자 `1 2 3`. 유니코드 원문자 `①②③`·이모지 숫자 금지 — Pretendard가 적용 안 돼 다른 카드와 서체가 달라 보인다.
- **카드 이미지 텍스트는 명사형**, **SNS 캡션은 구어체.** 둘은 정반대다 — 자세한 건 `references/copy-rules.md`.

## 브랜드 컬러 구하기

추측하지 말고 순서대로 시도한다.

1. 웹서치·브랜드 가이드 페이지
2. 대부분 막혀 있으므로(뉴스룸 403 등), **이 프로젝트의 Puppeteer로 실제 사이트를 열어 computed style을 스캔**한다. `curl`은 아카마이 등 봇 차단에 막힌다. 스캔 스크립트는 1회성이므로 실행 후 삭제한다.
3. 그래도 애매하면 사용자에게 브라우저 개발자도구(F12 → Inspect → Styles 색상 스와치)로 확인을 요청한다.

컬러를 교체하면 accent로 쓰인 **모든** 값을 전 카드에서 빠짐없이 치환한다 — solid, `rgba(...)` 투명도 변형, 라이트 변형색 포함. 템플릿은 `--accent` 하나로 묶어두었으니 템플릿에서 시작했다면 변수만 바꾸면 된다.

## 스크립트

```bash
# 캡처 — 캔버스 크기는 .card 를 실측하므로 1:1/4:5 플래그가 필요 없다
node .claude/skills/cardnews/scripts/capture.js --prefix daiso --date 20260829 --title 다이소몰

# 검증 — ERROR(발행 불가) 와 WARN(확인 필요) 을 나눠 보고한다
node .claude/skills/cardnews/scripts/check-cards.js --prefix daiso
```

`check-cards.js` 가 잡는 것:

- **ERROR** — 푸터 누락 / 카드 본문 해요체 / 유니코드 원문자 / title 3줄 이상
- **WARN** — 같은 덱 안에서 반복 셀렉터의 CSS 값이 갈리는 경우. `[본문]` 표시가 붙은 것을 먼저 본다. `[커버만]`·`[CTA만]` 은 원래 다르게 쓰는 자리라 대개 의도한 차이다.

WARN에서 값이 갈리면 **다수 카드가 쓰는 값으로 통일**한다. 특정 카드만 텍스트가 길어서 줄여야 할 것 같으면, 폰트 크기를 낮추기 전에 **문구를 압축해 통일 값을 유지**하는 쪽을 먼저 시도한다.

기존 `capture-*.js` 17개는 과거 덱 재현용으로 남겨둔 것이다. 새 덱에는 쓰지 말고 위 범용 스크립트를 쓴다.

## 자주 하는 실수

| 실수 | 바로잡기 |
|---|---|
| 덱마다 캡처 스크립트를 새로 작성 | `scripts/capture.js` 하나로 끝난다 |
| 카드 설명문을 "~예요/~네요"로 | 명사형·대시(—) 압축. 해요체는 note-line과 CTA 요청문만 |
| 헤드라인이 3줄 | 최대 2줄. 줄을 늘리지 말고 문구를 재배치해 압축 |
| 다른 카드를 가리키는 문구("다음 장에서") | 낱장 노출을 전제로, 카드 하나만으로 완결되게 |
| 눈으로만 훑고 발행 | `check-cards.js` 를 돌린다. 8번 76px / 9번 68px 같은 편차는 눈으로 안 잡힌다 |
| 캡처만 하고 PNG를 안 봄 | 캡처된 PNG를 실제로 읽어서 오버플로·잘림을 확인한다 |
