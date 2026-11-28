// Only original Altered Core HD artwork URLs. Explicit overrides can be added here.
window.portraitUrls = {};
const EXPLORER = 'https://cdn.alteredcore.org/explorer.php?dir=illustrations_hd';
const API = 'https://cards.alteredcore.org/api/cards';
const normalize = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
function artworkUrls(value, out=[]){
  if(typeof value==='string'){try{const u=new URL(value);if(u.origin==='https://cdn.alteredcore.org'&&u.pathname.includes('/illustrations_hd/')&&/\.(webp|png|jpe?g)$/i.test(u.pathname))out.push(u.href)}catch{}}
  else if(value&&typeof value==='object')Object.values(value).forEach(v=>artworkUrls(v,out));
  return out;
}
async function loadPortraits(heroes){
  // Read only exact artwork URLs published by the database; never guess filenames.
  let links=[];
  try{const r=await fetch(EXPLORER,{signal:AbortSignal.timeout(8000)});if(r.ok){const d=new DOMParser().parseFromString(await r.text(),'text/html');links=[...d.querySelectorAll('a[href]')].map(a=>{try{return new URL(a.getAttribute('href'),EXPLORER).href}catch{return ''}}).flatMap(u=>artworkUrls(u));}}catch{}
  for(const h of heroes){const match=links.find(u=>normalize(decodeURIComponent(u)).includes(normalize(h.name)));if(match&&!portraitUrls[h.id])portraitUrls[h.id]=match}
  const missing=heroes.filter(h=>!portraitUrls[h.id]);
  // Use the documented name search to identify references, then match the HD listing.
  for(let i=0;i<missing.length;i+=6)await Promise.all(missing.slice(i,i+6).map(async h=>{
    try{const r=await fetch(API+'?name='+encodeURIComponent(h.name),{headers:{Accept:'application/json'},signal:AbortSignal.timeout(6000)});if(!r.ok)return;const data=await r.json();const cards=data.member||data['hydra:member']||[];for(const c of cards){const name=c.name?.en||c.cardGroup?.name?.en||c.name;if(typeof name==='string'&&normalize(name)!==normalize(h.name))continue;const direct=artworkUrls(c)[0];const reference=typeof c.reference==='string'?c.reference:'';const match=reference&&links.find(u=>decodeURIComponent(u).includes(reference));if(direct||match){portraitUrls[h.id]=direct||match;break}}}catch{}
  }));
  return Object.keys(portraitUrls).length;
}
