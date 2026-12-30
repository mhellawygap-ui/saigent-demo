/* motion: see motion.css. Nothing here changes the content; it only decides when things move. */
(()=>{const R=document.documentElement;window.__mo=1;if(!R.classList.contains('motion'))return;const ar=R.lang==='ar',wait=ms=>new Promise(r=>setTimeout(r,ms));
// what arrives on scroll; pictures open like a window, the rest rises
const put=(s,c='')=>$$(s).forEach(e=>{if(e.closest('.hero,.su')||e.closest('.rv-'))return;e.classList.add('rv-');if(c)e.classList.add(c);const g=[...e.parentNode.children].filter(x=>x.classList.contains('rv-'));e.style.setProperty('--i',Math.min(g.length-1,6))});
put('main .im:not(.over *,svg)','zoom');put('main .two>div:not(:has(>.zoom:only-child)),main .head,main .tabs,main .pc,main .pn,main .city,main .bdg li,main .ben>*,main .pa>li,main .fb li,main .hrs li,main .fh,main .vp,main .faq details,main .rt,main .rv,main .g2>*,main .strip li,main .sx,main .crs,main .end .in>*');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.classList.add('seen');arrive(e.target)}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});$$('.rv-').forEach(e=>io.observe(e));
// never leave a focused or linked-to part hidden
document.addEventListener('focusin',e=>{const r=e.target.closest&&e.target.closest('.rv-:not(.seen)');if(r)r.classList.add('seen')});
// loops pause when nobody can see them
const lo=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('off',!e.isIntersecting)));$$('.hero,.band,.end,.flw').forEach(e=>lo.observe(e));
// numbers count up, keeping their own format
const count=el=>{const t=el.firstChild;if(!t||t.nodeType!==3||el.dataset.c)return;const m=t.data.match(/^(\D*)(\d[\d,]*(?:\.\d+)?)(.*)$/);if(!m)return;el.dataset.c=1;const n=+m[2].replace(/,/g,''),d=(m[2].split('.')[1]||'').length,c=m[2].includes(','),full=t.data,t0=performance.now();el.style.minWidth=el.offsetWidth+'px';
 const f=now=>{const k=Math.min(1,(now-t0)/1100),v=n*(1-(1-k)**3);t.data=k<1?m[1]+(c?Math.round(v).toLocaleString('en'):v.toFixed(d))+m[3]:full;if(k<1)requestAnimationFrame(f);else{el.style.minWidth='';delete el.dataset.c}};requestAnimationFrame(f)};
const numbers=r=>$$('.kp b,.sc',r).filter(x=>x.offsetParent).forEach(count);
// writing: the words are there for screen readers from the start, the eye sees them typed
async function type(el,ms,ok=()=>1){const T=[],w=document.createTreeWalker(el,4);while(w.nextNode())if(w.currentNode.data.trim())T.push(w.currentNode);if(!T.length)return;const P=T.map(t=>{const h=document.createElement('span');h.className='hid';h.textContent=t.data;t.data='';t.after(h);return[t,h]}),c=document.createElement('i');c.className='crt';c.setAttribute('aria-hidden','true');
 for(const[t,h]of P){t.after(c);const s=h.textContent,step=Math.max(1,Math.round(16/ms));let i=0;while(i<s.length&&ok()){i+=step;t.data=s.slice(0,i);h.textContent=s.slice(i);await wait(ms*step)}t.data=s;h.remove()}
 return c}
const h1=$('.hero:not(.hc) h1 em');if(h1&&$('.ha')){const p=h1.parentNode;p.setAttribute('aria-label',p.textContent);
 const ROT=document.documentElement.lang==='ar'?['غدٌ أكثر إشراقًا.','بالعربية أولًا.','في كل دول الخليج.','ببريد موثّق.','بست لغات.','وردود أكثر كل أسبوع.']:['a brighter tomorrow.','in Arabic first.','across the GCC.','with verified emails.','in 6 languages.','and more replies every week.'];
 const del=async el=>{const t=el.firstChild;if(!t)return;while(t.data.length){t.data=t.data.slice(0,-1);await wait(28)}};
 wait(650).then(()=>{const t=type(h1,55);h1.classList.add('ty');return t}).then(async c=>{let i=0;h1.style.minHeight=h1.offsetHeight+'px';for(;;){await wait(2400);if(document.hidden)continue;c&&c.remove();await del(h1);i=(i+1)%ROT.length;h1.textContent=ROT[i];c=await type(h1,45)}})}
