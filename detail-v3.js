const DATA=window.FITS_DATA, CATALOG=window.FITS_CATALOG_IMAGES||{}, SWAPS=window.FITS_SWAPS, LAYERS=window.FITS_WINTER_LAYERS;
function safe(key,fallback){try{const raw=(window.fitsCollectionLocal||localStorage).getItem(key);return raw?JSON.parse(raw):fallback}catch(e){return fallback}}
const esc=s=>String(s).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
const q=new URLSearchParams(location.search),piece=id=>DATA.pieces.find(p=>p.id===id),look=id=>DATA.looks.find(l=>l.id===id),family=id=>DATA.families.find(f=>f.id===id);
const requestedId=q.get('look'),requested=look(DATA.lookAliases?.[requestedId]||requestedId);
const taste=window.FITS_TODAY;
const everyday=window.FITS_COLLECTION==='women'||safe('fitsTravelV1',{}).mode!=='travel';
const fitOccasion=()=>{
  const value=q.get('occasion'), remembered=safe('fitsOccasionV5',null),allowed=['Office','Weekend','Dinner','Travel','All'];
  if(allowed.includes(value)&&value!=='All')return value;
  if(remembered?.date===todayKey()&&allowed.includes(remembered.value)&&remembered.value!=='All')return remembered.value;
  const badges=(active.badges||[]).filter(b=>b!=='All'&&allowed.includes(b)),d=new Date().getDay();
  const defaultOccasion=d===0||d===6?'Weekend':'Office';
  return badges.includes(defaultOccasion)?defaultOccasion:badges.length===1?badges[0]:null;
};
const requestedFamily=q.get('family');
const fam=(requested&&family(requested.family))||family(DATA.familyAliases?.[requestedFamily]||requestedFamily)||DATA.families[0];
const requestedVariants=window.FITS_COLLECTION!=='women'&&requested
  ?[...new Set((q.get('winterVariants')||'').split(',').slice(0,100))].filter(id=>look(id)):[];
