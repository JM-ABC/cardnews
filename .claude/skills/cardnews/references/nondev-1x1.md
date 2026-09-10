# 기본 / 비개발자 스타일 (1080×1080)

Claude Code·IT 교육 콘텐츠용 1:1 정사각형.

> **먼저 알아둘 것 — 이 스타일은 Black Edition만큼 규격화돼 있지 않다.**
> 8장짜리 덱 하나(`cards/nondev-*.html`, 2026-03-14)가 유일한 표본이고, 카드마다 레이아웃을 개별 설계했다.
> 전 카드가 공유하는 컴포넌트는 `.desc` 하나뿐이다. 아래는 **실제로 일관된 값만** 뽑은 것이고,
> 나머지는 카드별 판단에 맡긴다. 새 카드를 만들 땐 `cards/nondev-*.html` 에서 가장 비슷한 역할의
> 카드를 열어 그 구조를 가져다 쓰는 게 가장 정확하다.
>
> 기획 의도와 장별 구성은 `docs/superpowers/specs/2026-03-14-claude-code-for-nondev-design.md` 참고.

## 캔버스

| 항목 | 값 |
|---|---|
| 크기 | 1080 × 1080 px |
| 출력 | 2160 × 2160 px (deviceScaleFactor 2), PNG |
| 폰트(본문) | `'Noto Sans KR', sans-serif` |
| 폰트(터미널 블록) | `'Courier New', monospace` |

Black Edition과 달리 **Pretendard가 아니라 Noto Sans KR**을 쓴다. 터미널 테마가 콘셉트라 코드·명령어 블록은 monospace로 간다.

## 컬러

| 역할 | 값 |
|---|---|
| accent (Claude 퍼플) | `#7C3AED` |
| 본문 잉크 | `#1A1A2E` |
| 설명문 | `#555` |
| 보조 텍스트 | `#333` |
| 터미널 배경 | `#0D0D0D` / 내부 블록 `#1A1A1A` |
| 퍼플 틴트 배경 | `#F8F0FF` |
| 경고/부정 틴트 | `#FFF5F5`, 강조 `#EF4444` |
| 긍정 틴트 | `#F0FDF4` |
| macOS 창 버튼 | 빨강 `#FF5F57` · 노랑 `#FFBD2E` · 초록 `#28C840` |

**밝은 배경과 어두운 배경을 섞어 쓰는 덱이다.** 표지와 터미널 카드는 다크(`#0D0D0D`), 설명 카드는 화이트나 옅은 틴트. Black Edition처럼 전 카드 단일 배경이 아니다.

## 타이포 (실측된 것만)

| 요소 | 크기 |
|---|---|
| 표지 제목 | 72px / 900 / `#FFFFFF` / lh 1.25 |
| 섹션 제목 (사례·CTA) | 48px |
| 강조 수치·라벨 | 40px |
| 본문·항목 | 26~28px |
| `.desc` | 26px / `#555` / lh 1.7 |
| 라벨(eyebrow) | 26px / 700 / `#7C3AED` / ls 4px |
| 터미널 상단 라벨 | 22px / `#555` / ls 1px |

## 표지 카드 골격

터미널 창을 흉내낸 다크 테마. 상단에 macOS 스타일 타이틀바.

```css
.card { width:1080px; height:1080px; background:#0D0D0D;
        font-family:'Courier New', monospace; position:relative; overflow:hidden; }

.titlebar { position:absolute; top:0; left:0; right:0; height:56px; background:#1A1A1A;
            display:flex; align-items:center; padding:0 28px; gap:12px; }
.dot { width:18px; height:18px; border-radius:50%; }
.dot.red{background:#FF5F57} .dot.yellow{background:#FFBD2E} .dot.green{background:#28C840}
.titlebar-label { font-size:22px; color:#555; margin-left:16px; letter-spacing:1px; }

.center { position:absolute; top:50%; left:50%; transform:translate(-50%,-48%);
          text-align:center; width:860px; }
.label { font-size:26px; color:#7C3AED; font-weight:700; letter-spacing:4px; margin-bottom:32px; }
.title { font-size:76px; font-weight:900; color:#FFFFFF; line-height:1.25;
         font-family:'Noto Sans KR', sans-serif; margin-bottom:32px; }
.sub   { font-size:28px; color:#444; }
.cursor{ color:#7C3AED; }
```

## 공통 규칙은 그대로 적용된다

캔버스와 팔레트만 다를 뿐, 아래는 Black Edition과 동일하다.

- 푸터: 좌 `커머스의 모든 것`, 우 `0X / 전체장수`
- 출력 경로: `output/YYYYMMDD_제목_0X.png`
- 번호는 일반 숫자, 원문자 금지
- 카드 텍스트는 명사형 (`copy-rules.md`)
- 캡처·검증 스크립트 동일 (`capture.js` 가 캔버스를 실측하므로 1:1도 그대로 동작한다)
