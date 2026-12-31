const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const closeNav=x=>$$('.nav .open').forEach(l=>{if(l!==x){l.classList.remove('open');$('button',l).setAttribute('aria-expanded',false)}});
const menu=o=>{document.body.classList.toggle('menu',o);$('.mb').setAttribute('aria-expanded',o)};
document.addEventListener('click',e=>{
  const t=e.target,nb=t.closest('.nav button'),mb=t.closest('.mb'),tab=t.closest('[role=tab]'),sg=t.closest('.sg button'),rw=t.closest('[data-rw]'),cp=t.closest('[data-copy]');
  if(nb){const l=nb.parentNode,o=l.classList.toggle('open');nb.setAttribute('aria-expanded',o);closeNav(l)}else if(!t.closest('.dd'))closeNav();
  if(mb)menu(!document.body.classList.contains('menu'));
  if(tab)pick(tab);
  if(sg){$$('button',sg.parentNode).forEach(b=>b.setAttribute('aria-pressed',b===sg));const g=sg.parentNode.dataset.g,v=sg.dataset.v;
    if(g==='bill')$$('[data-y]').forEach(x=>x.textContent=x.dataset[v]);
    if(g==='lang')$$('[data-l]').forEach(x=>x.hidden=x.dataset.l!==v);
    if(g==='track')$$('[data-t]').forEach(x=>x.hidden=v!=='all'&&x.dataset.t!==v)}
  if(rw){const m=rw.closest('.mk'),p=$$('[data-v]',$('[data-l]:not([hidden])',m)||m),i=p.findIndex(x=>!x.hidden);p.forEach((x,j)=>x.hidden=j!==(i+1)%p.length)}
  if(cp)navigator.clipboard.writeText($('pre',cp.closest('.out')).textContent).then(()=>cp.textContent=cp.dataset.copy);
});
const pick=t=>{$$('[role=tab]',t.parentNode).forEach(b=>{const on=b===t;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;$('#'+b.getAttribute('aria-controls')).hidden=!on})};
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){closeNav();menu(false)}
  const t=e.target.closest&&e.target.closest('[role=tab]');if(!t)return;
  const a=$$('[role=tab]',t.parentNode),d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];
  if(d){e.preventDefault();const n=a[(a.indexOf(t)+d+a.length)%a.length];pick(n);n.focus()}
});
const cf=$('#calc');
if(cf){const run=()=>{const v=n=>Math.max(0,+cf.elements[n].value||0),u=n=>Math.ceil(n-1e-9),f=n=>n.toLocaleString('en');
  const deals=u(v('target')/(v('deal')||1)),prop=u(deals/((v('win')||1)/100)),meet=u(prop/((v('prop')||1)/100)),rep=u(meet/((v('meet')||1)/100)),ppl=u(rep/((v('reply')||1)/100));
  Object.entries({deals,prop,meet,rep,ppl}).forEach(([k,n])=>$('#r-'+k).textContent=f(n))};cf.addEventListener('input',run);cf.addEventListener('submit',e=>e.preventDefault());run()}
$$('form.fm').forEach(f=>{const w=new URLSearchParams(location.search).get('who');if(w&&f.elements.message&&f.closest('#trial')){f.elements.message.value=w.slice(0,200);f.elements.name.focus({preventScroll:true})}const q=new URLSearchParams(location.search).get('topic');if(q&&f.elements.topic)[...f.elements.topic.options].forEach(o=>{if(o.value===q)f.elements.topic.value=q});
  f.addEventListener('submit',async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f)),o=$('.out',f.parentNode),b=$('[type=submit]',f);b.disabled=true;let ok=false;
    try{ok=(await fetch('/api/enquiry',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(d)})).ok}catch{}
    b.disabled=false;$('.yes',o).hidden=!ok;$('.no',o).hidden=ok;
    $('pre',o).textContent=$$('label[data-k]',f).map(l=>l.dataset.k+': '+(d[$('input,select,textarea',l).name]||'')).join('\n');
    o.hidden=false;o.focus();o.scrollIntoView({block:'center'});if(ok)f.hidden=true})});

