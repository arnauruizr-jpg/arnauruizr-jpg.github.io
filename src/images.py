"""Genera las variantes WebP de docs/img/v2 a partir de los originales de docs/img."""
import io, os
from PIL import Image, ImageOps, ImageCms
D=os.path.join(os.path.dirname(__file__),'..','docs','img')
def load(n):
    im=ImageOps.exif_transpose(Image.open(os.path.join(D,n)))
    icc=im.info.get('icc_profile')
    if icc:
        try: im=ImageCms.profileToProfile(im,ImageCms.ImageCmsProfile(io.BytesIO(icc)),ImageCms.createProfile('sRGB'),outputMode=im.mode)
        except Exception: pass
    return im
J=[(n,None) for n in ['arnau-retrato.jpg','japon-noche.jpg','japon-metro.jpg','japon-rio-montanas.jpg','japon-bici-rio.jpg','japon-anden-arashiyama.jpg','japon-puente-arashiyama.jpg','japon-metro-interior-v2.jpg','japon-puente-rojo.jpg','viajes-fuji.jpg','viajes-malta.jpg','viajes-surf.jpg','viajes-tailandia.jpg','viajes-yokohama.jpg','montana-hito.jpg','montana-nieve.jpg','aficiones-futbol.jpg','aficiones-jiujitsu.jpg','5th-5th-public.jpg','5th-fisence-public.jpg','5th-mancera-public.jpg','5th-montale-public.jpg','antoni-01-portada.png','antoni-02-barcelona.png','antoni-04-zalla.png','antoni-07-futuro.png','propuesta-montanas-ilustradas-v1.png']]
# recortes de la zona fotográfica de las piezas (sin rótulos)
C=[('antoni-02-barcelona.png',(0,290,1080,1030),'evento-escola-treball'),('antoni-04-zalla.png',(0,290,1080,1030),'evento-zalla'),('antoni-05-madrid.png',(0,290,1080,1030),'evento-otero'),('antoni-01-portada.png',(640,622,983,1112),'libro-cubierta')]
def save(im,name):
    out=os.path.join(D,'v2'); os.makedirs(out,exist_ok=True)
    ws=[w for w in (640,1200,1672) if w<im.width]+[im.width] if im.width<=1672 else [640,1200,1600]
    ws=sorted(set(ws))
    if len(ws)>1 and ws[-1]-ws[-2]<150: ws.pop(-2)
    for w in ws:
        im.resize((w,round(im.height*w/im.width)),Image.LANCZOS).save(os.path.join(out,f'{name}-{w}.webp'),quality=80,method=6)
for n,_ in J: 
    im=load(n); save(im if im.mode=='RGBA' and n.startswith('propuesta') else im.convert('RGB'),n.rsplit('.',1)[0].replace('propuesta-montanas-ilustradas-v1','cumbres'))
for n,b,name in C: save(load(n).convert('RGB').crop(b),name)
