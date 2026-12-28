"""Luna de la portada: mares, cráteres y relieve calculados, con la luz entrando de lado."""
import os,cv2,numpy as np
N=1300; R=N/2-4; rg=np.random.default_rng(11); f=np.float32
yy,xx=np.mgrid[0:N,0:N].astype(f); X=(xx-N/2)/R; Y=(yy-N/2)/R; rr=X*X+Y*Y; Z=np.sqrt(np.clip(1-rr,0,1)); P=np.dstack([X,Y,Z])
def ruido(s): n=cv2.GaussianBlur(rg.standard_normal((N,N)).astype(f),(0,0),s); return n/n.std()
def fbm(s,k=5): return sum(ruido(s/2**i)*.55**i for i in range(k))
# mares: manchas suaves deformadas por ruido
wx,wy=X+.045*fbm(60,4),Y+.045*fbm(60,4); mar=np.zeros((N,N),f)
for a,b,rx,ry,p in((-.38,-.42,.33,.27,1),(-.62,-.02,.30,.44,.95),(.16,-.46,.20,.19,1),(.34,-.16,.23,.18,1),(.58,-.02,.14,.20,.85),(.42,.14,.13,.13,.8),(.72,-.32,.10,.13,.95),(-.25,.32,.23,.17,.8),(-.55,.42,.11,.11,.9),(-.08,-.08,.18,.12,.45)):
    d=((wx-a)/rx)**2+((wy-b)/ry)**2; mar=np.maximum(mar,p/(1+np.exp(np.clip((d-1)*5,-30,30))))
alb=.86-.36*mar+.028*fbm(26)+.018*ruido(2.2); h=.0021*fbm(34,5)*(1-.75*mar)
# cráteres: muchos pequeños, pocos grandes, menos en los mares
def crater(c,r,rayos=0):
    global h,alb
    cx,cy=N/2+c[0]*R,N/2+c[1]*R; q=int(r*R*(9 if rayos else 2.2))+3; a,b,e,g=max(0,int(cy)-q),min(N,int(cy)+q),max(0,int(cx)-q),min(N,int(cx)+q)
    if b<=a or g<=e: return
    s=np.s_[a:b,e:g]; d=np.sqrt(np.maximum(0,2-2*(P[s]@c.astype(f))))/r
    pf=np.where(d<1,-.62+.92*np.minimum(d,1)**3.2,.30*np.exp(-(d-1)*3.4)); 
    if r>.045: pf+=.28*np.exp(-(d/.16)**2)
    h[s]+=pf*r*.15; alb[s]+=.05*np.exp(-((d-1)/.25)**2)-.03*(d<.8)
    if rayos:
        an=np.arctan2(P[s][...,1]-c[1],P[s][...,0]-c[0]); ry=np.clip(np.sin(an*9+1.3*np.sin(an*4))*.5+.5,0,1)**2.2; alb[s]+=rayos*(np.exp(-d/2.6)*ry+.55*np.exp(-(d/1.4)**2))
for i in range(1500):
    v=rg.standard_normal(3); v/=np.linalg.norm(v); v[2]=abs(v[2]); r=min(.10,.0075*rg.random()**-.62)
    m=mar[int(np.clip(N/2+v[1]*R,0,N-1)),int(np.clip(N/2+v[0]*R,0,N-1))]
    if m>.4 and rg.random()<.86: continue
    crater(v,r)
for x,y,r,k in((-.12,.70,.052,.30),(-.33,-.13,.043,.24),(-.60,-.16,.028,.18),(.12,.42,.075,0),(.02,.55,.085,0)):
    crater(np.array([x,y,np.sqrt(1-x*x-y*y)]),r,k)
gy,gx=np.gradient(h*R); k=np.clip(Z,.22,1); n=np.dstack([X-gx*1.5*k,Y-gy*1.5*k,Z]); n/=np.linalg.norm(n,axis=2,keepdims=True)+1e-6
L=np.array([-.55,-.30,.78]); L/=np.linalg.norm(L); lu=np.clip(n@L.astype(f),0,1)**.72; base=np.clip(P@L.astype(f)*4+.55,0,1)
v=(np.clip(alb*lu*base*1.42,0,1)**.86)[...,None]
luz=np.array([1.0,.985,.95],f); som=np.array([.045,.075,.17],f); col=som*(1-np.clip(v*1.5,0,1))+luz*v
col+=np.array([.10,.16,.30],f)*(np.clip(1-Z,0,1)**3*np.clip(P@L.astype(f)+.35,0,1))[...,None]
al=np.clip((1-np.sqrt(rr))*R+.5,0,1); im=(np.dstack([np.clip(col[...,::-1],0,1),al])*255+.5).astype(np.uint8)
im=cv2.resize(im,(640,640),interpolation=cv2.INTER_AREA); O=os.path.join(os.path.dirname(__file__),'..','docs','img','v2'); cv2.imwrite(f'{O}/luna-640.webp',im,[cv2.IMWRITE_WEBP_QUALITY,88])
bg=np.full((640,640,3),(60,30,14),np.uint8); a=im[...,3:]/255.; cv2.imwrite('/home/claude/tmp/luna.png',(bg*(1-a)+im[...,:3]*a).astype(np.uint8))
