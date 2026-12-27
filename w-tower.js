// برج المرايا: جزيرة صغيرة وبرج من سبعة طوابق. في كل طابق لغز مرايا يوصل شعاع النافذة إلى البلّورة.
// The Tower of Mirrors: a small island and a seven-floor tower; each floor is a mirror puzzle that carries the window's beam to a crystal.
(()=>{const K=HB.K,T=TALES.tower,hx=h=>rgb(h),{TB,pal,I4}=TOON,tx=p=>TALE.tx(p);
/* ---------- الجزيرة ---------- */
const RIS=36;
function H(x,z){const d=Math.hypot(x,z);if(d>RIS+6)return-4;const k=1-ss(RIS-6,RIS+6,d);return -4+k*(5.6+sin(x*.2)*cos(z*.17)*.4)}
function gy(x,z){return max(.0,H(x,z))}
const TOWER=[0,0],TR=7.2,DOOR=[0,TR+.6],DOCK=[0,40];
/* ---------- ألغاز الطوابق (مولّدة ومفحوصة: حلّ واحد يمرّ بكل المرايا) ---------- */
const PZ=[{"g":[".......",".......",".T..#..",".M.....",".......",".......","......."],"sr":3,"init":[1]},{"g":[".......",".#.....",".......",".M.T...",".M.....","....#..","......."],"sr":4,"init":[1,1]},
 {"g":[".#.....","....#..","....TM.",".......","....#..",".....M.","......."],"sr":5,"init":[0,1]},{"g":[".......","....#..",".....M#","M....M.","T......",".......","#......"],"sr":2,"init":[1,1,0]},
 {"g":[".......","...#..#","......M",".......",".M....M","#......",".T.#..."],"sr":2,"init":[1,0,1]},{"g":["M...M#.","..T.M..","......#",".......","M......","..#....","..#...."],"sr":4,"init":[0,1,1,1]}];
const N=7,CW=2.2,RR=10.8,cx=i=>(i-3)*CW;
function mirrorsOf(p){const m=[];p.g.forEach((r,z)=>[...r].forEach((c,x)=>{if(c==='M')m.push([x,z])}));return m}
function trace(p,st){const m=mirrorsOf(p);let x=-1,z=p.sr,dx=1,dz=0;const path=[[x,z]];for(let k=0;k<80;k++){x+=dx;z+=dz;if(x<0||z<0||x>=N||z>=N){path.push([x,z]);return{ok:0,path}}path.push([x,z]);const c=p.g[z][x];
 if(c==='#')return{ok:0,path};if(c==='T')return{ok:1,path};if(c==='M'){const i=m.findIndex(q=>q[0]===x&&q[1]===z);if(st[i]===0)[dx,dz]=[-dz,-dx];else[dx,dz]=[dz,dx]}}return{ok:0,path}}
/* ---------- البناء ---------- */
let pilM,towerTop,shards,room=[],mirM=[],beamM=null,beamPts=[],tgtM,doorM,lightCol,madarIn,echo,floorN=0,solved=0;
const TINT=[0xb8a6f0,0x8fd0e8,0x9ae8c8,0xf2d27a,0xf5a6a0,0xd8b0f0,0xfff6e0].map(hx);
function build(K){const{chunk,rect,circ,lamp,tree,TB}=K,r=rngOf(707),G=K.W.data.grid,[X0,Z0,CS,GW,GH]=K.W.grid;
 for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const x=X0+(i+.5)*CS,z=Z0+(j+.5)*CS;G.G[j*GW+i]=H(x,z)>.5?1:0}
 rect(-1.5,RIS-2,1.5,DOCK[1]+3,1);circ(...TOWER,TR+.1,2);
 // الأرض
 {const S=2;for(let x=-44;x<44;x+=S)for(let z=-44;z<44;z+=S){const P=[[x,z],[x,z+S],[x+S,z+S],[x+S,z]],Y=P.map(p=>H(p[0],p[1]));if(max(...Y)<-3)continue;const b=chunk(x,z),z3=[0,0,0];
  const V=P.map((p,i)=>[p[0],Y[i],p[1]]),Nn=P.map(p=>norm([H(p[0]-.5,p[1])-H(p[0]+.5,p[1]),1,H(p[0],p[1]-.5)-H(p[0],p[1]+.5)])),Cc=P.map((p,i)=>Y[i]<.6?hx(0xe8d6a8):mixc(hx(0x6aa45a),hx(0x8cbc62),(sin(p[0]*.3)+1)/2));
  for(const t of[[0,1,2],[0,2,3]])for(const i of t)b.vx(V[i],Nn[i],Cc[i],0,z3)}}
 // البرج: سبعة طوابق من المرايا
 {const b=chunk(0,0);let y=H(0,0)-1;for(let i=0;i<7;i++){const r0=TR-i*.42,h=8.4;b.cyl([0,y,0],[0,y+h,0],r0,r0-.3,mixc(hx(0xdfe8f4),TINT[i],.35),0,20);
   for(let k=0;k<10;k++){const a=k/10*TAU+i*.3,c=cos(a),s=sin(a);b.quad([c*(r0+.02)-s*.9,y+2,s*(r0+.02)+c*.9],[c*(r0+.02)+s*.9,y+2,s*(r0+.02)-c*.9],[c*(r0-.28)+s*.9,y+h-1.4,s*(r0-.28)-c*.9],[c*(r0-.28)-s*.9,y+h-1.4,s*(r0-.28)+c*.9],hx(0xeaf6ff),k%3?5:1)}
   b.cyl([0,y+h-.2,0],[0,y+h+.25,0],r0+.25,r0+.25,hx(0xf0c060),0,20);y+=h}
  b.cyl([0,y,0],[0,y+7,0],TR-3.2,.1,hx(0xf0c060),0,16);towerTop=[0,y+8,0];
  const f=[0,0,1];b.box([0,H(0,TR)-.1,TR-.2],[2.4,3.4,1],hx(0x4a2a5a),0);b.box([0,H(0,TR)+3.3,TR-.2],[3,.5,1.2],hx(0xf0c060),0)}
 // الطريق والرصيف والمصابيح والأشجار
 for(let z=RIS-2;z<DOCK[1]+3;z+=1.1){const b=chunk(0,z);b.box([0,-.25,z],[3,.25,1],shade(hx(0x8a6446),.9+((z*7)%3)*.06),0)}
 for(const[x,z]of[[-3,16],[3,16],[-3,26],[3,26],[-2.5,34],[2.5,34]])lamp(x,z,'path');
 for(let k=0;k<30;k++){const a=r()*TAU,d=12+r()*20,x=cos(a)*d,z=sin(a)*d;if(abs(x)<4&&z>8)continue;if(r()<.6)tree(x,z,r,r()<.3,.9);else{const b=chunk(x,z);b.ell([x,H(x,z)-.2,z],[1+r(),.7+r()*.6,1+r()],hx(0xa49aaa),0,5);circ(x,z,1.2,3)}}
 // البحر والأفق
 {const b=new TB;b.ol=0;b.quad([-900,0,900],[900,0,900],[900,0,-900],[-900,0,-900],hx(0x3a8fc0),2);K.W.data.sea=b.buf()}
 {const b=new TB;b.ol=0;for(let i=0;i<3;i++)b.ell([-480+i*60,-4,300+i*30],[60,18,30],hx(0x7f8fa8),7,10,{cut:.5});b.ell([-300,-3,600],[70,14,40],hx(0x6f8fb8),7,10,{cut:.5});b.cyl([-280,8,600],[-280,36,600],4,3,hx(0xf4efe4),0,8);
  for(let i=0;i<8;i++){const a=i/8*TAU;b.ell([cos(a)*640,-3,sin(a)*640],[50,12+r()*14,36],hx(0x8aa6c8),7,10,{cut:.5})}K.W.data.far=b.buf()}
 {const b=new TB;for(let i=0;i<14;i++){const a=i/14*TAU;b.box([cos(a)*12,0,sin(a)*12],[1.2,2,.1],hx(0xeaf6ff),5,{yaw:a})}shards=b.buf()}
 buildRoom(K)}
function buildRoom(K){room=[];for(let f=0;f<7;f++){const b=new TB,t=TINT[f];b.ol=0;b.cyl([0,-.4,0],[0,0,0],RR+.4,RR+.4,mixc(hx(0x3a3050),t,.25),0,32);b.ol=1;
  b.ol=0;for(let i=0;i<8;i++){const r0=RR-1-(i+1)*1.15,r1=RR-1-i*1.15,col=mixc(hx(0x2a2440),t,.14+(i%2)*.12);for(let k=0;k<32;k++){const a=k/32*TAU,e=(k+1)/32*TAU;b.quad([cos(a)*max(0,r0),.02+i*.001,sin(a)*max(0,r0)],[cos(e)*max(0,r0),.02+i*.001,sin(e)*max(0,r0)],[cos(e)*r1,.02+i*.001,sin(e)*r1],[cos(a)*r1,.02+i*.001,sin(a)*r1],col,5)}}
  for(let k=0;k<32;k++){const a=k/32*TAU,c=cos(a),s=sin(a);b.box([c*(RR+.3),0,s*(RR+.3)],[2.3,s>.15?1.1:7,.5],k%2?mixc(hx(0xdfe8f4),t,.4):hx(0xeaf6ff),k%2?0:5,{yaw:-a-PI/2})}
  b.box([0,6.8,0],[.1,.1,.1],t,0);room.push(b.buf())}
 const L=new TB;L.ol=0;L.cyl([0,0,0],[0,18,0],1.1,.25,hx(0x3a3428),3,16,0);lightCol=L.buf();
 const g=new TB;g.box([0,0,0],[.7,1.2,.7],hx(0x4a4a66),0);g.ell([0,1.6,0],[.55,.7,.55],hx(0x8fe8ff),3,8);tgtM=g.buf();
 const pc=new TB;pc.cyl([0,0,0],[0,3.2,0],.75,.65,hx(0x6a6488),0,10);pc.cyl([0,3.2,0],[0,3.5,0],.95,.95,hx(0xf0c060),0,10);pc.cyl([0,-.01,0],[0,.3,0],.95,.95,hx(0xf0c060),0,10);pilM=pc.buf();const d=new TB;d.box([0,0,0],[.5,4,3],hx(0xf0c060),0);d.box([.1,0,0],[.4,3.4,2.2],hx(0xfff1c8),3);doorM=d.buf()}
function mirMesh(x,z,s){const b=new TB,yaw=s===0?PI/4:-PI/4;b.cyl([x,0,z],[x,.35,z],.55,.5,hx(0x4a4a66),0,10);b.box([x,.35,z],[1.7,2.3,.14],hx(0xdff4ff),5,{yaw});b.box([x,.3,z],[1.9,.12,.24],hx(0xf0c060),0,{yaw});b.box([x,2.62,z],[1.9,.12,.24],hx(0xf0c060),0,{yaw});return b.buf()}
/* ---------- الطابق ---------- */
const S=()=>K.S,hero=()=>K.hero,P=()=>PZ[floorN-1];
function setupFloor(n){floorN=n;const s=S();s.floor=n;if(n<7){const p=P();if(!s.ms||s.msF!==n){s.ms=p.init.slice();s.msF=n}mirM=mirrorsOf(p).map(([x,z],i)=>[mirMesh(cx(x),cx(z),0),mirMesh(cx(x),cx(z),1)]);retrace(true)}else{mirM=[];if(beamM){gl.deleteBuffer(beamM.b);beamM=null}solved=0}}
function retrace(quiet){const p=P(),s=S(),r=trace(p,s.ms),b=new TB;b.ol=0;beamPts=[];const w=(x,z)=>{let X=cx(x),Z=cx(z);const d=Math.hypot(X,Z);if(d>RR){X*=RR/d;Z*=RR/d}return[X,1.4,Z]};
 const pts=r.path.map(([x,z])=>w(x,z));pts[0]=[-RR,1.4,cx(p.sr)];for(let i=1;i<pts.length;i++){const a=pts[i-1],c=pts[i];b.cyl(a,c,.09,.09,hx(0xfff1c0),3,6,0);beamPts.push(c)}
 if(beamM)gl.deleteBuffer(beamM.b);beamM=b.buf();const was=solved;solved=r.ok;if(r.ok&&!was&&!quiet){TALE.say1(T.ui.lit,2200);const k='f'+floorN+'b';if(T.d[k]&&!s.f['seen'+k]){s.f['seen'+k]=1;setTimeout(()=>K.run(T.d[k],{dict:T.d}),K.env.calm?0:900)}s.st='up';K.keep();K.hud()}}
function blocked(x,z){if(Math.hypot(x,z)>RR-.6)return true;if(floorN<7){const p=P();for(let j=0;j<N;j++)for(let i=0;i<N;i++){const c=p.g[j][i];if(c!=='.'&&Math.hypot(x-cx(i),z-cx(j))<(c==='#'?1:.85))return true}}
 if(echo&&!echo.hid&&Math.hypot(x-echo.x,z-echo.z)<.7)return true;return false}
function enterFloor(n,first){K.fade(()=>{K.scn='in';setupFloor(n);const h=hero();h.x=-2;h.z=RR-1.6;h.y=0;h.h=PI;h.air=0;madarIn.x=1.4;madarIn.z=RR-1.8;madarIn.h=PI;madarIn.y=0;K.cam.snap=1;K.cam.yaw=0;K.cam.pitch=.42;
  const s=S();s.st=n<7?(s.solvedF===n?'up':'solve'):'light';echo.hid=n>=7||n===6&&s.f.shut;echo.c=echoChar(n);K.keep();K.hud();
  const ci=n===1?0:n===3?1:n===6?2:-1;if(ci>=0&&first)TALE.say1(T.ch[ci],3600);else TALE.say1(T.floor(n),2200);
  if(!s.f['seen'+n]){s.f['seen'+n]=1;setTimeout(()=>K.run(T.d['f'+n],{dict:T.d,who:n<7?'echo':null}),K.env.calm?50:900)}})}
const echoCache={};function echoChar(n){return echoCache[n]||(echoCache[n]=CHAR.make({...LOOK.madar,coat:[.82,.9,1],pants:[.7,.78,.92],scarf:[1,.95,.75],eye:[1,.85,.4],h:.82+n*.07,w:1+n*.04}))}
function up(){const s=S();s.solvedF=0;if(floorN<7)enterFloor(floorN+1,true)}
function turn(i){const s=S();if(solved)return;s.ms[i]^=1;retrace(false);K.keep()}
function standLight(){const s=S();K.run(T.d.f7end,{dict:T.d,who:'madarIn',done:()=>{s.st='done';K.keep();K.hud();K.fade(()=>{K.scn='out';K.place(hero(),DOOR[0]+1.5,DOOR[1]+2.5,0);K.cam.yaw=PI;K.cam.snap=1})}})}
/* ---------- السكان ---------- */
const sk=K.sk,LOOK={madar:{h:.8,skin:sk[3],hair:[.85,.88,.95],hs:2,coat:[.45,.5,.75],pants:[.3,.3,.42],scarf:[.95,.8,.4],eye:[.35,.55,.85],smile:1,bag:[.6,.5,.4]}};
const DAY={madar:[[0,1,2.5,DOOR[1]+2.6,PI,'idle']]};
const KEYS=[[0,pal(0x0a0f2a,0x1a1e4a,0x3a3266,0x9aa0e8,0x3a3e7e,0x181a30,0x241f4a,0x40407a,0x221e48,1)],[.25,pal(0x5a5ab0,0xf0b0c8,0xffd8c0,0xffc8a0,0xb8b8e8,0x7a6a7a,0xf0c8d0,0xfff0e8,0xd0a0c0,.12)],
 [.4,pal(0x5a8ae0,0xa8c8f4,0xf0f0ff,0xfff4e0,0xb0c0e8,0x9a9aa0,0xe0e8ff,0xffffff,0xc0c8f0,0)],[.62,pal(0x4a7ad0,0xa0b8f0,0xf8e8e0,0xffe8c8,0xb8b8e0,0x9a8a90,0xf0e0e8,0xfff8f0,0xd0c0e0,0)],
 [.75,pal(0x3a3a90,0xc888c8,0xffb0a0,0xff9a8a,0xc098c8,0x6a5070,0xf0a8b0,0xffd8c8,0xa070b0,.32)],[.83,pal(0x161a4a,0x40408a,0xb070a0,0xa088e0,0x5058a0,0x282a48,0x483a78,0x7a70b8,0x2a2a60,.8)]];
const INS=pal(0x14122a,0x14122a,0x14122a,0xfff0d8,0xb8b0e8,0x3a3060,0x14122a,0,0,0);
const W={id:'tower',title:()=>T.title,grid:[-60,-60,.5,240,240],gy,keys:KEYS,DAY,LOOK,dict:T.d,colors:{madar:'#9ab8ff',echo:'#dff4ff'},chat:T.chat,start:[DOCK[0]+1.5,DOCK[1]-4,PI],dock:[DOCK[0]+1.5,DOCK[1]-4,PI],
 fresh:()=>({st:'intro',f:{},t:.6,floor:1}),build,fd:.0048,farFd:.0011,mapScale:2.6,
 init(){madarIn=Object.assign(K.mkNpc('madarIn',LOOK.madar),{id:'madar',inside:1});echo=Object.assign(K.mkNpc('echo',LOOK.madar),{id:'echo',x:0,z:-RR+1.4,h:0,y:0});echo.c=echoChar(1)},
 insiders:()=>[madarIn].concat(echo.hid?[]:[echo]),extra:id=>id==='madarIn'?madarIn:id==='echo'?echo:null,inY:0,
 inRoom:(x,z)=>!blocked(x,z),
 inCam(h,dt){const k=1-Math.exp(-dt*3);camI.x=lerp(camI.x,h.x*.6,k);camI.z=lerp(camI.z,h.z*.6,k);if(K.cam.snap){camI.x=h.x*.6;camI.z=h.z*.6}const q=cl(K.cam.base/8,.6,1.6);return{e:[camI.x,(floorN===7?14:18)*q,camI.z+15*q],t:[camI.x,floorN===7?1.5:0,camI.z-2.5]}},camClamp(e){const d=Math.hypot(e[0],e[2]);if(d>RR-.5){e[0]*=(RR-.5)/d;e[2]*=(RR-.5)/d}e[1]=min(e[1],7.5)},
 obj(){const s=S(),o=T.obj;return o[s.st]||null},qtext:id=>T.qt[id],
 talk(id){const s=S();if(id==='madar'&&s.st==='meet'){K.run(T.d.meet,{who:'madar',dict:T.d,done:()=>K.setSt('enter')});return true}
  if(id==='madar'&&K.scn==='in'){K.run(T.chat.madar.map(l=>['madar',...l]),{who:'madarIn'});return true}return false},
 fx(k){const s=S();if(k==='tdone'){s.st='done';K.keep();K.hud()}},
 near(d,bd){const s=S(),h=hero();if(K.scn==='in'){
   if(floorN<7){const m=mirrorsOf(P());let bi=-1,bq=1.9;m.forEach(([x,z],i)=>{const q=d(cx(x),cx(z));if(q<bq){bq=q;bi=i}});if(bi>=0&&!solved)return{t:T.ui.turn,go:()=>turn(bi)};
    if(solved&&d(RR-.8,0)<2.6)return{t:T.ui.up,go:up}}
   else if(s.st==='light'&&d(0,0)<2.2)return{t:T.ui.stand,go:standLight};
   if(floorN===1&&d(0,RR-.6)<2)return{t:T.ui.leave,go:()=>K.fade(()=>{K.scn='out';K.place(h,DOOR[0],DOOR[1]+1.5,0);K.cam.yaw=PI;K.cam.snap=1})};return{none:1}}
  if(d(...DOOR)<2.6&&s.st!=='meet'&&s.st!=='intro'&&s.st!=='done')return{t:T.ui.enter,go:()=>enterFloor(s.floor||1,!s.f.inside&&(s.f.inside=1))};return null},
 story(n){const s=S();if(n.id==='madar'&&K.scn==='out'){if(s.st==='done')return[1.5,DOCK[1]-6,PI,'idle'];if(s.st!=='intro'&&s.st!=='meet'){n.hid=1;return[2.5,DOOR[1]+2.6,PI,'home']}}return null},
 npcPre(n,dt){if(n===madarIn){n.bt-=dt;if(n.bt<0){n.blink=.13;n.bt=2+Math.random()*4}n.blink=max(0,n.blink-dt);const h=hero();let tx_=h.x+sin(h.h+2.2)*1.5,tz=h.z+cos(h.h+2.2)*1.5;
   if(floorN===7&&TALE.busy()){tx_=0;tz=0}const dx=tx_-n.x,dz=tz-n.z,dd=Math.hypot(dx,dz);if(dd>.5&&!n.talk){const sp=min(dd*2,3.2)*dt,nx=n.x+dx/dd*sp,nz=n.z+dz/dd*sp;if(!blocked(nx,nz)||floorN===7){n.x=nx;n.z=nz}n.h+=Math.atan2(sin(Math.atan2(dx,dz)-n.h),cos(Math.atan2(dx,dz)-n.h))*min(1,dt*6);n.mv=lerp(n.mv,1,dt*6);n.ph+=sp*2.6}else n.mv=lerp(n.mv,0,dt*6);n.y=0;return true}
  if(n===echo){n.mv=madarIn.mv;n.ph=madarIn.ph;n.blink=madarIn.blink;const th=Math.atan2(madarIn.x-n.x,madarIn.z-n.z);n.h+=Math.atan2(sin(th-n.h),cos(th-n.h))*min(1,dt*3);n.x=-madarIn.x*.2;n.y=0;return true}},
 timeFlows:()=>K.scn==='out',wet:()=>0,
 tick(){const s=S();if(s.st==='intro'&&K.scn==='out'&&!TALE.busy())K.setSt('meet');for(const l of K.lamps){const w=K.tday>.76||K.tday<.24;if(!!l.on!==w)l.on=w?1:0}},
 marker(n){const s=S();return s.st==='meet'&&n.id==='madar'},goal(){const s=S();return s.st==='enter'?DOOR:null},
 glows(){const v=[],c=K.clock;v.push(...towerTop,1,.92,.7,14+sin(c*1.5)*2,0);return v},
 drawOut(fr){const c=K.clock;TOON.mesh(shards,trs([0,towerTop[1]-10,0],c*.15,1),fr,null,.002);},
 drawIn(fr){gl.clearColor(...INS.fog,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);const F2={...fr,P:INS,L:norm([.3,.9,.4]),fd:.012,lamp:1};use('tn',TOON.uni(F2));
  TOON.mesh(room[floorN-1],I4(),F2);const s=S(),v=[];
  if(floorN<7){const p=P(),m=mirrorsOf(p);m.forEach((_,i)=>TOON.mesh(mirM[i][s.ms[i]],I4(),F2));p.g.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='T')TOON.mesh(tgtM,trs([cx(i),0,cx(j)],K.clock,1),F2);if(c==='#')TOON.mesh(pilM,trs([cx(i),0,cx(j)],0,1),F2)}));
   if(beamM){gl.disable(gl.CULL_FACE);set({M:I4(),ow:0,sk:0});draw(beamM)}for(const q of beamPts)v.push(...q,1,.92,.6,1.1,0);v.push(-RR+.2,1.4,cx(p.sr),1,.95,.75,4,0);
   p.g.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='T')v.push(cx(i),1.7,cx(j),.5,.95,1,solved?6:1.5,0)}));if(solved){TOON.mesh(doorM,trs([RR-.4,0,0],0,1),F2);v.push(RR-.8,2,0,1,.9,.6,5,0)}}
  else{gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);gl.disable(gl.CULL_FACE);set({M:I4(),ow:0,sk:0});draw(lightCol);gl.depthMask(true);gl.disable(gl.BLEND);v.push(0,17,0,1,1,.9,9,0,0,.3,0,1,.95,.8,4,0)}
  K.chars(F2,W.insiders());K.glows(F2,1,v)},
 enter(){const s=S();if(s.st==='solve'||s.st==='up'||s.st==='light')s.st='enter'},
 arrive(){const s=S();if(s.st==='intro'){K.scn='cine';cT=0;K.cineRun(T.intro,K.env.calm?3:4.6,()=>{K.scn='out';K.place(hero(),...W.dock);hero().safe=W.dock.slice(0,2);K.cam.yaw=0;K.cam.snap=1;K.setSt('meet')})}else TALE.say1(T.title,3000)},
 cine(dt){cT+=dt;const u=ss(0,1,cT/14),a=lerp(1.2,1.6,u),R=lerp(90,30,u);return{e:[cos(a)*R,lerp(20,8,u),sin(a)*R],t:[0,lerp(50,14,u),0]}},cineNoChars:()=>true,
 top(x,z,k){return k===2?(Math.hypot(x,z)<TR+.5?72:H(x,z)+6):gy(x,z)},
 _dbg:{solve(){const p=P(),k=p.init.length;for(let q=0;q<1<<k;q++){const st=[...Array(k)].map((_,i)=>q>>i&1);if(trace(p,st).ok){S().ms=st.slice();solved=0;retrace(false);return st}}},get floor(){return floorN},get solved(){return solved},mir:()=>mirrorsOf(P()).map(([x,z])=>[cx(x),cx(z)])}};
let cT=0;const camI={x:0,z:0};HB.def(W);
})();
