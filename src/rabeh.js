(()=>{
const AR=document.documentElement.lang==='ar',PATHS=new Set(__PATHS__),A=location.pathname.replace(/\/$/,'')||'/';
const pic=m=>`/rabeh/${m}.webp?v=__V__`;
const MOODS=['smile','laugh','surprised','thinking','wink','confident','excited','focused','working','idea'];
const L=AR?{name:'رابح',sub:'مرشدك الذكي في ReachGo',open:'اسأل رابح',close:'إغلاق الدردشة',wide:'افتح النافذة الكبيرة',small:'صغّر النافذة',clear:'ابدأ محادثة جديدة',ph:'اسأل رابح أي شيء…',send:'إرسال',stop:'إيقاف',me:'أنت',log:'المحادثة مع رابح',note:'رابح ذكاء اصطناعي وقد يخطئ. لا تشاركه بيانات حساسة.',tip:'محتار؟ اسألني، أنا رابح!',tipx:'إخفاء الرسالة',poke:'المس رابح',
 st:{smile:'جاهز لأسئلتك',laugh:'بيضحك',surprised:'متفاجئ',thinking:'بيفكر',wink:'عنده سر صغير',confident:'واثق من نفسه',excited:'متحمس جدًا',focused:'مركّز معاك',working:'شغّال عليها',idea:'جاتله فكرة'},
 hi:'[mood:smile]أهلًا! أنا **رابح**، مرشدك الذكي في ReachGo. اسمي رابح، فالضغط عليّ من يوم ما اتولدت 😄\n\nاسألني عن المنتج أو الأسعار، أو خليني أمشي معاك خطوة بخطوة.',
 q:['إزاي أبدأ؟','أنهي باقة تناسبني؟','يعني إيه Credits وActions؟','اكتب لي رسالة أولى'],
 pk:['[laugh]هههه، بتزغزغني! اسألني سؤال أحسن.','[surprised]إيه ده؟! كنت واقف في حالي.','[wink]لو كل الناس بترد بالسرعة دي، كنا قفلنا التارجت.'],
 slow:'[mood:surprised]واحدة واحدة عليّ، أنا رابح مش صاروخ! استنى دقيقة وجرّب تاني.',err:'[mood:focused]الرد اتقطع في النص. ابعت سؤالك مرة تانية.',bk:'إجابة جاهزة من دليل ReachGo'}
:{name:'Rabeh',sub:'Your AI guide to ReachGo',open:'Ask Rabeh',close:'Close chat',wide:'Open the wide window',small:'Shrink the window',clear:'Start a new chat',ph:'Ask Rabeh anything…',send:'Send',stop:'Stop',me:'You',log:'Conversation with Rabeh',note:'Rabeh is AI and can be wrong. Don’t share sensitive data.',tip:'Lost? Ask me, I’m Rabeh!',tipx:'Hide message',poke:'Poke Rabeh',
 st:{smile:'Ready when you are',laugh:'Laughing',surprised:'Surprised',thinking:'Thinking',wink:'Knows a trick',confident:'Feeling sure',excited:'Very excited',focused:'All ears',working:'On it',idea:'Has an idea'},
 hi:'[mood:smile]Hi, I’m **Rabeh**, your AI guide to ReachGo. My name means “winner” in Arabic, so no pressure on me at all.\n\nAsk me about the product or prices, or let me walk you through it step by step.',
 q:['How do I start?','Which plan suits me?','What are Credits and Actions?','Write my first email'],
 pk:['[laugh]Ha! That tickles. Ask me something harder.','[surprised]Hey! I was standing here professionally.','[wink]If prospects replied this fast, we’d all be on holiday.'],
 slow:'[mood:surprised]Easy! I’m a winner, not a rocket. Give me a minute and try again.',err:'[mood:focused]My reply got cut off. Please send your question again.',bk:'Ready answer from the ReachGo guide'};
// ready answers for when the live AI is not connected: every entry is scored and the strongest match wins
const BRAIN=__BRAIN__,nz=t=>' '+t.toLowerCase().replace(/[ً-ْـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[’']/g,"'").replace(/[^\p{L}\p{N}'\-]+/gu,' ').trim()+' ';
const TERMS=BRAIN.map(b=>b[0].split('|').map(x=>[nz(x).trim(),/[a-z0-9]/.test(x)&&!/[ء-ي]/.test(x)]));
// short replies such as "yes", "no" or "ok" answer what Rabeh asked last, so they need the conversation, not a keyword
let walk=0;
function small(t){const ar=/[؀-ۿ]/.test(t),q=nz(t).trim(),yes=/^(yes|yeah|yep|sure|ok|okay|go on|next|more|continue|اه|ايوه|ايوا|ايه|نعم|طيب|تمام|ماشي|اوكي|اوك|يلا|كمل|اكيد|حاضر|اللي بعده|التالي|بعدين)( .{0,12})?$/.test(q),no=/^(no|nope|nah|not now|later|لا|لاء|لأ|مش دلوقتي|مش عايز|بعدين شكرا)( .{0,12})?$/.test(q);
 if(no)return ar?'[mood:smile]ولا يهمك. أنا هنا لو احتجت حاجة: سعر، أو رسالة، أو معنى مصطلح.':"[mood:smile]No problem. I'm here if you need a price, an email or a word explained.";
 if(!yes){if(q.length<3&&!/icp|b2b|gtm|crm/i.test(q))return ar?'[mood:thinking]وصلتني ناقصة شوية. اكتبلي محتاج إيه بكلمتين وأنا معاك.':"[mood:thinking]That one came through a bit short. Tell me in a few words what you need.";return}
 const W=ar?[["[mood:working]يلا بينا، **الخطوة 1: عميلك المثالي.** حدد القطاع والبلد وحجم الشركة ومين صاحب القرار. لما تجهز قول **كمّل**.","/ar/platform/icp-library|مكتبة العملاء المثاليين"],["[mood:idea]**الخطوة 2: ابحث عن الأشخاص.** اكتب اللي بتدور عليه بكلام عادي وشوف العدد مجانًا. نكمّل؟","/ar/platform/prospect-finder|الباحث الذكي"],["[mood:focused]**الخطوة 3: البريد الموثّق ودرجة الملاءمة.** بتدفع بس لو لقينا البريد، والدرجة بتقولك تبدأ بمين. نكمّل؟","/ar/platform/fit-scoring|تقييم الملاءمة"],["[mood:working]**الخطوة 4: اكتب وراجع.** الذكاء الاصطناعي يكتب المسودة بلغة العميل، وإنت تعدّل وتوافق. نكمّل؟","/ar/platform/ai-personalization|الكتابة الشخصية"],["[mood:excited]**الخطوة 5: أطلق وتابع الردود.** ابدأ بقائمة صغيرة واقرا الردود المهتمة الأول. كده خلصنا، تحب تجرّب؟","/ar/start|ابدأ التجربة"]]:[["[mood:working]Let's go. **Step 1: your ideal customer.** Choose the industry, country, company size and who decides. Say **next** when you're ready.","/platform/icp-library|ICP Library"],["[mood:idea]**Step 2: find people.** Type what you want in plain words and see how many match, free. Shall I go on?","/platform/prospect-finder|Prospect Finder"],["[mood:focused]**Step 3: verified emails and fit score.** You pay only when an email is found, and the score tells you who comes first. Next?","/platform/fit-scoring|Fit Scoring"],["[mood:working]**Step 4: write and review.** AI drafts in the buyer's language, you edit and approve. Next?","/platform/ai-personalization|AI writing"],["[mood:excited]**Step 5: launch and follow replies.** Start with a small list and read the interested replies first. That's the whole path. Want to try it?","/start|Start free trial"]];
 const[x,g]=W[walk%W.length];walk++;return x+`\n[go:${g}]`}
function backup(t){const sm=small(t);if(sm)return sm;const ar=/[؀-ۿ]/.test(t),q=nz(t),w=q.trim().split(' ').map(x=>ar?x.replace(/^(وال|بال|لل|ال|و|ب|ل)(?=.{3})/,''):x),q2=' '+w.join(' ')+' ';let best=0,hit;
 TERMS.forEach((T,i)=>{let s=0;for(const[x,en]of T){const n=x.split(' ').length,ok=en?q.includes(' '+x+' '):n>1?q.includes(x)||q2.includes(x):q.includes(' '+x)||q2.includes(' '+x.replace(/^ال(?=.{3})/,''));if(ok)s=Math.max(s,n*10+x.length/4)+(s?1:0)}if(!BRAIN[i][4])s*=.2;if(s>best){best=s;hit=BRAIN[i]}});
 if(!hit)return ar?'[mood:thinking]مش لاقي إجابة جاهزة للسؤال ده، ومش هخمّن. جرّب تسألني عن معنى مصطلح زي ICP، أو الأسعار، أو خطوات البداية، أو كتابة رسالة. ولو سؤالك خاص، الفريق يرد عليك.\n[go:/contact|تواصل معنا]':"[mood:thinking]I don't have a ready answer for that one, and I won't guess. Try me on what a term means, like ICP, or on prices, first steps or writing an email. For anything specific, the team can help.\n[go:/contact|Contact the team]\n[go:/help|Help center]";
 return`[mood:${hit[1]}]${hit[ar?3:2]}`+((hit[ar?5:4])||[]).map(([u,l])=>`\n[go:${u}|${l}]`).join('')}
__LIVE__
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e},ic=__ICONS__;
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const store={get(){try{return JSON.parse(sessionStorage.getItem('rabeh'))||{}}catch{return{}}},set(v){try{sessionStorage.setItem('rabeh',JSON.stringify(v))}catch{}}};
let S=Object.assign({open:false,wide:false,log:[],tip:false},store.get()),ctl=null,mood='',idle,built=false,live=null,mini=null;const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const save=()=>store.set(S);
/* launcher */
const root=el('div','rb');root.innerHTML=`<div class="rb-tip" hidden><button type="button" class="rb-tt">${L.tip}</button><button type="button" class="rb-tx" aria-label="${L.tipx}">${ic.x}</button></div><button type="button" class="rb-go" aria-haspopup="dialog" aria-expanded="false" aria-label="${L.open}"><img src="${pic('face')}" width="64" height="64" alt=""><canvas aria-hidden="true"></canvas><i></i></button>`;
document.body.append(root);
const go=root.querySelector('.rb-go'),tip=root.querySelector('.rb-tip');let P,log,inp,fig,st,quick,snd;
function build(){if(built)return;built=true;
 P=el('section','rb-p');P.setAttribute('role','dialog');P.setAttribute('aria-label',L.open);P.hidden=true;
 P.innerHTML=`<div class="rb-stage"><button type="button" class="rb-fig" aria-label="${L.poke}"><span class="rb-mv"><canvas aria-hidden="true"></canvas><img alt="" width="968" height="2024"><img alt="" width="968" height="2024"><span class="rb-th"><i></i><i></i><i></i></span></span></button><p class="rb-say" hidden></p></div><div class="rb-main"><header><div><b>${L.name}${AR?'':' <span lang="ar">رابح</span>'}</b><span class="rb-st" role="status"></span></div><button type="button" data-a="clear" aria-label="${L.clear}" title="${L.clear}">${ic.clear}</button><button type="button" data-a="wide"></button><button type="button" data-a="close" aria-label="${L.close}" title="${L.close}">${ic.x}</button></header><div class="rb-log" role="log" aria-live="polite" aria-label="${L.log}" tabindex="0"></div><div class="rb-q"></div><form><textarea rows="1" maxlength="1200" aria-label="${L.ph}" placeholder="${L.ph}"></textarea><button type="submit" aria-label="${L.send}">${ic.send}</button></form><p class="rb-n">${L.note}</p></div>`;
 root.append(P);log=P.querySelector('.rb-log');inp=P.querySelector('textarea');fig=P.querySelector('.rb-mv');st=P.querySelector('.rb-st');quick=P.querySelector('.rb-q');snd=P.querySelector('[type=submit]');
 live=still?null:liveRabeh(fig.querySelector('canvas'));
 if(live){fig.classList.add('live');live.blink();fig.querySelector('canvas').addEventListener('webglcontextlost',()=>{live=null;fig.classList.remove('live');const m=mood;mood='';since=0;face(m)});const later=window.requestIdleCallback||(f=>setTimeout(f,900));later(()=>live&&MOODS.forEach(m=>live.load(m).catch(()=>{})))}else MOODS.forEach(m=>{new Image().src=pic(m)});
 P.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;const a=b.dataset.a;
  if(a==='close')show(false);if(a==='wide')size(!S.wide);if(a==='clear'){stop();S.log=[];save();paint();inp.focus()}
  if(b.classList.contains('rb-fig'))poke();if(b.dataset.q)ask(b.dataset.q)});
 P.querySelector('form').addEventListener('submit',e=>{e.preventDefault();if(ctl)return stop();const t=inp.value.trim();if(t){inp.value='';grow();ask(t)}});
 inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&!matchMedia('(pointer:coarse)').matches){e.preventDefault();if(!ctl)P.querySelector('form').requestSubmit()}});
 // he reads along while you type
 inp.addEventListener('input',()=>{grow();const r=inp.getBoundingClientRect();look(r.left+r.width/2,r.top+r.height/2,1400);if(!ctl){const v=inp.value;face(v?'focused':'smile',1)}});
 P.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();S.wide?size(false):show(false)}
  if(e.key==='Tab'&&P.getAttribute('aria-modal')){const f=[...P.querySelectorAll('button,a,textarea,[tabindex="0"]')].filter(x=>x.offsetParent),a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
 paint()}