$$('.mp').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-pressed',b.closest('.lgs').classList.toggle('off'))));
$$('.rl').forEach(l=>{const n=$('.rn',l.parentNode),b=$$('button',n),s=()=>{const m=l.scrollWidth-l.clientWidth,x=Math.abs(l.scrollLeft);n.classList.toggle('one',m<8);b[0].disabled=x<8;b[1].disabled=x>m-8};
  b.forEach(k=>k.addEventListener('click',()=>l.scrollBy({left:k.dataset.rv*l.firstElementChild.offsetWidth*(document.dir==='rtl'?-1:1),behavior:'smooth'})));l.addEventListener('scroll',s,{passive:true});addEventListener('resize',s);s()});
const vplay=(b,at=0)=>{const s=$('.vs',b),c=$('.vc',s);$$('video').forEach(v=>v.pause());let v=$('video',s);
  if(c){const u=c.dataset.play;if(u.startsWith('yt:')){s.dataset.yt=u.slice(3)}else{v=document.createElement('video');v.controls=true;v.playsInline=true;v.preload='metadata';v.src=u;s.replaceChildren(v);v.focus()}}
  if(s.dataset.yt)s.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${s.dataset.yt}?autoplay=1&rel=0&start=${at}" allow="autoplay;encrypted-media;picture-in-picture;fullscreen" allowfullscreen title="${$('h3',b).textContent}"></iframe>`;
  else{const go=()=>{v.currentTime=at};v.readyState?go():v.addEventListener('loadedmetadata',go,{once:true});v.play().catch(()=>{})}};
document.addEventListener('click',e=>{const t=e.target.closest('[data-vid],[data-play],[data-seek]');if(!t)return;
  if(t.dataset.vid){const p=t.closest('.vp');$$('video',p).forEach(v=>v.pause());$$('iframe',p).forEach(f=>f.src=f.src.replace('autoplay=1','autoplay=0'));$$('[data-vid]',p).forEach(b=>b.setAttribute('aria-pressed',b===t));$$('.vb',p).forEach(b=>b.hidden=b.dataset.vb!==t.dataset.vid)}
  else vplay(t.closest('.vb'),+t.dataset.seek||0)});
