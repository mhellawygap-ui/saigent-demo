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
export const nums=(keys,c='')=>`<div class="nmx${c?' '+c:''}">${keys.map(k=>{const[v,l,n]=RG[k];return`<div><b>${v}</b><span>${l}</span><small>${n}</small></div>`}).join('')}</div>`;
export const numsSec=(t,keys,c='')=>sec(head(t,'Figures from ReachGo campaigns and data, December 2026.')+nums(keys),c);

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
export const board=(o)=>`<div class="rbd"><div class="rbh"><span>${ic('layout-dashboard')}${o.t}</span><em>Sample data</em></div><div class="rbk">${o.k.map(([v,l,n,g])=>`<div${g?' class="g"':''}><small>${l}</small><b>${v}</b><span>${n}</span></div>`).join('')}</div><div class="rbg">${o.p.map(([t,x])=>`<div><h4>${t}</h4>${x}</div>`).join('')}</div>${o.tb?`<div class="rbt"><table><thead><tr>${o.tb[0].map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${o.tb[1].map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}</div>`;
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
