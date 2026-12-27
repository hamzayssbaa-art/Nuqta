{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const FOV=.87,TF=Math.tan(FOV/2);
let lang='ar';try{const q=new URLSearchParams(location.search).get('lang');lang=q||localStorage.nlang||(/^ar/.test(navigator.language)?'ar':'en');if(lang!=='en')lang='ar'}catch(e){}
const t=()=>T[lang],en=()=>lang==='en',kn=i=>en()?KINDS_EN[i][0]:KINDS[i].n;
let ok=true;try{if(!gl)throw 0;initGL()}catch(e){ok=false;console.error(e)}
let mode='home',W=1,H=1,dpr=1,VP,V3={},time=0,hopen=false;
const cam={yaw:.5,pitch:.28,dist:3,vy:0},J={z:10,to:10,anim:null};
let Q=1,slow=0,fast=0;
function size(){dpr=min(devicePixelRatio||1,1.75)*Q;W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;gl&&gl.viewport(0,0,cv.width,cv.height)}
addEventListener('resize',size);size();

/* ---------- سحب النقاط لمراحل الرحلة ---------- */
const CL=[];
function cloud(fn){const v=[],r=rngOf(7),g=()=>{let s=0;for(let i=0;i<4;i++)s+=r();return(s-2)*.85};fn((x,y,z,c,s=.02)=>v.push(x,y,z,c[0],c[1],c[2],s,r()),r,g);return buf('pt',v)}
function dir(r){const u=r()*2-1,a=r()*TAU,q=sqrt(1-u*u);return[q*cos(a),u,q*sin(a)]}
const BUILD=[
(P,r,g)=>{for(let i=0;i<14;i++){const o=dir(r),R=.05,c=i%2?[1,.42,.3]:[.45,.65,1];for(let k=0;k<60;k++){const d=dir(r);P(o[0]*R+d[0]*.034,o[1]*R+d[1]*.034,o[2]*R+d[2]*.034,shade(c,.35),.03)}}
 for(let i=0;i<9000;i++){const m=i%4,d=dir(r);if(m===3){const q=.3+abs(g())*.32;P(d[0]*q,d[1]*q,d[2]*q,[.3,.34,.5],.016)}else{const a=d[m],k=a*a*(.55+.55*r()),c=[[.15,.62,.6],[.62,.25,.42],[.3,.36,.85]][m];if(r()<a*a*1.6)P(d[0]*k*1.05,d[1]*k*1.05,d[2]*k*1.05,c,.022)}}},
(P,r,g)=>{const cs=[[.95,.4,.35],[.35,.7,.95],[.95,.8,.4],[.4,.85,.6]];for(let i=0;i<5200;i++){const y=r()*2.3-1.15,a=y*4.2,s=i%2?0:PI*.82;P(cos(a+s)*.46+g()*.05,y+g()*.04,sin(a+s)*.46+g()*.05,[.42,.5,.72],.022)}for(let i=0;i<37;i++){const y=(i-18)*.063,a=y*4.2,b=a+PI*.82,c=cs[i*7%4],d=cs[(i*7%4)^1];for(let k=0;k<46;k++){const f=k/45;P(lerp(cos(a),cos(b),f)*.44,y+g()*.012,lerp(sin(a),sin(b),f)*.44,shade(f<.5?c:d,.6),.026)}}},
(P,r,g)=>{const w=(d,k=1)=>1+.07*sin(d[0]*4*k+1)*cos(d[1]*5)+.05*sin(d[2]*6);for(let i=0;i<6500;i++){const d=dir(r),q=w(d);P(d[0]*q,d[1]*q*.86,d[2]*q,[.12,.36,.38],.026)}
 for(let i=0;i<2600;i++){const d=dir(r),q=.33;P(d[0]*q,d[1]*q,d[2]*q,[.42,.26,.7],.02)}for(let i=0;i<900;i++){const a=i*.09,q=.2*sin(i*.013);P(cos(a)*q,sin(i*.031)*.2,sin(a)*q,[.75,.6,1],.016)}
 for(let m=0;m<13;m++){const o=dir(r),R=.5+r()*.25,a=r()*TAU;for(let i=0;i<190;i++){const d=dir(r),x=d[0]*.13,y=d[1]*.05,z=d[2]*.05;P(o[0]*R+x*cos(a)-z*sin(a),o[1]*R*.8+y+sin(x*70)*.006,o[2]*R+x*sin(a)+z*cos(a),[.8,.38,.16],.018)}}
 for(let m=0;m<5;m++)for(let i=0;i<330;i++){const a=r()*2.2-1.1,q=.42+m*.035;P(cos(a+.6)*q,(r()-.5)*.26+sin(a*6)*.02,sin(a+.6)*q,[.65,.5,.24],.015)}
 for(let m=0;m<34;m++){const o=dir(r),R=.42+r()*.48;for(let i=0;i<34;i++){const d=dir(r);P(o[0]*R+d[0]*.026,o[1]*R*.82+d[1]*.026,o[2]*R+d[2]*.026,m%2?[.25,.66,.52]:[.7,.35,.5],.014)}}},
(P,r,g)=>{const br=(p,d,l,n,c)=>{const N=floor(l*78);let q=p.slice();for(let i=0;i<N;i++){d=norm(add(d,dir(r),.13));q=add(q,d,l/N);const sp=r()<.045;P(q[0]+g()*.007,q[1]+g()*.007,q[2]+g()*.007,sp?[1,.85,.55]:c,sp?.05:.009+n*.006)}if(n>0)for(let k=0;k<2+(r()<.4);k++)br(q,norm(add(d,dir(r),.85)),l*.68,n-1,c)};
 for(let m=0;m<7;m++){const o=m?dir(r).map(v=>v*(.75+r()*.45)):[0,0,0],c=mixc([.25,.42,.8],[.5,.3,.75],r());for(let i=0;i<240;i++){const d=dir(r);P(o[0]+d[0]*.07,o[1]+d[1]*.07,o[2]+d[2]*.07,mixc(c,[1,1,1],.3),.022)}for(let k=0;k<6;k++)br(o,dir(r),.34,3,c)}},
(P,r,g)=>{const body=(X,Z,k,n,c)=>{const cap=(a,b,ra,rb,m)=>{for(let i=0;i<m*n;i++){const f=r(),d=dir(r),q=lerp(ra,rb,f);P(X+k*(lerp(a[0],b[0],f)+d[0]*q),k*(lerp(a[1],b[1],f)+d[1]*q),Z+k*(lerp(a[2],b[2],f)+d[2]*q*.75),c,.013)}};
 cap([0,.66,0],[0,.74,0],.115,.12,900);cap([0,.42,0],[0,.55,0],.06,.05,160);cap([-.17,.34,0],[.17,.34,0],.085,.085,500);cap([0,.3,0],[0,-.1,0],.18,.13,1500);cap([0,-.12,0],[0,-.24,0],.15,.16,600);
 for(const s of[1,-1]){cap([s*.24,.33,0],[s*.36,.02,.02],.06,.045,420);cap([s*.36,.02,.02],[s*.44,-.26,.12],.043,.032,360);cap([s*.44,-.28,.13],[s*.46,-.36,.15],.035,.02,90);cap([s*.09,-.28,0],[s*.13,-.75,.02],.095,.06,700);cap([s*.13,-.75,.02],[s*.14,-1.2,0],.056,.036,480);cap([s*.14,-1.24,0],[s*.16,-1.25,.13],.035,.03,110)}};
 body(0,0,1,1,[.42,.44,.52]);for(let i=0;i<700;i++){const d=dir(r),q=pow(r(),2)*.2;P(d[0]*q,.2+d[1]*q,d[2]*q,[.9,.7,.4],.02)}for(let i=0;i<500;i++){const d=dir(r),q=.09*r();P(d[0]*q,.7+d[1]*q,d[2]*q,[.45,.6,1],.022)}
 for(let i=0;i<11;i++){const a=i/11*TAU+.3,R=1.7+r()*1.6;body(cos(a)*R,sin(a)*R,.85+r()*.2,.13,[.3,.42,.55])}
 for(let i=0;i<2600;i++){const a=r()*TAU,R=sqrt(r())*3.4;P(cos(a)*R,-1.28+.04*sin(R*5),sin(a)*R,[.13,.22,.3],.016)}},
(P,r)=>{for(let i=0;i<2200;i++){const d=dir(r),R=5+r()*9;P(d[0]*R,d[1]*R,d[2]*R,shade([1,.95,.9],.3+r()*.6),.03)}},
(P,r,g)=>{const S=[-.42,0,-.12];for(let i=0;i<1800;i++){const d=dir(r),q=.07*pow(r(),.4);P(S[0]+d[0]*q,d[1]*q,S[2]+d[2]*q,[.7,.5,.22],.045)}for(let i=0;i<700;i++){const d=dir(r),q=.07+r()*r()*.22;P(S[0]+d[0]*q,d[1]*q,S[2]+d[2]*q,[.3,.15,.05],.04)}
 const E=Math.hypot(.42,.12);[[.15,.012,[.7,.6,.5]],[.27,.02,[.95,.8,.5]],[E,0,[.4,.7,1]],[.58,.017,[.95,.45,.28]],[.86,.055,[.9,.7,.5]],[1.12,.046,[.95,.85,.6]],[1.34,.032,[.55,.85,.9]],[1.52,.03,[.35,.5,1]]].forEach(([R,s,c],i)=>{for(let k=0;k<520;k++){const a=k/520*TAU;P(S[0]+cos(a)*R,sin(a+i)*.02*R,S[2]+sin(a)*R,shade(c,.26),.009)}const a=i*2.3+.6;for(let k=0;k<420*(s>0);k++){const d=dir(r);P(S[0]+cos(a)*R+d[0]*s,sin(a+i)*.02*R+d[1]*s,S[2]+sin(a)*R+d[2]*s,shade(c,.34),.014+s*.2)}if(i===5)for(let k=0;k<700;k++){const b=r()*TAU,q=.07+r()*.04;P(S[0]+cos(a)*R+cos(b)*q,sin(b)*q*.3,S[2]+sin(a)*R+sin(b)*q,[.5,.44,.32],.008)}});
 for(let i=0;i<1300;i++){const a=r()*TAU,R=.68+g()*.035;P(S[0]+cos(a)*R,g()*.012,S[2]+sin(a)*R,[.4,.36,.32],.007)}},
(P,r,g)=>{const O=.5;for(let i=0;i<15000;i++){const R=pow(r(),.62)*1.35,arm=i%4,sp=.13+R*.1,a=arm*PI/2+log1(R)*3.1+g()*(.5-.16*R),x=cos(a)*R+g()*sp*.5,z=sin(a)*R+g()*sp*.5,c=R<.3?[.85,.62,.36]:r()<.07?[.95,.3,.45]:mixc([.32,.42,.85],[.7,.72,.8],r());P(x+O,g()*.045*(1.5-R),z-.12,shade(c,.62),.01+r()*r()*.02)}for(let i=0;i<3600;i++){const d=dir(r),q=pow(r(),1.8)*.4;P(d[0]*q+O,d[1]*q*.62,d[2]*q-.12,[.6,.42,.22],.018)}for(let i=0;i<900;i++){const d=dir(r),q=.3+r()*1.2;P(d[0]*q+O,d[1]*q*.8,d[2]*q-.12,[.35,.33,.4],.012)}},
(P,r,g)=>{const N=[];for(let i=0;i<95;i++){const d=dir(r),q=pow(r(),.42)*1.3;N.push(i?d.map(v=>v*q):[0,0,0])}N.forEach((a,i)=>{const nn=N.map((b,j)=>[Math.hypot(...sub(a,b)),j]).sort((x,y)=>x[0]-y[0]).slice(1,5);for(const[l,j]of nn){const b=N[j],off=dir(r).map(v=>v*.07);for(let k=0;k<l*150;k++){const f=r(),w=.022;const m=sin(f*PI);P(lerp(a[0],b[0],f)+off[0]*m+g()*w,lerp(a[1],b[1],f)+off[1]*m+g()*w,lerp(a[2],b[2],f)+off[2]*m+g()*w,mixc([.24,.22,.66],[.75,.38,.62],r()*r()),.011+r()*.008)}}for(let k=0;k<55;k++)P(a[0]+g()*.035,a[1]+g()*.035,a[2]+g()*.035,[.8,.7,.75],.018)})},
(P,r,g)=>{for(let m=0;m<44;m++){let o=dir(r),q=m?.42+r()*1.15:0,R=m?.08+pow(r(),2)*.3:.2,c=hue(m?.45+r()*.55:.58,.7,.55);for(let i=0;i<150+R*2100;i++){const d=dir(r);P(o[0]*q+d[0]*R,o[1]*q+d[1]*R,o[2]*q+d[2]*R,shade(c,.5),.013)}for(let i=0;i<40+R*300;i++){const d=dir(r),k=R*r()*.8;P(o[0]*q+d[0]*k,o[1]*q+d[1]*k,o[2]*q+d[2]*k,mixc(c,[1,1,1],.4),.014)}}}];
function log1(x){return Math.log(x+.22)+1.5}
let dot,BALL,SKY,disc;
if(ok){BUILD.forEach((f,i)=>CL[i]=cloud(f));dot=buf('pt',[0,0,0,1,1,1,1,.13]);BALL=buf('pl',sphere(56));SKY=buf('sk',[-1,-1,3,-1,-1,3]);const b=new B;for(let i=0;i<16;i++)b.tri([0,0,0],[cos((i+1)/16*TAU),0,sin((i+1)/16*TAU)],[cos(i/16*TAU),0,sin(i/16*TAU)],[0,0,0]);disc=buf('ms',b.v)}

/* ---------- توليد العوالم ---------- */
const SY=[['أور','نار','سِد','لي','زُه','رو','تام','هِل','ميد','قاف','شَم','يار','بَر','صَف','غاي','دان'],['ا','ي','و','ان','ار','ول','يس'],['ا','ون','ار','ين','اد','يل','وس','ام']];
function world(seed,name){const r=rngOf(seed*7919+13),own=seed>=1&&seed<=KINDS.length,k=KINDS[own?seed-1:floor(r()*KINDS.length)],w={...k,seed,k,own};
 const h=own?0:(r()-.5)*.24,tw=c=>{c=rgb(c);if(!h)return c;const a=h*TAU,co=cos(a),s=sin(a),m=(c[0]+c[1]+c[2])/3*(1-co),q=s*.57735;const[x,y,z]=c;return[cl(x*co+m-q*(y-z),0,1),cl(y*co+m-q*(z-x),0,1),cl(z*co+m-q*(x-y),0,1)]};
 w.ki=KINDS.indexOf(k);w.name=name;w.sy=[floor(r()*16),floor(r()*7),floor(r()*8)];w.sky=k.sky.map(tw);w.land=k.land.map(tw);w.sea=k.sea==null?null:k.hot?rgb(k.sea):tw(k.sea);w.sun=rgb(k.sun);w.amp=k.amp*(own?1:.7+r()*.7);
 w.moons=floor(r()*3.99);w.ring=r()<.35;w.g=(.3+r()*1.6).toFixed(1);w.day=floor(11+r()*70);w.sz=own?1:.75+r()*.6;w.lv=w.sea?(k.shape==='isle'?.56:.44):.05;w.L=norm([-.6+r()*.5,.35+r()*.35,.5]);
 w.at=mixc(w.sky[1],w.sky[0],.35);w.ch=h;return w}
const wn=w=>w.name||(w.own?kn(w.ki):(en()?SY_EN:SY).map((l,i)=>l[w.sy[i]]).join('')),ln=(w,j)=>en()?KINDS_EN[w.ki][2][j]:w.life[j][3];
let cw=null,scene=null;
const MAP=[];{const r=rngOf(99);for(let i=1;i<=420;i++){const d=dir(r),q=i<=KINDS.length?.95+r()*.5:pow(r(),.5)*3.4;const w=world(i);MAP.push({i,p:i<=KINDS.length?[cos(i*2.4)*q*(.5+i/24),(i%4-1.5)*.42,sin(i*2.4)*q*(.5+i/24)]:[d[0]*q,d[1]*q*.8,d[2]*q],c:mixc(w.sky[1],w.land[2],.3)})}}
let mapB,ringB;if(ok){const v=[],r=rngOf(3);for(const m of MAP)v.push(...m.p,...m.c,m.i<=KINDS.length?.24:.1,r());for(let i=0;i<2500;i++){const d=dir(r),R=5+r()*14;v.push(...d.map(q=>q*R),.35,.36,.42,.035,r())}mapB=buf('pt',v);
 ringB=cloud((P,r)=>{for(let i=0;i<9000;i++){const a=r()*TAU,q=1.45+r()*.75;if(sin(q*38)>-.55)P(cos(a)*q,0,sin(a)*q,shade([.75,.68,.6],.35+.4*abs(sin(q*17))),.011)}})}
const LB=KINDS.map((k,i)=>{const b=document.createElement('button');b.hidden=true;b.onclick=()=>toWorld(i+1);$('labels').append(b);return b});

/* ---------- سطح العالم ---------- */
const TS=300;
function build(w){if(scene){[scene.ter,scene.water,scene.dust,...scene.meshes].forEach(m=>m&&gl.deleteBuffer(m.b))}
 const r=rngOf(w.seed*31+5),N=noise2(w.seed*17+3),A=w.amp,sh=w.k.shape;
 const ht=(x,z)=>{const n=N(x*.013+50,z*.013+50),R=Math.hypot(x,z);let h;if(sh==='ridge'){const q=1-abs(N(x*.016+9,z*.016-7,4)*2-1);h=(n-.42)*A*1.1+pow(q,4)*A*ss(18,75,R)*1.5}else if(sh==='dune')h=(n-.35)*A+abs(sin(x*.05+N(x*.02,z*.02,3)*8))*A*.35;else if(sh==='isle')h=(n-.45)*A*2+1.5*ss(45,0,R)*2-ss(70,140,R)*4;else h=(n-.42)*A*1.6;h+=N(x*.09,z*.09,2)*1.1;const f=ss(26,0,R);return lerp(h,max(h*.3,1.2),f)};
 const g=108,st=TS/g,b=new Body,pt=[];for(let i=0;i<=g;i++){pt[i]=[];for(let j=0;j<=g;j++){const x=(i-g/2)*st+(r()-.5)*st*.5,z=(j-g/2)*st+(r()-.5)*st*.5;pt[i][j]=[x,ht(x,z),z]}}
 const gn=(x,z)=>{const e=1.2;return norm([ht(x-e,z)-ht(x+e,z),2*e,ht(x,z-e)-ht(x,z+e)])},co=(p,n)=>{const h=p[1]/A,c=h<.42?mixc(w.land[0],w.land[1],cl(h/.42,0,1)):mixc(w.land[1],w.land[2],cl((h-.42)/.5,0,1));return shade(mixc(c,w.land[0],n[1]<.75?.55:0),.92+.16*sin(p[0]*3+p[2]*7))};
 const vx=pt.map(l=>l.map(p=>{const n=gn(p[0],p[2]);return[...p,...n,...co(p,n),0,0,0,0,0]}));
 for(let i=0;i<g;i++)for(let j=0;j<g;j++)for(const[u,v]of[[i,j],[i,j+1],[i+1,j+1],[i,j],[i+1,j+1],[i+1,j]]){const q=vx[u][v];b.v.push(...q)}
 for(const[n,c]of w.props)for(let i=0;i<c;i++){const a=r()*TAU,R=12+pow(r(),.75)*118,x=cos(a)*R,z=sin(a)*R,y=ht(x,z);if(Math.hypot(x-10.5,z-19)<11||w.sea&&y<.35&&n!=='island'&&n!=='coral'||w.sea&&n==='coral'&&y<-3)continue;PROP[n](b,x,n==='island'?0:y,z,.75+r()*.6,r,w)}
 const ter=buf('ms',b.v);let water=null;if(w.sea){const q=new B,S=420;q.quad([-S,0,-S],[-S,0,S],[S,0,S],[S,0,-S],w.sea,w.hot?[3,.9,0,0]:0);water=buf('ms',q.v)}
 const du=[],dc=rgb(w.dust[0]);for(let i=0;i<700;i++)du.push((r()-.5)*110,r()*36,(r()-.5)*110,...shade(dc,.7),.1+r()*.12,r());
 const meshes=[],an=[];w.life.forEach(([k,c,fly,,col],li)=>{let cc=rgb(col);if(!w.own)cc=mixc(cc,hue(r(),.5,.5),.3);const m=LIFE[k](cc);let ex=0;for(let i=0;i<m.v.length;i+=14)ex=max(ex,Math.hypot(m.v[i],m.v[i+2]),m.v[i+1]*.8);const bf=buf('ms',m.v);meshes.push(bf);for(let i=0;i<c;i++){let a=r()*TAU,R=8+r()*46;if(!fly)for(let t=0;t<60&&w.sea&&ht(cos(a)*R,sin(a)*R)<.8;t++){a=r()*TAU;R=5+r()*(t>30?20:49)}const o={k,bf,li,ex,top:m.top,fly,s:w.sz*(.8+r()*.45)*(k==='hero'?1.15:1),x:cos(a)*R,z:sin(a)*R,y:0,h:r()*TAU,th:r()*TAU,ph:r()*50,alt:k==='jelly'?4+r()*9:k==='whale'?17+r()*14:8+r()*13,rr:16+r()*34,cx:(r()-.5)*40,cz:(r()-.5)*40,dir:r()<.5?1:-1,v:k==='jelly'?.25:k==='whale'?2.2:fly?6+r()*3:k==='long'||k==='mammoth'?1.1:1.5+r(),q:floor(r()*QS.length),rest:k==='dragon'&&!fly,mt:m.mt,fur:m.fur,wait:r()*4};an.push(o)}});
 scene={ter,water,dust:buf('pt',du),meshes,an,ht,pick:null,n:0};
 const o=an.find(a=>!a.fly);if(o){o.x=1;o.z=2;o.wait=6}
 S.x=0;S.z=0;S.y=ht(0,0)+2;S.gx=S.gz=0}
const S={x:0,y:0,z:0,gx:0,gz:0},keys={};
const SPD={dragon:3.4,bird:8,ptero:4,whale:1.2,jelly:1.4,hero:4,pegasus:4.5,long:2,mammoth:2.4,lizard:9,beetle:9,probe:1};
function live(dt){for(const o of scene.an){if(o.fly){const a=time*o.v/o.rr*o.dir+o.ph;o.x=o.cx+cos(a)*o.rr;o.z=o.cz+sin(a)*o.rr;o.h=o.k==='jelly'?o.ph:-a+(o.dir>0?0:PI);o.y=max(scene.ht(o.x,o.z),0)+o.alt+sin(time*.5+o.ph)*1.6;o.rz=o.k==='jelly'?0:o.dir*-.22;o.rx=o.k==='hero'?1.05:0}
 else{const sel=scene.pick===o;o.wait-=dt;if(o.rest||sel||o.wait>0){o.mv=0;if(sel){const e=V3.eye,t=Math.atan2(e[0]-o.x,e[2]-o.z);o.h+=Math.atan2(sin(t-o.h),cos(t-o.h))*min(1,dt*2)}}
  else{o.mv=1;o.h+=Math.atan2(sin(o.th-o.h),cos(o.th-o.h))*dt;const nx=o.x+sin(o.h)*o.v*dt,nz=o.z+cos(o.h)*o.v*dt,y=scene.ht(nx,nz);if(Math.hypot(nx,nz)>62||(cw.sea&&y<.3)){o.th=Math.atan2(-o.x,-o.z)+(random()-.5)*1.6;o.h+=dt*1.5;if(Math.hypot(nx,nz)<64&&y>-.6){o.x=nx;o.z=nz}}else{o.x=nx;o.z=nz}if(random()<dt*.12){o.th+=(random()-.5)*2.4;if(random()<.5)o.wait=2+random()*5}}
  o.y=scene.ht(o.x,o.z);const f=1.6*o.s;o.rx=cl(-(scene.ht(o.x+sin(o.h)*f,o.z+cos(o.h)*f)-scene.ht(o.x-sin(o.h)*f,o.z-cos(o.h)*f))/(2*f),-.45,.45);o.rz=0}}}

/* ---------- الأسئلة ---------- */
let asked=[];try{asked=JSON.parse(sessionStorage.nq||'[]').filter(Number.isInteger)}catch(e){}
function hud(){$('hd').replaceChildren(...Array.from({length:7},(_,i)=>{const e=document.createElement('i');e.className=i<asked.length?'on':'';e.style.cssText='display:inline-block;margin-inline-end:6px';return e}),asked.length<7?t().heard(asked.length):'');$('src').hidden=asked.length<7}
function sayT(){const o=scene&&scene.pick,s=$('say');if(o){s.children[0].textContent=ln(cw,o.li);s.children[1].textContent=(en()?QS_EN:QS)[o.q]}}
function pick(o){scene.pick=o;const s=$('say');if(!o){s.hidden=true;return}const left=QS.map((_,i)=>i).filter(q=>!asked.includes(q));if(!o.told&&left.length&&asked.includes(o.q))o.q=left[floor(random()*left.length)];o.told=1;sayT();s.hidden=false;if(!asked.includes(o.q)&&asked.length<7){asked.push(o.q);try{sessionStorage.nq=JSON.stringify(asked)}catch(e){}hud()}
 cam.tdist=max(7,o.ex*o.s*(W<H?3.1:2.3));cam.pitch=min(cam.pitch,.2)}

/* ---------- الواجهة ---------- */
function show(){document.body.dataset.m=mode;for(const[id,m]of[['home','home'],['jour','jour'],['map','map'],['glo','globe'],['sur','surf']])$(id).hidden=mode!==m;$('hud').hidden=mode!=='surf';if(mode!=='surf')$('say').hidden=true;
 $('tJ').setAttribute('aria-current',!hopen&&(mode==='jour'||mode==='home'));$('tH').setAttribute('aria-current',!hopen&&mode==='harbor');typeof HB!=='undefined'&&HB.ui(mode==='harbor'&&!hopen);$('tW').setAttribute('aria-current',!hopen&&/map|globe|surf/.test(mode));$('tE').setAttribute('aria-current',hopen);LB.forEach(b=>b.hidden=mode!=='map'||hopen);if(mode!=='jour'&&mode!=='home'){$('light').style.opacity=0}lit()}
function lit(){document.body.classList.toggle('lit',!hopen&&mode==='jour'&&J.z>10.62)}
let busy=0;function veil(f){const id=++busy;$('veil').className='on';setTimeout(()=>{if(id!==busy)return;f();show();requestAnimationFrame(()=>requestAnimationFrame(()=>$('veil').className=''))},calm?0:360)}
function setHash(h){try{history.replaceState(null,'',h?'#'+h:location.pathname+location.search)}catch(e){}}
function ess(on){hopen=on;document.body.classList.toggle('read',on);$('ess').hidden=!on;if(on){setHash('essay');$('ess').scrollTop=0;$('ess').focus()}show()}
function go(m,f){if(hopen)ess(false);veil(()=>{mode=m;f&&f()})}
function toMap(){go('map',()=>{cam.dist=cam.tdist=4.6;cam.pitch=.35;setHash('worlds')})}
function card(){if(!cw)return;$('wN').textContent=wn(cw);$('wT').textContent=(wn(cw)===kn(cw.ki)?'':t().kind(kn(cw.ki)))+(en()?KINDS_EN[cw.ki][1]:cw.d);$('wF').textContent=t().facts(cw.day,cw.g,cw.moons,[...new Set(cw.life.map((l,j)=>ln(cw,j)))]);$('uT').textContent=t().surf(wn(cw))}
function toWorld(seed,name){go('globe',()=>{cw=world(seed,name);cam.dist=9;cam.tdist=3.1;cam.pitch=.22;card();setHash('world-'+seed)})}
function toSurf(){go('surf',()=>{build(cw);cam.dist=50;cam.tdist=22;cam.pitch=.13;cam.yaw=.5;card();hud()})}
function toJour(z,to,d){go('jour',()=>{J.z=z;setHash('');cap=-1;if(to!=null)fly(to,d)})}
function fly(to,d){J.to=to;if(calm){J.z=to;J.anim=null;return}J.anim={a:J.z,b:to,t:0,d}}
let cap=-1;
function caption(){const i=cl(Math.round(J.z),0,11),s=STAGES[i];if(i!==cap){cap=i;const S=en()?STAGES_EN[i]:[s.n,s.t,s.r];$('sN').textContent=S[0];$('sT').textContent=S[1];$('sR').textContent=S[2];$('goW').hidden=i<7;$('goE').hidden=i<11;$('play').textContent=i>=11?t().replay:t().play}
 if(J.z<8.6){const a=floor(cl(J.z,0,7)),e=lerp(STAGES[a].e,STAGES[a+1].e,cl(J.z-a,0,1));$('sS').innerHTML=`10<sup>${Math.round(e)}</sup> m`}else $('sS').textContent=J.z<9.5?(en()?'?':'؟'):'';if(document.activeElement!==$('zr')||J.anim)$('zr').value=J.z;lit()}
// تلاوة سورة القلم من قناة القارئ الرسمية على يوتيوب، تبدأ بالضغط على النقطة. لا يُحمَّل شيء قبل الضغط.
// Surah Al-Qalam from the reciter's official YouTube channel, started by tapping the point. Nothing loads before the tap.
const RECITE={id:'WJRqsScmL60',ch:'UCzU3jMTL1mFb3Ql9g-pRn9A'};
function recite(){if(!RECITE.id||$('rc'))return;try{if(osc&&osc.on)$('snd').click()}catch(e){}
 const d=document.createElement('div');d.id='rc';d.innerHTML=`<div class="rh"><b></b><small></small><button aria-label="">✕</button></div><iframe width="200" height="200" allow="autoplay; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
 const f=d.querySelector('iframe');f.title=t().rcT;f.src='https://www.youtube-nocookie.com/embed/'+RECITE.id+'?autoplay=1&playsinline=1&rel=0';
 d.querySelector('button').onclick=()=>d.remove();document.body.append(d);rcT()}
function rcT(){const d=$('rc');if(!d)return;d.querySelector('b').textContent=t().rcT;d.querySelector('small').textContent=t().rcS;const b=d.querySelector('button');b.setAttribute('aria-label',t().rcX);b.title=t().rcX}
$('enter').onclick=()=>{recite();mode='jour';show();J.z=10;fly(0,13)};
$('others').onclick=$('tW').onclick=$('goW').onclick=$('bk').onclick=toMap;
$('tJ').onclick=()=>{if(hopen&&mode==='jour'){ess(false);setHash('')}else toJour(0)};$('tE').onclick=$('goE').onclick=()=>ess(!hopen);
document.querySelectorAll('[data-a]').forEach(b=>b.onclick=b.dataset.a==='e2w'?toMap:()=>{ess(false);veil(()=>{mode='home';J.z=10;J.anim=null;setHash('')})});
$('play').onclick=()=>{if(J.z>10.8)J.z=0;if(J.anim){J.anim=null}else fly(11,max(2,(11-J.z)*3.4))};
$('zr').oninput=e=>{J.anim=null;J.z=+e.target.value};
$('zi').onclick=()=>fly(max(0,Math.ceil(J.z-.05)-1),1.5);$('zo').onclick=()=>fly(min(11,floor(J.z+.05)+1),1.5);
$('wf').onsubmit=e=>{e.preventDefault();const v=$('wname').value.trim();v?toWorld(hash(v)+1000,v):toWorld(floor(random()*1e8)+1000)};
$('rnd').onclick=$('nx').onclick=()=>toWorld(floor(random()*1e8)+1000);$('land').onclick=toSurf;$('up').onclick=()=>toWorld(cw.seed,cw.name);
$('near').onclick=()=>{const a=scene.an;scene.n=(scene.n+1)%a.length;const o=a[(scene.n*5)%a.length]===scene.pick?a[scene.n]:a[(scene.n*5)%a.length];pick(o)};
$('src').onclick=()=>toJour(5,11,16);

/* ---------- عوالم الحكايات: تُحمَّل عند الدخول فقط ---------- */
let tales=null;const env={get lang(){return lang},get dpr(){return dpr},calm};
function needTales(){return tales||(tales=new Promise((ok,no)=>{const f=['toon.js','hero.js','story-data.js','story.js','tales.js','w-harbor.js'];let i=0;const nx=()=>{if(i>=f.length)return ok();const s=document.createElement('script');s.src=f[i++]+'?v=2';s.onload=nx;s.onerror=e=>{tales=null;no(e)};document.head.append(s)};nx()}))}
function toHarbor(){if(!ok)return;if(hopen)ess(false);$('veil').className='on';needTales().then(()=>go('harbor',()=>{setHash('harbor');HB.enter(env)})).catch(e=>{console.error(e);$('veil').className=''})}
$('tH').onclick=$('tales').onclick=toHarbor;

/* ---------- اللمس والحركة ---------- */
const ptr=new Map;let pin=0,dn=null;
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);dn=ptr.size===1?{x:e.clientX,y:e.clientY,t:performance.now(),m:0}:null;pin=0};
cv.onpointermove=e=>{const p=ptr.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;
 if(ptr.size===2){const[a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pin)zoom(d/pin);pin=d}
 else{if(dn)dn.m+=abs(dx)+abs(dy);cam.yaw-=dx*.006;cam.vy=-dx*.006;cam.pitch=cl(cam.pitch+dy*.005,mode==='surf'?.03:-1.3,mode==='surf'?1.25:1.3)}};
cv.onpointerup=cv.onpointercancel=e=>{ptr.delete(e.pointerId);pin=0;if(e.type==='pointerup'&&dn&&dn.m<10&&performance.now()-dn.t<450)tap(e.clientX,e.clientY);dn=null};
cv.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-cl(e.deltaY,-120,120)*.0022))},{passive:false});
function zoom(f){if(mode==='home'){if(f!==1){mode='jour';show()}}if(mode==='jour'){J.anim=null;J.z=cl(J.z-Math.log(f)*.62,-.5,11)}
 else{cam.tdist=(cam.tdist||cam.dist)/f;if(mode==='map')cam.tdist=cl(cam.tdist,1.2,9);if(mode==='globe'){if(cam.tdist<1.5&&$('veil').className===''){toSurf();cam.tdist=1.5}cam.tdist=cl(cam.tdist,1.4,8)}if(mode==='surf'){if(cam.tdist>78&&$('veil').className==='')toWorld(cw.seed,cw.name);cam.tdist=cl(cam.tdist,5,80)}}}
function proj(p){const m=VP,w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];if(w<=.05)return null;return[(( m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12])/w*.5+.5)*W,(.5-(m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13])/w*.5)*H,w]}
function tap(x,y){if(mode==='map'){let b=null,d=34;for(const m of MAP){const q=proj(m.p);if(!q)continue;const e=Math.hypot(q[0]-x,q[1]-y);if(e<d){d=e;b=m}}if(b)toWorld(b.i)}
 else if(mode==='jour'&&J.z>6.6&&J.z<9.7)toWorld(floor(random()*1e8)+1000);
 else if(mode==='surf'){let b=null,d=1e9;for(const o of scene.an){const q=proj([o.x,o.y+o.top*o.s*.5,o.z]);if(!q)continue;const R=max(38,o.top*o.s*H/(2*TF*q[2])*.7),e=Math.hypot(q[0]-x,q[1]-y);if(e<R&&q[2]<d){d=q[2];b=o}}if(b)return pick(b);pick(null);
  const{e,R,U,F,k}=V3,vx=(x/W*2-1)*k[0],vy=(1-y/H*2-V3.sh)*k[1],D=norm(add(add(F,R,vx),U,vy));for(let t=2;t<140;t+=.8){const p=add(V3.eye,D,t);if(p[1]<max(scene.ht(p[0],p[2]),cw.sea?0:-99)){const q=min(1,72/Math.hypot(p[0],p[2]));S.gx=p[0]*q;S.gz=p[2]*q;break}}}}
addEventListener('keydown',e=>{if(e.target.matches('input')||hopen)return;keys[e.code]=1;if(e.key==='+'||e.key==='=')zoom(1.25);if(e.key==='-')zoom(.8);if(mode==='jour'&&e.code==='ArrowUp')$('zo').click();if(mode==='jour'&&e.code==='ArrowDown')$('zi').click();if(e.key==='Escape'&&mode==='surf')pick(null)});
addEventListener('keyup',e=>delete keys[e.code]);addEventListener('blur',()=>{for(const k in keys)delete keys[k]});

/* ---------- الرسم ---------- */
function camera(c,dist,sh,near,far){const cp=cos(cam.pitch),e=[c[0]+sin(cam.yaw)*cp*dist,c[1]+sin(cam.pitch)*dist,c[2]+cos(cam.yaw)*cp*dist];if(mode==='surf')e[1]=max(e[1],scene.ht(e[0],e[2])+1.1,1);const a=W/H,v=look(e,c);VP=mul(persp(FOV,a,near,far,sh),v);
 V3={eye:e,R:[v[0],v[4],v[8]],U:[v[1],v[5],v[9]],F:[-v[2],-v[6],-v[10]],k:[TF*a,TF],sh}}
const fit=()=>1.18/(TF*min(W/H,.8)),px=()=>H*dpr/(2*TF);
const ID=trs([0,0,0]);
function blend(k){if(!k)return gl.disable(gl.BLEND);gl.enable(gl.BLEND);k===1?gl.blendFunc(gl.ONE,gl.ONE):gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA)}
function pts(b,M,s,A,x={}){use('pt',{M,VP,S:s,px:px(),t:time,A,dr:0,mx:46*dpr,eye:[0,0,0],...x});draw(b)}
function planet(w,M,al,cloudy=.9){blend(2);gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);const u={M,VP,c0:w.land[0],c1:w.land[1],c2:w.land[2],cs:w.sea||w.land[0],at:w.at,L:w.L,eye:V3.eye,sd:w.seed%977*.37,sea:w.lv,hot:w.hot?1:0,cl:w.hot?.3:w.sea?cloudy:.25,al,halo:0,t:time};use('pl',u);draw(BALL);blend(1);gl.cullFace(gl.FRONT);const h=M.slice();for(let i=0;i<11;i++)h[i]*=1.13;set({M:h,halo:1});draw(BALL);gl.disable(gl.CULL_FACE)}
const EARTH={seed:21,land:[rgb(0x3f7a48),rgb(0x8a8a52),rgb(0xc8b592)],sea:rgb(0x124a86),at:rgb(0x6fb2f0),L:norm([-.6,.45,.6]),lv:.5};
function drawJ(){camera([0,0,0],fit(),.27,.02,60);gl.disable(gl.DEPTH_TEST);const z=J.z;
 for(let i=0;i<10;i++){const d=i-z;if(d>.95||d<-1.6)continue;const v=d>=0?1-ss(.3,.9,d):1-ss(.95,1.55,-d);if(v<=.003)continue;const s=pow(14,d),turn=i===4?0:i===6?.02:.05,M=trs([0,0,0],time*turn*(calm?0:1)+(i===4?.4:0),s,i===7?.25:0);
  if(i===5){planet(EARTH,trs([0,0,0],time*.05,s),v);blend(1);pts(CL[5],ID,1,v*(1-ss(0,.5,abs(d))));continue}
  blend(1);pts(CL[i],M,s,v*(d<-.5?.6:1)*(1-ss(9.5,9.92,z)))}
 const near=ss(9.35,10,z);blend(1);if(near>0){const q=(mode==='home'?1:.9)*(1+(calm?0:.07*sin(time*1.4)));pts(dot,ID,.5*q,near*.55,{mx:160*dpr});for(let i=0;i<3;i++)pts(dot,ID,.15,near,{mx:120*dpr})}
 const L=ss(10.15,10.95,z),e=$('light');if(L>0){const R=pow(L,2.2)*260;e.style.opacity=min(1,L*3);e.style.background=L>=.999?'#fffdf6':`radial-gradient(circle at 50% 36.5%,#fffdf6 ${R*.35}vmax,#fffdf600 ${R+1}vmax)`}else e.style.opacity=0}
function drawMap(){camera([0,0,0],cam.dist,.2,.05,60);gl.disable(gl.DEPTH_TEST);blend(1);pts(mapB,ID,1,1,{mx:64*dpr});
 const bx=[];LB.map((b,i)=>[b,proj(MAP[i].p)]).sort((a,b)=>(a[1]?a[1][2]:99)-(b[1]?b[1][2]:99)).forEach(([b,q])=>{const w=b.offsetWidth||120;let on=q&&q[1]>70&&q[1]<$('map').firstElementChild.getBoundingClientRect().top-34&&q[0]>w/2&&q[0]<W-w/2;if(on&&bx.some(c=>abs(c[0]-q[0])<(c[2]+w)/2&&abs(c[1]-q[1])<30))on=false;b.style.visibility=on?'visible':'hidden';if(on){bx.push([q[0],q[1],w]);b.style.transform=`translate(${q[0]-w/2}px,${q[1]+6}px)`}})}
function drawGlobe(){const k=max(1,.8/min(1,W/H));camera([0,0,0],cam.dist*k,.24,.05,90);blend(1);gl.disable(gl.DEPTH_TEST);pts(mapB,trs([0,0,0],0,3),1,.7);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);planet(cw,trs([0,0,0],time*.04,1,.2),1);
 for(let i=0;i<cw.moons;i++){const a=time*(.09-.02*i)+i*2.2,R=1.75+i*.5,m={...cw,seed:cw.seed+i+3,sea:null,hot:0,lv:.05,land:[[.4,.38,.38],[.6,.57,.55],[.8,.78,.75]],at:[.1,.1,.12]};planet(m,trs([cos(a)*R,sin(a*.7)*.3,sin(a)*R],a,.09+.05*((i+cw.seed)%2)),1,0)}
 if(cw.ring){blend(1);gl.depthMask(false);pts(ringB,trs([0,0,0],time*.02,1,.34,.12),1,.85);gl.depthMask(true)}}
function drawSurf(dt){const o=scene.pick;let mx=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0),mz=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0);if(mx||mz){pick(null);const c=cos(cam.yaw),s=sin(cam.yaw);S.gx=cl(S.gx+(mx*c-mz*s)*dt*16,-75,75);S.gz=cl(S.gz+(-mx*s-mz*c)*dt*16,-75,75)}
 live(dt);if(o){S.gx=o.x;S.gz=o.z}const f=1-Math.exp(-dt*2.4);S.x=lerp(S.x,S.gx,o?min(1,f*(o.fly?6:1.6)):f);S.z=lerp(S.z,S.gz,o?min(1,f*(o.fly?6:1.6)):f);S.y=lerp(S.y,o?o.y+o.top*o.s*.55:max(scene.ht(S.x,S.z),0)+4.5,o&&o.fly?min(1,f*3):f);
 camera([S.x,S.y,S.z],cam.dist,.16,.3,420);const w=cw,fog=w.sky[1],top=w.sky[0],L=w.L;gl.disable(gl.DEPTH_TEST);blend(0);const nt=(top[0]+top[1]+top[2]+fog[0]+fog[1]+fog[2])/6;
 use('sk',{R:V3.R,U:V3.U,F:V3.F,k:V3.k,sh:V3.sh,top,fog,sun:w.sun,L,m1:norm([.75,.42,-.6]),m2:norm([-.35,.62,-.75]),st:nt<.42?1:0,t:time,cl:nt<.25?.25:1});draw(SKY);
 gl.enable(gl.DEPTH_TEST);gl.depthMask(true);const U={VP,L,sun:w.sun,top,fog,eye:V3.eye,fd:.0098,al:1,wt:0,t:time,sp:1,mt:10,lay:0,fur:0};use('ms',{...U,M:ID});draw(scene.ter);
 const one=o=>{set({M:trs([o.x,o.y,o.z],o.h,o.s,o.rx||0,o.rz||0),t:time+o.ph,sp:o.fly?SPD[o.k]||3:o.mv?(SPD[o.k]||5):(o.k==='dragon'||o.k==='pegasus'?.35:.0001),mt:o.mt,fur:o.fur,lay:0});draw(o.bf);if(o.fur){const d=Math.hypot(o.x-V3.eye[0],o.y-V3.eye[1],o.z-V3.eye[2]),n=Math.ceil((d<16?16:d<34?8:d<55?4:0)*Q);for(let i=1;i<=n;i++){set({lay:i/n});draw(o.bf)}}};for(const o of scene.an)if(o.k!=='jelly')one(o);set({fur:0,lay:0})
 blend(2);gl.depthMask(false);set({al:.42,mt:9,sp:1,t:0,fd:0,sun:[0,0,0],top:[0,0,0],fog:[0,0,0]});for(const o of scene.an){const y=scene.ht(o.x,o.z);if(o.fly&&(cw.sea&&y<0||o.y-y>26))continue;set({M:trs([o.x,y+.14,o.z],0,o.s*(o.top*.4+.7))});draw(disc)}
 if(scene.water){gl.depthMask(true);set({...U,M:ID,al:w.hot?1:.84,wt:w.hot?0:1});draw(scene.water)}
 if(scene.an.some(o=>o.k==='jelly')){blend(2);gl.depthMask(false);use('ms',U);for(const o of scene.an)if(o.k==='jelly')one(o)}
 gl.depthMask(false);blend(1);pts(scene.dust,ID,1,nt<.3?.9:.5,{dr:calm?.01:w.dust[1],eye:[S.x,0,S.z],mx:14*dpr});gl.depthMask(true);
 if(o){const q=proj([o.x,o.y+o.top*o.s*1.12,o.z]),s=$('say'),bw=s.offsetWidth,bh=s.offsetHeight;if(q)s.style.transform=`translate(${cl(q[0]-bw/2,8,W-bw-8)}px,${cl(q[1]-bh-16,112,H-bh-190)}px)`}}
