// ميناء الحكايات: العالم الأول. The Harbor of Tales, first world of the tales engine (tales.js).
(()=>{const K=HB.K,C1=TALES.ch1,UI=TALES.ui,hx=h=>rgb(h),Y0=1.6,{TB,pal,I4}=TOON,tx=p=>TALE.tx(p);
const BR=[[12,18],[-36,-31]];
function gy(x,z){if(x>-37&&x<-23)for(const[a,b]of BR)if(z>a-.5&&z<b+.5)return Y0+.75*max(0,1-pow((x+30)/7,2));return Y0}
let sea,far,giants,lhRoom,beam,boats=[],ship,inside,samar,litT=0;
const sk=K.sk;
function build(K){const{chunk,rect,circ,row,tree,stall,lamp,house,boat,F,fb,pick}=K,{WOOD,CREAM,STONE,PAVE,GOLD,TEAL}=K.C,r=rngOf(2027);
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

 W.data.sea=sea;W.data.far=far;interior()}
const IN={x0:-6.4,x1:6.4,z0:-5.4,z1:5.4,obs:[]};
function interior(){const{TB,pick}=K,{WOOD,CREAM,GOLD}=K.C;const b=new TB,W=hx(0xe9c99a),r=rngOf(9);b.box([0,-.4,0],[14.4,.4,12.4],hx(0x8a5a3a),0);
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

const LOOK={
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

LOOK.ruba={skin:sk[1],scarfHead:[.2,.62,.62],coat:[.98,.72,.28],skirt:[.85,.38,.3],eye:[.3,.5,.35],belt:[.5,.32,.2],bag:[.92,.5,.3],smile:1,goggles:1};
LOOK.madar={h:.8,skin:sk[3],hair:[.85,.88,.95],hs:2,coat:[.45,.5,.75],pants:[.3,.3,.42],scarf:[.95,.8,.4],eye:[.35,.55,.85],smile:1,bag:[.6,.5,.4]};
LOOK.rayhana={skin:sk[1],scarfHead:[.25,.45,.7],coat:[.92,.86,.7],skirt:[.3,.42,.6],eye:[.35,.25,.15],smile:1,bag:[.6,.4,.25]};LOOK.samarO=LOOK.samar;
const QUEST=['nada','sakhr','layan','ghaida','badr','waddah','munir'];
const DAY={ruba:[[0,1,11.5,64,0,'home']],madar:[[0,1,11.5,65,0,'home']],rayhana:[[0,1,11.5,66,0,'home']],samarO:[[0,1,20,-33,0,'home']],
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

const KEYS=[[0,pal(0x0b1330,0x1a2a55,0x2c3d6b,0x6f86c9,0x34477e,0x1a1d30,0x1f2c52,0x3b4a7a,0x1e2748,1)],[.25,pal(0x3d5fa8,0xe7a3a8,0xffd2a1,0xffc58a,0xa7b6e0,0x7a6a6a,0xf0c1a8,0xffe0c8,0xc88fa0,.15)],
 [.4,pal(0x2f8fd8,0x7cc4ec,0xd4f0f2,0xf6e8cc,0x8fb8d8,0x9a8a70,0xc6e6ee,0xffffff,0xa9c6e0,0)],[.62,pal(0x3b86cf,0x8cc6e6,0xf5e3b8,0xf8dcae,0x98b8d0,0x9a8468,0xe8dcc0,0xfff6e6,0xc7b8c8,0)],
 [.75,pal(0x2b3e7e,0xd0708a,0xffb36b,0xff9a5a,0xb08aa8,0x6a4e58,0xe89a80,0xffcf9e,0x8a5a86,.35)],[.83,pal(0x141f4a,0x3e3f80,0xc46a6e,0x9a7ad0,0x545a9a,0x2a2840,0x4a3f6e,0x7a6aa8,0x2a2a58,.8)]];
const INSIDE=pal(0x2a1a14,0x2a1a14,0x2a1a14,0xffd8a0,0xe8b080,0x6a4030,0x2a1a14,0,0,0);
const QTEXT={sakhrNight:['كيف أعرف يقينًا شيئًا لا أراه؟','How can I be sure of something I can’t see?'],nawwar:['لماذا نحب النور قبل أن يعلّمنا أحد أن نحبه؟','Why do we love light before anyone teaches us to?']};
for(const k of QUEST)QTEXT[k]=C1.q[k][2];
const S=()=>K.S,hero=()=>K.hero,npc=id=>K.npc(id);
const COL={nawwar:'#ffcf5a',samar:'#c9a2e8',samarO:'#c9a2e8',ghaida:'#ff9a8a',ruba:'#ffb347',madar:'#9ab8ff',rayhana:'#9ad0ff'};
function runD(k,id,o={}){K.run(C1.d[k]||TALES.harbor2.d[k],{who:id,dict:{...C1.d,...TALES.harbor2.d},...o})}
function toNight(){const s=S();s.st='light';s.t=K.tday=.9;K.keep();K.hud();K.fade(()=>{K.scn='out';K.place(hero(),20,-32.5,0);K.cam.snap=1;if(!s.f.companion)K.place(npc('sakhr'),61.4,68,-PI/2);if(s.f.companion)K.place(npc('nawwar'),21.5,-32.4,0);K.cam.yaw=PI;K.cam.pitch=.3})}
function enterHouse(){K.fade(()=>{K.scn='in';const h=hero();h.x=0;h.z=3.4;h.y=0;K.cam.snap=1;h.h=PI;K.cam.yaw=0;K.cam.pitch=.3;K.hud()})}
function leaveHouse(){K.fade(()=>{K.scn='out';K.cam.snap=1;K.place(hero(),20,-32.6,0);K.cam.yaw=PI})}
function climb(){K.fade(()=>{K.scn='top';K.cam.snap=1;const h=hero();h.x=63;h.z=99+2.75;h.y=Y0+20.3;h.h=0;K.cam.pitch=.12;K.cam.yaw=0;
 if(S().st==='light')setTimeout(()=>K.run(C1.d.top,{dict:C1.d}),K.env.calm?50:700)})}
function descend(){K.fade(()=>{K.scn='out';K.cam.snap=1;K.place(hero(),63,94.6,PI);K.cam.yaw=0;K.cam.look=null})}
const LAMPS_ROUTE=()=>K.lamps.filter(l=>l.grp==='street'||l.grp==='plaza');
// القصة الكبرى: يجتمع الجميع في الساحة، ثم تلتقي الأسئلة في نقطة واحدة
const GR=TALES.grand,grandOn=()=>K.SV&&K.SV.grand&&!K.SV.finale,RING={samarO:0,nawwar:1,ruba:2,madar:3,rayhana:4,ghaida:5};
const fin={t:-1,pend:0};let endEl=null;
function startFinale(){K.scn='cine';fin.t=0;K.cam.look=null;K.cineRun(GR.cine,K.env.calm?3:4.8,showEnd)}
function showEnd(){const E=TALE.el,G=GR.end;K.scn='out';fin.t=-1;K.SV.finale=1;K.keep();K.hud();K.cam.snap=1;
 if(!endEl){document.head.append(E('style',{},`#hbEndC{position:fixed;inset:0;z-index:7;display:flex;align-items:center;justify-content:center;padding:22px;background:radial-gradient(circle at 50% 42%,#fffef6 0,#fff3c8 22%,#f2c46acc 48%,#0b0f24ee 85%);animation:hbW 2.4s ease-out}@keyframes hbW{0%{background:#fff}}
#hbEndC>div{max-width:460px;text-align:center;color:#1a1630}#hbEndC .ay{font:500 clamp(30px,8vw,44px)/1.6 var(--k);margin:0 0 4px}#hbEndC .rf{font-size:16px;opacity:.8}#hbEndC .en{font-size:17px;margin:10px 0 0}#hbEndC .nt{font-size:15px;opacity:.75;margin:14px 0 22px}
#hbEndC .row{justify-content:center}#hbEndC button{background:#1a1630;color:#fffdf6;border:0;min-height:50px}#hbEndC button.alt{background:#ffb347;color:#1a1630}`));endEl=E('div',{id:'hbEndC',hidden:''});document.getElementById('hb').append(endEl)}
 const ar=document.documentElement.lang!=='en';endEl.replaceChildren(E('div',{},E('p',{cls:'ay',lang:'ar',dir:'rtl'},G.ayah),E('p',{cls:'rf'},tx(G.ref)),...(ar?[]:[E('p',{cls:'en'},G.en[1])]),E('p',{cls:'nt'},tx(G.note)),
  E('div',{cls:'row'},E('button',{onclick:()=>{endEl.hidden=true}},tx(G.stay)),E('button',{cls:'alt',onclick:()=>{endEl.hidden=true;location.hash=''}},tx(G.home)))));endEl.hidden=false}
// بعد الفصل الأول: الريّسة غيداء تعرض الإبحار إلى العمالقة
const done=()=>S().st==='done';
const W={id:'harbor',title:()=>C1.title,grid:[-110,-100,.5,440,440],gy,keys:KEYS,DAY,LOOK,dict:C1.d,colors:COL,chat:C1.chat,start:[10.5,56,PI],dock:[10.5,58,PI],followStart:[20,-32],
 fresh:()=>({st:'intro',f:{},t:.7,pos:[10.5,56,PI]}),build,
 init(){TALES.people.samarO=TALES.people.samar;samar=Object.assign(K.mkNpc('samar',LOOK.samar),{x:0,z:-3.5,h:0,y:.35})},
 insiders:()=>[samar],extra:id=>id==='samar'?samar:null,inY:0,
 inRoom(x,z){if(x<IN.x0||x>IN.x1||z<IN.z0||z>IN.z1)return false;for(const[ox,oz,w,d]of IN.obs)if(abs(x-ox)<w/2+.3&&abs(z-oz)<d/2+.3)return false;return Math.hypot(x-samar.x,z-samar.z)>.6},
 camClamp(e){e[0]=cl(e[0],-6.6,6.6);e[2]=cl(e[2],-5.6,5.6);e[1]=min(e[1],5.7)},
 constrain(h){const dx=h.x-63,dz=h.z-99,d=Math.hypot(dx,dz)||1;h.x=63+dx/d*2.75;h.z=99+dz/d*2.75;h.y=Y0+20.3},
 noFly:()=>!done(),
 top(x,z,k){if(Math.hypot(x-63,z-99)<3.6)return Y0+26;return k===2?Y0+11:gy(x,z)},
 obj(){if(grandOn())return GR.obj.gather;const s=S(),st=s.st,ob=st==='done'?(K.SV.travel?TALES.harbor2.obj.map:TALES.harbor2.obj.sail):C1.obj[st==='intro'?'meet':st==='top'?'light':st];if(!ob)return null;return st==='ask'?[ob[0]+` (${min(3,K.SV.q.length)}/3)`,ob[1]+` (${min(3,K.SV.q.length)}/3)`]:ob},
 qtext:id=>QTEXT[id],
 talk(id){const s=S(),st=s.st;
  if(id==='sakhr_n'){runD('sakhrNight','sakhr');return true}
  if(id==='nawwar'&&st==='meet'){runD('nawwar1','nawwar',{done:()=>K.setSt('ask')});return true}
  if(id==='nawwar'&&st==='ask'){runD('nawwarHint','nawwar');return true}
  if(id==='samar'&&st==='house'){K.run(C1.d.samar,{who:'samar',done:toNight});return true}
  if(st==='ask'&&QUEST.includes(id)&&!K.SV.q.includes(id)){const L=C1.q[id];K.run([[id,...L[0]],[id,...L[1]],[id,...L[2],{q:id}]],{who:id,done:()=>{if(K.SV.q.length>=3&&S().st==='ask'){K.setSt('house');K.run(C1.d.three,{})}}});return true}
  if(id==='ghaida'&&st==='done'){runD('ghaidaSail','ghaida',{done:()=>{if(K.SV.travel)K.seaMap()}});return true}
  if(id==='samar'){K.run(C1.chat.samar.map(l=>['samar',...l]),{who:'samar'});return true}
  return false},
 fx(k){const s=S();if(k==='finale')fin.pend=1;if(k==='light'){s.f.lit=1;litT=K.clock}if(k==='giants'){s.f.giants=1;K.cam.look=[-140,30,430]}if(k==='done'){s.st='done';K.keep();K.hud()}},
 near(d,bd){const s=S(),st=s.st,h=hero();
  if(K.scn==='in'){if(d(samar.x,samar.z)<2.6)return{t:UI.talk,go:()=>K.talk('samar')};if(h.z>4.4)return{t:UI.leave,go:leaveHouse};return{none:1}}
  if(K.scn==='top')return st==='done'||!s.f.lit?{t:[TALE.g('[[انزل|انزلي]]'),'Go down'],go:descend}:{none:1};
  const dh=d(20,-33.6),dl=d(63,95.4);if(dh<2.6&&dh<bd)return{t:UI.enter,go:enterHouse};if(dl<2.6&&dl<bd+.8&&(st==='light'||st==='done'))return{t:UI.climb,go:climb};return null},
 story(n){const s=S(),st=s.st;if(grandOn()&&n.id in RING){const a=RING[n.id]/6*TAU+.5;return[20+cos(a)*6.2,-14+sin(a)*6.2,Math.atan2(-cos(a),-sin(a)),'idle']}if(n.id==='nawwar'){if(st==='light'&&s.f.companion)return'follow';if(st==='done'||st==='light'&&!s.f.companion)return[60.5,93.5,0,'idle']}
  if(n.id==='sakhr'&&st==='light'&&!s.f.companion)return s.f.sakhrMet?[61.5,94.5,0,'idle']:[61.4,68,-PI/2,'fish'];if(n.id==='sakhr'&&st==='done'&&!s.f.companion)return[61.5,94.5,0,'idle'];
  if(n.id==='ghaida'&&(st==='intro'||st==='done'))return[11.8,63,-PI/2,'idle'];return null},
 npcPre(n){if(K.scn==='top'&&n.id==='nawwar'&&S().f.companion){if(!n.talk){const a=.42;n.x=63+sin(a)*2.75;n.z=99+cos(a)*2.75;n.h=a}n.y=Y0+20.3;n.mv=0;n.hid=0;return true}},
 npcPost(n){const s=S(),lighter=n.act==='lamps'||n.id==='nawwar'&&s.st==='light'&&s.f.companion;if(lighter&&(n.id==='nawwar'||K.tday>.72))for(const l of K.lamps)if(!l.on&&(l.grp!=='jetty'||n.id==='nawwar')&&Math.hypot(l.p[0]-n.x,l.p[2]-n.z)<(n.id==='nawwar'?4:2.4))l.on=1},
 roam:{play(n){if(Math.hypot(n.x-20,n.z+14)>12){n.path=K.astar(n.x,n.z,20,-7.5);n.pi=0}else{const a=Math.atan2(n.z+14,n.x-20)+(Math.random()-.5)*1.6,R=4+Math.random()*3.5;n.path=[[20+cos(a)*R,-14+sin(a)*R]];n.pi=0;n.wait=.5+Math.random()*2}},
  porter(n){n.leg=!n.leg;n.path=K.astar(n.x,n.z,n.leg?-1:-11,n.leg?33.5:20.6);n.pi=0;n.wait=2+Math.random()*2},
  lamps(n){const L=LAMPS_ROUTE().filter(l=>!l.on);if(L.length){L.sort((a,b)=>Math.hypot(a.p[0]-n.x,a.p[2]-n.z)-Math.hypot(b.p[0]-n.x,b.p[2]-n.z));const l=L[0];n.path=K.astar(n.x,n.z,l.p[0]+.9,l.p[2]-(l.p[2]>0?1.2:-1.2))||[[l.p[0],l.p[2]]];n.pi=0;n.wait=1.2}}},
 timeFlows:()=>!grandOn()&&S().st!=='light'&&S().st!=='top',
 wet:()=>{const s=S();return s.st==='light'&&!s.f.companion&&!s.f.lit?1:0},
 tick(){const s=S(),st=s.st,t=K.tday,night=t>.76||t<.24,deep=t>.86||t<.24,want=l=>l.grp==='jetty'?(st==='done'?night:st==='light'&&s.f.companion?null:false):l.grp==='house'||l.grp==='quay'?night:deep?true:null;
  for(const l of K.lamps){const w=want(l);if(w!=null&&!!l.on!==w)l.on=w?1:0;if(w==null&&!night&&l.on&&t>.24&&t<.3)l.on=0}
  if(grandOn()&&K.scn==='out'&&!TALE.busy()&&!s.f.gathered&&Math.hypot(hero().x-20,hero().z+14)<12.5){s.f.gathered=1;K.run(GR.d.gather,{who:'samarO',dict:GR.d,done:()=>{if(fin.pend){fin.pend=0;startFinale()}}})}
  const h=hero();if(st==='light'&&K.scn==='out'&&!TALE.busy()&&h.x>59&&h.x<67&&h.z>40){if(!s.f.companion&&!s.f.sakhrMet&&Math.hypot(h.x-61.4,h.z-68)<4.5){s.f.sakhrMet=1;W.talk('sakhr_n')}if(s.f.companion&&!s.f.walk&&h.z>46){s.f.walk=1;runD('nawwarWalk','nawwar')}}},
 marker(n){const s=S();if(grandOn())return n.id==='samarO'&&!s.f.gathered;return s.st==='ask'&&QUEST.includes(n.id)&&!K.SV.q.includes(n.id)||s.st==='meet'&&n.id==='nawwar'||s.st==='done'&&!K.SV.travel&&n.id==='ghaida'},
 goal(){if(grandOn())return[20,-14];const st=S().st;return st==='house'?[20,-34]:st==='light'?[63,96]:null},
 glows(){const s=S(),v=[];if(fin.t>=0){const P=[20,70,-14],n=max(12,min(40,K.SV.q.length*3));for(let i=0;i<n;i++){const a=i*2.39996,R=3+(i%7)*1.2,u=ss(0,1,(fin.t-i*.08)/7),st=[20+cos(a)*R,3+(i%5)*.6,-14+sin(a)*R];v.push(lerp(st[0],P[0],u),lerp(st[1],P[1],u)+sin(K.clock*2+i)*(1-u),lerp(st[2],P[2],u),1,.85,.5,1.4,0)}v.push(...P,1,.95,.8,2+ss(5,9.5,fin.t)*160,0)}if(s.f.lit&&K.scn!=='in')v.push(63,Y0+21.8,99,...(s.f.light==='own'?[1,.86,.55]:[.85,.95,1]),4.5,0);if((s.f.giants||s.st==='done')&&K.scn!=='in')v.push(-248,18,406,1,.8,.4,40,0);return v},
 drawOut(fr,o){const s=S(),c=K.clock;set({fd:.0021});if(s.f.giants||s.st==='done')draw(giants);set({fd:fr.fd});
  for(const b of boats.concat([ship])){const y=sin(c*1.3+b.ph)*.08-.05;TOON.mesh(b.m,trs([b.x,y,b.z],b.yaw,b.s,sin(c*.9+b.ph)*.02,sin(c*1.1+b.ph)*.03),fr)}
  TOON.mesh(lhRoom,I4(),{...fr,outline:false},null,0);
  if(s.f.lit&&K.scn!=='cine'){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);gl.disable(gl.CULL_FACE);const k=min(1,(c-litT)/3);set({M:trs([63,Y0+21.8,99],c*.45,k),ow:0,sk:0,fd:.0015});draw(beam);set({fd:fr.fd});gl.depthMask(true);gl.disable(gl.BLEND)}},
 drawIn(fr){gl.clearColor(...INSIDE.fog,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);const F2={...fr,P:INSIDE,L:norm([.3,.8,.5]),fd:.02,lamp:1};use('tn',TOON.uni(F2));TOON.mesh(inside,I4(),F2);K.chars(F2,[samar]);K.glows(F2,1)},
 intro(){K.scn='cine';cineT=0;K.tday=.7;S().st='intro';K.cineRun(C1.intro,K.env.calm?3.5:5.4,()=>{K.scn='out';K.setSt('meet');K.place(hero(),10.5,58,PI);hero().safe=[10.5,58];K.cam.yaw=0;K.cam.pitch=.36;K.cam.snap=1;K.fade(()=>{})})},
 cine(dt){if(fin.t>=0){fin.t+=dt;const u=ss(0,1,fin.t/7);return{e:[20,4,18],t:[20,lerp(6,62,u),-14]}}cineT+=dt;const u=ss(0,1,cineT/22);ship.z=lerp(190,60,ss(0,.92,u));return{e:[lerp(-40,16,u),lerp(46,9,u),lerp(170,84,u)],t:[10,lerp(10,4,u),lerp(40,58,u)]}},
 enter(arrive){const s=S();if(grandOn()){K.tday=.88;s.t=.88;for(const id in RING){const n=npc(id),q=W.story(n);if(n&&q){K.place(n,q[0],q[1],q[2]);n.spot=-1}}}if(s.st==='top')s.st='light';for(const l of K.lamps)l.on=0;if(K.tday>.8||K.tday<.24)for(const l of K.lamps)if(l.grp!=='jetty'||s.st==='done')l.on=1;ship.z=60},
 arrive(){if(grandOn()){K.tday=.88;S().t=.88;TALE.say1(GR.arrive,4600)}else TALE.say1(TALES.harbor2.back,4200)}};
let cineT=0;
HB.def(W);
})();
