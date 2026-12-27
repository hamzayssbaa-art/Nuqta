// محرك WebGL صغير: مصفوفات، مظللات، ومولّد المخلوقات والتضاريس
const cv=document.getElementById('gl');
const gl=cv.getContext('webgl',{antialias:true,alpha:false,powerPreference:'high-performance'});
const {sin,cos,PI,sqrt,abs,min,max,floor,pow,random}=Math,TAU=PI*2;
const lerp=(a,b,t)=>a+(b-a)*t,cl=(x,a,b)=>max(a,min(b,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const mixc=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));
const rngOf=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.codePointAt(0),16777619);return(h>>>0)%1e8};
const hue=(h,s,l)=>{const f=n=>{const k=(n+h*12)%12;return l-s*min(l,1-l)*max(-1,min(k-3,9-k,1))};return[f(0),f(8),f(4)]};
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const norm=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)};
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o};
const persp=(f,a,n,r,sh)=>{const t=1/Math.tan(f/2),o=new Float32Array(16);o[0]=t/a;o[5]=t;o[9]=-sh;o[10]=(r+n)/(n-r);o[11]=-1;o[14]=2*r*n/(n-r);return o};
const look=(e,c)=>{const z=norm(sub(e,c)),x=norm(cross([0,1,0],z)),y=cross(z,x),d=(u)=>-(u[0]*e[0]+u[1]*e[1]+u[2]*e[2]);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,d(x),d(y),d(z),1])};
// موضع + دوران حول y ثم ميل x وz + مقياس
const trs=(p,ry=0,s=1,rx=0,rz=0)=>{const a=cos(ry),b=sin(ry),c=cos(rx),d=sin(rx),e=cos(rz),f=sin(rz);
 return new Float32Array([s*(a*e+b*d*f),s*c*f,s*(-b*e+a*d*f),0,s*(-a*f+b*d*e),s*c*e,s*(b*f+a*d*e),0,s*b*c,-s*d,s*a*c,0,p[0],p[1],p[2],1])};