let wardrobe=safe('fitsWardrobe',{}),wear=safe('fitsWearHistory',{}),saved=safe('fitsSavedVariants',{}),hidden=new Set(safe('fitsHiddenLooks',[]));
const winterVariants=requestedVariants.includes(requested?.id)?requestedVariants.filter(id=>!hidden.has(id)||id===requested.id):[];
const looks=(winterVariants.length?winterVariants:fam.looks).map(look).filter(Boolean);
let active=requested||look(fam.hero)||looks[0];
const legacyFeedback=safe('fitsLookFeedback',{});let migratedFeedback=false;
Object.entries(legacyFeedback).forEach(([id,value])=>{if(value==='like'&&!saved[id]){saved[id]=true;migratedFeedback=true}if(value==='dislike'&&!hidden.has(id)){hidden.add(id);migratedFeedback=true}});
if(migratedFeedback){(window.fitsCollectionLocal||localStorage).setItem('fitsSavedVariants',JSON.stringify(saved));(window.fitsCollectionLocal||localStorage).setItem('fitsHiddenLooks',JSON.stringify([...hidden]))}
DATA.pieces.forEach(p=>{if(!wardrobe[p.id])wardrobe[p.id]=p.status==='owned'?'owned':'missing';if(wardrobe[p.id]!=='owned')wardrobe[p.id]='missing'});(window.fitsCollectionLocal||localStorage).setItem('fitsWardrobe',JSON.stringify(wardrobe));
function isOwned(id){return wardrobe[id]==='owned'}
function icon(c){if(c===0)return'☀️';if(c<=2)return'🌤️';if(c===3)return'☁️';if(c===45||c===48)return'🌫️';if((c>=51&&c<=67)||(c>=80&&c<=82))return'🌧️';if(c>=71&&c<=86)return'❄️';if(c>=95)return'⛈️';return'☁️'}
function currentWeather(){const w=safe('fitsWeatherHome',null);return w&&Date.now()-w.ts<3600000?w:null}
function fit(w){if(!w)return{level:'neutral',label:'Weather pending',reason:'Enable weather on Looks for live suggestions.'};const items=active.pieces.map(id=>piece(id)).filter(Boolean),names=items.map(p=>p.name.toLowerCase()).join(' '),t=Math.round(w.temp),rain=w.currentRain||w.maxRain>=40,outer=/blazer|jacket|vest|coat|overshirt|bomber|sweater|cardigan/.test(names),outerPiece=items.find(p=>/blazer|jacket|coat|overshirt|bomber/i.test(p.name)),dress=/loafer|derbies|dress shoe/.test(names),sneakers=/sneaker/.test(names);if(t>=25&&outer)return{level:'caution',label:'Might feel warm',reason:'The extra layer may feel heavy.'};if(t<=12&&outerPiece)return{level:'good',label:'Good for cooler weather',reason:`The ${outerPiece.name.toLowerCase()} already provides the outer layer.`};if(t<=12&&!outer)return{level:'caution',label:'Could feel cool',reason:'Consider a light layer.'};if(rain&&dress&&!sneakers)return{level:'caution',label:'Weather note',reason:'Rain may make dress shoes less practical.'};if(t>=22&&!outer)return{level:'good',label:'Great today',reason:'Lighter pieces suit the temperature.'};if(rain&&sneakers)return{level:'good',label:'Good today',reason:'Sneakers are easier if rain shows up.'};return{level:'neutral',label:'Could work',reason:'Weather should not be a major issue.'}}
function hourLabel(iso){return new Date(iso).toLocaleTimeString('en-CA', {hour:'numeric'}).replace(' ','').toLowerCase()}
function weatherHTML(w){if(!w)return`<div class="weather"><div class="weather-note">Weather unavailable · enable location on Looks for live suggestions.</div></div>`;let hs=(w.hours||[]).slice(0,4);if(!hs.length)hs=[{time:new Date().toISOString(),temp:w.temp,rain:w.maxRain||0,code:w.code||2}];return`<div class="weather"><div class="weather-row">${hs.map((h,i)=>`<div class="wx"><div class="t">${i===0?'Now':hourLabel(h.time)}</div><div class="ico">${icon(h.code||2)}</div><div class="deg">${Math.round(h.temp)}°</div></div>`).join('')}</div><div class="weather-note">${fit(w).reason}</div></div>`}
function lookHeading(){
  const parts=String(active.name||fam.name||'Look').split(/\s+\+\s+/).map(x=>x.trim()).filter(Boolean);
  if(parts.length>1)return{title:parts[0],subtitle:parts.slice(1).join(' · ')};
  const items=(active.pieces||[]).map(piece).filter(p=>p&&p.category!=='Accessory');
  return{title:parts[0]||items[0]?.name||'Look',subtitle:items.slice(1).map(p=>p.name).join(' · ')};
}
// Belts and other accessories are left out, so a look that only drops the belt still reads as a swap.
function diff(v){if(v.id===looks[0].id)return'Base look';const base=looks[0],worn=id=>piece(id)&&piece(id).category!=='Accessory',add=v.pieces.filter(x=>worn(x)&&!base.pieces.includes(x)).map(x=>piece(x).name),rem=base.pieces.filter(x=>worn(x)&&!v.pieces.includes(x)).map(x=>piece(x).name);if(add.length===1&&rem.length===1)return`${rem[0]} → ${add[0]}`;if(add.length===1)return`Add ${add[0]}`;return v.name}
function count(){return(wear[active.id]||[]).length}function last(){const h=wear[active.id]||[];return h.length?new Date(h[h.length-1]+'T12:00:00').toLocaleDateString('en-CA',{month:'short',day:'numeric'}):'Never'}
const todayKey=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
let pendingWearReplacement=null,pendingRecentWear=false;
function saveWear(){(window.fitsCollectionLocal||localStorage).setItem('fitsWearHistory',JSON.stringify(wear));if(everyday)taste?.record(todayKey(),(wear[active.id]||[]).includes(todayKey())?active.id:null,fitOccasion())}
window.wearToday=function(confirmed=false){const d=todayKey(),history=wear[active.id]||[],i=history.indexOf(d);if(i>=0){history.splice(i,1);if(!history.length)delete wear[active.id];else wear[active.id]=history;saveWear();render();return}const previous=Object.keys(wear).find(id=>id!==active.id&&(wear[id]||[]).includes(d));const recent=taste?.lastUse(history,d);if(everyday&&!confirmed&&recent?.days>=1&&recent.days<=21){pendingRecentWear=true;pendingWearReplacement=previous||null;render();return}if(previous){pendingWearReplacement=previous;render();return}history.push(d);wear[active.id]=history.sort();saveWear();render()};
window.cancelWearReplacement=function(){pendingRecentWear=false;pendingWearReplacement=null;render()};
window.confirmRecentWear=function(){pendingRecentWear=false;if(pendingWearReplacement)replaceWearToday();else wearToday(true)};
window.replaceWearToday=function(){const d=todayKey();Object.keys(wear).forEach(id=>{wear[id]=(wear[id]||[]).filter(x=>x!==d);if(!wear[id].length)delete wear[id]});wear[active.id]=[...(wear[active.id]||[]),d].filter((x,i,a)=>a.indexOf(x)===i).sort();pendingWearReplacement=null;saveWear();render()};window.toggleSaved=function(){saved[active.id]=!saved[active.id];(window.fitsCollectionLocal||localStorage).setItem('fitsSavedVariants',JSON.stringify(saved));render()};window.findItem=function(id){if(!piece(id))return;location.href=`piece.html?id=${encodeURIComponent(id)}#shop`};
window.toggleHidden=function(){hidden.has(active.id)?hidden.delete(active.id):hidden.add(active.id);(window.fitsCollectionLocal||localStorage).setItem('fitsHiddenLooks',JSON.stringify([...hidden]));render()};
window.openWardrobePiece=function(id){location.href=`piece.html?id=${encodeURIComponent(id)}`};

