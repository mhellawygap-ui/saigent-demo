// finds whole <div class="name …"> blocks, nested divs included
export function blocks(html,cls){const out=[];let i=0;while((i=html.indexOf(`<div class="${cls}`,i))>=0){const nx=html[i+12+cls.length];if(nx!=='"'&&nx!==' '){i++;continue}let d=0,re=/<div\b|<\/div>/g,m;re.lastIndex=i;while(m=re.exec(html)){d+=m[0]==='</div>'?-1:1;if(!d)break}const e=m.index+6;out.push([i,e]);i=e}return out}
export const swap=(html,cls,f)=>{let o='',p=0;blocks(html,cls).forEach(([a,b],n)=>{o+=html.slice(p,a)+f(html.slice(a,b),n);p=b});return o+html.slice(p)};
