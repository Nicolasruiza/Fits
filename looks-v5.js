/* Fits v5 Looks page (Design 4): weather card with auto season, Ready / Inspiration tabs,
   occasion chips, favorites row, warmer/colder sort, image-only grid, inspiration by distance,
   best next buy, hidden looks view. */
(()=>{
  const V=window.FITS_V5,D=window.FITS_DATA,T=window.FITS_TODAY;
  const root=document.getElementById('root');
  if(!V||!D||!T||!root)return;
  const women=window.FITS_COLLECTION==='women';

  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const params=new URLSearchParams(location.search);
  const previousView=history.state?.looksView;
  const ui={
    tab:previousView?.tab||(window.fitsCollectionSession||sessionStorage).getItem('fitsV5Tab')||(women&&!D.pieces.some(p=>V.owned(p.id,V.state()))?'ideas':'ready'),
    favoritesOnly:V.read('fitsTodayFilterLikedV1',false),
    group:previousView?.group||'all',
    openGroup:previousView?.openGroup||'',
    styleOpen:previousView?.styleOpen||false,
    expanded:previousView?.expanded||{},
    sheet:false,
    view:params.get('view')==='hidden'?'hidden':'main',
    loadingWeather:false,travelPicker:false,travelQuery:'',travelPrefs:false,travelAllSuggestions:false,travelAllReady:false,travelAllNear:false,travelExcluded:false,travelExpanded:{}
  };
  let todayRun=previousView?.todayRun||null,todayContext=null,todayNotice='',todayOptions=false;
  const groupingOptions=[['all','All'],['pants','Pants'],['outer','Outer layer'],['shirts','Shirt type']];
  const sortDir=()=>V.read('fitsWarmthSortV5','warmer')==='colder'?'colder':'warmer';

  /* ---------- Icons ---------- */
  const I={
    stack:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="3" width="13" height="13" rx="2.5"/><path d="M4 8v10.5A2.5 2.5 0 0 0 6.5 21H16"/></svg>',
    layers:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/></svg>',
    tshirt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 4 3 7l2 5 3-1v9h8v-9l3 1 2-5-5-3a4 4 0 0 1-8 0Z"/></svg>',
    down:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg>',
    snow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v20M3.34 7l17.32 10M3.34 17 20.66 7M9 4l3 3 3-3m-6 16 3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M7 19l1-4-4-1M17 5l-1 4 4 1"/></svg>',
    pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    refresh:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/></svg>',
    leaf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.4 5.1-6"/></svg>',
    swap:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4L3 8l4 4M3 8h13a4 4 0 0 1 0 8h-1M17 20l4-4-4-4M21 16H8"/></svg>',
    star:'<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/></svg>',
    eyeOff:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.1A10 10 0 0 1 12 5c6 0 9.5 7 9.5 7a17 17 0 0 1-3 3.8M6.1 6.1C3.6 7.8 2.5 12 2.5 12s3.5 7 9.5 7a9.7 9.7 0 0 0 4.2-1"/></svg>',
    chevron:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
    back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
    office:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/></svg>',
    weekend:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    dinner:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M7 3v8a2 2 0 0 0 2 2M5 3v6M9 3v6M7 13v8M17 3c-2 2-2 6 0 9v9"/></svg>',
    travel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>',
    hanger:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 7a2 2 0 1 0-2-2M12 7v2L3 16h18l-9-7"/></svg>',
    wardrobe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 3v18"/></svg>',
    stats:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 20h16M7 20V11M12 20V5M17 20v-6"/></svg>'
  };
  function weatherIcon(code){
    const sun='<circle cx="22" cy="22" r="10" fill="#f2b33d"/><g stroke="#f2b33d" stroke-width="3" stroke-linecap="round"><path d="M22 4v4M22 36v4M4 22h4M36 22h4M9.3 9.3l2.8 2.8M31.9 31.9l2.8 2.8M9.3 34.7l2.8-2.8M31.9 12.1l2.8-2.8"/></g>';
    const cloud='<path d="M20 46h24a8 8 0 0 0 0-16 11 11 0 0 0-21 3 6.5 6.5 0 0 0-3 13z" fill="#ffffff" stroke="#b9bfc3" stroke-width="1.5"/>';
    const bigCloud='<path d="M14 42h28a10 10 0 0 0 0-20 13 13 0 0 0-25 4 8 8 0 0 0-3 16z" fill="#ffffff" stroke="#b9bfc3" stroke-width="1.5"/>';
    let body;
    if(code===0)body='<circle cx="28" cy="28" r="11" fill="#f2b33d"/><g stroke="#f2b33d" stroke-width="3" stroke-linecap="round"><path d="M28 6v5M28 45v5M6 28h5M45 28h5M12.4 12.4l3.5 3.5M40.1 40.1l3.5 3.5M12.4 43.6l3.5-3.5M40.1 15.9l3.5-3.5"/></g>';
    else if(code<=2)body=sun+cloud;
    else if((code>=51&&code<=67)||(code>=80&&code<=82)||code>=95)body=bigCloud+'<g stroke="#5b8db8" stroke-width="3" stroke-linecap="round"><path d="M20 47l-2 5M30 47l-2 5M40 47l-2 5"/></g>';
    else if(code>=71&&code<=86)body=bigCloud+'<g fill="#8fb3d1"><circle cx="20" cy="50" r="2.4"/><circle cx="30" cy="51" r="2.4"/><circle cx="40" cy="50" r="2.4"/></g>';
    else body=bigCloud;
    return `<svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">${body}</svg>`;
  }
  function weatherLabel(c){if(c===0)return'Clear';if(c<=2)return'Partly cloudy';if(c===3)return'Cloudy';if(c===45||c===48)return'Foggy';if((c>=51&&c<=67)||(c>=80&&c<=82))return'Rain';if(c>=71&&c<=86)return'Snow';if(c>=95)return'Storm';return'Cloudy'}

  /* ---------- Weather: shared with the classic app via fits-weather.js ---------- */
  const FW=window.FitsWeather;
  async function fetchWeather(lat,lon,location){
    ui.loadingWeather=true;render();
    try{await FW.fetchAt(lat,lon,location)}catch(e){/* keep the cached weather */}
    ui.loadingWeather=false;render();
  }
  async function requestLocation(){
    ui.loadingWeather=true;render();
    try{const p=await FW.locate();fetchWeather(p.lat,p.lon,p.location)}
    catch(e){ui.loadingWeather=false;render()}
  }
  function refreshWeather(force){
    const c=FW.coords();
    if(c){if(force||FW.isStale(FW.cached()))fetchWeather(c.lat,c.lon,c.location)}
    else if(force)requestLocation();
  }

  /* ---------- Pieces of the page ---------- */
  function weatherCard(st,s){
    const w=st.weather;
    const seasonLine=`<div class="v5-season">
        <span class="v5-season-icon">${I.leaf}</span>
        <span class="v5-season-text"><strong>${s.season==='All'?'All seasons':esc(s.season)}</strong>${s.season==='All'?' · Browse the collection':' season · '+(s.auto?'by weather':'set by you today')}</span>
        <button class="v5-change" type="button" data-action="season-sheet" aria-label="Change season">${I.swap}Change</button>
      </div>`;
    if(!w||!Number.isFinite(Number(w.temp))){
      return `<section class="v5-weather" aria-label="Today's weather">
        <div class="v5-weather-top"><span class="v5-loc">${I.pin}TODAY</span>
          <button class="v5-icon-btn${ui.loadingWeather?' is-loading':''}" type="button" data-action="locate" aria-label="Use my location">${I.refresh}</button></div>
        <button class="v5-enable" type="button" data-action="locate"><strong>Local weather</strong><span>${women?'Optional · browse without location':'Tap to enable · season uses the calendar until then'}</span></button>
        ${seasonLine}</section>`;
    }
    const day=new Date().toLocaleDateString('en-US',{weekday:'long'}).toUpperCase();
    const feels=Number.isFinite(Number(w.apparent))?`Feels ${Math.round(w.apparent)}° · `:'';
    const hi=Number.isFinite(w.maxTemp)?`High ${Math.round(w.maxTemp)}°`:'',lo=Number.isFinite(w.minTemp)?`Low ${Math.round(w.minTemp)}°`:'';
    return `<section class="v5-weather" aria-label="Today's weather">
      <div class="v5-weather-top"><span class="v5-loc">${I.pin}${esc(day)} · ${esc((w.location||'Your location').toUpperCase())}</span>
        <button class="v5-icon-btn${ui.loadingWeather?' is-loading':''}" type="button" data-action="refresh" aria-label="Refresh weather">${I.refresh}</button></div>
      <div class="v5-weather-now">${weatherIcon(w.code)}
        <span class="v5-temp">${Math.round(w.temp)}°</span>
        <div class="v5-cond"><strong>${feels}${esc(weatherLabel(w.code))}</strong><span>${[hi,lo].filter(Boolean).join(' · ')}</span><span>Rain ${Math.round(w.maxRain||0)}%</span></div>
      </div>
      ${seasonLine}</section>`;
  }
  function tabs(readyCount,ideaCount){
    const tab=(id,label,count)=>`<button class="v5-tab${ui.tab===id?' is-active':''}" type="button" role="tab" aria-selected="${ui.tab===id}" data-action="tab" data-tab="${id}"><span>${label}</span><small>${count}</small></button>`;
    return `<div class="v5-tabs v5-looks-tabs" role="tablist" aria-label="Looks">${tab('ready','Ready',readyCount)}${tab('ideas','Inspiration',ideaCount)}</div>`;
  }
  const styleLabel=style=>style==='Smart casual'?'Casual':style;
  function viewControls(travelMode=false){
    const direction=travelMode?V.read('fitsTravelSort','reuse'):sortDir(),label=groupingOptions.find(([id])=>id===ui.group)?.[1]||'All';
    return `<div class="v5-view-controls">
      <details class="v5-group-control">
        <summary aria-label="Group by: ${label}" title="Group by">${I.tshirt}${ui.group==='all'?'':label}${I.down}</summary>
        <div class="v5-group-menu" role="group" aria-label="Group by">${groupingOptions.map(([id,name])=>`<button type="button" data-action="group" data-value="${id}" aria-pressed="${id===ui.group}">${name}${id===ui.group?' ✓':''}</button>`).join('')}</div>
      </details>
      ${V.travel().mode==="everyday"?`<button type="button" class="fits-taste-button today-filter" data-taste="more" data-action="taste-filter" aria-pressed="${ui.favoritesOnly}" title="Show liked looks" aria-label="Show liked looks">${T.icon('more')}</button>`:''}
      <div class="v5-sort v5-temperature-sort" role="radiogroup" aria-label="${travelMode?'Sort trip looks':'Sort by warmth'}">
        ${travelMode?`<button type="button" role="radio" aria-label="Best reuse" title="Best reuse" aria-checked="${direction==='reuse'}" class="v5-sort-btn${direction==='reuse'?' is-active':''}" data-action="sort" data-value="reuse">${I.layers}</button>`:''}
        <button type="button" role="radio" aria-label="Warmer first" title="Warmer first" aria-checked="${direction==='warmer'}" class="v5-sort-btn warm${direction==='warmer'?' is-active':''}" data-action="sort" data-value="warmer">${I.weekend}</button>
        <button type="button" role="radio" aria-label="Colder first" title="Colder first" aria-checked="${direction==='colder'}" class="v5-sort-btn cold${direction==='colder'?' is-active':''}" data-action="sort" data-value="colder">${I.snow}</button>
      </div>
    </div>`;
  }
  function groupName(look){
    const pieces=look.pieces.map(V.piece).filter(Boolean);
    if(ui.group==='pants'){
      const pants=pieces.find(piece=>piece.category==='Pants');
      if(!pants)return 'Other bottoms';
      return /jeans|denim/i.test(pants.name)?'Jeans':pants.name;
    }
    if(ui.group==='outer'){
      if(pieces.some(piece=>/\b(?:overcoat|topcoat|coat|parka|trench)\b/i.test(piece.name)))return 'Coats';
      const layer=pieces.find(piece=>['Blazers','Outerwear'].includes(V.pieceKind(piece)))
        ||pieces.find(piece=>V.pieceKind(piece)==='Knitwear');
      if(!layer)return 'No outer layer';
      if(/vest|waistcoat/i.test(layer.name))return 'Vests';
      if(V.pieceKind(layer)==='Blazers')return 'Blazers';
      if(/leather|suede/i.test(layer.name))return 'Leather & suede';
      if(/overshirt|shirt jacket/i.test(layer.name))return 'Overshirts';
      if(V.pieceKind(layer)!=='Knitwear')return 'Other jackets';
      if(/quarter[- ]zip|cardigan/i.test(layer.name))return 'Quarter-zips & cardigans';
      if(/turtleneck/i.test(layer.name))return 'Turtlenecks';
      return 'Crewnecks & V-necks';
    }
    const top=pieces.find(piece=>['Tees & polos','Shirts'].includes(V.pieceKind(piece)));
    if(!top)return 'No shirt layer';
    if(/henley/i.test(top.name))return 'Henleys';
    if(/polo/i.test(top.name))return 'Polos';
    if(/t-shirt/i.test(top.name))return 'T-shirts';
    return 'Button-downs';
  }
  function groupedResults(cards,needs,baseTitle){
    const groups=new Map();
    for(const entry of cards){
      if(!groups.has(entry.group))groups.set(entry.group,[]);
      groups.get(entry.group).push(entry);
    }
    const open=groups.get(ui.openGroup);
    const title=open?ui.openGroup:baseTitle|| (needs?'Ideas':cards.some(c=>c.coat)?'Ready with your coat':'All ready');
    const heading=`<div class="v5-row-head v5-pad v5-results-head"><h2 class="v5-h2">${esc(title)}</h2>${viewControls()}</div>`;
    const tiles=list=>list.map(c=>card(c,{needs,occasion:V.occasion().occasion})).join('');
    if(open)return `${heading}<div class="v5-pad"><button class="v5-link" type="button" data-action="group-back">‹ All groups</button></div><div class="v5-grid">${tiles(open)}</div>`;
    const names=[...groups.keys()].sort((a,b)=>Number(b==='Jeans')-Number(a==='Jeans')||Number(a==='No outer layer')-Number(b==='No outer layer')||a.localeCompare(b));
    return heading+names.map(name=>{
      const entries=groups.get(name),count=entries.length;
      return `<section class="v5-favs v5-look-group"><div class="v5-row-head">
        <h3 class="v5-h3">${esc(name)} <span class="v5-count">${count} ${count===1?'look':'looks'}</span></h3>
        <button class="v5-link" type="button" data-action="group-open" data-value="${esc(name)}" aria-label="View group: ${esc(name)}">View group</button>
        </div><div class="v5-rail" aria-label="${esc(name)}" data-look-group="${esc(name)}">${tiles(entries)}</div></section>`;
    }).join('');
  }
  function travelResults(cards,travel){
    const opts={travel:travel.phase==='packing'?travel:null,travelMode:true};
    if(ui.group==='all')return cards.length?`<div class="v5-grid">${cards.map(c=>card(c,opts)).join('')}</div>`:'';
    const groups=new Map();
    cards.forEach(c=>{if(!groups.has(c.group))groups.set(c.group,[]);groups.get(c.group).push(c)});
    const open=groups.get(ui.openGroup);
    if(open)return`<div class="v5-pad"><button class="v5-link" type="button" data-action="group-back">‹ All groups</button></div><div class="v5-grid">${open.map(c=>card(c,opts)).join('')}</div>`;
    return[...groups.entries()].sort((a,b)=>a[0].localeCompare(b[0])).map(([name,list])=>`<section class="v5-favs v5-look-group"><div class="v5-row-head"><h3 class="v5-h3">${esc(name)} <span class="v5-count">${list.length} ${list.length===1?'look':'looks'}</span></h3><button class="v5-link" type="button" data-action="group-open" data-value="${esc(name)}" aria-label="View group: ${esc(name)}">View group</button></div><div class="v5-rail" aria-label="${esc(name)}" data-look-group="${esc(name)}">${list.map(c=>card(c,opts)).join('')}</div></section>`).join('');
  }
  function needsText(card){
    const m=card.missing;
    if(!m.length)return'';
    if(m.length===1)return`Needs ${(V.piece(m[0])?.name||m[0]).toLowerCase()}`;
    if(m.length===2)return`Needs ${m.map(id=>(V.piece(id)?.name||id).toLowerCase()).join(' + ')}`;
    return`Needs ${m.length} pieces`;
  }
  const readyWithSwap=c=>!c.missing.length&&c.swapCount;
  const swapBadge=c=>readyWithSwap(c)?'<span class="v5-swap-badge">Ready with swap</span>':'';
  let wearHistory={};
  function card(c,opts={}){
    const l=c.look;
    const href=V.detailHref(l,c.coat)+(opts.occasion?'&occasion='+encodeURIComponent(opts.occasion):'')+(c.winterVariants?`&winterVariants=${encodeURIComponent(c.winterVariants.join(','))}`:'');
    const needs=opts.needs?`<span class="v5-needs">${esc(needsText(c))}</span>`:'';
    const extra=opts.unhide?`<button class="v5-unhide" type="button" data-action="unhide" data-look="${esc(l.id)}">Unhide</button>`:'';
    // Other versions in this card (Detail shows them all); the one on the card and hidden looks don't count.
    const hidden=new Set(V.read('fitsHiddenLooks',[])),more=(c.family?.looks||[]).filter(id=>id!==l.id&&V.look(id)&&!hidden.has(id)).length;
    const variants=more&&!opts.travelMode?`<span class="v5-variants" aria-label="${more} more ${more===1?'variant':'variants'}">${I.stack}+${more}</span>`:'';
    const fresh=!opts.unhide&&c.newBadge?`<span class="v5-new-badge">${esc(c.newBadge)}</span>`:'';
    const travel=opts.travel,selected=travel?.selected.includes(l.id),delta=travel?V.travelDelta(l,travel):null;
    const travelImpact=travel?`<span class="travel-impact${selected?' is-selected':''}">${selected?'Selected':delta.newItems.length?`+${delta.newItems.length} new ${delta.newItems.length===1?'item':'items'}`:'No new items'}</span>`:'';
    const travelButton=travel?`<button class="travel-select${selected?' is-selected':''}" type="button" data-action="travel-select" data-look="${esc(l.id)}" aria-pressed="${selected}">${selected?'✓ Selected':'Select'}</button>`:'';
    const used=!opts.unhide&&V.travel().mode==='everyday'?T.lastUse(wearHistory[l.id],V.todayKey()):null;
    const travelFootwear=opts.travelMode&&c.travelEntry?shoeLabel(c.travelEntry):'';
    const wearLine=used?`<span class="fits-wear-line">Last worn · ${esc(used.label.toLowerCase())}</span>`:'';
    return `<div class="v5-card-wrap${selected?' is-travel-selected':''}"><a class="v5-card" href="${esc(href)}" data-action="open-look" aria-label="${esc([l.name,!opts.unhide&&c.newBadge,!opts.unhide&&readyWithSwap(c)&&'Ready with swap'].filter(Boolean).join(' · '))}">
      <img src="${esc(l.image)}" alt="${esc(l.name)}" loading="lazy" onerror="this.classList.add('is-broken')">
      ${variants}${travelImpact}${fresh}${needs}${opts.unhide?'':swapBadge(c)}</a>${travelButton}${extra}${travelFootwear}${wearLine}</div>`;
  }
  function favRow(cards){
    if(!cards.length)return'';
    return `<section class="v5-favs"><div class="v5-row-head"><h2 class="v5-h2"><span class="v5-star">${I.star}</span>Your favorites</h2>
      <button class="v5-link" type="button" data-action="fav-all">See all</button></div>
      <div class="v5-rail">${cards.map(c=>`<a class="v5-rail-card" href="${esc(V.detailHref(c.look,c.coat))}" data-action="open-look" aria-label="${esc(c.look.name+(readyWithSwap(c)?' · Ready with swap':''))}"><img src="${esc(c.look.image)}" alt="${esc(c.look.name)}" loading="lazy" onerror="this.classList.add('is-broken')">${swapBadge(c)}</a>`).join('')}</div></section>`;
  }
  function hiddenLink(){
    return `<a class="v5-hidden-link" href="looks.html?view=hidden"><span>${I.eyeOff}Looks you hid</span>${I.chevron}</a>`;
  }
  const nav=()=>V.nav('looks');
  const travelOption=(action,value,label,note,selected)=>`<button type="button" class="travel-answer${selected?' is-selected':''}" data-action="${action}" data-value="${value}" aria-pressed="${selected}" aria-label="${label}: ${note}">${label}</button>`;
  function travelQuestions(t){
    return`<section class="travel-questions" aria-label="Trip preferences">
      <div class="travel-question"><div class="travel-question-copy"><h2><span>1</span>Weather</h2><p>${t.climate==='warm'?'Hot weather':t.climate==='mild'?'Light layers':t.climate==='cold'?'Winter layers':'Choose the destination climate'}</p></div><div class="travel-answers">
        ${travelOption('travel-climate','warm','Warm','Hot weather',t.climate==='warm')}${travelOption('travel-climate','mild','Mild','Layers help',t.climate==='mild')}${travelOption('travel-climate','cold','Cold','Winter',t.climate==='cold')}</div></div>
      <div class="travel-question"><div class="travel-question-copy"><h2><span>2</span>Trip</h2><p>${t.purpose==='business'?'Office ready':t.purpose==='vacation'?'Easy days':t.purpose==='mixed'?'Work and downtime':'What are you packing for?'}</p></div><div class="travel-answers">
        ${travelOption('travel-purpose','business','Business','Office ready',t.purpose==='business')}${travelOption('travel-purpose','vacation','Vacation','Easy days',t.purpose==='vacation')}${travelOption('travel-purpose','mixed','Mixed','Work + downtime',t.purpose==='mixed')}</div></div>
      <div class="travel-question"><div class="travel-question-copy"><h2><span>3</span>Style</h2><p>Mix styles</p></div><div class="travel-answers">
        ${travelOption('travel-style','relaxed','Relaxed','Comfort first',t.travelStyles.includes('relaxed'))}${travelOption('travel-style','balanced','Balanced','Flexible',t.travelStyles.includes('balanced'))}${travelOption('travel-style','polished','Polished','More formal',t.travelStyles.includes('polished'))}</div></div>
    </section>`;
  }
  const plural=(n,word)=>n+' '+word+(n===1?'':'s');
  const travelImg=(id,cls='')=>{const src=V.pieceImage(id),p=V.piece(id);return src?'<img class="'+cls+'" src="'+esc(src)+'" alt="'+esc(p?.name||'')+'" loading="lazy">':'<span class="travel-noimg">'+esc(p?.name||'')+'</span>'};
  const shoeNote=e=>(e.shoeSwaps||[]).map(x=>V.piece(x.replacement)?.name).filter(Boolean).join(' + ');
  const shoeLabel=e=>shoeNote(e)?'<span class="travel-shoe-label">With your '+esc(shoeNote(e).toLowerCase())+'</span>':'';
  function travelPlannerLook(e,plan,near=false){
    const l=e.look,missing=e.missing||[],isNew=plan.newLooks.some(n=>n.key===e.key);
    return '<article class="travel-look"><a class="travel-look-picture" href="'+esc(V.detailHref(l))+'" data-action="open-look"><img src="'+esc(l.image)+'" alt="'+esc(l.name)+'" loading="lazy"><span class="travel-look-badge'+(near?' is-near':'')+'">'+(near?plural(missing.length,'piece')+' away':plan.preview?'Unlocks':isNew?'✓ New':'✓ Ready')+'</span></a>'+shoeLabel(e)+'<strong class="travel-look-name">'+esc(l.name)+'</strong>'+
      (near?'<div class="travel-look-missing">'+missing.map(id=>travelImg(id)).join('')+'</div><button type="button" class="travel-action-secondary" data-action="travel-add-look" data-look="'+esc(l.id)+'">Add '+plural(missing.length,'piece')+'</button>':'')+'</article>';
  }
  function starterView(starter){
    const alternatives=starter.ready.filter(e=>shoeNote(e)).length;
    return '<section class="travel-plan-summary"><span class="travel-kicker">SUGGESTED STARTING PLAN</span><div><strong>'+starter.ids.length+'</strong><b> pieces </b><em>→</em> <strong>'+starter.ready.length+'</strong><b> looks</b></div><p>'+(alternatives?plural(alternatives,'look')+' with footwear alternatives':'More outfits, fewer pieces')+'</p></section>'+
      '<section class="travel-plan-section"><div class="travel-piece-grid">'+starter.ids.map(id=>'<div class="travel-piece-tile"><div class="travel-piece-photo">'+travelImg(id)+'</div><strong>'+esc(V.piece(id)?.name)+'</strong></div>').join('')+'</div></section>'+
      '<section class="travel-plan-section"><div class="travel-title"><h2>Ready to wear</h2><span>'+plural(starter.ready.length,'look')+'</span></div><div class="travel-look-grid">'+starter.ready.slice(0,ui.travelAllReady?starter.ready.length:6).map(e=>travelPlannerLook(e,{newLooks:[]})).join('')+'</div>'+
      (starter.ready.length>6?'<button type="button" class="v5-link travel-see-more" data-action="travel-ready">'+(ui.travelAllReady?'Show less':'See all '+plural(starter.ready.length,'look'))+'</button>':'')+
      '<button type="button" class="travel-cta travel-use-plan" data-action="travel-use-start">Use this plan →</button><button type="button" class="v5-link travel-see-more" data-action="travel-own-start">Choose my own</button></section>';
  }
  function travelPlanPicker(t,plan,st){
    if(!ui.travelPicker)return '';
    const selected=new Set(plan.ids),excluded=new Set(t.excluded),hidden=new Set(V.read('fitsHiddenPieces',[]));
    const pieces=(D.pieces||[]).filter(p=>V.owned(p.id,st)&&!hidden.has(p.id)&&!excluded.has(p.id))
      .sort((a,b)=>Number(selected.has(b.id))-Number(selected.has(a.id))||V.pieceKind(a).localeCompare(V.pieceKind(b))||a.name.localeCompare(b.name));
    return '<section class="travel-editor" aria-label="Choose essentials"><div class="travel-title"><h3>Choose your essentials</h3><button type="button" class="v5-link" data-action="travel-picker">Done</button></div><input type="search" id="travel-search" aria-label="Search owned wardrobe" placeholder="Search your wardrobe" value="'+esc(ui.travelQuery)+'"><div class="travel-piece-grid">'+pieces.map(p=>{
      const on=selected.has(p.id),matches=(p.name+' '+V.pieceKind(p)).toLowerCase().includes(ui.travelQuery.toLowerCase());
      return '<button type="button" class="travel-piece-tile" data-travel-search="'+esc((p.name+' '+V.pieceKind(p)).toLowerCase())+'" data-action="travel-pick" data-id="'+esc(p.id)+'" aria-pressed="'+on+'" '+(matches?'':'hidden')+'><span class="travel-piece-photo">'+travelImg(p.id)+'<span class="travel-check '+(on?'is-on':'')+'">'+(on?'✓':'+')+'</span></span><strong>'+esc(p.name)+'</strong></button>';
    }).join('')+'</div><p class="travel-note">Only clothes marked as owned. Choose the pieces you definitely want to take.</p></section>';
  }
  function travelPlanView(t,st,heading){
    const plan=V.travelPlan(t,st),hasPrefs=t.climate&&t.purpose;
    const styleLabels={relaxed:'Relaxed',balanced:'Balanced',polished:'Polished'};
    const cap=x=>x?x[0].toUpperCase()+x.slice(1):'';
    const prefs=[cap(t.climate),cap(t.purpose),...t.travelStyles.map(x=>styleLabels[x])].filter(Boolean).join(' · ');
    const selectedTile=id=>{
      const p=V.piece(id);if(!p)return '';
      const loss=plan.losses(id),uses=plan.uses(id),missing=!V.owned(id,st);
      return '<div class="travel-piece-tile"><button class="travel-piece-photo" type="button" data-action="travel-remove" data-id="'+esc(id)+'" title="'+esc(plural(loss,'look')+' lost if removed')+'" aria-label="'+esc('Remove '+p.name+'; '+plural(loss,'look')+' lost')+'">'+travelImg(id)+'<span class="travel-check is-on" title="Remove">✓</span></button><strong>'+esc(p.name)+'</strong><small>'+ (missing?'Ownership changed':plural(uses,'look'))+'</small></div>';
    };
    const suggestion=x=>{
      const p=V.piece(x.id),open=!!ui.travelExpanded[x.id];
      return '<article class="travel-suggestion"><div class="travel-suggest-main"><div class="travel-suggest-photo">'+travelImg(x.id)+'</div><div class="travel-suggest-copy"><strong>'+esc(p.name)+'</strong><button type="button" class="travel-show-looks" data-action="travel-unlock-toggle" data-id="'+esc(x.id)+'" aria-expanded="'+open+'">'+(open?'Hide looks':'Show '+plural(x.gain,'look'))+'</button></div><button type="button" class="travel-add-btn" data-action="travel-add" data-id="'+esc(x.id)+'" aria-label="'+esc('Add '+p.name+'; unlock '+plural(x.gain,'look'))+'">ADD</button></div>'+
        (open?'<div class="travel-unlock-rail" aria-label="Looks unlocked by '+esc(p.name)+'">'+x.looks.map(e=>travelPlannerLook(e,{newLooks:[],preview:true})).join('')+'</div><button type="button" class="travel-dont-suggest" data-action="travel-exclude" data-id="'+esc(x.id)+'">Don’t suggest this item</button>':'')+'</article>';
    };
    const newKeys=new Set(plan.newLooks.map(e=>e.key)),ordered=[...plan.ready].sort((a,b)=>Number(newKeys.has(b.key))-Number(newKeys.has(a.key)));
    const readyShown=ui.travelAllReady?ordered:ordered.slice(0,4);
    const near=plan.near.filter(e=>e.missing.length>1||!plan.suggestions.some(s=>s.id===e.missing[0]));
    const nearShown=(ui.travelAllNear?plan.near:near.slice(0,2));
    const top=heading+'<div class="travel-trip-line"><span>'+esc(prefs||'Set trip preferences')+'</span><button type="button" class="v5-link" data-action="travel-prefs" aria-expanded="'+(ui.travelPrefs||!hasPrefs)+ '">'+(ui.travelPrefs&&hasPrefs?'Done':'Edit')+'</button></div>'+
      V.travelTabs('planning')+(ui.travelPrefs||!hasPrefs?travelQuestions(t):'');
    if(hasPrefs&&!ui.travelPrefs&&!ui.travelPicker&&!plan.ids.length&&!t.starterDismissed){
      const starter=V.suggestTravelBaseline(t,st);
      if(starter.ready.length)return top+starterView(starter);
    }
    const alternatives=plan.ready.filter(e=>shoeNote(e)).length;
    return top+
      '<section class="travel-plan-summary" aria-live="polite"><span class="travel-kicker">'+(t.added.length?'YOUR TRAVEL PLAN':'STARTING PLAN')+'</span><div><strong>'+plan.ids.length+'</strong><b> pieces </b><em>→</em> <strong>'+plan.ready.length+'</strong><b> looks</b></div><p>'+(t.added.length?'Started with '+plural(t.baseline.length,'piece')+' · '+plural(plan.baseline.length,'look'):alternatives?plural(alternatives,'look')+' with footwear alternatives':'Add a piece. Unlock more outfits.')+'</p></section>'+
      '<section class="travel-plan-section"><div class="travel-title"><h2>Your essentials</h2><button class="v5-link" type="button" data-action="travel-picker" aria-expanded="'+ui.travelPicker+'">'+(ui.travelPicker?'Done':'Edit +')+'</button></div>'+
      (t.baseline.length?'<div class="travel-piece-grid">'+t.baseline.map(selectedTile).join('')+'</div>':'<p class="travel-note">Start with the clothes you definitely want to take.</p><button class="travel-action-secondary travel-wide" type="button" data-action="travel-picker">Choose essentials</button>'+(hasPrefs?'<button class="v5-link travel-see-more" type="button" data-action="travel-suggest-start">Suggest a starting plan</button>':''))+
      travelPlanPicker(t,plan,st)+'</section>'+
      (t.added.length?'<section class="travel-plan-section"><div class="travel-title"><h2>Added to your plan</h2><span class="travel-gain">+'+plural(plan.newLooks.length,'look')+'</span></div>'+t.added.map(id=>'<div class="travel-added-row"><div class="travel-suggest-photo">'+travelImg(id)+'</div><div class="travel-suggest-copy"><strong>'+esc(V.piece(id)?.name)+'</strong><small>'+plural(plan.uses(id),'look')+' · −'+plural(plan.losses(id),'look')+' if removed</small></div><button class="travel-remove-added" type="button" data-action="travel-remove" data-id="'+esc(id)+'" aria-label="'+esc('Remove '+V.piece(id)?.name)+'">✓</button></div>').join('')+'</section>':'')+
      (hasPrefs?'<section class="travel-plan-section"><div class="travel-title"><h2>Unlock more looks</h2><span>Best first</span></div>'+
        (plan.suggestions.length?(ui.travelAllSuggestions?plan.suggestions:plan.suggestions.slice(0,3)).map(suggestion).join(''):'<p class="travel-note">'+(plan.ids.length?'No one-piece additions unlock new outfits with these preferences. You can still choose more pieces or add a look below.':'Choose a few essentials to see what each extra piece unlocks.')+'</p>')+
        (plan.suggestions.length>3?'<button type="button" class="v5-link travel-see-more" data-action="travel-suggestions">'+(ui.travelAllSuggestions?'Show less':'See more suggestions ›')+'</button>':'')+'</section>':'')+
      '<section class="travel-plan-section"><div class="travel-title"><h2>Ready to wear</h2><span>'+ (plan.newLooks.length?plan.newLooks.length+' new · ':'')+plural(plan.ready.length,'look')+'</span></div>'+
      (readyShown.length?'<div class="travel-look-grid">'+readyShown.map(e=>travelPlannerLook(e,plan)).join('')+'</div>':'<p class="travel-note">Your complete outfits will appear here as you choose pieces.</p>')+
      (ordered.length>4?'<button type="button" class="v5-link travel-see-more" data-action="travel-ready">'+(ui.travelAllReady?'Show less':'See all '+plural(ordered.length,'look')+' ›')+'</button>':'')+'</section>'+
      (hasPrefs&&plan.near.length?'<section class="travel-plan-section"><div class="travel-title"><h2>More outfit ideas</h2><button class="v5-link" type="button" data-action="travel-near">'+(ui.travelAllNear?'Show less':'See all')+'</button></div>'+
        (nearShown.length?'<div class="travel-look-grid">'+nearShown.map(e=>travelPlannerLook(e,plan,true)).join('')+'</div>':'<p class="travel-note">Tap See all to add pieces directly from the looks.</p>')+'</section>':'')+
      '<section class="travel-plan-section travel-excluded"><button class="travel-excluded-toggle" type="button" data-action="travel-excluded" aria-expanded="'+ui.travelExcluded+'">Excluded · '+plural(t.excluded.length,'piece')+' <span>'+(ui.travelExcluded?'⌃':'⌄')+'</span></button>'+
      (ui.travelExcluded?(t.excluded.length?t.excluded.map(id=>'<div class="travel-added-row"><div class="travel-suggest-photo">'+travelImg(id)+'</div><strong class="travel-suggest-copy">'+esc(V.piece(id)?.name)+'</strong><button class="v5-link" type="button" data-action="travel-restore" data-id="'+esc(id)+'">Restore</button></div>').join(''):'<p class="travel-note">Excluded pieces are never suggested for this trip.</p>'):'')+'</section>'+
      '<div class="travel-plan-section"><a class="travel-cta" href="wardrobe.html">Go to suitcase <span>→</span></a></div>';
  }
  function travelingStyle(t){
    const values=t.travelStyles,checks=[['relaxed','Relaxed'],['balanced','Balanced'],['polished','Polished']].map(([value,label])=>{
      const checked=values.includes(value);
      return`<label class="v5-style-check"><input type="checkbox" data-travel-style="${value}" ${checked?'checked':''} ${checked&&values.length===1?'disabled':''}><span>${label}</span></label>`;
    }).join('');
    return`<section class="v5-style"><button class="v5-style-toggle" type="button" aria-expanded="${ui.styleOpen}" aria-controls="traveling-style-options" data-action="style-toggle"><strong>Style</strong><span>${values.length} selected</span>${I.down}</button><div id="traveling-style-options" ${ui.styleOpen?'':'hidden'}><div class="v5-style-checks" role="group" aria-label="Style">${checks}</div></div></section>`;
  }
  function seasonSheet(s){
    if(!ui.sheet)return'';
    const opt=x=>`<button class="v5-sheet-opt${s.season===x?' is-active':''}" type="button" data-action="set-season" data-value="${x}">${x}${x===s.autoSeason?'<small>Weather says this week</small>':''}</button>`;
    return `<div class="v5-scrim" data-action="close-sheet"></div>
      <div class="v5-sheet" role="dialog" aria-modal="true" aria-label="Change season">
        <span class="v5-grab"></span>
        <h2>Change season for today</h2>
        <p>Use this for exceptions, like a trip somewhere warmer. It goes back to the weather tomorrow.</p>
        <div class="v5-sheet-opts">${V.SEASONS.map(opt).join('')}</div>
        ${s.auto?'':'<button class="v5-sheet-reset" type="button" data-action="set-season" data-value="">Back to auto</button>'}
        <button class="v5-sheet-close" type="button" data-action="close-sheet">Done</button>
      </div>`;
  }

  /* ---------- Views ---------- */
  const moods={'Relaxed':'Relaxed','Smart casual':'Smart casual','Sharp':'Sharp'};
  const places={Office:'Office',Weekend:'Weekend',Dinner:'Dinner',Travel:'Travel',All:'All'};
  function todayOccasion(){
    const o=V.occasion();
    if(!women||!o.auto||o.occasion!=='All')return o;
    const day=new Date().getDay();
    return {...o,occasion:day===0||day===6?'Weekend':'Office'};
  }
  function todayOccasions(current){
    return `<div class="v5-chips fits-occasion-chips" role="radiogroup" aria-label="Occasion">${['All',...V.OCCASIONS].map(x=>`<button class="v5-chip${current===x?' is-active':''}" type="button" role="radio" aria-checked="${current===x}" data-action="occasion" data-value="${x}">${places[x]}</button>`).join('')}</div>`;
  }
  function todayPanel(filters,sel,season){
    const {state:st,occasion}=filters,mood=sel.values[0];
    const wx=st.weather,fresh=wx&&Date.now()-wx.ts<3600000;
    const climate=window.FITS_CLIMATE, live=fresh?climate?.weatherContext(wx):null;
    const immediate=season.auto&&live?.hasWeather?live.season:null;
    const seasonNow=immediate||(women&&season.season==='All'?V.autoSeason(wx):season.season);
    const fitsSeason=l=>seasonNow!=='Winter'||l.climate?.seasons?.includes('Winter');
    const rows=V.familyCards({state:st,season:seasonNow,occasion,lookFilter:l=>fitsSeason(l)&&T.matchesMood(l,mood,occasion,V.piece,window.FITS_KINDS.kind)});
    const weatherFit=c=>!women&&live?.hasWeather&&Array.isArray(c.look.climate?.comfortC)?climate.fitScore(c.look,live.feelsC):0;
    const candidates=rows.flatMap(c=>c.eligible.flatMap(look=>{
      const resolved=V.readiness(look,st);
      const row={...c,look,missing:[],swapCount:resolved.replacements.length};
      return resolved.missing.length||weatherFit(row)>8?[]:[row];
    }));
    const wear=V.read('fitsWearHistory',{}),events=T.wearEvents();
    const key=JSON.stringify([V.todayKey(),occasion,mood,seasonNow,'pictured',wear,events]);
    const marks=T.statuses(),legacy=V.read('fitsLookFeedback',{}),status=id=>T.vote(id,marks,st.saved,legacy);
    const choice={candidates,lookup:V.look,pieceKind:id=>window.FITS_KINDS.kind(V.piece(id)),occasion,day:V.todayKey(),
      wear,events,status,weatherFit};
    const byId=new Map(candidates.map(c=>[c.look.id,c]));
    todayContext={choice,byId,status};
    if(todayRun?.key!==key||(!todayRun.slots.some(id=>byId.has(id))&&candidates.length)){
      todayRun={key,slots:T.picks(choice).map(c=>c.look.id),seen:[]};
      todayNotice='';
    }
    const picks=todayRun.slots.map(id=>byId.get(id)).filter(Boolean);
    const rejected=picks.filter(c=>status(c.look.id)==='less').length;
    return `<section class="fits-today" aria-label="Suggestions for today">
      <div class="today-occasion-row"><span>Today:</span>
        <button class="today-settings" type="button" data-action="today-options" aria-expanded="${todayOptions}" aria-controls="today-options" aria-label="Change occasion: ${esc(places[occasion]||occasion)}"><strong>${esc(places[occasion]||occasion)}</strong>${I.down}</button></div>
      <div class="today-options" id="today-options" ${todayOptions?'':'hidden'}>${todayOccasions(occasion)}</div>
      <p class="today-question">How do you want to dress?</p>
      <div class="today-moods" role="radiogroup" aria-label="Today's style">${V.STYLES.map(x=>`<button type="button" role="radio" aria-checked="${x===mood}" data-action="today-mood" data-value="${esc(x)}">${esc(moods[x]||x)}</button>`).join('')}</div>
      ${picks.length?`<div class="today-grid">${picks.map(c=>`<article class="today-card" data-today-look="${esc(c.look.id)}">${card(c,{occasion})}</article>`).join('')}</div>`:'<p class="today-message">No ready looks match these choices.</p>'}
      ${picks.length?`<button class="today-shuffle" type="button" data-action="today-refresh">${I.refresh} ${rejected?` Replace ${rejected}`:'Show other looks'}</button>`:''}
      <p class="today-message" aria-live="polite">${esc(todayNotice)}</p>
    </section>`;
  }

  function refreshToday(){
    if(!todayContext||!todayRun)return;
    const {byId,status,choice}=todayContext;
    const current=todayRun.slots.map(id=>byId.get(id)).filter(Boolean);
    const partial=current.some(c=>status(c.look.id)==='less');
    const keep=partial?current.filter(c=>status(c.look.id)!=='less'):[];
    const exclude=[...new Set([...todayRun.seen,...current.map(c=>c.look.id)])];
    const replacements=T.picks({...choice,keep,exclude,limit:partial?current.length-keep.length:3});
    if(!replacements.length){todayNotice='No other looks match these choices.';return}
    todayRun.seen=exclude;
    todayRun.slots=partial
      ?current.map(c=>status(c.look.id)==='less'?replacements.shift()?.look.id||c.look.id:c.look.id)
      :replacements.map(c=>c.look.id);
    todayNotice='';
  }
  function mainView(){
    const st=V.state();
    const travel=V.travel();
    const heading=`<header class="v5-header v5-looks-header"><h1>Looks</h1><div class="v5-looks-header-end">${V.travelModeControl()}${V.travel().mode==='everyday'?(window.FITS_NEWS?.bell()||''):''}</div></header>${V.travelPhaseControl()}`;
    if(travel.mode==='everyday'&&!women&&!(D.pieces||[]).some(p=>V.owned(p.id,st))){
      return `${heading}<section class="v5-welcome" aria-labelledby="welcome-heading">
        <h2 id="welcome-heading">Welcome to FITS</h2>
        <p>Build more outfits with fewer clothes. Mark what you own, then link pieces you’d wear in each other’s place. FITS uses those swaps to unlock more looks with what you already have.</p>
        <p>If you want to buy something, FITS suggests the one piece that would unlock the most additional looks. Each wardrobe item has shopping links to help you find it at stores like Banana Republic, Zara, and UNIQLO.</p>
        <a href="wardrobe.html?edit=1">Update my wardrobe</a>
      </section>`;
    }
    const s=V.season(st),o=todayOccasion();
    const sel=V.styles(o.occasion);
    const winter=s.season==='Winter';
    const filters={state:st,season:s.season,occasion:o.occasion,lookFilter:l=>
      (!winter||l.climate?.seasons?.includes('Winter'))&&sel.values.some(mood=>T.matchesMood(l,mood,o.occasion,V.piece,window.FITS_KINDS.kind))};
    const isGrouped=ui.group!=='all'&&!ui.favoritesOnly;
    const rawCards=V.familyCards(isGrouped?{...filters,groupBy:groupName}:filters);
    const cards=!women&&winter&&travel.mode==='everyday'&&!ui.favoritesOnly
      ?V.compactWinterCards(rawCards,st):rawCards;
    const ready=V.sortByWarmth(cards.filter(c=>!c.missing.length),sortDir());
    const ideas=V.sortByWarmth(cards.filter(c=>c.missing.length),sortDir());
    if(travel.mode==='travel'){
      if(travel.phase==='packing')return travelPlanView(travel,st,heading);
      const plan=V.travelPlan(travel,st),dir=V.read('fitsTravelSort','reuse');
      let cards=plan.ready.map(e=>({look:e.look,travelEntry:e,family:{looks:[e.look.id]},missing:[],swapCount:0,saved:!!st.saved[e.look.id],newBadge:'',group:ui.group==='all'?'':groupName(e.look)}));
      if(dir==='warmer'||dir==='colder')cards=V.sortByWarmth(cards,dir);
      return heading+travelingStyle(travel)+favRow(cards.filter(c=>c.saved))+
        '<div class="v5-row-head v5-pad v5-results-head"><h2 class="v5-h2">Available · '+cards.length+'</h2>'+viewControls(true)+'</div>'+
        (cards.length?travelResults(cards,travel):'<p class="v5-empty">No complete outfits match your suitcase and selected styles. Go back to Packing to adjust your plan.</p>');
    }
    let body='';
    if(ui.favoritesOnly){
      const marks=T.statuses(),legacy=V.read('fitsLookFeedback',{});
      const marked=l=>T.vote(l.id,marks,st.saved,legacy)==='more';
      const results=V.sortByWarmth(V.familyCards({...filters,lookFilter:l=>filters.lookFilter(l)&&marked(l),groupBy:l=>l.id})
        .filter(c=>ui.tab==='ideas'?c.missing.length:!c.missing.length),sortDir());
      if(ui.group!=='all'&&results.length){
        body=groupedResults(results.map(c=>({...c,group:groupName(c.look)})),ui.tab==='ideas','Liked looks');
      }else 
      body=`<div class="v5-row-head v5-pad v5-results-head"><h2 class="v5-h2">Liked looks</h2>${viewControls()}</div>
      ${results.length?`<div class="v5-grid">${results.map(c=>card(c,{needs:!!c.missing.length,occasion:o.occasion})).join('')}</div>`:'<p class="v5-empty">No liked looks match these filters.</p>'}`;
    }else if(isGrouped){
      const needs=ui.tab==='ideas',shown=needs?ideas:ready;
      body=`${needs?V.bestBuyCard(st):''}${groupedResults(shown,needs)}${shown.length?'':'<p class="v5-empty">No looks match these filters.</p>'}`;
    }else if(ui.tab==='ready'){
      body=`<div class="v5-row-head v5-pad v5-results-head"><h2 class="v5-h2">Ready to wear</h2>${viewControls()}</div>
          ${ready.length?`<div class="v5-grid">${ready.map(c=>card(c,{occasion:o.occasion})).join('')}</div>`:`<p class="v5-empty">Nothing ${esc(sel.values.length<V.STYLES.length?sel.values.map(styleLabel).join(' or ').toLowerCase()+' ':'')}ready for ${esc(o.occasion==='All'?'this season':o.occasion.toLowerCase())} yet. Check Inspiration for the closest looks, or tap another style.</p>`}`;
    }else{
      const groups=[['1 piece away',ideas.filter(c=>c.missing.length===1),'one'],['2 pieces away',ideas.filter(c=>c.missing.length===2),'two'],['3+ pieces away',ideas.filter(c=>c.missing.length>=3),'more']];
      body=`${V.bestBuyCard(st)}<div class="v5-row-head v5-pad v5-results-head"><h2 class="v5-h2">Ideas</h2>${viewControls()}</div>
        ${groups.filter(g=>g[1].length).map(([title,list,key])=>{
          const open=ui.expanded[key],shown=open?list:list.slice(0,women?8:6);
          return `<section class="v5-section"><div class="v5-row-head"><h3 class="v5-h3">${title}</h3><span class="v5-count">${list.length} ${list.length===1?'look':'looks'}</span></div>
            <div class="v5-grid">${shown.map(c=>card(c,{needs:true,occasion:o.occasion})).join('')}</div>
            ${list.length>(women?8:6)?`<button class="v5-more" type="button" data-action="expand" data-key="${key}">${open?'Show less':`Show all ${list.length}`}</button>`:''}</section>`;
        }).join('')||'<p class="v5-empty">No ideas match this season and occasion.</p>'}`;
    }
    return `${heading}
      ${women?'<div class="v5-collection-note"><span>WOMEN</span><a href="wardrobe.html?edit=1">Set up wardrobe</a></div>':''}
      ${weatherCard(st,s)}
      ${todayPanel(filters,sel,s)}
      ${tabs(ready.length,ideas.length)}
      ${body}
      ${hiddenLink()}
      <p class="v5-classic"><a href="welcome.html">Change collection</a>${women?'':' · <a href="index.html?ui=classic">Switch to the classic view</a>'}</p>
      ${seasonSheet(s)}`;
  }
  function hiddenView(){
    const st=V.state();
    const cards=V.familyCards({state:st,hiddenOnly:true});
    return `<div class="v5-back-row"><a class="v5-back" href="looks.html">${I.back}Looks</a></div>
      <header class="v5-header"><h1>Looks you hid</h1><span>${cards.length}</span></header>
      <p class="v5-note">These never show in Ready or Inspiration. Unhide one to bring it back.</p>
      ${cards.length?`<div class="v5-grid">${cards.map(c=>card(c,{unhide:true})).join('')}</div>`:'<p class="v5-empty">You haven’t hidden any looks.</p>'}`;
  }
  function render(){
    wearHistory=V.read('fitsWearHistory',{});
    const y=window.scrollY;
    history.replaceState({...history.state,looksView:{tab:ui.tab,favoritesOnly:ui.favoritesOnly,group:ui.group,openGroup:ui.openGroup,styleOpen:ui.styleOpen,expanded:ui.expanded,todayRun}},'');
    root.innerHTML=`<div class="v5 v5-wide">${ui.view==='hidden'?hiddenView():mainView()}</div>${nav()}`;
    const rail=history.state?.lookRail;
    if(rail){
      const match=[...root.querySelectorAll('[data-look-group]')].find(el=>el.dataset.lookGroup===rail.name);
      if(match)match.scrollLeft=rail.left;
    }
    window.scrollTo(0,y);
  }

  /* ---------- Events ---------- */
  root.addEventListener('click',e=>{
    const el=e.target.closest('[data-action]');if(!el)return;
    const a=el.dataset.action;
    if(a==='open-look'){
      const rail=el.closest('[data-look-group]');
      history.replaceState({...history.state,lookRail:rail?{name:rail.dataset.lookGroup,left:rail.scrollLeft}:null},'');
      V.track('lookTap');return;
    }
    if(a==='open-buy'){V.track('nextBuyTap');return}
    if(a==='travel-select'){e.preventDefault();V.toggleTravelLook(el.dataset.look);render();return}
    if(['travel-picker','travel-pick','travel-remove','travel-add','travel-exclude','travel-restore','travel-add-look','travel-prefs','travel-suggestions','travel-ready','travel-near','travel-excluded','travel-unlock-toggle','travel-use-start','travel-own-start','travel-suggest-start'].includes(a)){
      e.preventDefault();
      const t=V.travel(),id=el.dataset.id;
      if(a==='travel-use-start'){if(!V.suitcaseIds(t).length){const starter=V.suggestTravelBaseline(t,V.state());V.travelAdd(starter.ids,true);ui.travelAllReady=false}}
      else if(a==='travel-own-start'){V.setTravel({starterDismissed:true});ui.travelPicker=true;ui.travelQuery=''}
      else if(a==='travel-suggest-start'){V.setTravel({starterDismissed:false});ui.travelPicker=false}
      else if(a==='travel-unlock-toggle'){ui.travelExpanded[id]=!ui.travelExpanded[id]}
      else if(a==='travel-picker'){ui.travelPicker=!ui.travelPicker;ui.travelQuery=''}
      else if(a==='travel-pick'){V.suitcaseIds(t).includes(id)?V.travelRemove(id):V.travelAdd([id],true)}
      else if(a==='travel-remove')V.travelRemove(id);
      else if(a==='travel-add'){V.travelAdd([id]);delete ui.travelExpanded[id]}
      else if(a==='travel-exclude')V.travelRemove(id,true);
      else if(a==='travel-restore')V.travelRestore(id);
      else if(a==='travel-add-look')V.travelAddLook(el.dataset.look);
      else if(a==='travel-prefs')ui.travelPrefs=!ui.travelPrefs;
      else if(a==='travel-suggestions')ui.travelAllSuggestions=!ui.travelAllSuggestions;
      else if(a==='travel-ready')ui.travelAllReady=!ui.travelAllReady;
      else if(a==='travel-near')ui.travelAllNear=!ui.travelAllNear;
      else if(a==='travel-excluded')ui.travelExcluded=!ui.travelExcluded;
      render();return;
    }

    if(a==='close-sheet'){ui.sheet=false;render();return}
    e.preventDefault();
    if(a==='updates-toggle'){window.FITS_NEWS?.open();return}
    if(a==='today-options'){todayOptions=!todayOptions}
    else if(a==='today-mood'){V.setStyles(todayOccasion().occasion,[el.dataset.value]);ui.expanded={}}
    else if(a==='today-refresh'){refreshToday()}
    else if(a==='taste-filter'){ui.favoritesOnly=!ui.favoritesOnly;V.write('fitsTodayFilterLikedV1',ui.favoritesOnly);ui.openGroup=''}
    else if(a==='tab'){ui.tab=el.dataset.tab;ui.openGroup='';(window.fitsCollectionSession||sessionStorage).setItem('fitsV5Tab',ui.tab);V.track(ui.tab==='ideas'?'ideasOpen':'readyOpen')}
    else if(a==='occasion'){const mood=V.styles(todayOccasion().occasion);V.setOccasion(el.dataset.value);if(!mood.auto)V.setStyles(el.dataset.value,mood.values);todayOptions=false;ui.openGroup=''}
    else if(a==='style-toggle'){ui.styleOpen=!ui.styleOpen}
    else if(a==='style-auto'){V.setStyles(V.occasion().occasion,null);ui.expanded={}}
    else if(a==='group'){ui.group=el.dataset.value;ui.openGroup=''}
    else if(a==='group-open'){ui.openGroup=el.dataset.value}
    else if(a==='group-back'){ui.openGroup=''}
    else if(a==='sort'){V.write(V.travel().mode==='travel'?'fitsTravelSort':'fitsWarmthSortV5',el.dataset.value)}
    else if(a==='fav-all'){ui.favoritesOnly=true;V.write('fitsTodayFilterLikedV1',true);window.scrollTo(0,0)}
    else if(a==='fav-back'){ui.favoritesOnly=false;V.write('fitsTodayFilterLikedV1',false)}
    else if(a==='expand'){ui.expanded[el.dataset.key]=!ui.expanded[el.dataset.key]}
    else if(a==='season-sheet'){ui.sheet=true}
    else if(a==='set-season'){V.setSeason(el.dataset.value||null);ui.sheet=false}
    else if(a==='travel-climate'){ui.travelPrefs=true;V.setTravel({climate:el.dataset.value})}
    else if(a==='travel-purpose'){ui.travelPrefs=true;V.setTravel({purpose:el.dataset.value})}
    else if(a==='travel-style'){
      ui.travelPrefs=true;const t=V.travel(),styles=new Set(t.travelStyles),value=el.dataset.value;
      styles.has(value)?styles.delete(value):styles.add(value);
      if(!styles.size)styles.add(value);
      V.setTravel({travelStyles:[...styles]});
    }
    else if(a==='refresh'){refreshWeather(true);return}
    else if(a==='locate'){requestLocation();return}
    else if(a==='unhide'){const h=new Set(V.read('fitsHiddenLooks',[]));h.delete(el.dataset.look);V.write('fitsHiddenLooks',[...h])}
    render();
    if(a==='today-options')root.querySelector('[data-action="today-options"]')?.focus({preventScroll:true});
    else if(a==='today-mood')root.querySelector('[data-action="today-mood"][aria-checked="true"]')?.focus({preventScroll:true});
    else if(a==='today-refresh')root.querySelector('[data-action="today-refresh"]')?.focus({preventScroll:true});
    if(a==='style-toggle'||a==='style-auto')root.querySelector('[data-action="style-toggle"]')?.focus({preventScroll:true});
    if(a==='group')root.querySelector('.v5-group-control summary')?.focus({preventScroll:true});
    if(a==='group-open'||a==='group-back')root.querySelector('.v5-results-head')?.scrollIntoView({block:'start'});
  });
  root.addEventListener('input',e=>{if(e.target.id==='travel-search'){ui.travelQuery=e.target.value;root.querySelectorAll('[data-travel-search]').forEach(el=>el.hidden=!el.dataset.travelSearch.includes(ui.travelQuery.toLowerCase()))}});
  root.addEventListener('change',e=>{
    const travelStyle=e.target.dataset.travelStyle;
    if(travelStyle){
      const t=V.travel(),styles=new Set(t.travelStyles);
      e.target.checked?styles.add(travelStyle):styles.delete(travelStyle);
      if(!styles.size)styles.add(travelStyle);
      V.setTravel({travelStyles:[...styles]});render();
      root.querySelector(`[data-travel-style="${travelStyle}"]`)?.focus({preventScroll:true});return;
    }
    const style=e.target.dataset.style;
    if(!style)return;
    const {occasion}=V.occasion(),current=V.styles(occasion).values;
    V.setStyles(occasion,V.STYLES.filter(value=>value===style?e.target.checked:current.includes(value)));
    ui.expanded={};
    render();
    root.querySelector(`[data-style="${style}"]`)?.focus({preventScroll:true});
  });
  document.addEventListener('click',e=>{
    const menu=root.querySelector('.v5-group-control[open]');
    if(menu&&!menu.contains(e.target))menu.open=false;
  });
  document.addEventListener('keydown',e=>{
    if(e.key!=='Escape'||window.FITS_NEWS?.isOpen())return;
    const menu=root.querySelector('.v5-group-control[open]');
    if(menu){menu.open=false;menu.querySelector('summary').focus()}
    else if(ui.sheet){ui.sheet=false;render()}
  });
  window.addEventListener('storage',e=>{if(/^fits/.test(e.key||''))render()});
  window.addEventListener('pageshow',e=>{if(e.persisted)render()});
  window.addEventListener('fitstravelchange',render);

  V.track('open');
  render();
  if(V.travel().mode==='everyday')refreshWeather(false);
})();
