import json, os, re, html
HERE=os.path.dirname(os.path.abspath(__file__)); DOCS=os.path.join(HERE,'..','docs'); V2=os.path.join(DOCS,'img','v2')
BASE='https://arnauruizr-jpg.github.io/'
def data(n): return json.load(open(os.path.join(HERE,'data',n),encoding='utf-8'))
CONTACT=data('contact.json'); EV=data('learn2pf-events.json'); MAP=data('map.json')
METRICS=json.load(open(os.path.join(DOCS,'data','5th-public-metrics.json')))
LANGS=['es','en','ja']
BOARD={'index':'Main','quien-soy':'QuienSoy','aficiones':'Fuera','japon':'JaponLinea','trabajos':'Empece','5th-essence':'Ahora','antoni-ruiz':'AntoniCaso','masia':'Masia'}
class S: lang='es'; canvas=False; blobs={}; used=set()
def T(es,en,ja): return {'es':es,'en':en,'ja':ja}[S.lang]
def esc(s): return html.escape(s,quote=True)
def href(page,frag=''):
    if S.canvas: return {'es':'','en':'En','ja':'Ja'}[S.lang]+BOARD[page]+'.dc.html'
    return page+'.html'+frag
def root(): return '' if S.lang=='es' else '../'
_F={}
for f in sorted(os.listdir(V2)):
    n,w=f[:-5].rsplit('-',1); _F.setdefault(n,[]).append(int(w))
from PIL import Image
_dim={}
def dim(n):
    if n not in _dim: _dim[n]=Image.open(os.path.join(V2,f'{n}-{max(_F[n])}.webp')).size
    return _dim[n]
def url(n,want=1200):  # variante más pequeña que cubre `want`
    ws=sorted(_F[n]); w=next((x for x in ws if x>=want),ws[-1]); f=f'{n}-{w}.webp'
    if S.canvas: S.used.add(f); return S.blobs.get(f,'/_blob/'+f)
    return f'{root()}img/v2/{f}'
def img(n,alt,sizes='100vw',eager=False,style='',want=1200):
    w,h=dim(n); a=f'src="{url(n,want)}" alt="{esc(alt)}" width="{w}" height="{h}"'
    if not S.canvas:
        ws=sorted(_F[n])
        if len(ws)>1: a+=' srcset="'+', '.join(f'{root()}img/v2/{n}-{x}.webp {x}w' for x in ws)+f'" sizes="{sizes}"'
        a+=' fetchpriority="high"' if eager else ' loading="lazy" decoding="async"'
    if style: a+=f' style="{style}"'
    return f'<img {a}>'
