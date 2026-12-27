// أسلوب الأنمي: تظليل بدرجات قليلة، وخط خارجي، وسماء مرسومة، ومطر. Anime style: banded light, outlines, painted sky, rain.
// يُحمَّل عند دخول عالم من عوالم الحكايات فقط. Loaded only when a story world is entered.
const TOON=(()=>{
const VS=HP+`attribute vec3 p,n;attribute vec4 c,o;uniform mat4 M,VP;uniform mat4 Bn[10];uniform float sk,ow;uniform vec3 eye;
varying vec3 N,W;varying vec4 C;varying float Q;
void main(){mat4 b=mat4(1.);Q=length(o.xyz);if(sk>.5){int i=int(o.w+.5);for(int k=0;k<10;k++)if(k==i)b=Bn[k];}
mat4 m=M*b;mat3 r=mat3(m[0].xyz,m[1].xyz,m[2].xyz);vec4 w=m*vec4(p,1.);
if(ow>0.){float d=length(w.xyz-eye);w.xyz+=r*o.xyz*ow*clamp(d,1.5,70.);}
W=w.xyz;N=r*n;C=c;gl_Position=VP*w;}`;
// المواد: 0 عادي، 1 نافذة، 2 ماء، 3 مصباح، 4 جلد، 5 بلا ظل، 6 بلاط، 7 عشب، 8 قماش شفاف الضوء
const FS=EXT+HP+NOISE+`uniform vec3 L,sunC,skyC,gndC,fogC,eye,ink;uniform float fd,night,t,ow,wet,lamp;
varying vec3 N,W;varying vec4 C;varying float Q;
void main(){float D=length(W-eye),f=1.-exp(-pow(D*fd,1.5));vec3 c=C.rgb;float m=C.w;
if(ow>0.){if(Q<.01)discard;vec3 k=mix(c*.22,ink,.55);gl_FragColor=vec4(mix(k,fogC,f),1.);return;}
if(m>4.5&&m<5.5){gl_FragColor=vec4(mix(c*mix(1.,.62,night),fogC,f*.7),1.);return;}
if(m>2.5&&m<3.5){vec3 g=mix(c*.6,c*1.7+.15,max(night,lamp));gl_FragColor=vec4(mix(g,fogC,f*(1.-night*.7)),1.);return;}
vec3 n=normalize(N),V=(eye-W)/D;if(dot(n,V)<0.&&m>7.5)n=-n;
if(m>.5&&m<1.5){float on=step(.42,h3(floor(W*.62)+3.))*night;float fr=fract(W.y*1.4+W.x*.13);
 vec3 day=mix(c*.55,skyC*.9,.35+.3*step(.5,fract((W.x+W.z)*.7+W.y*.3)));vec3 lit=vec3(1.,.78,.42)*(1.15+.2*sin(t*2.+W.x));
 gl_FragColor=vec4(mix(mix(day,lit,on),fogC,f*(1.-on*.5)),1.);return;}
if(m>1.5&&m<2.5){vec2 q=W.xz*.34;float a=ns(vec3(q,t*.25)),b=ns(vec3(q*2.3+7.,t*.4+3.)),w=a*.65+b*.35,fa=1.-smoothstep(25.,90.,D);
 vec3 deep=mix(c,fogC,.18)*(1.-night*.5),hi=mix(deep,mix(skyC,vec3(1.),.2),.32);vec3 o=mix(deep,hi,smoothstep(.55,.57,w)*(.35+.65*fa));
 o=mix(o,vec3(.95,.98,1.),smoothstep(.022,.008,abs(w-.66))*.55*fa*(1.-night*.5));
 vec3 R=reflect(-L,vec3(0.,1.,0.));float g=pow(max(dot(R,V),0.),30.);o+=sunC*step(.6,w+g*.5)*g*.9;gl_FragColor=vec4(mix(o,fogC,f),1.);return;}
if(m>5.5&&m<6.5){vec2 g=W.xz*vec2(1.25,1.7);g.x+=floor(g.y)*.5;vec2 e=fract(g);float l=max(step(e.x,.06),step(e.y,.08))*(1.-smoothstep(10.,35.,D));
 c*=.94+.12*h3(floor(vec3(g,1.)))-.2*l;c*=1.-wet*.22;}
if(m>6.5&&m<7.5){c*=.86+.24*ns(W*.35)+.1*step(.6,ns(W*2.1));}
float d=dot(n,L),lit=smoothstep(.0,.07,d),hi=smoothstep(.6,.66,d);
vec3 amb=mix(gndC,skyC,n.y*.5+.5);vec3 sh=mix(vec3(.62,.6,.86),vec3(.86,.62,.66),step(3.5,m)*step(m,4.5));
vec3 o=c*(amb*.5+.12)*mix(sh,vec3(1.),lit*.35)+c*sunC*(lit*.6+hi*.12);
if(m>7.5)o+=c*sunC*max(-d,0.)*.35;
float r=1.-max(dot(n,V),0.);o+=mix(skyC,sunC,.5)*smoothstep(.62,.68,r)*(.12+.18*lit)*(1.-night*.5);
if(wet>0.&&n.y>.8)o+=skyC*.12*wet*step(.55,ns(W*.9));
gl_FragColor=vec4(mix(o,fogC,f),1.);}`;
const SKY=[`attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,.9999,1.);}`,
HP+NOISE+`varying vec2 v;uniform vec3 R,U,F,top,mid,hor,sunC,L,cloC,cloS,moon;uniform vec2 k;uniform float sh,t,night,cov;
void main(){vec3 d=normalize(F+R*v.x*k.x+U*(v.y-sh)*k.y);float y=d.y;
vec3 c=mix(hor,mid,smoothstep(.0,.2,y));c=mix(c,top,smoothstep(.2,.75,y));if(y<0.)c=hor*.9;
vec3 g=floor(d*170.);c+=step(.9968,h3(g+5.))*night*smoothstep(.05,.3,y)*(.7+.3*sin(t*3.+h3(g)*40.));
float q=dot(d,L);c=mix(c,sunC*1.25+.1,smoothstep(.9986,.99905,q)*(1.-night));c+=sunC*smoothstep(.975,.982,q)*.12*(1.-night)+sunC*pow(max(q,0.),12.)*.22*(1.-night);
float mq=dot(d,moon);c=mix(c,vec3(.95,.96,1.),smoothstep(.9991,.9994,mq)*night);c+=vec3(.5,.6,.9)*pow(max(mq,0.),40.)*.25*night;
if(y>0.){vec2 u=d.xz/(y+.18)*.55+vec2(t*.006,0.);float n1=ns(vec3(u,1.)),n2=ns(vec3(u*2.1,4.)),a=n1*.65+n2*.35;
 float b=ns(vec3(u+vec2(.06,.04),1.))*.65+n2*.35;float th=.62-cov*.18;
 float body=smoothstep(th,th+.015,a)*smoothstep(0.,.12,y);float lt=step(b,a-.01);c=mix(c,mix(cloS,cloC,lt),body);
 if(y<.3){float az=atan(d.x,d.z);vec2 w=vec2(az*2.6,y*7.5);float m2=ns(vec3(w*2.3,5.)),hb=ns(vec3(w,2.))*.65+m2*.35;float hz=smoothstep(.56,.57,hb+.35-y*2.6)*smoothstep(-.01,.02,y);
 float hl=step(ns(vec3(w+vec2(0.,-.18),2.))*.65+m2*.35,hb);c=mix(c,mix(cloS,cloC,hl*.8+.1),hz*.92);}}
gl_FragColor=vec4(c,1.);}`];
const RAIN=[HP+`attribute vec3 p;attribute float s;uniform mat4 VP;uniform vec3 eye;uniform float t;
void main(){vec3 q;q.xz=eye.xz+mod(p.xz-eye.xz+20.,40.)-20.;q.y=eye.y-8.+mod(p.y-t*(19.+fract(p.x*7.1)*6.),26.)+s*.9;q.x+=s*.18;gl_Position=VP*vec4(q,1.);}`,
HP+`uniform float al;uniform vec3 col;void main(){gl_FragColor=vec4(col,al);}`];
function prog(k,vs,fs){const p=gl.createProgram();[vs,fs].forEach((s,i)=>{const o=gl.createShader(i?gl.FRAGMENT_SHADER:gl.VERTEX_SHADER);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(k+i+gl.getShaderInfoLog(o));gl.attachShader(p,o)});
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(k+gl.getProgramInfoLog(p));const u={},a={};
 for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const f=gl.getActiveUniform(p,i);u[f.name]=[gl.getUniformLocation(p,f.name),f.type]}
 for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_ATTRIBUTES);i<n;i++){const f=gl.getActiveAttrib(p,i);a[f.name]=gl.getAttribLocation(p,f.name)}PR[k]={p,u,a}}
