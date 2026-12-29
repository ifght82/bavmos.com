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
const tel=matchMedia('(max-width:1000px)').matches,shv=()=>{const e=H&&performance.getEntriesByName(H.currentSrc)[0];let v=e&&e.transferSize>5e4?e.transferSize*8/Math.max(1,e.responseEnd-e.responseStart):0;return v};
let zv,zh=0;const zvk=()=>{if(zv&&!zh){zh=1;fetch(new URL(zv,K[0].href)).then(r=>r.blob()).catch(()=>{})}};
const gra=async z1=>{if(z1)zvk();if(g||!K.length||c.saveData||/2g/.test(c.effectiveType||''))return;g=1;const u=new URL(K[0].href);if(u.origin!=location.origin)return;const f=x=>fetch(new URL(x,u),{priority:'low'});
try{const t=await(await f('')).text(),s=new Set;for(const m of t.matchAll(/<img\b[^>]*>/g))if(/fetchpriority="high"/.test(m[0])){const r=/\ssrc="([^":]+)"/.exec(m[0]);r&&s.add(r[1])}
for(const m of t.matchAll(/<script\b[^>]*\ssrc="([^":]+)"/g))s.add(m[1]);const z=/fetch\('([\w./?-]+)',\{priority:'high'/.exec(t);zv=z&&z[1];if(z1)zvk();for(const x of s)await(await f(x)).blob()}catch(e){}};
K.forEach(k=>{const t=k.textContent;k.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;k.classList.add('vd');k.textContent=k.dataset.v;k.setAttribute('aria-busy','true')});
addEventListener('pageshow',()=>{k.classList.remove('vd');k.textContent=t;k.removeAttribute('aria-busy')});for(const n of['pointerenter','touchstart'])k.addEventListener(n,()=>gra(1),{passive:true,once:true})});
// сусідні сторінки: текст і головна картина готуються наперед, тож перехід не чекає мережі
const Z={},T=[],ok=!(c.saveData||/2g/.test(c.effectiveType||'')),st=a=>{const u=new URL(a.href);u.hash='';return u.origin==location.origin&&u.pathname!=location.pathname&&!/\/hra\//.test(u.pathname)&&!/\.\w+$/.test(u.pathname)?u.href:''},
sus=(u,p)=>Z[u]||(Z[u]=(async()=>{try{const t=await(await fetch(u,{priority:p})).text(),d=new DOMParser().parseFromString(t,'text/html'),i=d.querySelector('.kv img,.pic .big'),o=i&&i.closest('picture');if(!o)return;
o.querySelectorAll('source,img').forEach(e=>{const s=e.getAttribute('srcset');s&&e.setAttribute('srcset',s.split(', ').map(x=>{const[y,w]=x.split(' ');return new URL(y,u).href+(w?' '+w:'')}).join(', '));e.src&&e.localName=='img'&&e.setAttribute('src',new URL(e.getAttribute('src'),u).href)});
const m=o.querySelector('img');m.fetchPriority=p;const n=D.importNode(o,true),k=n.querySelector('img');T.push(n);await new Promise(r=>{if(k.complete&&k.naturalWidth)return r();k.onload=k.onerror=r;setTimeout(r,15000)})}catch(e){delete Z[u]}})());
q('a[href]').forEach(a=>{const u=st(a);if(u)for(const n of['pointerenter','touchstart','focus'])a.addEventListener(n,()=>{if(ok)sus(u,'high')},{passive:true,once:true})});
const sm=async()=>{if(!ok)return;const b0=new URL('./i/',(D.querySelector('script[src*=hid]')||location).src||location.href);for(const n of['l_b','l_av','l_mos'])T.push(Object.assign(new Image(),{src:new URL(n+'.webp',b0).href}));const v=shv(),L=[...new Set([...q('header a[href]')].map(st).filter(Boolean))],n=v&&v<1500?0:tel?2:9;const e=[...q('header nav a')].findIndex(a=>new URL(a.href).pathname==location.pathname)+1;const M=L.filter(u=>[...q('header nav a')].findIndex(a=>a.href==u)>=e),O=[...M,...L.filter(u=>!M.includes(u))];for(let i=0;i<O.length;i++)if(i<n)await sus(O[i],'low');else await(await fetch(O[i],{priority:'low'})).text()};
const R=window.requestIdleCallback||(f=>setTimeout(f,300)),go=()=>R(()=>{mal();setTimeout(async()=>{try{await sm()}catch(e){}if(!tel){ni();const v=shv();if(q('.kv').length&&!(v&&v<1500))gra()}else setTimeout(ni,1500)},200)});D.readyState=='complete'?go():addEventListener('load',go)})();
