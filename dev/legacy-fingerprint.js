// Fingerprint of legacy worlds: node fp.js <repo dir>  -> prints sha256 + writes json
const fs=require('fs'),vm=require('vm'),crypto=require('crypto'),path=require('path');
const dir=process.argv[2]||require("path").join(__dirname,"..");const R=f=>fs.readFileSync(path.join(dir,f),'utf8');
const app=R('app.js');
const grab=(re)=>{const m=app.match(re);if(!m)throw Error('missing '+re);return m[0]};
// extract function by balanced braces
function fn(name){const i=app.indexOf('function '+name+'(');if(i<0)throw Error(name);let d=0,j=app.indexOf('{',i);for(let k=j;k<app.length;k++){if(app[k]==='{')d++;else if(app[k]==='}'){d--;if(!d)return app.slice(i,k+1)}}}
const SY=grab(/const SY=\[[^;]*\];/);
const LEG=/const KINDS_LEGACY/.test(R('data.js'))?'':'';
let H=crypto.createHash('sha256');let bh=0;
const ctx={console,Math,JSON,Float32Array,Array,Object,Set,Map,Number,String,
 document:{getElementById:()=>({getContext:()=>null})},
 __H:H};
vm.createContext(ctx);
const src=[R('data.js'),R('lang.js'),R('engine.js'),R('creatures.js'),SY,
 'const lang="ar",en=()=>false,kn=i=>KINDS[i].n;let scene=null,cw=null;const TS=300;const S={x:0,y:0,z:0,gx:0,gz:0};',
 'function dir(r){const u=r()*2-1,a=r()*Math.PI*2,q=Math.sqrt(1-u*u);return[q*Math.cos(a),u,q*Math.sin(a)]}',
 'buf=(k,a)=>{let s=0;for(let i=0;i<a.length;i+=7)s=(s*31+Math.round(a[i]*1000))|0;return{k,n:a.length,s}};',
 fn('world'),
 'const wn=w=>w.name||(w.own?kn(w.ki):SY.map((l,i)=>l[w.sy[i]]).join(""));',
 fn('build').replace(/gl\.deleteBuffer\(m\.b\)/,'0'),
 `const out={worlds:[],map:[],names:[],surf:[]};
 const LEG_N=(typeof KINDS_LEGACY!=='undefined'?KINDS_LEGACY:KINDS).length;
 const clean=w=>{const o={...w};delete o.k;o.nm=wn(o);o.nmEN=w.own?KINDS_EN[w.ki][0]:SY_EN.map((l,i)=>l[w.sy[i]]).join('');return o};
 for(let i=1;i<=420;i++)out.worlds.push(clean(world(i)));
 const r=rngOf(99);for(let i=1;i<=420;i++){const d=dir(r),q=i<=LEG_N?.95+r()*.5:Math.pow(r(),.5)*3.4;const w=world(i);out.map.push([i<=LEG_N?[Math.cos(i*2.4)*q*(.5+i/24),(i%4-1.5)*.42,Math.sin(i*2.4)*q*(.5+i/24)]:[d[0]*q,d[1]*q*.8,d[2]*q],mixc(w.sky[1],w.land[2],.3)])}
 for(const n of['حمزة','نور','Hamza','light','الواحد','dragon','مريم','x','عالم 1','Point']){const w=world(hash(n)+1000,n);out.names.push([n,hash(n),clean(w)])}
 for(const s of[1,5,7,12,13,99,420,hash('حمزة')+1000,12345678]){const w=world(s);build(w);out.surf.push([s,scene.ter,scene.water,scene.dust,scene.meshes,scene.an.map(a=>[a.k,+a.x.toFixed(6),+a.z.toFixed(6),a.q,+a.s.toFixed(6)])])}
 __out=out;`].join('\n;\n');
vm.runInContext(src,ctx,{filename:'combined.js'});
const js=JSON.stringify(ctx.__out);
fs.writeFileSync(process.argv[3]||'fp.json',js);
console.log(crypto.createHash('sha256').update(js).digest('hex'),js.length);
