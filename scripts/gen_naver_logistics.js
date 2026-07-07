const puppeteer = require('puppeteer');

const OUT = 'C:/Users/USER/Desktop/카드뉴스/output';
const DATE = '20260707';
const SLUG = '네이버물류전쟁';
const N = 7;
const FONT = 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css';

function page(css, body) {
  return `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<link rel="stylesheet" href="${FONT}">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{background:#000}
.card{
  width:1080px;height:1350px;
  background:#0A0A0A;
  font-family:'Pretendard','Noto Sans KR',sans-serif;
  color:#fff;
  position:relative;overflow:hidden;
}
.bar{position:absolute;top:56px;left:64px;right:64px;display:flex;justify-content:space-between;align-items:center;z-index:10}
.no{font-size:28px;font-weight:800;color:#03C75A;letter-spacing:2px}
.ey{font-size:26px;font-weight:700;color:#03C75A;letter-spacing:4px;text-transform:uppercase;margin-bottom:18px}
em{color:#03C75A;font-style:normal}
.ft{display:flex;justify-content:space-between;align-items:center;padding-top:20px;border-top:1px solid #1A1A1A;font-size:22px;font-weight:600;color:#2A2A2A;letter-spacing:1px}
${css}
</style>
</head>
<body><div class="card">${body}</div></body>
</html>`;
}

function ft(n) {
  return `<div class="ft"><span>커머스의 모든 것</span><span>${String(n).padStart(2,'0')} / ${N}</span></div>`;
}

