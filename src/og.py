"""Genera docs/img/og/*.jpg (1200x630) con imágenes reales. Requiere Playwright."""
import os,asyncio
from playwright.async_api import async_playwright
D=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','docs'))
P={'quien-soy':('arnau-retrato-1200','Marketing with curiosity','50% 25%'),'aficiones':('japon-puente-arashiyama-1200','Beyond the screen','50% 60%'),'japon':('japon-metro-1200','Living &amp; working in Japan','50% 20%'),'trabajos':('5th-montale-public-512','Selected work','50% 60%'),'5th-essence':('5th-fisence-public-512','Four brands. Four stories.','50% 60%'),'antoni-ruiz':('evento-escola-treball-1080','Learn2PF: integrated marketing','40% 60%'),'masia':(None,'One table at a time','')}
async def main():
    os.makedirs(D+'/img/og',exist_ok=True)
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg=await b.new_page(viewport={'width':1200,'height':630})
        for k,(im,t,pos) in P.items():
            bg=f"<img src='/img/v2/{im}.webp' style='position:absolute;right:0;top:0;width:600px;height:630px;object-fit:cover;object-position:{pos}'>" if im else "<div style=\"position:absolute;right:0;top:0;width:600px;height:630px;background:#152238;color:#f3ead9;display:flex;align-items:center;justify-content:center;font:700 120px 'Noto Sans CJK JP'\">マシア</div>"
            await pg.goto('http://localhost:8080/robots.txt')
            await pg.set_content(f"<base href='http://localhost:8080/'><style>@font-face{{font-family:A;src:url(/assets/fonts/anton-latin-400-normal.woff2)}}@font-face{{font-family:H;src:url(/assets/fonts/hanken-grotesk-latin-wght-normal.woff2);font-weight:100 900}}body{{margin:0;background:#0b0b0b;color:#f5f1e9}}</style>{bg}<div style='position:absolute;left:64px;top:64px;width:480px;height:502px;display:flex;flex-direction:column;justify-content:space-between'><b style='font:600 26px H;color:#d6aa70'>Arnau Ruiz Roca</b><span style='font:400 76px/1.06 A;text-transform:uppercase'>{t}</span></div>")
            await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(300); await pg.screenshot(path=f'{D}/img/og/{k}.jpg',type='jpeg',quality=86)
        await pg.goto('http://localhost:8080/en/index.html'); await pg.add_style_tag(content='.lang,.nav,.routes{display:none!important}.scene{height:460px!important}'); await pg.wait_for_timeout(500); await pg.screenshot(path=f'{D}/img/og/index.jpg',type='jpeg',quality=86)
        await b.close()
asyncio.run(main())