const NOISE=`float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.03+7.1;a*=.5;}return s;}`;
const EXT=gl&&gl.getExtension('OES_standard_derivatives')?'#extension GL_OES_standard_derivatives : enable\n#define DV\n':'';
const HP='precision highp float;';
const SH={
pt:[HP+`attribute vec3 p,c;attribute vec2 s;uniform mat4 M,VP;uniform float S,px,t,dr,mx;uniform vec3 eye;varying vec3 v;varying float k;
void main(){vec3 q=p;if(dr!=0.){q.y=mod(p.y+t*dr*(1.+s.y),36.);q.x+=sin(t*.6+s.y*40.)*1.5;q.xz+=eye.xz;}
gl_Position=VP*M*vec4(q,1.);float z=s.x*S*px/gl_Position.w;gl_PointSize=clamp(z,1.6,mx);v=c;k=(.72+.28*sin(t*1.7+s.y*60.))*clamp(z/1.6,.25,1.);}`,
HP+`uniform float A;varying vec3 v;varying float k;void main(){float d=length(gl_PointCoord-.5)*2.;float a=max(0.,1.-d);a=a*a*1.1+smoothstep(.38,.1,d)*.7;gl_FragColor=vec4(v*a*k*A,1.);}`],
ms:[HP+`attribute vec3 p,n;attribute vec4 c,a;uniform mat4 M,VP;uniform float t,sp,lay,fur;varying vec3 N,W,O,G;varying vec4 C;varying float E;
void main(){vec3 q=p;E=0.;q+=n*lay*fur;q.y-=lay*lay*fur*.55;vec3 r=q;
if(a.x>.5&&a.x<1.5){float d0=max(0.,a.z-p.y),w=t*sp+a.y,g=sin(w)*.4*smoothstep(0.,.35,d0);vec2 d=vec2(r.y-a.z,r.z-a.w);q.y=a.z+d.x*cos(g)-d.y*sin(g)+max(0.,cos(w))*d0*d0*.09*step(.01,sp)*min(1.,sp);q.z=a.w+d.x*sin(g)+d.y*cos(g);}
else if(a.x>1.5&&a.x<2.5){float d=max(0.,abs(r.x)-a.z),g=sin(t*sp-d*a.w)*.62+.12;q.x=sign(r.x)*(a.z+d*cos(g));q.y=r.y+d*sin(g);}
else if(a.x>2.5&&a.x<3.5)E=a.y;
else if(a.x>3.5){q.x+=sin(t*sp*.5+a.y)*a.z;q.y+=cos(t*sp*.5+a.y)*a.w;E=step(4.5,a.x)*.75;}
vec4 w=M*vec4(q,1.);W=w.xyz;N=mat3(M[0].xyz,M[1].xyz,M[2].xyz)*n;O=p;G=n;C=c;gl_Position=VP*w;}`,
EXT+HP+NOISE+`uniform vec3 L,sun,top,fog,eye;uniform float fd,al,wt,t,mt,lay,fur;varying vec3 N,W,O,G;varying vec4 C;varying float E;
float sc(vec2 u){float r=floor(u.y);u.x+=.5*mod(r,2.);vec2 f=vec2(fract(u.x)-.5,fract(u.y));float d=length(f*vec2(1.25,1.));return smoothstep(.72,.5,d)*(.45+.55*f.y);}
float tri(vec3 p){vec3 w=pow(abs(normalize(G)),vec3(4.));w/=w.x+w.y+w.z;return sc(p.zy)*w.x+sc(p.xz)*w.y+sc(p.xy)*w.z;}
void main(){float m=C.w,D=length(W-eye);vec3 n=normalize(N),V=(eye-W)/D;float skin=step(.5,m)*step(m,1.5);
if(lay>0.){if(skin<.5||E>0.)discard;vec3 g=O*vec3(1.,.5,.75)*(15./sqrt(fur));if(h3(floor(g)+11.)*.65+ns(g*.09)*.55<lay*.92+.08)discard;}
if(skin<.5&&wt<.5&&dot(n,V)<0.)n=-n;
vec3 c=C.rgb;float a=al,h=0.,bs=0.,gs=.06,pw=16.;
if(wt>.5){n=normalize(vec3(sin(W.x*.5+t)*.05+sin(W.z*.9-t*1.3)*.04,1.,cos(W.z*.45+t*.8)*.05));float f=pow(1.-max(dot(n,V),0.),3.);c=mix(c,fog,f*.75);}
else if(mt>8.5&&mt<9.5){a*=1.-smoothstep(.15,1.,length(O.xz));}
else if(mt>9.5){float k=fb(W*.55),q=ns(W*3.7);c*=.72+.42*k+.14*q;h=k*.5+q*.12;bs=.4;}
else if(skin>.5){
 if(mt<1.5){h=tri(O*11.);c*=.76+.38*h;bs=.01;gs=.3;pw=26.;}
 else if(mt<2.5){float k=fb(O*5.),q=abs(ns(O*vec3(9.,13.,9.)+k*3.)-.5);h=q;c*=.72+.5*k-.12*step(q,.06);bs=.022;gs=.1;}
 else if(mt<3.5){h=ns(O*vec3(34.,12.,12.))*.6+ns(O*vec3(70.,22.,22.))*.4;c*=.82+.34*h;bs=.009;gs=.1;pw=9.;}
 else if(mt<4.5){h=ns(O*3.);c*=.9+.16*h;bs=.03;gs=.6;pw=42.;}
 else if(mt<5.5){h=ns(O*34.);c=mix(c,.5+.5*cos(6.28*(vec3(0.,.33,.67)+dot(n,V)*1.1+.1)),.3*pow(1.-max(dot(n,V),0.),1.5));bs=.0012;gs=1.1;pw=60.;}
 else if(mt<6.5){float k=fb(O*4.);c=mix(c,vec3(.36,.2,.11),smoothstep(.55,.72,k)*.65);h=k;bs=.008;gs=.7;pw=34.;}
 else {h=ns(O*60.);bs=.0012;gs=.2;}}
#ifdef DV
if(bs>0.){bs*=1.-smoothstep(18.,55.,D);if(mt>9.5)bs=.4*(1.-smoothstep(25.,90.,D));vec3 dx=dFdx(W),dy=dFdy(W),r1=cross(dy,n),r2=cross(n,dx);float dt=dot(dx,r1);vec3 g=sign(dt)*(dFdx(h)*r1+dFdy(h)*r2);n=normalize(abs(dt)*n-bs*g+1e-9);}
#endif
float nl=dot(n,L),nv=max(dot(n,V),0.);float d=max(nl,0.)*.85+.15*max(nl*.5+.5,0.);d=mix(d,.1+smoothstep(.16,.24,d)*.5+smoothstep(.58,.64,d)*.42,mt>9.5?.18:.82);
vec3 am=mix(fog*.55,top*.8+fog*.35,n.y*.5+.5)*.5+.13;float ao=skin>.5?.62+.38*smoothstep(-.9,.35,n.y):1.;
vec3 o=c*(d*sun*1.08+am*ao);
if(m>1.5&&m<2.5)o+=c*sun*max(dot(-n,L),0.)*.5;
if(fur>0.&&skin>.5)o*=.5+.62*lay;
vec3 hv=normalize(L+V);if(mt<9.)o+=sun*smoothstep(.42,.5,pow(max(dot(n,hv),0.),pw))*gs*.9*step(0.,nl)*(skin>.5?1.:.35);
o+=mix(fog,sun,.3)*pow(1.-nv,4.)*.2;
if(m>2.5){float r=pow(1.-nv,1.6);o=c*(.45+.9*r)+sun*pow(max(dot(n,hv),0.),50.)*.6;a=al*(.3+.62*r);o=mix(o,fog,(1.-exp(-pow(D*fd,2.)))*.6);gl_FragColor=vec4(o,a);return;}
if(wt<.5)o*=mix(1.,.22,smoothstep(.3,.14,nv)*(1.-smoothstep(.7,.95,abs(n.y)))*(1.-smoothstep(25.,70.,D))*(1.-E));o=mix(o,c*1.25,E);if(wt>.5)o+=sun*pow(max(dot(reflect(-L,n),V),0.),90.)*.9;
float g=1.-exp(-pow(D*fd,2.));gl_FragColor=vec4(mix(o,fog,g*(1.-E*.45)),a);}`],
pl:[HP+`attribute vec3 p;uniform mat4 M,VP;varying vec3 P,N;varying vec3 W;void main(){P=p;N=normalize((M*vec4(p,0.)).xyz);vec4 w=M*vec4(p,1.);W=w.xyz;gl_Position=VP*w;}`,
HP+NOISE+`uniform vec3 c0,c1,c2,cs,at,L,eye;uniform float sd,sea,hot,cl,al,halo,t;varying vec3 P,N,W;
void main(){vec3 V=normalize(eye-W);float nv=dot(N,V),l=dot(N,L);
if(halo>.5){float h=pow(clamp(-nv*2.1,0.,1.),2.2);gl_FragColor=vec4(at*h*(clamp(l+.45,0.05,1.))*al,1.);return;}
vec3 q=P*1.9+sd;float w=fb(q*1.3);float h=fb(q+w*1.4);float r=fb(P*9.+sd);h=h*.82+r*.18;
vec3 c=mix(c0,c1,smoothstep(sea,sea+.12,h));c=mix(c,c2,smoothstep(sea+.12,sea+.26,h+r*.05));float e=0.;
float o=1.-smoothstep(sea-.012,sea+.004,h);c=mix(c,cs*(.55+.6*h/sea),o);if(hot>.5)e=o;
float ice=smoothstep(.93,1.,abs(P.y)+r*.12)*(1.-hot);c=mix(c,vec3(.93,.96,1.),ice);
float sp=o*(1.-hot)*pow(max(dot(reflect(-L,N),V),0.),60.)*.45;
float k=smoothstep(.5,.72,fb(P*2.6+vec3(t*.012,sd,0.)+fb(P*4.+sd)*.9))*cl;c=mix(c,vec3(1.),k*.85);
float li=smoothstep(-.12,.75,l);li=mix(li,.05+smoothstep(.12,.18,li)*.55+smoothstep(.55,.6,li)*.4,.8);vec3 u=c*(li*1.15+.03)+sp;u+=cs*e*(1.-li)*.9;
u+=at*pow(1.-max(nv,0.),2.6)*(li*.9+.06);u*=mix(1.,.35,smoothstep(.16,.05,max(nv,0.)));gl_FragColor=vec4(u,al);}`],
sk:[`attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,.9999,1.);}`,
HP+NOISE+`varying vec2 v;uniform vec3 R,U,F,top,fog,sun,L,m1,m2;uniform vec2 k;uniform float sh,st,t,cl;
vec3 moon(vec3 c,vec3 d,vec3 m,float r,vec3 col){float q=dot(d,m);if(q<cos(r))return c;vec3 n=normalize(d*q-m);float s=sqrt(1.-q*q)/sin(r);vec3 N=n*s-m*sqrt(max(0.,1.-s*s));float l=smoothstep(-.1,.7,dot(N,L));vec3 g=col*(.75+.4*ns(N*5.));return mix(c,g*l+c*.75*(1.-l),smoothstep(1.,.96,s));}
void main(){vec3 d=normalize(F+R*v.x*k.x+U*(v.y-sh)*k.y);float y=max(d.y,0.);vec3 c=mix(fog,top,1.-pow(1.-y,3.2));
vec3 g=floor(d*190.);float s=step(.9965,h3(g+3.))*st*smoothstep(.02,.35,d.y);c+=s*(.6+.4*sin(t*2.+h3(g)*50.));
if(d.y>.01){vec2 u=d.xz/(d.y+.12);float cf=fb(vec3(u*.9+t*.01,3.)),q=smoothstep(.56,.6,cf)*cl*smoothstep(.0,.22,d.y);c=mix(c,mix(mix(fog,sun,.5),vec3(1.),.45),q*.8);c=mix(c,mix(fog,top,.3),smoothstep(.6,.66,cf)*smoothstep(.75,.6,cf+.1)*cl*.0);}
float q=max(dot(d,L),0.);c+=sun*(pow(q,900.)*2.5+pow(q,24.)*.28+pow(q,5.)*.12);c=moon(c,d,m1,.15,mix(sun,fog,.4));c=moon(c,d,m2,.06,vec3(.85,.85,.95));gl_FragColor=vec4(c,1.);}`]};
const PR={};
function initGL(){for(const k in SH){const p=gl.createProgram();SH[k].forEach((s,i)=>{const o=gl.createShader(i?gl.FRAGMENT_SHADER:gl.VERTEX_SHADER);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(k+i+gl.getShaderInfoLog(o));gl.attachShader(p,o)});
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(k+gl.getProgramInfoLog(p));const u={},a={};
 for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const f=gl.getActiveUniform(p,i);u[f.name]=[gl.getUniformLocation(p,f.name),f.type]}
 for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_ATTRIBUTES);i<n;i++){const f=gl.getActiveAttrib(p,i);a[f.name]=gl.getAttribLocation(p,f.name)}PR[k]={p,u,a}}}