let last=0;
function frame(n){requestAnimationFrame(frame);if(document.hidden||hopen){last=n;return}const ms=n-last;step(min(.05,ms/1000||0));last=n;if(ms<250){slow=ms>34?slow+1:max(0,slow-1);if(slow>45&&Q>.55){Q=max(.55,Q-.15);slow=0;size()}}}
function step(dt){time+=calm&&mode!=='surf'?0:dt;if(!ptr.size){cam.yaw+=cam.vy;cam.vy*=.93;if(!calm&&mode!=='surf')cam.yaw+=dt*.03}
 if(cam.tdist)cam.dist=lerp(cam.dist,cam.tdist,calm?1:1-Math.exp(-dt*3));
 if(J.anim){const a=J.anim;a.t+=dt/a.d;const u=cl(a.t,0,1),e=a.d>4?(u<.08?u*u*6.25/1.0*.5+u*0.0:0,u*u*(3-2*u)*.35+u*.65):u*u*(3-2*u);J.z=lerp(a.a,a.b,e);if(u>=1)J.anim=null}
 gl.clearColor(0,0,0,1);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 if(mode==='home'||mode==='jour')drawJ();else if(mode==='map')drawMap();else if(mode==='globe')drawGlobe();else if(mode==='harbor')HB.frame(dt);else drawSurf(dt);if(mode==='jour')caption();tone()}
