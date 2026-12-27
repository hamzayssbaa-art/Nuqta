// محرك عوالم الحكايات: المشي والطيران والسكان والكاميرا والواجهة والسفر. Tales engine shared by every story world.
// كل عالم ملف مستقل يسجّل نفسه بـ HB.def ويُحمَّل عند دخوله فقط. Each world registers with HB.def and loads on entry.
const HB=(()=>{
const{TB,palette,pal,I4,mul}=TOON,UI=TALES.ui,hx=h=>rgb(h);
let env=null,on=false,built=false;const tx=p=>TALE.tx(p);
/* ---------- شبكة المشي لكل عالم: 0 ماء، 1 ممشى، 2 مبنى، 3 عائق ---------- */
let GX0=0,GZ0=0,CS=.5,GW=2,GH=2,G=new Uint8Array(4);
const ix=x=>floor((x-GX0)/CS),iz=z=>floor((z-GZ0)/CS);
function rect(x0,z0,x1,z1,v){const a=max(0,ix(x0)),b=min(GW-1,ix(x1-.001)),c=max(0,iz(z0)),d=min(GH-1,iz(z1-.001));for(let j=c;j<=d;j++)G.fill(v,j*GW+a,j*GW+b+1)}
function circ(x,z,r,v){for(let j=iz(z-r);j<=iz(z+r);j++)for(let i=ix(x-r);i<=ix(x+r);i++){const X=GX0+(i+.5)*CS,Z=GZ0+(j+.5)*CS;if(i>=0&&j>=0&&i<GW&&j<GH&&Math.hypot(X-x,Z-z)<=r)G[j*GW+i]=v}}
const cell=(x,z)=>{const i=ix(x),j=iz(z);return i<0||j<0||i>=GW||j>=GH?0:G[j*GW+i]};
const free=(x,z,r=.3)=>cell(x-r,z-r)===1&&cell(x+r,z-r)===1&&cell(x-r,z+r)===1&&cell(x+r,z+r)===1;
let gy=()=>0;
/* ---------- قطع المشهد ---------- */
let CH=new Map;
function chunk(x,z){const k=floor(x/40)+','+floor(z/40);let c=CH.get(k);if(!c){c=new TB;CH.set(k,c)}return c}
function seal(){const o=[];for(const b of CH.values()){if(!b.v.length)continue;let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9,y0=1e9,y1=-1e9;for(let i=0;i<b.v.length;i+=14){const x=b.v[i],y=b.v[i+1],z=b.v[i+2];x0=min(x0,x);x1=max(x1,x);z0=min(z0,z);z1=max(z1,z);y0=min(y0,y);y1=max(y1,y)}
 o.push({m:b.buf(),c:[(x0+x1)/2,(y0+y1)/2,(z0+z1)/2],r:Math.hypot(x1-x0,y1-y0,z1-z0)/2})}CH=new Map;return o}
function mapFrom(col){const s=floor(2/CS),w=floor(GW/s),h=floor(GH/s),cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d'),im=g.createImageData(w,h);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const v=G[(j*s)*GW+i*s],c=col[v],k=(j*w+i)*4;im.data.set([c[0],c[1],c[2],255],k)}g.putImageData(im,0,0);return cv}
/* ---------- عُدّة البناء المشتركة ---------- */
const C={WALL:[0xf1dcb4,0xe9b48a,0x8fc9bf,0xf3c9c3,0xc9def0,0xe8d27c,0xb9d7a0,0xf6efe2,0xd99c7c,0xc7b3dc].map(hx),ROOF:[0xc0563c,0x3f7f8c,0x9c3d43,0xe0874a,0x5a6c9c,0x7a4a3a].map(hx),
 SHUT:[0x2f7f7a,0x3d5f9a,0xa8443c,0x6a8a3a,0xd08a3a].map(hx),WOOD:hx(0x5a3a2a),CREAM:hx(0xfbf6ea),STONE:hx(0x9a8f86),PAVE:hx(0xcdb48c),GLASS:hx(0x2a3550),TEAL:hx(0x2f8f8a),GOLD:hx(0xf0c060),IRON:hx(0x2a2a36)};
const pick=(r,a)=>a[floor(r()*a.length)];
const F=n=>({n,t:[n[2],0,-n[0]]});
const fp=(f,c,u,y,o)=>[c[0]+f.t[0]*u+f.n[0]*o,y,c[2]+f.t[2]*u+f.n[2]*o];
function fq(b,f,c,u,y,w,h,col,m,o=.03){const a=fp(f,c,u-w/2,y,o),d=fp(f,c,u+w/2,y,o);b.quad(a,d,[d[0],y+h,d[2]],[a[0],y+h,a[2]],col,m)}
function fb(b,f,c,u,y,o,w,h,d,col,m=0,opt={}){const p=fp(f,c,u,y,o+d/2);b.box(p,f.n[0]?[d,h,w]:[w,h,d],col,m,{bot:0,...opt})}
function awning(b,f,c,u,y,w,L,c1,c2){const n=max(2,Math.round(w/.6));for(let i=0;i<n;i++){const u0=u-w/2+i*w/n,u1=u0+w/n,col=i%2?c1:c2,A=fp(f,c,u0,y,.05),B=fp(f,c,u1,y,.05),Cc=fp(f,c,u1,y-.6,L),D=fp(f,c,u0,y-.6,L);b.quad(A,D,Cc,B,shade(col,.8),8);b.quad(A,B,Cc,D,col,8)}
 b.ol=.6;fb(b,f,c,u,y-.75,L-.04,w,.15,.06,c1,8);b.ol=1}
// بيت: الواجهة على z1 إن كان fr=1 أو على z0 إن كان fr=-1. base: ارتفاع الأساس، وإلا أخفض نقطة تحته
function house(x0,z0,x1,z1,fr,fl,r,kind,o={}){const cx=(x0+x1)/2,cz=(z0+z1)/2,w=x1-x0,d=z1-z0,H=fl*3.1+.7,b=chunk(cx,cz),wc=o.wall||(kind==='tales'?hx(0xe7cf9f):pick(r,C.WALL)),rc=o.roof||pick(r,C.ROOF),sc=pick(r,C.SHUT),
 Y=o.base??min(gy(x0,z0),gy(x1,z0),gy(x0,z1),gy(x1,z1),gy(cx,cz)),dip=o.dip||0;
 rect(x0,z0,x1,z1,2);b.box([cx,Y-dip,cz],[w,H+dip,d],wc,0,{bot:0});b.box([cx,Y-dip,cz],[w+.14,.55+dip,d+.14],shade(wc,.72),0,{bot:0});b.box([cx,Y+H-.28,cz],[w+.32,.28,d+.32],C.CREAM,0);
 const rt=o.rt??r();if(rt<.55){b.roof([cx,Y+H,cz],w,d,min(d*.42,3.2),rc,{ov:.45});b.box([x0+w*(.2+r()*.6),Y+H+.2,cz-d*.18],[.7,min(d*.42,3.2)+.6,.7],shade(wc,.85),0,{bot:0})}
 else if(rt<.62&&o.cone){b.cyl([cx,Y+H,cz],[cx,Y+H+min(w,d)*.7,cz],min(w,d)*.62,.05,rc,0,10)}
 else{for(const[a,s]of[[[cx,z0+.15],[w,.6,.3]],[[cx,z1-.15],[w,.6,.3]],[[x0+.15,cz],[.3,.6,d]],[[x1-.15,cz],[.3,.6,d]]])b.box([a[0],Y+H,a[1]],s,C.CREAM,0,{bot:0});
  if(rt<.72)b.ell([cx,Y+H,cz],[min(w,d)*.3,min(w,d)*.34,min(w,d)*.3],pick(r,[C.TEAL,hx(0xf2efe6),hx(0x4f74b8)]),0,7,{cut:.5});
  else{const y=Y+H;b.cyl([x0+1,y,cz],[x0+1,y+1.8,cz],.05,.05,C.WOOD,0,5);b.cyl([x1-1,y,cz],[x1-1,y+1.8,cz],.05,.05,C.WOOD,0,5);b.ol=0;b.cyl([x0+1,y+1.75,cz],[x1-1,y+1.75,cz],.015,.015,C.WOOD,0,3,0);b.ol=1;
   for(let i=0;i<floor(w/1.4);i++)b.box([x0+1.6+i*1.3,y+1.05,cz],[.7,.68,.03],pick(r,[hx(0xffffff),hx(0xf2a6a0),hx(0x9ad0e8),hx(0xf7d774)]),8,{bot:0});
   for(let i=0;i<3;i++){const px=x0+1+r()*(w-2),pz=z0+.8+r()*(d-1.6);b.cyl([px,y,pz],[px,y+.5,pz],.3,.36,hx(0xc0704a),0,6);b.ell([px,y+.75,pz],[.45,.4,.45],hx(0x5f9a4a),7,4)}}}
 const faces=[[F([0,0,fr]),[cx,0,fr>0?z1:z0],w,1],[F([0,0,-fr]),[cx,0,fr>0?z0:z1],w,0]];
 for(const[f,c,W,front]of faces){const n=max(1,floor((W-1.4)/2.5)+1),sp=(W-1.4)/max(1,n-1)||0,door=front?floor(r()*n):-1;
  for(let fl_=0;fl_<fl;fl_++)for(let k=0;k<n;k++){const u=n>1?-W/2+.7+k*sp:0,y=Y+1+fl_*3.1;
   if(kind==='tales'&&front&&fl_===0)continue;
   if(fl_===0&&front&&(kind==='shop'||kind==='bake'||kind==='map')){if(k===0){fq(b,f,c,0,Y+.6,W-1.6,2,C.GLASS,1);fb(b,f,c,0,Y+.45,0,W-1.4,.2,.25,C.WOOD);awning(b,f,c,0,Y+3.15,W-.8,1.8,pick(r,C.SHUT),C.CREAM);fb(b,f,c,W/2-1.2,Y,0,1.1,2.3,.1,C.WOOD)}continue}
   if(fl_===0&&k===door){fb(b,f,c,u,Y,0,1.2,2.3,.12,C.WOOD);fb(b,f,c,u,Y+2.3,0,1.5,.22,.16,C.CREAM);fb(b,f,c,u,Y-.05,.05,1.5,.12,.5,C.STONE);continue}
   fq(b,f,c,u,y,.86,1.3,C.GLASS,1);if(!front)continue;fb(b,f,c,u,y-.12,0,1.06,.12,.18,C.CREAM);
   {if(r()<.55){fq(b,f,c,u-.66,y-.02,.42,1.34,sc,0,.05);fq(b,f,c,u+.66,y-.02,.42,1.34,sc,0,.05)}
    if(r()<.28){fb(b,f,c,u,y-.42,0,.95,.3,.3,C.WOOD);b.ell(fp(f,c,u,y-.1,.18),f.n[0]?[.12,.14,.42]:[.42,.14,.12],pick(r,[hx(0xe8507a),hx(0xf2c14e),hx(0xd23c3c),hx(0xf5f0f0)]),0,4)}
    if(fl_>0&&r()<.16){fb(b,f,c,u,y-.35,0,1.9,.15,.95,shade(wc,.8));fb(b,f,c,u,y-.2,.84,1.9,.8,.04,C.WOOD)}}}}
 if(kind==='bake')fb(b,F([0,0,fr]),[cx,0,fr>0?z1:z0],-1,Y+3.4,0,2.6,.7,.08,hx(0xf3d9a4),5);if(kind==='map')fb(b,F([0,0,fr]),[cx,0,fr>0?z1:z0],-1,Y+3.4,0,2.4,.7,.08,hx(0x8fc9e8),5);return Y+H}
function row(x0,x1,z0,z1,fr,r,kinds={},o={}){let x=x0;while(x<x1-3){let w=7+r()*4;if(x1-x-w<6)w=x1-x;const k=Object.keys(kinds).find(k=>abs(kinds[k]-x)<4);house(x,z0,x+w,z1,fr,2+floor(r()*2.6),r,k||(r()<.18?'shop':''),o);x+=w+(r()<.12?3:0)}}
let lamps=[],glowB=null;
function lamp(x,z,grp){const b=chunk(x,z),y=gy(x,z);b.cyl([x,y,z],[x,y+3.3,z],.08,.06,C.IRON,0,6);b.box([x,y,z],[.32,.3,.32],C.IRON,0);b.box([x,y+3.3,z],[.42,.55,.42],hx(0xfff1c8),0,{tp:.7});b.cyl([x,y+3.85,z],[x,y+4.15,z],.3,.02,C.IRON,0,6);
 circ(x,z,.25,3);lamps.push({p:[x,y+3.55,z],grp,on:0})}
function stall(x,z,r,face=1){const b=chunk(x,z),c1=pick(r,C.SHUT),y=gy(x,z);b.box([x,y,z],[2.4,.9,1.2],C.WOOD,0,{bot:0});for(const s of[-1,1])for(const t of[-1,1])b.cyl([x+s*1.15,y,z+t*.55],[x+s*1.15,y+2.4,z+t*.55],.04,.04,C.WOOD,0,4);
 for(let i=0;i<6;i++){const u0=x-1.4+i*.47,u1=u0+.47,col=i%2?c1:C.CREAM;const A=[u0,y+2.4,z-.9*face],B=[u1,y+2.4,z-.9*face],Cc=[u1,y+2.1,z+.95*face],D=[u0,y+2.1,z+.95*face];b.quad(A,B,Cc,D,col,8);b.quad(A,D,Cc,B,shade(col,.8),8)}
 const g=floor(r()*5);for(let i=0;i<10;i++){const p=[x-.95+(i%5)*.47,y+.98,z-.25+floor(i/5)*.42];if(g===0)b.ell(p,.15,pick(r,[hx(0xf28c28),hx(0xd8312c),hx(0x8cc43c),hx(0xf2d23c)]),0,3);
  if(g===1)b.ell(p,[.22,.07,.08],hx(0xb8c8d4),0,3);if(g===2)b.ell(p,[.2,.1,.12],hx(0xd9a45a),0,3);if(g===3)b.cyl(p,add(p,[0,.35,0]),.12,.08,pick(r,[hx(0xc0704a),hx(0x3f7f8c),hx(0xe8d2a8)]),0,5);if(g===4)b.cyl(add(p,[-.2,0,0]),add(p,[.2,0,0]),.09,.09,pick(r,C.SHUT.concat(C.WALL)),8,5)}
 rect(x-1.3,z-.7,x+1.3,z+.7,3)}
function tree(x,z,r,palm,s=1){const b=chunk(x,z),y=gy(x,z);circ(x,z,.5,3);if(palm){const t=[x+(r()-.5)*1.5,y+6*s,z+(r()-.5)*1.5];b.cyl([x,y,z],[(x+t[0])/2,y+3*s,(z+t[2])/2],.22,.17,hx(0x8a6a4a),0,6);b.cyl([(x+t[0])/2,y+3*s,(z+t[2])/2],t,.17,.13,hx(0x8a6a4a),0,6);
  for(let i=0;i<7;i++){const a=i/7*TAU,e=add(t,[cos(a)*2.6,-1,sin(a)*2.6]),m=add(t,[cos(a)*1.3,.4,sin(a)*1.3]),q=[-sin(a)*.45,0,cos(a)*.45];b.quad(t,add(m,q),e,add(m,q.map(v=>-v)),hx(0x3f9a4a),8)}return}
 b.cyl([x,y,z],[x,y+2.4*s,z],.25*s,.18*s,hx(0x7a5a3a),0,6);const g=pick(r,[hx(0x58a24a),hx(0x4a9a6a),hx(0x7ab24a)]);for(let i=0;i<4;i++)b.ell([x+(r()-.5)*1.8*s,y+(3.2+r()*1.4)*s,z+(r()-.5)*1.8*s],[(1.5+r()*.5)*s,(1.2+r()*.4)*s,(1.5+r()*.5)*s],shade(g,.9+r()*.2),0,8)}
function boat(x,z,yaw,r,big){const b=new TB,L=big?3:1,c=pick(r,[hx(0xc0563c),hx(0x2f6f9a),hx(0xf2efe6),hx(0x3f8f6a),hx(0xe8b04a)]);
 b.box([0,-.3*L,0],[1.4*L,.9*L,4*L],c,0,{tp:1.15});b.box([0,.55*L,0],[1.5*L,.12*L,4.2*L],C.WOOD,0);b.box([0,.25*L,0],[1.2*L,.1,3.6*L],shade(C.WOOD,1.4),0);
 b.ell([0,.1*L,2.1*L],[.7*L,.55*L,.45*L],c,0,6);if(!big)b.cyl([0,.3,0],[0,2.6+r()*1.5,0],.05,.04,C.WOOD,0,5);return{m:b.buf(),x,z,yaw,ph:r()*9,s:1}}
// سفينة الريّسة غيداء، تُستعمل في كل الموانئ وفي مشهد السفر
function shipMesh(){const b=new TB,hull=hx(0x2b3a6a);b.box([0,-1.4,0],[4.2,2.6,15],hull,0,{tp:1.15});b.box([0,1.2,-.5],[4.6,.25,15.8],C.WOOD,0);b.ell([0,-.2,7.6],[2.2,1.4,2.2],hull,0,8);b.box([0,1.4,-5.5],[4,1.6,3.6],hx(0x8a5a3a),0);
 for(const[z,h]of[[2.5,12],[-2.5,10]]){b.cyl([0,1.2,z],[0,1.2+h,z],.18,.12,C.WOOD,0,6);b.cyl([-3,1.2+h*.8,z],[3,1.2+h*.8,z],.08,.08,C.WOOD,0,4);b.box([0,2.9,z+.35],[5.4,h*.8-1.8,.14],hx(0xfbf2de),8,{tp:.85})}
 b.box([0,13.2,2.5],[.05,.8,1.4],hx(0xf2c14e),8);b.ell([0,2.6,-5.5],.25,hx(0xffd27a),3,5);return b.buf()}
// جناح الريح: شراع صغير فوق المسافر حين يطير
let wingB=null;function wingMesh(){const b=new TB,c=hx(0xf2a33c),d=hx(0xfff3dc);b.ol=1;for(const s of[1,-1]){b.quad([0,0,.2],[s*1.6,-.25,-.35],[s*1.4,-.15,-.75],[0,0,-.45],s>0?c:d,8);b.quad([0,0,.2],[0,0,-.45],[s*1.4,-.15,-.75],[s*1.6,-.25,-.35],shade(s>0?c:d,.8),8)}b.cyl([-1.5,-.2,-.5],[1.5,-.2,-.5],.025,.025,C.WOOD,0,4);b.cyl([0,0,.2],[0,-.9,-.1],.02,.02,C.WOOD,0,3);return b.buf()}
/* ---------- الشخصيات ---------- */
const sk=[[.96,.8,.66],[.85,.64,.48],[.66,.46,.34],[.98,.86,.74],[.5,.34,.24]];
const LOOK={m:{skin:sk[0],hair:[.16,.18,.32],coat:[.18,.5,.55],tunic:[.16,.44,.5],scarf:[.92,.36,.24],pants:[.25,.22,.3],eye:[.85,.55,.2],lantern:1,belt:[.5,.32,.2],bag:[.55,.38,.24],hs:0},
 f:{skin:sk[0],hair:[.2,.14,.3],coat:[.18,.5,.55],skirt:[.16,.44,.5],scarfHead:[.92,.4,.28],pants:[.25,.22,.3],eye:[.85,.55,.2],lantern:1,belt:[.5,.32,.2],bag:[.55,.38,.24]}};
function mkNpc(id,look){const c=CHAR.make(look||LOOK[id]);return{id,c,x:0,z:0,y:0,h:0,ph:0,mv:0,run:0,path:null,pi:0,spot:-1,act:'idle',hid:0,blink:0,bt:2+Math.random()*3,talk:0,wait:0}}
function place(n,x,z,h){n.x=x;n.z=z;n.h=h??n.h;n.path=null;n.hid=0;n.y=gy(x,z)}
function astar(sx,sz,tx_,tz){const S2=2,W2=GW/S2|0,H2=GH/S2|0,ok=(i,j)=>i>=0&&j>=0&&i<W2&&j<H2&&G[(j*S2)*GW+i*S2]===1&&G[(j*S2+1)*GW+i*S2+1]===1;
 const a=floor(ix(sx)/S2),b=floor(iz(sz)/S2),c=floor(ix(tx_)/S2),d=floor(iz(tz)/S2);if(!ok(c,d))return null;const N=W2*H2,gs=new Float32Array(N).fill(1e9),from=new Int32Array(N).fill(-1),hp=[],hv=[];
 const push=(k,f)=>{hp.push(k);hv.push(f);let i=hp.length-1;while(i){const p=(i-1)>>1;if(hv[p]<=hv[i])break;[hp[p],hp[i]]=[hp[i],hp[p]];[hv[p],hv[i]]=[hv[i],hv[p]];i=p}};
 const pop=()=>{const k=hp[0],lk=hp.pop(),lv=hv.pop();if(hp.length){hp[0]=lk;hv[0]=lv;let i=0;for(;;){let l=2*i+1,r=l+1,m=i;if(l<hp.length&&hv[l]<hv[m])m=l;if(r<hp.length&&hv[r]<hv[m])m=r;if(m===i)break;[hp[m],hp[i]]=[hp[i],hp[m]];[hv[m],hv[i]]=[hv[i],hv[m]];i=m}}return k};
 const st=b*W2+a,en_=d*W2+c;gs[st]=0;push(st,0);let n=0;while(hp.length&&n++<60000){const k=pop();if(k===en_)break;const i=k%W2,j=(k-i)/W2;
  for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){if(!di&&!dj)continue;const I=i+di,J=j+dj;if(!ok(I,J)||(di&&dj&&(!ok(i+di,j)||!ok(i,j+dj))))continue;const q=J*W2+I,g=gs[k]+(di&&dj?1.414:1);if(g<gs[q]){gs[q]=g;from[q]=k;push(q,g+Math.hypot(I-c,J-d))}}}
 if(from[en_]<0&&st!==en_)return null;const p=[];for(let k=en_;k!==st&&k>=0;k=from[k]){const i=k%W2;p.push([GX0+(i*S2+1)*CS,GZ0+((k-i)/W2*S2+1)*CS])}p.reverse();p.push([tx_,tz]);
 const los=(A,B)=>{const L=Math.hypot(B[0]-A[0],B[1]-A[1]);for(let t=0;t<L;t+=.4){const x=lerp(A[0],B[0],t/L),z=lerp(A[1],B[1],t/L);if(!free(x,z,.25))return false}return true};
 const o=[[sx,sz]];for(let i=0;i<p.length;){let j=p.length-1;while(j>i&&!los(o[o.length-1],p[j]))j--;o.push(p[j]);i=j+1}o.shift();return o}
/* ---------- الحفظ: سؤالك وفانوسك يرافقانك بين العوالم ---------- */
const WORLDS={},FILES={giants:['story-giants.js','w-giants.js'],tower:['story-tower.js','w-tower.js'],isles:['story-isles.js','w-isles.js']};let W=null,SV=null,npcs=[],hero=null,tday=.7,clock=0,wet=0,scn='out';
const WS=()=>SV.w[W.id];
function migrate(o){if(!o)return null;if(o.v===2)return o;if(o.st)return{v:2,g:o.g||'m',cur:'harbor',q:o.q||[],qt:{},lantern:o.lantern||0,glider:0,w:{harbor:{st:o.st,f:o.f||{},t:o.t??.7,pos:o.pos}}};return null}
function keep(){if(!SV||!W)return;const s=WS();s.t=tday;if(scn==='out'&&hero&&!hero.air)s.pos=[hero.x,hero.z,hero.h];SV.cur=W.id;TALE.save(SV)}
function setSt(s){WS().st=s;keep();hud()}
const npc=id=>npcs.find(n=>n.id===id)||(W.extra&&W.extra(id));
function addQ(id,full){if(SV.q.includes(id))return;SV.q.push(id);const t=W.qtext&&W.qtext(id);SV.qt[id]=t||[full,full];TALE.say1([`${UI.got[0]} (${SV.q.length})`,`${UI.got[1]} (${SV.q.length})`]);keep();hud()}
/* ---------- الواجهة ---------- */
let el={},stick=null,drag=new Map,act=null,manual=0,keys={},pinch=0,flyHold=0;
const cam={yaw:PI,pitch:.36,dist:8,td:8,base:8,x:0,y:0,z:0};
const css=`#hb{position:fixed;inset:0;z-index:2}#hb[hidden]{display:none}
#hbIn{position:fixed;inset:0;touch-action:none;z-index:2}
#hbHud{position:fixed;z-index:4;top:64px;inset-inline:12px;display:flex;gap:10px;align-items:flex-start;pointer-events:none}
#hbObj{background:#fffdf6;color:#1a1630;border:3px solid #1a1630;border-radius:14px;padding:4px 12px;font:500 16px/1.45 var(--k);box-shadow:4px 4px 0 #1a163055;max-width:min(52vw,420px)}
#hbLan,#hbSea{pointer-events:auto;background:#1a1630;color:#ffd27a;border:2px solid #ffd27a;border-radius:14px;min-height:40px;padding:2px 12px;font:600 15px var(--k)}
#hbMap{margin-inline-start:auto;width:118px;height:118px;border:3px solid #1a1630;border-radius:50%;background:#2a6f8f;box-shadow:4px 4px 0 #1a163055}
#hbAct,#hbFly{position:fixed;z-index:4;inset-inline-end:18px;bottom:max(26px,env(safe-area-inset-bottom));min-height:64px;min-width:64px;padding:6px 22px;border-radius:32px;background:#ffb347;color:#1a1630;border:3px solid #1a1630;font:600 19px var(--k);box-shadow:4px 5px 0 #1a163066}
#hbFly{bottom:calc(max(26px,env(safe-area-inset-bottom)) + 78px);background:#8fd4e8;touch-action:none;user-select:none;-webkit-user-select:none}#hbFly.on{background:#fff;transform:scale(.96)}
#hbStick{position:fixed;z-index:3;width:120px;height:120px;margin:-60px 0 0 -60px;border-radius:50%;border:3px solid #fffdf6aa;background:#1a163033;pointer-events:none}
#hbStick i{position:absolute;left:35px;top:35px;width:50px;height:50px;border-radius:50%;background:#fffdf6;border:3px solid #1a1630}
#hbStick.run{border-color:#ffb347}#hbStick.run i{background:#ffb347}
#hbNames span{position:fixed;left:0;top:0;z-index:3;font:600 14px var(--k);color:#fffdf6;text-shadow:0 1px 0 #1a1630,0 0 6px #1a1630;white-space:nowrap;pointer-events:none}
#hbNames b{display:block;margin:0 auto 2px;width:30px;height:30px;line-height:28px;text-align:center;border-radius:50%;background:#ffd23f;color:#1a1630;border:3px solid #1a1630;font:700 18px var(--k);animation:hop 1.2s ease-in-out infinite}
@keyframes hop{50%{transform:translateY(-5px)}}
#hbStart,#hbSeaMap{position:fixed;z-index:5;inset:0;display:flex;align-items:center;justify-content:center;padding:20px;background:radial-gradient(circle at 50% 40%,#2a3f7acc,#0a0c1ccc)}
#hbStart>div,#hbSeaMap>div{background:#fffdf6;color:#1a1630;border:3px solid #1a1630;border-radius:24px;padding:24px;max-width:460px;width:100%;text-align:center;box-shadow:6px 7px 0 #1a163066}
#hbStart h2,#hbSeaMap h2{font:600 30px/1.2 var(--k);margin:0 0 6px}#hbStart p{margin:0 0 16px}
#hbStart .row,#hbSeaMap .row{justify-content:center}#hbStart button,#hbSeaMap button{background:#1a1630;color:#fffdf6;border:0;min-height:50px}#hbStart button.alt,#hbSeaMap button.alt{background:#ffb347;color:#1a1630}
#hbSeaMap svg{width:100%;height:auto;border-radius:16px;border:3px solid #1a1630;background:#2a6f8f;margin:6px 0 12px}
#hbSeaMap .isl{display:flex;flex-direction:column;gap:8px;text-align:start}#hbSeaMap .isl button{text-align:start;min-height:48px;border-radius:14px}#hbSeaMap .isl button[disabled]{opacity:.45;cursor:default}
#hbFade{position:fixed;inset:0;z-index:6;background:#000;opacity:0;pointer-events:none;transition:opacity .35s}
#hbList{position:fixed;z-index:6;top:112px;inset-inline-start:12px;max-width:min(420px,86vw);background:#1a1630f0;color:#fffdf6;border:2px solid #ffd27a;border-radius:16px;padding:10px 16px;font-size:18px;max-height:60vh;overflow:auto}
#hbList ol{margin:4px 0;padding-inline-start:22px}
body[data-m=harbor] #hud,body[data-m=harbor] #say{display:none}body[data-m=harbor] header{background:linear-gradient(#0b0f24d0,#0b0f2400)}`;
function buildUI(){const E=TALE.el;document.head.append(E('style',{},css));
 el.obj=E('div',{id:'hbObj',role:'status'});el.lan=E('button',{id:'hbLan',onclick:()=>{el.list.hidden=!el.list.hidden;listQ()}});el.sea=E('button',{id:'hbSea',hidden:'',onclick:()=>seaMap()},'🧭');el.map=E('canvas',{id:'hbMap',width:236,height:236,'aria-hidden':'true'});
 el.hud=E('div',{id:'hbHud'},el.obj,el.lan,el.sea,el.map);el.act=E('button',{id:'hbAct',hidden:'',onclick:()=>act&&act.go()});
 el.fly=E('button',{id:'hbFly',hidden:''});el.fly.onpointerdown=e=>{e.preventDefault();flyHold=1;el.fly.classList.add('on')};el.fly.onpointerup=el.fly.onpointercancel=el.fly.onpointerleave=()=>{flyHold=0;el.fly.classList.remove('on')};
 el.stick=E('div',{id:'hbStick',hidden:''},E('i'));el.names=E('div',{id:'hbNames'});
 el.inp=E('div',{id:'hbIn'});el.fade=E('div',{id:'hbFade'});el.list=E('div',{id:'hbList',hidden:'',onclick:()=>el.list.hidden=true});el.start=E('div',{id:'hbStart',hidden:''});el.seaMap=E('div',{id:'hbSeaMap',hidden:''});
 el.root=E('div',{id:'hb',hidden:''},el.inp,el.hud,el.act,el.fly,el.stick,el.names,el.list,el.start,el.seaMap,el.fade);document.body.append(el.root);inputs()}
function listQ(){const E=TALE.el;el.list.replaceChildren(E('b',{},tx(UI.qs(SV.q.length))),E('ol',{},...SV.q.map(k=>E('li',{},tx(SV.qt[k]||(W.qtext&&W.qtext(k))||['…','…'])))))}
function hud(){if(!el.obj||!SV||!W)return;const ob=W.obj();el.obj.textContent=ob?tx(ob):'';el.lan.hidden=!SV.lantern;el.lan.textContent='🏮 '+SV.q.length;el.lan.setAttribute('aria-label',tx(UI.qs(SV.q.length)));
 el.sea.hidden=!SV.travel;el.sea.setAttribute('aria-label',tx(UI.seaMap));el.fly.textContent=tx(UI.fly);if(!el.list.hidden)listQ()}
function fade(f){el.fade.style.opacity=1;setTimeout(()=>{f();setTimeout(()=>el.fade.style.opacity=0,60)},env.calm?0:380)}
/* ---------- الإدخال ---------- */
function inputs(){const I=el.inp;
 I.onpointerdown=e=>{I.setPointerCapture(e.pointerId);if(TALE.busy()){document.getElementById('dlg').click();return}const Wd=innerWidth,Hd=innerHeight;
  if(!stick&&e.clientX<Wd*.46&&e.clientY>Hd*.3&&scn!=='cine'){stick={id:e.pointerId,x:e.clientX,y:e.clientY,jx:0,jy:0,run:0};el.stick.hidden=false;el.stick.style.left=e.clientX+'px';el.stick.style.top=e.clientY+'px';return}
  drag.set(e.pointerId,{x:e.clientX,y:e.clientY,t:performance.now(),m:0});pinch=0};
 I.onpointermove=e=>{if(stick&&e.pointerId===stick.id){let dx=e.clientX-stick.x,dy=e.clientY-stick.y;const d=Math.hypot(dx,dy),R=55;if(d>R){dx*=R/d;dy*=R/d}stick.jx=dx/R;stick.jy=dy/R;stick.run=d>R*1.25?1:0;el.stick.firstChild.style.transform=`translate(${dx}px,${dy}px)`;el.stick.classList.toggle('run',!!stick.run);return}
  const p=drag.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;p.m+=abs(dx)+abs(dy);
  if(drag.size===2){const[a,b]=[...drag.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch)cam.base=cl(cam.base*pinch/d,3,18);pinch=d;return}
  cam.yaw-=dx*.0065;cam.pitch=cl(cam.pitch+dy*.0045,.04,1.1);manual=performance.now()};
 I.onpointerup=I.onpointercancel=e=>{if(stick&&e.pointerId===stick.id){stick=null;el.stick.hidden=true;el.stick.firstChild.style.transform='';return}const p=drag.get(e.pointerId);drag.delete(e.pointerId);pinch=0;if(e.type==='pointerup'&&p&&p.m<10&&performance.now()-p.t<400)tap(e.clientX,e.clientY)};
 I.addEventListener('wheel',e=>{e.preventDefault();cam.base=cl(cam.base*Math.exp(cl(e.deltaY,-120,120)*.002),3,18)},{passive:false});
 addEventListener('keydown',e=>{if(!on||e.target.matches('input'))return;keys[e.code]=1;if(e.code==='Space'&&!TALE.busy())e.preventDefault();if((e.code==='KeyE'||e.key==='Enter')&&!TALE.busy()&&act){e.preventDefault();act.go()}});addEventListener('keyup',e=>delete keys[e.code]);addEventListener('blur',()=>{keys={};flyHold=0})}
let VP,V3;
function proj(p){const m=VP,w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];if(w<=.05)return null;return[((m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12])/w*.5+.5)*innerWidth,(.5-(m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13])/w*.5)*innerHeight,w]}
function vis(){return scn==='in'?(W.insiders?W.insiders():[]):npcs.filter(n=>!n.hid)}
function tap(x,y){if(TALE.busy()||scn==='cine'||hero.air)return;let best=null,bd=60;for(const n of vis()){const q=proj([n.x,n.y+1.3*n.c.h,n.z]);if(!q)continue;const d=Math.hypot(q[0]-x,q[1]-y);if(d<bd){bd=d;best=n}}
 if(best){if(Math.hypot(best.x-hero.x,best.z-hero.z)<3.2)talk(best.id);else hero.goal=[best.x,best.z,best]}}