const grow=()=>{inp.style.height='auto';inp.style.height=Math.min(inp.scrollHeight,120)+'px'};
const full=()=>S.wide||matchMedia('(max-width:560px)').matches;
function modal(){const f=S.open&&full();document.documentElement.classList.toggle('rb-lock',f);f?P.setAttribute('aria-modal','true'):P.removeAttribute('aria-modal')}
function size(w){S.wide=w;save();P.classList.toggle('wide',w);const b=P.querySelector('[data-a=wide]');b.innerHTML=w?ic.small:ic.wide;b.setAttribute('aria-label',w?L.small:L.wide);b.title=w?L.small:L.wide;modal();end()}
function show(o,focus=true){build();S.open=o;S.tip=true;save();tip.hidden=true;P.hidden=!o;go.hidden=o;go.setAttribute('aria-expanded',o);size(S.wide);if(o&&live)live.wake();if(!o&&mini){mini.look();mini.wake()}if(o){if(!mood)face('smile');if(focus)inp.focus()}else if(focus)go.focus()}
/* the character */
// one look at a time: a new one waits until the last has been on screen for a moment, so he never flickers
let since=0,wait,off=0;
function face(m,quiet){if(!MOODS.includes(m))m='smile';clearTimeout(wait);const left=1100-(Date.now()-since);if(m!==mood&&mood&&left>0){wait=setTimeout(()=>face(m,quiet),left);return}
 clearTimeout(idle);if(m!=='smile'&&!ctl)idle=setTimeout(()=>{if(!ctl)face('smile')},quiet?6000:14000);if(m===mood)return;mood=m;since=Date.now();
 const pop=()=>{fig.dataset.m=m;st.textContent=L.st[m];fig.classList.remove('in');void fig.offsetWidth;fig.classList.add('in')};
 if(live){live.load(m).then(()=>{if(mood===m&&live)return live.set(m).then(pop)}).catch(()=>{if(live){live=null;fig.classList.remove('live');mood='';since=0;face(m)}});return}
 const[a,b]=fig.querySelectorAll('img'),on=a.classList.contains('on')?a:b,nx=on===a?b:a;nx.src=pic(m);const sw=()=>{if(mood!==m)return;nx.classList.add('on');on.classList.remove('on');pop()};nx.decode?nx.decode().then(sw,sw):sw()}
