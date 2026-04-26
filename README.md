# 카드뉴스

LinkedIn용 카드뉴스를 HTML로 제작하고 PNG로 자동 캡처하는 툴.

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

## 카드 규격

- **사이즈:** 1080×1350px (4:5 세로형)
- **배경:** 다크 네이비 `#111827`
- **폰트:** GmarketSans → Pretendard → Noto Sans KR
- **Safe Zone:** 상하좌우 80px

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

1. `cards/` 에 HTML 파일 추가 (`시리즈명-01-cover.html` ~ `08-cta.html`)
2. `cards/shared.css` 공통 스타일 참고
3. `capture.js` 복사해서 경로 수정
4. `node capture-시리즈명.js` 실행
