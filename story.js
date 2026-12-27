// محرك الحوار والمشاهد والحفظ، لكل عوالم الحكايات. Dialogue, cutscene captions and saving, shared by all story worlds.
const TALE=(()=>{
let env=null,gender='m';
const en=()=>env&&env.lang==='en';
const g=s=>s.replace(/\[\[([^|\]]*)\|([^\]]*)\]\]/g,(_,m,f)=>gender==='f'?f:m);
const tx=p=>p?(en()?p[1]:g(p[0])):'';
const el=(t,a={},...k)=>{const e=document.createElement(t);for(const n in a)n==='cls'?e.className=a[n]:n.startsWith('on')?e[n]=a[n]:e.setAttribute(n,a[n]);e.append(...k);return e};
/* ---------- حفظ ---------- */
const KEY='nq.tales.v1';
function load(){try{const o=JSON.parse(localStorage[KEY]||'null');return o&&typeof o==='object'?o:null}catch(e){return null}}
function save(o){try{localStorage[KEY]=JSON.stringify(o);return true}catch(e){return false}}
function wipe(){try{delete localStorage[KEY]}catch(e){}}
/* ---------- واجهة ---------- */
const css=`#tl{position:fixed;inset:0;z-index:3;pointer-events:none;font-family:var(--m)}
#tl button{pointer-events:auto}
#dlg{position:fixed;z-index:7;inset:auto 10px max(12px,env(safe-area-inset-bottom));max-width:720px;margin:auto;background:#fffdf6;color:#1a1630;border:3px solid #1a1630;border-radius:20px 20px 20px 6px;padding:22px 20px 14px;box-shadow:6px 7px 0 #1a163055,0 12px 40px #0007;pointer-events:auto;cursor:pointer;min-height:96px}
#dlg[hidden]{display:none}
#dlg .nm{position:absolute;top:-17px;inset-inline-start:18px;background:var(--hc,#ffb347);color:#1a1630;border:3px solid #1a1630;border-radius:12px;padding:0 14px;font:600 17px/1.6 var(--k)}
#dlg .nm:empty{display:none}
#dlg .tx{font-size:21px;line-height:1.55;min-height:2.6em}
#dlg.sys .tx{font:500 18px/1.6 var(--k);color:#245e5a}
#dlg.tell{background:#141836;color:#f6f3ec;border-color:#f6f3ec}#dlg.tell .tx{font-style:italic}
#dlg .more{position:absolute;bottom:6px;inset-inline-end:14px;font-size:14px;animation:bl 1s infinite}
@keyframes bl{50%{opacity:.2}}
#dlg .ch{display:flex;flex-direction:column;gap:8px;margin-top:10px}
#dlg .ch button{text-align:start;background:#1a1630;color:#fffdf6;border:0;border-radius:14px;min-height:48px;padding:8px 16px;font:500 18px/1.4 var(--k)}
#dlg .ch button:hover,#dlg .ch button:focus-visible{background:#ff8a5c;color:#1a1630}
#cine{position:fixed;inset:0;z-index:7;display:flex;align-items:flex-end;justify-content:center;padding:0 20px 18vh;pointer-events:none;background:linear-gradient(#000c 0 9vh,#0000 9vh calc(100% - 9vh),#000c calc(100% - 9vh))}
#cine p{font:600 clamp(22px,4.6vw,34px)/1.5 var(--k);text-align:center;max-width:24ch;color:#fff;text-shadow:0 2px 0 #1a1630,0 0 18px #000;transition:opacity .7s;margin:0}
#cine button{position:fixed;inset-inline-end:16px;top:calc(9vh + 10px);pointer-events:auto}
#toast{position:fixed;z-index:6;top:142px;left:50%;transform:translateX(-50%);background:#1a1630e6;color:#fffdf6;border:2px solid #ffd27a;border-radius:16px;padding:8px 16px;font:500 17px var(--k);max-width:min(560px,90vw);text-align:center;transition:opacity .5s;pointer-events:none}`;
let root,dlg,nm,txt,more,chs,cine,cap,skip,toast,tt=0;
function ui(){if(root)return;document.head.append(el('style',{},css));
 root=el('div',{id:'tl'});nm=el('span',{cls:'nm'});txt=el('div',{cls:'tx','aria-live':'polite'});more=el('span',{cls:'more','aria-hidden':'true'},'▼');chs=el('div',{cls:'ch'});
 dlg=el('div',{id:'dlg',role:'dialog','aria-modal':'false',hidden:''},nm,txt,more,chs);dlg.onclick=e=>{if(e.target.closest('.ch'))return;adv()};
 cap=el('p');skip=el('button',{cls:'main',onclick:()=>cineEnd()});cine=el('div',{id:'cine',hidden:''},cap,skip);toast=el('div',{id:'toast',hidden:''});
 root.append(dlg,cine,toast);document.body.append(root);
 addEventListener('keydown',e=>{if(dlg.hidden||e.target.matches('input'))return;if(e.key===' '||e.key==='Enter'){e.preventDefault();adv()}const n=+e.key;if(n&&chs.children[n-1])chs.children[n-1].click()})}
