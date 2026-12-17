// Builds the Arabic copy of every English page that has no hand-made Arabic page, so both languages always have the same pages and sections.
// Words come from ar-text.mjs. Product pictures and screens are swapped for their Arabic versions. Missing Arabic stops the build.
import {AR} from './ar-text.mjs';import {swap,blocks} from './balance.mjs';import {art} from './platform-art.mjs';import {screenAr} from './screens-ar.mjs';import {scoreAr} from './ar.mjs';import {composer} from './parts.mjs';
import {player} from './videos.mjs';import {voices,reviews,partners,badges,oneVoice} from './reviews.mjs';import {logos} from './flow.mjs';import {arPages as hand} from './ar.mjs';
// blocks that already exist in both languages
const PAIRS=[player,badges,oneVoice,logos,...[[0],[1],[0,1],[1,1]].map(x=>l=>voices(l,...x)),...[[],[1]].map(x=>l=>reviews(l,...x)),...[[''],['ice']].map(x=>l=>partners(l,...x))].map(f=>[f('en'),f('ar')]).filter(x=>x[0]);
const miss=new Map(),norm=s=>s.replace(/\s+/g,' ').trim();
const word=(s,at)=>{const k=norm(s);if(!/[A-Za-z]/.test(k))return s;const t=AR[k];if(t===undefined){if(!miss.has(k))miss.set(k,at);return s}return s.replace(/^(\s*)[\s\S]*?(\s*)$/,(_,a,b)=>a+t+b)};
const PREVIEW={'ICP Library':'icp','Prospect Finder':'finder',Campaigns:'campaigns',Settings:'mailboxes',Inbox:'inbox',Analytics:'analytics',Leads:'leads'};
const scenes=h=>{let o='',i=0;for(;;){const a=h.indexOf('<svg data-scene="',i);if(a<0)return o+h.slice(i);let d=0,m,re=/<svg\b|<\/svg>/g;re.lastIndex=a;while(m=re.exec(h)){d+=m[0]==='</svg>'?-1:1;if(!d)break}const t=h.slice(a,a+200),[,n]=t.match(/data-scene="(\w+)"/),[,c]=t.match(/class="psc ([^"]*)"/);o+=h.slice(i,a)+art(n,'ar',c);i=m.index+6}};
export function toArabic(html,at){
 const keep=[],hold=x=>{keep.push(x);return`\u0001${keep.length-1}\u0002`};
 for(const[e,a]of PAIRS)html=html.split(e).map(x=>x).join(hold(a));
 // prices: Arabic readers see riyals first
 if(at==='/pricing'){const sar=hand.find(p=>p.path==='/ar/pricing').body.match(/<section id="plans"[\s\S]*?<\/section>/)[0];html=html.replace(/<section id="plans"[\s\S]*?<\/section>/,()=>hold(sar))}
 let h=swap(html,'mk',x=>{const p=x.match(/aria-label="ReachGo ([^"]+) preview/);if(p)return hold(at==='/platform/fit-scoring'?scoreAr.replace(/<p class="dm">[\s\S]*$/,''):screenAr(PREVIEW[p[1]]));return/data-l="en"/.test(x)?hold(composer(1)):x.replace('<div class="mk"','<div class="mk" dir="rtl" style="direction:rtl;text-align:right"')});
 h=scenes(h).replace(/<svg data-scene[\s\S]*?<\/svg>(?=<div|<\/div>|[^<]|<\/a>)/g,x=>x);
 // pictures and icons carry no words to translate
 {let o='',i=0;for(;;){const a=h.indexOf('<svg',i);if(a<0){o+=h.slice(i);break}let d=0,m,re=/<svg\b|<\/svg>/g;re.lastIndex=a;while(m=re.exec(h)){d+=m[0]==='</svg>'?-1:1;if(!d)break}o+=h.slice(i,a)+hold(h.slice(a,m.index+6));i=m.index+6}h=o}
 h=h.replace(/<(\w+)[^>]* lang="(?:en|ar)"[^>]*>[\s\S]*?<\/\1>/g,hold).replace(/<style[\s\S]*?<\/style>/g,hold);
 h=h.replace(/(<img[^>]* alt=")(?!ReachGo")[^"]*"/g,'$1"').replace(/ (placeholder|aria-label|title|data-k|data-copy)="([^"]+)"/g,(_,n,v)=>` ${n}="${word(v,at)}"`);
 h=h.replace(/>([^<]+)</g,(_,t)=>`>${t.split(/(\u0001\d+\u0002)/).map(x=>x[0]==='\u0001'?x:word(x,at)).join('')}<`);
 h=h.replace('data-v="en" aria-pressed="true"','data-v="en" aria-pressed="false"').replace('data-v="ar" aria-pressed="false"','data-v="ar" aria-pressed="true"').replace('name="lang" value="en"','name="lang" value="ar"');
 for(let n=0;n<3&&h.includes('\u0001');n++)h=h.replace(/\u0001(\d+)\u0002/g,(_,n)=>keep[n]);
 return h}
// every internal link on an Arabic page goes to the Arabic page
export const arLinks=(h,paths)=>h.replace(/href="(\/(?!ar(?:["/?#]))[^"#?]*)(?!"[^>]*hreflang="en")/g,(m,u)=>paths.has('/ar'+(u==='/'?'':u))?`href="/ar${u==='/'?'':u}`:m);
export function autoPages(pages,arPages){const have=new Set(arPages.map(p=>p.path));
 return pages.filter(p=>!have.has('/ar'+(p.path==='/'?'':p.path))).map(p=>({path:'/ar'+p.path,title:word(p.title,p.path),desc:word(p.desc,p.path),body:toArabic(p.body,p.path),auto:1}))}
export const checkArabic=()=>{if(miss.size)throw Error(`${miss.size} English texts have no Arabic in src/ar-text.mjs:\n`+[...miss].map(([k,a])=>`${a}: ${k}`).join('\n'))};
