// Direct original HD CDN artwork. CORE references follow the published faction/card order.
window.portraitUrls = {};
const base='https://cdn.alteredcore.org/illustrations_hd/';
const factions={Axiom:'AX',Bravos:'BR',Lyra:'LY',Muna:'MU',Ordis:'OR',Yzmir:'YZ'};
function url(ref){return base+ref.split('_')[1]+'/'+ref+'_FRAMELESS_T1.jpg'}
for(const [f,code] of Object.entries(factions))for(let i=0;i<3;i++)portraitUrls[f+i]=url('ALT_CORE_B_'+code+'_0'+(i+1)+'_C');
// Later sets: candidate references inferred from the four supplied CDN examples.
for(const [f,code] of Object.entries(factions)){
 portraitUrls[f+3]=url('ALT_CYCLONE_B_'+code+'_65_C');
 portraitUrls[f+4]=url('ALT_DUSTER_B_'+code+'_85_C');
}
for(const f of ['Axiom','Bravos'])portraitUrls[f+5]=url('ALT_FUGUE_B_'+factions[f]+'_130_C');
for(const f of ['Lyra','Muna','Ordis','Yzmir'])portraitUrls[f+5]=url('ALT_EOLE_B_'+factions[f]+'_105_C');
async function loadPortraits(heroes){
 const checks=await Promise.all(heroes.map(h=>new Promise(resolve=>{const src=portraitUrls[h.id];if(!src)return resolve(false);const im=new Image();im.onload=()=>resolve(true);im.onerror=()=>{delete portraitUrls[h.id];resolve(false)};im.src=src;})));
 return checks.filter(Boolean).length;
}

// Roots of Corruption heroes (EOLE), and the earlier ALIZE hero wave.
for(const f of ['Bravos','Lyra','Yzmir'])portraitUrls[f+4]=url('ALT_EOLE_B_'+factions[f]+'_105_C');
// Neverending Journey heroes use FUGUE, including Zoe and Gray.
for(const f of ['Lyra','Muna','Ordis','Yzmir'])portraitUrls[f+5]=url('ALT_FUGUE_B_'+factions[f]+'_130_C');

// Correct swapped CORE portraits for Gulrang and Waru.
portraitUrls.Ordis1=url('ALT_CORE_B_OR_03_C');
portraitUrls.Ordis2=url('ALT_CORE_B_OR_02_C');

// Correct swapped CORE portraits for Subhash and Treyst.
portraitUrls.Axiom1=url('ALT_CORE_B_AX_03_C');
portraitUrls.Axiom2=url('ALT_CORE_B_AX_02_C');

// Correct swapped CORE portraits for Afanas and Lindiwe.
portraitUrls.Yzmir1=url('ALT_CORE_B_YZ_03_C');
portraitUrls.Yzmir2=url('ALT_CORE_B_YZ_02_C');
