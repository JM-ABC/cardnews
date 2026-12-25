import os, glob
OUT = r'C:\Users\USER\Desktop\projects\카드뉴스\cards'
TOTAL = 5
P = 'bizmall'

CSS = """
@import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css');
* { margin:0; padding:0; box-sizing:border-box; word-break:keep-all; }
:root { --accent:#03A94D; --accent-lt:#4FE08C; }
body, .card { width:1080px; height:1350px; background:#0A0A0A; font-family:'Pretendard',sans-serif; color:#FFF; position:relative; overflow:hidden; }
.bg { position:absolute; left:0; right:0; top:0; z-index:0; }
.bg img { width:100%; height:100%; object-fit:cover; display:block; }
.shade { position:absolute; left:0; right:0; top:0; z-index:1; }
.marks { position:absolute; inset:0; z-index:2; pointer-events:none; }
.brand { position:absolute; top:60px; left:64px; z-index:3; font-size:30px; font-weight:900; letter-spacing:-1px; text-shadow:0 2px 12px rgba(0,0,0,.5); }
.brand span { display:block; font-size:20px; font-weight:600; letter-spacing:2px; color:rgba(255,255,255,.7); margin-top:6px; }
.cat { position:absolute; top:66px; right:64px; z-index:3; display:flex; align-items:center; gap:10px; font-size:28px; font-weight:800; text-shadow:0 2px 10px rgba(0,0,0,.6); }
.cat i { width:16px; height:16px; border-radius:50%; background:var(--accent); display:inline-block; box-shadow:0 0 0 3px rgba(255,255,255,.9); }
.chips { position:absolute; top:60px; right:64px; z-index:3; display:flex; flex-direction:column; align-items:flex-end; gap:10px; }
.chip { display:inline-block; background:var(--accent); color:#FFF; font-size:34px; font-weight:800; padding:8px 20px; border-radius:8px; }
.text { position:absolute; left:64px; right:64px; z-index:3; }
.text .chip { font-size:34px; padding:10px 24px; margin-bottom:30px; }
.head { font-size:66px; font-weight:900; line-height:1.2; letter-spacing:-2px; margin-bottom:28px; }
.head.big { font-size:84px; line-height:1.18; letter-spacing:-3px; margin-bottom:0; }
.head em { font-style:normal; color:var(--accent-lt); }
.body { font-size:36px; font-weight:500; line-height:1.6; color:#D6D6D6; }
.body b { color:#FFF; font-weight:800; }
.chart { position:absolute; left:64px; z-index:3; }
.cap { font-size:24px; font-weight:600; color:#888; margin-bottom:14px; }
.footer { position:absolute; left:64px; right:64px; bottom:48px; z-index:3; display:flex; justify-content:space-between; font-size:22px; font-weight:600; color:#666; padding-top:18px; border-top:1px solid rgba(255,255,255,.08); }
.footer .brandname { display:none; }
"""

def page(body):
    return f"""<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>{CSS}</style>
</head>
<body>
<div class="card">
{body}
</div>
</body>
</html>
"""

BRAND = '<div class="brand">커머스의 모든 것<span>COMMERCE INSIGHT</span></div>'
def footer(n, credit=''):
    return f'<div class="footer"><span>{credit}<span class="brandname">커머스의 모든 것</span></span><span>{n:02d} / {TOTAL:02d}</span></div>'

def photo(src, h, pos, fade_from=45, size='cover'):
    return (f'<div class="bg" style="height:{h}px;"><img src="../assets/{src}" alt="" style="object-position:{pos};object-fit:{size};"></div>\n'
            f'<div class="shade" style="height:{h}px;background:linear-gradient(180deg, rgba(10,10,10,.7) 0%, rgba(10,10,10,0) 22%, '
            f'rgba(10,10,10,0) {fade_from}%, rgba(10,10,10,.8) 82%, #0A0A0A 100%);"></div>')