prog('tn',VS,FS);prog('tsk',...SKY);prog('trn',...RAIN);
LAY.tn=[['p',3],['n',3],['c',4],['o',4]];LAY.tsk=[['p',2]];LAY.trn=[['p',3],['s',1]];
const SKYB=buf('tsk',[-1,-1,3,-1,-1,3]);
const rv=[],rr=rngOf(5);for(let i=0;i<1400;i++){const x=rr()*40,y=rr()*26,z=rr()*40;rv.push(x,y,z,0,x,y,z,1)}const RAINB=buf('trn',rv);
function lines(m){gl.bindBuffer(gl.ARRAY_BUFFER,m.b);for(let i=0;i<4;i++)gl.disableVertexAttribArray(i);let o=0;for(const[n,c]of LAY[m.kind]){const l=cur.a[n];if(l>=0&&l!==undefined){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,c,gl.FLOAT,false,m.st*4,o*4)}o+=c}gl.drawArrays(gl.LINES,0,m.n)}

/* ---------- مصفوفات ---------- */
const I4=()=>{const o=new Float32Array(16);o[0]=o[5]=o[10]=o[15]=1;return o};
const T4=(x,y,z)=>{const o=I4();o[12]=x;o[13]=y;o[14]=z;return o};
const S4=(x,y,z)=>{const o=I4();o[0]=x;o[5]=y;o[10]=z;return o};
const RX=a=>{const o=I4(),c=cos(a),s=sin(a);o[5]=c;o[6]=s;o[9]=-s;o[10]=c;return o};
const RY=a=>{const o=I4(),c=cos(a),s=sin(a);o[0]=c;o[2]=-s;o[8]=s;o[10]=c;return o};
const RZ=a=>{const o=I4(),c=cos(a),s=sin(a);o[0]=c;o[1]=s;o[4]=-s;o[5]=c;return o};
const at=(p,...m)=>{let o=T4(p[0],p[1],p[2]);for(const q of m)o=mul(o,q);return mul(o,T4(-p[0],-p[1],-p[2]))};

