// ميناء الحكايات: الحي والسكان والمسافر والفصل الأول. Harbor of Tales: district, residents, traveler, chapter 1.
const HB=(()=>{
const{TB,palette,pal,I4,T4,S4,RY,mul}=TOON,C1=TALES.ch1,UI=C1.ui,hx=h=>rgb(h),Y0=1.6;
let env=null,built=false,on=false,tx=p=>TALE.tx(p);
/* ---------- شبكة المشي: 0 ماء، 1 ممشى، 2 مبنى، 3 عائق ---------- */
const GX0=-110,GZ0=-100,CS=.5,GW=440,GH=440,G=new Uint8Array(GW*GH);
const ix=x=>floor((x-GX0)/CS),iz=z=>floor((z-GZ0)/CS);
function rect(x0,z0,x1,z1,v){const a=max(0,ix(x0)),b=min(GW-1,ix(x1-.001)),c=max(0,iz(z0)),d=min(GH-1,iz(z1-.001));for(let j=c;j<=d;j++)G.fill(v,j*GW+a,j*GW+b+1)}
function circ(x,z,r,v){for(let j=iz(z-r);j<=iz(z+r);j++)for(let i=ix(x-r);i<=ix(x+r);i++){const X=GX0+(i+.5)*CS,Z=GZ0+(j+.5)*CS;if(i>=0&&j>=0&&i<GW&&j<GH&&Math.hypot(X-x,Z-z)<=r)G[j*GW+i]=v}}
const cell=(x,z)=>{const i=ix(x),j=iz(z);return i<0||j<0||i>=GW||j>=GH?0:G[j*GW+i]};
const free=(x,z,r=.3)=>cell(x-r,z-r)===1&&cell(x+r,z-r)===1&&cell(x-r,z+r)===1&&cell(x+r,z+r)===1;
const BR=[[12,18],[-36,-31]];
function gy(x,z){if(x>-37&&x<-23)for(const[a,b]of BR)if(z>a-.5&&z<b+.5)return Y0+.75*max(0,1-pow((x+30)/7,2));return Y0}
/* ---------- قطع المشهد ---------- */
const CH=new Map;
function chunk(x,z){const k=floor(x/40)+','+floor(z/40);let c=CH.get(k);if(!c){c=new TB;CH.set(k,c)}return c}
let chunks=[],sea,far,giants,lhRoom,beam,boats=[],ship,inside,lamps=[],glowB=null,glowDirty=1,mapImg;
const WALL=[0xf1dcb4,0xe9b48a,0x8fc9bf,0xf3c9c3,0xc9def0,0xe8d27c,0xb9d7a0,0xf6efe2,0xd99c7c,0xc7b3dc].map(hx),ROOF=[0xc0563c,0x3f7f8c,0x9c3d43,0xe0874a,0x5a6c9c,0x7a4a3a].map(hx),
 SHUT=[0x2f7f7a,0x3d5f9a,0xa8443c,0x6a8a3a,0xd08a3a].map(hx),WOOD=hx(0x5a3a2a),CREAM=hx(0xfbf6ea),STONE=hx(0x9a8f86),PAVE=hx(0xcdb48c),GLASS=hx(0x2a3550),TEAL=hx(0x2f8f8a),GOLD=hx(0xf0c060);
const pick=(r,a)=>a[floor(r()*a.length)];
const F=n=>({n,t:[n[2],0,-n[0]]});
const fp=(f,c,u,y,o)=>[c[0]+f.t[0]*u+f.n[0]*o,y,c[2]+f.t[2]*u+f.n[2]*o];
function fq(b,f,c,u,y,w,h,col,m,o=.03){const a=fp(f,c,u-w/2,y,o),d=fp(f,c,u+w/2,y,o);b.quad(a,d,[d[0],y+h,d[2]],[a[0],y+h,a[2]],col,m)}
function fb(b,f,c,u,y,o,w,h,d,col,m=0,opt={}){const p=fp(f,c,u,y,o+d/2);b.box(p,f.n[0]?[d,h,w]:[w,h,d],col,m,{bot:0,...opt})}
function awning(b,f,c,u,y,w,L,c1,c2){const n=max(2,Math.round(w/.6));for(let i=0;i<n;i++){const u0=u-w/2+i*w/n,u1=u0+w/n,col=i%2?c1:c2,A=fp(f,c,u0,y,.05),B=fp(f,c,u1,y,.05),C=fp(f,c,u1,y-.6,L),D=fp(f,c,u0,y-.6,L);b.quad(A,D,C,B,shade(col,.8),8);b.quad(A,B,C,D,col,8)}
 b.ol=.6;fb(b,f,c,u,y-.75,L-.04,w,.15,.06,c1,8);b.ol=1}
function house(x0,z0,x1,z1,fr,fl,r,kind){const cx=(x0+x1)/2,cz=(z0+z1)/2,w=x1-x0,d=z1-z0,H=fl*3.1+.7,b=chunk(cx,cz),wc=kind==='tales'?hx(0xe7cf9f):pick(r,WALL),rc=pick(r,ROOF),sc=pick(r,SHUT);
 rect(x0,z0,x1,z1,2);b.box([cx,Y0,cz],[w,H,d],wc,0,{bot:0});b.box([cx,Y0,cz],[w+.14,.55,d+.14],shade(wc,.72),0,{bot:0});b.box([cx,Y0+H-.28,cz],[w+.32,.28,d+.32],CREAM,0);
 const rt=r();if(rt<.55){b.roof([cx,Y0+H,cz],w,d,min(d*.42,3.2),rc,{ov:.45});b.box([x0+w*(.2+r()*.6),Y0+H+.2,cz-d*.18],[.7,min(d*.42,3.2)+.6,.7],shade(wc,.85),0,{bot:0})}
 else{for(const[a,c,s]of[[[cx,z0+.15],0,[w,.6,.3]],[[cx,z1-.15],0,[w,.6,.3]],[[x0+.15,cz],0,[.3,.6,d]],[[x1-.15,cz],0,[.3,.6,d]]])b.box([a[0],Y0+H,a[1]],s,CREAM,0,{bot:0});
  if(rt<.72)b.ell([cx,Y0+H,cz],[min(w,d)*.3,min(w,d)*.34,min(w,d)*.3],pick(r,[TEAL,hx(0xf2efe6),hx(0x4f74b8)]),0,7,{cut:.5});
  else{const y=Y0+H;b.cyl([x0+1,y,cz],[x0+1,y+1.8,cz],.05,.05,WOOD,0,5);b.cyl([x1-1,y,cz],[x1-1,y+1.8,cz],.05,.05,WOOD,0,5);b.ol=0;b.cyl([x0+1,y+1.75,cz],[x1-1,y+1.75,cz],.015,.015,WOOD,0,3,0);b.ol=1;
   for(let i=0;i<floor(w/1.4);i++)b.box([x0+1.6+i*1.3,y+1.05,cz],[.7,.68,.03],pick(r,[hx(0xffffff),hx(0xf2a6a0),hx(0x9ad0e8),hx(0xf7d774)]),8,{bot:0});
   for(let i=0;i<3;i++){const px=x0+1+r()*(w-2),pz=z0+.8+r()*(d-1.6);b.cyl([px,y,pz],[px,y+.5,pz],.3,.36,hx(0xc0704a),0,6);b.ell([px,y+.75,pz],[.45,.4,.45],hx(0x5f9a4a),7,4)}}}
 const faces=[[F([0,0,fr]),[cx,0,fr>0?z1:z0],w,1],[F([0,0,-fr]),[cx,0,fr>0?z0:z1],w,0]];
 for(const[f,c,W,front]of faces){const n=max(1,floor((W-1.4)/2.5)+1),sp=(W-1.4)/max(1,n-1)||0,door=front?floor(r()*n):-1;
  for(let fl_=0;fl_<fl;fl_++)for(let k=0;k<n;k++){const u=n>1?-W/2+.7+k*sp:0,y=Y0+1+fl_*3.1;
   if(kind==='tales'&&front&&fl_===0)continue;
   if(fl_===0&&front&&(kind==='shop'||kind==='bake'||kind==='map')){if(k===0){fq(b,f,c,0,Y0+.6,W-1.6,2,GLASS,1);fb(b,f,c,0,Y0+.45,0,W-1.4,.2,.25,WOOD);awning(b,f,c,0,Y0+3.15,W-.8,1.8,pick(r,SHUT),CREAM);
     fb(b,f,c,W/2-1.2,Y0,0,1.1,2.3,.1,WOOD)}continue}
   if(fl_===0&&k===door){fb(b,f,c,u,Y0,0,1.2,2.3,.12,WOOD);fb(b,f,c,u,Y0+2.3,0,1.5,.22,.16,CREAM);fb(b,f,c,u,Y0-.05,.05,1.5,.12,.5,STONE);continue}
   fq(b,f,c,u,y,.86,1.3,GLASS,1);if(!front)continue;fb(b,f,c,u,y-.12,0,1.06,.12,.18,CREAM);
   {if(r()<.55){fq(b,f,c,u-.66,y-.02,.42,1.34,sc,0,.05);fq(b,f,c,u+.66,y-.02,.42,1.34,sc,0,.05)}
    if(r()<.28){fb(b,f,c,u,y-.42,0,.95,.3,.3,WOOD);b.ell(fp(f,c,u,y-.1,.18),f.n[0]?[.12,.14,.42]:[.42,.14,.12],pick(r,[hx(0xe8507a),hx(0xf2c14e),hx(0xd23c3c),hx(0xf5f0f0)]),0,4)}
    if(fl_>0&&r()<.16){fb(b,f,c,u,y-.35,0,1.9,.15,.95,shade(wc,.8));fb(b,f,c,u,y-.2,.84,1.9,.8,.04,WOOD)}}}}
 if(kind==='bake'){fb(b,F([0,0,fr]),[cx,0,fr>0?z1:z0],-1,Y0+3.4,0,2.6,.7,.08,hx(0xf3d9a4),5)}
 if(kind==='map'){fb(b,F([0,0,fr]),[cx,0,fr>0?z1:z0],-1,Y0+3.4,0,2.4,.7,.08,hx(0x8fc9e8),5)}}
function row(x0,x1,z0,z1,fr,r,kinds={}){let x=x0;while(x<x1-3){let w=7+r()*4;if(x1-x-w<6)w=x1-x;const k=Object.keys(kinds).find(k=>abs(kinds[k]-x)<4);house(x,z0,x+w,z1,fr,2+floor(r()*2.6),r,k||(r()<.18?'shop':''));x+=w+(r()<.12?3:0)}}
function lamp(x,z,grp,on=1){const b=chunk(x,z),y=gy(x,z);b.cyl([x,y,z],[x,y+3.3,z],.08,.06,hx(0x2a2a36),0,6);b.box([x,y,z],[.32,.3,.32],hx(0x2a2a36),0);b.box([x,y+3.3,z],[.42,.55,.42],hx(0xfff1c8),0,{tp:.7});b.cyl([x,y+3.85,z],[x,y+4.15,z],.3,.02,hx(0x2a2a36),0,6);
 circ(x,z,.25,3);lamps.push({p:[x,y+3.55,z],grp,on:0})}
function stall(x,z,r,face=1){const b=chunk(x,z),c1=pick(r,SHUT),y=Y0;b.box([x,y,z],[2.4,.9,1.2],WOOD,0,{bot:0});for(const s of[-1,1])for(const t of[-1,1])b.cyl([x+s*1.15,y,z+t*.55],[x+s*1.15,y+2.4,z+t*.55],.04,.04,WOOD,0,4);
 for(let i=0;i<6;i++){const u0=x-1.4+i*.47,u1=u0+.47,col=i%2?c1:CREAM;const A=[u0,y+2.4,z-.9*face],B=[u1,y+2.4,z-.9*face],C=[u1,y+2.1,z+.95*face],D=[u0,y+2.1,z+.95*face];b.quad(A,B,C,D,col,8);b.quad(A,D,C,B,shade(col,.8),8)}
 const g=floor(r()*5);for(let i=0;i<10;i++){const p=[x-.95+(i%5)*.47,y+.98,z-.25+floor(i/5)*.42];if(g===0)b.ell(p,.15,pick(r,[hx(0xf28c28),hx(0xd8312c),hx(0x8cc43c),hx(0xf2d23c)]),0,3);
  if(g===1)b.ell(p,[.22,.07,.08],hx(0xb8c8d4),0,3);if(g===2)b.ell(p,[.2,.1,.12],hx(0xd9a45a),0,3);if(g===3)b.cyl(p,add(p,[0,.35,0]),.12,.08,pick(r,[hx(0xc0704a),hx(0x3f7f8c),hx(0xe8d2a8)]),0,5);if(g===4)b.cyl(add(p,[-.2,0,0]),add(p,[.2,0,0]),.09,.09,pick(r,SHUT.concat(WALL)),8,5)}
 rect(x-1.3,z-.7,x+1.3,z+.7,3)}
function tree(x,z,r,palm){const b=chunk(x,z),y=gy(x,z);circ(x,z,.5,3);if(palm){const t=[x+(r()-.5)*1.5,y+6,z+(r()-.5)*1.5];b.cyl([x,y,z],[(x+t[0])/2,y+3,(z+t[2])/2],.22,.17,hx(0x8a6a4a),0,6);b.cyl([(x+t[0])/2,y+3,(z+t[2])/2],t,.17,.13,hx(0x8a6a4a),0,6);
  for(let i=0;i<7;i++){const a=i/7*TAU,e=add(t,[cos(a)*2.6,-1,sin(a)*2.6]),m=add(t,[cos(a)*1.3,.4,sin(a)*1.3]),s=[-sin(a)*.45,0,cos(a)*.45];b.quad(t,add(m,s),e,add(m,s.map(v=>-v)),hx(0x3f9a4a),8)}return}
 b.cyl([x,y,z],[x,y+2.4,z],.25,.18,hx(0x7a5a3a),0,6);const g=pick(r,[hx(0x58a24a),hx(0x4a9a6a),hx(0x7ab24a)]);for(let i=0;i<4;i++)b.ell([x+(r()-.5)*1.8,y+3.2+r()*1.4,z+(r()-.5)*1.8],[1.5+r()*.5,1.2+r()*.4,1.5+r()*.5],shade(g,.9+r()*.2),0,8)}
function boat(x,z,yaw,r,big){const b=new TB,L=big?3:1,c=pick(r,[hx(0xc0563c),hx(0x2f6f9a),hx(0xf2efe6),hx(0x3f8f6a),hx(0xe8b04a)]);
 b.box([0,-.3*L,0],[1.4*L,.9*L,4*L],c,0,{tp:1.15});b.box([0,.55*L,0],[1.5*L,.12*L,4.2*L],WOOD,0);b.box([0,.25*L,0],[1.2*L,.1,3.6*L],shade(WOOD,1.4),0);
 b.ell([0,.1*L,2.1*L],[.7*L,.55*L,.45*L],c,0,6);if(!big){b.cyl([0,.3,0],[0,2.6+r()*1.5,0],.05,.04,WOOD,0,5)}return{m:b.buf(),x,z,yaw,ph:r()*9,s:1}}
/* ---------- بناء الميناء ---------- */
function world(){const r=rngOf(2027);G.fill(0);CH.clear();lamps=[];
 // الأرض والرصيف
 const slab=(x0,z0,x1,z1)=>{for(let x=x0;x<x1;x+=40)for(let z=z0;z<z1;z+=40){const a=min(x+40,x1),c=min(z+40,z1),b=chunk((x+a)/2,(z+c)/2);b.ol=0;b.box([(x+a)/2,-2,(z+c)/2],[a-x,Y0+2,c-z],STONE,0,{bot:0});b.quad([x,Y0+.01,c],[a,Y0+.01,c],[a,Y0+.01,z],[x,Y0+.01,z],PAVE,6);b.ol=1}};
 slab(-110,-100,-34,38);slab(-26,-100,110,38);
 rect(-106,-44,-34,38,1);rect(-26,-44,106,38,1);for(const[a,c]of BR){rect(-34,a,-26,c,1)}
 rect(8,38,13,72,1);rect(4,66,17,74,1);rect(60,38,66,92,1);circ(63,99,8,1);
 // حواف الرصيف وأعمدة الربط
 for(let x=-108;x<108;x+=8){if(x>-36&&x<-24)continue;const b=chunk(x,37);b.box([x+4,Y0,37.75],[8,.22,.5],hx(0xb8aea2),0,{bot:0});if((x/8)%2===0){b.cyl([x+2,Y0,36.9],[x+2,Y0+.55,36.9],.17,.2,hx(0x3a3a46),0,7);circ(x+2,36.9,.3,3)}}
 // القناة والجسور
 for(const[a,c]of BR){const b=chunk(-30,(a+c)/2);for(let i=0;i<14;i++){const x=-37+i,y=gy(x+.5,(a+c)/2);b.box([x+.5,y-1.2,(a+c)/2],[1.02,1.2,c-a+.4],hx(0xc8b89a),0,{bot:0});b.quad([x,y+.01,c],[x+1,y+.01,c],[x+1,y+.01,a],[x,y+.01,a],PAVE,6);
   for(const z of[a,c])b.box([x+.5,y,z],[1.02,.75,.35],hx(0xd8c8a8),0)}
  b.pose(-30,0,c+.25,0);b.ol=0;b.disc([0,0,0],3.6,1.45,hx(0x1a2030),5,16);b.pose(-30,0,a-.25,PI);b.disc([0,0,0],3.6,1.45,hx(0x1a2030),5,16);b.free();b.ol=1}
 // الصفوف
 row(-104,-38,-1,8,1,r);row(-22,8,-1,8,1,r,{bake:-14,map:-22});row(32,104,-1,8,1,r);
 row(-104,-38,-18,-9,1,r);row(-22,8,-18,-9,1,r);row(32,104,-18,-9,1,r);
 row(-104,-38,-36,-26,1,r);row(-22,8,-36,-26,1,r);row(32,104,-36,-26,1,r);
 for(const[a,c]of[[-104,-62],[-56,-38],[-22,-6],[30,56],[70,104]])row(a,c,21,28,-1,r);
 // جدار التل
 for(let x=-108;x<108;x+=12){const b=chunk(x,-45);b.box([x+6,Y0,-45],[12.1,1.4,1.2],hx(0xb8a88a),0,{bot:0})}
 // الساحة: نافورة وأشجار ومقاعد وعربة شاي
 {const b=chunk(20,-14);
  b.ol=0;for(let i=0;i<24;i++){const a=i/24*TAU,e=(i+1)/24*TAU;b.quad([20+cos(a)*9,Y0+.02,-14+sin(a)*9],[20+cos(a)*7,Y0+.02,-14+sin(a)*7],[20+cos(e)*7,Y0+.02,-14+sin(e)*7],[20+cos(e)*9,Y0+.02,-14+sin(e)*9],hx(0xc0a27a),6)}b.ol=1;
  b.cyl([20,Y0,-14],[20,Y0+.65,-14],3.1,3.1,hx(0xe8dcc4),0,24);b.ol=0;b.cyl([20,Y0+.5,-14],[20,Y0+.55,-14],2.75,2.75,hx(0x3a8fb0),2,24);b.ol=1;
  b.cyl([20,Y0,-14],[20,Y0+1.9,-14],.35,.3,hx(0xe8dcc4),0,10);b.cyl([20,Y0+1.9,-14],[20,Y0+2.2,-14],.4,1.3,hx(0xe8dcc4),0,14);b.ell([20,Y0+2.5,-14],.3,GOLD,0,7);circ(20,-14,3.4,3)}
 for(const[x,z]of[[11,-31],[29,-31],[11,4],[29,-2]])tree(x,z,r);for(const x of[-80,-50,42,84])tree(x,33,r,1);
 for(const[x,z]of[[14,-5],[26,-5],[14,-24],[26,-24]]){const b=chunk(x,z);b.box([x,Y0+.4,z],[2.2,.12,.6],WOOD,0);for(const s of[-1,1])b.box([x+s*.9,Y0,z],[.12,.4,.5],hx(0x2a2a36),0);rect(x-1.1,z-.3,x+1.1,z+.3,3)}
 {const b=chunk(25,1);b.box([25,Y0+.3,1],[1.8,.9,1],hx(0xa8443c),0);for(const s of[-1,1])b.cyl([25+s*.9,Y0+.35,1.55],[25+s*.9,Y0+.35,.45],.35,.35,hx(0x2a2a36),0,8);b.cyl([24.6,Y0+1.2,1],[24.6,Y0+1.7,1],.22,.18,GOLD,0,8);
  for(let i=0;i<3;i++)b.cyl([25.2+i*.25,Y0+1.2,1.2],[25.2+i*.25,Y0+1.32,1.2],.06,.07,CREAM,0,6);b.cyl([25,Y0+1.2,1],[25,Y0+3,1],.04,.04,WOOD,0,4);b.ell([25,Y0+3,1],[1.4,.35,1.4],hx(0xf2d27a),8,8,{cut:.5});rect(24,.4,26,1.6,3)}
 // سوق السمك
 for(let i=0;i<6;i++)stall(-1+i*4.6,24,r,1);for(let i=0;i<4;i++)stall(-12+i*5.2,9.3+(i%2?0:0)+.0,r,-1);
 // صناديق وبراميل ورافعة
 for(let i=0;i<26;i++){const x=-90+r()*170,z=29.5+r()*5.5;if(x>-38&&x<-22||abs(x-10.5)<4||abs(x-63)<5)continue;const b=chunk(x,z);if(r()<.5){const s=.6+r()*.5;b.box([x,Y0,z],[s,s,s],pick(r,[hx(0xb8854a),hx(0x9a6a3a),hx(0xc8a46a)]),0,{yaw:r()*.4});rect(x-.4,z-.4,x+.4,z+.4,3)}
  else{b.cyl([x,Y0,z],[x,Y0+.9,z],.32,.32,pick(r,[hx(0x7a4a2a),hx(0x3f6f8a)]),0,9);circ(x,z,.4,3)}}
 {const b=chunk(-12,35),x=-12,z=35;b.box([x,Y0,z],[1.2,.5,1.2],STONE,0);b.cyl([x,Y0+.5,z],[x,Y0+7,z],.2,.16,WOOD,0,6);b.cyl([x,Y0+6.6,z],[x+1,Y0+7.4,z+4],.14,.1,WOOD,0,5);b.cyl([x+1,Y0+7.4,z+4],[x+1,Y0+4,z+4],.02,.02,hx(0x2a2a36),0,3,0);b.box([x+1,Y0+3.4,z+4],[.8,.6,.8],hx(0xb8854a),0);circ(x,z,.8,3)}
 // الرصيف الخشبي والمرفأ الشرقي
 const deck=(x0,z0,x1,z1)=>{for(let z=z0;z<z1;z+=1.1){const b=chunk((x0+x1)/2,z);b.box([(x0+x1)/2,Y0-.22,z+.5],[x1-x0,.22,1],shade(hx(0x8a6446),.9+((z*7)%3)*.06),0,{bot:0})}
  for(let z=z0+1;z<z1;z+=4)for(const x of[x0+.2,x1-.2]){const b=chunk(x,z);b.cyl([x,-1,z],[x,Y0+.35,z],.18,.18,hx(0x6a4a2a),0,6)}};
 deck(8,38,13,66);deck(4,66,17,74);
 for(let z=38;z<92;z+=4){const b=chunk(63,z);b.box([63,-1,z+2],[6,Y0+1,4.02],hx(0xa49a8e),0,{bot:0});b.quad([60,Y0+.01,z+4],[66,Y0+.01,z+4],[66,Y0+.01,z],[60,Y0+.01,z],hx(0xc9bfae),6)}
 for(let z=44;z<=88;z+=8)lamp(60.8,z,'jetty');
 // المنارة
 {const b=chunk(63,99);for(let i=0;i<9;i++){const a=i/9*TAU;b.ell([63+cos(a)*7,-.2,99+sin(a)*7],[3.2+r()*1.5,2.4+r(),3.2+r()*1.5],hx(0x7c7a86),0,6)}b.cyl([63,-.5,99],[63,Y0,99],8.2,8,hx(0x8a8692),0,18);b.ol=0;b.cyl([63,Y0,99],[63,Y0+.02,99],8,8,hx(0xbab0a0),6,18);b.ol=1;
  for(let i=0;i<5;i++){const y0=Y0+i*4,ra=3.2-i*.18;b.cyl([63,y0,99],[63,y0+4,99],ra,ra-.18,i%2?hx(0xc0473a):hx(0xf4efe4),0,16,0)}
  b.cyl([63,Y0+20,99],[63,Y0+20.3,99],3.4,3.4,hx(0x2a2a36),0,18);for(let i=0;i<18;i++){const a=i/18*TAU;b.cyl([63+cos(a)*3.3,Y0+20.3,99+sin(a)*3.3],[63+cos(a)*3.3,Y0+21.3,99+sin(a)*3.3],.04,.04,hx(0x2a2a36),0,4,0)}
  b.cyl([63,Y0+21.25,99],[63,Y0+21.35,99],3.32,3.32,hx(0x2a2a36),0,18,0);b.cyl([63,Y0+23.2,99],[63,Y0+25.4,99],2.1,.15,hx(0xc0473a),0,14);b.ell([63,Y0+25.6,99],.3,GOLD,0,6);
  fb(b,F([0,0,-1]),[63,0,96.05],0,Y0,0,1.4,2.5,.2,WOOD);fb(b,F([0,0,-1]),[63,0,96.05],0,Y0+2.5,0,1.8,.3,.25,CREAM);circ(63,99,3.6,2)}
 {const b=new TB;b.cyl([63,Y0+20.3,99],[63,Y0+23.2,99],1.7,1.7,hx(0x5a7090),0,14);b.cyl([63,Y0+20.3,99],[63,Y0+23.2,99],.05,.05,hx(0x2a2a36),0,4);lhRoom=b.buf();
  const e=new TB;e.ol=0;for(const s of[1,-1])e.cyl([0,0,0],[s*90,0,0],.5,9,[.26,.21,.12],5,12,0);beam=e.buf()}
 // دار الحكايات
 {const r2=rngOf(7);house(13,-46,27,-34,1,2,r2,'tales');const b=chunk(20,-40),f=F([0,0,1]),c=[20,0,-34];  b.cyl([20,Y0+6.9,-40],[20,Y0+8,-40],4.1,4.1,hx(0xe7cf9f),0,20);b.ell([20,Y0+8,-40],[4.4,4,4.4],TEAL,0,12,{cut:.5});b.cyl([20,Y0+11.8,-40],[20,Y0+13.2,-40],.12,.02,GOLD,0,6);b.ell([20,Y0+12,-40],.32,GOLD,0,7);
  fb(b,f,c,0,Y0+5.4,0,14.2,.5,.12,TEAL);for(let i=0;i<14;i++)fb(b,f,c,-6.5+i,Y0+5.5,.1,.5,.3,.05,i%2?GOLD:CREAM);
  fb(b,f,c,0,Y0,0,2.4,3.4,.16,hx(0x4a2a24));b.pose(20,Y0+3.4,-33.84,0);b.ol=0;b.disc([0,0,0],1.5,1.25,TEAL,5,14);b.disc([0,0,.02],1.2,1,hx(0x4a2a24),5,14);b.free();b.ol=1;
  for(const s of[-1,1]){fb(b,f,c,s*2.2,Y0,0,.6,4.4,.6,CREAM);fb(b,f,c,s*4.6,Y0+3.6,0,1,2.2,.06,s>0?hx(0xa8443c):hx(0x3d5f9a),8)}
  lamp(17.4,-33,'house');lamp(22.6,-33,'house')}
 // الشوارع: مصابيح
 for(let x=-100;x<=100;x+=12){if(x>-38&&x<-22||x>6&&x<34)continue;lamp(x,9.3,'street')}for(let x=-96;x<=96;x+=14){if(x>-40&&x<-20||abs(x-10.5)<5||abs(x-63)<5)continue;lamp(x,36.6,'quay')}
 for(const[x,z]of[[12,-9],[28,-9],[12,-21],[28,-21]])lamp(x,z,'plaza');
 // البحر والبعيد
 {const b=new TB;b.ol=0;b.quad([-700,0,700],[700,0,700],[700,0,-300],[-700,0,-300],hx(0x2c8fb0),2);sea=b.buf()}
 {const b=new TB;b.ol=0;const h=(x,z,R,H,col)=>b.ell([x,-2,z],[R,H,R*.8],col,7,10,{cut:.5});
  for(let i=0;i<16;i++){const x=-300+i*40+r()*20;h(x,-190-r()*70,36+r()*30,16+r()*26,mixc(hx(0x6f8fb8),hx(0x8aa6c8),r()))}for(let i=0;i<10;i++)h(-120+i*26,-70-r()*12,16+r()*8,9+r()*7,hx(0x6aa45a));
  b.ell([-240,-6,330],[55,40,40],hx(0x6a3a3a),0,10,{cut:.5});b.cyl([-240,20,330],[-240,46,330],22,8,hx(0x5a2e2e),0,12);b.ell([-240,47,330],[8,3,8],hx(0xff7a3a),3,8);
  b.ell([150,55,380],[34,12,26],hx(0x6aa86a),7,10);b.cyl([150,50,380],[150,10,380],28,2,hx(0x9a8a7a),0,12);for(let i=0;i<4;i++)b.cyl([140+i*8,55,375],[140+i*8,75,375],1.5,4,hx(0x4a8a4a),0,6);
  for(let i=0;i<7;i++){const a=i*.9;b.cyl([300+cos(a)*15,-2,250+sin(a)*15],[300+cos(a)*20,40+r()*40,250+sin(a)*20],7,0,hx(0xb08ad8),5,6)}
  for(let i=0;i<3;i++){const x=40+i*70;b.box([x,-2,520],[30,6,20],hx(0x4a5a7a),0)}far=b.buf()}
 {const b=new TB;b.ol=0;const g=hx(0x55607a),X=-140,Z=430;b.ell([X,0,Z],[90,30,34],g,0,10);b.ell([X-100,8,Z],[34,30,30],g,0,10);b.ell([X+60,4,Z+30],[40,14,16],g,0,8);
  for(let i=0;i<40;i++){const x=X-70+r()*140,z=Z-20+r()*40;b.box([x,22+r()*6,z],[4+r()*5,5+r()*7,4+r()*5],mixc(hx(0x8a96b0),hx(0xe0c8a0),r()),1)}
  b.ell([X-108,18,Z-24],[9,6,3],hx(0xffe08a),3,8);giants=b.buf()}
 // قوارب وسفينة
 for(let i=0;i<9;i++){const x=i<5?-80+i*30+r()*8:i<7?15.5+r()*.5:5.5,z=i<5?42:i<7?44+(i-5)*9:48+r()*5;if(abs(x+30)<6||i<5&&abs(x-10.5)<7)continue;boats.push(boat(x,z,r()*.3-.15+(i<5?PI/2:0),r))}
 {const b=new TB,hull=hx(0x2b3a6a);b.box([0,-1.4,0],[4.2,2.6,15],hull,0,{tp:1.15});b.box([0,1.2,-.5],[4.6,.25,15.8],WOOD,0);b.ell([0,-.2,7.6],[2.2,1.4,2.2],hull,0,8);b.box([0,1.4,-5.5],[4,1.6,3.6],hx(0x8a5a3a),0);
  for(const[z,h]of[[2.5,12],[-2.5,10]]){b.cyl([0,1.2,z],[0,1.2+h,z],.18,.12,WOOD,0,6);b.cyl([-3,1.2+h*.8,z],[3,1.2+h*.8,z],.08,.08,WOOD,0,4);
   b.box([0,2.9,z+.35],[5.4,h*.8-1.8,.14],hx(0xfbf2de),8,{tp:.85})}
  b.box([0,13.2,2.5],[.05,.8,1.4],hx(0xf2c14e),8);b.ell([0,2.6,-5.5],.25,hx(0xffd27a),3,5);ship={m:b.buf(),x:1.3,z:60,yaw:0,ph:0,s:1}}
 // إنهاء القطع
 chunks=[];for(const b of CH.values()){let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9,y1=0;for(let i=0;i<b.v.length;i+=14){const x=b.v[i],y=b.v[i+1],z=b.v[i+2];x0=min(x0,x);x1=max(x1,x);z0=min(z0,z);z1=max(z1,z);y1=max(y1,y)}
  chunks.push({m:b.buf(),c:[(x0+x1)/2,y1/2,(z0+z1)/2],r:Math.hypot(x1-x0,y1,z1-z0)/2})}CH.clear();
 // صورة الخريطة الصغيرة
 const cv=document.createElement('canvas');cv.width=110;cv.height=110;const g=cv.getContext('2d'),im=g.createImageData(110,110),col=[[42,111,143],[233,215,176],[160,104,78],[201,176,138]];
 for(let j=0;j<110;j++)for(let i=0;i<110;i++){const v=G[(j*4)*GW+i*4],c=col[v],k=(j*110+i)*4;im.data.set([c[0],c[1],c[2],255],k)}g.putImageData(im,0,0);mapImg=cv}
/* ---------- الداخل: دار الحكايات ---------- */
const IN={x0:-6.4,x1:6.4,z0:-5.4,z1:5.4,obs:[]};
function interior(){const b=new TB,W=hx(0xe9c99a),r=rngOf(9);b.box([0,-.4,0],[14.4,.4,12.4],hx(0x8a5a3a),0);
 for(let i=0;i<7;i++)b.quad([-7,.005,-6+i*2],[7,.005,-6+i*2],[7,.005,-6+i*2-.06],[-7,.005,-6+i*2-.06],hx(0x6a4228),5);
 b.box([0,0,-6.2],[14.4,6.4,.4],W,0);b.box([0,0,6.2],[14.4,6.4,.4],W,0);b.box([-7.2,0,0],[.4,6.4,12.4],W,0);b.box([7.2,0,0],[.4,6.4,12.4],W,0);b.box([0,6.2,0],[14.4,.3,12.4],hx(0x7a4a30),0);
 for(let i=0;i<8;i++)b.box([-7+i*2,5.6,0],[.3,.3,12.2],WOOD,0);
 b.pose(0,3.2,-5.98,0);b.ol=0;b.disc([0,0,0],2.6,2.6,hx(0x141836),5,28);b.disc([0,0,.01],.16,.16,hx(0xfffbe8),5,12);
 for(let i=0;i<12;i++){const a=i/12*TAU;for(let k=1;k<5;k++)b.disc([cos(a)*(.5+k*.45),sin(a)*(.5+k*.45),.012],.05,.05,mixc(hx(0x8fc9e8),hx(0xf2c14e),k/5),5,6)}
 b.disc([0,0,-.005],2.85,2.85,GOLD,5,28);b.free();b.ol=1;
b.pose(0,3,5.98,PI);b.ol=0;b.disc([0,0,0],1.3,1.3,hx(0x9ad0e8),5,20);b.disc([0,0,-.005],1.5,1.5,WOOD,5,20);b.free();b.ol=1;
 for(const s of[-1,1]){const x=s*6.65;b.box([x,0,0],[.7,4.6,7],WOOD,0);for(let k=0;k<4;k++){b.box([x-s*.02,.95+k*1.05,0],[.75,.08,7],shade(WOOD,.8),0);for(let i=0;i<22;i++)b.box([x-s*.3,1.03+k*1.05,-3.3+i*.3],[.55,.55+r()*.3,.22],pick(r,[hx(0xa8443c),hx(0x3d5f9a),hx(0x2f7f7a),hx(0xd08a3a),hx(0x6a5a9a),CREAM]),0)}
  IN.obs.push([x,0,1.2,7.2])}
 b.box([0,0,-4.2],[6,.35,2.6],hx(0x7a4a30),0);b.box([0,.35,-4.2],[5.6,.04,2.2],hx(0xa8443c),0);for(let i=0;i<6;i++)b.ell([-2.4+i*.95,.6,-3.7],[.4,.22,.4],pick(r,[hx(0x2f7f7a),hx(0xd08a3a),hx(0x6a5a9a)]),8,6);IN.obs.push([0,-4.2,6.2,2.8]);
 b.box([0,.005,1],[6,.02,5],hx(0xa8443c),5);b.box([0,.01,1],[5,.02,4],hx(0x2f7f7a),5);for(let i=0;i<8;i++){const a=i/8*TAU;b.ell([cos(a)*2.4,.25,1+sin(a)*1.6],[.45,.25,.45],pick(r,[hx(0xf2c14e),hx(0xe8507a),CREAM]),8,6)}
 b.cyl([0,0,1],[0,.45,1],.7,.7,WOOD,0,12);b.cyl([0,.45,1.1],[0,.62,1.1],.12,.1,GOLD,0,8);IN.obs.push([0,1,1.5,1.5]);
 for(const[x,z]of[[-3.5,-1.5],[3.5,-1.5],[-3.5,3.5],[3.5,3.5]]){b.cyl([x,5.6,z],[x,4.6,z],.01,.01,hx(0x2a2a36),0,3,0);b.cyl([x,4.6,z],[x,4,z],.22,.28,hx(0xffc870),3,8);b.cyl([x,4.62,z],[x,4.8,z],.25,.05,hx(0x2a2a36),0,8)}
 inside=b.buf()}
/* ---------- السكان ---------- */
const sk=[[.96,.8,.66],[.85,.64,.48],[.66,.46,.34],[.98,.86,.74],[.5,.34,.24]];
const LOOK={
 m:{skin:sk[0],hair:[.16,.18,.32],coat:[.18,.5,.55],tunic:[.16,.44,.5],scarf:[.92,.36,.24],pants:[.25,.22,.3],eye:[.85,.55,.2],lantern:1,belt:[.5,.32,.2],bag:[.55,.38,.24],hs:0},
 f:{skin:sk[0],hair:[.2,.14,.3],coat:[.18,.5,.55],skirt:[.16,.44,.5],scarfHead:[.92,.4,.28],pants:[.25,.22,.3],eye:[.85,.55,.2],lantern:1,belt:[.5,.32,.2],bag:[.55,.38,.24]},
 nawwar:{h:.82,skin:sk[1],hair:[.6,.32,.14],hs:3,coat:[.95,.7,.24],pants:[.3,.36,.5],goggles:1,eye:[.3,.65,.35],scarf:[.25,.55,.85]},
 samar:{skin:sk[3],scarfHead:[.42,.25,.5],coat:[.62,.3,.36],skirt:[.5,.22,.32],eye:[.45,.3,.2],belt:[.95,.75,.3],smile:1},
 nada:{skin:sk[1],scarfHead:[.98,.92,.82],coat:[.92,.56,.6],skirt:[.7,.4,.45],apron:[.98,.97,.95],eye:[.4,.25,.15],smile:1},
 sakhr:{skin:sk[2],hair:[.4,.4,.42],beard:[.6,.6,.62],hat:'wrap',hatC:[.2,.36,.6],coat:[.18,.24,.4],pants:[.3,.3,.32],w:1.15,eye:[.25,.4,.55]},
 layan:{h:.9,skin:sk[3],hair:[.12,.1,.14],hs:2,coat:[.5,.74,.9],skirt:[.3,.42,.7],bag:[.75,.55,.3],eye:[.35,.5,.3],smile:1},
 ghaida:{skin:sk[1],scarfHead:[.55,.15,.2],coat:[.16,.2,.4],tunic:[.16,.2,.4],belt:[.95,.75,.3],pants:[.2,.2,.24],eye:[.25,.2,.15]},
 badr:{skin:sk[4],beard:[.92,.92,.9],hair:[.9,.9,.9],hat:'wide',hatC:[.9,.78,.5],coat:[.55,.62,.42],pants:[.4,.36,.3],eye:[.3,.22,.15]},
 waddah:{skin:sk[0],beard:[.85,.85,.82],hair:[.8,.8,.8],hat:'cap',hatC:[.25,.3,.24],coat:[.3,.5,.36],pants:[.25,.25,.3],lantern:1,eye:[.3,.4,.5]},
 munir:{skin:sk[2],beard:[.12,.1,.1],hair:[.1,.08,.08],hat:'wrap',hatC:[.7,.2,.22],coat:[.95,.92,.85],apron:[.7,.2,.22],pants:[.35,.3,.28],eye:[.25,.18,.12],smile:1},
 jaber:{skin:sk[1],hair:[.15,.12,.1],hs:3,coat:[.6,.42,.28],pants:[.35,.3,.26],w:1.28,eye:[.3,.22,.15]},
 taym:{h:.68,skin:sk[0],hair:[.3,.2,.12],hs:0,coat:[.85,.3,.3],pants:[.3,.3,.5],eye:[.3,.5,.7],smile:1},
 jood:{h:.66,skin:sk[1],hair:[.1,.08,.1],hs:1,coat:[.98,.8,.3],skirt:[.3,.6,.5],eye:[.35,.25,.15],smile:1}};
const QUEST=['nada','sakhr','layan','ghaida','badr','waddah','munir'];
// جداول اليوم: [من، إلى، x، z، اتجاه، عمل]. Day schedules: [from,to,x,z,facing,act]
const DAY={
 nawwar:[[0,1,10.5,47,0,'idle']],
 nada:[[.2,.45,-9,9.6,0,'work'],[.45,.78,-8.8,11.2,0,'idle'],[.78,.2,-70,-.4,0,'home']],
 sakhr:[[.2,.3,-20,36.4,0,'idle'],[.3,.7,8.2,22.2,0,'work'],[.7,.86,-16,33.5,PI,'sit'],[.86,.2,61.5,70,-PI/2,'fish']],
 layan:[[.25,.6,-19.5,9.6,0,'idle'],[.6,.84,22,36,0,'idle'],[.84,.25,-50,-17.6,0,'home']],
 ghaida:[[0,1,11.8,63,-PI/2,'idle']],
 badr:[[.2,.9,-29,15,PI/2,'sit'],[.9,.2,-44,-.4,0,'home']],
 waddah:[[.2,.73,14,-4.4,0,'sit'],[.73,.86,0,0,0,'lamps'],[.86,.2,60,-.4,0,'home']],
 munir:[[.25,.95,25,2.2,0,'work'],[.95,.25,70,-17.6,0,'home']],
 jaber:[[.25,.8,0,0,0,'porter'],[.8,.25,-80,-.4,0,'home']],
 taym:[[.3,.8,20,-14,0,'play'],[.8,.3,40,-.4,0,'home']],jood:[[.3,.8,20,-14,0,'play'],[.8,.3,40,-.4,0,'home']]};
let npcs=[],hero,S,tday=.7,clock=0,wet=0,wetT=0,litT=0,lit=0,giant=0,scn='out';
function mkNpc(id){const c=CHAR.make(LOOK[id]);return{id,c,x:0,z:0,y:Y0,h:0,ph:0,mv:0,run:0,path:null,pi:0,spot:-1,act:'idle',hid:0,blink:0,bt:2+Math.random()*3,talk:0,wait:0}}
/* ---------- البحث عن طريق ---------- */
function astar(sx,sz,tx_,tz){const S2=2,W2=GW/S2,H2=GH/S2,ok=(i,j)=>i>=0&&j>=0&&i<W2&&j<H2&&G[(j*S2)*GW+i*S2]===1&&G[(j*S2+1)*GW+i*S2+1]===1;
 const a=floor(ix(sx)/S2),b=floor(iz(sz)/S2),c=floor(ix(tx_)/S2),d=floor(iz(tz)/S2);if(!ok(c,d))return null;const N=W2*H2,gs=new Float32Array(N).fill(1e9),from=new Int32Array(N).fill(-1),hp=[],hv=[];
 const push=(k,f)=>{hp.push(k);hv.push(f);let i=hp.length-1;while(i){const p=(i-1)>>1;if(hv[p]<=hv[i])break;[hp[p],hp[i]]=[hp[i],hp[p]];[hv[p],hv[i]]=[hv[i],hv[p]];i=p}};
 const pop=()=>{const k=hp[0],lk=hp.pop(),lv=hv.pop();if(hp.length){hp[0]=lk;hv[0]=lv;let i=0;for(;;){let l=2*i+1,r=l+1,m=i;if(l<hp.length&&hv[l]<hv[m])m=l;if(r<hp.length&&hv[r]<hv[m])m=r;if(m===i)break;[hp[m],hp[i]]=[hp[i],hp[m]];[hv[m],hv[i]]=[hv[i],hv[m]];i=m}}return k};
 const st=b*W2+a,en_=d*W2+c;gs[st]=0;push(st,0);let n=0;while(hp.length&&n++<40000){const k=pop();if(k===en_)break;const i=k%W2,j=(k-i)/W2;
  for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){if(!di&&!dj)continue;const I=i+di,J=j+dj;if(!ok(I,J)||(di&&dj&&(!ok(i+di,j)||!ok(i,j+dj))))continue;const q=J*W2+I,g=gs[k]+(di&&dj?1.414:1);if(g<gs[q]){gs[q]=g;from[q]=k;push(q,g+Math.hypot(I-c,J-d))}}}
 if(from[en_]<0&&st!==en_)return null;const p=[];for(let k=en_;k!==st&&k>=0;k=from[k]){const i=k%W2;p.push([GX0+(i*S2+1)*CS,GZ0+((k-i)/W2*S2+1)*CS])}p.reverse();p.push([tx_,tz]);
 const los=(A,B)=>{const L=Math.hypot(B[0]-A[0],B[1]-A[1]);for(let t=0;t<L;t+=.4){const x=lerp(A[0],B[0],t/L),z=lerp(A[1],B[1],t/L);if(!free(x,z,.25))return false}return true};
 const o=[[sx,sz]];for(let i=0;i<p.length;){let j=p.length-1;while(j>i&&!los(o[o.length-1],p[j]))j--;o.push(p[j]);i=j+1}o.shift();return o}
/* ---------- القصة ---------- */
const QTEXT={sakhrNight:['كيف أعرف يقينًا شيئًا لا أراه؟','How can I be sure of something I can’t see?'],nawwar:['لماذا نحب النور قبل أن يعلّمنا أحد أن نحبه؟','Why do we love light before anyone teaches us to?']};
for(const k of QUEST)QTEXT[k]=C1.q[k][2];
function fresh(){return{st:'intro',g:'m',q:[],f:{},t:.7,pos:[10.5,56,PI],lantern:0}}
function keep(){if(!S)return;S.t=tday;S.pos=scn==='out'?[hero.x,hero.z,hero.h]:S.pos;TALE.save(S)}
function setSt(s){S.st=s;keep();hud()}
const npc=id=>npcs.find(n=>n.id===id);
function place(n,x,z,h){n.x=x;n.z=z;n.h=h??n.h;n.path=null;n.hid=0;n.y=gy(x,z)}
/* ---------- الواجهة ---------- */
let el={},stick=null,drag=new Map,act=null,manual=0,camT=null,keys={},pinch=0;
const cam={yaw:PI,pitch:.36,dist:8,td:8,base:8,x:0,y:0,z:0};
const css=`#hb{position:fixed;inset:0;z-index:2}#hb[hidden]{display:none}
#hbIn{position:fixed;inset:0;touch-action:none;z-index:2}
#hbHud{position:fixed;z-index:4;top:64px;inset-inline:12px;display:flex;gap:10px;align-items:flex-start;pointer-events:none}
#hbObj{background:#fffdf6;color:#1a1630;border:3px solid #1a1630;border-radius:14px;padding:4px 12px;font:500 16px/1.45 var(--k);box-shadow:4px 4px 0 #1a163055;max-width:min(52vw,420px)}
#hbLan{pointer-events:auto;background:#1a1630;color:#ffd27a;border:2px solid #ffd27a;border-radius:14px;min-height:40px;padding:2px 12px;font:600 15px var(--k)}
#hbMap{margin-inline-start:auto;width:118px;height:118px;border:3px solid #1a1630;border-radius:50%;background:#2a6f8f;box-shadow:4px 4px 0 #1a163055}
#hbAct{position:fixed;z-index:4;inset-inline-end:18px;bottom:max(26px,env(safe-area-inset-bottom));min-height:64px;min-width:64px;padding:6px 22px;border-radius:32px;background:#ffb347;color:#1a1630;border:3px solid #1a1630;font:600 19px var(--k);box-shadow:4px 5px 0 #1a163066}
#hbStick{position:fixed;z-index:3;width:120px;height:120px;margin:-60px 0 0 -60px;border-radius:50%;border:3px solid #fffdf6aa;background:#1a163033;pointer-events:none}
#hbStick i{position:absolute;left:35px;top:35px;width:50px;height:50px;border-radius:50%;background:#fffdf6;border:3px solid #1a1630}
#hbStick.run{border-color:#ffb347}#hbStick.run i{background:#ffb347}
#hbNames span{position:fixed;left:0;top:0;z-index:3;font:600 14px var(--k);color:#fffdf6;text-shadow:0 1px 0 #1a1630,0 0 6px #1a1630;white-space:nowrap;pointer-events:none}
#hbNames b{display:block;margin:0 auto 2px;width:30px;height:30px;line-height:28px;text-align:center;border-radius:50%;background:#ffd23f;color:#1a1630;border:3px solid #1a1630;font:700 18px var(--k);animation:hop 1.2s ease-in-out infinite}
@keyframes hop{50%{transform:translateY(-5px)}}
#hbStart{position:fixed;z-index:5;inset:0;display:flex;align-items:center;justify-content:center;padding:20px;background:radial-gradient(circle at 50% 40%,#2a3f7acc,#0a0c1ccc)}
#hbStart>div{background:#fffdf6;color:#1a1630;border:3px solid #1a1630;border-radius:24px;padding:24px;max-width:440px;text-align:center;box-shadow:6px 7px 0 #1a163066}
#hbStart h2{font:600 30px/1.2 var(--k);margin:0 0 6px}#hbStart p{margin:0 0 16px}
#hbStart .row{justify-content:center}#hbStart button{background:#1a1630;color:#fffdf6;border:0;min-height:50px}#hbStart button.alt{background:#ffb347;color:#1a1630}
#hbFade{position:fixed;inset:0;z-index:6;background:#000;opacity:0;pointer-events:none;transition:opacity .35s}
#hbList{position:fixed;z-index:6;top:112px;inset-inline-start:12px;max-width:min(420px,86vw);background:#1a1630f0;color:#fffdf6;border:2px solid #ffd27a;border-radius:16px;padding:10px 16px;font-size:18px}
#hbList ol{margin:4px 0;padding-inline-start:22px}
body[data-m=harbor] #hud,body[data-m=harbor] #say{display:none}body[data-m=harbor] header{background:linear-gradient(#0b0f24d0,#0b0f2400)}`;
function buildUI(){const E=TALE.el;document.head.append(E('style',{},css));
 el.obj=E('div',{id:'hbObj',role:'status'});el.lan=E('button',{id:'hbLan',onclick:()=>{el.list.hidden=!el.list.hidden;listQ()}});el.map=E('canvas',{id:'hbMap',width:236,height:236,'aria-hidden':'true'});
 el.hud=E('div',{id:'hbHud'},el.obj,el.lan,el.map);el.act=E('button',{id:'hbAct',hidden:'',onclick:()=>act&&act.go()});el.stick=E('div',{id:'hbStick',hidden:''},E('i'));el.names=E('div',{id:'hbNames'});
 el.inp=E('div',{id:'hbIn'});el.fade=E('div',{id:'hbFade'});el.list=E('div',{id:'hbList',hidden:'',onclick:()=>el.list.hidden=true});el.start=E('div',{id:'hbStart',hidden:''});
 el.root=E('div',{id:'hb',hidden:''},el.inp,el.hud,el.act,el.stick,el.names,el.list,el.start,el.fade);document.body.append(el.root);inputs()}
function listQ(){const E=TALE.el;el.list.replaceChildren(E('b',{},tx(UI.qs(S.q.length))),E('ol',{},...S.q.map(k=>E('li',{},tx(QTEXT[k])))))}
function hud(){if(!el.obj||!S)return;const st=S.st,ob=C1.obj[st==='intro'?'meet':st==='top'?'light':st];el.obj.textContent=(ob?tx(ob):'')+(st==='ask'?` (${min(3,S.q.length)}/3)`:'');el.lan.hidden=!S.lantern;el.lan.textContent='🏮 '+S.q.length;el.lan.setAttribute('aria-label',tx(UI.qs(S.q.length)));if(!el.list.hidden)listQ()}
function fade(f){el.fade.style.opacity=1;setTimeout(()=>{f();setTimeout(()=>el.fade.style.opacity=0,60)},env.calm?0:380)}
/* ---------- الإدخال ---------- */
function inputs(){const I=el.inp;
 I.onpointerdown=e=>{I.setPointerCapture(e.pointerId);if(TALE.busy()){TALE.ui();document.getElementById('dlg').click();return}const W=innerWidth,H=innerHeight;
  if(!stick&&e.clientX<W*.46&&e.clientY>H*.3&&scn!=='cine'){stick={id:e.pointerId,x:e.clientX,y:e.clientY,jx:0,jy:0,run:0};el.stick.hidden=false;el.stick.style.left=e.clientX+'px';el.stick.style.top=e.clientY+'px';return}
  drag.set(e.pointerId,{x:e.clientX,y:e.clientY,t:performance.now(),m:0});pinch=0};
 I.onpointermove=e=>{if(stick&&e.pointerId===stick.id){let dx=e.clientX-stick.x,dy=e.clientY-stick.y;const d=Math.hypot(dx,dy),R=55;if(d>R){dx*=R/d;dy*=R/d}stick.jx=dx/R;stick.jy=dy/R;stick.run=d>R*1.25?1:0;el.stick.firstChild.style.transform=`translate(${dx}px,${dy}px)`;el.stick.classList.toggle('run',!!stick.run);return}
  const p=drag.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;p.m+=abs(dx)+abs(dy);
  if(drag.size===2){const[a,b]=[...drag.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch)cam.base=cl(cam.base*pinch/d,3,16);pinch=d;return}
  cam.yaw-=dx*.0065;cam.pitch=cl(cam.pitch+dy*.0045,.04,1.1);manual=performance.now()};
 I.onpointerup=I.onpointercancel=e=>{if(stick&&e.pointerId===stick.id){stick=null;el.stick.hidden=true;el.stick.firstChild.style.transform='';return}const p=drag.get(e.pointerId);drag.delete(e.pointerId);pinch=0;if(e.type==='pointerup'&&p&&p.m<10&&performance.now()-p.t<400)tap(e.clientX,e.clientY)};
 I.addEventListener('wheel',e=>{e.preventDefault();cam.base=cl(cam.base*Math.exp(cl(e.deltaY,-120,120)*.002),3,16)},{passive:false});
 addEventListener('keydown',e=>{if(!on||e.target.matches('input'))return;keys[e.code]=1;if((e.code==='KeyE'||e.key==='Enter')&&!TALE.busy()&&act){e.preventDefault();act.go()}});addEventListener('keyup',e=>delete keys[e.code]);addEventListener('blur',()=>{keys={}})}
let VP,V3;
function proj(p){const m=VP,w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];if(w<=.05)return null;return[((m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12])/w*.5+.5)*innerWidth,(.5-(m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13])/w*.5)*innerHeight,w]}
function tap(x,y){if(TALE.busy()||scn==='cine')return;let best=null,bd=60;for(const n of vis()){const q=proj([n.x,n.y+1.3*n.c.h,n.z]);if(!q)continue;const d=Math.hypot(q[0]-x,q[1]-y);if(d<bd){bd=d;best=n}}
 if(best){if(Math.hypot(best.x-hero.x,best.z-hero.z)<3.2)talk(best.id);else{hero.goal=[best.x,best.z,best]}}}