let run=0;async function email(box){const id=++run,e=$('[data-l]:not([hidden])',box);if(!e)return;const v=$('[data-v]:not([hidden])',e)||e;for(const p of $$('p',v).length?$$('p',v):[v]){if(id!==run)return;const c=await type(p,9,()=>id===run);c&&c.remove()}}
const mails=$$('.mk:has(.em)');mails.forEach(m=>{const o=new IntersectionObserver(es=>{if(es[0].isIntersecting){o.disconnect();email(m)}},{threshold:.35});o.observe(m)});
document.addEventListener('click',e=>{if(e.target.closest('[data-g=lang] button,[data-rw]'))mails.filter(m=>{const r=m.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0}).slice(0,1).forEach(m=>setTimeout(()=>email(m)))});
// the product window shows its screens one after another, once; any touch hands control to the visitor
const tl=$('.tabs .tl');let timer;if(tl){const box=tl.closest('.tabs'),bs=$$('[role=tab]',tl),pl=document.createElement('span');pl.className='pill';pl.setAttribute('aria-hidden','true');tl.prepend(pl);
 const place=()=>{const b=$('[aria-selected=true]',tl);for(const[k,v]of[['--px',b.offsetLeft],['--py',b.offsetTop],['--pw',b.offsetWidth],['--ph',b.offsetHeight]])pl.style.setProperty(k,v+'px')};place();addEventListener('resize',place);document.fonts&&document.fonts.ready.then(place);
 let n=0,auto=false,on=false,hold=false,left=4600,at=0;const stop=()=>{auto=false;clearTimeout(timer);tl.classList.remove('auto');n=99};
 const next=()=>{if(++n>bs.length){stop();return}pick(bs[n%bs.length]);place();numbers($('#'+bs[n%bs.length].getAttribute('aria-controls')));tl.classList.remove('auto');void tl.offsetWidth;tl.classList.add('auto');left=4600;go()},go=()=>{clearTimeout(timer);if(auto&&on&&!hold){at=Date.now();timer=setTimeout(n>=bs.length?stop:next,left)}},freeze=h=>{if(!auto)return;if(h&&!hold)left-=Date.now()-at;hold=h;box.classList.toggle('hold',h||!on);go()};
 box.addEventListener('mouseenter',()=>freeze(true));box.addEventListener('mouseleave',()=>freeze(false));box.addEventListener('focusin',()=>freeze(true));box.addEventListener('focusout',()=>freeze(false));
 tl.addEventListener('click',e=>{if(e.isTrusted&&e.target.closest('[role=tab]')){stop();place();numbers(box)}});tl.addEventListener('keydown',()=>setTimeout(()=>{stop();place()}));
 new IntersectionObserver(es=>{const v=es[0].isIntersecting;if(v&&n===0&&!auto){auto=true;on=true;tl.classList.add('auto');go()}else if(auto&&v!==on){if(!v)left-=Date.now()-at;on=v;box.classList.toggle('hold',!v||hold);go()}},{threshold:.5}).observe(box)}
function arrive(e){if(e.matches('.tabs'))numbers(e);else numbers(e)}
// the loop: one more line on the same path, and the order of the stages
$$('.flw').forEach(f=>{const r=$('.lp rect',f);if(r){const c=r.cloneNode();c.setAttribute('class','cm');c.setAttribute('pathLength','100');r.after(c)}$$('.fb li',f).forEach((l,i)=>l.style.setProperty('--n',i))});
$$('.bdg svg :is(path,circle,rect,line,polyline)').forEach(p=>{if(getComputedStyle(p).stroke!=='none'){p.setAttribute('pathLength','1');p.classList.add('dr')}});
// the pointer: light on card edges, depth in the hero picture
if(matchMedia('(hover:hover)').matches){document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.pc,.pn,.hrs li,.pa>li,.fb li');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--gx',e.clientX-r.left+'px');c.style.setProperty('--gy',e.clientY-r.top+'px')}},{passive:true});
 const ha=$('.ha'),he=ha&&ha.closest('.hero');if(he)he.addEventListener('pointermove',e=>{const r=ha.getBoundingClientRect();ha.style.setProperty('--mx',((e.clientX-r.left-r.width/2)/innerWidth).toFixed(3));ha.style.setProperty('--my',((e.clientY-r.top-r.height/2)/innerHeight).toFixed(3))},{passive:true})}
// the question box writes three examples, then waits
const q=$('.akf input');if(q){const hint=q.placeholder,X=ar?['مديرو تقنية المعلومات في مستشفيات الرياض','مؤسسو وكالات التسويق في القاهرة','مديرو المبيعات في شركات البرمجيات بدبي']:['IT managers at hospitals in Riyadh','Founders of marketing agencies in Cairo','Sales leaders at software companies in Dubai'];let busy=false,quit=false;q.addEventListener('focus',()=>{quit=true;q.placeholder=hint});
 new IntersectionObserver(async(es,o)=>{if(!es[0].isIntersecting||busy||quit)return;busy=true;o.disconnect();for(const x of X){for(let i=1;i<=x.length&&!quit;i++){q.placeholder=x.slice(0,i)+'|';await wait(42)}if(quit)break;q.placeholder=x;await wait(1700)}q.placeholder=hint},{threshold:.6}).observe(q)}
})();