let cur;
function use(k,o){cur=PR[k];gl.useProgram(cur.p);set(o)}
function set(o){for(const n in o){const u=cur.u[n];if(!u)continue;const v=o[n];u[1]===gl.FLOAT_MAT4?gl.uniformMatrix4fv(u[0],false,v):u[1]===gl.FLOAT_VEC3?gl.uniform3fv(u[0],v):u[1]===gl.FLOAT_VEC2?gl.uniform2fv(u[0],v):gl.uniform1f(u[0],v)}}
const LAY={pt:[['p',3],['c',3],['s',2]],ms:[['p',3],['n',3],['c',4],['a',4]],pl:[['p',3]],sk:[['p',2]]};
function buf(kind,arr){const st=LAY[kind].reduce((s,l)=>s+l[1],0),b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(arr),gl.STATIC_DRAW);return{b,kind,st,n:arr.length/st}}
function draw(m){gl.bindBuffer(gl.ARRAY_BUFFER,m.b);for(let i=0;i<4;i++)gl.disableVertexAttribArray(i);let o=0;for(const[n,c]of LAY[m.kind]){const l=cur.a[n];if(l>=0&&l!==undefined){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,c,gl.FLOAT,false,m.st*4,o*4)}o+=c}gl.drawArrays(m.kind==='pt'?gl.POINTS:gl.TRIANGLES,0,m.n)}
function sphere(n=48){const o=[],P=(i,j)=>{const a=i/n*PI,b=j/n/1*TAU;return[sin(a)*cos(b),cos(a),sin(a)*sin(b)]};for(let i=0;i<n;i++)for(let j=0;j<n;j++){const a=P(i,j),b=P(i+1,j),c=P(i+1,j+1),d=P(i,j+1);o.push(...a,...c,...b,...a,...d,...c)}return o}