/* ---------- الحوار ---------- */
const COLORS={you:'#8fd4e8',sys:'#d6f0e6'};
function run(nodes,o={}){const n=o.who&&npc(o.who);if(n){if(Math.hypot(n.x-hero.x,n.z-hero.z)>6&&!o.far&&scn==='out'){const a=hero.h+.9;place(n,hero.x+sin(a)*1.8,hero.z+cos(a)*1.8)}n.talk=1;hero.talkTo=n}
 TALE.talk(nodes,{dict:o.dict||W.dict||{},flags:WS().f,color:s=>(W.colors&&W.colors[s])||COLORS[s]||'#ffb347',fx:k=>fx(k),q:(id,full)=>addQ(id,full),chose:o.chose,done:()=>{if(n){n.talk=0}hero.talkTo=null;keep();hud();o.done&&o.done()}})}
function talk(id){if(TALE.busy())return;if(W.talk&&W.talk(id))return;const ch=W.chat&&W.chat[id];if(ch)run(ch.map(l=>[id,...l]),{who:id})}
function fx(k){if(k==='lantern'){SV.lantern=1;hud()}else if(k==='glider'){SV.glider=1;hud();TALE.say1(UI.gotWing,5200)}else if(k==='travel'){SV.travel=1;openI('giants');hud()}else if(k.startsWith('f:'))WS().f[k.slice(2)]=1;else if(k.startsWith('open:'))openI(k.slice(5));else W.fx&&W.fx(k)}
function openI(id){SV.open=SV.open||[];if(!SV.open.includes(id))SV.open.push(id);keep()}
function nearest(){if(TALE.busy()||scn==='cine'||hero.air)return null;const d=(x,z)=>Math.hypot(x-hero.x,z-hero.z);let b=null,bd=2.6;for(const n of vis()){const q=d(n.x,n.z);if(q<bd){bd=q;b=n}}
 const s=W.near&&W.near(d,bd);if(s)return s.none?null:s;if(b){const id=b.id;return{t:UI.talk,go:()=>talk(id)}}return null}
