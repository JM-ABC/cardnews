import os, glob, re
from PIL import Image, ImageDraw
ROOT = r'C:\Users\USER\Desktop\projects\카드뉴스'
EX = os.path.join(ROOT, '.claude', 'skills', 'cardnews-photo', 'examples')
OUT, AS = os.path.join(ROOT, 'cards'), os.path.join(ROOT, 'assets')
BL = r'C:\Users\USER\Desktop\projects\블로그 작성\output\네이버버드-모두의AI-커머스현황_20261215'
P, TOTAL = 'bird', 8

def cut(src, box, r, name):
    im = Image.open(os.path.join(BL, src)).convert('RGBA').crop(box)
    m = Image.new('L', (im.width*4, im.height*4), 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, m.width-1, m.height-1), r*4, fill=255)
    im.putalpha(m.resize(im.size, Image.LANCZOS)); im.save(os.path.join(AS, f'{P}-{name}.png'))

Image.open(os.path.join(BL, 'article-naver-bird-google-rank.png')).convert('RGB').crop((30, 160, 560, 600)).save(os.path.join(AS, f'{P}-rank.png'))
cut('image-naver-bird-chat.png', (0, 0, 640, 654), 30, 'chat4')
Image.open(os.path.join(BL, 'image-naver-bird-chat.png')).convert('RGB').save(os.path.join(AS, f'{P}-chat.png'))
Image.open(os.path.join(BL, 'image-naver-bird-chat.png')).convert('RGB').crop((0, 0, 320, 600)).save(os.path.join(AS, f'{P}-chatL.png'))
Image.open(os.path.join(BL, 'article-naver-logistics.png')).convert('RGB').crop((20, 415, 758, 905)).save(os.path.join(AS, f'{P}-logistics.jpg'), quality=92)
cut('image-modu-ai-brands.png', (0, 0, 640, 356), 28, 'modu')
cut('article-muse-kakaopay.png', (0, 0, 826, 482), 28, 'muse')
cut('image-qwen-taobao.png', (0, 0, 826, 465), 28, 'qwen')
cut('image-amazon-price-alert.png', (0, 0, 820, 463), 28, 'amazon')

src = open(os.path.join(EX, 'bizmall_gen.py'), encoding='utf-8').read()
CSS = re.search(r'CSS = """(.*?)"""', src, re.S).group(1).replace('color:#666', 'color:#8A8A8A').replace('color:#888', 'color:#A0A0A0')
CSS += '''.fr{position:absolute;z-index:1;padding:10px;border-radius:34px;background:rgba(255,255,255,.07);box-shadow:0 40px 80px rgba(0,0,0,.6)}
.fr img{display:block;width:100%;border-radius:24px;filter:brightness(.95)}
.f{position:absolute;z-index:1;border-radius:28px;border:1px solid rgba(255,255,255,.14);box-shadow:0 30px 60px rgba(0,0,0,.55),0 8px 18px rgba(0,0,0,.35)}
.p{position:absolute;z-index:1;filter:drop-shadow(0 24px 40px rgba(0,0,0,.7))}
table.cmp{position:absolute;left:64px;top:170px;width:952px;z-index:3;border-collapse:collapse;font-size:27px;line-height:1.35}
table.cmp th{background:#1E1E1E;color:#A0A0A0;font-weight:700;text-align:left;padding:16px 18px;font-size:24px}
table.cmp td{padding:18px 18px;border-bottom:1px solid #2A2A2A;vertical-align:middle;color:#D6D6D6;font-weight:500}
table.cmp td.n{font-weight:900;color:#FFF;font-size:31px;white-space:nowrap}
table.cmp td.n span{display:block;font-size:21px;font-weight:600;color:#8A8A8A;margin-top:4px}
table.cmp tr.me td{background:rgba(3,169,77,.16)}
table.cmp tr.me td.n{color:#4FE08C}'''
A = '#03A94D'
BRAND = '<div class="brand">커머스의 모든 것<span>COMMERCE INSIGHT</span></div>'
def foot(n, c): return f'<div class="footer"><span>{c}<span class="brandname">커머스의 모든 것</span></span><span>{n:02d} / {TOTAL:02d}</span></div>'
def text(top, chip, head, body): return f'<div class="text" style="top:{top}px;">' + (f'<div class="chip">{chip}</div>' if chip else '') + f'<div class="head">{head}</div><div class="body">{body}</div></div>'
def t(x, y, s, txt, fill='#FFF', anchor='start', w=800): return f'<text x="{x}" y="{y}" font-size="{s}" fill="{fill}" font-family="Pretendard" text-anchor="{anchor}" font-weight="{w}">{txt}</text>'
def hand(d, color, w=7, dash=''):
    z = f'fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="{dash}"'
    return f'<path d="{d}" stroke="#0A0A0A" stroke-width="{w+9}" {z} opacity=".55"/><path d="{d}" stroke="{color}" stroke-width="{w}" {z}/>'