/* ---------- التفاعل ---------- */
function vis(){return scn==='in'?[samar]:npcs.filter(n=>!n.hid)}
let samar=null;
function talk(id){if(id==='sakhr_n')return runD('sakhrNight','sakhr');const n=id==='samar'?samar:npc(id);if(!n||TALE.busy())return;n.talk=1;hero.talkTo=n;
 const done=()=>{n.talk=0;hero.talkTo=null;keep();hud()},o={dict:C1.d,flags:S.f,color:s=>({nawwar:'#ffcf5a',samar:'#c9a2e8',you:'#8fd4e8',sys:'#d6f0e6'})[s]||'#ffb347',fx,q:addQ,done};
 if(id==='nawwar'&&S.st==='meet'){o.done=()=>{done();setSt('ask')};return TALE.talk(C1.d.nawwar1,o)}
 if(id==='nawwar'&&S.st==='ask')return TALE.talk(C1.d.nawwarHint,o);
 if(id==='samar'&&S.st==='house'){o.done=()=>{done();toNight()};return TALE.talk(C1.d.samar,o)}
 if(S.st==='ask'&&QUEST.includes(id)&&!S.q.includes(id)){const L=C1.q[id];const nodes=[[id,...L[0]],[id,...L[1]],[id,...L[2],{q:id}]];
  o.done=()=>{done();if(S.q.length>=3&&S.st==='ask'){setSt('house');TALE.talk(C1.d.three,{...o,done:()=>{}})}};return TALE.talk(nodes,o)}
 const ch=C1.chat[id];if(ch)TALE.talk(ch.map(l=>[id,...l]),o)}