/* ---------- الحركة والطيران ---------- */
function moveHero(dt){let mx=0,mz=0,run_=0;if(stick){mx=stick.jx;mz=stick.jy;run_=stick.run}
 const kx=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0),kz=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0);if(kx||kz){mx=kx;mz=kz;run_=keys.ShiftLeft||keys.ShiftRight?1:0;const l=Math.hypot(mx,mz);mx/=l;mz/=l}
 const busy=TALE.busy()||scn==='cine'||scn==='sail';if(busy){mx=mz=0}
 const c=cos(cam.yaw),s=sin(cam.yaw);let vx=c*mx+s*mz,vz=-s*mx+c*mz;const m=Math.hypot(vx,vz);
 if(hero.goal&&!m&&!busy){const g=hero.goal,dx=g[0]-hero.x,dz=g[1]-hero.z,d=Math.hypot(dx,dz);if(d<2.2){hero.goal=null;if(g[2])talk(g[2].id)}else{vx=dx/d;vz=dz/d}}else if(m)hero.goal=null;
 const mm=Math.hypot(vx,vz),up=!busy&&(flyHold||keys.Space)&&SV.glider&&scn==='out'&&(!W.noFly||!W.noFly());
 if(hero.air){// الطيران: اضغط «طِر» لتصعد، واتركه لتنزلق نازلًا
  hero.vy=lerp(hero.vy,up&&hero.st>0?3.4:-1.9,min(1,dt*(up?3:1.6)));if(up)hero.st=max(0,hero.st-dt);else hero.st=min(4.5,hero.st+dt*.35);
  const sp=6.5+run_*3;if(mm){hero.x+=vx/mm*sp*dt;hero.z+=vz/mm*sp*dt;const th=Math.atan2(vx,vz);hero.h+=Math.atan2(sin(th-hero.h),cos(th-hero.h))*min(1,dt*4)}else{hero.x+=sin(hero.h)*2.4*dt;hero.z+=cos(hero.h)*2.4*dt}
  hero.x=cl(hero.x,GX0+4,GX0+GW*CS-4);hero.z=cl(hero.z,GZ0+4,GZ0+GH*CS-4);hero.y=min(hero.y+hero.vy*dt,(W.ceil||90));hero.mv=lerp(hero.mv,.25,dt*4);hero.run=0;
  const k=cell(hero.x,hero.z),t=W.top?W.top(hero.x,hero.z,k):(k===2?gy(hero.x,hero.z)+12:gy(hero.x,hero.z));
  if(hero.y<=t+.02){if(k===1&&free(hero.x,hero.z,.25)){hero.air=0;hero.y=gy(hero.x,hero.z);hero.vy=0}else if(k===0&&t<=.5){fade(()=>{hero.air=0;place(hero,hero.safe[0],hero.safe[1]);cam.snap=1});TALE.say1(UI.splash,3000);hero.y=t+.1;hero.vy=0}else{hero.y=t+.05;hero.vy=max(hero.vy,.6)}}
  return}
 if(up&&!hero.jt){hero.air=1;hero.vy=4.6;hero.st=hero.st??4.5;hero.y+=.1;hero.goal=null;return}
 hero.mv=lerp(hero.mv,mm?1:0,min(1,dt*8));hero.run=lerp(hero.run,run_&&mm?1:0,min(1,dt*5));
 if(mm){const sp=(2.4+hero.run*3.4)*min(1,mm),nx=hero.x+vx/mm*sp*dt,nz=hero.z+vz/mm*sp*dt,ok=(x,z)=>scn==='in'?W.inRoom(x,z):scn==='top'?true:free(x,z);
  if(ok(nx,hero.z))hero.x=nx;if(ok(hero.x,nz))hero.z=nz;const th=Math.atan2(vx,vz);hero.h+=Math.atan2(sin(th-hero.h),cos(th-hero.h))*min(1,dt*10);hero.ph+=dt*sp*2.6}
 if(scn==='top'&&W.constrain)W.constrain(hero);else hero.y=scn==='in'?(W.inY||0):gy(hero.x,hero.z);if(scn==='out'&&free(hero.x,hero.z,.4))hero.safe=[hero.x,hero.z];
 if(hero.talkTo){const n=hero.talkTo,th=Math.atan2(n.x-hero.x,n.z-hero.z);hero.h+=Math.atan2(sin(th-hero.h),cos(th-hero.h))*min(1,dt*6)}}
