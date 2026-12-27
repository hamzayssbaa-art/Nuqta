// مدن العمالقة النائمين: ثلاثة عمالقة من حجر وطحلب، وعلى ظهورهم مدن. The Cities of the Sleeping Giants.
// يُحمَّل هذا الملف عند الإبحار إلى العمالقة فقط. Loaded only when the traveler sails here.
(()=>{const K=HB.K,G2=TALES.giants,UI=TALES.ui,hx=h=>rgb(h),{TB,pal,I4}=TOON,tx=p=>TALE.tx(p);
/* ---------- الأرض: أجساد العمالقة ---------- */
// e: [cx,cz,rx,rz,top]  c: [ax,az,r1,top1,bx,bz,r2,top2]
const BASE=-7,B=[
 ['e',0,0,30,52,16],['e',4,-50,12,12,14],['e',8,-70,15,17,21],                     // سَنَد: الظهر والعنق والرأس
 ['e',-12,-24,10,8,17.2],['e',12,-24,10,8,17.2],['c',20,-61,3,11,24.5,-58,2.2,8.5],['c',14,-28,10,11,36,-60,7,7],['c',36,-60,7,7,46,-80,6,4.5],['e',46,-86,10,9,3.4],['c',39,-91,2,3,37,-101,1.6,2.2],['c',43.5,-92,2,3,43,-103,1.7,2.3],['c',48,-92,2,3,48.5,-102,1.7,2.3],['c',52,-90,1.9,2.8,54,-99,1.5,2.1],['c',55,-82,2.2,3,61,-89,1.8,2.2],    // الذراع اليمنى والكفّ
 ['c',-20,-20,8,10,-36,30,7,6],['c',-10,36,10,11,-14,100,8,6],['c',10,36,10,11,14,100,8,6],['e',-14,104,7,6,8.5],['e',14,104,7,6,8.5], // الذراع اليسرى والساقان
 ['e',-100,-18,22,34,11],['e',-102,-54,12,12,13],['c',-118,10,6,5,-128,40,5,3],     // رُكاز
 ['e',100,38,20,30,10],['e',104,4,11,11,12],['c',118,50,6,5,126,80,5,3]];          // وَتَد
function bump(b,x,z){let s;if(b[0]==='e'){const u=(x-b[1])/b[3],v=(z-b[2])/b[4];s=u*u+v*v;if(s>=1)return-99;return BASE+(b[5]-BASE)*Math.sqrt(1-s*s)}
 const[,ax,az,r1,t1,bx,bz,r2,t2]=b,dx=bx-ax,dz=bz-az,L=dx*dx+dz*dz,t=cl(((x-ax)*dx+(z-az)*dz)/L,0,1),px=ax+dx*t,pz=az+dz*t,r=lerp(r1,r2,t),top=lerp(t1,t2,t),d=Math.hypot(x-px,z-pz)/r;s=d*d;if(s>=1)return-99;return BASE+(top-BASE)*Math.sqrt(1-s*s)}
function Hraw(x,z){let y=-99;for(const b of B){const v=bump(b,x,z);if(v>y)y=v}return y}
function H(x,z){const y=Hraw(x,z);return y>2?y+(sin(x*.31)*cos(z*.27)+sin(x*.11+z*.13))*.28*min(1,(y-2)/3):y}
// الجسور المعلّقة بين العمالقة
const BRG=[[-30,-10,-88,-18],[22,18,90,36]].map(([ax,az,bx,bz])=>({ax,az,bx,bz,ya:H(ax,az)+.05,yb:H(bx,bz)+.05,L:Math.hypot(bx-ax,bz-az)}));
function onBr(x,z){for(const b of BRG){const dx=b.bx-b.ax,dz=b.bz-b.az,t=((x-b.ax)*dx+(z-b.az)*dz)/(b.L*b.L);if(t<0||t>1)continue;const lx=x-(b.ax+dx*t),lz=z-(b.az+dz*t);if(Math.hypot(lx,lz)<1.5)return lerp(b.ya,b.yb,t)-2.6*4*t*(1-t)}return-99}
function gy(x,z){return max(H(x,z),onBr(x,z),.0)}
const grad=(x,z)=>Math.hypot(H(x+.5,z)-H(x-.5,z),H(x,z+.5)-H(x,z-.5));
/* ---------- أماكن ثابتة ---------- */
const PLAZA=[0,2],WELL=[-5,6],KITE=[-12,30],MILL=[14,27],PALM=[46,-84],EAR=[1.5,-72],
 ST=[{id:'palm',p:[51,-80],to:'rukaz'},{id:'rukaz',p:[-100,-28],to:'watad'},{id:'watad',p:[98,32],to:'palm'}];
const NAMES={palm:['كفّ سَنَد','Sanad’s palm'],rukaz:['رُكاز','Rukaz'],watad:['وَتَد','Watad']};
const PATHS=[[0,-6,4,-46],[4,-50,8,-64],[8,-8,16,-28],[16,-28,36,-60],[36,-60,46,-80],[-10,-2,-30,-10],[10,8,22,18],[-4,10,-12,30],[4,10,12,24],[-2,12,-6,36],[-100,-40,-100,0],[100,14,100,50]];
function pathD(x,z){let m=99;for(const[ax,az,bx,bz]of PATHS){const dx=bx-ax,dz=bz-az,L=dx*dx+dz*dz||1,t=cl(((x-ax)*dx+(z-az)*dz)/L,0,1);m=min(m,Math.hypot(x-ax-dx*t,z-az-dz*t))}return m}
let EYE=null,eyeM=[],earM,ringM,jellyM,bladeM,kiteM,ship,towerFar,mills=[],kites=[],rings=[],lantT=0,riseT=-1,cineT=0,cineK='';
/* ---------- البناء ---------- */
function hutAt(K,x,z,R,r,o={}){const{chunk,circ}=K,b=chunk(x,z);let y0=1e9;for(let i=0;i<8;i++){const a=i/8*TAU;y0=min(y0,H(x+cos(a)*R,z+sin(a)*R))}y0=min(y0,H(x,z))-.15;
 const wall=o.wall||K.pick(r,[0xf4e6c8,0xeccfa6,0xd9e6d0,0xf1d2c4,0xdfd6ee,0xf6efe2].map(hx)),roof=o.roof||K.pick(r,[0x2f8f8a,0xc8613e,0xd9a441,0x7a5a9a,0x4f74b8,0xb84a5a].map(hx)),h=2.9+r()*.8;
 b.cyl([x,y0-1.2,z],[x,y0+h,z],R,R*.96,wall,0,12);b.cyl([x,y0+h,z],[x,y0+h+.25,z],R+.12,R+.12,hx(0xfbf6ea),0,12);
 const two=!o.mill&&r()<.35;let top=y0+h+.25;if(two){const R2=R*.68;b.cyl([x,top,z],[x,top+2.4,z],R2,R2*.95,shade(wall,.95),0,10);top+=2.4;b.cyl([x,top,z],[x,top+R2*1.15,z],R2+.5,.06,roof,0,10);for(let i=0;i<3;i++){const a=r()*TAU;win(b,x,z,R2,top-1.6,a)}}
 else b.cyl([x,top,z],[x,top+R*1.05,z],R+.6,.06,roof,0,12);
 const fa=Math.atan2(PLAZA[0]-x,PLAZA[1]-z)+(r()-.5)*.8;door(b,x,z,R,y0,fa,o.doorC||hx(0x5a3a2a));for(let i=0;i<3;i++)win(b,x,z,R,y0+1.3,fa+(i+1)*TAU/4+(r()-.5)*.3);
 circ(x,z,R+.25,2);if(o.mill||!two&&r()<.18){b.box([x+R*.35,top+R*.4,z],[.5,1.6,.5],hx(0x8a6446),0);mills.push({p:[x+R*.35,top+R*.4+1.45,z+.35],a:fa,s:.6+r()*.6})}
 if(!o.mill&&r()<.2)kites.push({p:[x,top+R+.2,z],c:K.pick(r,[0xff7a3a,0xf2c14e,0x3fb6c8,0xe8507a,0x8a6ad8].map(hx)),ph:r()*9,L:6+r()*6})
 return top}
function door(b,x,z,R,y0,a,col){const nx=sin(a),nz=cos(a),px=x+nx*(R+.02),pz=z+nz*(R+.02),tx_=cos(a),tz=-sin(a);
 b.quad([px-tx_*.55,y0,pz-tz*.55],[px+tx_*.55,y0,pz+tz*.55],[px+tx_*.55,y0+2.1,pz+tz*.55],[px-tx_*.55,y0+2.1,pz-tz*.55],col,0);
 b.box([px+nx*.25,y0-.15,pz+nz*.25],[1.6,.2,1.2],hx(0xb8aea2),0,{yaw:a})}
function win(b,x,z,R,y,a){const nx=sin(a),nz=cos(a),px=x+nx*(R+.03),pz=z+nz*(R+.03),tx_=cos(a),tz=-sin(a);b.quad([px-tx_*.4,y,pz-tz*.4],[px+tx_*.4,y,pz+tz*.4],[px+tx_*.4,y+1,pz+tz*.4],[px-tx_*.4,y+1,pz-tz*.4],hx(0x2a3550),1)}
function terrain(K){const{chunk}=K,S=1.5,moss=[hx(0x3f7a3c),hx(0x5e9040),hx(0x356a48)],rock=[hx(0x8c8fa8),hx(0xa49a8a),hx(0x7d8296)];
 const col=(x,z,y,g)=>{const n=(sin(x*.17+z*.11)+sin(x*.53-z*.41)*.5+1.5)/3,k=ss(.55,1.25,g),w=ss(.5,-3,y);let c=mixc(mixc(moss[0],moss[1],n),moss[2],ss(.6,.9,(sin(x*.07)*cos(z*.09)+1)/2));if(y>3)c=mixc(hx(0xc9b48a),c,ss(1.1,2.2,pathD(x,z)));{const f=ss(.95,.55,((x-8)/15)**2+((z+70)/17)**2)*ss(9,15,x);if(f>0)c=mixc(c,mixc(hx(0xc8b4a0),hx(0xb59c8c),n),f)}const st=mixc(rock[0],rock[1],(sin(y*1.7)+1)/2);c=mixc(c,st,k);return mixc(c,rock[2],w*.7)};
 const S0=0,nrm=(x,z)=>norm([H(x-.4,z)-H(x+.4,z),.8,H(x,z-.4)-H(x,z+.4)]);
 for(const[x0,z0,x1,z1]of[[-46,-96,60,112],[-130,-74,-70,52],[78,-12,134,94]])for(let x=x0;x<x1;x+=S)for(let z=z0;z<z1;z+=S){const P=[[x,z],[x,z+S],[x+S,z+S],[x+S,z]],Y=P.map(p=>H(p[0],p[1]));if(max(...Y)<-3)continue;
  const b=chunk(x,z),V=P.map((p,i)=>[p[0],max(Y[i],-7),p[1]]),N=P.map(p=>nrm(p[0],p[1])),Cc=P.map((p,i)=>col(p[0],p[1],Y[i],grad(p[0],p[1]))),z3=[0,0,0];
  for(const t of[[0,1,2],[0,2,3]])for(const i of t)b.vx(V[i],N[i],Cc[i],0,z3)}}
function bridge(K,br){const{chunk}=K,n=Math.ceil(br.L/.62),dx=(br.bx-br.ax)/br.L,dz=(br.bz-br.az)/br.L,yaw=Math.atan2(dx,dz),Y=t=>lerp(br.ya,br.yb,t)-2.6*4*t*(1-t),sx=dz,sz=-dx;
 for(let i=0;i<=n;i++){const t=i/n,x=br.ax+dx*br.L*t,z=br.az+dz*br.L*t,b=chunk(x,z);b.box([x,Y(t)-.12,z],[2.6,.12,.45],shade(hx(0x8a6446),.85+((i*7)%3)*.08),0,{yaw})}
 for(const s of[-1.3,1.3]){let pr=null;for(let i=0;i<=n;i+=2){const t=min(1,i/n),x=br.ax+dx*br.L*t+sx*s,z=br.az+dz*br.L*t+sz*s,p=[x,Y(t)+1,z];if(pr){const b=chunk(x,z);b.cyl(pr,p,.04,.04,hx(0xc8a46a),0,4,0)}pr=p}
  for(const t of[0,1]){const x=br.ax+dx*br.L*t+sx*s,z=br.az+dz*br.L*t+sz*s,b=chunk(x,z);b.cyl([x,Y(t)-.6,z],[x,Y(t)+1.4,z],.14,.12,hx(0x6a4a2a),0,6)}}
 for(let i=0;i<=n;i+=4){const t=i/n,x=br.ax+dx*br.L*t,z=br.az+dz*br.L*t,b=chunk(x,z);for(const s of[-1.3,1.3])b.cyl([x+sx*s,Y(t),z+sz*s],[x+sx*s,Y(t)+1,z+sz*s],.025,.025,hx(0xc8a46a),0,3,0)}}
function build(K){const{chunk,rect,circ,lamp,tree,TB}=K,r=rngOf(1111),Gw=K.W.grid;
 // تصنيف الأرض: ممشى أو منحدر أو ماء
 const[X0,Z0,CS,GW,GH]=Gw;for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const x=X0+(i+.5)*CS,z=Z0+(j+.5)*CS,y=H(x,z);let v=0;if(y>.9)v=grad(x,z)<1.05?1:3;if(onBr(x,z)>-50)v=1;K.W.data.grid.G[j*GW+i]=v}
 terrain(K);for(const br of BRG)bridge(K,br);
 // الساحة وبئر القلب
 {const b=chunk(0,2);for(let i=0;i<28;i++){const a=i/28*TAU,e=(i+1)/28*TAU;for(const[r0,r1,c]of[[0,4,0xd9c7a0],[4,10.5,0xcdb48c]]){const P=[[cos(a)*r0,sin(a)*r0],[cos(a)*r1,sin(a)*r1],[cos(e)*r1,sin(e)*r1],[cos(e)*r0,sin(e)*r0]].map(([u,v])=>[PLAZA[0]+u,H(PLAZA[0]+u,PLAZA[1]+v)+.04,PLAZA[1]+v]);b.quad(P[0],P[1],P[2],P[3],shade(hx(c),i%2?1:.94),6)}}
  const y=H(...WELL);b.cyl([WELL[0],y-.4,WELL[1]],[WELL[0],y+.7,WELL[1]],1.5,1.5,hx(0x9a8f86),0,14);b.cyl([WELL[0],y+.66,WELL[1]],[WELL[0],y+.7,WELL[1]],1.2,1.2,hx(0xff9a5a),3,14);
  for(let i=0;i<10;i++){const a=i/10*TAU;b.ell([WELL[0]+cos(a)*1.55,y+.75,WELL[1]+sin(a)*1.55],[.35,.25,.35],hx(0xb8aea2),0,4)}circ(...WELL,1.8,3);
  for(const a of[0,1.6,3.2,4.8])lamp(PLAZA[0]+cos(a)*10.8,PLAZA[1]+sin(a)*10.8,'town');
  // طبول المجلس
  for(const[dx,dz]of[[6,-5],[7.5,-3.4]]){const x=PLAZA[0]+dx,z=PLAZA[1]+dz,yy=H(x,z);b.cyl([x,yy,z],[x,yy+1,z],.6,.55,hx(0xa8443c),0,10);b.cyl([x,yy+1,z],[x,yy+1.04,z],.58,.58,hx(0xf2e6cc),0,10);circ(x,z,.7,3)}}
 // البيوت المستديرة
 const keep=[[...PLAZA,14],[...KITE,9],[...MILL,4],[...WELL,3],[...PALM,12],[EAR[0],EAR[1],7],[4,-48,6]],segs=[[0,-6,4,-46],[4,-50,8,-64],[8,-8,16,-28],[16,-28,40,-66],[-10,-2,-30,-10],[10,8,22,18],[-4,10,-12,30],[4,10,12,24],...ST.map(s=>[s.p[0],s.p[1],s.p[0],s.p[1]])];
 const clear=(x,z,R)=>{for(const[a,b2,q]of keep)if(Math.hypot(x-a,z-b2)<q+R)return false;for(const[ax,az,bx,bz]of segs){const dx=bx-ax,dz=bz-az,L=dx*dx+dz*dz||1,t=cl(((x-ax)*dx+(z-az)*dz)/L,0,1);if(Math.hypot(x-ax-dx*t,z-az-dz*t)<R+2.2)return false}
  for(const br of BRG){const dx=br.bx-br.ax,dz=br.bz-br.az,t=cl(((x-br.ax)*dx+(z-br.az)*dz)/(br.L*br.L),0,1);if(Math.hypot(x-br.ax-dx*t,z-br.az-dz*t)<R+2.5)return false}return true};
 const huts=[];hutAt(K,...MILL,3.4,r,{mill:1,wall:hx(0xf4e6c8),roof:hx(0xc8613e)});huts.push([...MILL,3.4]);
 for(let k=0;k<1600&&huts.length<84;k++){const area=k%5<3?0:k%5===3?1:2,c=area===0?[0,-4,27,44]:area===1?[-100,-20,17,26]:[100,36,15,22],x=c[0]+(r()*2-1)*c[2],z=c[1]+(r()*2-1)*c[3],R=2.3+r()*1.3;
  if(H(x,z)<4||grad(x,z)>.8||!clear(x,z,R)||huts.some(h=>Math.hypot(h[0]-x,h[1]-z)<h[2]+R+2.4))continue;let ok=true;for(let i=0;i<8;i++){const a=i/8*TAU;if(H(x+cos(a)*R,z+sin(a)*R)<2)ok=false}if(!ok)continue;hutAt(K,x,z,R,r);huts.push([x,z,R])}
 // أشجار الطحلب وصخوره وأزهاره
 for(let k=0;k<500;k++){const x=-130+r()*264,z=-90+r()*196,y=H(x,z);if(y<3||grad(x,z)>.9||!clear(x,z,1)||huts.some(h=>Math.hypot(h[0]-x,h[1]-z)<h[2]+2.5))continue;
  if(r()<.25)tree(x,z,r,0,.8+r()*.5);else if(r()<.4){const b=chunk(x,z);b.ell([x,y-.2,z],[.8+r(),.6+r()*.5,.8+r()],hx(0x9a9cb0),0,5);circ(x,z,.9,3)}
  else{const b=chunk(x,z),c=K.pick(r,[0xf2c14e,0xe8507a,0xffffff,0x9ad0e8].map(hx));for(let i=0;i<4;i++){const u=x+(r()-.5)*1.4,v=z+(r()-.5)*1.4;b.ell([u,H(u,v)+.15,v],.12,c,8,3)}}}
 for(let k=0;k<900;k++){const x=-130+r()*264,z=-100+r()*210,y=H(x,z);if(y<3||grad(x,z)>.8||pathD(x,z)<1.8||huts.some(h=>Math.hypot(h[0]-x,h[1]-z)<h[2]+.6))continue;const b=chunk(x,z),c=mixc(hx(0x3f7a40),hx(0x8ab84e),r());b.ol=0;for(let i=0;i<3;i++){const u=x+(r()-.5)*.6,v=z+(r()-.5)*.6,hh=.4+r()*.5;b.cyl([u,H(u,v)-.05,v],[u+(r()-.5)*.2,H(u,v)+hh,v+(r()-.5)*.2],.13,.01,c,8,4,0)}b.ol=1}
 // شلالات على جنبات سَنَد
 for(const[x,z]of[[-27.6,-18],[27.2,-6],[-26,22],[26.8,28]]){const b=chunk(x,z),y=H(x,z),s=Math.sign(x);b.ol=0;for(let i=0;i<6;i++){const y0=y-i*(y/6),y1=y-(i+1)*(y/6),o=1+i*.6;b.quad([x+s*o,y1,z-1.2],[x+s*o,y1,z+1.2],[x+s*(o-.5),y0,z+1.2],[x+s*(o-.5),y0,z-1.2],mixc(hx(0xdff4ff),hx(0x8fd0e8),i/6),5)}
  b.ell([x+s*4.8,0,z],[2.4,.5,2.4],hx(0xf2fbff),5,6,{cut:.5});b.ol=1}
 // المصابيح على الطرق
 for(const[x,z]of[[2,-14],[3,-26],[4,-38],[6,-58],[-14,-6],[-24,-9],[14,14],[20,17],[-8,20],[24,-34],[33,-52],[42,-72],[-96,-24],[-104,-8],[96,28],[102,44]])if(K.free(x,z,.3))lamp(x,z,'town');
 // البحر والأفق
 {const b=new TB;b.ol=0;b.quad([-900,0,900],[900,0,900],[900,0,-900],[-900,0,-900],hx(0x2f9ab0),2);K.W.data.sea=b.buf()}
 {const b=new TB;b.ol=0;const isl=(x,z,R,Hh,c)=>b.ell([x,-3,z],[R,Hh,R*.7],c,7,10,{cut:.5});
  isl(520,430,70,18,hx(0x6f8fb8));for(let i=0;i<14;i++)b.box([470+r()*90,8,410+r()*30],[6,6+r()*8,6],mixc(hx(0xe9d7b0),hx(0xc0563c),r()),1);b.cyl([540,10,440],[540,40,440],4,3,hx(0xf4efe4),0,8);b.ell([540,41,440],[4,3,4],hx(0xffe08a),3,6);
  for(let i=0;i<10;i++){const a=i/10*TAU+.3;isl(cos(a)*520,sin(a)*520-60,40+r()*40,10+r()*20,mixc(hx(0x7a98c0),hx(0x9ab4d0),r()))}K.W.data.far=b.buf()}
 {const b=new TB;b.ol=0;b.cyl([700,-5,-180],[700,170,-180],16,10,hx(0xd8ecf8),0,8);for(let i=0;i<8;i++)b.box([700,i*22,-180],[34,2,34],hx(0xbcd6ea),0,{yaw:i*.4});b.ell([700,175,-180],[12,12,12],hx(0xfff6d8),3,8);towerFar=b.buf()}
 // عين سَنَد وأذنه
 {let x=8;while(H(x,-66)>12&&x<30)x+=.1;const y=12;EYE=[x+.4,y,-66];
  const mk=k=>{const b=new TB,[ex,ey,ez]=EYE;b.ell([ex-.6,ey,ez],[1.6,2.9,4.6],hx(0x9aa0b4),0,10);
   if(k===1){b.ell([ex+.2,ey,ez],[1.2,2.5,4.1],hx(0xfbf6ea),5,10);b.ell([ex+.9,ey,ez],[.7,2,2],hx(0xffb02e),3,10);b.ell([ex+1.35,ey,ez],[.4,1.1,1.1],hx(0x1a1630),5,8);b.ell([ex+1.5,ey+.6,ez-.6],[.2,.35,.35],hx(0xffffff),5,5);
    b.ell([ex+.4,ey+2.7,ez],[.6,.5,4.6],hx(0x6a7088),0,8)}
   else for(let i=0;i<9;i++){const u=(i-4)/4,arc=k===2?.9*(1-u*u):-.7*(1-u*u);b.ell([ex+.7,ey+arc,ez+u*3.8],[.35,.32,.62],hx(0x1a1630),5,4)}
   b.ell([ex-.4,ey+3.4,ez],[1.2,.8,5.4],hx(0x5f9a5a),7,8);{let cx=12;while(H(cx,-60)>8.5&&cx<34)cx+=.1;b.ell([cx+.1,8.2,-60],[.4,1.6,2.6],hx(0xf2a0a0),5,8)}{let mx=12;while(H(mx,-57)>6&&mx<34)mx+=.1;for(let i=0;i<7;i++){const u=(i-3)/3;b.ell([mx+.3,6+(k===2?.5:.2)*(1-u*u)*(k?1:0)-.3*u*u*(k===1?1:0),-57+u*2.4],[.3,.28,.55],hx(0x3a3050),5,4)}}return b.buf()};eyeM=[mk(0),mk(1),mk(2)];
  const b=new TB,ey=H(...EAR);b.ell([EAR[0]-3,ey+.4,EAR[1]],[1.2,3,2.4],hx(0x9aa0b4),0,8);b.ell([EAR[0]-2.6,ey+.6,EAR[1]],[.6,2,1.4],hx(0x5a5c70),0,8);earM=b.buf()}
 // حلقات الريح، وقناديل الريح، والطواحين، والطائرات الورقية، والسفينة
 {const b=new TB;for(let i=0;i<20;i++){const a=i/20*TAU;b.ell([cos(a)*2.8,sin(a)*2.8,0],.28,hx(0xffe08a),3,4)}ringM=b.buf()}
 {const p0=[PLAZA[0]+9,H(PLAZA[0]+9,PLAZA[1]-8)+7,PLAZA[1]-8],p1=[EYE[0]+5,EYE[1]+3,EYE[2]];rings=[];for(let i=0;i<5;i++){const t=(i+1)/5.4,p=[lerp(p0[0],p1[0],t),lerp(p0[1],p1[1],t)+sin(t*PI)*6,lerp(p0[2],p1[2],t)];rings.push(p)}}
 {const b=new TB;b.ell([0,0,0],[1.6,1.3,1.6],hx(0xb8a6f0),3,10,{cut:.55});b.ell([0,.05,0],[1.2,.7,1.2],hx(0xfff1f8),3,8,{cut:.5});for(let i=0;i<6;i++){const a=i/6*TAU;b.cyl([cos(a)*.9,-.1,sin(a)*.9],[cos(a)*1.1,-2.2,sin(a)*1.1],.12,.03,hx(0xd8c8ff),3,4,0)}jellyM=b.buf()}
 {const b=new TB;for(let i=0;i<4;i++){const a=i*PI/2,c=cos(a),s=sin(a);b.quad([0,0,0],[c*.25-s*0,s*.25,0],[c*2.4-s*.5,s*2.4+c*.5,0],[c*2.4,s*2.4,0],hx(0xfbf2de),8)}b.cyl([0,0,-.2],[0,0,.25],.18,.18,hx(0x5a3a2a),0,6);bladeM=b.buf()}
 {const b=new TB;b.quad([0,.9,0],[-.7,0,0],[0,-.9,0],[.7,0,0],hx(0xffffff),8);kiteM=b.buf()}
 ship={m:K.shipMesh(),x:46,z:-104,yaw:PI}}
/* ---------- السكان ---------- */
const sk=K.sk,LOOK={
 ruba:{skin:sk[1],scarfHead:[.2,.62,.62],coat:[.98,.72,.28],skirt:[.85,.38,.3],eye:[.3,.5,.35],belt:[.5,.32,.2],bag:[.92,.5,.3],smile:1,goggles:1},
 sana:{skin:sk[0],scarfHead:[.96,.94,.9],coat:[.5,.36,.28],skirt:[.35,.3,.4],eye:[.35,.3,.25],smile:1,h:.94},
 siraj:{skin:sk[2],hair:[.2,.18,.2],beard:[.22,.2,.22],hat:'wide',hatC:[.4,.25,.5],coat:[.45,.28,.55],pants:[.3,.28,.3],w:1.2,eye:[.25,.2,.15]},
 raad:{skin:sk[1],hair:[.12,.1,.1],hs:3,coat:[.55,.38,.24],tunic:[.3,.5,.62],pants:[.3,.3,.35],belt:[.3,.2,.1],w:1.28,eye:[.3,.25,.15]},
 maysa:{skin:sk[3],scarfHead:[.98,.96,.9],coat:[.75,.55,.75],skirt:[.55,.4,.62],apron:[.99,.98,.96],eye:[.4,.3,.2],smile:1},
 ward:{h:.64,skin:sk[0],hair:[.55,.32,.16],hs:1,coat:[.35,.75,.6],skirt:[.95,.6,.3],eye:[.3,.5,.3],smile:1},
 naseem:{skin:sk[2],hair:[.1,.08,.08],hat:'cap',hatC:[.3,.55,.3],coat:[.62,.5,.32],pants:[.3,.3,.35],bag:[.5,.4,.3],eye:[.3,.22,.15]},
 lina:{h:.7,skin:sk[4],hair:[.08,.06,.08],hs:2,coat:[.95,.45,.5],skirt:[.3,.5,.8],eye:[.3,.22,.15],smile:1}};
const QUEST=['sana','siraj','raad','maysa','ward'];
const DAY={
 ruba:[[.22,.82,KITE[0]+2,KITE[1]-2,PI,'idle'],[.82,.22,-6,-12,0,'home']],
 sana:[[0,1,WELL[0]-1.6,WELL[1]+1.2,2.2,'sit']],
 siraj:[[.25,.8,4,-4,-.6,'idle'],[.8,.25,6,-20,0,'home']],
 raad:[[.24,.84,-28.5,-9.8,-1.6,'work'],[.84,.24,-14,-8,0,'home']],
 maysa:[[.2,.85,MILL[0]-1,MILL[1]-4.2,PI,'work'],[.85,.2,MILL[0],MILL[1]-4,0,'home']],
 ward:[[.3,.8,0,2,0,'play'],[.8,.3,-2,12,0,'home']],lina:[[.3,.8,0,2,0,'play'],[.8,.3,6,14,0,'home']],
 naseem:[[.22,.8,4,-46,0,'graze'],[.8,.22,2,-30,0,'home']]};
const COL={ruba:'#ffb347',sana:'#f2e6cc',siraj:'#c9a2e8',raad:'#e8b080',maysa:'#f5d0f0',ward:'#9ae8c8',lina:'#ffb0c0',naseem:'#b8e070',sanad:'#ffcf5a'};
const KEYS=[[0,pal(0x081a2e,0x12324f,0x1f4a66,0x7fb0d8,0x2a5070,0x142430,0x1a3a52,0x30506a,0x183048,1)],[.25,pal(0x4a6ab0,0xf0a8a0,0xffd8a8,0xffc890,0xb0c0e0,0x80786a,0xf4c8b0,0xfff0d8,0xd890a0,.12)],
 [.4,pal(0x1aa0c8,0x7ad8e0,0xe0f8f0,0xfff0d0,0x98d0d8,0x8a9a78,0xc8f0ec,0xffffff,0x9ad0d8,0)],[.62,pal(0x2a90c0,0x88d0dc,0xf8ecc4,0xffe0b0,0xa0c8d0,0x8a8a70,0xe8e8cc,0xfff8e8,0xc0c8c8,0)],
 [.75,pal(0x2a4a80,0xe07a7a,0xffa860,0xff8a50,0xc090a0,0x6a5058,0xf0a080,0xffd0a0,0x9a5a80,.32)],[.83,pal(0x122046,0x403a7a,0xc06a70,0x9a7ad0,0x50589a,0x262640,0x463a6e,0x7a6aa8,0x282a58,.8)]];
/* ---------- القصة ---------- */
const S=()=>K.S,hero=()=>K.hero;
const runD=(k,o={})=>K.run(G2.d[k],{dict:G2.d,...o});
function setT(t){K.tday=t;S().t=t}
function tremor(){K.cam.shake=1;TALE.say1(G2.ui.tremor,2200)}
function eyeShot(){K.cam.look=[EYE[0],EYE[1],EYE[2]]}
function after(){runD('after',{done:()=>{K.keep();K.hud()}})}
function ending(){const s=S();s.st='end';K.keep();K.hud();if(s.f.walk){setT(.24);cineK='rise'}else{setT(.92);cineK='lant'}cineT=0;riseT=0;K.scn='cine';
 const L=s.f.walk?[['وتحت أقدامهم، بدأ الحجر يتحرك.','And beneath their feet, the stone began to move.'],['نهض سَنَد، ونهض أخواه معه.','Sanad rose, and his brothers rose with him.']]:[['ارتفعت الفوانيس من كل بيت، واحدًا بعد واحد.','Lanterns rose from every house, one after another.'],['وأغمض سَنَد عينه، مبتسمًا.','And Sanad closed his eye, smiling.']];
 K.cineRun(L,K.env.calm?2.6:4.2,()=>{K.scn='out';riseT=-1;if(!s.f.walk)s.f.eye=2;K.cam.snap=1;K.place(hero(),WELL[0]+1.8,WELL[1]+1.6,PI);s.st='after';K.keep();setTimeout(after,K.env.calm?0:500)})}
const W={id:'giants',title:()=>G2.title,grid:[-150,-130,.5,600,520],gy,keys:KEYS,DAY,LOOK,dict:G2.d,colors:COL,chat:G2.chat,start:[44,-83,PI],dock:[44,-83,PI],followStart:[44,-83],
 fresh:()=>({st:'intro',f:{},t:.42}),build,mapCol:[[42,111,143],[150,196,120],[180,140,110],[130,140,160]],mapScale:1.7,drawDist:300,ceil:80,fd:.0034,farFd:.0010,
 obj(){const s=S(),st=s.st,o=G2.obj;if(st==='ask')return[o.ask[0]+` (${min(3,s.n||0)}/3)`,o.ask[1]+` (${min(3,s.n||0)}/3)`];if(st==='kite')return G2.ui.ring(s.ring||0).map((v,i)=>o.kite[i]+' · '+v);
  return o[st]||(st==='done'||st==='after'?o.done:null)},
 qtext:id=>G2.qt[id]||(G2.q[id]&&G2.q[id][2]),
 talk(id){const s=S(),st=s.st;
  if(id==='ruba'&&st==='meet'){runD('ruba1',{who:'ruba',done:()=>K.setSt('ask')});return true}
  if(id==='ruba'&&st==='ask'){runD('rubaHint',{who:'ruba'});return true}
  if(st==='ask'&&QUEST.includes(id)&&!(s.heard||[]).includes(id)){const L=G2.q[id];K.run([[id,...L[0]],[id,...L[1]],[id,...L[2],{q:id}]],{who:id,done:()=>{s.heard=s.heard||[];s.heard.push(id);s.n=s.heard.length;K.hud();if(s.n>=3&&s.st==='ask'){setTimeout(()=>{tremor();eyeShot();runD('three',{done:()=>{K.cam.look=null;setT(.55);K.setSt('council')}})},K.env.calm?0:900)}}});return true}
  if(id==='siraj'&&st==='council'){runD('council',{who:'siraj',done:()=>{K.setSt(s.f.kite?'kite':'ear');s.ring=0}});return true}
  if(id==='raad'&&st==='raad'){runD('raad3',{who:'raad',done:()=>K.setSt('sana')});return true}
  if(id==='sana'&&st==='sana'){runD('sana3',{who:'sana',done:ending});return true}
  return false},
 fx(k){const s=S();if(k==='tremor')tremor();if(k==='eye'){s.f.eye=1;eyeShot()}if(k==='gdone'){s.st='done';K.keep();K.hud()}},
 near(d,bd){const s=S();for(const st of ST){const q=d(st.p[0],st.p[1]);if(q<3.2&&q<bd+1)return{t:[tx(G2.ui.ride)+' → '+tx(NAMES[st.to]),tx(G2.ui.ride)+' → '+tx(NAMES[st.to])],go:()=>ride(st)}}
  if(s.st==='ear'&&d(...EAR)<3.4)return{t:G2.ui.ear,go:speak};return null},
 story(n){const s=S(),st=s.st;if(n.id==='ruba'){if(st==='intro'||st==='meet'||st==='ask'&&!s.n)return[44.5,-80.5,PI*.8,'idle'];if(st==='council'||st==='kite'||st==='ear')return[PLAZA[0]-3,PLAZA[1]-5,0,'idle']}
  if(n.id==='sana'&&(st==='council'))return[PLAZA[0]-5,PLAZA[1]-3,.6,'idle'];if(n.id==='siraj'&&(st==='council'||st==='kite'||st==='ear'))return[PLAZA[0]+5.5,PLAZA[1]-4.2,-.8,'idle'];
  if(n.id==='raad'&&st==='raad')return[46,-80,PI,'work'];if(n.id==='raad'&&(st==='sana'||st==='end'||st==='after'))return[WELL[0]+3,WELL[1]-2.5,-1,'idle'];
  if(n.id==='siraj'&&(st==='raad'||st==='sana'||st==='end'||st==='after'))return[WELL[0]+3.5,WELL[1]+2,-1.8,'idle'];if(n.id==='ruba'&&(st==='sana'||st==='raad'||st==='end'||st==='after'))return[WELL[0]-3.2,WELL[1]+2.5,1.6,'idle'];return null},
 roam:{play(n){if(Math.hypot(n.x-PLAZA[0],n.z-PLAZA[1])>12){n.path=K.astar(n.x,n.z,PLAZA[0]+6,PLAZA[1]+6);n.pi=0}else{const a=Math.random()*TAU,R=3+Math.random()*5;n.path=[[PLAZA[0]+cos(a)*R,PLAZA[1]+sin(a)*R]];n.pi=0;n.wait=.5+Math.random()*2}},
  graze(n){const a=Math.random()*TAU,R=2+Math.random()*4,x=4+cos(a)*R,z=-46+sin(a)*R;if(K.free(x,z)){n.path=[[x,z]];n.pi=0}n.wait=2+Math.random()*3}},
 timeFlows:()=>{const st=S().st;return st==='done'||st==='ask'||st==='meet'},
 wet:()=>0,
 tick(dt){const s=S(),h=hero();for(const l of K.lamps){const w=K.tday>.76||K.tday<.24||s.st==='end'&&s.f.rest;if(!!l.on!==w)l.on=w?1:0}
  if(s.st==='kite'&&K.scn==='out'&&!TALE.busy()){const i=s.ring||0,p=rings[i];if(p&&Math.hypot(h.x-p[0],h.y+1-p[1],h.z-p[2])<3.4){s.ring=i+1;K.hud();TALE.say1(G2.ui.ring(s.ring),1600);if(s.ring>=5){K.hero.air=0;K.place(h,8,-66);K.cam.snap=1;eyeShot();runD('ringsDone',{done:()=>runD('giantSpeaks',{done:()=>{K.cam.look=null;s.f.eye=1;setT(.9);K.setSt('raad')}})})}}}
  if(s.st==='intro'&&K.scn==='out'&&!TALE.busy())K.setSt('meet')},
 marker(n){const s=S(),st=s.st;return st==='meet'&&n.id==='ruba'||st==='ask'&&QUEST.includes(n.id)&&!(s.heard||[]).includes(n.id)||st==='council'&&n.id==='siraj'||st==='raad'&&n.id==='raad'||st==='sana'&&n.id==='sana'},
 goal(){const s=S(),st=s.st;return st==='ear'?EAR:st==='kite'&&rings[s.ring||0]?[rings[s.ring||0][0],rings[s.ring||0][2]]:null},
 glows(){const s=S(),v=[],c=K.clock;const hy=H(...WELL);v.push(WELL[0],hy+1,WELL[1],1,.55,.3,2.2+sin(c*1.1)*.5*max(0,sin(c*1.1)),0);
  if(s.f.eye===1)v.push(EYE[0]+1.4,EYE[1],EYE[2],1,.7,.2,9,0);
  if(s.st==='kite')rings.forEach((p,i)=>{if(i>=(s.ring||0))v.push(...p,1,.85,.4,i===(s.ring||0)?6:3,0)});
  for(const st of ST){const y=H(st.p[0],st.p[1])+4.2+sin(c*1.3+st.p[0])*.3;v.push(st.p[0],y,st.p[1],.75,.6,1,2.6,0)}
  if(s.f.rest&&(K.tday>.76||K.tday<.24||cineK==='lant'))for(let i=0;i<60;i++){const a=i*2.39996,R=4+(i%13)*2.8,x=PLAZA[0]+cos(a)*R,z=PLAZA[1]+sin(a)*R*1.6,base=H(x,z),up=cineK==='lant'&&K.scn==='cine'?min(30,cineT*2.2*((i%5)/5+.6)):6+(i%7);v.push(x+sin(c*.4+i)*.6,base+up,z,1,.72,.35,1.3,0)}
  return v},
 drawOut(fr){const s=S(),c=K.clock,M=W.chunkM?W.chunkM():null;
  if((K.SV.open||[]).includes('tower')){set({fd:.0008});draw(towerFar);set({fd:fr.fd})}
  TOON.mesh(eyeM[s.f.eye||0],M||I4(),fr);TOON.mesh(earM,M||I4(),fr);
  TOON.mesh(ship.m,trs([ship.x,sin(c*1.2)*.12,ship.z],ship.yaw,1,0,sin(c*1.1)*.03),fr);
  for(const st of ST){const y=H(st.p[0],st.p[1])+4.2+sin(c*1.3+st.p[0])*.3;TOON.mesh(jellyM,trs([st.p[0],y,st.p[1]],c*.2,1+sin(c*2)*.04),fr)}
  const e=K.V3.eye;for(const m of mills)if(Math.hypot(m.p[0]-e[0],m.p[2]-e[2])<120)TOON.mesh(bladeM,mul(trs(m.p,m.a,1),TOON.RZ(c*m.s)),fr);
  for(const k of kites){if(Math.hypot(k.p[0]-e[0],k.p[2]-e[2])>140)continue;const p=[k.p[0]+sin(c*.7+k.ph)*1.5,k.p[1]+k.L+sin(c*1.3+k.ph)*.8,k.p[2]+cos(c*.5+k.ph)*1.5];TOON.mesh(kiteM,trs(p,c*.3+k.ph,1,sin(c*1.7+k.ph)*.3),{...fr},null,.003);
   for(let i=1;i<5;i++){const q=[lerp(p[0],k.p[0],i/6)+sin(c*2+i)*.3,lerp(p[1],k.p[1],i/6),lerp(p[2],k.p[2],i/6)];TOON.mesh(kiteM,trs(q,0,.18),fr,null,0)}}
  if(s.st==='kite')rings.forEach((p,i)=>{if(i<(s.ring||0))return;const n=i+1<rings.length?rings[i+1]:EYE;TOON.mesh(ringM,trs(p,Math.atan2(n[0]-p[0],n[2]-p[2]),1+(i===(s.ring||0)?sin(c*4)*.06:0)),fr)})},
 chunkM(){if(K.scn!=='cine'||cineK!=='rise'||riseT<0)return null;const u=ss(0,1,cineT/8);return trs([0,u*7,u*-18],0,1,-u*.04,0)},
 cineNoChars:()=>cineK==='rise'||cineK==='intro',
 cine(dt){cineT+=dt;if(cineK==='intro'){const u=ss(0,1,cineT/15),a=lerp(1.35,.12,u),R=lerp(200,70,u);ship.z=lerp(-190,-104,ss(0,.85,u));return{e:[8+cos(a)*R,lerp(60,22,u),-62+sin(a)*R],t:[lerp(0,12,u),lerp(6,11,u),lerp(-10,-64,u)]}}
  if(cineK==='rise'){const a=.6+cineT*.04;return{e:[cos(a)*150,40,sin(a)*150],t:[0,12+ss(0,1,cineT/8)*6,-10]}}
  const a=-.4+cineT*.03;return{e:[PLAZA[0]+cos(a)*60,45,PLAZA[1]+sin(a)*60],t:[PLAZA[0],22,PLAZA[1]]}},
 intro(){},
 enter(arrive){const s=S();s.f=s.f||{};if(s.st==='end')s.st=s.f.walk||s.f.rest?'after':'sana';ship.z=-104;K.tday=s.t??.42},
 arrive(){const s=S();if(s.st==='intro'){K.scn='cine';cineK='intro';cineT=0;K.cineRun(G2.intro,K.env.calm?3:5,()=>{K.scn='out';cineK='';K.place(hero(),44,-83,PI);hero().safe=[44,-83];K.cam.yaw=0;K.cam.snap=1;K.setSt('meet');TALE.say1(G2.ch[0],4200)})}
  else TALE.say1(G2.title,3000)},
 top(x,z,k){return k===2?H(x,z)+7:gy(x,z)},_dbg:{rings:()=>rings,EAR,WELL,H}};
function ride(st){const to=ST.find(s=>s.id===st.to);K.fade(()=>{K.place(hero(),to.p[0]+1.6,to.p[1]+1.2,hero().h);hero().safe=[hero().x,hero().z];K.cam.snap=1})}
function speak(){const s=S();K.run([['you','…','…']],{done:()=>runD('giantSpeaks',{done:()=>{s.f.eye=1;setT(.9);K.setSt('raad')}})})}
HB.def(W);
})();