def ext(u,label,cls='lnk'): return f'<a class="{cls}" href="{u}" target="_blank" rel="noopener">{label}<span class="vh"> ({T("se abre en otra pestaña","opens in a new tab","新しいタブで開きます")})</span></a>'
NAV=lambda:[('trabajos',T('Proyectos','Projects','プロジェクト')),('quien-soy',T('Sobre mí','About','プロフィール')),('japon',T('Japón','Japan','日本')),('aficiones',T('Aficiones','Interests','趣味'))]
def head_html(page):
    section={'5th-essence':'trabajos','antoni-ruiz':'trabajos','masia':'trabajos'}.get(page,page)
    links=''.join(f'<a href="{href(p)}"'+(' aria-current="page"' if p==section else '')+f'>{l}</a>' for p,l in NAV())+f'<a href="#contacto">{T("Contacto","Contact","連絡先")}</a>'
    if S.canvas:
        other=BOARD[page]+'.dc.html'
        lang=''.join(f'<a href="{x}{other}"'+(' aria-current="true"' if l==S.lang else '')+f' lang="{l}">{n}</a>' for l,x,n in [('es','','ES'),('en','En','EN'),('ja','Ja','日本語')])
    else:
        lang=''.join(f'<a href="{(root()+("" if l=="es" else l+"/"))+page}.html" lang="{l}" hreflang="{l}"'+(' aria-current="true"' if l==S.lang else '')+f'>{n}</a>' for l,n in [('es','ES'),('en','EN'),('ja','日本語')])
    ln=T('Idioma','Language','言語'); mn=T('Principal','Main','メイン')
    return f'''<a class="skip" href="#contenido">{T("Saltar al contenido","Skip to content","本文へ")}</a>
<header class="top{' over' if page=='index' else ''}"><div class="in"><a class="id" href="{href('index')}">{img('arnau-retrato','','42px',want=640)}<span>Arnau<br>Ruiz Roca</span></a>
<nav class="nav" aria-label="{mn}">{links}</nav><nav class="lang" aria-label="{ln}">{lang}</nav>
<details class="menu"><summary><i aria-hidden="true"></i>{T("Menú","Menu","メニュー")}</summary><div class="sheet"><nav class="nav" aria-label="{mn}">{links}</nav><nav class="lang" aria-label="{ln}">{lang}</nav></div></details></div></header>'''
def crumb(name): return f'<nav class="wrap crumb" aria-label="{T("Ruta","Breadcrumb","パンくず")}"><a href="{href("index")}">{T("Inicio","Home","ホーム")}</a><span aria-hidden="true">/</span><a href="{href("trabajos")}">{T("Proyectos","Projects","プロジェクト")}</a><span aria-hidden="true">/</span><span aria-current="page">{name}</span></nav>'
def cta_contact(cls='btn pri'): return ext(CONTACT['linkedin'],T('Escríbeme por LinkedIn','Message me on LinkedIn','LinkedInで連絡する'),cls)
def cv_btns():
    o=''
    for k,l in (('cv_es',T('CV en español (PDF)','CV in Spanish (PDF)','履歴書・スペイン語 (PDF)')),('cv_en',T('CV en inglés (PDF)','CV in English (PDF)','履歴書・英語 (PDF)'))):
        if CONTACT[k]: o+=f'<a class="btn" href="{CONTACT[k] if CONTACT[k].startswith("http") else root()+CONTACT[k]}">{l}</a>'
    return o
def end_html(page):
    mail=f'<a class="btn pri" href="mailto:{CONTACT["email"]}">{CONTACT["email"]}</a>' if CONTACT['email'] else ''
    work='' if page in('trabajos','index') else f'<a class="btn" href="{href("trabajos")}">{T("Ver proyectos","View projects","プロジェクトを見る")}</a>'
    links=''.join(f'<a href="{href(p)}">{l}</a>' for p,l in NAV())
    note=T('','','<p>日本語版は翻訳です。</p>')
    return f'''<section class="end" id="contacto" aria-labelledby="t-contacto"><div class="wrap"><div><h2 id="t-contacto">{T("¿Hablamos?","Let’s talk","お話ししませんか")}</h2>
<p class="lead">{T("Estoy en Barcelona, disponible para trabajar en remoto o trasladarme.","I’m based in Barcelona and available for remote work or relocation.","バルセロナ在住です。リモート勤務や転居にも対応できます。")}</p></div>
<div class="btns">{mail}{cta_contact('btn')}{cv_btns()}{work}</div></div></section>
<footer class="foot"><div class="wrap"><div><p>Arnau Ruiz Roca · Barcelona</p>{note}</div><nav aria-label="{T("Pie","Footer","フッター")}">{links}{ext(CONTACT["linkedin"],"LinkedIn","")}<a href="mailto:{CONTACT["email"]}">{CONTACT["email"]}</a></nav></div></footer>'''
def month(y,m,d=None):
    ES='ene feb mar abr may jun jul ago sept oct nov dic'.split(); EN='Jan Feb Mar Apr May Jun Jul Aug Sept Oct Nov Dec'.split()
    return T((f'{d} ' if d else '')+f'{ES[m-1]}{"" if ES[m-1]=="may" else "."} {y}',(f'{d} ' if d else '')+f'{EN[m-1]} {y}',f'{y}年{m}月'+(f'{d}日' if d else ''))
def num(n): return T(f'{n:,}'.replace(',','.'),f'{n:,}',f'{n:,}') if n>=10000 or S.lang!='es' else (f'{n:,}'.replace(',','.') if n>=1000 else str(n))