/* ---------- السكان ---------- */
function spotOf(n){const L=W.DAY[n.id];if(!L)return null;for(let i=0;i<L.length;i++){const[a,b]=L[i];if(a<b?tday>=a&&tday<b:tday>=a||tday<b)return i}return 0}
function liveNpc(n,dt){if(W.npcPre&&W.npcPre(n,dt))return;n.bt-=dt;if(n.bt<0){n.blink=.13;n.bt=2+Math.random()*4}n.blink=max(0,n.blink-dt);
 if(n.talk){const th=Math.atan2(hero.x-n.x,hero.z-n.z);n.h+=Math.atan2(sin(th-n.h),cos(th-n.h))*min(1,dt*5);n.mv=lerp(n.mv,0,min(1,dt*8));return}
 let o=W.story?W.story(n):null,tgt;if(!o&&!W.DAY[n.id]){n.mv=lerp(n.mv,0,min(1,dt*6));return}
 if(o==='follow'){const d=Math.hypot(hero.x-n.x,hero.z-n.z);n.rt=(n.rt||0)-dt;if(d>30){const a=hero.h+PI;place(n,hero.x+sin(a)*2,hero.z+cos(a)*2,hero.h)}else if(d>6){if(n.rt<=0||!n.path){n.rt=1.2;n.path=astar(n.x,n.z,hero.x,hero.z);n.pi=0}n.act='walk'}else if(d>2.4){const dx=hero.x-n.x,dz=hero.z-n.z;n.path=[[hero.x-dx/d*1.8,hero.z-dz/d*1.8]];n.pi=0;n.act='walk'}else{n.path=null;n.act='idle'}n.hid=0}
 else{let key;if(o){tgt=o;key='s'+o.join()}else{const i=spotOf(n),s=W.DAY[n.id][i];tgt=[s[2],s[3],s[4],s[5]];key=i}
  if(n.spot!==key){n.spot=key;n.act=tgt[3];n.face=tgt[2];if(W.roam&&W.roam[tgt[3]]){n.path=null;n.wait=0}else{n.path=astar(n.x,n.z,tgt[0],tgt[1]);n.pi=0;if(!n.path){n.x=tgt[0];n.z=tgt[1]}}}
  if(!n.path&&n.wait<=0&&W.roam&&W.roam[n.act])W.roam[n.act](n)}
 n.wait-=dt;if(n.path&&n.pi<n.path.length){const p=n.path[n.pi],dx=p[0]-n.x,dz=p[1]-n.z,d=Math.hypot(dx,dz),sp=n.act==='play'?3.2:o==='follow'?(hero.run>.5?5.6:2.8):1.35;
  if(d<.2){n.pi++;if(n.pi>=n.path.length)n.path=null}else{const th=Math.atan2(dx,dz);n.h+=Math.atan2(sin(th-n.h),cos(th-n.h))*min(1,dt*7);const k=min(d,sp*dt);n.x+=dx/d*k;n.z+=dz/d*k;n.mv=lerp(n.mv,1,min(1,dt*6));n.run=sp>3?1:0;n.ph+=dt*sp*2.6}}
 else{n.mv=lerp(n.mv,0,min(1,dt*6));n.run=0;if(n.face!=null&&o!=='follow'&&n.act!=='play')n.h+=Math.atan2(sin(n.face-n.h),cos(n.face-n.h))*min(1,dt*3);if(n.act==='home')n.hid=1}
 if(n.act!=='home')n.hid=0;n.y=gy(n.x,n.z);W.npcPost&&W.npcPost(n)}