def svg(h, b): return f'<svg width="952" height="{h}" viewBox="0 0 952 {h}" fill="none">{b}</svg>'
def chart(top, cap, s): return f'<div class="chart" style="top:{top}px;"><div class="cap">{cap}</div>{s}</div>'
def img(n, l, tp, w, x=''): return f'<img class="p" src="../assets/{P}-{n}" alt="" style="left:{l}px;top:{tp}px;width:{w}px;{x}">'

K = {}
# 01 훅: 구글 플레이 순위 + 버드 화면
K['01-hook'] = f'''<div class="fr" style="left:64px;top:200px;width:600px;transform:rotate(-3deg);z-index:2"><img src="../assets/{P}-rank.png" alt=""></div><div class="fr" style="left:672px;top:470px;width:340px;transform:rotate(4deg)"><img src="../assets/{P}-chatL.png" alt=""></div>
{BRAND}
<div class="text" style="bottom:140px;"><div class="chip">출시 8일 만에 구글 플레이 인기 1위</div><div class="head big">네이버 <em>버드</em>는<br>뮤즈, 피클과<br>뭐가 다를까요?</div></div>{foot(1, '12월 24일 구글 플레이 인기 차트 · 뉴스1 / 버드 화면 · 지디넷코리아')}'''

# 02 쇼핑 앱 MAU 증가율
R = [('네이버플러스 스토어', 15.8), ('11번가', 8.4), ('G마켓', 3.5), ('테무', 2.1), ('쿠팡', 0.8), ('알리익스프레스', 0.7)]
b = ''
for i, (n, v) in enumerate(R):
    y = i*88; w = max(v/15.8*440, 10); me = i == 0
    b += t(0, y+52, 32, n, '#FFF' if me else '#BBB', w=800 if me else 600) + f'<rect x="330" y="{y+16}" width="{w:.0f}" height="52" rx="6" fill="{A if me else "#444"}"/>' + t(330+w+18, y+56, 36, f'{v}%', '#4FE08C' if me else '#AAA', w=900)
K['02-mau'] = f'''{BRAND}<div class="chips"><div class="chip">11월 1,098만8,000명이 썼어요</div><div class="chip">1년 전보다 2배 가까이</div></div>
{chart(300, '11월 종합몰 앱 월간 이용자 수, 10월 대비 증가율', svg(530, b))}
{text(900, '', '쇼핑 앱 이용자가<br><em>가장 많이</em> 늘었어요', '할인 행사가 몰린 달이라 대부분 늘었지만 폭이 가장 컸어요.<br>그래도 쿠팡 이용자의 <b>3분의 1</b> 수준이에요.')}{foot(2, '자료: 와이즈앱 (스마트폰 표본 추정)')}'''

# 03 네이버로직스
K['03-logistics'] = f'''<div class="bg" style="height:800px;"><img src="../assets/{P}-logistics.jpg" alt="" style="object-position:center 40%;"></div><div class="shade" style="height:800px;background:linear-gradient(180deg,rgba(10,10,10,.88),rgba(10,10,10,0) 30%,rgba(10,10,10,0) 58%,#0A0A0A)"></div>{BRAND}
{text(760, '2030년까지 약 1조원', '다음은 <em>언제 받느냐</em>예요', '물류 자회사 네이버로직스를 세웠어요.<br>내년 말 서울에선 <b>밤 12시</b> 주문도 새벽배송할 계획이에요.<br>센터 운영과 배송은 전문 물류 파트너사가 맡아요.')}{foot(3, '12월 10일 네이버 기자간담회 · 사진 네이버(아이뉴스24)')}'''

# 04 버드
K['04-bird'] = f'''{BRAND}{img('chat4.png', 230, 150, 620)}
<div class="marks"><svg width="1080" height="1350" fill="none">{hand('M 600 446 C 680 430, 820 436, 842 470 C 862 506, 800 530, 690 532 C 590 534, 540 516, 542 486 C 544 462, 575 448, 625 442', '#4FE08C', 6)}</svg></div>
{text(815, '12월 16일 별도 앱으로 출시', '버드는 <em>네이버 안의 일</em>을<br>대신 해줘요', '장보기, 재구매 가격 지켜보기, 식당 예약까지 맡길 수 있어요.<br>결제와 예약 확정은 <b>이용자가 승인</b>해야 진행돼요.')}{foot(4, '버드 체험 화면 · 지디넷코리아')}'''

