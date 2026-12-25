import os, glob, re
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, *['..']*4))
OUT, AS = os.path.join(ROOT,'cards'), os.path.join(ROOT,'assets')
BL = os.path.join(ROOT,'..','블로그 작성','output','틱톡샵-국내출시-커머스영향_20261220')
P, TOTAL = 'tiktokshop', 8
def cut(src, box, r, name):
    im = Image.open(os.path.join(BL,src)).convert('RGBA').crop(box)
    m = Image.new('L',(im.width*4,im.height*4),0)
    ImageDraw.Draw(m).rounded_rectangle((0,0,m.width-1,m.height-1),r*4,fill=255)
    im.putalpha(m.resize(im.size,Image.LANCZOS)); im.save(os.path.join(AS,f'{P}-{name}.png'))
S,C,L='image-tiktokshop-screens.png','image-tiktokshop-checkout.png','image-tiktok-logos.png'
cut(S,(30,103,485,980),62,'live'); cut(S,(1115,103,1570,980),62,'store')
cut(C,(21,74,364,726),46,'pay1'); cut(C,(1236,74,1579,726),46,'pay2')
cut(L,(280,90,620,430),76,'logo1'); cut(L,(980,90,1320,430),76,'logo2')
Image.open(os.path.join(BL,'image-tiktokshop-app.png')).convert('RGB').crop((640,270,1260,1102)).save(os.path.join(AS,f'{P}-app.png'))
Image.open(os.path.join(BL,'image-tiktokshop-london-kbeauty.png')).convert('RGB').save(os.path.join(AS,f'{P}-london.jpg'),quality=92)

src = open(os.path.join(HERE,'bizmall_gen.py'),encoding='utf-8').read()
CSS = re.search(r'CSS = """(.*?)"""',src,re.S).group(1).replace('#03A94D','#F2214B').replace('#4FE08C','#FF6B88').replace('color:#666','color:#8A8A8A').replace('color:#888','color:#A0A0A0')
CSS += '.p{position:absolute;z-index:1;filter:drop-shadow(0 24px 40px rgba(0,0,0,.7))}'
A='#F2214B'
BRAND='<div class="brand">커머스의 모든 것<span>COMMERCE INSIGHT</span></div>'
def foot(n,c): return f'<div class="footer"><span>{c}<span class="brandname">커머스의 모든 것</span></span><span>{n:02d} / {TOTAL:02d}</span></div>'
def text(top,chip,head,body): return f'<div class="text" style="top:{top}px;">'+(f'<div class="chip">{chip}</div>' if chip else '')+f'<div class="head">{head}</div><div class="body">{body}</div></div>'
def t(x,y,s,txt,fill='#FFF',anchor='start',w=800): return f'<text x="{x}" y="{y}" font-size="{s}" fill="{fill}" font-family="Pretendard" text-anchor="{anchor}" font-weight="{w}">{txt}</text>'
def hand(d,color,w=7,dash=''):
    z=f'fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="{dash}"'
    return f'<path d="{d}" stroke="#0A0A0A" stroke-width="{w+9}" {z} opacity=".55"/><path d="{d}" stroke="{color}" stroke-width="{w}" {z}/>'