const cards = [

/* ── 01 COVER ─────────────────────────────────────── */
page(`
  .vz{position:absolute;top:110px;left:0;right:0;pointer-events:none}
  .tz{position:absolute;bottom:56px;left:160px;right:160px}
  .ttl{font-size:72px;font-weight:900;line-height:1.22;letter-spacing:-2px;margin-bottom:24px}
  .sub{font-size:32px;font-weight:400;color:#888;line-height:1.6;margin-bottom:18px}
  .date{font-size:23px;font-weight:600;color:#555;letter-spacing:1px}
`,`
  <div class="bar"><span class="no">01</span></div>
  <div class="vz">
    <svg width="1080" height="760" viewBox="0 0 1080 760" fill="none">
      <line x1="0" y1="380" x2="1080" y2="380" stroke="#0F0F0F" stroke-width="0.5"/>
      <path d="M120 500 L360 300 L620 460 L860 260 L1000 340" stroke="#1E1E1E" stroke-width="1.5" fill="none" stroke-dasharray="3 10"/>
      <path d="M120 500 L360 300 L620 460" stroke="#03C75A" stroke-width="2" fill="none" opacity="0.8"/>
      <circle cx="120" cy="500" r="9" fill="#2A2A2A"/>
      <circle cx="360" cy="300" r="9" fill="#2A2A2A"/>
      <circle cx="620" cy="460" r="12" fill="#03C75A"/>
      <circle cx="620" cy="460" r="24" stroke="#03C75A" stroke-width="1" fill="none" opacity="0.35"/>
      <circle cx="620" cy="460" r="40" stroke="#03C75A" stroke-width="0.6" fill="none" opacity="0.15"/>
      <circle cx="860" cy="260" r="9" fill="#222"/>
      <circle cx="1000" cy="340" r="9" fill="#222"/>
      <line x1="620" y1="196" x2="620" y2="424" stroke="#03C75A" stroke-width="1.5" stroke-dasharray="2 8" opacity="0.6"/>
      <rect x="495" y="96" width="250" height="92" rx="14" fill="rgba(3,199,90,0.1)" stroke="rgba(3,199,90,0.4)" stroke-width="1"/>
      <text x="620" y="138" font-size="27" font-weight="800" fill="#4ADE80" text-anchor="middle" font-family="Pretendard">자체 물류센터</text>
      <text x="620" y="170" font-size="21" font-weight="600" fill="#8FA89A" text-anchor="middle" font-family="Pretendard">검토 중 — 지금 이 지점</text>
    </svg>
  </div>
  <div class="tz">
    <div class="ey">COMMERCE INSIGHT VOL.120</div>
    <h1 class="ttl">네이버는 왜 25년 만에<br><em>물류센터</em>를 검토할까</h1>
    <p class="sub">쿠팡과의 진짜 승부는<br>이제부터예요</p>
    <p class="date">2026년 7월 둘째 주</p>
    ${ft(1)}
  </div>
`),

/* ── 02 왜 지금인가 — 배경 + 숫자 ────────────────────── */
page(`
  .card{display:flex;flex-direction:column}
  .hz{padding:140px 64px 24px;border-bottom:1px solid #161616;flex-shrink:0}
  .hz h2{font-size:66px;font-weight:900;line-height:1.15;letter-spacing:-2px;margin-bottom:10px}
  .cz{flex:1;padding:28px 64px;display:flex;flex-direction:column;gap:22px;justify-content:center}
  .hero{background:rgba(3,199,90,0.07);border:1px solid rgba(3,199,90,0.32);border-radius:18px;padding:32px 34px;display:flex;align-items:center;justify-content:space-between}
  .hero-num{font-size:64px;font-weight:900;color:#03C75A;line-height:1;letter-spacing:-2px}
  .hero-r{text-align:right}
  .hero-lbl{font-size:27px;font-weight:700;color:#fff;margin-bottom:8px}
  .hero-tag{display:inline-block;background:rgba(3,199,90,0.16);border-radius:8px;font-size:23px;font-weight:800;color:#4ADE80;padding:6px 16px}
  .tl-item{display:flex;gap:22px;align-items:flex-start;background:#0F0F0F;border:1px solid #1A1A1A;border-radius:12px;padding:24px 28px}
  .tl-item.hi{background:rgba(3,199,90,0.06);border-color:rgba(3,199,90,0.35)}
  .tl-year{font-size:27px;font-weight:900;color:#03C75A;min-width:108px;flex-shrink:0}
  .tl-label{font-size:30px;font-weight:800;margin-bottom:6px}
  .tl-desc{font-size:24px;color:#888;line-height:1.45}
  .fz{padding:20px 64px 56px;border-top:1px solid #1A1A1A;flex-shrink:0}
`,`
  <div class="bar"><span class="no">02</span></div>
  <div class="hz">
    <div class="ey">WHY NOW</div>
    <h2>3.4배 커진 커머스,<br>25년 만의 <em>방향 전환</em></h2>
  </div>
  <div class="cz">
    <div class="hero">
      <div class="hero-num">30.6<span style="font-size:30px">%</span></div>
      <div class="hero-r">
        <div class="hero-lbl">전체 매출 중 커머스 비중</div>
        <div class="hero-tag">2020년 20.5% → 2025년 30.6%, 매출은 3.4배</div>
      </div>
    </div>
    <div class="tl-item">
      <div class="tl-year">2001</div>
      <div>
        <div class="tl-label">쇼핑 사업 시작, 외주 물류</div>
        <div class="tl-desc">배송은 처음부터 외부 물류회사의 몫이었어요</div>
      </div>
    </div>
    <div class="tl-item">
      <div class="tl-year">2020~21</div>
      <div>
        <div class="tl-label">네이버 풀필먼트 얼라이언스</div>
        <div class="tl-desc">CJ대한통운·파스토·품고와 협력, 도착보장 출시</div>
      </div>
    </div>
    <div class="tl-item hi">
      <div class="tl-year">2026.04→07</div>
      <div>
        <div class="tl-label">최수연 대표 발언 → 검토 보도</div>
        <div class="tl-desc">"물류 직접 투자 검토" 발언 석 달 만에 자체 물류센터 검토 착수</div>
      </div>
    </div>
  </div>
  <div class="fz">${ft(2)}</div>
`),

/* ── 03 쿠팡 vs 네이버 — 물류 체급 차이 ───────────────── */
page(`
  .card{display:flex;flex-direction:column}
  .hz{padding:140px 64px 28px;border-bottom:1px solid #161616;flex-shrink:0}
  .hz h2{font-size:62px;font-weight:900;line-height:1.15;letter-spacing:-2px;margin-bottom:10px}
  .cz{flex:1;padding:28px 64px;display:flex;flex-direction:column;gap:20px}
  .grid2{display:grid;grid-template-columns:1fr 1fr;gap:18px;flex:1}
  .box{border-radius:16px;padding:30px 26px;display:flex;flex-direction:column;gap:20px;justify-content:center}
  .box-a{background:#0F0F0F;border:1px solid #1A1A1A}
  .box-b{background:rgba(3,199,90,0.05);border:1px solid rgba(3,199,90,0.25)}
  .btit{font-size:34px;font-weight:900;margin-bottom:2px}
  .bsub{font-size:22px;color:#666;margin-bottom:6px}
  .bitem{font-size:25px;color:#ccc;line-height:1.5;padding-bottom:16px;border-bottom:1px solid #1A1A1A}
  .bitem:last-child{border-bottom:none;padding-bottom:0}
  .bitem b{display:block;color:#fff;font-size:30px;font-weight:900;margin-bottom:4px}
  .box-b .bitem b{color:#03C75A}
  .warn{background:rgba(3,199,90,0.06);border:1px solid rgba(3,199,90,0.25);border-radius:12px;padding:24px 26px}
  .warn-t{font-size:24px;color:#ccc;line-height:1.55}
  .warn-t em{color:#03C75A;font-weight:700}
  .fz{padding:20px 64px 56px;border-top:1px solid #1A1A1A;flex-shrink:0}
`,`
  <div class="bar"><span class="no">03</span></div>
  <div class="hz">
    <div class="ey">A 10-YEAR GAP</div>
    <h2>쿠팡과 네이버,<br>물류 <em>체급 차이</em></h2>
  </div>
  <div class="cz">
    <div class="grid2">
      <div class="box box-a">
        <div class="btit">쿠팡</div>
        <div class="bsub">2014년부터 10년 넘게 투자</div>
        <div class="bitem"><b>10조원+</b>누적 물류 투자 (2014~2026)</div>
        <div class="bitem"><b>336개</b>대형 물류센터 9개 + 캠프 227개</div>
        <div class="bitem"><b>9만명+</b>직접 고용 물류 인력</div>
      </div>
      <div class="box box-b">
        <div class="btit" style="color:#03C75A">네이버</div>
        <div class="bsub">이제 막 검토를 시작한 단계</div>
        <div class="bitem"><b>0곳</b>자체 소유 물류센터 (전량 외주)</div>
        <div class="bitem"><b>25년</b>외주 체제 유지, 이제 전환 검토</div>
        <div class="bitem"><b>수도권</b>우선 검토 중인 거점 범위</div>
      </div>
    </div>
    <div class="warn">
      <div class="warn-t">과징금 6,246억원에 영업손실까지 겹쳤지만, 쿠팡은 <em>2024~2026년 3조원 추가 투자</em>를 멈추지 않고 있어요 — 격차는 저절로 좁혀지지 않아요</div>
    </div>
  </div>
  <div class="fz">${ft(3)}</div>
`),

/* ── 04 네이버가 물류에 진심인 이유 ───────────────────── */
page(`
  .card{display:flex;flex-direction:column}
  .hz{padding:140px 64px 24px;border-bottom:1px solid #161616;flex-shrink:0}
  .hz h2{font-size:60px;font-weight:900;line-height:1.15;letter-spacing:-2px;margin-bottom:10px}
  .hz p{font-size:26px;color:#888;line-height:1.5}
  .cz{flex:1;padding:26px 64px;display:flex;flex-direction:column;gap:18px;justify-content:center}
  .why{display:flex;gap:20px;align-items:flex-start;padding:24px 26px;background:#0F0F0F;border:1px solid #1A1A1A;border-radius:12px}
  .wnum{font-size:40px;font-weight:900;color:#03C75A;flex-shrink:0;line-height:1;width:44px;text-align:center}
  .wtit{font-size:29px;font-weight:900;margin-bottom:7px}
  .wtxt{font-size:24px;font-weight:400;color:#888;line-height:1.45}
  .quote{margin-top:8px;background:rgba(3,199,90,0.07);border-left:5px solid #03C75A;border-radius:12px;padding:26px 28px}
  .quote-t{font-size:26px;color:#ccc;line-height:1.55;margin-bottom:10px}
  .quote-s{font-size:22px;color:#666;font-weight:600}
  .fz{padding:20px 64px 56px;border-top:1px solid #1A1A1A;flex-shrink:0}
`,`
  <div class="bar"><span class="no">04</span></div>
  <div class="hz">
    <div class="ey">WHY LOGISTICS, WHY NOW</div>
    <h2>네이버는 왜 지금<br>물류에 <em>진심</em>일까</h2>
    <p>단순히 쿠팡을 따라가는 게 아니에요</p>
  </div>
  <div class="cz">
    <div class="why">
      <div class="wnum">1</div>
      <div>
        <div class="wtit">배송 데이터가 곧 자산이에요</div>
        <div class="wtxt">누가 언제 무엇을 받았는지 아는 것 자체가 추천·광고 정밀도를 높이는 원료가 돼요</div>
      </div>
    </div>
    <div class="why">
      <div class="wnum">2</div>
      <div>
        <div class="wtit">셀러를 지키는 무기예요</div>
        <div class="wtxt">스마트스토어 셀러가 개별 계약 없이 빠른 배송을 쓸 수 있다면, 쿠팡으로 옮길 이유가 줄어요</div>
      </div>
    </div>
    <div class="why">
      <div class="wnum">3</div>
      <div>
        <div class="wtit">결국 광고 매출과 이어져요</div>
        <div class="wtxt">배송 품질이 좋아지면 재구매율·체류시간이 늘고, 이는 검색광고 회사 네이버의 본업과 직결돼요</div>
      </div>
    </div>
    <div class="quote">
      <div class="quote-t">"건당 배송비를 완화하면서도 물류 데이터를 확보할 수 있는 최적의 구조를 검토하고 있다"</div>
      <div class="quote-s">— 최수연 네이버 대표, 2026.04 1분기 컨퍼런스콜</div>
    </div>
  </div>
  <div class="fz">${ft(4)}</div>
`),

/* ── 05 중국 사례 — 징동 vs 차이니아오 ────────────────── */
page(`
  .card{display:flex;flex-direction:column}
  .hz{padding:140px 64px 28px;border-bottom:1px solid #161616;flex-shrink:0}
  .hz h2{font-size:60px;font-weight:900;line-height:1.15;letter-spacing:-2px;margin-bottom:10px}
  .hz p{font-size:26px;color:#888;line-height:1.5}
  .cz{flex:1;padding:26px 64px;display:flex;flex-direction:column;gap:18px}
  .grid2{display:grid;grid-template-columns:1fr 1fr;gap:18px;flex:1}
  .box{border-radius:16px;padding:28px 24px;display:flex;flex-direction:column;gap:16px;justify-content:center}
  .box-a{background:#0F0F0F;border:1px solid #1A1A1A}
  .box-b{background:rgba(3,199,90,0.05);border:1px solid rgba(3,199,90,0.25)}
  .btit{font-size:32px;font-weight:900;margin-bottom:2px}
  .bsub{font-size:21px;color:#666;margin-bottom:4px}
  .bitem{font-size:23px;color:#ccc;line-height:1.45;padding-bottom:14px;border-bottom:1px solid #1A1A1A}
  .bitem:last-child{border-bottom:none;padding-bottom:0}
  .bitem b{display:block;color:#fff;font-size:27px;font-weight:900;margin-bottom:4px}
  .box-b .bitem b{color:#03C75A}
  .warn{background:rgba(3,199,90,0.06);border:1px solid rgba(3,199,90,0.25);border-radius:12px;padding:22px 26px}
  .warn-t{font-size:22px;color:#ccc;line-height:1.5}
  .warn-t em{color:#03C75A;font-weight:700}
  .fz{padding:20px 64px 56px;border-top:1px solid #1A1A1A;flex-shrink:0}
`,`
  <div class="bar"><span class="no">05</span></div>
  <div class="hz">
    <div class="ey">TWO PATHS, ONE ANSWER IN CHINA</div>
    <h2>중국은 이미<br><em>두 갈래 길</em>을 다 가봤어요</h2>
    <p>외주의 한계 → 자체 물류, 결말까지 나와 있어요</p>
  </div>
  <div class="cz">
    <div class="grid2">
      <div class="box box-a">
        <div class="btit">징동 모델</div>
        <div class="bsub">무겁게 간다</div>
        <div class="bitem"><b>직접 소유</b>물류센터·기사까지 전부 직접 소유</div>
        <div class="bitem"><b>5조원+</b>물류 누적 투자, 9년 적자 감수</div>
        <div class="bitem"><b>18조원</b>상장 시 시가총액</div>
        <div class="bitem"><b>쿠팡</b>한국의 유사체</div>
      </div>
      <div class="box box-b">
        <div class="btit" style="color:#03C75A">차이니아오 모델</div>
        <div class="bsub">가볍게 간다</div>
        <div class="bitem"><b>데이터로 연결</b>제휴사를 데이터로 연결하는 방식</div>
        <div class="bitem"><b>창고만 확보</b>기사 직고용은 하지 않아요</div>
        <div class="bitem"><b>13.9조원</b>2024년 평가액</div>
        <div class="bitem"><b>네이버 얼라이언스</b>같은 구조</div>
      </div>
    </div>
    <div class="warn">
      <div class="warn-t">차이니아오도 결국 <em>자체 창고</em>를 갖게 됐어요. 진짜 갈림길은 센터 소유가 아니라 <em>배송까지 직접 하느냐</em> — 네이버의 세 시나리오는 모두 차이니아오 궤적 위에 있어요</div>
    </div>
  </div>
  <div class="fz">${ft(5)}</div>
`),

/* ── 06 직배송, 아직 확정 아니다 ─────────────────────── */
page(`
  .card{display:flex;flex-direction:column}
  .hz{padding:140px 64px 28px;border-bottom:1px solid #161616;flex-shrink:0}
  .hz h2{font-size:64px;font-weight:900;line-height:1.15;letter-spacing:-2px;margin-bottom:10px}
  .hz p{font-size:28px;color:#888;line-height:1.5}
  .cz{flex:1;padding:28px 64px;display:flex;flex-direction:column;gap:18px;justify-content:center}
  .opt{display:flex;gap:20px;align-items:flex-start;padding:24px 26px;background:#0F0F0F;border:1px solid #1A1A1A;border-radius:12px}
  .onum{font-size:40px;font-weight:900;color:#03C75A;flex-shrink:0;line-height:1;width:44px;text-align:center}
  .otit{font-size:29px;font-weight:900;margin-bottom:7px}
  .otxt{font-size:24px;font-weight:400;color:#888;line-height:1.45}
  .quote{margin-top:8px;background:rgba(3,199,90,0.07);border-left:5px solid #03C75A;border-radius:12px;padding:26px 28px}
  .quote-t{font-size:26px;color:#ccc;line-height:1.55;margin-bottom:10px}
  .quote-s{font-size:22px;color:#666;font-weight:600}
  .fz{padding:20px 64px 56px;border-top:1px solid #1A1A1A;flex-shrink:0}
`,`
  <div class="bar"><span class="no">06</span></div>
  <div class="hz">
    <div class="ey">STILL UNDER REVIEW</div>
    <h2>센터 확보 방식,<br>아직 <em>미정</em>이에요</h2>
    <p>테이블 위에 오른 세 가지 시나리오</p>
  </div>
  <div class="cz">
    <div class="opt">
      <div class="onum">1</div>
      <div>
        <div class="otit">기존 물류센터 인수·장기임차</div>
        <div class="otxt">시간을 아끼고 빠르게 가동을 시작하는 방식이에요</div>
      </div>
    </div>
    <div class="opt">
      <div class="onum">2</div>
      <div>
        <div class="otit">부지 확보 후 물류사에 임대</div>
        <div class="otxt">직접 운영 대신 배송 데이터 확보에 무게를 두는 방식이에요</div>
      </div>
    </div>
    <div class="opt">
      <div class="onum">3</div>
      <div>
        <div class="otit">제휴 물류사 네트워크 고도화</div>
        <div class="otxt">쿠팡식 직접 고용 없이 기존 얼라이언스를 강화하는 방식이에요</div>
      </div>
    </div>
    <div class="quote">
      <div class="quote-t">"물류사와 협력해 물류 경쟁력을 강화하기 위한 다양한 방안을 검토하고 있지만 결정된 것은 없다"</div>
      <div class="quote-s">— 네이버 관계자, 2026.07.06</div>
    </div>
  </div>
  <div class="fz">${ft(6)}</div>
`),

/* ── 07 정리 + CTA ─────────────────────────────────── */
page(`
  .card{display:flex;flex-direction:column}
  .hz{padding:140px 64px 28px;border-bottom:1px solid #161616;flex-shrink:0}
  .hz h2{font-size:62px;font-weight:900;line-height:1.15;letter-spacing:-2px;margin-bottom:10px}
  .cz{flex:1;padding:28px 64px;display:flex;flex-direction:column;gap:18px;justify-content:center}
  .s-item{display:flex;gap:20px;align-items:flex-start;background:#0F0F0F;border:1px solid #1A1A1A;border-radius:12px;padding:24px 26px}
  .s-num{font-size:40px;font-weight:900;color:#03C75A;flex-shrink:0;line-height:1;width:44px;text-align:center}
  .s-tit{font-size:29px;font-weight:900;margin-bottom:7px}
  .s-txt{font-size:24px;font-weight:400;color:#888;line-height:1.45}
  .qbox{background:rgba(3,199,90,0.07);border-left:5px solid #03C75A;border-radius:12px;padding:26px 28px}
  .qtxt{font-size:30px;font-weight:700;color:#fff;line-height:1.5;margin-bottom:12px}
  .qopt{font-size:24px;color:#ccc;line-height:1.6;margin-bottom:4px}
  .qhint{font-size:23px;color:#666;margin-top:8px}
  .fz{padding:20px 64px 56px;border-top:1px solid #1A1A1A;flex-shrink:0}
`,`
  <div class="bar"><span class="no">07</span></div>
  <div class="hz">
    <div class="ey">SO WHAT</div>
    <h2>정리하면,<br><em>이제 시작이에요</em></h2>
  </div>
  <div class="cz">
    <div class="s-item">
      <span class="s-num">1</span>
      <div>
        <div class="s-tit">커머스 비중 30% 돌파</div>
        <div class="s-txt">외주로는 더 이상 품질·원가를 세밀하게 통제할 수 없는 규모에 도달했어요</div>
      </div>
    </div>
    <div class="s-item">
      <span class="s-num">2</span>
      <div>
        <div class="s-tit">쿠팡이 흔들리는 타이밍</div>
        <div class="s-txt">과징금과 영업손실이 겹치는 지금, 격차를 좁히려는 승부수예요</div>
      </div>
    </div>
    <div class="s-item">
      <span class="s-num">3</span>
      <div>
        <div class="s-tit">직배송 여부는 미정</div>
        <div class="s-txt">인수·임대·제휴 고도화 중 무엇을 택할지 아직 결정된 게 없어요</div>
      </div>
    </div>
    <div class="qbox">
      <div class="qtxt">네이버는 어디까지 갈까요?</div>
      <div class="qopt">1) 쿠팡식 직배송까지 간다</div>
      <div class="qopt">2) 차이니아오처럼 데이터 플랫폼에서 멈춘다</div>
      <div class="qhint">여러분의 생각이 궁금해요</div>
    </div>
  </div>
  <div class="fz">${ft(7)}</div>
`),

];

(async () => {
  const browser = await puppeteer.launch({ headless: true });
  for (let i = 0; i < cards.length; i++) {
    const n = String(i + 1).padStart(2, '0');
    const pg = await browser.newPage();
    await pg.setViewport({ width: 1080, height: 1350, deviceScaleFactor: 2 });
    await pg.setContent(cards[i], { waitUntil: 'networkidle0' });
    const file = `${OUT}/${DATE}_${SLUG}_${n}.png`;
    await pg.screenshot({ path: file, clip: { x: 0, y: 0, width: 1080, height: 1350 } });
    await pg.close();
    console.log(`✓ ${n} → ${file}`);
  }
  await browser.close();
  console.log(`\nDone! ${cards.length} cards generated.`);
})().catch(console.error);