/* ---------- بانٍ للأشكال بخط خارجي ---------- */
// كل رأس: موضع، عمود، لون+مادة، اتجاه الخط الخارجي+العظمة. Vertex: pos, normal, rgb+material, outline dir+bone
class TB{constructor(){this.v=[];this.X=null;this.bo=0;this.ol=1}
pose(x,y,z,yaw=0){this.X=[x,y,z,cos(yaw),sin(yaw)];return this}
free(){this.X=null;return this}
tf(p,d){const X=this.X;if(!X)return p;const[x,y,z]=p;const a=X[3],s=X[4];return d?[x*a+z*s,y,-x*s+z*a]:[X[0]+x*a+z*s,X[1]+y,X[2]-x*s+z*a]}
vx(p,n,c,m,o){const P=this.tf(p),N=this.tf(n,1),O=this.tf(o,1),k=this.ol;this.v.push(P[0],P[1],P[2],N[0],N[1],N[2],c[0],c[1],c[2],m,O[0]*k,O[1]*k,O[2]*k,this.bo)}
tri(a,b,c,col,m=0,oa,ob,oc){const n=norm(cross(sub(b,a),sub(c,a))),z=[0,0,0];this.vx(a,n,col,m,oa||z);this.vx(b,n,col,m,ob||z);this.vx(c,n,col,m,oc||z)}
quad(a,b,c,d,col,m=0,o){o=o||[];this.tri(a,b,c,col,m,o[0],o[1],o[2]);this.tri(a,c,d,col,m,o[0],o[2],o[3])}
// صندوق: مركز القاعدة السفلى، الحجم، دوران حول y، تضييق القمة
box(c,s,col,m=0,{yaw=0,tp=1,top,bot=1}={}){const ca=cos(yaw),sa=sin(yaw),P=(x,y,z)=>{const k=y>0?tp:1,X=x*s[0]/2*k,Z=z*s[2]/2*k;return[c[0]+X*ca+Z*sa,c[1]+(y>0?s[1]:0),c[2]-X*sa+Z*ca]},O=(x,y,z)=>{const q=norm([x,y*.7,z]);return[q[0]*ca+q[2]*sa,q[1],-q[0]*sa+q[2]*ca]};
 const F=[[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]],[[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]],[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]],[[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]],[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]]];
 F.forEach((q,i)=>{if(i===5&&!bot)return;const cc=i===4&&top?top:col;this.quad(...q.map(a=>P(...a)),cc,m,q.map(a=>O(...a)))})}
