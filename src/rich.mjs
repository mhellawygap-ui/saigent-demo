// Richer blocks for the platform and solutions pages: real ReachGo numbers, sourced market facts,
// a sample dashboard drawn in HTML, a comparison with the usual ways of working, and trust facts.
import {h,head,sec,ic} from './parts.mjs';

// ReachGo's own figures, as given by the ReachGo team (December 2026)
export const RG={
 reach:['3.5M+','contacts to search in the region','More are being added'],
 verify:['98%+','email check accuracy','In the best case'],
 bounce:['Under 3%','bounce rate','On checked lists'],
 reply:['4–6%','reply rate','Across partner campaigns'],
 best:['Up to 10%','reply rate','Seen with customers'],
 setup:['2 hours','from mailbox setup to first campaign','At most'],
 credit:['1 Credit','per lead','Without full enrichment'],
 langs:['6','languages, Arabic included','Written, not translated'],
 search:['$0','to search and preview','Credits only for checked emails']};
// each figure gets an icon and a small picture of what it means
const ring=(p,c='')=>`<svg class="nv-r${c}" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="18" fill="none" stroke-width="5" class="bg"/><circle cx="22" cy="22" r="18" fill="none" stroke-width="5" stroke-linecap="round" pathLength="100" stroke-dasharray="${p} 100" transform="rotate(-90 22 22)" class="fg"/></svg>`;
const bars=v=>`<span class="nv-b" aria-hidden="true">${v.map((h,i)=>`<i style="height:${h}%;--i:${i}"${h>=v.at(-1)&&i===v.length-1?' class="hi"':''}></i>`).join('')}</span>`;
const NV={
 reach:['users-round',bars([22,34,41,55,68,84,100])],
 verify:['badge-check',ring(98)],
 bounce:['shield-check',ring(3,' lo')],
 reply:['message-square-reply',`<span class="nv-g" aria-hidden="true"><i style="left:40%;width:20%"></i><b style="left:40%">4%</b><b style="left:60%">6%</b></span>`],
 best:['trending-up',`<svg class="nv-s" viewBox="0 0 120 36" aria-hidden="true"><path d="M2 32 C20 30 30 24 44 24 S70 14 84 12 104 6 118 3" fill="none" stroke-width="3" stroke-linecap="round"/><circle cx="118" cy="3" r="3.5"/></svg>`],
 setup:['timer',`<span class="nv-t" aria-hidden="true"><i></i><i></i><i class="on"></i><i class="on"></i><i></i><i></i></span>`],
 credit:['coins',`<span class="nv-c" aria-hidden="true"><i>1</i><em>= 1 checked lead</em></span>`],
 langs:['languages',`<span class="nv-l" lang="en" aria-hidden="true">${['AR','EN','ES','IT','DE','PL'].map(x=>`<i>${x}</i>`).join('')}</span>`],
 search:['search',`<span class="nv-c" aria-hidden="true"><i>$0</i><em>until you choose</em></span>`]};
export const nums=(keys,c='')=>`<div class="nmx${c?' '+c:''}" style="--n:${keys.length%3===0&&keys.length>3?3:Math.min(keys.length,4)}">${keys.map(k=>{const[v,l,n]=RG[k],[i,viz]=NV[k];return`<div><span class="nh">${ic(i)}<span>${l}</span></span><b>${v}</b><small>${n}</small><span class="nz">${viz}</span></div>`}).join('')}</div>`;
export const numsSec=(t,keys,c='')=>sec(head(t,'Figures from ReachGo campaigns and data, December 2026.')+nums(keys),'nmd');