/* ---------- الحوار ---------- */
let Q=[],D=null,typing=null,line=null,o={};
function talk(nodes,opt){ui();Q=nodes.slice();D=opt.dict;o=opt;dlg.hidden=false;next()}
function busy(){return dlg&&!dlg.hidden}
function next(){chs.replaceChildren();if(!Q.length){dlg.hidden=true;const f=o.done;o={};f&&f();return}
 const n=Q.shift();
 if(Array.isArray(n))return say(n);
 if(n.go){Q=D[n.go].slice().concat(Q);return next()}
 if(n.if){Q=(o.flags[n.if]?n.then:n.else||[]).concat(Q);return next()}
 if(n.choice){say(['you',...(n.ask||['',''])],1);more.hidden=true;n.choice.forEach((c,i)=>chs.append(el('button',{onclick:e=>{e.stopPropagation();Object.assign(o.flags,c.set||{});o.chose&&o.chose(c);Q=D[c.go].slice().concat(Q);next()}},(i+1)+'. '+tx(c.t))));setTimeout(()=>chs.firstChild&&chs.firstChild.focus(),50);return}}
function say(n,keep){const[s,ar,en_,x={}]=n,P=TALES.people[s]||['',''];line=n;dlg.className=s==='sys'?'sys':s==='tell'?'tell':'';nm.textContent=s==='you'?tx(P):tx(P);dlg.style.setProperty('--hc',(o.color&&o.color(s))||'#ffb347');
 const full=tx([ar,en_]);more.hidden=false;if(x.fx&&o.fx)o.fx(x.fx);if(x.q&&o.q)o.q(x.q,full);
 if(env.calm||!full){txt.textContent=full;typing=null;return}let i=0;txt.textContent='';typing=setInterval(()=>{i+=2;txt.textContent=full.slice(0,i);if(i>=full.length){clearInterval(typing);typing=null}},28)}
function adv(){if(chs.children.length)return;if(typing){clearInterval(typing);typing=null;txt.textContent=tx([line[1],line[2]]);return}next()}
/* ---------- المشاهد ---------- */
let cineT=null,cineDone=null;
function cineRun(lines,dur,done){ui();cine.hidden=false;skip.textContent=tx(TALES.ch1.ui.skip);cineDone=done;let i=0;const show=()=>{if(i>=lines.length)return cineEnd();cap.style.opacity=0;setTimeout(()=>{cap.textContent=tx(lines[i++]);cap.style.opacity=1},env.calm?0:450);cineT=setTimeout(show,dur*1000)};show()}
function cineEnd(){if(cine.hidden)return;clearTimeout(cineT);cine.hidden=true;const f=cineDone;cineDone=null;f&&f()}
function say1(p,ms=3800){ui();toast.textContent=tx(p);toast.hidden=false;toast.style.opacity=1;clearTimeout(tt);tt=setTimeout(()=>{toast.style.opacity=0;tt=setTimeout(()=>toast.hidden=true,500)},ms)}
function hide(){if(!root)return;dlg.hidden=true;cineEnd();toast.hidden=true;Q=[];if(typing)clearInterval(typing);typing=null}
return{init:e=>env=e,get gender(){return gender},set gender(v){gender=v==='f'?'f':'m'},g,tx,el,load,save,wipe,talk,busy,cineRun,cineEnd,get cine(){return cine&&!cine.hidden},say1,hide,ui}})();