// سقف جملوني: مركز القاعدة، العرض والعمق، الارتفاع، بروز
roof(c,w,d,h,col,{yaw=0,ov=.35,m=0,side}={}){const ca=cos(yaw),sa=sin(yaw),W=w/2+ov,D=d/2+ov,P=(x,y,z)=>[c[0]+x*ca+z*sa,c[1]+y,c[2]-x*sa+z*ca],O=(x,y,z)=>{const q=norm([x/W,y*1.2,z/D]);return[q[0]*ca+q[2]*sa,q[1],-q[0]*sa+q[2]*ca]};
 const a=[-W,0,-D],b=[W,0,-D],e=[W,0,D],f=[-W,0,D],r0=[-W,h,0],r1=[W,h,0],th=.18,s2=side||shade(col,.86);
 const pts=[a,b,e,f,r0,r1],o=pts.map(p=>O(...p)),Q=pts.map(p=>P(...p));
 this.quad(Q[3],Q[2],Q[5],Q[4],col,m,[o[3],o[2],o[5],o[4]]);this.quad(Q[1],Q[0],Q[4],Q[5],shade(col,.9),m,[o[1],o[0],o[4],o[5]]);
 this.tri(Q[0],Q[3],Q[4],s2,m,o[0],o[3],o[4]);this.tri(Q[2],Q[1],Q[5],s2,m,o[2],o[1],o[5]);
 const u=[a,b,e,f].map(p=>P(p[0],p[1]-th,p[2]));this.quad(u[0],u[1],u[2],u[3],shade(col,.5),m,[o[0],o[1],o[2],o[3]])}
// أنبوب ناعم: محور من a إلى b بنصف قطرين
cyl(a,b,r1,r2,col,m=0,sd=10,caps=1){const d=norm(sub(b,a)),s=abs(d[1])>.9?norm(cross(d,[1,0,0])):norm(cross([0,1,0],d)),u=cross(d,s),N=t=>add(s.map(v=>v*cos(t)),u,sin(t));
 for(let k=0;k<sd;k++){const n0=N(k/sd*TAU),n1=N((k+1)/sd*TAU),A=add(a,n0,r1),B=add(a,n1,r1),C=add(b,n1,r2),D=add(b,n0,r2);
  this.vx(A,n0,col,m,n0);this.vx(B,n1,col,m,n1);this.vx(C,n1,col,m,n1);this.vx(A,n0,col,m,n0);this.vx(C,n1,col,m,n1);this.vx(D,n0,col,m,n0);
  if(caps){const nd=d.map(v=>-v);if(r1>.001){this.vx(a,nd,col,m,nd);this.vx(B,nd,col,m,n1);this.vx(A,nd,col,m,n0)}if(r2>.001){this.vx(b,d,col,m,d);this.vx(D,d,col,m,n0);this.vx(C,d,col,m,n1)}}}}