// Winter layering: a look that already has a winter coat, or a warm base look the user can add one of their coats to.
const layerMode=!everyday&&LAYERS?(LAYERS.hasWinterCoat(active)?'included':LAYERS.canLayer(active)?'add':''):'';
const requestedCoat=piece(q.get('coat'));
let useRequestedCoat=!!(requestedCoat&&LAYERS?.isWinterCoat(requestedCoat)&&LAYERS.owned(requestedCoat));
function activeCoat(){
  return layerMode==='add'?(useRequestedCoat?requestedCoat:LAYERS.selected(active)):null;
}
function variantHref(variant){
  const params=new URLSearchParams({family:variant.family||fam.id,look:variant.id});
  if(q.has('occasion'))params.set('occasion',q.get('occasion'));
  if(winterVariants.length>1)params.set('winterVariants',winterVariants.join(','));
  const coat=activeCoat();
  if(coat&&LAYERS.canLayer(variant))params.set('coat',coat.id);
  return `detail.html?${params}`;
}
window.chooseWinterLayer=function(id){
  useRequestedCoat=false;
  LAYERS.choose(active.id,id||null);
};
window.addEventListener('fits:winter-layer-changed',()=>render());
function seasonBadges(){
  if(everyday)return (active.climate?.seasons||[]).map(s=>`<span class="status season-status" data-season="${s==='Winter'?'Cold':s==='Transition'?'Transitional':esc(s)}">${esc(s)}</span>`).join('');
  const layered=activeCoat(),badges=(active.seasons||[]).map(s=>({season:s,layered:false,label:s==='Cold'?(active.winterLayerable?(layered?'Winter · layered':'Winter · add coat'):'Winter'):(s==='Transitional'?'Transition':s)}));
  if(layerMode){let cold=badges.find(b=>b.season==='Cold');if(!cold){cold={season:'Cold'};badges.unshift(cold)}
    Object.assign(cold,layerMode==='included'?{layered:true,label:'Winter · coat included'}:{layered:!!layered,label:layered?'Winter · layered':'Winter · add coat'})}
  return badges.map(b=>`<span class="status season-status${b.layered?' layered-season-status':''}" data-season="${b.season}">${b.label}</span>`).join('');
}
function coatCard(p,chosen){const src=CATALOG[p.id];return `<button class="coat-option ${chosen?'selected':''}" type="button" onclick="chooseWinterLayer('${esc(p.id)}')" aria-pressed="${chosen}">${src?`<span class="coat-photo"><img src="${esc(src)}" alt="${esc(p.name)}"></span>`:'<span class="coat-photo empty">Coat</span>'}<span class="coat-copy"><b>${esc(p.name)}</b><small>${chosen?'Added · winter ready':'Tap to add'}</small></span><span class="coat-check">${chosen?'✓':'+'}</span></button>`}
function winterPanelHTML(){
  if(layerMode!=='add')return'';const selected=activeCoat(),options=LAYERS.ownedCoats().map(p=>coatCard(p,selected?.id===p.id)).join('');
  return`<section class="winter-layer-panel${selected?' is-layered':''}"><div class="winter-layer-head"><div><span>${selected?'WINTER VERSION':'MAKE IT WINTER'}</span><h2>${selected?'Coat added':'Add a coat'}</h2></div>${selected?'<button type="button" onclick="chooseWinterLayer(null)">Remove</button>':''}</div><p>${selected?`${esc(active.name)} + ${esc(selected.name)}`:'Keep this base look and add one of your coats. It stays one look, with a warmer version.'}</p>${options?`<div class="coat-options">${options}</div>`:`<a class="set-coats" href="wardrobe.html">Choose your coats in Wardrobe →</a>`}</section>`;
}