def svg(h,b): return f'<svg width="952" height="{h}" viewBox="0 0 952 {h}" fill="none">{b}</svg>'
def chart(top,cap,s): return f'<div class="chart" style="top:{top}px;"><div class="cap">{cap}</div>{s}</div>'
def img(n,l,tp,w,x=''): return f'<img class="p" src="../assets/{P}-{n}" alt="" style="left:{l}px;top:{tp}px;width:{w}px;{x}">'
K={}
K['01-hook']=f'''{img('store.png',400,185,390,'transform:rotate(-7deg);opacity:.4')}{img('live.png',590,170,440,'transform:rotate(4deg)')}
<div class="shade" style="height:1350px;background:linear-gradient(180deg,transparent 60%,rgba(10,10,10,.75) 78%,#0A0A0A 86%)"></div>{BRAND}
<div class="text" style="bottom:150px;"><div class="chip">2027년 3월 한국 출시 발표</div><div class="head big"><em>틱톡샵</em>에서<br>잘 팔릴 상품은<br>무엇일까요?</div></div>{foot(1,'미국 틱톡샵 예시 화면 · 틱톡')}'''
K['02-what']=f'''{BRAND}{img('pay1.png',130,165,325)}{img('pay2.png',625,165,325)}
<div class="marks"><svg width="1080" height="1350" fill="none">{hand('M 486 500 C 515 478, 550 478, 588 500','#FFF')}{hand('M 566 470 L 592 502 L 556 520','#FFF')}</svg></div>
{text(840,'영상에서 결제까지 한 번에','틱톡 앱을 <em>나가지 않고</em> 사요','영상 속 상품을 누르면 바로 결제로 넘어가요.<br>그래서 <b>영상만 보고 사고 싶어지는 상품</b>이<br>유리할 것 같아요.')}{foot(2,'미국 틱톡샵 예시 화면 · 틱톡')}'''
b=''
for i,(n,v) in enumerate([('화장품',46.6),('식품',37.9),('생활용품',33.5)]):
    y=i*170; w=v/46.6*720; b+=t(0,y+40,38,n)+f'<rect x="0" y="{y+60}" width="{w:.0f}" height="72" rx="8" fill="{A if i==0 else "#8F1B35"}"/>'+t(w+22,y+112,46,f'{v}%','#FFF',w=900)
K['03-korea']=f'''{BRAND}<div class="chips"><div class="chip">국내 소비자에게 물었어요</div><div class="chip">크리에이터 콘텐츠를 보고 뭘 샀나요?</div></div>
{chart(270,'크리에이터 콘텐츠를 보고 구매한 품목 상위 3개',svg(490,b))}
{text(855,'','화장품, 식품, 생활용품<br><em>세 가지</em>가 앞섰어요','쓰는 장면을 보여주기 쉽고<br>가격 부담이 크지 않은 상품들이에요.')}{foot(3,'자료: KT 나스미디어 2026 NPR')}'''
K['04-beauty']=f'''<div class="bg" style="height:800px;"><img src="../assets/{P}-london.jpg" alt="" style="object-position:62% center;"></div><div class="shade" style="height:800px;background:linear-gradient(180deg,rgba(10,10,10,.8),rgba(10,10,10,0) 26%,rgba(10,10,10,0) 55%,#0A0A0A)"></div>{BRAND}
{text(745,'3분기 미국 틱톡샵 화장품 매출 1, 2위가 한국','1. 화장품, <em>전후 차이</em>가<br>바로 보이는 제품','메디큐브와 닥터멜락신이 1위와 2위였어요.<br>발색, 제형, 피부 변화처럼 <b>몇 초 안에 보이는</b><br>제품이 유리해 보여요. 그만큼 경쟁도 심해요.')}{foot(4,'9월 런던 틱톡샵 K뷰티 행사 · 사진 틱톡 / 자료: 참닷아이오')}'''
Y=430; u=17
f=f'<line x1="0" y1="{Y}" x2="952" y2="{Y}" stroke="#444" stroke-width="2"/><rect x="150" y="{Y-2.3*u:.0f}" width="210" height="{2.3*u:.0f}" fill="#555"/>'+t(255,Y-60,46,'2.3%','#CCC','middle',900)+t(255,Y+46,30,'출시 초기','#AAA','middle',700)
f+=f'<rect x="590" y="{Y-15*u}" width="210" height="{15*u}" fill="{A}"/><rect x="592" y="{Y-21*u}" width="206" height="{6*u}" fill="{A}" fill-opacity=".3" stroke="#FF6B88" stroke-width="3" stroke-dasharray="10 8"/>'+t(695,Y-21*u-20,50,'15~21%','#FF6B88','middle',900)+t(695,Y+46,30,'최근','#FFF','middle',800)
f+=hand('M 395 350 C 455 325, 510 280, 555 225','#FFF',7,'2 18')+hand('M 528 222 L 560 218 L 560 252','#FFF')
K['05-food']=f'''{BRAND}<div class="chips"><div class="chip">일본에서 변화가 가장 컸어요</div><div class="chip">쌀도 세부 품목 2~3위 안에 들었어요</div></div>
{chart(255,'일본 틱톡샵 거래액 중 식품 비중 (추정)',svg(490,f))}
{text(825,'','2. 식품, <em>산지 직송</em>과<br>못난이 상품','맛있게 먹는 장면과 <b>값이 싼 이유</b>를<br>영상으로 바로 설명할 수 있어요.<br>처음에는 상온이나 냉동 상품이 부담이 적을 것 같아요.')}{foot(5,'자료: 닌트(Nint)')}'''
K['06-living']=f'''<div style="position:absolute;left:190px;top:165px;width:700px;height:560px;overflow:hidden;border-radius:24px;z-index:1"><img src="../assets/{P}-app.png" alt="" style="width:700px;display:block;"></div>{BRAND}
{text(775,'일본 첫 1년 세부 품목 1위는 스트레스 해소 장난감','3. 생활용품, <em>써보는 장면</em>이<br>재미있는 제품','평균 가격은 약 1,770엔이었어요.<br>검색해서 찾기보다 <b>영상을 보다가 하나 사보는</b><br>상품이에요.')}{foot(6,'틱톡샵 앱 소개 화면 · 틱톡, 구글플레이 / 자료: 닌트(Nint)')}'''
R=[('천연석 반지',6.1),('자동 고데기',90.9),('방한 바지 A',89.0),('겨울 이불',68.5),('못난이 초콜릿',75.2),('방한 바지 B',29.8),('방한 바지 C',85.3),('패널 히터',91.8),('피부 관리 세트',98.3),('손질 대게',87.9)]
b=''
for i,(n,v) in enumerate(R):
    y=i*60; hi=v>60; w=v*5.2; b+=t(0,y+36,30,f'{i+1}위','#999',w=700)+t(72,y+36,30,n)+f'<rect x="290" y="{y+6}" width="{w:.0f}" height="42" rx="5" fill="{A if hi else "#555"}"/>'+t(290+w+16,y+38,30,f'{v}%','#FFF' if hi else '#AAA',w=800)
