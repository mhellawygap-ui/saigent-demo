// One order and one set of backgrounds for both homepages. Each page passes the same keys; a missing key stops the build.
// Only the videos sit in a different place: before the Academy in English, after "control" in Arabic.
const ORDER=['hero','logos','screens','strip','flow','message','score','control','videosAr','sectors','reviews','markets','pricing','videosEn','academy','partners','talk','end'];
export const home=(l,s)=>ORDER.flatMap(k=>{const v=/^videos/.test(k);if(v&&k!==(l==='ar'?'videosAr':'videosEn'))return[];const x=s[v?'videos':k];if(!x)throw Error(`homepage ${l}: section ${k} is missing`);return[x]}).join('\n');
