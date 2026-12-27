// أرخبيل الرحّالة: جزيرة أرشيف وأربع جزر، لكل جزيرة لوحة بمصدرها ووسم: تاريخ أو أدب أو خيال.
// The Travelers' Archipelago: an archive island and four islands, each with a sourced plaque and a tag (history, literature or fiction).
(()=>{const K=HB.K,I=TALES.isles,hx=h=>rgb(h),{TB,pal,I4}=TOON,tx=p=>TALE.tx(p);
const ISL={archive:[0,0,21,4],battuta:[75,-55,26,3.2],sindbad:[75,65,27,3],firnas:[-75,-55,25,3.6],hayy:[-70,65,26,3]};
const HILL=[-82,76,15,12],TWR=[-75,-56],TWT=22,CIRC=[-82,-40],STONE=[-82,76];
function H(x,z){let y=-6;for(const k in ISL){const[cx,cz,R,t]=ISL[k],s=((x-cx)**2+(z-cz)**2)/(R*R);if(s<1)y=max(y,-5+(t+5)*Math.sqrt(1-s*s))}
 const s=((x-HILL[0])**2+(z-HILL[1])**2)/(HILL[2]**2);if(s<1)y=max(y,3+(HILL[3]-3)*(1-s)*(1-s*.3));return y}
const gy=(x,z)=>max(0,H(x,z));
const STE={battuta:[66,-46],sindbad:[68,56],firnas:[-66,-46],hayy:[-60,56]},TAGC={history:0x3d6fd0,lit:0x3fa86a,fiction:0x8a5ad8};
const ST=[{p:[12,-12],to:'battuta'},{p:[12,12],to:'sindbad'},{p:[-12,-12],to:'firnas'},{p:[-12,12],to:'hayy'},{p:[59,-41],to:'archive'},{p:[59,52],to:'archive'},{p:[-60,-41],to:'archive'},{p:[-55,52],to:'archive'}];
const ARR={battuta:[61,-44],sindbad:[61,54],firnas:[-62,-43],hayy:[-57,54],archive:[0,15]};
let steM={},egg,whale,gazM,boats=[],gaz=[],dict=null,prevAir=0;
function build(K){const{chunk,rect,circ,lamp,tree,TB}=K,r=rngOf(1354),G=K.W.data.grid,[X0,Z0,CS,GW,GH]=K.W.grid;
 for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const x=X0+(i+.5)*CS,z=Z0+(j+.5)*CS;G.G[j*GW+i]=H(x,z)>.6?(Math.hypot(H(x+.5,z)-H(x-.5,z),H(x,z+.5)-H(x,z-.5))<1.1?1:3):0}
 {const S=1.6;for(const k in ISL){const[cx,cz,R]=ISL[k];for(let x=cx-R-2;x<cx+R+2;x+=S)for(let z=cz-R-2;z<cz+R+2;z+=S){const P=[[x,z],[x,z+S],[x+S,z+S],[x+S,z]],Y=P.map(p=>H(p[0],p[1]));if(max(...Y)<-3)continue;const b=chunk(x,z),z3=[0,0,0];
  const V=P.map((p,i)=>[p[0],Y[i],p[1]]),N=P.map(p=>norm([H(p[0]-.5,p[1])-H(p[0]+.5,p[1]),1,H(p[0],p[1]-.5)-H(p[0],p[1]+.5)])),
   Cc=P.map((p,i)=>Y[i]<.9?hx(0xf0dcae):k==='battuta'?mixc(hx(0xd9b878),hx(0xc8a060),(sin(p[0]*.4)+1)/2):k==='sindbad'?mixc(hx(0x8cc46a),hx(0xd9c890),.4):mixc(hx(0x6aa45a),hx(0x94c06a),(sin(p[0]*.3+p[1]*.2)+1)/2));
  for(const t of[[0,1,2],[0,2,3]])for(const i of t)b.vx(V[i],N[i],Cc[i],0,z3)}}}
 // الأرشيف: قبّة وأوراق متناثرة
 {const b=chunk(0,0),y=H(0,0)-.3;b.cyl([0,y,0],[0,y+5,0],6,6,hx(0xf2e2c4),0,18);b.ell([0,y+5,0],[6.4,5,6.4],hx(0x2f8f8a),0,12,{cut:.5});b.ell([0,y+10.2,0],.5,hx(0xf0c060),0,6);
  b.box([0,y,5.95],[2,2.8,.3],hx(0x5a3a2a),0);for(let i=0;i<8;i++){const a=i/8*TAU;if(abs(a-PI/2)<.4)continue;b.quad([cos(a)*6.03-sin(a)*.5,y+2,sin(a)*6.03+cos(a)*.5],[cos(a)*6.03+sin(a)*.5,y+2,sin(a)*6.03-cos(a)*.5],[cos(a)*6.03+sin(a)*.5,y+3.4,sin(a)*6.03-cos(a)*.5],[cos(a)*6.03-sin(a)*.5,y+3.4,sin(a)*6.03+cos(a)*.5],hx(0x2a3550),1)}
  circ(0,0,6.2,2);for(let i=0;i<70;i++){const a=r()*TAU,d=7+r()*10,x=cos(a)*d,z=sin(a)*d,yy=H(x,z)+.03,s=.25+r()*.2,q=r()*PI;b.ol=0;b.quad([x-cos(q)*s,yy,z-sin(q)*s],[x-sin(q)*s,yy,z+cos(q)*s],[x+cos(q)*s,yy,z+sin(q)*s],[x+sin(q)*s,yy,z-cos(q)*s],hx(0xfbf6ea),5);b.ol=1}
  for(const a of[.4,2,3.6,5.2])lamp(cos(a)*9,sin(a)*9,'isl')}
 // الطريق الطويل: حجارة المدن
 {const pts=[[56,-44],[62,-48],[68,-53],[74,-58],[80,-60],[86,-62],[90,-66],[93,-58]];pts.forEach(([x,z],i)=>{const b=chunk(x,z),y=H(x,z);b.box([x,y-.2,z],[.8,1.3,.5],hx(0xc8b89a),0,{yaw:i*.3});b.box([x,y+1.1,z],[.9,.18,.6],hx([0xc0563c,0x3f7f8c,0xe0874a,0x2f8f8a,0x5a6c9c,0x9c3d43,0xd9a441,0xc0563c][i]),0,{yaw:i*.3});circ(x,z,.6,3)});
  const b=chunk(80,-56);b.ol=0;for(let i=0;i<16;i++){const a=i/16*TAU,e=a+TAU/16,R=i%2?3:5;b.tri([80,H(80,-56)+.05,-56],[80+cos(a)*R,H(80,-56)+.05,-56+sin(a)*R],[80+cos(e)*3.4,H(80,-56)+.05,-56+sin(e)*3.4],i%2?hx(0xf2e6cc):hx(0x3d5f9a),5)}b.ol=1}
 // البيضة الكبيرة، والحوت الجزيرة، والسفينة الغارقة
 {const x=84,z=72,b=chunk(x,z),y=H(x,z);b.ell([x,y+5.5,z],[4.6,6.2,4.6],hx(0xfbf6ea),0,12);for(let i=0;i<20;i++){const a=r()*TAU,v=r()*2-1;b.ell([x+cos(a)*4.4*Math.sqrt(1-v*v),y+5.5+v*6,z+sin(a)*4.4*Math.sqrt(1-v*v)],.35,hx(0xc8b8a0),0,3)}circ(x,z,4.8,2);
  b.ell([x,y+.2,z],[6,1,6],hx(0x8a6a4a),0,8,{cut:.5})}
 {const b=new TB,c=hx(0x3a5a8a);b.ell([0,0,0],[10,4,22],c,0,12,{cut:.6});b.ell([0,-.5,-20],[6,3,6],c,0,8);b.ell([4.5,1,-14],[.9,1.2,1.2],hx(0xffffff),5,6);b.ell([5,1,-14],[.4,.6,.6],hx(0x1a1630),5,5);
  for(let i=0;i<5;i++)b.cyl([(r()-.5)*8,3,(r()-.5)*24],[(r()-.5)*8,6+r()*3,(r()-.5)*24],.2,.15,hx(0x7a5a3a),0,5);b.ell([-2,6.5,2],[2.6,1.8,2.6],hx(0x4f9a4a),0,6);b.ell([2,7,-6],[2.2,1.6,2.2],hx(0x5aa250),0,6);whale=b.buf()}
 boats.push(K.boat(56,80,.9,r,1));
 // برج الجناحين ودائرة الهبوط
 {const[x,z]=TWR,b=chunk(x,z),y=H(x,z)-.3;b.cyl([x,y,z],[x,TWT,z],2.6,2.2,hx(0xe8d2a8),0,12);b.cyl([x,TWT,z],[x,TWT+.4,z],3.6,3.6,hx(0xa8443c),0,14);for(let i=0;i<14;i++){const a=i/14*TAU;b.cyl([x+cos(a)*3.5,TWT+.4,z+sin(a)*3.5],[x+cos(a)*3.5,TWT+1.3,z+sin(a)*3.5],.05,.05,hx(0x5a3a2a),0,3,0)}
  for(const s of[-1,1]){b.quad([x,TWT+2,z+.3],[x+s*2.6,TWT+1.4,z-.6],[x+s*2.2,TWT+1.6,z-1.6],[x,TWT+2,z-.8],hx(0xf2e6cc),8);b.quad([x,TWT+2,z-.8],[x+s*2.2,TWT+1.6,z-1.6],[x+s*2.6,TWT+1.4,z-.6],[x,TWT+2,z+.3],hx(0xd8c8a8),8)}b.cyl([x,TWT+.4,z-.3],[x,TWT+2,z-.3],.06,.06,hx(0x5a3a2a),0,4);
  b.box([x,y,z+2.45],[1.2,2.2,.3],hx(0x5a3a2a),0);circ(x,z,2.7,2);
  const[cx,cz]=CIRC,yc=H(cx,cz);for(let i=0;i<18;i++){const a=i/18*TAU;b.ell([cx+cos(a)*4,yc,cz+sin(a)*4],[.4,.3,.4],i%2?hx(0xf2e6cc):hx(0xa8443c),0,4)}}
 // جزيرة الظبية: كوخ وتلّ وحجر
 {const x=-64,z=70,b=chunk(x,z),y=H(x,z);b.cyl([x,y-.3,z],[x,y+2.4,z],2.4,2.3,hx(0xc8a46a),0,10);b.cyl([x,y+2.4,z],[x,y+4.6,z],3.2,.1,hx(0xb0a050),0,10);b.box([x,y,z-2.38],[1,1.8,.2],hx(0x3a2a1a),0);circ(x,z,2.5,2);
  const[sx,sz]=STONE,sy=H(sx,sz);b.ell([sx,sy,sz],[1.3,.8,1],hx(0xb8b0a8),0,6);circ(sx,sz,1.3,3);for(let i=0;i<8;i++)tree(-72+r()*-22,56+r()*28,r,r()<.5,.9)}
 for(let i=0;i<3;i++)gaz.push({a:r()*TAU,R:5+i*3,c:[-70+i*2,62],s:.18+r()*.1});
 {const b=new TB,c=hx(0xc8904a);b.ell([0,1,0],[.35,.32,.7],c,0,8);b.cyl([0,1.1,.55],[0,1.65,.8],.12,.1,c,0,6);b.ell([0,1.75,.95],[.16,.17,.28],c,0,6);for(const[sx,sz]of[[-.2,-.45],[.2,-.45],[-.2,.45],[.2,.45]])b.cyl([sx,.75,sz],[sx,0,sz],.05,.04,shade(c,.7),0,4);
  for(const s of[-1,1])b.cyl([s*.08,1.9,.9],[s*.15,2.25,.78],.03,.015,hx(0x3a2a1a),0,3);b.ell([.1,1.82,1.15],.04,hx(0x1a1630),5,3);b.ell([-.1,1.82,1.15],.04,hx(0x1a1630),5,3);gazM=b.buf()}
 // اللوحات
 for(const k in STE){const[x,z]=STE[k],y=H(x,z);circ(x,z,.9,3);steM[k]=[0,1].map(t=>{const b=new TB;b.box([x,y-.3,z],[1.8,2.8,.4],hx(0xd8d0c4),0);b.box([x,y+2.5,z],[2,.3,.5],t?hx(TAGC[I.plaque[k].tag]):hx(0x9a9088),0);if(t)b.ell([x,y+3.1,z],.35,hx(TAGC[I.plaque[k].tag]),3,6);return b.buf()})}
 // القوارب على الشواطئ
 for(const s of ST){const[x,z]=s.p,c=ISL[s.to==='archive'?Object.keys(STE).find(k=>Math.hypot(STE[k][0]-x,STE[k][1]-z)<16):'archive'];const dx=x-(c?c[0]:0),dz=z-(c?c[1]:0),d=Math.hypot(dx,dz)||1;boats.push(K.boat(x+dx/d*4,z+dz/d*4,Math.atan2(dx,dz),r));circ(x,z,.5,3)}
 {const b=new TB;b.ol=0;b.quad([-900,0,900],[900,0,900],[900,0,-900],[-900,0,-900],hx(0x2fa0b8),2);K.W.data.sea=b.buf()}
 {const b=new TB;b.ol=0;b.cyl([-500,-5,-300],[-500,150,-300],14,9,hx(0xd8ecf8),0,8);for(let i=0;i<10;i++){const a=i/10*TAU;b.ell([cos(a)*560,-3,sin(a)*560],[50,10+r()*16,36],hx(0x8aa6c8),7,10,{cut:.5})}K.W.data.far=b.buf()}}
/* ---------- السكان ---------- */
const sk=K.sk,LOOK={rayhana:{skin:sk[1],scarfHead:[.25,.45,.7],coat:[.92,.86,.7],skirt:[.3,.42,.6],eye:[.35,.25,.15],smile:1,bag:[.6,.4,.25],goggles:0,lantern:0},
 qamar:{skin:sk[2],scarfHead:[.95,.6,.25],coat:[.18,.36,.55],pants:[.25,.25,.3],eye:[.3,.22,.15],belt:[.6,.4,.2],smile:1}};
const DAY={rayhana:[[0,1,1.5,9.5,0,'idle']],qamar:[[0,1,8.6,13.8,-.8,'idle']]};
const KEYS=[[0,pal(0x0c1a30,0x1a3050,0x2c4a68,0x8ab0e0,0x30507a,0x182434,0x1e3450,0x34507a,0x1c3050,1)],[.25,pal(0x4a70b0,0xf0b090,0xffd8a0,0xffc888,0xb0c0e0,0x8a7a62,0xf4c8a0,0xfff0d0,0xd8a088,.12)],
 [.4,pal(0x1e8ad8,0x78c8f0,0xf0f4e0,0xfff0c8,0x98c8e0,0x9a9070,0xd8ecf0,0xffffff,0xa8cce0,0)],[.62,pal(0x2a80d0,0x88c4ec,0xfaecc0,0xffe0a8,0xa8c4d8,0x9a8a66,0xf0e4c8,0xfff8e8,0xc8c4c0,0)],
 [.75,pal(0x2c4a8a,0xe88a6a,0xffb060,0xff9850,0xc89898,0x705048,0xf4a878,0xffd09a,0xa06a78,.32)],[.83,pal(0x14204a,0x3e3c7e,0xc87068,0x9a7ad0,0x50589a,0x282640,0x463a6e,0x7a6aa8,0x2a2a58,.8)]];
/* ---------- القصة ---------- */
const S=()=>K.S,hero=()=>K.hero;
function D(){if(dict)return dict;dict={...I.d};for(const k in I.plaque){const p=I.plaque[k];dict['read_'+k]=[...p.lines.map(l=>['stele',...l]),['sys',`${I.ui.source[0]}: ${p.src[0]}`,`${I.ui.source[1]}: ${p.src[1]}`],{go:'ask_'+k}];
 dict['ask_'+k]=[{choice:['history','lit','fiction'].map(t=>({t:I.tags[t],set:t===p.tag?{['ok_'+k]:1}:{},go:t===p.tag?'right_'+k:'wrong_'+k})),ask:I.askTag}];
 dict['right_'+k]=[['rayhana',...I.right[p.tag]]];dict['wrong_'+k]=[['rayhana',...I.wrong],{go:'ask_'+k}]}return dict}
const run=(k,o={})=>K.run(D()[k],{dict:D(),...o});
function read(k){const s=S();run('read_'+k,{done:()=>{if(!s.f['ok_'+k])return;TALE.say1(I.ui.tagged(I.tags[I.plaque[k].tag]),2200);
 const nx={battuta:'road',sindbad:'egg'}[k];const fin=()=>{if(s.st==='tag2'&&s.f.ok_battuta&&s.f.ok_sindbad)K.setSt('back1');if(k==='firnas'&&s.st==='firnas')K.setSt('glide');if(k==='hayy'&&s.st==='hayy')K.setSt('hill');K.hud()};
 if(nx&&!s.f['done_'+nx]){s.f['done_'+nx]=1;setTimeout(()=>run(nx,{done:fin}),K.env.calm?0:500)}else fin()}})}
function boatTo(to){const p=ARR[to];K.fade(()=>{K.place(hero(),p[0],p[1],hero().h);hero().air=0;hero().safe=[p[0],p[1]];K.cam.snap=1;TALE.say1(I.isl[to],2000)})}
function climb(){const s=S();K.fade(()=>{K.scn='top';const h=hero();h.x=TWR[0];h.z=TWR[1]+2.2;h.y=TWT+.4;h.h=Math.atan2(CIRC[0]-TWR[0],CIRC[1]-TWR[1]);K.cam.yaw=h.h+PI;K.cam.pitch=.3;K.cam.snap=1;
 if(!s.f.towerTalk){s.f.towerTalk=1;setTimeout(()=>{if(!K.SV.glider){K.SV.glider=1;K.hud()}run('tower',{who:null})},K.env.calm?50:700)}})}
function jump(){const h=hero();K.scn='out';h.air=1;h.vy=.6;h.st=4.5;h.safe=[ARR.firnas[0],ARR.firnas[1]];prevAir=1}
const W={id:'isles',title:()=>I.title,grid:[-140,-140,.5,560,560],gy,keys:KEYS,DAY,LOOK,colors:{rayhana:'#9ad0ff',qamar:'#ffb870',stele:'#e8e0d0'},chat:I.chat,
 start:[...ARR.archive,PI],dock:[...ARR.archive,PI],fresh:()=>({st:'intro',f:{},t:.4}),build,fd:.004,farFd:.0011,mapScale:1.4,drawDist:280,
 get dict(){return D()},
 obj(){return I.obj[S().st]||null},qtext:id=>I.qt[id],
 talk(id){const s=S(),st=s.st;if(id==='rayhana'){if(st==='meet'){run('meet',{who:'rayhana',done:()=>K.setSt('tag2')});return true}
   if(st==='back1'){run('back1',{who:'rayhana',done:()=>K.setSt('firnas')});return true}if(st==='back3'){run('back3',{who:'rayhana'});return true}}return false},
 fx(k){const s=S();if(k==='dawn'){K.tday=.25;s.t=.25}if(k==='grand'){K.SV.grand=1}if(k==='idone'){s.st='done';K.keep();K.hud()}},
 near(d,bd){const s=S(),h=hero();if(K.scn==='top')return{t:[TALE.g('[[اقفز|اقفزي]] [[وانزلق|وانزلقي]]'),'Jump and glide'],go:jump};
  for(const k in STE)if(d(...STE[k])<2.6)return{t:I.ui.read,go:()=>read(k)};
  for(const st of ST)if(d(...st.p)<2.6)return{t:I.ui.boat(I.isl[st.to]),go:()=>boatTo(st.to)};
  if(s.st==='glide'&&d(TWR[0],TWR[1]+2.6)<2.4)return{t:I.ui.climb,go:climb};
  if(s.st==='hill'&&d(...STONE)<2.6)return{t:I.ui.hill,go:()=>run('hill',{done:()=>K.setSt('back3')})};return null},
 constrain(h){const dx=h.x-TWR[0],dz=h.z-TWR[1],d=Math.hypot(dx,dz);if(d>3.1){h.x=TWR[0]+dx/d*3.1;h.z=TWR[1]+dz/d*3.1}h.y=TWT+.4},
 story(n){const s=S();if(n.id==='qamar'&&(s.st==='glide'))return[TWR[0]+5,TWR[1]+6,0,'idle'];if(n.id==='qamar'&&(s.st==='hill'))return[ARR.hayy[0]+2,ARR.hayy[1]+1,PI,'idle'];return null},
 timeFlows:()=>S().st==='done'||S().st==='tag2',wet:()=>0,
 tick(dt){const s=S(),h=hero();if(s.st==='intro'&&K.scn==='out'&&!TALE.busy())K.setSt('meet');for(const l of K.lamps){const w=K.tday>.76||K.tday<.24;if(!!l.on!==w)l.on=w?1:0}
  for(const g of gaz)g.a+=dt*g.s;
  if(s.st==='glide'&&h.air&&s.f.study)h.vy=max(h.vy,-.95);
  if(s.st==='glide'&&prevAir&&!h.air&&K.scn==='out'){prevAir=0;if(Math.hypot(h.x-CIRC[0],h.z-CIRC[1])<4.6){TALE.say1(I.ui.land,2000);run('landed',{who:'qamar',done:()=>K.setSt('hayy')})}else TALE.say1(I.ui.miss,2400)}else if(h.air)prevAir=1},
 marker(n){const s=S();return s.st==='meet'&&n.id==='rayhana'||(s.st==='back1'||s.st==='back3')&&n.id==='rayhana'},
 goal(){const s=S(),st=s.st;if(st==='tag2')return s.f.ok_battuta?STE.sindbad:STE.battuta;return st==='firnas'?STE.firnas:st==='glide'?CIRC:st==='hayy'?STE.hayy:st==='hill'?STONE:(st==='back1'||st==='back3'||st==='meet')?[0,9]:null},
 glows(){const s=S(),v=[];for(const k in STE)if(s.f['ok_'+k]){const[x,z]=STE[k],c=rgb(TAGC[I.plaque[k].tag]);v.push(x,H(x,z)+3.1,z,...c,2.6,0)}if(s.st==='glide')v.push(CIRC[0],H(...CIRC)+.4,CIRC[1],1,.8,.4,5,0);return v},
 drawOut(fr){const s=S(),c=K.clock;for(const k in steM)TOON.mesh(steM[k][s.f['ok_'+k]?1:0],I4(),fr);
  TOON.mesh(whale,trs([108,-1.2+sin(c*.4)*.3,96],.5,1),fr);for(const b of boats)TOON.mesh(b.m,trs([b.x,sin(c*1.3+b.ph)*.08-.05,b.z],b.yaw,b.s,0,sin(c*1.1+b.ph)*.03),fr);
  for(const g of gaz){const x=g.c[0]+cos(g.a)*g.R,z=g.c[1]+sin(g.a)*g.R;TOON.mesh(gazM,trs([x,gy(x,z),z],-g.a,1),fr,null,.0024)}},
 enter(){const s=S();if(K.scn==='top')K.scn='out'},
 arrive(){const s=S();if(s.st==='intro'){K.scn='cine';cT=0;K.cineRun(I.intro,K.env.calm?3:4.6,()=>{K.scn='out';K.place(hero(),...ARR.archive,PI);hero().safe=ARR.archive.slice();K.cam.yaw=0;K.cam.snap=1;K.setSt('meet');TALE.say1(I.ch[0],3600)})}else TALE.say1(I.title,3000)},
 cine(dt){cT+=dt;const u=ss(0,1,cT/14),a=lerp(-.4,1.2,u),R=lerp(170,60,u);return{e:[cos(a)*R,lerp(70,25,u),sin(a)*R],t:[0,2,0]}},cineNoChars:()=>true,
 top(x,z,k){return k===2?H(x,z)+6:gy(x,z)},_dbg:{STE,ST,TWR,CIRC,STONE,ARR}};
let cT=0;
// الفصلان الثاني والثالث يُعلنان عند بلوغهما
HB.def(W);
const oldTick=W.tick;W.tick=function(dt){const s=S(),st=s.st;if(st!==W._lastSt){if(st==='firnas')TALE.say1(I.ch[1],3600);if(st==='hayy')TALE.say1(I.ch[2],3600);W._lastSt=st}oldTick(dt)};
})();
