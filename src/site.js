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
$$('form.fm').forEach(f=>{const q=new URLSearchParams(location.search).get('topic');if(q&&f.elements.topic)[...f.elements.topic.options].forEach(o=>{if(o.value===q)f.elements.topic.value=q});
  f.addEventListener('submit',async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f)),o=$('.out',f.parentNode),b=$('[type=submit]',f);b.disabled=true;let ok=false;
    try{ok=(await fetch('/api/enquiry',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(d)})).ok}catch{}
    b.disabled=false;$('.yes',o).hidden=!ok;$('.no',o).hidden=ok;
    $('pre',o).textContent=$$('label[data-k]',f).map(l=>l.dataset.k+': '+(d[$('input,select,textarea',l).name]||'')).join('\n');
    o.hidden=false;o.focus();o.scrollIntoView({block:'center'});if(ok)f.hidden=true})});