// Approved wardrobe links apply to every look unless skipped here.
window.skipClosetSwap=(originalId,replacementId)=>{
  SWAPS.remove(active.id,originalId);
  SWAPS.reject(active.id,originalId,replacementId);
  render();
};
window.restoreClosetSwaps=originalId=>{SWAPS.clearRejected(active.id,originalId);render()};
function swapState(){
  const w=safe('fitsWardrobe',{}),swaps=safe('fitsClosetSwaps',{}),rejected=safe('fitsRejectedSwaps',{});
  const result=SWAPS?SWAPS.resolve(active,w,swaps):{missing:active.pieces.filter(id=>!isOwned(id)),replacements:[]};
  const replacements=new Map(result.replacements.map(({original,replacement})=>[original.id,replacement])),travelShoes=new Set();
  let missing=result.missing;
  if(!everyday&&window.FITS_V5){
    const V=window.FITS_V5,t=V.travel(),entry=V.bestTravelEntry(active.id,t,V.state()),ids=new Set(V.suitcaseIds(t));
    if(entry&&entry.ids.every(id=>ids.has(id))){
      for(const x of entry.shoeSwaps||[]){replacements.set(x.original,piece(x.replacement));travelShoes.add(x.original)}
      missing=missing.filter(id=>!travelShoes.has(id));
    }
  }
  return {w,swaps,rejected,missing,replacements,travelShoes};
}
function swapBox(id,st){
  const replacement=st.replacements.get(id);
  if(replacement&&st.travelShoes?.has(id))return `<div class="closet-swap accepted"><span>Wear from your suitcase</span><strong>${esc(replacement.name)}</strong><small>Compatible footwear · original photo shown</small></div>`;
  if(replacement)return `<div class="closet-swap accepted"><span>Using your linked item</span><strong>${esc(replacement.name)}</strong><button type="button" onclick="event.stopPropagation();skipClosetSwap('${id}','${replacement.id}')">Skip this swap</button></div>`;
  if(!isOwned(id)&&st.rejected[active.id]?.[id]?.length)return `<div class="closet-swap"><button type="button" onclick="event.stopPropagation();restoreClosetSwaps('${id}')">Allow swaps again</button></div>`;
  return '';
}