function addQ(id){if(!S.q.includes(id)){S.q.push(id);TALE.say1([`${C1.got[0]} (${S.q.length})`,`${C1.got[1]} (${S.q.length})`]);keep();hud()}}
function fx(k){if(k==='lantern'){S.lantern=1;hud()}if(k==='light'){S.f.lit=1;litT=clock}if(k==='giants'){S.f.giants=1;cam.look=[-140,30,430]}if(k==='done'){S.st='done';keep();hud()}}
function toNight(){S.st='light';S.t=tday=.9;keep();hud();fade(()=>{scn='out';place(hero,20,-32.5,0);cam.snap=1;if(!S.f.companion)place(npc('sakhr'),61.4,68,-PI/2);if(S.f.companion){const n=npc('nawwar');place(n,21.5,-32.4,0)}cam.yaw=PI;cam.pitch=.3})}
function enterHouse(){fade(()=>{scn='in';hero.x=0;hero.z=3.4;cam.snap=1;hero.h=PI;cam.yaw=0;cam.pitch=.3;hud()})}
function leaveHouse(){fade(()=>{scn='out';cam.snap=1;place(hero,20,-32.6,0);cam.yaw=PI})}
function climb(){fade(()=>{scn='top';cam.snap=1;hero.x=63;hero.z=99+2.75;hero.h=0;cam.pitch=.12;cam.yaw=0;
 if(S.st==='light')setTimeout(()=>TALE.talk(C1.d.top,{dict:C1.d,flags:S.f,fx,q:addQ,color:s=>s==='nawwar'?'#ffcf5a':'#ffb347',done:()=>{keep();hud()}}),env.calm?50:700)})}
