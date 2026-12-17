// One place for what the buttons say. Each page's main button names what the visitor gets there, and the closing banner asks one question.
// path: [main button, closing heading]. Arabic lives beside it, because the two homepages and platform pages are written by hand.
const C={
'/':['Find my first buyers','Who do you want to meet next?','اعثر على أول عملائي','من تريد أن تقابل بعد ذلك؟'],
'/platform':['Find my first buyers','One workspace. Your next buyer inside.','اعثر على أول عملائي','مساحة عمل واحدة. وعميلك القادم بداخلها.'],
'/platform/icp-library':['Build my customer profile','Start with the buyer you know best.','أنشئ ملف عميلي المثالي','ابدأ بالعميل الذي تعرفه جيدًا.'],
'/platform/prospect-finder':['Find my first buyers','See who matches before you pay.','اعثر على أول عملائي','شاهد من يطابق قبل أن تدفع.'],
'/platform/contact-verification':['Get 100 verified contacts','No email found. No charge.','احصل على 100 جهة موثّقة','لم نجد البريد؟ لا خصم.'],
'/platform/fit-scoring':['Score my first leads','Know who to call first.','قيّم أول عملائي المحتملين','اعرف بمن تبدأ.'],
'/platform/ai-personalization':['Write my first email','Write to one buyer. In their language.','اكتب أول رسالة لي','اكتب لعميل واحد. بلغته.'],
'/platform/campaigns':['Launch my first campaign','Your first campaign is two hours away.','أطلق أول حملة لي','حملتك الأولى على بُعد ساعتين.'],
'/platform/deliverability':['Set up safe sending','Protect your name before you send.','جهّز إرسالًا آمنًا','احمِ اسمك قبل أن ترسل.'],
'/platform/inbox':['Get my first replies','Never miss an interested reply.','استقبل أول ردودي','لا تفوّت ردًا مهتمًا.'],
'/platform/analytics':['Track my first campaign','See what earns the reply.','تابع أول حملة لي','اعرف ما الذي يجلب الرد.'],
'/solutions':['Find my first buyers','Tell us who you sell to.','اعثر على أول عملائي','أخبرنا لمن تبيع.'],
'/solutions/sales-teams':['Give my team better leads','Give your team people worth calling.','امنح فريقي عملاء أفضل','امنح فريقك أشخاصًا يستحقون الاتصال.'],
'/solutions/marketing-teams':['Reach my target accounts','Your target list is waiting for a first email.','تواصل مع شركاتي المستهدفة','قائمتك المستهدفة تنتظر أول رسالة.'],
'/solutions/founders':['Start my pipeline','Two hours today. Your first campaign is ready.','ابدأ مسار مبيعاتي','ساعتان اليوم، وأول حملة جاهزة.'],
'/solutions/agencies':['Try it on one client','Start with one client.','جرّبه على عميل واحد','ابدأ بعميل واحد.'],
'/solutions/marketing-agencies':['Find my next client','Who is your next agency client?','اعثر على عميلي القادم','من عميل وكالتك القادم؟'],
'/solutions/sales-agencies':['Try it on one client','Run one client’s campaign with us.','جرّبه على عميل واحد','أطلق حملة عميل واحد معنا.'],
'/solutions/technology':['Find buyers for my product','Who needs your product next?','اعثر على مشترين لمنتجي','من يحتاج إلى منتجك الآن؟'],
'/solutions/professional-services':['Find my key accounts','Name the accounts that matter.','اعثر على شركاتي الأهم','سمِّ الشركات التي تهمك.'],
'/solutions/recruitment':['Find companies hiring now','Reach them before ten agencies do.','اعثر على شركات توظّف الآن','تواصل معهم قبل عشر وكالات أخرى.'],
'/solutions/enterprise':['Try it with one team','Start with your requirements.','جرّبه مع فريق واحد','ابدأ بمتطلباتك.'],
'/markets/saudi-arabia':['Find buyers in Saudi Arabia','Who do you want to meet in Saudi Arabia?','اعثر على عملاء في السعودية','من تريد أن تقابل في السعودية؟'],
'/markets/egypt':['Find buyers in Egypt','Who do you want to meet in Egypt?','اعثر على عملاء في مصر','من تريد أن تقابل في مصر؟'],
'/markets/uae':['Find buyers in the UAE','Who do you want to meet in the UAE?','اعثر على عملاء في الإمارات','من تريد أن تقابل في الإمارات؟'],
'/pricing':['Try it free for 14 days','Try it first. Choose a plan later.','جرّب مجانًا 14 يومًا','جرّب أولًا. واختر باقتك لاحقًا.'],
'/pricing/credits-actions':['Get 100 free Credits','Your first 100 Credits are on us.','احصل على 100 رصيد مجانًا','أول 100 رصيد علينا.'],
'/customers':['Test it on my market','Don’t take our word for it. Test it.','جرّبه على سوقي','لا تكتفِ بكلامنا. جرّبه.'],
'/about':['Find my first buyers','Who do you want to meet next?','اعثر على أول عملائي','من تريد أن تقابل بعد ذلك؟']};
const D={en:['Find my first buyers','Put it to work on your own market.'],ar:['اعثر على أول عملائي','طبّقه على سوقك أنت.']};
const W={en:{demo:'See a demo on my market',q:'Describe them in a few words',ph:'For example, IT managers at hospitals in Riyadh',n:['Free for 14 days','100 verified contacts included','First campaign ready in two hours']},
ar:{demo:'شاهد عرضًا على سوقي',q:'صِفهم بكلمات قليلة',ph:'مثلًا: مديرو تقنية المعلومات في مستشفيات الرياض',n:['مجانًا لمدة 14 يومًا','يشمل 100 جهة تواصل موثّقة','أول حملة جاهزة في ساعتين']}};
import {ic,arr} from './lib.mjs';
export const say=(p,l)=>{const c=C[p],a=l==='ar';return c?(a?c.slice(2):c.slice(0,2)):D[l]};
export const START={en:'Start free trial',ar:'ابدأ تجربتك المجانية'},DEMO={en:'Book a demo',ar:'اطلب عرضًا توضيحيًا'};
// the closing banner: one question, answered in the visitor's own words, carried over to the trial form
export const ask=(p,l)=>{const t=W[l],[b,h]=say(p,l),x=l==='ar'?'/ar':'';return`<h2>${h}</h2><form class="akf" action="${x}/start" method="get"><label>${t.q}<input name="who" type="text" maxlength="200" placeholder="${t.ph}"></label><button class="btn" type="submit">${b}${arr}</button></form><ul class="okl">${t.n.map(n=>`<li>${ic('check')}${n}</li>`).join('')}</ul><p class="or"><a href="${x}/demo">${t.demo}${arr}</a></p>`};
// used once on every finished page
export function ctas(p){const ar=p.path==='/ar'||p.path.startsWith('/ar/'),l=ar?'ar':'en',base=ar?p.path.slice(3)||'/':p.path;if(base==='/start'||base==='/demo')return p.body;
 const [b]=say(base,l),x=ar?'/ar':'';
 return p.body.replace(/(<section class="end"><div class="w"><img[^>]*>)<div class="in">[\s\S]*?<\/div><\/div><\/section>/g,(m,a)=>/templates"/.test(m)?m:`${a}<div class="in">${ask(base,l)}</div></div></section>`)
  .replace(new RegExp(`(<a class="btn[^"]*" href="(?:/ar)?/start">)${START[l]}`,'g'),(_,a)=>a+b)
  .replace(new RegExp(`(<a class="btn[^"]*" href="(?:/ar)?/demo[^"]*">)${DEMO[l]}`,'g'),(_,a)=>a+W[l].demo)}
