// книжка, яку можна погортати. Нічого не зберігає й нікуди не надсилає
{
const U=new URL('i/',document.currentScript.src).href,EN=document.documentElement.lang==='en',tel=innerWidth*devicePixelRatio<1500;let near=false;
const Z=document.getElementById('knyzhka'),W=Z.querySelector('.zkw'),S=[...W.children],$=q=>Z.querySelector(q),$$=q=>[...Z.querySelectorAll(q)];
const H=EN?[
 {n:'Daughter',i:'k_a_d',s:'drawn from a description',l:['fair hair','long and wavy','freckles','loves her skateboard']},
 {n:'Mum',i:'k_a_m',s:'drawn from a photo or a description',l:['chestnut hair','a bob','freckles','no glasses']},
 {n:'Son',i:'k_a_s',s:'drawn from a description',l:['blond hair','short and straight','loves his scooter']},
 {n:'Cat',i:'k_a_c',s:'drawn from a description',l:['grey','white paws','yellow eyes']}]:[
 {n:'Донька',i:'k_a_d',s:'малюємо за описом',l:['волосся русяве','довге й хвилясте','веснянки','любить скейт']},
 {n:'Мама',i:'k_a_m',s:'малюємо за фото або за описом',l:['волосся каштанове','каре','веснянки','без окулярів']},
 {n:'Син',i:'k_a_s',s:'малюємо за описом',l:['волосся біляве','коротке й пряме','любить самокат']},
 {n:'Котик',i:'k_a_c',s:'малюємо за описом',l:['сірий','білі лапки','жовті очі']}];
const quiet=matchMedia('(prefers-reduced-motion:reduce)'),narrow=matchMedia('(max-width:800px)');
let cur=0,busy=false,queued=null;
const dots=$('.zkb i');
S.forEach((_,k)=>{const b=document.createElement('button');b.className='do';b.dataset.go=k;b.setAttribute('aria-label',(EN?'Page ':'Сторінка ')+(k+1));dots.append(b)});
const mark=()=>{[...dots.children].forEach((b,k)=>k===cur?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));$('.pr').disabled=cur===0;$('.nx').disabled=cur===S.length-1};
const copy=el=>{const c=el.cloneNode(true);c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));const a=el.querySelector('input'),b=c.querySelector('input');if(a)b.value=a.value;c.style.setProperty('--c',getComputedStyle(el).getPropertyValue('--c'));if(el.parentNode.matches('.wide'))c.classList.add('wd',el.parentNode.matches('.zkni')?'nl':'wl');for(const v of['--d','--e','--i'])c.style.setProperty(v,getComputedStyle(el).getPropertyValue(v)||'initial');c.inert=true;return c};
function go(n){
 if(n<0||n>=S.length||n===cur)return;
 if(busy){queued=n;return}
 const A=S[cur],B=S[n],fwd=n>cur;cur=n;mark();
 if(narrow.matches||quiet.matches){A.classList.remove('on');B.style.setProperty('--from',fwd?'40px':'-40px');B.classList.add('on','in');setTimeout(()=>{B.classList.remove('in')},narrow.matches?250:0);return}
 busy=true;
 const [al,ar]=A.children,[bl,br]=B.children,N=9,w=al.offsetWidth,h=W.clientHeight,s=w/N,front=fwd?ar:al,back=fwd?bl:br;
 const leaf=document.createElement('div');leaf.className='zkx';leaf.setAttribute('aria-hidden','true');leaf.style.cssText=`left:${w}px;height:${h}px`;
 const side=(el,off,bk)=>{const f=document.createElement('div'),c=copy(el);f.className='sd'+(bk?' bk':'');c.style.cssText+=`;position:absolute;top:0;left:${-off}px;width:${w}px;height:${h}px`;f.append(c,document.createElement('u'));return f};
 let host=leaf;const seg=[];
 for(let i=0;i<N;i++){const g=document.createElement('div'),near=i*s,far=w-(i+1)*s;g.className='sg';
  g.style.cssText=`width:${s+1.2}px;height:${h}px;transform-origin:${fwd?'0':'100%'} 50%;left:${i?(fwd?s:-s):(fwd?0:-s)}px`;
  g.append(side(front,fwd?near:far),side(back,fwd?far:near,1));host.append(g);seg.push(g);host=g}
 B.classList.add('on');B.style.zIndex=1;A.style.zIndex=2;A.style.clipPath=fwd?'inset(0 50% 0 0)':'inset(0 0 0 50%)';W.append(leaf);
 const shade=[...leaf.querySelectorAll('u')],T=1050,t0=performance.now(),D=fwd?-1:1;
 const step=now=>{const q=Math.min(1,(now-t0)/T),e=q<.5?4*q*q*q:1-(-2*q+2)**3/2,bend=Math.sin(Math.PI*e)*7.5*(1-e*.3);
  seg.forEach((g,i)=>g.style.transform=`rotateY(${D*(i?-bend:180*e+bend*(N-1)/2)}deg)`);
  const sh=Math.sin(Math.PI*e)*.38;shade.forEach(u=>u.style.opacity=sh);
  if(q<1)return requestAnimationFrame(step);
  leaf.remove();A.classList.remove('on');A.style.clipPath=A.style.zIndex=B.style.zIndex='';busy=false;if(queued!==null){const n=queued;queued=null;go(n)}};
 step(t0);
}
function hero(k){
 const h=H[k];
 $$('.zkc button').forEach((b,j)=>b.setAttribute('aria-pressed',j===k));
 $('.zkq').innerHTML=`<div class="ph"><img src="${U}${h.i}.webp" alt=""><div><b>${h.n}</b><span>${h.s}</span></div></div><ul>${h.l.map(t=>`<li>${t}</li>`).join('')}</ul><button class="zkt" data-go="2">${EN?'On to the story':'До історії'}</button>`;
}
$('.zkc').innerHTML=H.map((h,k)=>`<button data-h="${k}">${h.n}</button>`).join('');mark();
const load=()=>{hero(0);S.forEach((s,k)=>{const f=s.dataset.i;if(f)setTimeout(()=>s.style.setProperty('--i',`url("${U}${f}${tel?'_t':''}.webp")`),k?900:0)})};
if('IntersectionObserver'in window){const o=new IntersectionObserver(e=>{if(e.some(v=>v.isIntersecting)){o.disconnect();load()}},{rootMargin:'1200px'});o.observe(Z);new IntersectionObserver(e=>{near=e[e.length-1].isIntersecting},{rootMargin:'-35% 0px'}).observe(W)}else{near=true;load()}
Z.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.go)go(+b.dataset.go);else if(b.dataset.h)hero(+b.dataset.h);
 else if(b.matches('.pr'))go(cur-1);else if(b.matches('.nx'))go(cur+1);});
document.getElementById('zkname').addEventListener('input',e=>{const t=e.target.value.trim()||(EN?'Marta':'Марта');$$('.nm').forEach(n=>n.textContent=t);Z.style.setProperty('--z',Math.min(15,112/Math.max(t.length,1))+'cqw')});
addEventListener('keydown',e=>{if(!near||e.target.matches('input,textarea')||e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==='ArrowRight')go(cur+1);if(e.key==='ArrowLeft')go(cur-1)});
let sx=null,sy;W.addEventListener('touchstart',e=>{sx=e.target.closest('input')?null:e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
W.addEventListener('touchend',e=>{if(sx===null)return;const d=e.changedTouches[0].clientX-sx,v=e.changedTouches[0].clientY-sy;if(Math.abs(d)>50&&Math.abs(d)>1.5*Math.abs(v))go(cur+(d<0?1:-1))});
}