/* ---------- الألوان والضوء ---------- */
function sunDirs(){const a=(tday-.25)*TAU,sun=norm([cos(a)*.75,sin(a),.42]),moon=norm([-cos(a)*.6,-sin(a)*.9+.25,-.35]),k=ss(-.12,.1,sun[1]);
 const Ls=norm([sun[0],max(sun[1],.14),sun[2]]),Lm=norm([moon[0],max(moon[1],.35),moon[2]]);return{sun,moon,L:norm(mixc(Lm,Ls,k))}}
/* ---------- الرسم ---------- */
const FOV=.9;
function camera(Wd,Hd,tgt,dist,eyeOverride){const cp=cos(cam.pitch);let e=eyeOverride||[tgt[0]+sin(cam.yaw)*cp*dist,tgt[1]+sin(cam.pitch)*dist,tgt[2]+cos(cam.yaw)*cp*dist];
 if(cam.shake>0){const k=cam.shake*.35;e=[e[0]+sin(clock*37)*k,e[1]+sin(clock*29+1)*k,e[2]+sin(clock*41+2)*k];cam.shake=max(0,cam.shake-.016)}if(scn==='in'&&W.camClamp&&!eyeOverride)W.camClamp(e);else if(scn==='out'&&!eyeOverride)e[1]=max(e[1],gy(e[0],e[2])+.6,.6);const v=look(e,cam.look||tgt),a=Wd/Hd,sh=eyeOverride?0:.08;VP=mul(persp(FOV,a,.15,2400,sh),v);V3={eye:e,R:[v[0],v[4],v[8]],U:[v[1],v[5],v[9]],F:[-v[2],-v[6],-v[10]],k:[Math.tan(FOV/2)*a,Math.tan(FOV/2)],sh}}