/* ---------- بناء الأشكال ---------- */
class B{constructor(){this.v=[]}
tri(a,b,c,col,an){const n=norm(cross(sub(b,a),sub(c,a)));[a,b,c].forEach((p,i)=>{const k=typeof col==='function'?col(p,n):col,q=typeof an==='function'?an(p):an||[0,0,0,0];this.v.push(p[0],p[1],p[2],n[0],n[1],n[2],k[0],k[1],k[2],0,q[0],q[1],q[2],q[3])})}
quad(a,b,c,d,col,an){this.tri(a,b,c,col,an);this.tri(a,c,d,col,an)}
tube(pts,rad,col,an,sd=7,fx=1){let s=null;const R=pts.map((p,i)=>{const d=norm(sub(pts[min(i+1,pts.length-1)],pts[max(i-1,0)]));if(!s)s=abs(d[1])>.6?[1,0,0]:cross([0,1,0],d);const q=s[0]*d[0]+s[1]*d[1]+s[2]*d[2];s=add(s,d,-q);s=Math.hypot(...s)<.05?norm(cross(d,[0,0,1])):norm(s);const u=cross(d,s);return Array.from({length:sd},(_,k)=>{const a=k/sd*TAU+PI/sd;return add(add(p,s,cos(a)*rad[i]*fx),u,sin(a)*rad[i])})});
 for(let i=0;i<R.length-1;i++)for(let k=0;k<sd;k++){const m=(k+1)%sd;this.quad(R[i][k],R[i][m],R[i+1][m],R[i+1][k],col,an)}
 for(const[i,f]of[[0,1],[R.length-1,0]])if(rad[i]>.001)for(let k=0;k<sd;k++){const m=(k+1)%sd;f?this.tri(pts[i],R[i][m],R[i][k],col,an):this.tri(pts[i],R[i][k],R[i][m],col,an)}}
ball(c,r,col,an,n=6){const q=Array.isArray(r)?r:[r,r,r],P=(i,j)=>{const a=i/n*PI,b=j/(n+2)*TAU;return[c[0]+q[0]*sin(a)*cos(b),c[1]+q[1]*cos(a),c[2]+q[2]*sin(a)*sin(b)]};for(let i=0;i<n;i++)for(let j=0;j<n+2;j++)this.quad(P(i,j),P(i,j+1),P(i+1,j+1),P(i+1,j),col,an)}
box(c,s,col,an,tp=1){const p=(x,y,z)=>{const t=y>0?tp:1;return[c[0]+x*s[0]/2*t,c[1]+y*s[1]/2,c[2]+z*s[2]/2*t]},f=[[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]],[[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]],[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]],[[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]]];for(const q of f)this.quad(...q.map(a=>p(...a)),col,an)}
cone(a,b,r,col,an,sd=5){this.tube([a,b],[r,0],col,an,sd)}}
const EM=[3,1,0,0],shade=(c,k)=>c.map(v=>cl(v*k,0,1));

