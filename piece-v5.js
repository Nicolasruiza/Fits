/* Fits v5 piece page: photo, favorite / wishlist star, owned switch, what the piece does for you. */
(()=>{
  const V=window.FITS_V5,D=window.FITS_DATA,root=document.getElementById('root');
  if(!V||!D||!root)return;
  const esc=V.esc,requestedId=new URLSearchParams(location.search).get('id');
  const id=window.FITS_CANONICAL_PIECE?.(requestedId)??requestedId;
  const I={
    back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
    star:on=>`<svg viewBox="0 0 24 24" fill="${on?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/></svg>`,
    check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>',
    eyeOff:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.1A10 10 0 0 1 12 5c6 0 9.5 7 9.5 7a17 17 0 0 1-3 3.8M6.1 6.1C3.6 7.8 2.5 12 2.5 12s3.5 7 9.5 7a9.7 9.7 0 0 0 4.2-1"/></svg>',
    chevron:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>'
  };
  const backHref=()=>{try{const r=new URL(document.referrer);if(r.origin===location.origin&&/wardrobe|stats|looks|detail|next-buy/.test(r.pathname))return'back'}catch(e){}return'wardrobe.html'};

  function pieceFamilies(st){
    const families=new Map();
    for(const look of D.looks||[]){
      if(st.hidden.has(look.id)||!(look.pieces||[]).includes(id))continue;
      const key=look.family||look.id,{missing,replacements}=V.readiness(look,st),swapCount=replacements.length;
      const current=families.get(key);
      if(!current){families.set(key,{look,missing,swapCount,variants:1});continue}
      current.variants++;
      if(missing.length<current.missing.length||(!missing.length&&!current.missing.length&&swapCount<current.swapCount))Object.assign(current,{look,missing,swapCount});
    }
    return [...families.values()];
  }
  function rail(title,cards,labelFn){
    if(!cards.length)return'';
    return`<section class="p5-section"><div class="v5-row-head v5-pad-x"><h2 class="v5-h2">${title}</h2><span class="v5-count">${cards.length} ${cards.length===1?'look':'looks'}</span></div>
      <div class="v5-rail">${cards.slice(0,10).map(card=>{
        const {look,variants,missing,swapCount}=card,variantLabel=variants>1?`${variants} variants`:'',swap=!missing.length&&swapCount?'Ready with swap':'';
        return`<a class="p5-look" href="${esc(V.detailHref(look))}" aria-label="${esc([look.name,variantLabel,swap].filter(Boolean).join(' · '))}"><img src="${esc(look.image)}" alt="" loading="lazy" onerror="this.classList.add('is-broken')">${variantLabel?`<span class="p5-variants">${variantLabel}</span>`:''}${labelFn?`<span class="v5-needs">${esc(labelFn(card))}</span>`:''}${swap?`<span class="v5-swap-badge">${swap}</span>`:''}</a>`;
      }).join('')}</div></section>`;
  }
  // Interchangeable pieces (same category, linked both ways by FITS_SWAPS): Looks and Detail suggest
  // one as a stand-in when the other is missing.
  let picking=false;
  function swapTile(s,st,action){
    const src=V.pieceImage(s.id),own=V.owned(s.id,st),photo=`${src?`<img src="${esc(src)}" alt="" loading="lazy" onerror="this.classList.add('is-broken')">`:`<span class="w5-noimg">${esc(s.name)}</span>`}<span class="w5-tag ${own?'dark':'plain'}">${own?'Owned':'Missing'}</span>`;
    return action==='link'
      ?`<button type="button" class="p5-swap p5-swap-pick" data-action="link" data-id="${esc(s.id)}" aria-label="Add ${esc(s.name)}"><span class="w5-tile w5-rail-tile">${photo}</span><span class="p5-swap-name">${esc(s.name)}</span></button>`
      :`<div class="p5-swap"><a class="w5-tile w5-rail-tile" href="${esc(V.pieceHref(s.id))}" aria-label="${esc(s.name)}">${photo}</a><span class="p5-swap-name">${esc(s.name)}</span><button type="button" class="p5-swap-btn" data-action="unlink" data-id="${esc(s.id)}">Remove</button></div>`;
  }
  function swapSection(p,swaps,st){
    if(!window.FITS_SWAPS)return'';
    const linked=new Set(swaps.map(s=>s.id)),options=(D.pieces||[]).filter(x=>x.category===p.category&&x.id!==id&&!linked.has(x.id)).sort((a,b)=>Number(V.owned(b.id,st))-Number(V.owned(a.id,st))||a.name.localeCompare(b.name));
    return`<section class="p5-section"><div class="v5-row-head v5-pad-x"><h2 class="v5-h2">Can swap with</h2>${options.length?`<button class="v5-link" type="button" data-action="pick">${picking?'Done':'Add'}</button>`:''}</div>
      <p class="v5-note">${swaps.length?'FITS uses an owned linked piece when the other is missing.':'Link a piece you’d wear in its place.'}</p>
      ${swaps.length?`<div class="v5-rail">${swaps.map(s=>swapTile(s,st,'unlink')).join('')}</div>`:''}
      ${picking&&options.length?`<h3 class="p5-swap-head v5-pad-x">Choose a piece that can stand in</h3><div class="v5-rail">${options.map(s=>swapTile(s,st,'link')).join('')}</div>`:''}</section>`;
  }
  function render(){
    const p=V.piece(id);
    if(!p){root.innerHTML=`<div class="v5"><div class="v5-back-row"><a class="v5-back" href="wardrobe.html">${I.back}Wardrobe</a></div><p class="v5-empty">This piece isn’t in your catalog anymore.</p></div>`;return}
    const st=V.state(),owned=V.owned(id,st),star=st.wishlist.has(id),hidden=new Set(V.read('fitsHiddenPieces',[])).has(id);
    const looks=pieceFamilies(st);
    const worn=V.pieceWearCounts(V.wearRecords()).get(id)||0;
    const src=V.pieceImage(id),swaps=window.FITS_SWAPS?FITS_SWAPS.interchangeable(id).map(V.piece).filter(Boolean):[];
    let stats,rails;
    if(owned){
      const ready=looks.filter(x=>!x.missing.length),one=looks.filter(x=>x.missing.length===1);
      stats=[[looks.length,'looks use it',''],[ready.length,'ready to wear','good'],[one.length,'one piece away','']];
      rails=rail('Ready with it',ready)
        +rail('One piece away',one,card=>`Needs ${(V.piece(card.missing[0])?.name||'').toLowerCase()}`);
    }else{
      const completes=looks.filter(x=>x.missing.length===1),closer=looks.filter(x=>x.missing.length===2);
      stats=[[completes.length,'ready the day it arrives','good'],[closer.length,'become 1 piece away',''],[looks.length,'looks use it','']];
      rails=rail('Makes these ready',completes)
        +rail('Gets you closer to',closer,card=>`Then needs ${(V.piece(card.missing.find(m=>m!==id))?.name||'').toLowerCase()}`);
    }
    if(window.FITS_COLLECTION==='women')rails=rail('All looks with this piece',looks)+rails;
    const back=backHref();
    root.innerHTML=`<div class="v5">
      <div class="v5-back-row"><a class="v5-back" href="${back==='back'?'#':back}" data-action="${back==='back'?'back':''}">${I.back}Back</a></div>
      <div class="p5-hero">${src?`<img src="${esc(src)}" alt="${esc(p.name)}" onerror="this.classList.add('is-broken')">`:''}
        <button class="p5-star${star?' is-on':''}" type="button" data-action="star" aria-pressed="${star}" aria-label="${owned?(star?'Remove from favorites':'Add to favorites'):(star?'Remove from wishlist':'Add to wishlist')}">${I.star(star)}</button></div>
      <header class="nb-head"><span class="v5-kicker" style="color:#5b6166">${esc(V.pieceKind(p))}${worn?` · worn ${worn}×`:''}${hidden?' · hidden':''}</span><h1>${esc(p.name)}</h1>${p.styleNote?`<p>${esc(p.styleNote)}</p>`:''}</header>
      <div class="p5-own" role="radiogroup" aria-label="Do you own it?">
        <button type="button" role="radio" aria-checked="${owned}" class="${owned?'is-on':''}" data-action="own" data-value="owned">${owned?I.check:''}I own it</button>
        <button type="button" role="radio" aria-checked="${!owned}" class="${!owned?'is-missing':''}" data-action="own" data-value="missing">Missing</button>
      </div>
      <section class="nb-stats" aria-label="What it does for you">${stats.map(([n,label,cls])=>`<div class="nb-stat ${cls}"><b>${n}</b><span>${label}</span></div>`).join('')}</section>
      ${!owned?`<div class="p5-actions"><a class="p5-why" href="next-buy.html?piece=${encodeURIComponent(id)}&from=wardrobe"><span>Why it’s worth buying</span>${I.chevron}</a></div>${V.shopLinks(id)}`:''}
      ${rails}
      ${swapSection(p,swaps,st)}
      ${owned?V.shopLinks(id):''}
      <div class="p5-hide"><button type="button" data-action="hide">${I.eyeOff}${hidden?'Unhide this piece':'Hide this piece'}</button></div>
    </div>${V.nav('wardrobe')}`;
  }
  root.addEventListener('click',e=>{
    const el=e.target.closest('[data-action]');if(!el||!el.dataset.action)return;
    const a=el.dataset.action;
    if(a==='back'){e.preventDefault();history.back();return}
    if(a==='star'){const w=new Set(V.read('fitsWishlistPieces',[]));w.has(id)?w.delete(id):w.add(id);V.write('fitsWishlistPieces',[...w])}
    else if(a==='own'){const w=V.read('fitsWardrobe',{});w[id]=el.dataset.value;V.write('fitsWardrobe',w);V.track(el.dataset.value==='owned'?'pieceOwned':'pieceMissing')}
    else if(a==='hide'){const h=new Set(V.read('fitsHiddenPieces',[]));h.has(id)?h.delete(id):h.add(id);V.write('fitsHiddenPieces',[...h])}
    else if(a==='pick'){picking=!picking}
    else if(a==='link'){FITS_SWAPS.link(id,el.dataset.id);V.track('swapLinked')}
    else if(a==='unlink'){FITS_SWAPS.unlink(id,el.dataset.id)}
    render();
  });
  window.addEventListener('pageshow',e=>{if(e.persisted)render()});
  render();
  // Detail's "Find item to buy" opens piece.html?id=…#shop; the section only exists after render.
  if(location.hash==='#shop')document.getElementById('shop')?.scrollIntoView({block:'start'});
})();