# 05 다른 에이전트
K['05-others'] = f'''{BRAND}{img('modu.png', 64, 175, 560, 'transform:rotate(-3deg)')}{img('muse.png', 470, 420, 546, 'transform:rotate(3deg)')}
{text(840, '12월 국내 출시가 이어졌어요', '버드만 나온 게 <em>아니에요</em>', '메타 뮤즈는 12월 10일, 정부의 모두의 AI는 15일에 나왔어요.<br>구글 제미나이 에이전트도 한국에 순차 출시 중이고,<br>카카오 하츠는 <b>12월 29일</b> 시범 서비스를 열어요.')}{foot(5, '사진 · 디지털데일리, 메타')}'''

# 06 주간 이용자
U = [('피클', 268.2), ('뮤즈', 141.3), ('에이닷올', 114.0), ('클로드 듀엣', 34.9), ('버드', 34.2), ('이음큐브', 30.5)]
b = ''
for i, (n, v) in enumerate(U):
    y = i*88; w = v/268.2*560; me = n == '버드'
    b += t(0, y+52, 32, n, '#4FE08C' if me else '#FFF', w=800) + f'<rect x="250" y="{y+16}" width="{w:.0f}" height="52" rx="6" fill="{A if me else "#555"}"/>' + t(250+w+18, y+56, 34, f'{v:.0f}만', '#4FE08C' if me else '#BBB', w=900)
b += hand('M 580 392 L 450 392', '#FFF') + hand('M 474 372 L 448 392 L 474 412', '#FFF') + t(600, 403, 28, '16일 출시, 닷새치만 집계', '#FFF', w=700)
K['06-users'] = f'''{BRAND}<div class="chips"><div class="chip">12월 14~20일 주간 이용자</div><div class="chip">따로 앱으로 나온 AI 비서 6개</div></div>
{chart(300, '주간 이용자 수 (와이즈앱 추정, 에이닷올과 이음큐브는 모두의 AI)', svg(560, b))}
{text(930, '', '이용자는 아직 <em>피클</em>이<br>가장 많아요', '피클은 쇼핑몰 제휴 없이 접속하다 네이버, 쿠팡에서 막혔어요.<br>버드는 <b>네이버 서비스를 직접</b> 연결해요.')}{foot(6, '자료: 와이즈앱')}'''

# 07 해외
K['07-global'] = f'''{BRAND}{img('qwen.png', 64, 165, 560, 'transform:rotate(-3deg)')}{img('amazon.png', 456, 385, 560, 'transform:rotate(3deg)')}
{text(760, '알리바바, 아마존 사례', '해외에선 <em>기다렸다 사주는</em><br>데까지 왔어요', '타오바오의 큐원 쇼핑 비서는 원하는 가격이 되면 자동으로 주문해요.<br>아마존 쇼핑 AI를 쓰는 미국 고객은 주문당 <b>50%</b> 더 썼어요.<br>버드의 가격 지켜보기는 아직 알림까지예요.')}{foot(7, '이미지 · 알리바바, 아마존')}'''

# 08 비교표 + 질문
rows = [('버드', '네이버', '별도 앱', '장바구니, 예약까지, 결제는 승인 후', True),
        ('모두의 AI', '정부, SKT, 카카오, KT', '전화, 카톡, 앱, TV', 'KTX, 공공 증명서, 공공시설 예약', False),
        ('제미나이', '구글', '제미나이 앱, 웹', '한국은 가격 비교까지', False),
        ('뮤즈', '메타', '앱, 웹', '카카오페이 결제 순차 적용', False),
        ('닷츠', '오픈AI', '챗GPT 플러스 이상', '대부분 쇼핑몰에서 직접 결제', False),
        ('피클', '스타트업', '앱', '네이버, 쿠팡 등 접속 제한', False)]
tr = ''.join(('<tr class="me">' if me else '<tr>') + f'<td class="n">{n}<span>{c}</span></td><td>{w}</td><td>{p}</td></tr>' for n, c, w, p, me in rows)
K['08-cta'] = f'''{BRAND}<table class="cmp"><tr><th>서비스</th><th>쓰는 곳</th><th>쇼핑, 결제</th></tr>{tr}</table>
{text(1000, '', '여러분은 어디에 <em>쇼핑</em>을<br>맡겨보고 싶으세요?', '<b>여러분 생각은 어떠세요? 댓글로 나눠주세요.</b>')}{foot(8, '2026년 12월 24일 기준, 각 사 발표와 보도 종합')}'''

for x in glob.glob(os.path.join(OUT, P+'-*.html')): os.remove(x)
for n, b in K.items():
    open(os.path.join(OUT, f'{P}-{n}.html'), 'w', encoding='utf-8').write(f'<!DOCTYPE html><html><head><meta charset="UTF-8"><style>{CSS}</style></head><body><div class="card">{b}</div></body></html>')
print('cards', len(K))
