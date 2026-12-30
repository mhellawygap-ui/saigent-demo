import fs from 'node:fs';import sharp from 'sharp';import ExcelJS from 'exceljs';
import {VOICES,voices} from './src/reviews.mjs';import {writeKb} from './src/kb.mjs';import {ic} from './src/lib.mjs';
import {P,used} from './src/lib.mjs';import {pages} from './src/pages.mjs';import {arPages as handMade} from './src/ar.mjs';
const arPages=handMade.filter(p=>['/ar','/ar/platform'].includes(p.path)); // these two are written by hand; every other Arabic page is built from its English page
import {layout} from './src/layout.mjs';import {autoPages,arLinks,checkArabic} from './src/ar-auto.mjs';
import {createHash} from 'node:crypto';import {BRAIN} from './src/brain.mjs';
const ver=fs_=>{const h=createHash('md5');for(const f of fs_)h.update(fs.readFileSync(f));return h.digest('hex').slice(0,8)};
import {ctas} from './src/cta.mjs';
const D='dist',all=[...pages,...arPages,...autoPages(pages,arPages)];for(const p of all)p.body=ctas(p);
fs.rmSync(D,{recursive:true,force:true});for(const d of ['img','fonts','downloads','rabeh'])fs.mkdirSync(`${D}/${d}`,{recursive:true});
const paths=new Set(all.map(p=>p.path));
for(const p of all){const f=p.path==='/'?'/index':p.path,o=`${D}${f}.html`;fs.mkdirSync(o.replace(/\/[^/]*$/,''),{recursive:true});const h=layout(p,paths);fs.writeFileSync(o,p.path==='/ar'||p.path.startsWith('/ar/')?arLinks(h,paths):h)}
checkArabic();for(const p of pages)if(!paths.has('/ar'+(p.path==='/'?'':p.path)))throw Error('No Arabic page for '+p.path);
for(const f of ['site.css','site.js','favicon.svg'])fs.copyFileSync('src/'+f,`${D}/${f}`);
// names that belong to motion.css alone; if site.css or the pages start using one for something else, stop
for(const k of ['motion','seen','hid','crt','pill','dot','cm','ha','arw','spk','dr','zoom'])if(new RegExp('\\.'+k+'\\b(?!-)').test(fs.readFileSync('src/site.css','utf8')))throw Error('Class name used twice: '+k);
fs.appendFileSync(D+'/site.css',fs.readFileSync('src/motion.css'));fs.appendFileSync(D+'/site.js','\n'+fs.readFileSync('src/motion.js'));
// Rabeh: chat script, styles and ten poses
writeKb(pages,all.slice(pages.length));used.add('hero');
fs.copyFileSync('src/rabeh.css',D+'/rabeh.css');
fs.writeFileSync(D+'/rabeh.js',fs.readFileSync('src/rabeh.js','utf8').replace('__LIVE__',()=>fs.readFileSync('src/rabeh-live.js','utf8').replace('__EYES__','{smile:[[469,314,22.5,15,0],[555.5,311,16.5,14,0]],surprised:[[483,317.5,22.5,19,0],[562.5,308.5,15,17,0]],thinking:[[487,321,21.5,16,-14],[568.5,298,14,15,-10]],wink:[0,[565,310,17,14,-5]],confident:[[484,307.5,22,15,0],[560.5,304,15.5,14,0]],excited:[[491,305,21.5,16,-12],[563.5,287,13,15,-8]],focused:[[494,308.5,21.5,16,0],[566.5,305,12,16,0]],working:[[467,329,21.5,15,6],[541,332.5,11,16,6]],idea:[[402.5,307.5,21,15.5,0],[478,303.5,14.5,15,0]],laugh:[0,0]}')).replace('__BRAIN__',()=>JSON.stringify(BRAIN)).replaceAll('__V__',ver(fs.readdirSync('src/art/rabeh').map(f=>'src/art/rabeh/'+f).concat(fs.readdirSync('src/art/rabeh-live').map(f=>'src/art/rabeh-live/'+f)))).replace('__PATHS__',()=>JSON.stringify([...paths])).replace('__ICONS__',()=>JSON.stringify({x:ic('x'),send:ic('send-horizontal'),stop:ic('square'),wide:ic('maximize-2'),small:ic('minimize-2'),clear:ic('rotate-ccw'),arrow:ic('arrow-right')})));
fs.mkdirSync(D+'/rabeh/live');
for(const f of fs.readdirSync('src/art/rabeh-live'))await sharp('src/art/rabeh-live/'+f).webp({quality:90}).toFile(`${D}/rabeh/live/${f.replace('png','webp')}`);
for(const f of fs.readdirSync('src/art/rabeh'))await sharp('src/art/rabeh/'+f).webp({quality:90}).toFile(`${D}/rabeh/${f.replace('png','webp')}`);
await sharp('src/art/rabeh/smile.png').extract({left:256,top:88,width:424,height:424}).webp({quality:92}).toFile(D+'/rabeh/face.webp');
// homepage illustration: the supplied artwork, uncropped, at its own size
fs.mkdirSync(D+'/img/hero',{recursive:true});for(const f of fs.readdirSync('src/art/hero').filter(f=>f.endsWith('.png')))await sharp('src/art/hero/'+f).webp({quality:90,alphaQuality:100,smartSubsample:true}).toFile(`${D}/img/hero/${f.replace('png','webp')}`);
await sharp('src/art/hero.png').webp({quality:92,alphaQuality:100,smartSubsample:true}).toFile(D+'/img/hero-art.webp');
fs.mkdirSync(D+'/img/mono',{recursive:true});for(const f of fs.readdirSync('src/art/mono'))await sharp('src/art/mono/'+f).webp({quality:94}).toFile(`${D}/img/mono/${f.replace('png','webp')}`);
fs.mkdirSync(D+'/img/logos',{recursive:true});for(const f of fs.readdirSync('src/art/logos'))await sharp('src/art/logos/'+f).webp({quality:94}).toFile(`${D}/img/logos/${f.replace('png','webp')}`);
if(voices()){fs.mkdirSync(D+'/img/voices',{recursive:true});for(const v of VOICES.filter(v=>voices().includes('/'+v.id+'.webp')))await sharp(`src/art/voices/${v.id}.jpg`).webp({quality:90}).toFile(`${D}/img/voices/${v.id}.webp`)}
if(fs.existsSync('src/art/reviews')){fs.mkdirSync(D+'/img/reviews',{recursive:true});for(const f of fs.readdirSync('src/art/reviews'))fs.copyFileSync('src/art/reviews/'+f,`${D}/img/reviews/${f}`)}
// product videos and posters
fs.mkdirSync(D+'/video',{recursive:true});for(const f of fs.readdirSync('src/video'))f.endsWith('.mp4')?fs.copyFileSync('src/video/'+f,`${D}/video/${f}`):await sharp('src/video/'+f).webp({quality:84}).toFile(`${D}/video/${f.replace('jpg','webp')}`);
// official logo, rendered from vector at the original proportions
for(const z of [32,180,512])await sharp('src/art/mark.png').resize(z,z).png().toFile(`${D}/icon-${z}.png`);
await sharp('src/art/logo.png').resize({width:720}).webp({quality:90}).toFile(D+'/logo.webp');await sharp('src/art/logo-white.png').resize({width:720}).webp({quality:90}).toFile(D+'/logo-white.webp');
// keep crawlers out until management approves indexing
fs.writeFileSync(D+'/robots.txt','User-agent: *\nDisallow: /\n');
const F='node_modules/@fontsource-variable/';
for(const[a,b]of[['manrope/files/manrope-latin-wght-normal','manrope'],['inter/files/inter-latin-wght-normal','inter'],['cairo/files/cairo-arabic-wght-normal','cairo-ar']])fs.copyFileSync(F+a+'.woff2',`${D}/fonts/${b}.woff2`);
// photographs: Pexels licence, resized and compressed here
const C=process.env.VERCEL?'/tmp/px':'.cache';fs.mkdirSync(C,{recursive:true});
const q=[...used];await Promise.all(Array.from({length:6},async()=>{for(let k;k=q.pop();){const id=P[k][0],f=typeof id==='string'?'src/art/photos/'+id:`${C}/${id}.jpg`; // a file name means a supplied picture, a number means Pexels
  for(let t=0;!fs.existsSync(f);t++){const r=await fetch(`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1800`,{headers:{'user-agent':'Mozilla/5.0'}});if(r.ok)fs.writeFileSync(f,Buffer.from(await r.arrayBuffer()));else if(t>3)throw Error(`photo ${k} ${r.status}`);else await new Promise(s=>setTimeout(s,900*(t+1)))}
  for(const w of [1440,720])await sharp(f).resize({width:w}).webp({quality:76}).toFile(`${D}/img/${k}-${w}.webp`)}}));