const PROP={
rock(b,x,y,z,s,r,k){b.ball([x,y,z],[s*(.8+r()),s*(.5+r()*.8),s*(.8+r())],shade(k.land[1],.7+r()*.3),0,4)},
spire(b,x,y,z,s,r,k){const h=s*(6+r()*9),l=[x+r()*3-1.5,y+h,z+r()*3-1.5];b.tube([[x,y-1,z],mixc([x,y,z],l,.45),l],[s*2,s*1.1,.1],shade(k.land[0],1.25),0,6)},
bones(b,x,y,z,s,r){for(let i=0;i<6;i++){const q=z+i*1.3,h=s*(3.2-abs(i-2.5)*.6);for(const e of[1,-1])b.tube([[x+e*.2,y+h*.1,q],[x+e*h*.6,y+h*.6,q],[x+e*h*.12,y+h*1.15,q]],[.16,.16,.03],[.88,.82,.7],0,4)}},
tree(b,x,y,z,s,r,k){const h=s*(2.2+r()*2),c=mixc(k.land[0],[.3,.65,.3],.5);b.tube([[x,y-.4,z],[x+.2,y+h,z]],[.24*s,.13*s],[.36,.25,.18],0,5);for(let i=0;i<7;i++){const q=(.7+r()*.6)*s,k=.85+r()*.3;b.el([x+(r()-.5)*2.6*s,y+h+r()*1.5*s,z+(r()-.5)*2.6*s],[q*1.15,q*.85,q*1.1],(p,n)=>shade(c,k*(.72+.5*max(0,n[1]))),0,{m:HARD,n:6})}},
pine(b,x,y,z,s,r,k){const g=[.16,.36,.33];b.tube([[x,y-.4,z],[x,y+1.4*s,z]],[.2*s,.16*s],[.3,.22,.18],0,5);for(let i=0;i<4;i++){const Y=y+(1+i*1.05)*s;b.tube([[x,Y,z],[x,Y+1.7*s,z]],[(1.6-i*.34)*s,0],(p,n)=>p[1]>Y+1*s?[.92,.96,1]:g,0,7)}},
palm(b,x,y,z,s,r){const h=s*(4+r()*3),t=[x+(r()-.5)*2.5,y+h,z+(r()-.5)*2.5];b.tube([[x,y-.4,z],[lerp(x,t[0],.3),y+h*.55,lerp(z,t[2],.3)],t],[.28*s,.2*s,.14*s],[.5,.38,.25],0,5);for(let i=0;i<7;i++){const a=i/7*TAU+r(),d=2.4*s,m=add(t,[cos(a)*d*.55,.5*s,sin(a)*d*.55]),e=add(t,[cos(a)*d,-.7*s,sin(a)*d]),w=[-sin(a)*.35*s,-.1,cos(a)*.35*s];b.tri(t,add(m,w),m,[.25,.55,.3]);b.tri(t,m,add(m,[-w[0],w[1],-w[2]]),[.2,.48,.27]);b.tri(add(m,w),e,m,[.3,.6,.32]);b.tri(m,e,add(m,[-w[0],w[1],-w[2]]),[.24,.52,.28])}},
glowtree(b,x,y,z,s,r){const h=s*(5+r()*6),g=hue(.42+r()*.35,.8,.68),t=[x+(r()-.5)*2,y+h,z+(r()-.5)*2];b.tube([[x,y-.5,z],[x+(r()-.5),y+h*.5,z+(r()-.5)],t],[.5*s,.26*s,.1*s],[.12,.2,.28],0,6);for(let i=0;i<7;i++){const a=i*2.4+r(),d=(1.3+r()*1.6)*s,e=add(t,[cos(a)*d,(r()-.35)*1.6*s,sin(a)*d]);b.tube([add(t,[0,-s,0]),e],[.1*s,.04*s],[.14,.26,.33],0,4);b.ball(e,[.75*s,.32*s,.75*s],g,[3,.8,0,0],4);b.tube([e,add(e,[0,-1.7*s*r()-.5,0])],[.035,.02],g,EM,3)}},
shroom(b,x,y,z,s,r,k){const h=s*(1.5+r()*6),R=s*(1+r()*2.2),c=hue(r()<.6?r()*.09:.5+r()*.3,.62,.52);b.tube([[x,y-.4,z],[x+.2,y+h*.6,z],[x,y+h,z]],[.4*s,.28*s,.32*s],[.93,.87,.76],0,7);const p=(i,a)=>{const q=[[0,.62],[.55,.5],[.9,.18],[1,-.08],[.3,0]][i];return[x+cos(a)*q[0]*R,y+h+q[1]*R,z+sin(a)*q[0]*R]};b.grid((u,v)=>{const a=v*TAU,t=u*1.75;return[x+cos(a)*sin(t)*R,y+h+(cos(t)*.75-.05)*R,z+sin(a)*sin(t)*R]},9,18,(q,n,u,v)=>u>.12&&noise2(5)(u*7+x,v*13+z,1)>.36?[1,.96,.86]:c,0,HARD,()=>[x,y+h-.2*R,z]);for(let j=0;j<16;j++){const a=j/16*TAU,e=(j+1)/16*TAU;b.tri(p(4,a),[x+cos(a)*R*.97,y+h-.18*R,z+sin(a)*R*.97],[x+cos(e)*R*.97,y+h-.18*R,z+sin(e)*R*.97],j%2?[1,.86,.66]:[.9,.72,.54],[3,.6,0,0])}},
crystal(b,x,y,z,s,r){const c=hue(.55+r()*.4,.65,.68);for(let i=0;i<4;i++){const a=r()*TAU,l=s*(2+r()*6),q=r()*.7,t=[x+cos(a)*q*l,y+l,z+sin(a)*q*l],m=mixc([x,y-.5,z],t,.78);b.tube([[x,y-.5,z],m,t],[.35*s,.55*s,0],(p,n)=>shade(c,.65+.6*abs(n[0]+n[1]*.5)),[3,.4,0,0],6)}},
ice(b,x,y,z,s,r){for(let i=0;i<3;i++){const h=s*(3+r()*9);b.tube([[x+i*1.2,y-1,z+r()*2],[x+i*1.2+r(),y+h,z+r()*2]],[1.1*s,0],[.66,.86,.96],[3,.22,0,0],5)}},
obelisk(b,x,y,z,s,r){const h=s*(11+r()*14),w=h*.11;b.box([x,y+.2,z],[w*1.7,1.6,w*1.7],[.7,.52,.32]);b.box([x,y+h/2,z],[w,h,w],[.86,.67,.42],0,.66);b.tube([[x,y+h,z],[x,y+h+w*1.1,z]],[w*.47,0],[1,.93,.7],[3,.8,0,0],4);for(let i=0;i<44;i++)for(const e of[1,-1]){const Y=y+h*(.1+i*.0195),q=w*.5*(1-.34*(Y-y)/h)+.03;b.box([x+(r()-.5)*w*.42,Y,z+e*q],[w*(.06+r()*.14),h*.009,.06],[.6,.43,.25])}},
tower(b,x,y,z,s,r){const h=s*(8+pow(r(),2)*38),w=s*(2.4+r()*2.6),c=mixc([.2,.23,.32],[.45,.45,.52],r()),lt=r()<.5?[1,.82,.5]:[.65,.88,1];b.box([x,y+h/2-1,z],[w,h+2,w],c,0,r()<.35?.55:1);b.tube([[x,y+h,z],[x,y+h+4*s,z]],[.14,.03],c,0,4);for(let i=0;i<h/1.7;i++)if(r()<.62){const e=r()<.5?1:-1,Y=y+1+i*1.6,q=w/2+.03,l=w*(.2+r()*.5);r()<.5?b.box([x+(r()-.5)*(w-l),Y,z+e*q],[l,.55,.05],lt,EM):b.box([x+e*q,Y,z+(r()-.5)*(w-l)],[.05,.55,l],lt,EM)}},
island(b,x,y,z,s,r,k){const Y=22+r()*26,R=s*(4+r()*7),c=[x,Y,z];b.tube([[x+r()*2,Y-R*1.5,z+r()*2],[x,Y-R*.6,z],[x,Y-.4,z],[x,Y,z]],[0,R*.55,R*.98,R],(p,n)=>n[1]>.6?k.land[0]:[.52,.42,.36],0,9);for(let i=0;i<5;i++){const a=r()*TAU,d=r()*R*.7;PROP.tree(b,x+cos(a)*d,Y,z+sin(a)*d,s*.8,r,k)}b.tube([[x+R*.9,Y,z],[x+R*1.02,Y-6,z],[x+R*1.05,Y-20,z]],[.35,.45,.1],[.85,.95,1],[3,.6,0,0],5)},
wreck(b,x,y,z,s,r){const c=mixc([.5,.3,.2],[.62,.58,.5],r());if(r()<.5){const R=s*(2+r()*3);for(let i=0;i<9;i++){const p=a=>[x+cos(a)*R,y+sin(a)*R*.95,z+cos(a)*R*.2],a=i/12*TAU-.2;b.tube([p(a),p(a+TAU/12)],[.3*s,.3*s],c,0,5)}}else{b.box([x,y+s,z],[s*3,s*2.4,s*2],c,0,.7);b.tube([[x,y+s,z],[x+s*2,y+s*5,z]],[.2*s,.1*s],shade(c,.6),0,5)}},
coral(b,x,y,z,s,r){const c=hue(.86+r()*.22,.7,.64),go=(p,d,l,n)=>{const e=add(p,d,l);b.tube([p,e],[.13*l,.1*l],shade(c,.65+.12*(3-n)),[3,.25,0,0],5);if(n)for(let i=0;i<2+(r()<.4);i++)go(e,norm(add(d,[r()*1.8-.9,r()*.5,r()*1.8-.9])),l*.72,n-1);else b.ball(e,.18*l+.1,mixc(c,[1,1,1],.5),[3,.7,0,0],3)};go([x,y-.4,z],[0,1,0],s*(1.6+r()*1.6),3)}};

/* ---------- ضجيج التضاريس ---------- */
function noise2(seed){const h=(x,y)=>{let n=Math.imul(x,374761393)+Math.imul(y,668265263)+seed|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296},f=(x,y)=>{const i=floor(x),j=floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);return lerp(lerp(h(i,j),h(i+1,j),u),lerp(h(i,j+1),h(i+1,j+1),u),v)};
 return(x,y,o=5)=>{let a=.5,s=0;for(let i=0;i<o;i++){s+=a*f(x,y);x=x*2.02+9.7;y=y*2.02-4.3;a*=.5}return s}}