K['07-common']=f'''{BRAND}<div class="chips"><div class="chip">11월 일본 틱톡샵</div><div class="chip">매출 상위 상품 10개</div></div>
{chart(240,'상품별 매출 중 영상과 라이브로 팔린 비중 (중고, 수집품 제외, 추정)',svg(610,b))}
{text(930,'','10개 중 <em>8개</em>는 주로<br>영상과 라이브에서 팔렸어요','고데기, 초콜릿, 대게, 히터까지<br>영상으로 <b>살 이유를 보여준</b> 상품들이에요.')}{foot(7,'자료: 에이(A) 에이스트림 딥')}'''
K['08-cta']=f'''{BRAND}{img('logo1.png',170,210,300)}{img('logo2.png',610,210,300)}
<div class="marks"><svg width="1080" height="1350" fill="none">{hand('M 500 360 L 578 360','#FFF')}{hand('M 556 334 L 582 360 L 556 386','#FFF')}</svg></div>
{text(610,'생수, 휴지 같은 생필품은 어려울 것 같아요','우리 상품은 짧은 영상으로<br><em>살 이유</em>를 보여줄 수 있을까요?','쓰던 걸 빨리 받는 게 중요한 상품은<br>쿠팡이나 네이버에서 사던 습관을 바꿀 이유가 적어요.<br><br>틱톡샵 글 전체는 블로그에 정리했어요.<br><b>어떤 상품이 잘 팔릴 것 같으세요? 댓글로 나눠주세요.</b>')}{foot(8,'로고 · 틱톡, 구글플레이')}'''
for x in glob.glob(os.path.join(OUT,P+'-*.html')): os.remove(x)
for n,b in K.items(): open(os.path.join(OUT,f'{P}-{n}.html'),'w',encoding='utf-8').write(f'<!DOCTYPE html><html><head><meta charset="UTF-8"><style>{CSS}</style></head><body><div class="card">{b}</div></body></html>')
