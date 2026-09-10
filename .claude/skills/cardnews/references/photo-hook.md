# 포토 훅 커버 (애드온)

Black Edition의 **1번 카드에만** 실사진을 전면으로 얹는 애드온. 02~N번 카드는 `black-edition.md` 그대로 간다. 캔버스 1080×1350, 배경 `#0A0A0A`.

## 언제 쓰나

실적·비즈니스 인사이트 덱인데 도입부에서 **화제성 있는 실제 장면**(광고·이벤트·제품 사진)을 훅으로 던지고 싶을 때. 예: 지마켓 반등 덱의 1번 = 가요대잔치 캠페인 화면.

## 핵심 원칙: 훅 ≠ 커버

1번(포토 훅)과 2번(그래프 커버)이 **둘 다 커버처럼 보이면 안 된다.** 역할을 분리한다.

| 카드 | 역할 | 특징 |
|---|---|---|
| 01 포토 훅 | 스크롤 스토퍼 | 사진 전면 + 짧고 강한 헤드라인 1줄. **마스트헤드("커머스 인사이트 Vol.NN")·정형 인사이트 박스 없음** |
| 02 커버 | 진짜 표지 | 마스트헤드 eyebrow + 큰 타이틀 + 그래프/핵심 비주얼 |

마스트헤드와 Vol. 표기는 **02에만**. 01에는 짧은 훅 라벨(pill)만 둔다.

## 이미지 준비

- **아스키 파일명으로 복사해서 참조한다**: `assets/<주제>-hook.webp`. 한글·이중확장자 파일명은 `file://` 캡처에서 깨질 수 있다.
- `<img>` 에 `object-fit: cover`, `object-position` 으로 핵심 피사체(로고·얼굴)가 상단에 오게 조정.
- 콜라주처럼 정보가 많은 이미지는 상단 1~2행만 보이도록 `object-position: center 20~22%`.

## CSS 골격 (검증된 값)

```css
.card { width:1080px; height:1350px; background:#0A0A0A; position:relative; overflow:hidden; color:#FFF; }

/* 전면 배경 이미지 */
.bg-img { position:absolute; inset:0; z-index:0; }
.bg-img img { width:100%; height:100%; object-fit:cover; object-position:center 22%; }

/* 스크림: 상단 사진은 살리고 하단은 텍스트용으로 어둡게 */
.scrim { position:absolute; inset:0; z-index:1;
  background: linear-gradient(180deg,
    rgba(10,10,10,0.55) 0%, rgba(10,10,10,0.08) 20%,
    rgba(10,10,10,0.30) 40%, rgba(10,10,10,0.92) 58%, #0A0A0A 78%); }

.top-bar { position:absolute; top:56px; left:64px; right:64px; z-index:3;
  display:flex; justify-content:space-between; align-items:center; }
.card-no { font-size:28px; font-weight:800; color:var(--accent); text-shadow:0 2px 12px rgba(0,0,0,.6); }
.img-cap { font-size:20px; font-weight:600; color:rgba(255,255,255,.82);   /* 사진 출처·설명 */
  background:rgba(0,0,0,.42); padding:8px 16px; border-radius:20px; }

.text-zone { position:absolute; bottom:56px; left:96px; right:96px; z-index:3; }
.kicker { display:inline-block; font-size:26px; font-weight:800; color:var(--accent);
  border:2px solid var(--accent-55); border-radius:999px; padding:8px 22px; margin-bottom:30px; }
.headline { font-size:78px; font-weight:900; line-height:1.12; letter-spacing:-3px; margin-bottom:26px; }
.headline em { color:var(--accent); font-style:normal; }
.subline { font-size:36px; font-weight:400; color:#BBB; line-height:1.5; margin-bottom:40px; }
.subline b { color:#FFF; font-weight:700; }
.footer { padding-top:22px; border-top:1px solid rgba(255,255,255,.14);
  display:flex; justify-content:space-between; font-size:22px; color:#6A6A6A; font-weight:600; }
```

**여백 위계**: 포토 훅 텍스트존 96px > 일반 본문 카드 80px. 포토 훅은 이 96px을 그대로 유지한다(80px 상향 규칙의 적용 대상이 아니다).

**헤드라인 78px 이하** — LinkedIn 규칙.

`--accent` 는 주제 브랜드 컬러, `--accent-55` 는 같은 색의 55% 투명도 변형.

## 캡처 후 반드시 확인

- 헤드라인·서브라인이 사진 위 밝은 영역에 겹쳐 안 읽히지 않는가 → 안 읽히면 스크림의 58% 지점 opacity를 `0.92 → 1.0` 방향으로 올린다.
- 하단 푸터(`커머스의 모든 것` + `0X / 전체장수`)까지 잘림 없이 들어가는가.
- 헤드라인 강조(em)가 어미·조사가 아닌 핵심 명사에 걸렸는가.
