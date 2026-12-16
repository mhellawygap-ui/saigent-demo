(()=>{
const AR=document.documentElement.lang==='ar',PATHS=new Set(__PATHS__),A=location.pathname.replace(/\/$/,'')||'/';
const MOODS=['smile','laugh','surprised','thinking','wink','confident','excited','focused','working','idea'];
const L=AR?{name:'رابح',sub:'مرشدك الذكي في ReachGo',open:'اسأل رابح',close:'إغلاق الدردشة',wide:'افتح النافذة الكبيرة',small:'صغّر النافذة',clear:'ابدأ محادثة جديدة',ph:'اسأل رابح أي شيء…',send:'إرسال',stop:'إيقاف',me:'أنت',log:'المحادثة مع رابح',note:'رابح ذكاء اصطناعي وقد يخطئ. لا تشاركه بيانات حساسة.',tip:'محتار؟ اسألني، أنا رابح!',tipx:'إخفاء الرسالة',poke:'المس رابح',
 st:{smile:'جاهز لأسئلتك',laugh:'بيضحك',surprised:'متفاجئ',thinking:'بيفكر',wink:'عنده سر صغير',confident:'واثق من نفسه',excited:'متحمس جدًا',focused:'مركّز معاك',working:'شغّال عليها',idea:'جاتله فكرة'},
 hi:'[mood:smile]أهلًا! أنا **رابح**، مرشدك الذكي في ReachGo. اسمي رابح، فالضغط عليّ من يوم ما اتولدت 😄\n\nاسألني عن المنتج أو الأسعار، أو خليني أمشي معاك خطوة بخطوة.',
 q:['إزاي أبدأ؟','أنهي باقة تناسبني؟','يعني إيه Credits وActions؟','اكتب لي رسالة أولى'],
 pk:['[laugh]هههه، بتزغزغني! اسألني سؤال أحسن.','[surprised]إيه ده؟! كنت واقف في حالي.','[wink]لو كل الناس بترد بالسرعة دي، كنا قفلنا التارجت.'],
 slow:'[mood:surprised]واحدة واحدة عليّ، أنا رابح مش صاروخ! استنى دقيقة وجرّب تاني.',err:'[mood:focused]الرد اتقطع في النص. ابعت سؤالك مرة تانية.',bk:'رد جاهز: الذكاء الاصطناعي غير متصل الآن.'}
:{name:'Rabeh',sub:'Your AI guide to ReachGo',open:'Ask Rabeh',close:'Close chat',wide:'Open the wide window',small:'Shrink the window',clear:'Start a new chat',ph:'Ask Rabeh anything…',send:'Send',stop:'Stop',me:'You',log:'Conversation with Rabeh',note:'Rabeh is AI and can be wrong. Don’t share sensitive data.',tip:'Lost? Ask me, I’m Rabeh!',tipx:'Hide message',poke:'Poke Rabeh',
 st:{smile:'Ready when you are',laugh:'Laughing',surprised:'Surprised',thinking:'Thinking',wink:'Knows a trick',confident:'Feeling sure',excited:'Very excited',focused:'All ears',working:'On it',idea:'Has an idea'},
 hi:'[mood:smile]Hi, I’m **Rabeh**, your AI guide to ReachGo. My name means “winner” in Arabic, so no pressure on me at all.\n\nAsk me about the product or prices, or let me walk you through it step by step.',
 q:['How do I start?','Which plan suits me?','What are Credits and Actions?','Write my first email'],
 pk:['[laugh]Ha! That tickles. Ask me something harder.','[surprised]Hey! I was standing here professionally.','[wink]If prospects replied this fast, we’d all be on holiday.'],
 slow:'[mood:surprised]Easy! I’m a winner, not a rocket. Give me a minute and try again.',err:'[mood:focused]My reply got cut off. Please send your question again.',bk:'Ready-made answer: the AI is offline right now.'};
// backup answers, used only when the AI cannot be reached
const p=AR?'/ar':'',B=[
 [/trial|free|تجرب|مجان/i,'[mood:excited]The proposed trial is **14 days, 100 Credits and one mailbox**. Enough to find out if I’m as good as I say.\n[go:/start|Start free trial]','[mood:excited]التجربة المقترحة **14 يوم و100 Credit وصندوق بريد واحد**. كفاية تعرف إذا كنت شاطر فعلًا ولا بتكلم بس.\n[go:/ar/start|ابدأ التجربة]'],
 [/plan|price|pricing|cost|\bsar\b|باق|سعر|أسعار|اسعار|تكلف|بكام|كم /i,'[mood:confident]Proposed monthly prices, billed yearly:\n1. **Starter $19**: founders, 1 user, 250 Credits\n2. **Growth $129**: sales teams, 5 users, 2,000 Credits\n3. **Scale $349**: 15 users, 6,000 Credits\n4. **Enterprise**: from $1,500\n\nOn your own? Starter. Got a team? Growth. Got a boss with a dashboard addiction? Scale.\n[go:/pricing|Compare plans]','[mood:confident]الأسعار المقترحة شهريًا بدفع سنوي:\n1. **Starter بـ 19$**: مستخدم واحد و250 Credit\n2. **Growth بـ 129$**: 5 مستخدمين و2,000 Credit\n3. **Scale بـ 349$**: 15 مستخدم و6,000 Credit\n4. **Enterprise**: من 1,500$\n\nلوحدك؟ Starter. عندك فريق مبيعات؟ Growth.\n[go:/ar/pricing|قارن الباقات]'],
 [/credit|action|رصيد|كريدت/i,'[mood:idea]Two wallets, one job each:\n- **Credits** pay for verified contacts\n- **Actions** pay for AI work\n\nSearch is free, and if no email is found you don’t pay. I wish restaurants worked that way.\n[go:/pricing/credits-actions|See how it works]','[mood:idea]محفظتين، وكل واحدة ليها شغلانة:\n- **Credits** لجهات التواصل الموثّقة\n- **Actions** لشغل الذكاء الاصطناعي\n\nالبحث مجاني، ولو البريد مش موجود مش هتدفع. يا ريت المطاعم كده!\n[go:/ar/pricing|شوف التفاصيل]'],
 [/write|email|subject|message|اكتب|رسال|إيميل|ايميل|بريد/i,'[mood:working]A first email that gets read:\n1. Open with something true about **them**, not you\n2. Name one problem they probably have\n3. Say how you help in one sentence\n4. Ask one small question\n\nUnder 90 words. If it needs a scroll, it needs a trim.\n[go:/platform/ai-personalization|See AI writing]\n[go:/academy/templates|Get the messaging brief]','[mood:working]رسالة أولى تتقري للآخر:\n1. ابدأ بمعلومة حقيقية عن **العميل**، مش عنك\n2. اذكر مشكلة واحدة غالبًا عنده\n3. قول بتساعده إزاي في جملة\n4. اختم بسؤال واحد بسيط\n\nأقل من 90 كلمة. لو محتاجة scroll يبقى محتاجة مقص.\n[go:/resources/arabic-outreach|دليل الرسائل العربية (بالإنجليزية)]'],
 [/start|begin|first|setup|set up|how (do|to)|ابدأ|أبدأ|ابدا|خطو|ازاي|إزاي|كيف/i,'[mood:working]Here’s the route, no shortcuts needed:\n1. Add your company details\n2. Connect a mailbox, early, because warm-up takes time\n3. Describe your ideal customer\n4. Search for people, which is free\n5. Get verified emails and check the fit score\n6. Let AI draft, then you approve\n7. Launch and watch the replies\n[go:/start|Start free trial]\n[go:/help|Open the help center]','[mood:working]الطريق من هنا:\n1. أضف بيانات شركتك\n2. اربط صندوق البريد بدري، لأن التهيئة بتاخد وقت\n3. حدد عميلك المثالي\n4. ابحث عن الأشخاص، والبحث مجاني\n5. هات البريد الموثّق وراجع درجة الملاءمة\n6. الذكاء الاصطناعي يكتب وإنت توافق\n7. أطلق الحملة وتابع الردود\n[go:/ar/start|ابدأ التجربة]'],
 [/arab|عرب|لغة|language/i,'[mood:confident]Arabic is my home turf. ReachGo writes in 6 languages: Arabic, English, Spanish, Italian, German and Polish, from your own facts, and you approve it before it goes.\n[go:/resources/arabic-outreach|Read the Arabic guide]','[mood:confident]العربي ملعبي! ReachGo بيكتب لكل شخص بلغته، من 6 لغات: عربي وإنجليزي وإسباني وإيطالي وألماني وبولندي، من معلومات شركتك، وإنت بتوافق قبل الإرسال.\n[go:/ar/platform|شوف المنصة]'],
 [/legal|pdpl|gdpr|privacy|law|spam|قانون|خصوص|سبام/i,'[mood:focused]It depends on the country, the recipient and where the data came from. Check each market’s rules, including Saudi PDPL, honour every opt-out and get local legal advice.\n[go:/trust|Trust & Safety]','[mood:focused]الأمر يعتمد على البلد والمستلم ومصدر البيانات. راجع قواعد كل سوق، ومنها نظام حماية البيانات السعودي، واحترم كل طلب إلغاء، واستشر محاميًا محليًا.\n[go:/ar/trust|الثقة والأمان]'],
 [/pause|bounce|skip|warm|deliver|وقف|ارتد/i,'[mood:focused]Campaigns pause when too many emails bounce. Clean the list, then start again. People are skipped if they’re invalid, blocked, already in a live campaign or contacted in the last 180 days.\n[go:/help|Help center]\n[go:/contact?topic=support|Contact support]','[mood:focused]الحملة بتقف لما رسائل كتير ترتد. نظّف القائمة وابدأ تاني. وبنتخطى أي شخص بريده غير صالح، أو محظور، أو في حملة شغالة، أو اتراسل خلال آخر 180 يوم.\n[go:/contact?topic=support|تواصل مع الدعم]'],
 [/academy|course|learn|أكاديم|كورس|تعل/i,'[mood:idea]ReachGo Academy is free. Seven courses are planned for launch, and four Excel templates are ready now.\n[go:/academy|Visit the Academy]\n[go:/academy/templates|Get templates]','[mood:idea]أكاديمية ReachGo مجانية. سبع دورات مخططة للإطلاق، وأربع قوالب Excel جاهزة دلوقتي.\n[go:/ar/academy|زور الأكاديمية]'],
 [/demo|sales|human|person|contact|ديمو|عرض|تواصل|حد|موظف/i,'[mood:smile]I’m charming, but sometimes you want a human. Fair.\n[go:/demo|Book a demo]\n[go:/contact|Contact the team]','[mood:smile]أنا لطيف، بس أحيانًا بتحتاج بني آدم. حقك.\n[go:/ar/demo|اطلب عرضًا توضيحيًا]'],
 [/who are you|your name|robot|\bai\b|مين|اسمك|انت اي/i,'[mood:wink]I’m Rabeh, an AI guide in a very good blazer. Not a person, though my sneakers are spotless.','[mood:wink]أنا رابح، مرشد ذكاء اصطناعي لابس بليزر محترم. مش بني آدم، بس الكوتشي نضيف.'],
 [/thank|شكر|تسلم/i,'[mood:excited]Anytime! Go win something.','[mood:excited]العفو! يلا روح اكسب حاجة.'],
 [/^(hi|hello|hey|سلام|اهلا|أهلا|مرحبا|هاي|السلام)/i,'[mood:smile]Hello! What are we winning today?','[mood:smile]يا أهلًا! هنكسب إيه النهارده؟']];
const backup=t=>{const ar=/[؀-ۿ]/.test(t),m=B.find(b=>b[0].test(t));return m?m[ar?2:1]:ar?'[mood:thinking]السؤال ده محتاج عقلي الكبير، وهو غير متصل حاليًا. الفريق يقدر يساعدك.\n[go:/contact|تواصل معنا]':'[mood:thinking]That one needs my big brain, and it’s offline right now. The team can help.\n[go:/contact|Contact the team]\n[go:/help|Help center]'};
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e},ic=__ICONS__;
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const store={get(){try{return JSON.parse(sessionStorage.getItem('rabeh'))||{}}catch{return{}}},set(v){try{sessionStorage.setItem('rabeh',JSON.stringify(v))}catch{}}};
let S=Object.assign({open:false,wide:false,log:[],tip:false},store.get()),ctl=null,mood='',idle,built=false;
const save=()=>store.set(S);
/* launcher */
const root=el('div','rb');root.innerHTML=`<div class="rb-tip" hidden><button type="button" class="rb-tt">${L.tip}</button><button type="button" class="rb-tx" aria-label="${L.tipx}">${ic.x}</button></div><button type="button" class="rb-go" aria-haspopup="dialog" aria-expanded="false" aria-label="${L.open}"><img src="/rabeh/face.webp" width="64" height="64" alt=""><i></i></button>`;
document.body.append(root);
const go=root.querySelector('.rb-go'),tip=root.querySelector('.rb-tip');let P,log,inp,fig,st,quick,snd;
function build(){if(built)return;built=true;
 P=el('section','rb-p');P.setAttribute('role','dialog');P.setAttribute('aria-label',L.open);P.hidden=true;
 P.innerHTML=`<div class="rb-stage"><button type="button" class="rb-fig" aria-label="${L.poke}"><span class="rb-mv"><img alt="" width="484" height="1012"><img alt="" width="484" height="1012"><span class="rb-th"><i></i><i></i><i></i></span></span></button><p class="rb-say" hidden></p></div><div class="rb-main"><header><div><b>${L.name}${AR?'':' <span lang="ar">رابح</span>'}</b><span class="rb-st" role="status"></span></div><button type="button" data-a="clear" aria-label="${L.clear}" title="${L.clear}">${ic.clear}</button><button type="button" data-a="wide"></button><button type="button" data-a="close" aria-label="${L.close}" title="${L.close}">${ic.x}</button></header><div class="rb-log" role="log" aria-live="polite" aria-label="${L.log}" tabindex="0"></div><div class="rb-q"></div><form><textarea rows="1" maxlength="1200" aria-label="${L.ph}" placeholder="${L.ph}"></textarea><button type="submit" aria-label="${L.send}">${ic.send}</button></form><p class="rb-n">${L.note}</p></div>`;
 root.append(P);log=P.querySelector('.rb-log');inp=P.querySelector('textarea');fig=P.querySelector('.rb-mv');st=P.querySelector('.rb-st');quick=P.querySelector('.rb-q');snd=P.querySelector('[type=submit]');
 MOODS.forEach(m=>{new Image().src=`/rabeh/${m}.webp`});
 P.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;const a=b.dataset.a;
  if(a==='close')show(false);if(a==='wide')size(!S.wide);if(a==='clear'){stop();S.log=[];save();paint();inp.focus()}
  if(b.classList.contains('rb-fig'))poke();if(b.dataset.q)ask(b.dataset.q)});
 P.querySelector('form').addEventListener('submit',e=>{e.preventDefault();if(ctl)return stop();const t=inp.value.trim();if(t){inp.value='';grow();ask(t)}});
 inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&!matchMedia('(pointer:coarse)').matches){e.preventDefault();if(!ctl)P.querySelector('form').requestSubmit()}});
 // he reads along while you type
 inp.addEventListener('input',()=>{grow();if(!ctl){const v=inp.value;face(v?'focused':'smile',1)}});
 P.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();S.wide?size(false):show(false)}
  if(e.key==='Tab'&&P.getAttribute('aria-modal')){const f=[...P.querySelectorAll('button,a,textarea,[tabindex="0"]')].filter(x=>x.offsetParent),a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
 paint()}