def frame(src, left, top, w, h, imgw, ml, mt):
    # 캡처·홍보 이미지를 잘라서 둥근 블록으로 (로고와 겹치지 않게)
    return (f'<div style="position:absolute;left:{left}px;top:{top}px;width:{w}px;height:{h}px;overflow:hidden;'
            f'border-radius:20px;z-index:1;box-shadow:0 10px 40px rgba(0,0,0,.5);background:#F3F4F6;">'
            f'<img src="../assets/{src}" alt="" style="display:block;width:{imgw}px;max-width:none;margin-left:{ml}px;margin-top:{mt}px;"></div>')

HAND = 'stroke-linecap="round" stroke-linejoin="round"'
def hand(d, color, w=9, dash=None):
    da = f' stroke-dasharray="{dash}"' if dash else ''
    return (f'<path d="{d}" stroke="#0A0A0A" stroke-width="{w+9}" {HAND}{da} opacity=".55"/>'
            f'<path d="{d}" stroke="{color}" stroke-width="{w}" {HAND}{da}/>')

cards = {}

# 01 포토 훅 (가락시장 — 사장님들이 장을 보는 곳)
HOOK_BG = (f'<div class="bg" style="top:180px;height:660px;"><img src="../assets/{P}-app-pc.png" alt="" style="object-position:center top;"></div>\n'
           f'<div class="shade" style="top:180px;height:660px;background:linear-gradient(180deg, rgba(10,10,10,.45) 0%, rgba(10,10,10,0) 8%, '
           f'rgba(10,10,10,0) 50%, rgba(10,10,10,.85) 84%, #0A0A0A 100%);"></div>')
cards['01-hook'] = f"""{HOOK_BG}
{BRAND.replace('class="brand"', 'class="brand" style="left:140px;"')}
<div class="cat" style="right:140px;"><i></i>네이버 B2B</div>
<div class="text" style="bottom:150px;left:140px;right:140px;">
  <div class="chip">사업자만 가격을 볼 수 있는 쇼핑몰</div>
  <div class="head big">네이버는 왜<br><em>사장님 전용몰</em>을<br>열었을까요?</div>
</div>
{footer(1, 'N+사업자몰 PC 첫 화면 · 2026.11.21 캡처')}"""

# 02 사업자몰 소개 (모바일 화면 캡처)
cards['02-intro'] = f"""{BRAND}
{frame(f'{P}-app-mobile.png', 205, 160, 670, 580, 670, 0, -87)}
<div class="marks"><svg width="1080" height="1350" viewBox="0 0 1080 1350" fill="none">
  {hand('M 212 702 C 210 664, 430 656, 446 690 C 460 726, 252 742, 222 720 C 204 706, 214 690, 240 684', '#03A94D', 7)}
</svg></div>
<div class="text" style="top:790px;">
  <div class="chip">11월 11일 오픈, N+사업자몰</div>
  <div class="head">로그인 전에는<br>가격이 <em>안 보여요</em></div>
  <div class="body">Npay biz 사업자 인증을 받아야 가격이 보여요.<br>원두 1kg 10봉처럼 사업장 단위로 묶어 팔아요.</div>
</div>
{footer(2, 'N+사업자몰 모바일 화면 · 2026.11.21 캡처')}"""

# 03 다른 플랫폼 비교
rows = [
    ('쿠팡비즈', '2021년부터, 로켓배송 대용량 상품'),
    ('G마켓 사업자클럽', '매달 9만원 쿠폰, 거래확인서 발급'),
    ('11번가 사업자플러스', '10월 오픈, 결제 전 견적서 발급'),
    ('네이버 N+사업자몰', '사업자에게만 보이는 가격 + Npay biz 결제'),
]
rh = ''.join(
    f'<div style="display:flex;align-items:baseline;gap:28px;padding:16px 0;border-top:1px solid rgba(255,255,255,.12);">'
    f'<div style="font-size:38px;font-weight:{900 if i==3 else 800};min-width:360px;color:{"var(--accent-lt)" if i==3 else "#FFF"};">{n}</div>'
    f'<div class="body" style="font-size:31px;line-height:1.45;{"color:#FFF;font-weight:700;" if i==3 else ""}">{d}</div></div>'
    for i, (n, d) in enumerate(rows))