function descend(){fade(()=>{scn='out';cam.snap=1;place(hero,63,94.6,PI);cam.yaw=0;cam.look=null})}
function nearest(){if(TALE.busy()||scn==='cine')return null;const d=(x,z)=>Math.hypot(x-hero.x,z-hero.z);
 if(scn==='in'){if(d(samar.x,samar.z)<2.6)return{t:UI.talk,go:()=>talk('samar')};if(hero.z>4.4)return{t:UI.leave,go:leaveHouse};return null}
 if(scn==='top')return S.st==='done'||!S.f.lit?{t:[`انزل`,`Go down`].map((v,i)=>i?v:TALE.g('[[انزل|انزلي]]')),go:descend}:null;
 let b=null,bd=2.6;for(const n of vis()){const q=d(n.x,n.z);if(q<bd){bd=q;b=n}}
 const dh=d(20,-33.6),dl=d(63,95.4);if(dh<2.6&&dh<bd)return{t:UI.enter,go:enterHouse};if(dl<2.6&&dl<bd+.8&&(S.st==='light'||S.st==='done'))return{t:UI.climb,go:climb};
 if(b){const id=b.id;return{t:UI.talk,go:()=>talk(id),n:b}}return null}
/* ---------- الحركة ---------- */
function moveHero(dt){let mx=0,mz=0,run=0;if(stick){mx=stick.jx;mz=stick.jy;run=stick.run}
 const kx=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0),kz=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0);if(kx||kz){mx=kx;mz=kz;run=keys.ShiftLeft||keys.ShiftRight?1:0;const l=Math.hypot(mx,mz);mx/=l;mz/=l}
 if(TALE.busy()||scn==='cine'){mx=mz=0}
 const c=cos(cam.yaw),s=sin(cam.yaw);let vx=c*mx+s*mz,vz=-s*mx+c*mz;const m=Math.hypot(vx,vz);
 if(hero.goal&&!m&&!TALE.busy()){const g=hero.goal,dx=g[0]-hero.x,dz=g[1]-hero.z,d=Math.hypot(dx,dz);if(d<2.2){hero.goal=null;if(g[2])talk(g[2].id)}else{vx=dx/d;vz=dz/d}}else if(m)hero.goal=null;
 const mm=Math.hypot(vx,vz);hero.mv=lerp(hero.mv,mm?1:0,min(1,dt*8));hero.run=lerp(hero.run,run&&mm?1:0,min(1,dt*5));
 if(mm){const sp=(2.4+hero.run*3.4)*min(1,mm),nx=hero.x+vx/mm*sp*dt,nz=hero.z+vz/mm*sp*dt,ok=(x,z)=>scn==='in'?inRoom(x,z):scn==='top'?true:free(x,z);
  if(ok(nx,hero.z))hero.x=nx;if(ok(hero.x,nz))hero.z=nz;const th=Math.atan2(vx,vz);hero.h+=Math.atan2(sin(th-hero.h),cos(th-hero.h))*min(1,dt*10);hero.ph+=dt*sp*2.6}
 if(scn==='top'){const dx=hero.x-63,dz=hero.z-99,d=Math.hypot(dx,dz)||1;hero.x=63+dx/d*2.75;hero.z=99+dz/d*2.75;hero.y=Y0+20.3}else hero.y=scn==='in'?0:gy(hero.x,hero.z);
 if(hero.talkTo){const n=hero.talkTo,th=Math.atan2(n.x-hero.x,n.z-hero.z);hero.h+=Math.atan2(sin(th-hero.h),cos(th-hero.h))*min(1,dt*6)}}