/* ---------- صوت ---------- */
let AC,osc;const sndT=()=>$('snd').textContent=osc&&osc.on?t().off:t().on;$('snd').onclick=async()=>{try{if(!AC){AC=new AudioContext;const g=AC.createGain(),f=AC.createBiquadFilter();f.frequency.value=520;g.gain.value=0;f.connect(g).connect(AC.destination);osc=[1,1.5,2.01,3].map((m,i)=>{const o=AC.createOscillator(),q=AC.createGain();o.type=i%2?'sine':'triangle';q.gain.value=.3/(i+1);o.connect(q).connect(f);o.start();return[o,m]});osc.g=g}await AC.resume();osc.on=!osc.on;osc.g.gain.setTargetAtTime(osc.on?.11:0,AC.currentTime,.5);$('snd').setAttribute('aria-pressed',!!osc.on);sndT()}catch(e){$('snd').hidden=true}};
function tone(){if(!osc||!osc.on)return;const b=mode==='jour'?190*pow(2,-J.z/6):mode==='surf'?82+cw.seed%5*9:65;for(const[o,m]of osc)o.frequency.setTargetAtTime(b*m,AC.currentTime,.4)}

/* ---------- رسم القسمة في المقال ---------- */
function half(x_){const $x=i=>$(i+x_),n=+$x('gn').value;let x=0,y=0,w=256,h=256,s='';for(let i=0;i<n;i++){const v=i%2===0,c=hue((.47+i*.045)%1,.42,.38+.05*(i%3));s+=`<rect x="${x}" y="${y}" width="${v?w/2:w}" height="${v?h:h/2}" fill="rgb(${c.map(q=>q*255|0)})" stroke="#0b4a4a"/>`;if(v){x+=w/2;w/=2}else{y+=h/2;h/=2}}
 $x('sq').innerHTML=s+'<rect x="1" y="1" width="254" height="254" fill="none" stroke="#fff" stroke-width="2"/>';$x('gt').textContent=n;const q=1-pow(.5,n);$x('go').textContent=n>16?'0.99999…':String(+q.toFixed(5));$x('gx').textContent=T[x_?'en':'ar'].sum(n)}
