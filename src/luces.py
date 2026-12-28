"""Cinco capas de la portada: la sierra en sombra y cada montaña con la luz de su hora del día."""
import os,cv2,numpy as np
O=os.path.join(os.path.dirname(__file__),'..','docs','img','v2'); SRC=os.environ.get('SIERRA','/home/claude/up/x2-propuesta-montanas-ilustradas-v1.png')
im=cv2.imread(SRC,-1); H,W=1351,2400; im=cv2.resize(im,(W,H),interpolation=cv2.INTER_AREA).astype(np.float32)/255; a=im[...,3]; c=im[...,:3]
P=['0,941 0,300 240,300 300,500 312,530 335,588 440,650 528,712 598,783 634,941','634,941 598,783 528,712 440,650 335,588 312,530 300,440 640,440 650,482 704,496 827,537 845,549 862,625 950,651 959,704 1038,757 1074,810 1056,941','640,440 900,180 1060,180 1197,361 1408,470 1302,546 1214,607 1144,651 1060,690 980,690 959,704 950,651 862,625 845,549 827,537 704,496 650,482','1060,180 1672,180 1672,941 1056,941 1074,810 1038,757 959,704 980,690 1060,690 1144,651 1214,607 1302,546 1408,470 1197,361']
s=W/1672; M=[]; g=cv2.cvtColor(c,cv2.COLOR_BGR2GRAY)
for p in P:
    m=np.zeros((H,W),np.float32); cv2.fillPoly(m,[np.array([[float(v)*s for v in q.split(',')] for q in p.split()],np.int32)],1.)
    f=cv2.ximgproc.guidedFilter(g,cv2.GaussianBlur(m,(0,0),9),36,.0012); b=cv2.GaussianBlur(m,(0,0),60)
    y=np.clip((np.linspace(0,1,H,dtype=np.float32)-.66)/.2,0,1)[:,None]; M.append(np.clip(f*(1-y)+b*y,0,1))
T=sum(M)+1e-4; M=[m/T for m in M]
def grad(luz,som,gan,con=1.,sat=1.):  # tono en luces y sombras (RGB), ganancia
    l=g[...,None]; k=l+(c-l)*sat; k=np.clip((k-.36)*con+.36,0,1)*gan
    t=np.clip(l*1.6,0,1); L=np.array(luz[::-1],np.float32); S=np.array(som[::-1],np.float32); return np.clip(k*(S*(1-t)+L*t),0,1)
G=[grad((1.22,.94,.86),(1.0,.74,.98),1.2,1.08,.88),grad((1.24,1.0,.76),(1.06,.88,.74),1.25,1.06,.92),grad((1.2,.93,.84),(1.02,.68,.62),1.1,1.08,1.),grad((.84,.99,1.26),(.6,.82,1.35),1.12,1.08,.55)]
def out(n,rgb,al,ws):
    x=(np.dstack([rgb,al])*255+.5).astype(np.uint8)
    for w in ws: cv2.imwrite(f'{O}/{n}-{w}.webp',x if w==W else cv2.resize(x,(w,round(H*w/W)),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,82])
out('sierra',grad((.92,.93,1.),(.8,.82,.95),.5,1.,.6),a,(1200,2400))
for i in range(4): out(f'luz-{i+1}',G[i],a*M[i],(1200,2400))
d=grad((.92,.93,1.),(.8,.82,.95),.5,1.,.6)
for i in range(4): k=(M[i]*.85)[...,None]; d=d*(1-k)+G[i]*k
out('sierra-dia',d,a,(640,1200,2400))
if __name__=='__main__':
    bg=np.full((H,W,3),.05,np.float32); d=grad((.92,.93,1.),(.8,.82,.95),.5,1.,.6)
    r=bg*(1-a[...,None])+d*a[...,None]
    for i in range(4): k=(a*M[i]*.8)[...,None]; r=r*(1-k)+G[i]*k
    v=np.hstack([np.clip(np.stack([M[0]+M[3],M[1]+M[3]*.6,M[2]],-1),0,1)*(.4+g[...,None]),r]); cv2.imwrite('/home/claude/tmp/luz.png',cv2.resize((np.clip(v,0,1)*255).astype(np.uint8),(1900,535),interpolation=cv2.INTER_AREA))