let pn=0,sayT;function poke(){if(Date.now()-since<900)return;const[,m,t]=L.pk[pn++%L.pk.length].match(/\[(\w+)\](.*)/);since=0;face(m);const s=P.querySelector('.rb-say');s.textContent=t;s.hidden=false;clearTimeout(sayT);sayT=setTimeout(()=>s.hidden=true,3800)}
// his eyes: they follow the pointer, drop to the box while you type, and come back to you when things are quiet
let calm;const eyes=()=>S.open?live:mini,look=(x,y,ms=2600)=>{const e=eyes();if(!e)return;e.look(x,y);clearTimeout(calm);calm=setTimeout(()=>{const n=eyes();n&&n.look()},ms)};
for(const t of['pointermove','pointerdown'])document.addEventListener(t,e=>look(e.clientX,e.clientY),{passive:true});
document.documentElement.addEventListener('pointerleave',()=>{const e=eyes();e&&e.look()});
/* messages */
function md(t){const out=[];let li=null;const inl=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*\*/g,'');
 t.split('\n').forEach(r=>{const x=r.trim(),n=x.match(/^(\d+|[٠-٩]+)[.)-]\s+(.*)/),b=x.match(/^[-•*]\s+(.*)/);
  if(n||b){const k=n?'ol':'ul';if(!li||li.k!==k){li={k,i:[]};out.push(li)}li.i.push(inl(n?n[2]:b[1]))}else if(x){li=null;out.push(`<p>${inl(x.replace(/^#+\s*/,''))}</p>`)}});
 return out.map(o=>o.k?`<${o.k}>${o.i.map(i=>`<li>${i}</li>`).join('')}</${o.k}>`:o).join('')}