const grow=()=>{inp.style.height='auto';inp.style.height=Math.min(inp.scrollHeight,120)+'px'};
const full=()=>S.wide||matchMedia('(max-width:560px)').matches;
function modal(){const f=S.open&&full();document.documentElement.classList.toggle('rb-lock',f);f?P.setAttribute('aria-modal','true'):P.removeAttribute('aria-modal')}
function size(w){S.wide=w;save();P.classList.toggle('wide',w);const b=P.querySelector('[data-a=wide]');b.innerHTML=w?ic.small:ic.wide;b.setAttribute('aria-label',w?L.small:L.wide);b.title=w?L.small:L.wide;modal();end()}
function show(o,focus=true){build();S.open=o;S.tip=true;save();tip.hidden=true;P.hidden=!o;go.hidden=o;go.setAttribute('aria-expanded',o);size(S.wide);if(o){if(!mood)face('smile');if(focus)inp.focus()}else if(focus)go.focus()}
/* the character */
// one look at a time: a new one waits until the last has been on screen for a moment, so he never flickers
let since=0,wait;
function face(m,quiet){if(!MOODS.includes(m))m='smile';clearTimeout(wait);const left=1100-(Date.now()-since);if(m!==mood&&mood&&left>0){wait=setTimeout(()=>face(m,quiet),left);return}
 clearTimeout(idle);if(m!=='smile'&&!ctl)idle=setTimeout(()=>{if(!ctl)face('smile')},quiet?6000:14000);if(m===mood)return;mood=m;since=Date.now();
 const[a,b]=fig.children,on=a.classList.contains('on')?a:b,nx=on===a?b:a;nx.src=`/rabeh/${m}.webp`;const sw=()=>{if(mood!==m)return;nx.classList.add('on');on.classList.remove('on');fig.dataset.m=m;st.textContent=L.st[m];fig.classList.remove('in');void fig.offsetWidth;fig.classList.add('in')};nx.decode?nx.decode().then(sw,sw):sw()}