function inRoom(x,z){if(x<IN.x0||x>IN.x1||z<IN.z0||z>IN.z1)return false;for(const[ox,oz,w,d]of IN.obs)if(abs(x-ox)<w/2+.3&&abs(z-oz)<d/2+.3)return false;return Math.hypot(x-samar.x,z-samar.z)>.6}
function spotOf(n){const L=DAY[n.id];if(!L)return null;for(let i=0;i<L.length;i++){const[a,b]=L[i];if(a<b?tday>=a&&tday<b:tday>=a||tday<b)return i}return 0}
const LAMPS_ROUTE=()=>lamps.filter(l=>l.grp==='street'||l.grp==='plaza');
function story(n){// مواضع تفرضها القصة. Story overrides
 const st=S.st;if(n.id==='nawwar'){if(st==='light'&&S.f.companion)return'follow';if(st==='done'||st==='light'&&!S.f.companion)return[60.5,93.5,0,'idle']}
 if(n.id==='sakhr'&&st==='light'&&!S.f.companion)return S.f.sakhrMet?[61.5,94.5,0,'idle']:[61.4,68,-PI/2,'fish'];if(n.id==='sakhr'&&st==='done'&&!S.f.companion)return[61.5,94.5,0,'idle'];
 if(n.id==='ghaida'&&st==='intro')return[11.8,63,-PI/2,'idle'];return null}