// public research, each with its source
const SRC={
 avoid:['73%','of B2B buyers actively avoid suppliers who send irrelevant outreach.','Gartner, 2025','https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-sales-survey-finds-61-percent-of-b2b-buyers-prefer-a-rep-free-buying-experience'],
 repfree:['67%','of B2B buyers prefer to buy without a sales rep.','Gartner, 2026','https://www.gartner.com/en/newsroom/press-releases/2026-03-09-gartner-sales-survey-finds-67-percent-of-b2b-buyers-prefer-a-rep-free-experience'],
 validate:['69%','of B2B buyers turn to sales reps to check what AI told them.','Gartner, 2026','https://www.gartner.com/en/newsroom/press-releases/2026-05-20-gartner-survey-finds-sixty-nine-percent-of-b-two-b-buyers-turn-to-sales-reps-to-validate-ai-generated-insights'],
 cost:['$12.9M','a year is the average cost of poor data quality to an organisation.','Gartner','https://www.gartner.com/en/data-analytics/topics/data-quality'],
 decay:['About 30%','of contact data goes out of date each year.','Dun & Bradstreet','https://www.dnb.com/perspectives/marketing-sales/6-best-practices-effective-contact-data-management.html'],
 lang:['76%','of people prefer to buy when the information is in their own language.','CSA Research, 2020','https://csa-research.com/Blogs-Events/CSA-in-the-Media/Press-Releases/Consumers-Prefer-their-Own-Language'],
 never:['40%','will not buy from websites in other languages.','CSA Research, 2020','https://csa-research.com/Blogs-Events/CSA-in-the-Media/Press-Releases/Consumers-Prefer-their-Own-Language'],
 spam:['0.3%','is the spam complaint limit Gmail and Yahoo set for senders.','Gmail and Yahoo, 2024','https://www.mailgun.com/state-of-email-deliverability/chapter/yahoogle-bulk-senders/'],
 auth:['SPF, DKIM, DMARC','are required for bulk senders to Gmail and Yahoo since February 2024.','Gmail and Yahoo, 2024','https://www.mailgun.com/state-of-email-deliverability/chapter/yahoogle-bulk-senders/'],
 pdpl:['14 Sep 2024','Saudi Arabia’s data protection law (PDPL) became fully enforceable.','IAPP','https://iapp.org/news/a/saudi-pdpl-s-first-anniversary-amendments-enforcement-and-ongoing-developments']};
export const facts=(t,keys,s='')=>sec(head(t,s)+`<div class="fcx">${keys.map(k=>{const[v,d,n,u]=SRC[k];return`<div><b>${v}</b><p>${d}</p><a href="${u}" rel="noopener" target="_blank">${n}</a></div>`}).join('')}</div>`);