let pn=0,sayT;function poke(){if(Date.now()-since<900)return;const[,m,t]=L.pk[pn++%L.pk.length].match(/\[(\w+)\](.*)/);since=0;face(m);const s=P.querySelector('.rb-say');s.textContent=t;s.hidden=false;clearTimeout(sayT);sayT=setTimeout(()=>s.hidden=true,3800)}
document.addEventListener('pointermove',e=>{if(fig&&S.open&&S.wide&&e.pointerType==='mouse'){const r=fig.getBoundingClientRect();fig.parentNode.style.setProperty('--lx',Math.max(-1,Math.min(1,(e.clientX-r.left-r.width/2)/innerWidth*2)).toFixed(2))}},{passive:true});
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
async function ask(t){if(ctl)return;S.log.push({role:'user',content:t});save();chips();bubble('me',t);
 const d=el('div','rb-m him wait','<div><i></i><i></i><i></i></div>');log.append(d);end();
 const c=ctl=new AbortController();busy(true);face(/write|email|اكتب|رسال/i.test(t)?'working':'thinking');
 let txt='',bk=false,keep=true;const started=Date.now();
 const draw=()=>{const near=log.scrollHeight-log.scrollTop-log.clientHeight<90;if(d.classList.contains('wait')){if(!parse(txt).t)return;d.className='rb-m him';d.innerHTML=`<span class="rb-sr">${L.name}: </span><div></div>`}const r=fill(d,txt,'him');if(r.m)face(r.m);if(near)end()};
 const tell=async s=>{await new Promise(r=>setTimeout(r,Math.max(0,900-(Date.now()-started))));const w=s.split(/(?<=\s)/);for(let i=0;i<w.length;i+=3){if(c.signal.aborted)return;txt+=w.slice(i,i+3).join('');draw();await new Promise(r=>setTimeout(r,28))}};
 try{const r=await fetch('/api/rabeh',{method:'POST',signal:c.signal,headers:{'content-type':'application/json'},body:JSON.stringify({lang:AR?'ar':'en',page:A,messages:S.log.filter(m=>!m.x).slice(-14).map(({role,content})=>({role,content}))})});
  if(r.status===429){keep=false;await tell(L.slow)}else if(!r.ok||!r.body){bk=true;await tell(backup(t))}
  else{const rd=r.body.getReader(),dc=new TextDecoder();for(;;){const{done,value}=await rd.read();if(done)break;txt+=dc.decode(value,{stream:true});draw()}if(!parse(txt).t){bk=true;txt='';await tell(backup(t))}}
 }catch(e){if(!c.signal.aborted){if(parse(txt).t){txt+='\n\n'+L.err.replace(/\[.*?\]/,'');draw()}else{bk=true;await tell(backup(t))}}}
 if(d.classList.contains('wait'))d.remove();if(bk&&parse(txt).t)note(d);
 if(parse(txt).t&&S.log.length)S.log.push({role:'assistant',content:txt,...(bk?{bk}:{}),...(keep?{}:{x:1})});S.log=S.log.slice(-40);save();
 if(ctl===c){ctl=null;busy(false);clearTimeout(idle);idle=setTimeout(()=>{if(!ctl)face('smile')},14000)}end()}
go.addEventListener('click',()=>show(true));tip.querySelector('.rb-tt').addEventListener('click',()=>show(true));
tip.querySelector('.rb-tx').addEventListener('click',()=>{tip.hidden=true;S.tip=true;save();go.focus()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-rabeh]');if(b){e.preventDefault();show(true);if(b.dataset.rabeh)ask(b.dataset.rabeh)}});
addEventListener('resize',()=>{if(built)modal()});
// the chat follows the visitor from page to page; on phones it steps aside so the page can be read
if(S.open){if(matchMedia('(max-width:560px)').matches||S.wide){S.open=false;S.wide=false;save()}else show(true,false)}
if(!S.tip&&!S.open)setTimeout(()=>{if(!S.open&&!S.tip)tip.hidden=false},4500);
})();