def label(name, desc):
    return (f'<div style="position:absolute;left:18px;bottom:16px;z-index:2;background:rgba(10,10,10,.86);border-radius:10px;'
            f'padding:10px 18px;font-size:29px;font-weight:600;color:#D6D6D6;">'
            f'<b style="color:#FFF;font-weight:900;margin-right:12px;">{name}</b>{desc}</div>')
def shot(src, top, h, imgw, mt, name, desc):
    return (f'<div style="position:absolute;left:64px;top:{top}px;width:952px;height:{h}px;overflow:hidden;border-radius:18px;'
            f'z-index:1;box-shadow:0 10px 40px rgba(0,0,0,.5);background:#F3F4F6;">'
            f'<img src="../assets/{src}" alt="" style="display:block;width:{imgw}px;max-width:none;margin-top:{mt}px;">'
            f'{label(name, desc)}</div>')
cards['03-compare'] = f"""{BRAND}
{shot(f'{P}-coupangbiz.png', 150, 235, 952, -140, '쿠팡비즈', '2021년부터, 로켓배송 대용량 상품')}
{shot(f'{P}-gmarketclub.png', 400, 235, 952, -135, 'G마켓 사업자클럽', '매달 9만원 쿠폰, 거래확인서')}
{shot(f'{P}-11stbiz.png', 650, 235, 952, -140, '11번가 사업자플러스', '10월 오픈, 결제 전 견적서')}
<div class="text" style="top:920px;">
  <div class="head">쿠팡, G마켓, 11번가는<br>먼저 <em>사장님 고객</em>을 모았어요</div>
  <div class="body">네이버는 <b>사업자에게만 보이는 가격</b>과<br>Npay biz 결제를 들고 들어왔어요.</div>
</div>
{footer(3, '각 사 사업자 전용관 화면 캡처')}"""

# 04 왜 지금: 식자재 시장 중 온라인 비중
total_w = 952
on_w = round(total_w * 2 / 63)  # 약 2조 / 약 63조
chart = f"""
<svg width="952" height="250" viewBox="0 0 952 250" fill="none">
  <rect x="0" y="40" width="{total_w}" height="96" rx="10" fill="#2A2A2A"/>
  <rect x="{total_w-on_w}" y="40" width="{on_w}" height="96" fill="#03A94D"/>
  <text x="32" y="102" font-size="36" fill="#AAA" font-family="Pretendard" font-weight="800">B2B 식자재 유통 시장 약 63조원</text>
  {hand(f'M 700 236 C 800 236, 900 210, {total_w-on_w//2} 150', '#FFFFFF', 7, '2 18')}
  {hand(f'M {total_w-on_w//2-26} 168 L {total_w-on_w//2} 146 L {total_w-on_w//2+12} 176', '#FFFFFF', 7)}
  <rect x="380" y="200" width="310" height="48" rx="8" fill="#FFFFFF"/>
  <text x="535" y="234" font-size="28" fill="#0A0A0A" font-family="Pretendard" text-anchor="middle" font-weight="900">온라인 거래 약 2조원</text>
</svg>"""
cards['04-why'] = f"""{photo(f'{P}-garak-pd.jpg', 560, 'center 60%', 40)}
{BRAND}
<div class="chips">
  <div class="chip">작년 온라인쇼핑 증가율 4.9%</div>
  <div class="chip">2017년 이후 가장 낮았어요</div>
</div>
<div class="chart" style="top:530px;">
  <div class="cap">국내 B2B 식자재 유통 시장 추정 규모</div>
  {chart}
</div>
<div class="text" style="top:870px;">
  <div class="head">사장님들은 아직<br><em>오프라인</em>에서 사요</div>
  <div class="body">소비자 쇼핑은 성장이 느려졌어요.<br>사업자 구매는 온라인 비중이 작고,<br>같은 물건을 <b>꾸준히 다시 사는</b> 고객이에요.</div>
</div>
{footer(4, '서울 가락시장 · 사진 Stegano, Wikimedia Commons (퍼블릭 도메인)')}"""