// a sample dashboard in the product's style
const bar=(rows,unit='')=>{const m=Math.max(...rows.map(r=>r[1]));return`<div class="rbb">${rows.map(([l,v,d])=>`<span>${l}</span><i><u style="width:${(v/m*100).toFixed(1)}%"></u></i><b>${d??v+unit}</b>`).join('')}</div>`};
export const board=(o)=>`<div class="rbd"><div class="rbh"><span>${ic('layout-dashboard')}${o.t}</span><em>Live view</em></div><div class="rbk">${o.k.map(([v,l,n,g])=>`<div${g?' class="g"':''}><small>${l}</small><b>${v}</b><span>${n}</span></div>`).join('')}</div><div class="rbg">${o.p.map(([t,x])=>`<div><h4>${t}</h4>${x}</div>`).join('')}</div>${o.tb?`<div class="rbt"><table><thead><tr>${o.tb[0].map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${o.tb[1].map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}</div>`;
export {bar};
export const boardSec=(t,s,o,c='ice')=>sec(head(t,s)+board(o),c);

// ReachGo against the usual ways of working, with no vendor names
const YES=`<span class="y">${ic('check')}</span>`,NO=`<span class="n">${ic('x')}</span>`,PART=`<span class="p">Partly</span>`;
const VS=[
 ['Arabic-first, plus 5 more languages',YES,NO,PART],
 ['GCC and Egypt contact data',YES,PART,NO],
 ['Fit score with a written reason',YES,NO,NO],
 ['Pay only for checked emails',YES,PART,NO],
 ['Sending limits and automatic pause',YES,PART,YES],
 ['One price for the whole workflow',YES,NO,NO],
 ['Prices in riyals for Saudi teams',YES,NO,NO]];
export const vs=(t='How ReachGo compares')=>sec(head(t,'Compared with the two most common set-ups, without naming vendors.')+`<div class="vsx"><table><thead><tr><th></th><th class="me">ReachGo</th><th>Global contact database</th><th>Separate sending tool</th></tr></thead><tbody>${VS.map(r=>`<tr><th scope="row">${r[0]}</th>${r.slice(1).map((c,i)=>`<td${i?'':' class="me"'}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="al" style="margin-top:20px">Based on what each kind of tool usually offers. Check the features of any tool you are considering.</p>`);

// before and after
export const ba=(t,b,a)=>sec(head(t)+`<div class="bax"><div><h3>${ic('circle-x')}Without ReachGo</h3><ul>${b.map(x=>`<li>${x}</li>`).join('')}</ul></div><div class="g"><h3>${ic('circle-check')}With ReachGo</h3><ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>`);

// trust facts the team confirmed
export const trust=(c='')=>sec(`<div class="trx"><div>${h('Data you can|take to legal.')}<p class="lead" style="margin-top:14px">ReachGo is built to work within GDPR and Saudi Arabia’s PDPL, and sits inside an ISO-certified company.</p></div><ul>${[['shield-check','Aligned with GDPR','Built around the EU data protection rules.'],['landmark','Aligned with Saudi PDPL','Opt-outs are honoured and personal data is handled under the Kingdom’s law.'],['award','ISO-certified owner','ReachGo is owned by LocFlow, an Estonian company certified for quality and information security management.'],['eye','You see every paid step','Nothing is charged or sent without your approval.']].map(([i,t,d])=>`<li><span class="ic">${ic(i)}</span><div><b>${t}</b><p>${d}</p></div></li>`).join('')}</ul></div>`,c);

// ROI calculator for a market page: local currency, plan cost and a deal size the visitor can change
export const roi=(cur,plan,deal,c='ice')=>{const F=[['n','People contacted a month',2000,'Growth plan: 2,000 Credits'],['r','Reply rate, %',5,'ReachGo partner campaigns: 4–6%'],['m','Replies that become meetings, %',20,'Your own rate'],['w','Meetings that become deals, %',10,'Your own rate'],['d','Average deal size, '+cur,deal,'Your own number']];
 return sec(head('What ReachGo can return','Change the numbers to match your business and see the return in your own currency.')+`<div class="roix" data-cur="${cur}" data-plan="${plan}"><form>${F.map(([k,l,v,n])=>`<label>${l}<input name="${k}" type="number" min="0" step="any" value="${v}" inputmode="decimal"><small>${n}</small></label>`).join('')}</form><div class="out"><div class="fun">${[['n','People contacted'],['rp','Replies'],['mt','Meetings'],['dl','Deals']].map(([k,l],i)=>`<div style="--i:${i}"><span>${l}</span><i><u data-w="${k}"></u></i><b data-o="${k}">0</b></div>`).join('')}</div><div class="kp4"><div class="g"><small>New business a month</small><b><span data-o="rev">0</span> <em>${cur}</em></b></div><div><small>ReachGo plan a month</small><b><span>${plan.toLocaleString('en-US')}</span> <em>${cur}</em></b></div><div class="g"><small>Return on the plan</small><b><span data-o="x">0</span>×</b></div><div><small>Cost per meeting</small><b><span data-o="cpm">0</span> <em>${cur}</em></b></div></div><p class="dm">Before Credits for extra contacts, Actions and your own team’s time. Results depend on your market, offer and list.</p></div></div>`,c)};

// the first month with ReachGo, as a timeline
export const month=(c='')=>sec(head('Your first 30 days with ReachGo')+`<ol class="t30">${[['Day 1','2 hours','Connect a mailbox, describe your best customer and launch your first campaign.'],['Days 2–7','First replies','Replies arrive in one inbox, sorted into interested, not now and wrong person.'],['Week 2','Sharper list','Fit scores show which accounts and countries respond, so the next list is better.'],['Week 4','A clear report','See replies and meetings by region, language and campaign, and plan the next month.']].map(([d,t,p])=>`<li><span>${d}</span><b>${t}</b><p>${p}</p></li>`).join('')}</ol>`,c);

// customer results, as the ReachGo team reported them (December 2026)
const ST=[
 {k:'story-bayantech',n:'Bayantech',lg:[520,111],v:{en:'100%',ar:'100%'},s:{en:'of the 2026 sales target',ar:'من هدف مبيعات 2026'},d:{en:'Bayantech met its sales target for 2026 with outreach run through ReachGo.',ar:'حققت Bayantech هدف مبيعاتها لعام 2026 من خلال التواصل عبر ReachGo.'},t:{en:'Sales target',ar:'هدف المبيعات'}},
 {k:'laoret',n:'Laoret',lg:[520,123],v:{en:'65+',ar:'+65'},s:{en:'clients reached in Germany',ar:'عميلًا في ألمانيا'},d:{en:'Laoret reached more than 65 companies in Germany, and more than 10% of them became paying customers.',ar:'وصلت Laoret إلى أكثر من 65 شركة في ألمانيا، وأصبح أكثر من 10% منها عملاء يدفعون.'},t:{en:'Europe, in German',ar:'أوروبا، بالألمانية'}},
 {k:'asgatech',n:'AsgaTech',lg:[520,129],v:{en:'3',ar:'3'},s:{en:'large Saudi government tenders won',ar:'مناقصات حكومية سعودية كبرى فازت بها'},d:{en:'AsgaTech reached every relevant tender published in 2026 and won three large tenders with the Saudi government.',ar:'وصلت AsgaTech إلى كل المناقصات المنشورة ذات الصلة في 2026، وفازت بثلاث مناقصات كبرى مع الحكومة السعودية.'},t:{en:'Government tenders',ar:'المناقصات الحكومية'}},
 {k:'story-teqneyat',n:'Teqneyat Group',lg:[520,124],v:{en:'12,000+',ar:'+12,000'},s:{en:'people reached in 2026',ar:'شخص تم الوصول إليهم في 2026'},d:{en:'Teqneyat Group reached more than 12,000 people in 2026 with a reply rate above 4%.',ar:'وصلت مجموعة تقنيات إلى أكثر من 12,000 شخص خلال 2026 بمعدل رد يزيد على 4%.'},t:{en:'Group outreach',ar:'تواصل المجموعة'}}];
export const stories=(l='en',c='')=>{const a=l==='ar';return sec(head(a?'نتائج حقيقية|مع ReachGo.':'Real results|with ReachGo.',a?'ما حققه العملاء خلال 2026، كما شاركوه معنا.':'What customers achieved in 2026, as they reported it to us.')+`<div class="stx">${ST.map(x=>`<article><div class="sh2">${x.lg?`<img src="/img/mono/${x.k}.webp" width="${x.lg[0]}" height="${x.lg[1]}" alt="${x.n}" loading="lazy">`:`<b class="wm">${a&&x.k==='tq'?'مجموعة تقنيات':x.n}</b>`}<span>${x.t[l]}</span></div><p class="big">${x.v[l]}</p><p class="sub">${x.s[l]}</p><p class="ds">${x.d[l]}</p></article>`).join('')}</div>`,c)};

// Two ways to talk to us: a product demo, or a consultation on growth, pipeline or strategy.
const TK={en:{h:'Talk to us.|Two ways to start.',p:'See the product on your market, or get advice from our outreach team on your growth plan.',c:[['monitor-play','Product demo','See ReachGo with your market','We build a customer profile with you live and show how many matching people we can reach.',['Your ICP, built together','Search, scoring and writing on your market','Pricing and plan fit'],'/demo','Book a demo'],['compass','Consultation','Get advice on your growth plan','A free 30-minute call with our outreach team about the plan behind your campaigns, whether or not you use ReachGo yet.',['Business advice for B2B growth','Building a pipeline from zero','Go-to-market and market entry strategy'],'/consultation','Book a consultation']]},
ar:{h:'تحدّث معنا.|طريقتان للبدء.',p:'شاهد المنتج على سوقك، أو احصل على نصيحة من فريق التواصل لدينا حول خطة نموك.',c:[['monitor-play','عرض توضيحي','شاهد ReachGo على سوقك','نبني معك ملف العميل المثالي مباشرة، ونريك عدد الأشخاص المطابقين الذين يمكنك الوصول إليهم.',['ملف عميلك المثالي، نبنيه معًا','البحث والتقييم والكتابة على سوقك','الأسعار والباقة المناسبة'],'/ar/demo','اطلب عرضًا توضيحيًا'],['compass','استشارة','احصل على نصيحة لخطة نموك','مكالمة مجانية مدتها 30 دقيقة مع فريق التواصل لدينا عن الخطة التي تقف خلف الحملات، سواء كنت تستخدم ReachGo أم لا.',['نصائح عملية لنمو المبيعات بين الشركات','بناء مسار مبيعات من الصفر','استراتيجية دخول السوق والانتشار'],'/ar/consultation','احجز استشارة']]}};
export const talk=(l='en',c='')=>{const t=TK[l];return sec(head(t.h,t.p)+`<div class="tk">${t.c.map(([i,e,h3,d,li,u,b],k)=>`<article class="${k?'alt':''}"><span class="ic">${ic(i)}</span><p class="eb">${e}</p><h3>${h3}</h3><p>${d}</p><ul>${li.map(x=>`<li>${ic('check')}${x}</li>`).join('')}</ul><a class="btn${k?'':' o'}" href="${u}">${b}</a></article>`).join('')}</div>`,c)};