// إهليلج ناعم
ell(c,r,col,m=0,n=8,{cut=1,ol=1}={}){const q=Array.isArray(r)?r:[r,r,r],P=(i,j)=>{const a=i/n*PI*cut,b=j/(n+2)*TAU,d=[sin(a)*cos(b),cos(a),sin(a)*sin(b)];return[[c[0]+q[0]*d[0],c[1]+q[1]*d[1],c[2]+q[2]*d[2]],norm([d[0]/q[0],d[1]/q[1],d[2]/q[2]]),d.map(v=>v*ol)]};
 for(let i=0;i<n;i++)for(let j=0;j<n+2;j++){const A=P(i,j),B=P(i,j+1),C=P(i+1,j+1),D=P(i+1,j);for(const V of[A,B,C,A,C,D])this.vx(V[0],V[1],col,m,V[2])}}
// قرص مسطح في اتجاه z (للعيون والوجوه)
disc(c,rx,ry,col,m=5,sd=14,tilt=0){for(let k=0;k<sd;k++){const a=k/sd*TAU,b=(k+1)/sd*TAU,P=t=>[c[0]+cos(t)*rx,c[1]+sin(t)*ry,c[2]+tilt*cos(t)*rx];this.tri(c,P(a),P(b),col,m)}}
buf(){return buf('tn',this.v)}}

/* ---------- ألوان اليوم: 0 منتصف الليل، .25 فجر، .5 ظهر، .75 غروب ---------- */
const hx=h=>rgb(h);
function palette(keys,d){const n=keys.length;let i=0;while(i<n-1&&keys[i+1][0]<=d)i++;const a=keys[i],b=keys[(i+1)%n],span=(b[0]>a[0]?b[0]:b[0]+1)-a[0],u=ss(0,1,((d-a[0]+1)%1)/span);const o={};for(const k in a[1])o[k]=typeof a[1][k]==='number'?lerp(a[1][k],b[1][k],u):mixc(a[1][k],b[1][k],u);return o}
const pal=(top,mid,hor,sun,amb,gnd,fog,cloC,cloS,night)=>({top:hx(top),mid:hx(mid),hor:hx(hor),sun:hx(sun),sky:hx(amb),gnd:hx(gnd),fog:hx(fog),cloC:hx(cloC),cloS:hx(cloS),night});

/* ---------- رسم ---------- */
let BN=new Float32Array(160);for(let i=0;i<10;i++)BN.set(I4(),i*16);
function scene(o){// o:{VP,V3,P(palette),L,moon,t,wet}
 gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.disable(gl.CULL_FACE);const P=o.P,V=o.V3;
 use('tsk',{R:V.R,U:V.U,F:V.F,k:V.k,sh:V.sh,top:P.top,mid:P.mid,hor:P.hor,sunC:P.sun,L:o.L,cloC:P.cloC,cloS:P.cloS,moon:o.moon,t:o.t,night:P.night,cov:o.cov||0});draw(SKYB);
 gl.enable(gl.DEPTH_TEST);gl.depthMask(true)}
function uni(o,x){const P=o.P;return{VP:o.VP,L:o.L,sunC:P.sun,skyC:P.sky,gndC:P.gnd,fogC:P.fog,eye:o.V3.eye,ink:[.06,.05,.12],fd:o.fd||.011,night:P.night,t:o.t,wet:o.wet||0,lamp:o.lamp||0,sk:0,ow:0,...x}}
// يرسم المجسم مرتين: الملء ثم الخط الخارجي بالوجوه الخلفية. Fill pass then outline (back faces).
function mesh(m,M,o,bones,ow=.0026){gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);set({M,ow:0,sk:bones?1:0});if(bones)set({'Bn[0]':bones});draw(m);
 if(ow>0&&o.outline!==false){gl.cullFace(gl.FRONT);set({ow});draw(m)}gl.cullFace(gl.BACK)}
function rain(o,a){if(a<=0)return;gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);use('trn',{VP:o.VP,eye:o.V3.eye,t:o.t,al:a*.45,col:mixc(o.P.sky,[1,1,1],.5)});lines(RAINB);gl.depthMask(true);gl.disable(gl.BLEND)}
return{TB,I4,T4,S4,RX,RY,RZ,at,mul,palette,pal,scene,uni,mesh,rain,BN}})();