function liveNpc(n,dt){if(scn==='top'&&n.id==='nawwar'&&S.f.companion){if(!n.talk){const a=.42;n.x=63+sin(a)*2.75;n.z=99+cos(a)*2.75;n.h=a}n.y=Y0+20.3;n.mv=0;n.hid=0;return}n.bt-=dt;if(n.bt<0){n.blink=.13;n.bt=2+Math.random()*4}n.blink=max(0,n.blink-dt);if(n.talk){const th=Math.atan2(hero.x-n.x,hero.z-n.z);n.h+=Math.atan2(sin(th-n.h),cos(th-n.h))*min(1,dt*5);n.mv=lerp(n.mv,0,min(1,dt*8));return}
 let o=story(n),tgt;if(!o&&!DAY[n.id]){n.mv=lerp(n.mv,0,min(1,dt*6));return}if(o==='follow'){const d=Math.hypot(hero.x-n.x,hero.z-n.z);n.rt=(n.rt||0)-dt;if(d>30){const a=hero.h+PI;place(n,hero.x+sin(a)*2,hero.z+cos(a)*2,hero.h)}else if(d>6){if(n.rt<=0||!n.path){n.rt=1.2;n.path=astar(n.x,n.z,hero.x,hero.z);n.pi=0}n.act='walk'}else if(d>2.4){const dx=hero.x-n.x,dz=hero.z-n.z;n.path=[[hero.x-dx/d*1.8,hero.z-dz/d*1.8]];n.pi=0;n.act='walk'}else{n.path=null;n.act='idle'}n.hid=0}
 else{let key;if(o){tgt=o;key='s'+o.join()}else{const i=spotOf(n),s=DAY[n.id][i];tgt=[s[2],s[3],s[4],s[5]];key=i}
  if(n.spot!==key){n.spot=key;n.act=tgt[3];n.face=tgt[2];if(tgt[3]==='play'||tgt[3]==='porter'||tgt[3]==='lamps'){n.path=null;n.wait=0}else{n.path=astar(n.x,n.z,tgt[0],tgt[1]);n.pi=0;if(!n.path){n.x=tgt[0];n.z=tgt[1]}}}
  if(!n.path&&n.wait<=0){if(n.act==='play'){if(Math.hypot(n.x-20,n.z+14)>12){n.path=astar(n.x,n.z,20,-7.5);n.pi=0}else{const a=Math.atan2(n.z+14,n.x-20)+(Math.random()-.5)*1.6,R=4+Math.random()*3.5;n.path=[[20+cos(a)*R,-14+sin(a)*R]];n.pi=0;n.wait=.5+Math.random()*2}}
   if(n.act==='porter'){n.leg=!n.leg;n.path=astar(n.x,n.z,n.leg?-1:-11,n.leg?33.5:20.6);n.pi=0;n.wait=2+Math.random()*2}
   if(n.act==='lamps'){const L=LAMPS_ROUTE().filter(l=>!l.on);if(L.length){L.sort((a,b)=>Math.hypot(a.p[0]-n.x,a.p[2]-n.z)-Math.hypot(b.p[0]-n.x,b.p[2]-n.z));const l=L[0];n.path=astar(n.x,n.z,l.p[0]+.9,l.p[2]-(l.p[2]>0?1.2:-1.2))||[[l.p[0],l.p[2]]];n.pi=0;n.wait=1.2}}}}
 n.wait-=dt;if(n.path&&n.pi<n.path.length){const p=n.path[n.pi],dx=p[0]-n.x,dz=p[1]-n.z,d=Math.hypot(dx,dz),sp=n.act==='play'?3.2:o==='follow'?(hero.run>.5?5.6:2.8):1.35;
  if(d<.2){n.pi++;if(n.pi>=n.path.length)n.path=null}else{const th=Math.atan2(dx,dz);n.h+=Math.atan2(sin(th-n.h),cos(th-n.h))*min(1,dt*7);const k=min(d,sp*dt);n.x+=dx/d*k;n.z+=dz/d*k;n.mv=lerp(n.mv,1,min(1,dt*6));n.run=sp>3?1:0;n.ph+=dt*sp*2.6}}
 else{n.mv=lerp(n.mv,0,min(1,dt*6));n.run=0;if(n.face!=null&&o!=='follow'&&n.act!=='play')n.h+=Math.atan2(sin(n.face-n.h),cos(n.face-n.h))*min(1,dt*3);if(n.act==='home')n.hid=1}
 if(n.act!=='home')n.hid=0;n.y=gy(n.x,n.z);
 const lighter=n.act==='lamps'||n.id==='nawwar'&&S.st==='light'&&S.f.companion;if(lighter&&(n.id==='nawwar'||tday>.72))for(const l of lamps)if(!l.on&&(l.grp!=='jetty'||n.id==='nawwar')&&Math.hypot(l.p[0]-n.x,l.p[2]-n.z)<(n.id==='nawwar'?4:2.4)){l.on=1;glowDirty=1}}