function parse(t){const go=[];let m=null;t=t.replace(/\[mood:\s*(\w+)\]/g,(_,x)=>{m=x;return''}).replace(/\[go:\s*([^|\]\s]+)\s*\|([^\]]+)\]/g,(_,u,l)=>{if(PATHS.has(u.split(/[?#]/)[0].replace(/(.)\/$/,'$1'))&&u[0]==='/'&&go.length<3)go.push([u,l.trim()]);return''}).replace(/\[(m|g)[^\]]*$/,'').replace(/\[$/,'');return{t:t.trim(),m,go}}
function bubble(role,text){const d=el('div','rb-m '+role);d.dir='auto';d.innerHTML=`<span class="rb-sr">${role==='me'?L.me:L.name}: </span><div></div>`;fill(d,text,role);log.append(d);return d}
function fill(d,text,role){const b=d.lastElementChild;if(role==='me'){b.textContent=text;return}const r=parse(text),ar=/[؀-ۿ]/.test(r.t.slice(0,60));d.dir=ar?'rtl':'ltr';d.lang=ar?'ar':'en';b.innerHTML=md(r.t)+(r.go.length?`<div class="rb-b">${r.go.map(([u,l])=>`<a href="${esc(u)}">${esc(l)}${ic.arrow}</a>`).join('')}</div>`:'');return r}
const end=()=>{if(log)log.scrollTop=S.log.length?log.scrollHeight:0};
function chips(){quick.innerHTML='';if(S.log.length)return;L.q.forEach(q=>{const b=el('button','',esc(q));b.type='button';b.dataset.q=q;quick.append(b)})}
function paint(){log.innerHTML='';bubble('him',L.hi);S.log.forEach(m=>{const d=bubble(m.role==='user'?'me':'him',m.content);if(m.bk)note(d)});chips();end()}
const note=d=>d.append(el('small','',L.bk));
const stop=()=>{if(ctl){ctl.abort();ctl=null;busy(false)}};
function busy(o){P.classList.toggle('busy',o);snd.innerHTML=o?ic.stop:ic.send;snd.setAttribute('aria-label',o?L.stop:L.send);log.setAttribute('aria-busy',o)}
async function ask(t){if(ctl)return;S.log.push({role:'user',content:t});save();chips();const mine=bubble('me',t),top=()=>{log.scrollTop=Math.min(mine.getBoundingClientRect().top-log.getBoundingClientRect().top+log.scrollTop-14,log.scrollHeight)};
 const d=el('div','rb-m him wait','<div><i></i><i></i><i></i></div>');log.append(d);end();
 const c=ctl=new AbortController();busy(true);face(/write|email|اكتب|رسال/i.test(t)?'working':'thinking');
 let txt='',bk=false,keep=true;const started=Date.now();
 const draw=()=>{const near=log.scrollHeight-log.scrollTop-log.clientHeight<90;if(d.classList.contains('wait')){if(!parse(txt).t)return;d.className='rb-m him';d.innerHTML=`<span class="rb-sr">${L.name}: </span><div></div>`}const r=fill(d,txt,'him');if(r.m)face(r.m);if(near)top()};
 const tell=async s=>{await new Promise(r=>setTimeout(r,Math.max(0,900-(Date.now()-started))));const w=s.split(/(?<=\s)/);for(let i=0;i<w.length;i+=3){if(c.signal.aborted)return;txt+=w.slice(i,i+3).join('');draw();await new Promise(r=>setTimeout(r,28))}};
 try{if(Date.now()<off)throw 0;const r=await fetch('/api/rabeh',{method:'POST',signal:c.signal,headers:{'content-type':'application/json'},body:JSON.stringify({lang:AR?'ar':'en',page:A,messages:S.log.filter(m=>!m.x).slice(-14).map(({role,content})=>({role,content}))})});
  if(r.status===429){keep=false;await tell(L.slow)}else if(!r.ok||!r.body){off=Date.now()+3e5;bk=true;await tell(backup(t))}
  else{const rd=r.body.getReader(),dc=new TextDecoder();for(;;){const{done,value}=await rd.read();if(done)break;txt+=dc.decode(value,{stream:true});draw()}if(!parse(txt).t){bk=true;txt='';await tell(backup(t))}}
 }catch(e){if(!c.signal.aborted){if(parse(txt).t){txt+='\n\n'+L.err.replace(/\[.*?\]/,'');draw()}else{bk=true;await tell(backup(t))}}}
 if(d.classList.contains('wait'))d.remove();if(bk&&parse(txt).t)note(d);
 if(parse(txt).t&&S.log.length)S.log.push({role:'assistant',content:txt,...(bk?{bk}:{}),...(keep?{}:{x:1})});S.log=S.log.slice(-40);save();
 if(ctl===c){ctl=null;busy(false);clearTimeout(idle);idle=setTimeout(()=>{if(!ctl)face('smile')},14000)}}
go.addEventListener('click',()=>show(true));tip.querySelector('.rb-tt').addEventListener('click',()=>show(true));
tip.querySelector('.rb-tx').addEventListener('click',()=>{tip.hidden=true;S.tip=true;save();go.focus()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-rabeh]');if(b){e.preventDefault();show(true);if(b.dataset.rabeh)ask(b.dataset.rabeh)}});
addEventListener('resize',()=>{if(built)modal();const e=eyes();e&&e.wake()});
// the round button has live eyes too
if(!still)(window.requestIdleCallback||(f=>setTimeout(f,600)))(()=>{const c=go.querySelector('canvas'),m=liveRabeh(c,[256,88,424,424]);if(!m)return;m.set('smile').then(()=>{mini=m;go.classList.add('live');m.wake();m.blink()}).catch(()=>{});c.addEventListener('webglcontextlost',()=>{mini=null;go.classList.remove('live')})});
// the chat follows the visitor from page to page; on phones it steps aside so the page can be read
if(S.open){if(matchMedia('(max-width:560px)').matches||S.wide){S.open=false;S.wide=false;save()}else show(true,false)}
if(!S.tip&&!S.open)setTimeout(()=>{if(!S.open&&!S.tip)tip.hidden=false},4500);
})();