// Readiness banner: is this exact variant wearable, or is another variant in the family?
function shortVariant(v){const add=(v.pieces||[]).filter(x=>!(active.pieces||[]).includes(x)).map(x=>piece(x)?.name).filter(Boolean),rem=(active.pieces||[]).filter(x=>!(v.pieces||[]).includes(x)).map(x=>piece(x)?.name).filter(Boolean);if(add.length===1&&rem.length===1)return`${rem[0]} → ${add[0]}`;return v.name}
function readinessHTML(st){
  const missing=l=>SWAPS?SWAPS.missing(l,st.w,st.swaps):(l.pieces||[]).filter(id=>st.w[id]!=='owned'),m=st.missing,ready=looks.filter(v=>!missing(v).length&&v.id!==active.id).sort((a,b)=>SWAPS?SWAPS.accepted(a,st.w,st.swaps).length-SWAPS.accepted(b,st.w,st.swaps).length:0);let cls='missing',html='';
  if(!m.length){cls='ready';html=st.travelShoes?.size?`<div><b>✓ Ready with your travel footwear</b><span>Use ${esc([...st.travelShoes].map(id=>st.replacements.get(id)?.name).join(' + '))} from your suitcase. The photo shows the original outfit.</span></div>`:st.replacements.size?`<div><b>✓ Ready with ${st.replacements.size} closet ${st.replacements.size===1?'swap':'swaps'}</b><span>The photo shows the original outfit. See what to wear in its place below.</span></div>`:`<div><b>✓ Ready from your wardrobe</b><span>You own every required piece for this exact variant.</span></div>`}
  else if(ready.length){const alt=ready[0];cls='switch';html=`<div><b>You can wear this family now</b><span>This variant needs ${m.length} ${m.length===1?'piece':'pieces'}, but another saved combination is complete.</span></div><a href="${esc(variantHref(alt))}">Switch · ${shortVariant(alt)} →</a>`}
  else{const names=m.slice(0,2).map(id=>piece(id)?.name||id).join(' + '),more=m.length>2?` + ${m.length-2} more`:'';html=`<div><b>${m.length} ${m.length===1?'piece':'pieces'} away</b><span>${names}${more}</span></div><a href="wardrobe.html?status=missing">See missing wardrobe items →</a>`}
  return`<div class="wardrobe-smart-banner ${cls}">${html}</div>`;
}