function lampsTick(){const night=tday>.76||tday<.24,deep=tday>.86||tday<.24,want=l=>l.grp==='jetty'?(S.st==='done'?night:S.st==='light'&&S.f.companion?null:false):l.grp==='house'||l.grp==='quay'?night:deep?true:null;
 for(const l of lamps){const w=want(l);if(w!=null&&!!l.on!==w){l.on=w?1:0;glowDirty=1}if(w==null&&!night&&l.on&&tday>.24&&tday<.3){l.on=0;glowDirty=1}}
}
/* ---------- لوحة الألوان ---------- */
const KEYS=[[0,pal(0x0b1330,0x1a2a55,0x2c3d6b,0x6f86c9,0x34477e,0x1a1d30,0x1f2c52,0x3b4a7a,0x1e2748,1)],[.25,pal(0x3d5fa8,0xe7a3a8,0xffd2a1,0xffc58a,0xa7b6e0,0x7a6a6a,0xf0c1a8,0xffe0c8,0xc88fa0,.15)],
 [.4,pal(0x2f8fd8,0x7cc4ec,0xd4f0f2,0xf6e8cc,0x8fb8d8,0x9a8a70,0xc6e6ee,0xffffff,0xa9c6e0,0)],[.62,pal(0x3b86cf,0x8cc6e6,0xf5e3b8,0xf8dcae,0x98b8d0,0x9a8468,0xe8dcc0,0xfff6e6,0xc7b8c8,0)],
 [.75,pal(0x2b3e7e,0xd0708a,0xffb36b,0xff9a5a,0xb08aa8,0x6a4e58,0xe89a80,0xffcf9e,0x8a5a86,.35)],[.83,pal(0x141f4a,0x3e3f80,0xc46a6e,0x9a7ad0,0x545a9a,0x2a2840,0x4a3f6e,0x7a6aa8,0x2a2a58,.8)]];
const INSIDE=pal(0x2a1a14,0x2a1a14,0x2a1a14,0xffd8a0,0xe8b080,0x6a4030,0x2a1a14,0,0,0);
function sunDirs(){const a=(tday-.25)*TAU,sun=norm([cos(a)*.75,sin(a),.42]),moon=norm([-cos(a)*.6,-sin(a)*.9+.25,-.35]),k=ss(-.12,.1,sun[1]);
 const Ls=norm([sun[0],max(sun[1],.14),sun[2]]),Lm=norm([moon[0],max(moon[1],.35),moon[2]]);return{sun,moon,L:norm(mixc(Lm,Ls,k))}}
/* ---------- الرسم ---------- */
const FOV=.9;let last=0;
function camera(W,H,tgt,dist){const cp=cos(cam.pitch);let e=[tgt[0]+sin(cam.yaw)*cp*dist,tgt[1]+sin(cam.pitch)*dist,tgt[2]+cos(cam.yaw)*cp*dist];
 if(scn==='in'){e[0]=cl(e[0],-6.6,6.6);e[2]=cl(e[2],-5.6,5.6);e[1]=min(e[1],5.7)}const lk=tgt;const v=look(e,cam.look?cam.look:lk),a=W/H,sh=.08;VP=mul(persp(FOV,a,.15,1400,sh),v);V3={eye:e,R:[v[0],v[4],v[8]],U:[v[1],v[5],v[9]],F:[-v[2],-v[6],-v[10]],k:[Math.tan(FOV/2)*a,Math.tan(FOV/2)],sh}}
function camDist(t,d){if(scn!=='out')return d;const dx=sin(cam.yaw)*cos(cam.pitch),dz=cos(cam.yaw)*cos(cam.pitch);for(let s=.8;s<d;s+=.4)if(cell(t[0]+dx*s,t[2]+dz*s)===2&&t[1]+sin(cam.pitch)*s<Y0+9)return max(1.6,s-.6);return d}
function glows(fr,A){{const v=[],e=V3.eye;for(const l of lamps)if(l.on){const d=norm(sub(e,l.p)),q=add(l.p,d,.5);v.push(...q,1,.8,.45,2.2,l.p[0]*.13)}if(glowB)gl.deleteBuffer(glowB.b);glowB=v.length?buf('pt',v):null}
 const v=[];if(S.f.lit&&scn!=='in')v.push(63,Y0+21.8,99,...(S.f.light==='own'?[1,.86,.55]:[.85,.95,1]),4.5,0);if(S.f.giants&&scn!=='in')v.push(-248,18,406,1,.8,.4,40,0);if(S.lantern&&S.q.length&&scn!=='cine')v.push(...hero.lan,1,.8,.4,.35+S.q.length*.08,.3);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);const px=innerHeight*env.dpr/(2*Math.tan(FOV/2)),U={M:I4(),VP,S:1,px,t:clock,A,dr:0,mx:140*env.dpr,eye:[0,0,0]};
 if(glowB&&scn==='out'){use('pt',U);draw(glowB)}if(v.length){const b=buf('pt',v);use('pt',{...U,A:1});draw(b);gl.deleteBuffer(b.b)}gl.depthMask(true);gl.disable(gl.BLEND)}
function render(dt){const W=innerWidth,H=innerHeight,{sun,moon,L}=sunDirs();let P=palette(KEYS,tday);
 if(wet>0){const gr=mixc(P.fog,[.42,.46,.55],.5);for(const k of['top','mid','hor','fog','cloC'])P[k]=mixc(P[k],k==='cloC'?[.7,.72,.78]:gr,wet*.55);P.sun=mixc(P.sun,P.sky,wet*.6)}
 const head=[hero.x,hero.y+1.25,hero.z];let tgt=head;cam.td=scn==='in'?min(cam.base,5.2):scn==='top'?6.5:cam.base;if(hero.talkTo&&scn!=='top'){const n=hero.talkTo,th=Math.atan2(n.x-hero.x,n.z-hero.z),want=th+PI-.8;tgt=mixc(head,[n.x,n.y+1.2*n.c.h,n.z],.5);cam.td=4.8;cam.yaw+=Math.atan2(sin(want-cam.yaw),cos(want-cam.yaw))*min(1,dt*3);cam.pitch=lerp(cam.pitch,.14,min(1,dt*3))}
 if(scn==='cine')return cine(W,H,P,sun,moon,L);
 const f=cam.snap?1:1-Math.exp(-dt*6);if(cam.snap){cam.snap=0;cam.dist=cam.td}cam.x=lerp(cam.x,tgt[0],f);cam.y=lerp(cam.y,tgt[1],f);cam.z=lerp(cam.z,tgt[2],f);cam.dist=lerp(cam.dist,camDist([cam.x,cam.y,cam.z],cam.td),1-Math.exp(-dt*4));
 if(hero.mv>.5&&performance.now()-manual>1600&&scn==='out'&&!hero.talkTo){const want=hero.h+PI;cam.yaw+=Math.atan2(sin(want-cam.yaw),cos(want-cam.yaw))*min(1,dt*.9)}
 camera(W,H,[cam.x,cam.y,cam.z],cam.dist);if(cam.look&&scn==='top'){}
 const fr={VP,V3,P,L,moon,t:clock,wet,fd:.0072,cov:wet};
 if(scn==='in'){gl.clearColor(...INSIDE.fog,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);const F2={...fr,P:INSIDE,L:norm([.3,.8,.5]),fd:.02,lamp:1};use('tn',TOON.uni(F2));TOON.mesh(inside,I4(),F2);chars(F2,[samar]);glows(F2,1);return}
 TOON.scene(fr);use('tn',TOON.uni(fr));const e=V3.eye,Fv=V3.F;
 for(const c of chunks){const dx=c.c[0]-e[0],dy=c.c[1]-e[1],dz=c.c[2]-e[2],d=Math.hypot(dx,dy,dz);if(d-c.r>260||(dx*Fv[0]+dy*Fv[1]+dz*Fv[2])<-c.r)continue;TOON.mesh(c.m,I4(),fr,null,d-c.r>75?0:.0024)}
 gl.disable(gl.CULL_FACE);set({M:I4(),ow:0,sk:0});draw(sea);set({fd:.0021});draw(far);if(S.f.giants||S.st==='done')draw(giants);set({fd:fr.fd});
 for(const o of boats.concat([ship])){const y=sin(clock*1.3+o.ph)*.08-.05,M=trs([o.x,y,o.z],o.yaw,o.s,sin(clock*.9+o.ph)*.02,sin(clock*1.1+o.ph)*.03);TOON.mesh(o.m,M,fr)}
 TOON.mesh(lhRoom,I4(),{...fr,outline:false},null,0);
 chars(fr,npcs.filter(n=>!n.hid&&Math.hypot(n.x-e[0],n.z-e[2])<110));
 if(S.f.lit){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);gl.disable(gl.CULL_FACE);const k=min(1,(clock-litT)/3);set({M:trs([63,Y0+21.8,99],clock*.45,k),ow:0,sk:0,fd:.0015});draw(beam);set({fd:fr.fd});gl.depthMask(true);gl.disable(gl.BLEND)}
 glows(fr,P.night*.9+.1);TOON.rain(fr,wet)}
