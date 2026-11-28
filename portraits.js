// Direct original HD CDN artwork. CORE references follow the published faction/card order.
window.portraitUrls = {};
const base='https://cdn.alteredcore.org/illustrations_hd/';
const factions={Axiom:'AX',Bravos:'BR',Lyra:'LY',Muna:'MU',Ordis:'OR',Yzmir:'YZ'};
function url(ref){return base+ref.split('_')[1]+'/'+ref+'_FRAMELESS_T1.jpg'}
for(const [f,code] of Object.entries(factions))for(let i=0;i<3;i++)portraitUrls[f+i]=url('ALT_CORE_B_'+code+'_0'+(i+1)+'_C');
portraitUrls.Ordis3=url('ALT_CYCLONE_B_OR_65_C');
async function loadPortraits(heroes){
 const checks=await Promise.all(heroes.map(h=>new Promise(resolve=>{const src=portraitUrls[h.id];if(!src)return resolve(false);const im=new Image();im.onload=()=>resolve(true);im.onerror=()=>{delete portraitUrls[h.id];resolve(false)};im.src=src;})));
 return checks.filter(Boolean).length;
}