function camDist(t,d){if(scn!=='out')return d;const dx=sin(cam.yaw)*cos(cam.pitch),dz=cos(cam.yaw)*cos(cam.pitch);for(let s=.8;s<d;s+=.4)if(cell(t[0]+dx*s,t[2]+dz*s)===2&&t[1]+sin(cam.pitch)*s<gy(t[0]+dx*s,t[2]+dz*s)+9)return max(1.6,s-.6);return d}
function glows(fr,A,extra=[]){const v=[],e=V3.eye;if(scn==='out')for(const l of lamps)if(l.on){const d=norm(sub(e,l.p)),q=add(l.p,d,.5);v.push(...q,1,.8,.45,2.2,l.p[0]*.13)}
 const x=extra.slice();if(SV.lantern&&SV.q.length&&scn!=='cine'&&scn!=='sail'&&hero.lan)x.push(...hero.lan,1,.8,.4,.35+min(SV.q.length,14)*.08,.3);if(!v.length&&!x.length)return;
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);const px=innerHeight*env.dpr/(2*Math.tan(FOV/2)),U={M:I4(),VP,S:1,px,t:clock,A,dr:0,mx:140*env.dpr,eye:[0,0,0]};
 if(v.length){if(glowB)gl.deleteBuffer(glowB.b);glowB=buf('pt',v);use('pt',U);draw(glowB)}if(x.length){const b=buf('pt',x);use('pt',{...U,A:1});draw(b);gl.deleteBuffer(b.b)}gl.depthMask(true);gl.disable(gl.BLEND)}
function chars(fr,list,withHero=true){for(const n of withHero?list.concat([hero]):list){const b=CHAR.pose({mv:n.mv,run:n.run||0,ph:n.ph,t:clock+(n.seed||0),blink:n.blink>0,nod:n.talk||n===hero&&n.talkTo,hold:n.act==='fish',bow:n.act==='sit'?.15:n.act==='work'?.25:0,armsUp:n===hero&&hero.air?1.25:0});
  if(n===hero&&!SV.lantern)b.fill(0,144,160);const M=trs([n.x,n.y,n.z],n.h,n.c.h);if(n===hero){const B=b.subarray(144,160),W4=mul(M,B),p=[-.25,.35,.05];hero.lan=[W4[0]*p[0]+W4[4]*p[1]+W4[8]*p[2]+W4[12],W4[1]*p[0]+W4[5]*p[1]+W4[9]*p[2]+W4[13],W4[2]*p[0]+W4[6]*p[1]+W4[10]*p[2]+W4[14]]}
  TOON.mesh(n.c.m,M,fr,b,.0019);if(n===hero&&hero.air){if(!wingB)wingB=wingMesh();TOON.mesh(wingB,trs([n.x,n.y+1.85,n.z],n.h,1,-.12+hero.vy*.03,sin(clock*3)*.06),fr,null,.002)}}}
function frameData(dt){const{sun,moon,L}=sunDirs();let P=palette(W.keys,tday);
 if(wet>0){const gr=mixc(P.fog,[.42,.46,.55],.5);for(const k of['top','mid','hor','fog','cloC'])P[k]=mixc(P[k],k==='cloC'?[.7,.72,.78]:gr,wet*.55);P.sun=mixc(P.sun,P.sky,wet*.6)}return{P,L,moon,sun}}
function outdoor(fr,o={}){TOON.scene(fr);use('tn',TOON.uni(fr));const e=V3.eye,Fv=V3.F,D=W.drawDist||260,CM=W.chunkM?W.chunkM():null;
 for(const c of W.data.chunks){const dx=c.c[0]-e[0],dy=c.c[1]-e[1],dz=c.c[2]-e[2],d=Math.hypot(dx,dy,dz);if(d-c.r>D||(dx*Fv[0]+dy*Fv[1]+dz*Fv[2])<-c.r)continue;TOON.mesh(c.m,CM||I4(),fr,null,d-c.r>75?0:.0024)}
 gl.disable(gl.CULL_FACE);set({M:I4(),ow:0,sk:0});if(W.data.sea)draw(W.data.sea);if(W.data.far){set({fd:W.farFd||.0021});draw(W.data.far);set({fd:fr.fd})}
 W.drawOut&&W.drawOut(fr,o);if(!o.noChars)chars(fr,npcs.filter(n=>!n.hid&&Math.hypot(n.x-e[0],n.z-e[2])<110),!o.noHero)}