const visitToken=q.get('visit');
const visit=(()=>{
  if(!visitToken)return null;
  try{return JSON.parse((window.fitsCollectionSession||sessionStorage).getItem('fitsLookVisit:'+visitToken))}catch(_){return null}
})();
const position=q.has('position')?Number(q.get('position')):-1;
const cards=visit?.cards||[];
const previous=cards[position-1],next=cards[position+1];
function appReferrer(){
  try{
    const url=new URL(document.referrer);
    if(url.origin===location.origin&&url.pathname.startsWith(new URL('.',location.href).pathname))return url.href;
  }catch(_){}
  return null;
}
window.goBack=function(){
  if(history.length>1&&(visit||appReferrer()))history.back();
  else location.replace(visit?.source||'looks.html');
};
function visitHref(href,index){
  const url=new URL(href,location.href);
  if(visit){
    url.searchParams.set('visit',visitToken);
    url.searchParams.set('position',index);
  }
  return url.href;
}
function goToLook(href,index,direction){
  if(!href||document.documentElement.dataset.swipeExit)return;
  document.documentElement.dataset.swipeExit=direction;
  setTimeout(()=>location.replace(visitHref(href,index)),130);
}
function swipeNavHTML(){
  if(cards.length<2)return '';
  if(everyday){
    const arrow=direction=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${direction==='previous'?'m14.5 6.5-5.5 5.5 5.5 5.5':'m9.5 6.5 5.5 5.5-5.5 5.5'}"/></svg>`;
    return `<div class="look-swipe-nav look-swipe-compact" role="group" aria-label="Browse looks"><button type="button" class="swipe-prev" ${previous?'':'disabled'} aria-label="Previous look">${arrow('previous')}</button><small aria-label="Look ${position+1} of ${cards.length}">${position+1} / ${cards.length}</small><button type="button" class="swipe-next" ${next?'':'disabled'} aria-label="Next look">${arrow('next')}</button></div>`;
  }
  return `<div class="look-swipe-nav"><button type="button" class="swipe-prev" ${previous?'':'disabled'} aria-label="Previous look">‹<span>Previous</span></button><small>${position+1} of ${cards.length}</small><button type="button" class="swipe-next" ${next?'':'disabled'} aria-label="Next look"><span>Next</span>›</button></div>`;
}
// Switching variants stays at the same position in the source list.
document.addEventListener('click',event=>{
  if(!visit||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  const link=event.target.closest('.variant, .wardrobe-smart-banner a[href^="detail.html"]');
  if(!link)return;
  event.preventDefault();
  location.replace(visitHref(link.href,position));
});

function bindSwipe(){
  const hero=document.querySelector('.hero');if(!hero)return;
  const prevButton=document.querySelector('.swipe-prev'),nextButton=document.querySelector('.swipe-next');
  if(!prevButton||!nextButton)return;
  prevButton.onclick=()=>goToLook(previous,position-1,'right');
  nextButton.onclick=()=>goToLook(next,position+1,'left');
  let startX=0,startY=0,tracking=false;
  hero.addEventListener('touchstart',e=>{if(e.touches.length!==1)return;startX=e.touches[0].clientX;startY=e.touches[0].clientY;tracking=true;hero.classList.add('is-touching')},{passive:true});
  hero.addEventListener('touchmove',e=>{if(!tracking)return;const dx=e.touches[0].clientX-startX,dy=e.touches[0].clientY-startY;if(Math.abs(dx)>Math.abs(dy)+8){e.preventDefault();hero.style.setProperty('--swipe-x',`${Math.max(-90,Math.min(90,dx))}px`)}},{passive:false});
  hero.addEventListener('touchend',e=>{if(!tracking)return;tracking=false;const t=e.changedTouches[0],dx=t.clientX-startX,dy=t.clientY-startY;hero.classList.remove('is-touching');hero.style.removeProperty('--swipe-x');if(Math.abs(dx)>=58&&Math.abs(dx)>Math.abs(dy)*1.25){if(dx<0&&next)goToLook(next,position+1,'left');else if(dx>0&&previous)goToLook(previous,position-1,'right')}});
}
document.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'&&previous)goToLook(previous,position-1,'right');if(e.key==='ArrowRight'&&next)goToLook(next,position+1,'left')});

window.toggleTodayTaste=function(value){taste.toggle(active.id,value);saved=safe('fitsSavedVariants',{});render();document.querySelector('.today-detail-vote [data-taste="'+value+'"]')?.focus({preventScroll:true})};
function everydayTaste(){
  const value=taste.vote(active.id);
  return `<div class="today-vote-pair today-detail-vote" role="group" aria-label="Look preferences">${['more','less'].map(v=>taste.button(v,"onclick=\"toggleTodayTaste('"+v+"')\"",value,true)).join('')}</div>`;
}
function wearCaption(){
  const lastUse=taste.lastUse(wear[active.id],todayKey());
  return `<p class="fits-wear-line detail-wear-line">${lastUse?'Last worn · '+esc(lastUse.label.toLowerCase()):'Not worn yet'}</p>`;
}
function render(){const w=currentWeather(),f=fit(w),today=todayKey(),worn=(wear[active.id]||[]).includes(today),isHidden=hidden.has(active.id),st=swapState();document.getElementById('root').innerHTML=`<div class="app"><header class="top"><div class="toprow"><button class="iconbtn back-to-looks" type="button" onclick="goBack()" aria-label="Back"><span aria-hidden="true">‹</span> Back</button>${everyday?'':`<button class="iconbtn bookmark" onclick="toggleSaved()" aria-label="${saved[active.id]?'Remove from favorites':'Add to favorites'}">${saved[active.id]?'★':'☆'}</button>`}</div><div class="look-heading"><div class="title">${esc(lookHeading().title)}</div>${lookHeading().subtitle?`<div class="look-subtitle">${esc(lookHeading().subtitle)}</div>`:''}</div>${weatherHTML(w)}</header><main><div class="hero swipe-surface"><img src="${active.image}" alt="${active.name}">${!st.missing.length&&st.replacements.size?'<span class="adapted-look-badge">'+(st.travelShoes?.size?'Travel alternative':'Ready with swap')+'</span>':''}</div>${swipeNavHTML()}${everyday?'':`<div class="statusrow">${seasonBadges()}<span class="status ${f.level}">${f.label}</span>${active.badges.map(x=>`<span class="status">${x}</span>`).join('')}</div>`}${everyday?everydayTaste()+wearCaption():''}${readinessHTML(st)}<div class="actions" aria-label="Look actions"><button class="btn primary" onclick="wearToday()">${everyday?(worn?'✓ Worn today':'I wore this'):(worn?'✓ Worn today':'I’ll wear this')}</button>${everyday?'':`<button class="btn ${saved[active.id]?'saved':''}" onclick="toggleSaved()">${saved[active.id]?'★ Favorited':'☆ Favorite'}</button><button class="btn ${isHidden?'hidden-action':''}" onclick="toggleHidden()">${isHidden?'↩ Show again':'◉ Hide'}</button>`}</div>${winterPanelHTML()}${looks.length>1?`<section class="section"><div class="sectionhead"><h2>Variants</h2><span>${looks.length} versions of this look</span></div><div class="variants">${looks.map(v=>`<a class="variant ${v.id===active.id?'active':''}" href="${esc(variantHref(v))}"><div class="variant-media"><img src="${v.image}" alt="${v.name}"></div><div class="vname">${v.name}</div><div class="vdiff">${diff(v)}</div></a>`).join('')}</div></section>`:''}<section class="section"><div class="sectionhead"><h2>Items in this look</h2><span>tap to open in Wardrobe</span></div><div class="pieces">${active.pieces.map(id=>{const p=piece(id),own=isOwned(id),img=CATALOG[id],swapped=st.replacements.has(id);return`<article class="piece piece-link" data-piece-id="${id}" role="link" tabindex="0" onclick="openWardrobePiece('${id}')" onkeydown="if(event.key==='Enter')openWardrobePiece('${id}')">${img?`<div class="piece-photo"><img src="${img}" alt="${p.name}" loading="lazy"></div>`:`<div class="piece-photo"></div>`}${swapped?'<span class="own-pill swap">SWAPPED</span>':`<span class="own-pill ${own?'':'no'}">${own?'OWNED':'NEED'}</span>`}<strong>${p.name}</strong><small>${p.category} · View in Wardrobe →</small>${!own&&!swapped?`<button class="find-btn" onclick="event.stopPropagation();findItem('${id}')">⌕ Find item to buy →</button>`:''}${swapBox(id,st)}</article>`}).join('')}</div></section><section class="section"><div class="sectionhead"><h2>Rotation</h2><span>this exact look</span></div><div class="wearmeta"><div class="meta"><b>${count()}×</b><span>Worn</span></div><div class="meta"><b>${last()}</b><span>Last worn</span></div></div></section></main><nav class="nav"><a class="active" href="index.html"><b>▦</b>Looks</a><a href="wardrobe.html"><b>◇</b>Wardrobe</a><a href="stats.html"><b>◫</b>Stats</a></nav></div>`;bindSwipe()}
const renderDetail=render;
render=function(){
  renderDetail();
  const worn=(wear[active.id]||[]).includes(todayKey()),primary=document.querySelector('.actions .btn.primary');
  if(primary)primary.textContent=everyday?(worn?'✓ Worn today':'I wore this'):(worn?'✓ Worn today':'I’ll wear this');
  if(pendingRecentWear){
    const used=taste.lastUse(wear[active.id],todayKey()),previous=look(pendingWearReplacement);
    document.querySelector('.app')?.insertAdjacentHTML('beforeend',`<div class="wear-replace-scrim" onclick="cancelWearReplacement()"></div><section class="wear-replace-dialog" role="dialog" aria-modal="true" aria-labelledby="wear-recent-title"><span class="wear-replace-kicker">LAST WORN</span><h2 id="wear-recent-title">You wore this ${esc(used.label.toLowerCase())}</h2><p>Did you wear it again today?${previous?' This replaces the other look logged for today.':''}</p><div><button id="wear-recent-no" type="button" onclick="cancelWearReplacement()">No</button><button class="replace" type="button" onclick="confirmRecentWear()">Yes</button></div></section>`);
    document.getElementById('wear-recent-no')?.focus?.({preventScroll:true});return;
  }
  if(!pendingWearReplacement)return;
  const previous=look(pendingWearReplacement),host=document.querySelector('.app');
  host?.insertAdjacentHTML('beforeend',`<div class="wear-replace-scrim" onclick="cancelWearReplacement()"></div><section class="wear-replace-dialog" role="dialog" aria-modal="true" aria-labelledby="wear-replace-title"><span class="wear-replace-kicker">TODAY'S LOOK</span><h2 id="wear-replace-title">Replace today’s look?</h2><p>${esc(previous?.name||'Another look')} is already active for today. You can keep only one.</p><div><button type="button" onclick="cancelWearReplacement()">Cancel</button><button class="replace" type="button" onclick="replaceWearToday()">Replace</button></div></section>`);
};
render();