// ROI calculator on the market pages
document.querySelectorAll('.roix').forEach(r=>{const f=r.querySelector('form'),plan=+r.dataset.plan,o=k=>r.querySelector(`[data-o="${k}"]`),fm=v=>Math.round(v).toLocaleString('en-US'),run=()=>{const v=k=>Math.max(0,+f.elements[k].value||0),n=v('n'),rp=n*v('r')/100,mt=rp*v('m')/100,dl=mt*v('w')/100,rev=dl*v('d');o('n').textContent=fm(n);o('rp').textContent=fm(rp);o('mt').textContent=fm(mt);o('dl').textContent=dl<10?dl.toFixed(1):fm(dl);o('rev').textContent=fm(rev);o('x').textContent=plan?(rev/plan).toFixed(rev/plan<10?1:0):'0';o('cpm').textContent=mt?fm(plan/mt):'–';const W={n,rp,mt,dl};for(const k in W){const u=r.querySelector(`[data-w="${k}"]`);u.style.width=(n?Math.max(2,Math.sqrt(W[k]/n)*100):0)+'%'}};f.addEventListener('input',run);run()});
// cookie choice: shown until the visitor chooses; [data-cookies] opens it again
(()=>{const b=document.querySelector('.ckb');if(!b)return;let c=null;try{c=localStorage.getItem('rg-ck')}catch(e){}if(!c)b.hidden=false;b.addEventListener('click',e=>{const k=e.target.closest('[data-ck]');if(!k)return;try{localStorage.setItem('rg-ck',k.dataset.ck)}catch(e){}b.hidden=true});document.querySelectorAll('[data-cookies]').forEach(x=>x.addEventListener('click',()=>{b.hidden=false}))})();
document.querySelectorAll('.soc [data-soon]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
// booking calendar: month view, Sunday to Thursday, Riyadh time, like Calendly
document.querySelectorAll('[data-slots]').forEach(w=>{const ar=document.documentElement.lang==='ar',L=ar?'ar-SA-u-nu-latn-ca-gregory':'en-GB',dur=+w.dataset.dur||30,inp=w.parentElement.querySelector('input[name="slot"]'),cal=w.querySelector('.slc'),tt=w.querySelector('.slt'),sum=w.querySelector('.sls');
 const t0=new Date();t0.setHours(0,0,0,0);const min=new Date(t0);min.setDate(min.getDate()+1);const max=new Date(t0);max.setDate(max.getDate()+45);
 const ok=d=>d>=min&&d<=max&&d.getDay()!==5&&d.getDay()!==6;let first=new Date(min);while(!ok(first))first.setDate(first.getDate()+1);
 let view=new Date(first.getFullYear(),first.getMonth(),1),sel=new Date(first),time='';
 const T=[];for(let m=600;m+dur<=1020;m+=30)T.push(m);const hm=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
 const mF=new Intl.DateTimeFormat(L,{month:'long',year:'numeric'}),dF=new Intl.DateTimeFormat(L,{weekday:'long',day:'numeric',month:'long'}),wd=[...Array(7)].map((_,k)=>new Intl.DateTimeFormat(L,{weekday:'short'}).format(new Date(2026,1,1+k)));
 const draw=()=>{const y=view.getFullYear(),mo=view.getMonth(),n=new Date(y,mo+1,0).getDate(),pad=new Date(y,mo,1).getDay(),prev=new Date(y,mo,0)>=min,next=new Date(y,mo+1,1)<=max;
  let g='';for(let k=0;k<pad;k++)g+='<span></span>';for(let k=1;k<=n;k++){const d=new Date(y,mo,k),on=d.toDateString()===sel.toDateString();g+=`<button type="button" data-day="${k}" ${ok(d)?'':'disabled'} class="${on?'on':''}${d.getTime()===t0.getTime()?' td':''}" aria-pressed="${on}">${k}</button>`}
  cal.innerHTML=`<div class="slh"><button type="button" data-m="-1" ${prev?'':'disabled'} aria-label="${ar?'الشهر السابق':'Previous month'}">‹</button><b>${mF.format(view)}</b><button type="button" data-m="1" ${next?'':'disabled'} aria-label="${ar?'الشهر التالي':'Next month'}">›</button></div><div class="slw">${wd.map(x=>`<span>${x}</span>`).join('')}</div><div class="slg">${g}</div>`;
  tt.innerHTML=`<p class="sltd">${dF.format(sel)}</p><div class="sltl">${T.map(m=>`<button type="button" data-t="${m}" class="${time==m?'on':''}">${hm(m)}</button>`).join('')}</div>`;
  if(time!==''){const v=`${dF.format(sel)}, ${hm(+time)}–${hm(+time+dur)} (${ar?'بتوقيت الرياض':'Riyadh time'})`;sum.hidden=false;sum.textContent=(ar?'موعدك: ':'Your time: ')+v;inp.value=sel.toDateString()+' '+hm(+time)+'-'+hm(+time+dur)+' (Riyadh)'}else{sum.hidden=true;inp.value=''}};
 w.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.m){view=new Date(view.getFullYear(),view.getMonth()+ +b.dataset.m,1)}else if(b.dataset.day){sel=new Date(view.getFullYear(),view.getMonth(),+b.dataset.day);time=''}else if(b.dataset.t){time=b.dataset.t}draw()});draw()});
