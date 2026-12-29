// нічні малюнки, тло бандури й гра вантажаться після того, як сторінку вже видно
(()=>{const D=document,q=s=>D.querySelectorAll(s);
const C=D.documentElement.classList,ni=()=>C.remove('zn'),mal=()=>C.remove('zh'),H=D.querySelector('.kv img,.pic .big');
// спершу головна картина, малюнки нижче після неї або щойно людина гортає
if(!H||H.complete)mal();else{for(const e of['load','error'])H.addEventListener(e,mal,{once:true});addEventListener('scroll',mal,{once:true,passive:true});setTimeout(mal,3500)}
D.addEventListener('click',e=>{if(e.target.closest('.sw'))ni()},true);
q('.sw').forEach(b=>{for(const n of['pointerenter','touchstart','focus'])b.addEventListener(n,ni,{passive:true,once:true})});
const bs=q('.bs');if(!('IntersectionObserver'in window))bs.forEach(s=>s.classList.add('vb'));else{const o=new IntersectionObserver(e=>e.forEach(v=>{if(v.isIntersecting){v.target.classList.add('vb');o.unobserve(v.target)}}),{rootMargin:'900px'});bs.forEach(s=>o.observe(s))}
let g=0;const K=q('a.kn'),c=navigator.connection||{};
// гра: сторінка й усе, що вона показує першим, лягає в пам'ять браузера
const gra=async()=>{if(g||!K.length||c.saveData||/2g/.test(c.effectiveType||''))return;g=1;const u=new URL(K[0].href);if(u.origin!=location.origin)return;const f=x=>fetch(new URL(x,u),{priority:'low'});
try{const t=await(await f('')).text(),s=new Set;for(const m of t.matchAll(/<img\b[^>]*>/g))if(/fetchpriority="high"/.test(m[0])){const r=/\ssrc="([^":]+)"/.exec(m[0]);r&&s.add(r[1])}
for(const m of t.matchAll(/<script\b[^>]*\ssrc="([^":]+)"/g))s.add(m[1]);const z=/fetch\('([\w./?-]+)',\{priority:'high'/.exec(t);z&&s.add(z[1]);for(const x of s)await(await f(x)).blob()}catch(e){}};
K.forEach(k=>{const t=k.textContent;k.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;k.classList.add('vd');k.textContent=k.dataset.v;k.setAttribute('aria-busy','true')});
addEventListener('pageshow',()=>{k.classList.remove('vd');k.textContent=t;k.removeAttribute('aria-busy')});for(const n of['pointerenter','touchstart'])k.addEventListener(n,gra,{passive:true,once:true})});
// сусідні сторінки: текст і головна картина готуються наперед, тож перехід не чекає мережі
const Z={},T=[],ok=!(c.saveData||/2g/.test(c.effectiveType||'')),st=a=>{const u=new URL(a.href);u.hash='';return u.origin==location.origin&&u.pathname!=location.pathname&&!/\/hra\//.test(u.pathname)&&!/\.\w+$/.test(u.pathname)?u.href:''},
sus=(u,p)=>Z[u]||(Z[u]=(async()=>{try{const t=await(await fetch(u,{priority:p})).text(),d=new DOMParser().parseFromString(t,'text/html'),i=d.querySelector('.kv img,.pic .big'),o=i&&i.closest('picture');if(!o)return;
o.querySelectorAll('source,img').forEach(e=>{const s=e.getAttribute('srcset');s&&e.setAttribute('srcset',s.split(', ').map(x=>{const[y,w]=x.split(' ');return new URL(y,u).href+(w?' '+w:'')}).join(', '));e.src&&e.localName=='img'&&e.setAttribute('src',new URL(e.getAttribute('src'),u).href)});
const m=o.querySelector('img');m.fetchPriority=p;const n=D.importNode(o,true),k=n.querySelector('img');T.push(n);await new Promise(r=>{if(k.complete&&k.naturalWidth)return r();k.onload=k.onerror=r;setTimeout(r,15000)})}catch(e){delete Z[u]}})());
q('a[href]').forEach(a=>{const u=st(a);if(u)for(const n of['pointerenter','touchstart','focus'])a.addEventListener(n,()=>{if(ok)sus(u,'high')},{passive:true,once:true})});
const sm=async()=>{if(ok)for(const a of q('nav a[href],a.lgo[href],a.en[href]')){const u=st(a);if(u)await sus(u,'low')}};
const R=window.requestIdleCallback||(f=>setTimeout(f,300)),go=()=>R(()=>{mal();setTimeout(async()=>{if(q('.kv').length)gra();await sm();ni();gra()},200)});D.readyState=='complete'?go():addEventListener('load',go)})();
