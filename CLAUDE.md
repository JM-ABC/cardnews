# 카드뉴스 프로젝트 — Claude 지침

## 디자인 스펙 인덱스

카드뉴스 제작 요청 시, 아래 두 스펙 중 하나를 명시하거나 맥락에서 유추하여 해당 파일을 먼저 읽고 작업한다.

| 스타일명 | 사이즈 | 포인트 컬러 | 용도 | 스펙 파일 |
|---|---|---|---|---|
| **기본 / 비개발자 스타일** | 1080×1080 (1:1) | 퍼플 `#7C3AED` | Claude Code·IT 교육 콘텐츠 | `docs/superpowers/specs/2026-03-14-claude-code-for-nondev-design.md` |
| **Black Edition** | 1080×1350 (4:5) | 오렌지 `#FF7C1A` | 실적 분석·비즈니스 인사이트 콘텐츠 | `docs/karrot-v2-design-spec.md` |

### 스타일 선택 규칙
- 사용자가 "Black Edition", "당근 스타일", "4:5", "세로형"이라고 하면 → **Black Edition** 스펙 사용
- 사용자가 "기본 스타일", "비개발자", "Claude Code", "1:1", "정사각형"이라고 하면 → **기본** 스펙 사용
- 명시가 없으면 작업 시작 전에 어느 스타일을 쓸지 한 번 확인한다

## 공통 규칙 (항상 적용)

- 출력 경로: `output/` 폴더, 파일명 형식 `YYYYMMDD_제목_0X.png`
- 캡처 도구: Puppeteer, `waitUntil: networkidle0`
- 푸터: 좌측 `커머스의 모든 것`, 우측 `0X / 전체장수` — 전 카드 공통, top-bar 중복 금지
- 폰트: Pretendard (CDN jsdelivr)
