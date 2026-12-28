import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {ImprovedNoise} from 'three/examples/jsm/math/ImprovedNoise.js';
const S=768, r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}); r.setSize(S,S); document.body.appendChild(r.domElement);
r.shadowMap.enabled=true; r.shadowMap.type=T.VSMShadowMap; r.toneMapping=T.ACESFilmicToneMapping;
const pm=new T.PMREMGenerator(r), env=pm.fromScene(new RoomEnvironment(),.03).texture;
const M=(c,rough=.5,metal=0,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:rough,metalness:metal,...o});
function bg(stops,ang=0){const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,ang*512,512);stops.forEach(([p,k])=>g.addColorStop(p,k));x.fillStyle=g;x.fillRect(0,0,512,512);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return [t,x,c];}
function base(fov,pos,look){const s=new T.Scene();s.environment=env;s.environmentIntensity=.55;const c=new T.PerspectiveCamera(fov,1,.1,100);c.position.set(...pos);c.lookAt(...look);const l=new T.DirectionalLight(0xfff1dc,3);l.position.set(-4,7,5);l.castShadow=true;l.shadow.mapSize.set(2048,2048);l.shadow.radius=9;l.shadow.blurSamples=25;const q=l.shadow.camera;q.left=q.bottom=-6;q.right=q.top=6;l.shadow.bias=-.0006;l.shadow.normalBias=.02;s.add(l);return [s,c,l];}
function add(g,geo,mat,p=[0,0,0],rot=[0,0,0],sc){const m=new T.Mesh(geo,mat);m.position.set(...p);m.rotation.set(...rot);if(sc)m.scale.set(...sc);m.castShadow=m.receiveShadow=true;g.add(m);return m;}
const wall=(s,op=.4,z=-1.6)=>{const m=new T.Mesh(new T.PlaneGeometry(40,40),new T.ShadowMaterial({opacity:op}));m.position.z=z;m.receiveShadow=true;s.add(m);};
const lathe=(pts,n=96)=>new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),n);
const X={
 deporte(){const [s,c]=base(26,[0,0,11],[0,0,0]);s.background=bg([[0,'#ff9a4a'],[.55,'#e8552b'],[1,'#a3261c']],.5)[0];wall(s,.36);
  const g=new T.Group(), rub=M('#17171a',.42,0,{clearcoat:.25,clearcoatRoughness:.4}), chr=M('#e9ecef',.16,1), rim=M('#c9ccd1',.22,1);
  const plate=(R,w)=>lathe([[0,-w/2],[R*.55,-w/2],[R*.6,-w/2+.05],[R*.8,-w/2+.05],[R*.86,-w/2],[R-.07,-w/2],[R,-w/2+.08],[R,w/2-.08],[R-.07,w/2],[R*.86,w/2],[R*.8,w/2-.05],[R*.6,w/2-.05],[R*.55,w/2],[0,w/2]]);
  add(g,new T.CylinderGeometry(.17,.17,4.3,48),chr); for(let i=-9;i<=9;i++) add(g,new T.TorusGeometry(.172,.014,8,48),rim,[0,i*.065,0],[Math.PI/2,0,0]);
  for(const k of[-1,1]){add(g,plate(1.28,.42),rub,[0,k*1.08,0]);add(g,plate(1.02,.36),rub,[0,k*1.49,0]);add(g,lathe([[0,-.13],[.3,-.13],[.34,-.08],[.34,.08],[.3,.13],[0,.13]]),chr,[0,k*1.8,0]);add(g,lathe([[.3,-.1],[.34,-.1],[.34,.1],[.3,.1]]),chr,[0,k*.82,0]);}
  g.rotation.set(.25,.55,-.86);g.rotation.order='ZYX';s.add(g);return [s,c];},
 montana(){const [s,c,l]=base(30,[0,2.5,12.2],[0,2.0,0]);const [t,x]=bg([[0,'#173a6b'],[.45,'#5f8fc0'],[.72,'#f3c79a'],[1,'#f0a878']]);const g=x.createRadialGradient(400,150,8,400,150,150);g.addColorStop(0,'#fff6df');g.addColorStop(.16,'#ffe7b8');g.addColorStop(.18,'#ffdca055');g.addColorStop(1,'#ffdca000');x.fillStyle=g;x.fillRect(0,0,512,512);t.needsUpdate=true;s.background=t;s.environmentIntensity=.45;l.position.set(5,5,3.5);l.intensity=4;l.color.set('#ffdcb0');
  const N=new ImprovedNoise();const rid=(x,z,f)=>1-Math.abs(N.noise(x*f+7.3,3.1,z*f+1.7))*2;
  const H=(x,z)=>{const p=(a,b,h,w)=>h*Math.max(0,1-Math.hypot(x-a,(z-b)*.9)/w);let h=Math.max(p(-.45,-.9,4.0,3.5),p(1.75,-.1,2.5,2.4),p(-2.7,-.2,2.0,2.2));const k=Math.min(1,h/1.2);h+=k*(.5*(rid(x,z,.8)-.5)+.2*(rid(x,z,1.7)-.5)+.07*(rid(x,z,3.8)-.5)+.022*(rid(x,z,9)-.5));return h;};
  const G=new T.PlaneGeometry(16,18,560,620);G.rotateX(-Math.PI/2);const P=G.attributes.position;for(let i=0;i<P.count;i++)P.setY(i,H(P.getX(i),P.getZ(i)));G.computeVertexNormals();const n=G.attributes.normal,col=[];const sn=new T.Color('#fbfaf6'),ro=new T.Color('#5b5a63'),ro2=new T.Color('#3e4049'),fo=new T.Color('#1f3a35');
  for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),up=n.getY(i),nn=N.noise(x*3,y*3,z*3);const k=new T.Color().copy(ro).lerp(ro2,.5+nn*.5);const sw=T.MathUtils.smoothstep(y+nn*.35,1.25,1.6)*T.MathUtils.smoothstep(up,.27,.4);k.lerp(sn,sw);k.lerp(fo,1-T.MathUtils.smoothstep(y+nn*.35,.35,.8));col.push(k.r,k.g,k.b);}
  G.setAttribute('color',new T.Float32BufferAttribute(col,3));add(s,G,new T.MeshStandardMaterial({vertexColors:true,roughness:.85}));s.fog=new T.Fog('#e9b48c',12,30);return [s,c];},
 viajar(){const [s,c]=base(26,[0,0,11],[0,0,0]);const [t,x]=bg([[0,'#1b6fc4'],[.6,'#5cb3ea'],[1,'#c4e8f7']]);x.filter='blur(9px)';x.fillStyle='#ffffffd9';for(const [a,b,q] of[[60,440,60],[130,470,75],[230,490,70],[330,500,60],[430,470,70],[500,440,60],[30,120,24],[70,112,32],[110,124,22],[420,72,20],[455,66,26],[490,76,20]]){x.beginPath();x.arc(a,b,q,0,7);x.fill();}t.needsUpdate=true;s.background=t;
  const g=new T.Group(),w=M('#f7f8f9',.24,.05,{clearcoat:1,clearcoatRoughness:.12}),gr=M('#cfd5db',.35,.3),gold=M('#d6aa70',.3,.35,{clearcoat:.6}),dk=M('#1b2733',.12,.3,{clearcoat:1}),met=M('#dfe3e8',.18,1);
  const f=[[0,-2.75],[.06,-2.7],[.16,-2.4],[.3,-1.7],[.37,-1],[.38,1.4],[.36,1.9],[.29,2.28],[.18,2.52],[.07,2.63],[0,2.65]];add(g,lathe(f),w);
  const wing=(pts,d,m)=>{const h=new T.Shape();h.moveTo(...pts[0]);pts.slice(1).forEach(p=>h.lineTo(...p));h.closePath();return new T.ExtrudeGeometry(h,{depth:d,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:4});};
  for(const k of[-1,1]){add(g,wing([[k*.2,.75],[k*2.65,-.72],[k*2.72,-1.08],[k*2.5,-1.05],[k*.9,-.5],[k*.2,-.45]],.05),w,[0,0,-.13]);add(g,wing([[k*.1,-1.95],[k*.98,-2.5],[k*1,-2.76],[k*.1,-2.5]],.04),w,[0,0,.02]);add(g,wing([[k*2.4,-.57],[k*2.65,-.72],[k*2.72,-1.08],[k*2.5,-1.05]],.07),gold,[0,0,-.14]);
   add(g,lathe([[0,-.42],[.1,-.4],[.17,-.2],[.2,.15],[.2,.36],[.17,.4],[.14,.34],[0,.3]]),w,[k*1.08,.38,-.36]);add(g,new T.TorusGeometry(.185,.022,12,40),met,[k*1.08,.77,-.36],[Math.PI/2,0,0]);}
  add(g,wing([[-1.85,.1],[-2.72,1.18],[-2.95,1.18],[-2.62,.1]],.05),gold,[-.025,0,0],[0,Math.PI/2,Math.PI/2]);
  for(let i=0;i<15;i++)for(const k of[-1,1])add(g,new T.SphereGeometry(.035,12,8),dk,[k*.335,1.5-i*.2,.19],[0,0,0],[.6,1.2,1]);
  add(g,new T.SphereGeometry(.2,24,16),dk,[0,2.19,.17],[.5,0,0],[1.05,.55,.62]);
  g.rotation.order='ZXY';g.rotation.set(-.62,.38,-.78);g.position.set(.12,.2,0);g.scale.setScalar(.8);s.add(g);return [s,c];},
 fotos(){const [s,c]=base(26,[0,0,11],[0,0,0]);s.background=bg([[0,'#fbf6ea'],[.6,'#ead9bd'],[1,'#cfae7c']],.4)[0];wall(s,.34,-1.1);
  const g=new T.Group();const k=document.createElement('canvas');k.width=k.height=512;const x=k.getContext('2d');x.fillStyle='#808080';x.fillRect(0,0,512,512);for(let i=0;i<9000;i++){const v=90+Math.random()*90|0;x.fillStyle=`rgb(${v},${v},${v})`;x.beginPath();x.arc(Math.random()*512,Math.random()*512,1.5+Math.random()*3,0,7);x.fill();}const bt=new T.CanvasTexture(k);bt.wrapS=bt.wrapT=T.RepeatWrapping;bt.repeat.set(1,.5);
  const lea=M('#1d1c1c',.62,0,{bumpMap:bt,bumpScale:2.2}),sil=M('#dcdcda',.3,.95),bl=M('#121214',.32,.4,{clearcoat:.5}),gold=M('#d6aa70',.25,.9);
  add(g,new RoundedBoxGeometry(4.5,2.0,1.1,8,.24),lea,[0,-.28,0]);add(g,new RoundedBoxGeometry(4.5,.62,1.1,8,.2),sil,[0,.92,0]);add(g,new RoundedBoxGeometry(4.5,.3,1.1,6,.14),sil,[0,-1.36,0]);add(g,new RoundedBoxGeometry(1.5,.55,.95,8,.18),sil,[.0,1.3,0]);
  const R=(p,m,z,y=-.2)=>add(g,lathe(p),m,[0,y,z],[Math.PI/2,0,0]);
  R([[0,0],[1.32,0],[1.36,.05],[1.36,.22],[1.3,.28],[1.1,.28]],sil,.5);R([[1.0,.0],[1.2,.0],[1.22,.05],[1.22,.55],[1.16,.62],[.98,.62],[.94,.5],[.86,.3],[0,.28]],bl,.6);for(let i=0;i<60;i++){const a=i/60*6.283;add(g,new T.BoxGeometry(.05,.06,.26),bl,[Math.cos(a)*1.23,-.2+Math.sin(a)*1.23,.93],[0,0,a]);}
  R([[.93,.0],[.98,.0],[.98,.03],[.93,.03]],gold,1.19);
  add(g,new T.SphereGeometry(1.25,64,40,0,6.283,0,.75),M('#0b1230',.03,.1,{clearcoat:1,clearcoatRoughness:.02,iridescence:1,iridescenceIOR:1.9,iridescenceThicknessRange:[260,420],envMapIntensity:2.4}),[0,-.2,.0],[Math.PI/2,0,0]);
  add(g,new T.CircleGeometry(.3,48),new T.MeshBasicMaterial({color:'#050610',transparent:true,opacity:.65}),[0,-.2,1.262]);
  add(g,new T.SphereGeometry(.15,24,16),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.85}),[-.34,.2,1.17],[0,0,.7],[1.25,.6,.1]);add(g,new T.SphereGeometry(.07,24,16),new T.MeshBasicMaterial({color:'#cfe0ff',transparent:true,opacity:.6}),[.36,-.6,1.17],[0,0,.7],[1.2,.6,.1]);
  add(g,new RoundedBoxGeometry(.8,.3,.06,6,.05),M('#101318',.06,.2,{clearcoat:1}),[0,1.28,.47]);add(g,lathe([[0,0],[.3,0],[.32,.04],[.32,.2],[.28,.24],[0,.24]]),sil,[1.55,1.2,0]);add(g,lathe([[0,0],[.15,0],[.15,.1],[0,.12]]),gold,[1.55,1.43,0]);add(g,lathe([[0,0],[.34,0],[.34,.17],[.3,.2],[0,.2]]),bl,[-1.5,1.2,0]);add(g,new T.SphereGeometry(.09,24,16),M('#c23b2e',.25,0,{clearcoat:1}),[-1.85,.95,.54]);
  g.rotation.set(.14,-.3,0);g.position.set(0,-.08,0);g.scale.setScalar(.85);s.add(g);return [s,c];},
 leer(){const [s,c]=base(26,[0,0,11],[0,0,0]);s.background=bg([[0,'#2f6b5c'],[.6,'#17453b'],[1,'#0b2723']],.4)[0];wall(s,.45,-1);
  const g=new T.Group();const cv=(a)=>M(a,.45,0,{clearcoat:.3,clearcoatRoughness:.35}),gold=M('#e9bf80',.42,.45,{emissive:'#6b4a1c',emissiveIntensity:.5});const k=document.createElement('canvas');k.width=8;k.height=256;const x=k.getContext('2d');for(let i=0;i<256;i++){x.fillStyle=i%3?'#f6eedc':'#d9ccb0';x.fillRect(0,i,8,1);}const pt=new T.CanvasTexture(k);pt.colorSpace=T.SRGBColorSpace;const pag=new T.MeshStandardMaterial({map:pt,roughness:.9});pt.rotation=Math.PI/2;
  const book=(col,y,rx,rz,z)=>{const b=new T.Group();add(b,new RoundedBoxGeometry(2.7,3.7,.09,6,.04),cv(col),[0,0,.34]);add(b,new RoundedBoxGeometry(2.7,3.7,.09,6,.04),cv(col),[0,0,-.34]);add(b,new T.BoxGeometry(2.5,3.5,.6),pag,[.04,0,0]);const sp=add(b,new T.CylinderGeometry(.385,.385,3.7,48,1,false,Math.PI,Math.PI),cv(col),[-1.3,0,0],[0,0,0],[.45,1,1]);
   for(const q of[-1.45,-1.3,1.3,1.45])add(b,new T.BoxGeometry(2.1,.028,.02),gold,[.05,q,.385]);for(const q of[-1,1])add(b,new T.BoxGeometry(.028,2.92,.02),gold,[.05+q*1.05,0,.385]);
   add(b,new T.TorusGeometry(.5,.03,12,64),gold,[.05,.1,.385]);const m=new T.Shape();m.moveTo(-.34,-.2);m.lineTo(-.06,.28);m.lineTo(.08,.04);m.lineTo(.16,.14);m.lineTo(.36,-.2);m.closePath();add(b,new T.ExtrudeGeometry(m,{depth:.02,bevelEnabled:false}),gold,[.04,.06,.38]);b.rotation.set(rx,.38,rz);b.position.set(0,y,z);g.add(b);return b;};
  const a=book('#8f2c28',0,-.12,-.12,0);add(a,new RoundedBoxGeometry(.24,1.1,.03,4,.01),M('#dcb377',.5,0),[.75,-2.05,.0]);
  g.scale.setScalar(.88);g.position.set(.0,.1,0);s.add(g);return [s,c];}
};
window.go=k=>{const [s,c]=X[k]();r.render(s,c);return r.domElement.toDataURL('image/png');};