function render(dt){const Wd=innerWidth,Hd=innerHeight,{P,L,moon}=frameData(dt);
 if(scn==='cine'||scn==='sail'){const c=scn==='sail'?sailCam(dt):W.cine(dt);camera(Wd,Hd,c.t,0,c.e);const fr={VP,V3,P,L,moon,t:clock,wet:0,fd:W.fd||.0068};
  if(scn==='sail'){TOON.scene(fr);use('tn',TOON.uni(fr));gl.disable(gl.CULL_FACE);set({M:I4(),ow:0,sk:0});draw(W.data.sea);set({fd:.0016});if(W.data.far)draw(W.data.far);set({fd:fr.fd});TOON.mesh(shipB,trs([0,sin(clock*1.2)*.15,sail.z],0,1,sin(clock*.8)*.02,sin(clock*1.1)*.04),fr);glows(fr,P.night*.9+.1)}
  else{outdoor(fr,{noHero:1,noChars:W.cineNoChars&&W.cineNoChars()});glows(fr,P.night*.9+.1,W.glows?W.glows():[])}return}
 const head=[hero.x,hero.y+1.25,hero.z];let tgt=head;cam.td=scn==='in'?min(cam.base,5.2):scn==='top'?6.5:cam.base+(hero.air?4:0);
 if(hero.talkTo&&scn!=='top'){const n=hero.talkTo,th=Math.atan2(n.x-hero.x,n.z-hero.z),want=th+PI-.8;tgt=mixc(head,[n.x,n.y+1.2*n.c.h,n.z],.5);cam.td=4.8;cam.yaw+=Math.atan2(sin(want-cam.yaw),cos(want-cam.yaw))*min(1,dt*3);cam.pitch=lerp(cam.pitch,.14,min(1,dt*3))}
 const f=cam.snap?1:1-Math.exp(-dt*6);if(cam.snap){cam.snap=0;cam.dist=cam.td;cam.x=tgt[0];cam.y=tgt[1];cam.z=tgt[2]}cam.x=lerp(cam.x,tgt[0],f);cam.y=lerp(cam.y,tgt[1],f);cam.z=lerp(cam.z,tgt[2],f);cam.dist=lerp(cam.dist,camDist([cam.x,cam.y,cam.z],cam.td),1-Math.exp(-dt*4));
 if((hero.mv>.5||hero.air)&&performance.now()-manual>1600&&scn==='out'&&!hero.talkTo){const want=hero.h+PI;cam.yaw+=Math.atan2(sin(want-cam.yaw),cos(want-cam.yaw))*min(1,dt*(hero.air?1.6:.9))}
 if(scn==='in'&&W.inCam){const c=W.inCam(hero,dt);cam.look=c.t;camera(Wd,Hd,c.t,0,c.e);cam.look=null}else camera(Wd,Hd,[cam.x,cam.y,cam.z],cam.dist);const fr={VP,V3,P,L,moon,t:clock,wet,fd:W.fd||.0072,cov:wet};
 if(scn==='in'){W.drawIn(fr);return}outdoor(fr);glows(fr,P.night*.9+.1,W.glows?W.glows():[]);TOON.rain(fr,wet)}
/* ---------- السفر بين الجزر ---------- */
let shipB=null;const sail={z:0,t:0,to:null,ready:0};
function sailCam(dt){sail.t+=dt;sail.z+=dt*9;const z=sail.z;return{e:[-14+sin(sail.t*.15)*6,7+sin(sail.t*.3),z-22],t:[0,3,z+6]}}
const ISL=[['harbor',[150,120]],['giants',[62,52]],['tower',[252,62]],['isles',[232,168]]];
function seaMap(){if(TALE.busy())return;const E=TALE.el,ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 300 210');
 const mk=(t,a)=>{const e=document.createElementNS(ns,t);for(const k in a)e.setAttribute(k,a[k]);svg.append(e);return e};
 for(let i=0;i<26;i++)mk('path',{d:`M${(i*53)%300} ${(i*37)%210}q6 -4 12 0t12 0`,stroke:'#ffffff55',fill:'none','stroke-width':1.5});
 const open=id=>id==='harbor'||(SV.open||[]).includes(id);
 for(const[id,[x,y]]of ISL){const o=open(id);mk('ellipse',{cx:x,cy:y,rx:24,ry:13,fill:o?'#e9d7b0':'#9ab0c0',stroke:'#1a1630','stroke-width':3});if(id==='giants'){mk('ellipse',{cx:x-6,cy:y-6,rx:14,ry:7,fill:'#7f8fa8',stroke:'#1a1630','stroke-width':2});mk('circle',{cx:x+9,cy:y-8,r:5,fill:'#7f8fa8',stroke:'#1a1630','stroke-width':2})}
  if(id==='harbor'){mk('rect',{x:x+12,y:y-24,width:5,height:16,fill:'#c0473a',stroke:'#1a1630','stroke-width':2})}if(id==='tower')mk('rect',{x:x-4,y:y-34,width:8,height:30,fill:'#c9def0',stroke:'#1a1630','stroke-width':2});
  if(W.id===id)mk('circle',{cx:x,cy:y,r:6,fill:'#ff8a3d',stroke:'#1a1630','stroke-width':2})}
 const btn=([id])=>{const o=open(id),here=W.id===id,b=E('button',{onclick:()=>{if(o&&!here){el.seaMap.hidden=true;travel(id)}}},tx(UI.isl[id])+(here?' · '+tx(UI.here):o?'':' · '+tx(UI.soon)));if(!o||here)b.disabled=true;return b};
 el.seaMap.replaceChildren(E('div',{},E('h2',{},tx(UI.seaMap)),svg,E('div',{cls:'isl'},...ISL.map(btn),E('button',{cls:'alt',onclick:()=>el.seaMap.hidden=true},tx(UI.close)))));el.seaMap.hidden=false}
function load(id){if(WORLDS[id])return Promise.resolve();const f=FILES[id]||[];return f.reduce((p,s)=>p.then(()=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=s+'?v=2';e.onload=ok;e.onerror=no;document.head.append(e)})),Promise.resolve())}
function travel(id){keep();TALE.hide();if(!shipB)shipB=shipMesh();sail.z=0;sail.t=0;sail.to=id;sail.ready=0;fade(()=>{scn='sail';cam.look=null});
 load(id).then(()=>{sail.ready=1}).catch(e=>{console.error(e);sail.ready=-1});
 TALE.cineRun(UI.sailing,env.calm?2:3.2,()=>{const go=()=>{if(sail.ready===0)return setTimeout(go,150);if(sail.ready<0){scn='out';return}fade(()=>{enterWorld(id,true)})};go()})}
/* ---------- تبديل العوالم ---------- */
function swap(){const d=W.data;({GX0,GZ0,CS,GW,GH,G}=d.grid);gy=W.gy;lamps=d.lamps;npcs=d.npcs}
function buildWorld(){const g=W.grid;W.data={grid:{GX0:g[0],GZ0:g[1],CS:g[2],GW:g[3],GH:g[4],G:new Uint8Array(g[3]*g[4])},lamps:[],npcs:[]};swap();CH=new Map;W.build(K);W.data.chunks=seal();
 W.data.mapImg=mapFrom(W.mapCol||[[42,111,143],[233,215,176],[160,104,78],[201,176,138]]);W.data.npcs=Object.keys(W.DAY).map(id=>mkNpc(id,W.LOOK[id]));W.data.npcs.forEach((n,i)=>n.seed=i*7.3);W.init&&W.init(K);swap()}