for(const x of['','2']){$('gn'+x).oninput=()=>half(x);half(x)}

/* ---------- اللغة ---------- */
function relang(){const d=document.documentElement;d.lang=lang;d.dir=en()?'ltr':'rtl';document.title=t().title;document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t()[e.dataset.t]);$('wname').placeholder=t().ph;$('wname').setAttribute('aria-label',t().ph);$('lng').textContent=t().other;$('lng').lang=en()?'ar':'en';
 cv.setAttribute('aria-label',t().canvas);for(const i of['zi','zo','zr'])$(i).setAttribute('aria-label',t()[i]);$('essAr').hidden=en();$('essEn').hidden=!en();LB.forEach((b,i)=>b.textContent=kn(i));cap=-1;card();hud();sayT();sndT();typeof HB!=='undefined'&&HB.relang();rcT()}
$('lng').onclick=()=>{lang=en()?'ar':'en';try{localStorage.nlang=lang}catch(e){}const p=$('ess').scrollTop/($('ess').scrollHeight||1);relang();if(hopen)$('ess').scrollTop=p*$('ess').scrollHeight};
relang();

function route(){const h=location.hash.slice(1),m=h.match(/^world-(\d{1,9})$/);if(h==='essay')ess(true);else if(h==='worlds')toMap();else if(h==='harbor')toHarbor();else if(m)toWorld(+m[1])}
addEventListener('hashchange',route);
show();if(ok){route();requestAnimationFrame(frame)}else{$('home').querySelector('p').textContent=t().nogl;$('enter').hidden=$('others').hidden=true;$('tJ').hidden=$('tW').hidden=true;const b=document.createElement('button');b.className='main';b.textContent=t().goE;b.onclick=()=>ess(true);$('home').querySelector('.row').append(b)}
}