# 05 질문
cards['05-cta'] = f"""{BRAND}
{frame(f'{P}-pr1.png', 64, 170, 952, 378, 952, 0, -181)}
<div class="text" style="top:640px;">
  <div class="chip">시범 운영 구매자 4명 중 1명 재구매</div>
  <div class="head">사장님 고객,<br><em>계속</em> 붙잡을 수 있을까요?</div>
  <div class="body">쿠폰과 적립을 늘리면 비용도 같이 늘어요.<br>그래서 견적서, 증빙, 결제 그룹 같은<br>구매 업무 기능으로 경쟁이 넓어지고 있어요.<br><b>여러분 생각은 어떠세요? 댓글로 나눠주세요.</b></div>
</div>
{footer(5, 'N+사업자몰 PC 홈 · 이미지 네이버')}"""

# 1번 시안 (B: 모바일 광고 화면, C: 네이버 검색 화면)
HOOK_TXT = """<div class="text" style="bottom:150px;left:140px;right:140px;">
  <div class="chip">사업자만 가격을 볼 수 있는 쇼핑몰</div>
  <div class="head big">네이버는 왜<br><em>사장님 전용몰</em>을<br>열었을까요?</div>
</div>"""
HB = BRAND.replace('class="brand"', 'class="brand" style="left:140px;"') + '\n<div class="cat" style="right:140px;"><i></i>네이버 B2B</div>'
hooks = {}
hooks['B'] = (f'<div class="bg" style="top:180px;height:700px;"><img src="../assets/{P}-app-ad.png" alt="" style="object-position:center top;"></div>\n'
              f'<div class="shade" style="top:180px;height:700px;background:linear-gradient(180deg, rgba(10,10,10,.45) 0%, rgba(10,10,10,0) 8%, '
              f'rgba(10,10,10,0) 45%, rgba(10,10,10,.85) 82%, #0A0A0A 100%);"></div>\n{HB}\n{HOOK_TXT}\n{footer(1, "N+사업자몰 모바일 검색 광고 · 2026.11.21 캡처")}')
hooks['C'] = (f'<div style="position:absolute;left:0;right:0;top:180px;height:720px;background:#F3F4F6;z-index:0;"></div>'
              f'<div style="position:absolute;left:140px;top:180px;width:800px;height:720px;z-index:0;overflow:hidden;">'
              f'<img src="../assets/{P}-pr2.png" alt="" style="display:block;width:2080px;max-width:none;margin-left:-640px;margin-top:-290px;"></div>\n'
              f'<div class="shade" style="top:180px;height:720px;background:linear-gradient(180deg, rgba(10,10,10,0) 0%, '
              f'rgba(10,10,10,0) 52%, rgba(10,10,10,.85) 82%, #0A0A0A 100%);"></div>\n'
              f'{HB}\n{HOOK_TXT}\n{footer(1, "N+사업자몰 검색 화면 · 이미지 네이버")}')
for f in glob.glob(os.path.join(OUT, 'bizhook*.html')):
    os.remove(f)
for k, body in hooks.items():
    with open(os.path.join(OUT, f'bizhook{k}-01-hook.html'), 'w', encoding='utf-8') as fh:
        fh.write(page(body))

for f in glob.glob(os.path.join(OUT, f'{P}-*.html')):
    os.remove(f)
for name, body in cards.items():
    with open(os.path.join(OUT, f'{P}-{name}.html'), 'w', encoding='utf-8') as fh:
        fh.write(page(body))
print('written', len(cards))