function enterWorld(id,arrive){W=WORLDS[id];if(!W.data)buildWorld();else swap();SV.cur=id;if(!SV.w[id])SV.w[id]=W.fresh();const s=WS();s.f=s.f||{};tday=s.t??.7;hero.air=0;
 for(const n of npcs){n.spot=-1;n.talk=0;const i=spotOf(n),sp=W.DAY[n.id][i],o=W.story?W.story(n):null;const p=o&&o!=='follow'?o:o==='follow'?(W.followStart||[hero.x,hero.z]):[sp[2],sp[3]];place(n,p[0],p[1],sp?sp[4]:0)}
 W.enter&&W.enter(arrive);scn='out';const p=arrive&&W.dock?W.dock:s.pos||W.start;place(hero,p[0],p[1],p[2]);if(!free(hero.x,hero.z))place(hero,...W.start);hero.safe=[hero.x,hero.z];cam.yaw=hero.h+PI;cam.look=null;cam.snap=1;
 if(arrive&&W.arrive)W.arrive();keep();hud()}
/* ---------- الإطار ---------- */
let saveT=0,mapT=0,pool=[];
function labels(){const out=[];if(scn==='out'||scn==='in')for(const n of vis()){const d=Math.hypot(n.x-hero.x,n.z-hero.z),q=W.marker?W.marker(n):false;if(d>(q?40:7)||TALE.busy())continue;const p=proj([n.x,n.y+1.62*n.c.h,n.z]);if(p)out.push([p,q,n])}
 while(pool.length<out.length){const s=document.createElement('span');el.names.append(s);pool.push(s)}
 pool.forEach((s,i)=>{const o=out[i];if(!o){s.hidden=true;return}s.hidden=false;const[p,q,n]=o,nm=tx(TALES.people[n.id]||['','']);if(s._k!==nm+q){s._k=nm+q;s.replaceChildren(...(q?[Object.assign(document.createElement('b'),{textContent:'?'})]:[]),Math.hypot(n.x-hero.x,n.z-hero.z)<7?nm:'')}
  s.style.transform=`translate(calc(${p[0]|0}px - 50%),calc(${p[1]|0}px - 100%))`})}
function minimap(){const g=el.map.getContext('2d'),img=W.data.mapImg,s=2;g.save();g.clearRect(0,0,236,236);g.beginPath();g.arc(118,118,116,0,TAU);g.clip();g.fillStyle='#2a6f8f';g.fillRect(0,0,236,236);
 const cx=(hero.x-GX0)/s,cz=(hero.z-GZ0)/s,sc=W.mapScale||2.2;g.imageSmoothingEnabled=false;g.translate(118,118);g.scale(sc,sc);g.translate(-cx,-cz);g.drawImage(img,0,0);
 const dot=(x,z,c,r)=>{g.fillStyle=c;g.beginPath();g.arc((x-GX0)/s,(z-GZ0)/s,r,0,TAU);g.fill()};
 for(const n of npcs)if(!n.hid){const q=W.marker&&W.marker(n);dot(n.x,n.z,q?'#ffd23f':'#fffdf6',q?2.2:1.1)}const goal=W.goal&&W.goal();if(goal)dot(goal[0],goal[1],'#ff5a5a',2.6);g.restore();
 g.save();g.translate(118,118);g.rotate(-hero.h+PI);g.fillStyle='#ff8a3d';g.strokeStyle='#1a1630';g.lineWidth=2.5;g.beginPath();g.moveTo(0,-11);g.lineTo(7,8);g.lineTo(0,4);g.lineTo(-7,8);g.closePath();g.fill();g.stroke();g.restore()}
function frame(dt){if(!on)return;clock+=dt;const free_=!TALE.busy()&&scn!=='cine'&&scn!=='sail'&&el.start.hidden;
 if(free_&&(!W.timeFlows||W.timeFlows()))tday=(tday+dt/480)%1;wet=lerp(wet,W.wet?W.wet():0,min(1,dt*.5));
 if(scn!=='cine'&&scn!=='sail'){moveHero(dt);for(const n of npcs)liveNpc(n,dt);if(scn==='in'&&W.insiders)for(const n of W.insiders())liveNpc(n,dt)}W.tick&&W.tick(dt);
 render(dt);labels();act=nearest();el.act.hidden=!act;if(act){const t=tx(act.t);if(el.act.textContent!==t)el.act.textContent=t}
 el.fly.hidden=!(SV.glider&&scn==='out'&&!TALE.busy()&&(!W.noFly||!W.noFly()));
 if((mapT+=dt)>.1){mapT=0;if(scn==='out')minimap()}el.map.hidden=scn!=='out';el.hud.hidden=scn==='cine'||scn==='sail';if((saveT+=dt)>20){saveT=0;if(WS().st!=='intro')keep()}}
/* ---------- البدء ---------- */
function startMenu(){const E=TALE.el,s=migrate(TALE.load());el.start.hidden=false;const box=E('div',{},E('h2',{},tx(s&&s.cur&&s.cur!=='harbor'?UI.title:WORLDS.harbor.title())));
 const pickG=()=>{box.replaceChildren(E('h2',{},tx(UI.pick)),E('div',{cls:'row'},...['m','f'].map(g=>E('button',{onclick:()=>{SV={v:2,g,cur:'harbor',q:[],qt:{},lantern:0,glider:0,w:{}};TALE.gender=g;begin(true)}},tx(UI[g])))))};
 if(s&&s.w&&s.w[s.cur||'harbor']&&s.w[s.cur||'harbor'].st!=='intro'){box.append(E('div',{cls:'row'},E('button',{onclick:()=>{SV=s;SV.qt=SV.qt||{};TALE.gender=SV.g;begin(false)}},tx(UI.cont)),E('button',{cls:'alt',onclick:()=>{TALE.wipe();pickG()}},tx(UI.restart))))}else pickG();
 box.append(E('p',{cls:'dim',style:'margin:14px 0 0;font-size:16px'},tx(UI.help)));el.start.replaceChildren(box)}
function begin(isNew){el.start.hidden=true;hero=Object.assign(mkNpc(SV.g),{id:'you',air:0,vy:0,st:4.5});const id=SV.cur||'harbor';
 const go=()=>{W=WORLDS[id];if(!W.data)buildWorld();swap();if(!SV.w[id])SV.w[id]=W.fresh();if(isNew&&W.intro){W.intro()}else enterWorld(id,false);hud()};
 if(WORLDS[id])go();else{el.fade.style.opacity=1;load(id).then(()=>{el.fade.style.opacity=0;go()}).catch(()=>{SV.cur='harbor';el.fade.style.opacity=0;begin(false)})}}
function enter(e){env=e;TALE.init(e);if(built&&SV){on=true;el.root.hidden=false;relang();return}if(!built){buildUI();built=true}
 on=true;el.root.hidden=false;SV=null;W=WORLDS.harbor;if(!W.data)buildWorld();hero=hero||Object.assign(mkNpc('m'),{id:'you'});startMenu();relang()}
function ui(v){on=v;if(el.root)el.root.hidden=!v;if(!v){TALE.hide();flyHold=0;if(SV)keep()}}
function relang(){if(!el.root)return;hud();pool.forEach(s=>s._k='');if(!el.start.hidden&&!SV)startMenu();if(!el.seaMap.hidden)seaMap()}
/* ---------- ما يحتاجه كل عالم ---------- */
const K={TB,pal,hx,C,pick,F,fp,fq,fb,awning,house,row,lamp,stall,tree,boat,shipMesh,rect,circ,cell,free,chunk,astar,place,mkNpc,npc,run,talk,addQ,fade,setSt,keep,hud,outdoor,chars,glows,LOOK,sk,UI,
 get W(){return W},get S(){return WS()},get SV(){return SV},get hero(){return hero},get npcs(){return npcs},get lamps(){return lamps},get cam(){return cam},get clock(){return clock},get env(){return env},
 get tday(){return tday},set tday(v){tday=v},get scn(){return scn},set scn(v){scn=v},get VP(){return VP},get V3(){return V3},cineRun:(...a)=>TALE.cineRun(...a),enterWorld,travel,seaMap,camera};
function def(w){WORLDS[w.id]=w}
return{def,K,enter,frame:dt=>{if(on&&SV&&W)frame(dt);else if(on){gl.clearColor(.04,.05,.1,1);gl.clear(gl.COLOR_BUFFER_BIT)}},ui,relang,get state(){return SV&&W?WS():null},get save(){return SV},get hero(){return hero},get scn(){return scn},get world(){return W&&W.id},
 _dbg:{get VP(){return VP},verts:()=>W.data.chunks.reduce((s,c)=>s+c.m.n,0),npcs:()=>npcs,lamps:()=>lamps,glow:()=>glowB,set t(v){tday=v},get t(){return tday},cam,place,talk:id=>talk(id),fx,setSt,grid:cell,travel,enterWorld,load,get W(){return W}}}})();