await sharp(`${C}/${P.team1[0]}.jpg`).resize(1200,630,{fit:'cover'}).jpeg({quality:80}).toFile(D+'/share.jpg');
// Academy workbooks
const {books}=await import('./src/books.mjs');
for(const b of books){const wb=new ExcelJS.Workbook();for(const s of b.sheets){const ws=wb.addWorksheet(s.name,{views:[{showGridLines:false}]});ws.columns=s.cols.map(w=>({width:w}));
  ws.addRow([b.title]).font={name:'Arial',size:16,bold:true,color:{argb:'FF0A2254'}};ws.addRow([s.note]).font={name:'Arial',size:10,color:{argb:'FF667085'}};ws.addRow([]);
  s.rows.forEach((r,i)=>{const x=ws.addRow(r.map(c=>typeof c==='string'&&c[0]==='='?{formula:c.slice(1),result:s.res?.[c]}:c));x.alignment={wrapText:true,vertical:'top'};x.eachCell(c=>{c.font={name:'Arial',size:11,bold:!i,color:{argb:i?'FF0A2254':'FFFFFFFF'}};c.border={bottom:{style:'thin',color:{argb:'FFDBE5F0'}}};if(!i)c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF0A2254'}}});
    if(i)(s.inputs||[]).forEach(c=>{const z=x.getCell(c);if(!(z.value&&z.value.formula))z.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFEEF5FB'}}})})}
  await wb.xlsx.writeFile(`${D}/downloads/${b.file}.xlsx`)}
// fail the build on any broken internal link
let bad=[];for(const p of all){const h=fs.readFileSync(`${D}${p.path==='/'?'/index':p.path}.html`,'utf8');for(const[,u]of h.matchAll(/(?:href|src)="(\/[^"#?]*)/g))if(!paths.has(u)&&!fs.existsSync(D+u))bad.push(p.path+' -> '+u)}
if(bad.length)throw Error('Broken links:\n'+[...new Set(bad)].join('\n'));
console.log(`${all.length} pages, ${used.size} photographs, links OK`);
// pictures are cached for a month, so each one carries its own version: a changed picture is a new address and nobody sees the old one
{const seen={},walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(d+'/'+e.name):[d+'/'+e.name]);
for(const f of walk(D).filter(f=>f.endsWith('.html'))){const t=fs.readFileSync(f,'utf8'),n=t.replace(/\/(?:img|video|rabeh)\/[\w\/.-]+\.(?:webp|jpg|png)(?!\?)|\/(?:site|rabeh)\.(?:css|js)(?!\?)/g,u=>fs.existsSync(D+u)?u+'?v='+(seen[u]??=ver([D+u])):u);if(n!==t)fs.writeFileSync(f,n)}}
// the language button must open the same page in the other language
for(const p of pages){const b=p.path==='/'?'':p.path,sw=(f,l)=>[...fs.readFileSync(D+f+'.html','utf8').matchAll(new RegExp(`href="([^"]*)" lang="${l}" hreflang`,'g'))].map(m=>m[1]);
 for(const[f,l,to]of[['/ar'+b,'en',p.path],[b||'/index','ar','/ar'+b]]){const x=sw(f,l);if(x.length<2||x.some(u=>u!==to))throw Error(`Language button on ${f} opens ${x} instead of ${to}`)}}
// both languages must lead to the same places: every link inside an English page must exist inside its Arabic page
{const links=p=>new Set([...fs.readFileSync(`${D}${p}.html`,'utf8').split('<main')[1].split('</main>')[0].matchAll(/href="(\/[^"#?]*)/g)].map(m=>m[1])),lost=[];
for(const p of pages){const a=links(p.path==='/'?'/ar':'/ar'+p.path);for(const u of links(p.path==='/'?'/index':p.path))if(paths.has(u)&&!a.has('/ar'+(u==='/'?'':u)))lost.push((p.path==='/'?'':p.path)+' -> '+u)}
if(lost.length)throw Error('Links missing from the Arabic pages:\n/ar'+lost.join('\n/ar'))}
for(const b of BRAIN)for(const[u]of[...(b[4]||[]),...(b[5]||[])])if(!paths.has(u.split('?')[0]))throw Error('Rabeh links to a missing page: '+u);