function chars(fr,list){for(const n of list.concat(scn==='cine'?[]:[hero])){const L=n.c.L,b=CHAR.pose({mv:n.mv,run:n.run||0,ph:n.ph,t:clock+(n.seed||0),blink:n.blink>0,nod:n.talk||n===hero&&n.talkTo,hold:n.act==='fish',bow:n.act==='sit'?.15:n.act==='work'?.25:0,look:0});
  if(n===hero&&!S.lantern)b.fill(0,144,160);const M=trs([n.x,n.y,n.z],n.h,n.c.h);if(n===hero){const B=b.subarray(144,160),W4=mul(M,B),p=[-.25,.35,.05];hero.lan=[W4[0]*p[0]+W4[4]*p[1]+W4[8]*p[2]+W4[12],W4[1]*p[0]+W4[5]*p[1]+W4[9]*p[2]+W4[13],W4[2]*p[0]+W4[6]*p[1]+W4[10]*p[2]+W4[14]]}
  TOON.mesh(n.c.m,M,fr,b,.0019)}}
// المشهد الافتتاحي
let cineT=0;
function cine(W,H,P,sun,moon,L){const t=cineT,u=ss(0,1,t/22);ship.z=lerp(190,60,ss(0,.92,u));const e=[lerp(-40,16,u),lerp(46,9,u),lerp(170,84,u)],c=[lerp(10,10,u),lerp(10,4,u),lerp(40,58,u)],v=look(e,c);
 VP=mul(persp(FOV,W/H,.15,1400,0),v);V3={eye:e,R:[v[0],v[4],v[8]],U:[v[1],v[5],v[9]],F:[-v[2],-v[6],-v[10]],k:[Math.tan(FOV/2)*W/H,Math.tan(FOV/2)],sh:0};
 const fr={VP,V3,P,L,moon,t:clock,wet:0,fd:.0062};TOON.scene(fr);use('tn',TOON.uni(fr));for(const c of chunks)TOON.mesh(c.m,I4(),fr,null,.0024);gl.disable(gl.CULL_FACE);set({M:I4(),ow:0,sk:0});draw(sea);set({fd:.0021});draw(far);set({fd:fr.fd});
 for(const o of boats.concat([ship]))TOON.mesh(o.m,trs([o.x,sin(clock*1.3+o.ph)*.08-.05,o.z],o.yaw,o.s,0,sin(clock*1.1+o.ph)*.03),fr);TOON.mesh(lhRoom,I4(),fr,null,0);chars(fr,npcs.filter(n=>!n.hid));glows(fr,P.night*.9+.1)}
/* ---------- الملصقات والخريطة ---------- */
let pool=[];
function labels(){const out=[];if(scn==='out'||scn==='in')for(const n of vis()){const d=Math.hypot(n.x-hero.x,n.z-hero.z),q=S.st==='ask'&&QUEST.includes(n.id)&&!S.q.includes(n.id),k=S.st==='meet'&&n.id==='nawwar';if(d>(q||k?40:7)||TALE.busy())continue;const p=proj([n.x,n.y+1.62*n.c.h,n.z]);if(p)out.push([p,q||k,n])}
 while(pool.length<out.length){const s=document.createElement('span');el.names.append(s);pool.push(s)}
 pool.forEach((s,i)=>{const o=out[i];if(!o){s.hidden=true;return}s.hidden=false;const[p,q,n]=o,nm=tx(TALES.people[n.id]);if(s._k!==nm+q){s._k=nm+q;s.replaceChildren(...(q?[Object.assign(document.createElement('b'),{textContent:'?'})]:[]),Math.hypot(n.x-hero.x,n.z-hero.z)<7?nm:'')}
  s.style.transform=`translate(calc(${p[0]|0}px - 50%),calc(${p[1]|0}px - 100%))`})}
function minimap(){const g=el.map.getContext('2d'),s=236/220;g.save();g.clearRect(0,0,236,236);g.beginPath();g.arc(118,118,116,0,TAU);g.clip();g.fillStyle='#2a6f8f';g.fillRect(0,0,236,236);
 const k=236/110*.5,cx=(hero.x-GX0)/2,cz=(hero.z-GZ0)/2,sc=2.2;g.imageSmoothingEnabled=false;g.translate(118,118);g.scale(sc,sc);g.translate(-cx,-cz);g.drawImage(mapImg,0,0);
 const dot=(x,z,c,r)=>{g.fillStyle=c;g.beginPath();g.arc((x-GX0)/2,(z-GZ0)/2,r,0,TAU);g.fill()};
 for(const n of npcs)if(!n.hid){const q=S.st==='ask'&&QUEST.includes(n.id)&&!S.q.includes(n.id)||S.st==='meet'&&n.id==='nawwar';dot(n.x,n.z,q?'#ffd23f':'#fffdf6',q?2.2:1.1)}
 const goal=S.st==='house'?[20,-34]:S.st==='light'?[63,96]:null;if(goal)dot(goal[0],goal[1],'#ff5a5a',2.6);g.restore();
 g.save();g.translate(118,118);g.rotate(-hero.h+PI);g.fillStyle='#ff8a3d';g.strokeStyle='#1a1630';g.lineWidth=2.5;g.beginPath();g.moveTo(0,-11);g.lineTo(7,8);g.lineTo(0,4);g.lineTo(-7,8);g.closePath();g.fill();g.stroke();g.restore()}
/* ---------- الإطار ---------- */
let saveT=0,mapT=0;
function frame(dt){if(!on)return;clock+=dt;const free_=!TALE.busy()&&scn!=='cine'&&el.start.hidden;
 if(scn==='cine'){cineT+=dt}else if(free_&&S.st!=='light'&&S.st!=='top')tday=(tday+dt/480)%1;
 const want=S.st==='light'&&!S.f.companion&&!S.f.lit?1:0;wet=lerp(wet,want,min(1,dt*.5));
 if(scn!=='cine'){moveHero(dt);for(const n of npcs)liveNpc(n,dt);if(scn==='in')liveNpc(samar,dt);lampsTick()}
 // محفزات القصة على الرصيف
 if(S.st==='light'&&scn==='out'&&!TALE.busy()&&hero.x>59&&hero.x<67&&hero.z>40){if(!S.f.companion&&!S.f.sakhrMet&&Math.hypot(hero.x-61.4,hero.z-68)<4.5){S.f.sakhrMet=1;talk('sakhr_n')}if(S.f.companion&&!S.f.walk&&hero.z>46){S.f.walk=1;runD('nawwarWalk','nawwar')}}
 render(dt);labels();act=nearest();el.act.hidden=!act;if(act){const t=tx(act.t);if(el.act.textContent!==t)el.act.textContent=t}
 if((mapT+=dt)>.1){mapT=0;if(scn==='out')minimap()}el.map.hidden=scn!=='out';el.hud.hidden=scn==='cine';if((saveT+=dt)>20){saveT=0;if(S.st!=='intro')keep()}}
function runD(k,id){const n=npc(id);if(Math.hypot(n.x-hero.x,n.z-hero.z)>6){const a=hero.h+.9;place(n,hero.x+sin(a)*1.8,hero.z+cos(a)*1.8)}n.talk=1;hero.talkTo=n;TALE.talk(C1.d[k],{dict:C1.d,flags:S.f,fx,q:addQ,color:s=>s==='nawwar'?'#ffcf5a':'#ffb347',done:()=>{n.talk=0;hero.talkTo=null;keep();hud()}})}
/* ---------- البدء ---------- */
function startMenu(){const E=TALE.el,s=TALE.load();el.start.hidden=false;const box=E('div',{},E('h2',{},tx(C1.title)));
 const pickG=()=>{box.replaceChildren(E('h2',{},tx(C1.pick)),E('div',{cls:'row'},...['m','f'].map(g=>E('button',{onclick:()=>{S=fresh();S.g=g;TALE.gender=g;begin(true)}},tx(C1[g])))))};
 if(s&&s.st&&s.st!=='intro'){box.append(E('div',{cls:'row'},E('button',{onclick:()=>{S=s;S.f=S.f||{};S.q=S.q||[];TALE.gender=S.g;begin(false)}},tx(UI.cont)),E('button',{cls:'alt',onclick:()=>{TALE.wipe();pickG()}},tx(UI.restart))))}else pickG();
 box.append(E('p',{cls:'dim',style:'margin:14px 0 0;font-size:16px'},tx(UI.help)));el.start.replaceChildren(box)}
function begin(isNew){el.start.hidden=true;hero=Object.assign(mkNpc(S.g),{id:'you'});tday=S.t??.7;
 if(S.st==='top')S.st='light';for(const n of npcs){n.spot=-1;const i=spotOf(n),s=DAY[n.id][i],o=story(n);const p=o&&o!=='follow'?o:o==='follow'?[20,-32]:[s[2],s[3]];place(n,p[0],p[1],s?s[4]:0)}
 for(const l of lamps)l.on=0;glowDirty=1;if(tday>.8||tday<.24)for(const l of lamps)if(l.grp!=='jetty'||S.st==='done')l.on=1;
 if(isNew){scn='cine';cineT=0;tday=.7;TALE.cineRun(C1.intro,env.calm?3.5:5.4,()=>{scn='out';setSt('meet');place(hero,10.5,58,PI);cam.yaw=0;cam.pitch=.36;cam.snap=1;fade(()=>{})})}
 else{scn='out';const p=S.pos||[10.5,56,PI];place(hero,p[0],p[1],p[2]);if(!free(hero.x,hero.z))place(hero,10.5,50,PI);cam.yaw=hero.h+PI;cam.snap=1}
 hud()}
function enter(e){env=e;TALE.init(e);if(built&&S){on=true;el.root.hidden=false;relang();return}if(!built){world();interior();buildUI();npcs=Object.keys(DAY).map(mkNpc);npcs.forEach((n,i)=>n.seed=i*7.3);samar=Object.assign(mkNpc('samar'),{x:0,z:-3.5,h:0,y:.35});built=true}
 on=true;el.root.hidden=false;S=null;hero=hero||Object.assign(mkNpc('m'),{id:'you'});startMenu();relang()}
function ui(v){on=v;if(el.root)el.root.hidden=!v;if(!v){TALE.hide();keep()}}
function relang(){if(!el.root)return;hud();pool.forEach(s=>s._k='');if(!el.start.hidden&&!S)startMenu()}
return{enter,frame:dt=>{if(on&&S)frame(dt);else if(on){gl.clearColor(.04,.05,.1,1);gl.clear(gl.COLOR_BUFFER_BIT)}},ui,relang,get state(){return S},get hero(){return hero},get scn(){return scn},_dbg:{get VP(){return VP},verts:()=>chunks.reduce((s,c)=>s+c.m.n,0),npcs:()=>npcs,lamps:()=>lamps,glow:()=>glowB,set t(v){tday=v},get t(){return tday},cam,place,talk:id=>talk(id),fx,setSt,grid:cell}}})();
