// нічні малюнки, тло бандури й гра вантажаться після того, як сторінку вже видно
(()=>{const D=document,q=s=>D.querySelectorAll(s);
const nc=s=>q(s).forEach(i=>{for(const a of['sizes','srcset','src'])if(i.dataset[a]){i[a]=i.dataset[a];delete i.dataset[a]}}),
ni=()=>nc('.n[data-src],source[data-srcset]'),mal=()=>nc('img[data-src]:not(.big)'),H=D.querySelector('.kv img,.pic .big');
// спершу головна картина, малюнки нижче після неї або щойно людина гортає
if(!H||H.complete)mal();else{for(const e of['load','error'])H.addEventListener(e,mal,{once:true});addEventListener('scroll',mal,{once:true,passive:true});setTimeout(mal,3500)}
D.addEventListener('click',e=>{if(e.target.closest('.sw'))ni()},true);
const bs=q('.bs');if(!('IntersectionObserver'in window))bs.forEach(s=>s.classList.add('vb'));else{const o=new IntersectionObserver(e=>e.forEach(v=>{if(v.isIntersecting){v.target.classList.add('vb');o.unobserve(v.target)}}),{rootMargin:'900px'});bs.forEach(s=>o.observe(s))}
let g=0;const K=q('a.kn'),c=navigator.connection||{};
// гра: сторінка й усе, що вона показує першим, лягає в пам'ять браузера
const gra=async()=>{if(g||!K.length||c.saveData||/2g/.test(c.effectiveType||''))return;g=1;const u=new URL(K[0].href);if(u.origin!=location.origin)return;const f=x=>fetch(new URL(x,u),{priority:'low'});
try{const t=await(await f('')).text(),s=new Set;for(const m of t.matchAll(/<img\b[^>]*>/g))if(/fetchpriority="high"/.test(m[0])){const r=/\ssrc="([^":]+)"/.exec(m[0]);r&&s.add(r[1])}
for(const m of t.matchAll(/<script\b[^>]*\ssrc="([^":]+)"/g))s.add(m[1]);const z=/fetch\('([\w./?-]+)',\{priority:'high'/.exec(t);z&&s.add(z[1]);for(const x of s)await(await f(x)).blob()}catch(e){}};
K.forEach(k=>{const t=k.textContent;k.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;k.classList.add('vd');k.textContent=k.dataset.v;k.setAttribute('aria-busy','true')});
addEventListener('pageshow',()=>{k.classList.remove('vd');k.textContent=t;k.removeAttribute('aria-busy')});for(const n of['pointerenter','touchstart'])k.addEventListener(n,gra,{passive:true,once:true})});
const R=window.requestIdleCallback||(f=>setTimeout(f,300)),go=()=>R(()=>{mal();ni();setTimeout(gra,1200)});D.readyState=='complete'?go():addEventListener('load',go)})();
