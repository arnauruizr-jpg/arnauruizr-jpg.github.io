import asyncio,base64,sys
from playwright.async_api import async_playwright
from PIL import Image
K=sys.argv[1:] or ['deporte','montana','viajar','fotos','leer']
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        g=await b.new_page(viewport={'width':800,'height':800}); g.set_default_timeout(280000); g.on('pageerror',lambda e:print('ERR',e)); await g.goto('file:///home/claude/icons/i.html')
        for k in K: open(k+'.png','wb').write(base64.b64decode((await g.evaluate('k=>go(k)',k)).split(',')[1]))
        await b.close()
asyncio.run(main())
