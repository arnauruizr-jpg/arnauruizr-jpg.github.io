"""python3 src/build.py          -> escribe docs/ (ES, /en/, /ja/)
   python3 src/build.py canvas DIR -> versión para el lienzo de Claude Design"""
import sys, shutil, hashlib
from core import *
from pages2 import PAGES
def canon(l,p): return BASE+('' if l=='es' else l+'/')+('' if p=='index' else p+'.html')
def render(page):
    d=PAGES[page]()
    return d,f'<div class="site" lang="{S.lang}">{head_html(page)}\n<main id="contenido">{d["body"]}</main>\n{end_html(page)}</div>'
def site():
    for f in ('site.css','site.js'): shutil.copy(os.path.join(HERE,f),os.path.join(DOCS,'assets',f))
    ff='''@font-face{font-family:'Anton';src:url(fonts/anton-latin-400-normal.woff2) format('woff2');font-display:swap;font-weight:400}
@font-face{font-family:'Hanken Grotesk';src:url(fonts/hanken-grotesk-latin-wght-normal.woff2) format('woff2');font-display:swap;font-weight:100 900}
'''
    css=ff+open(os.path.join(HERE,'site.css'),encoding='utf-8').read(); open(os.path.join(DOCS,'assets','site.css'),'w',encoding='utf-8').write(css)
    v=hashlib.sha1((css+open(os.path.join(HERE,'site.js')).read()).encode()).hexdigest()[:8]
    urls=[]
    for l in LANGS:
        S.lang=l
        for p in PAGES:
            d,b=render(p); r=root(); alt=''.join(f'<link rel="alternate" hreflang="{x}" href="{canon(x,p)}">' for x in LANGS)+f'<link rel="alternate" hreflang="x-default" href="{canon("en",p)}">'
            ld=''
            person={"@type":"Person","name":"Arnau Ruiz Roca","url":BASE,"jobTitle":"Community Manager","worksFor":{"@type":"Organization","name":"5th Essence Square"},"address":{"@type":"PostalAddress","addressLocality":"Barcelona","addressCountry":"ES"},"sameAs":[CONTACT['linkedin']],"knowsLanguage":["es","ca","en","ja"]}
            if p in('index','quien-soy'): ld={"@context":"https://schema.org",**person}
            elif p in('5th-essence','antoni-ruiz'): ld={"@context":"https://schema.org","@type":"CreativeWork","name":d['title'].split(' | ')[0],"description":d['desc'],"inLanguage":l,"url":canon(l,p),"creator":{"@type":"Person","name":"Arnau Ruiz Roca","url":BASE}}
            ld=f'<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False)}</script>' if ld else ''
            ja='<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New:wght@400;700;900&amp;display=swap" media="print" onload="this.media=\'all\'">' if l=='ja' else ''
            out=f'''<!doctype html>
<html lang="{l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{d["title"]}</title><meta name="description" content="{esc(d["desc"])}">
<link rel="canonical" href="{canon(l,p)}">{alt}
<meta property="og:type" content="website"><meta property="og:title" content="{esc(d["title"])}"><meta property="og:description" content="{esc(d["desc"])}"><meta property="og:url" content="{canon(l,p)}"><meta property="og:image" content="{BASE}img/og/{p}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#0b0b0b">
<link rel="icon" href="{r}assets/favicon.svg" type="image/svg+xml"><link rel="preload" href="{r}assets/fonts/anton-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<script>document.documentElement.classList.add('js')</script><link rel="stylesheet" href="{r}assets/site.css?v={v}">{ja}<style>{d.get("css","")}</style>{ld}</head>
<body>{b}<script src="{r}assets/site.js?v={v}" defer></script></body></html>
'''
            fp=os.path.join(DOCS,'' if l=='es' else l,p+'.html'); open(fp,'w',encoding='utf-8').write(out); urls.append((l,p))
    sm='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
    for l,p in urls: sm+=f'<url><loc>{canon(l,p)}</loc>'+''.join(f'<xhtml:link rel="alternate" hreflang="{x}" href="{canon(x,p)}"/>' for x in LANGS)+'</url>\n'
    open(os.path.join(DOCS,'sitemap.xml'),'w').write(sm+'</urlset>\n'); open(os.path.join(DOCS,'robots.txt'),'w').write(f'User-agent: *\nAllow: /\nSitemap: {BASE}sitemap.xml\n')
    open(os.path.join(DOCS,'assets','favicon.svg'),'w').write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#0b0b0b"/><circle cx="19" cy="10" r="5" fill="#ebba6d"/><path d="M2 27 10 15l4 5 6-10 10 17Z" fill="#f5f1e9"/></svg>')
    print(len(urls),'páginas')
def canvas(dst,css,js,blobs):
    S.canvas=True; S.blobs=blobs; os.makedirs(dst,exist_ok=True); sizes={}
    for l in LANGS:
        S.lang=l
        for p in PAGES:
            d,b=render(p); b=re.sub(r'(<(?:img|input|br)\b[^>]*?)\s*/?>',r'\1>',b)
            name={'es':'','en':'En','ja':'Ja'}[l]+BOARD[p]+'.dc.html'; sizes[name]=(d['title'].split(' | ')[0],d['h'],p,l)
            open(os.path.join(dst,name),'w',encoding='utf-8').write(f'''<!doctype html>
<html lang="{l}">
<head>
<meta charset="utf-8">
<title>{d["title"]}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&amp;family=Hanken+Grotesk:wght@400..800&amp;family=Zen+Kaku+Gothic+New:wght@400;500;700;900&amp;display=swap">
<style>
body{{margin:0}}
{css}
{d.get("css","")}
</style>
</helmet>
{b}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1280,"height":{d["h"]}}}}}'>
class Component extends DCLogic {{
componentDidMount() {{
{js}
setTimeout(() => window.ArnauSite.init(), 0);
}}
renderVals() {{ return {{}}; }}
}}
</script>
</body>
</html>
''')
    return sizes
if __name__=='__main__': site()
