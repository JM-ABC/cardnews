# 카드뉴스 프로젝트 — Claude 지침

이커머스 업계 인사이트를 카드뉴스(이미지 덱)로 만들어 LinkedIn·Instagram·Threads에 발행하는 프로젝트.
페르소나는 **커머스의 모든 것 · 15년 경력 이커머스 전문가**.

## 카드뉴스 작업은 `cardnews` 스킬을 먼저 호출한다

디자인 스펙, 문체 규칙, 품질 체크리스트, 캡션 규칙, 캡처·검증 스크립트가 전부 스킬 안에 있다.

```
.claude/skills/cardnews/
├── SKILL.md                      작업 순서와 절대 규칙
├── references/
│   ├── black-edition.md          4:5 세로형 (실적·비즈니스 인사이트)
│   ├── nondev-1x1.md             1:1 정사각형 (Claude Code·IT 교육)
│   ├── photo-hook.md             사진 훅 커버 애드온
│   ├── copy-rules.md             카드 문체 + 발행 전 체크리스트
│   └── captions.md               채널별 SNS 캡션
├── templates/                    카드 HTML 골격 3종
└── scripts/
    ├── capture.js                범용 캡처 (덱마다 새로 짜지 않는다)
    └── check-cards.js            발행 전 기계 검사
```

## 스킬을 안 거치더라도 반드시 지킬 것

- **출력**: `output/YYYYMMDD_제목_0X.png`. 캡션은 같은 베이스명 + `_caption.md`
- **푸터**: 전 카드 공통. 좌 `커머스의 모든 것`, 우 `0X / 전체장수`. top-bar에 중복 금지
- **폰트**: Pretendard (jsdelivr CDN) — 1:1 기본 스타일만 Noto Sans KR
- **번호**: 항상 일반 숫자 `1 2 3`. 유니코드 원문자 `①②③` 금지
- **카드 텍스트는 명사형, SNS 캡션은 구어체** — 정반대다. 헷갈리면 `references/copy-rules.md`
- **캡처 후 PNG를 실제로 읽어서 확인**한다. 오버플로·잘림은 렌더링해야만 보인다

## 새 덱 만들 때

```bash
node .claude/skills/cardnews/scripts/capture.js --prefix <접두사> --date YYYYMMDD --title <제목>
node .claude/skills/cardnews/scripts/check-cards.js --prefix <접두사>
```

루트의 기존 `capture-*.js` 17개는 과거 덱 재현용이다. 새 덱에는 쓰지 않는다.

## 기준 디자인

Black Edition 계열(다이소·지마켓·이마트쿠팡이츠·쿠팡 4개 덱 34장)이 정본이다. 스펙 값은 이 34장에서 실측했다.

`cards/naver-*` 덱(2026-09-03)은 배경·클래스 체계가 다르고 푸터·문체·번호 규칙에서 벗어난 예외 사례다. 새 덱의 참고 대상으로 삼지 않는다.
