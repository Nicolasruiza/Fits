/* Fits v5 Wardrobe: Owned / Missing tabs, category chips, favorites (owned) and wishlist (missing)
   rows, sort toggles, Best next buy, hidden pieces. The star on a piece is the same saved list the
   classic app uses (fitsWishlistPieces): on owned pieces it reads as a favorite, on missing ones as
   a wish. */
(()=>{
  const V=window.FITS_V5,D=window.FITS_DATA,S=window.FITS_SWAPS,root=document.getElementById('root');
  if(!V||!D||!root)return;
  const esc=V.esc,params=new URLSearchParams(location.search);
  // Older links opened a piece inside Wardrobe (wardrobe.html?piece=id); pieces have their own page now.
  if(params.get('piece')){location.replace(V.pieceHref(params.get('piece')));return}
  const editOnEntry=params.get('edit')==='1';
  const ui={
    tab:params.get('status')==='missing'?'missing':((window.fitsCollectionSession||sessionStorage).getItem('fitsV5WardTab')||(window.FITS_COLLECTION==='women'?'missing':'owned')),
    kind:editOnEntry?'All':(window.fitsCollectionSession||sessionStorage).getItem('fitsV5WardKind')||'All',
    view:params.get('view')==='hidden'?'hidden':'main',
    rowAll:false,showSuggestions:false,
    editing:editOnEntry,edits:new Map()
  };

  const ICON={
    Dresses:'<path d="M9 3h6l1 7 4 10H4l4-10z"/>',
    All:'<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
    Shirts:'<path d="M8 3l4 3 4-3 5 3-2 5-2-1v11H7V10l-2 1-2-5z"/><path d="M12 6v15"/>',
    'Tees & polos':'<path d="M9 3c.5 1.5 1.5 2 3 2s2.5-.5 3-2l6 3-2 4-3-1v12H8V9L5 10 3 6z"/>',
    Knitwear:'<rect x="3" y="6" width="18" height="5" rx="2.5"/><rect x="3" y="13" width="18" height="5" rx="2.5"/>',
    Pants:'<path d="M6 3h12l1 18h-5l-2-12-2 12H5z"/>',
    Shorts:'<path d="M5 5h14l1 11h-6l-2-6-2 6H4z"/>',
    Blazers:'<path d="M8 3h8l4 4v14h-6l-2-9-2 9H4V7z"/><path d="M8 3l4 9 4-9"/>',
    Outerwear:'<path d="M9 3h6l5 4v14h-5v-8l-3 2-3-2v8H4V7z"/><path d="M12 15V6"/>',
    Shoes:'<path d="M3 8h5l2 3 7 2c2.5.7 4 2 4 4H3z"/><path d="M3 17h18v2H3z"/>',
    Accessories:'<rect x="3" y="10" width="18" height="4" rx="1"/><rect x="14" y="9" width="4" height="6" rx="1"/>'
  };
  const LABEL={'Tees & polos':'Tees','Knitwear':'Knits','Accessories':'Extras'};
  const I={
    heart:window.FITS_TODAY.icon('more'),
    bag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2l-2 4v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6l-2-4z"/><path d="M4 6h16M16 10a4 4 0 0 1-8 0"/></svg>',
    eyeOff:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.1A10 10 0 0 1 12 5c6 0 9.5 7 9.5 7a17 17 0 0 1-3 3.8M6.1 6.1C3.6 7.8 2.5 12 2.5 12s3.5 7 9.5 7a9.7 9.7 0 0 0 4.2-1"/></svg>',
    chevron:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
    back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
    chain:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M10 13a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-2 2m3 5a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l2-2"/></svg>',
    check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>'
  };

  function model(){
    const st=V.state(),hiddenPieces=new Set(V.read('fitsHiddenPieces',[])),s=V.season(st).season;
    const looks=(D.looks||[]).filter(l=>!st.hidden.has(l.id));
    const buys=new Map(V.nextBuys(st).map(b=>[b.id,b]));
    const wearCounts=V.pieceWearCounts(V.wearRecords());
    const links=S?.readGroups();
    const pieces=(D.pieces||[]).filter(p=>!hiddenPieces.has(p.id)).map(p=>({
      p,links:S?.interchangeable(p.id,links).length||0,owned:V.owned(p.id,st),kind:V.pieceKind(p),star:st.wishlist.has(p.id),
      looks:looks.filter(l=>(l.pieces||[]).includes(p.id)).length,
      completes:buys.get(p.id)?.completes.length||0,
      worn:wearCounts.get(p.id)||0,inSeason:V.pieceInSeason(p,s)
    }));
    return{st,hiddenPieces,pieces,buys,season:s};
  }
  const img=p=>V.pieceImage(p.id);

  const linkBadge=x=>x.links?`<span class="w5-link-badge" aria-hidden="true">${I.chain}${x.links}</span>`:'';
  const linkLabel=x=>x.links?`, ${x.links} linked ${x.links===1?'piece':'pieces'}`:'';
  function pieceTile(x,label,tagClass,size){
    const src=img(x.p);
    return`<a class="w5-tile${size==='rail'?' w5-rail-tile':''}${x.inSeason?'':' is-off'}" href="${esc(V.pieceHref(x.p.id))}" aria-label="${esc(x.p.name+linkLabel(x))}">
      ${src?`<img src="${esc(src)}" alt="${esc(x.p.name)}" loading="lazy" onerror="this.classList.add('is-broken')">`:`<span class="w5-noimg">${esc(x.p.name)}</span>`}
      ${linkBadge(x)}${label?`<span class="w5-tag ${tagClass||''}">${esc(label)}</span>`:''}</a>`;
  }
  function chips(list){
    const present=new Set(list.map(x=>x.kind));
    const kinds=['All',...V.KINDS.filter(k=>present.has(k))];
    if(!kinds.includes(ui.kind))ui.kind='All';
    return`<div class="w5-cats" role="radiogroup" aria-label="Category">${kinds.map(k=>`<button type="button" role="radio" aria-checked="${ui.kind===k}" class="w5-cat${ui.kind===k?' is-active':''}" data-action="kind" data-value="${esc(k)}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]||ICON.All}</svg><span>${esc(LABEL[k]||k)}</span></button>`).join('')}</div>`;
  }
  function toggle(name,options,current){
    return`<div class="v5-sort" role="radiogroup" aria-label="${esc(name)}">${options.map(([v,label])=>`<button type="button" role="radio" aria-checked="${current===v}" class="v5-sort-btn${current===v?' is-active':''}" data-action="sort" data-key="${esc(name)}" data-value="${v}">${label}</button>`).join('')}</div>`;
  }
  function row(title,icon,list,labelFn,tagClassFn){
    if(!list.length)return'';
    if(ui.rowAll)return`<div class="v5-row-head v5-pad"><h2 class="v5-h2"><span class="v5-star">${icon}</span>${title}</h2><button class="v5-link" type="button" data-action="row-back">Back</button></div>
      <div class="w5-grid">${list.map(x=>pieceTile(x,labelFn(x),tagClassFn(x))).join('')}</div>`;
    return`<section class="v5-favs"><div class="v5-row-head"><h2 class="v5-h2"><span class="v5-star">${icon}</span>${title}</h2>
      <button class="v5-link" type="button" data-action="row-all">See all${list.length>3?` ${list.length}`:''}</button></div>
      <div class="v5-rail">${list.map(x=>pieceTile(x,labelFn(x),tagClassFn(x),'rail')).join('')}</div></section>`;
  }
  function bestBuy(m){
    const top=V.nextBuys(m.st).find(b=>!m.hiddenPieces.has(b.id));if(!top)return'';
    const src=V.pieceImage(top.id),thumbs=top.completes.slice(0,4);
    return`<a class="v5-buy" href="next-buy.html?piece=${encodeURIComponent(top.id)}&from=wardrobe" data-action="open-buy">
      <div class="v5-buy-head">${src?`<span class="w5-buy-piece"><img src="${esc(src)}" alt="" onerror="this.classList.add('is-broken')"></span>`:''}
        <div><span class="v5-kicker">Best next buy</span><strong>${esc(top.piece.name)}</strong><span>Makes ${top.completes.length} ${top.completes.length===1?'look':'looks'} fully wearable</span></div></div>
      <div class="v5-buy-thumbs w5-buy-thumbs">${thumbs.map(l=>`<img src="${esc(l.image)}" alt="" loading="lazy" onerror="this.classList.add('is-broken')">`).join('')}</div></a>`;
  }
  const missingLabel=x=>x.completes?`Completes ${x.completes} ${x.completes===1?'look':'looks'}`:`In ${x.looks} ${x.looks===1?'look':'looks'}`;
  const missingClass=x=>x.completes?'good':'plain';
  const ownedLabel=x=>`In ${x.looks} ${x.looks===1?'look':'looks'}`;
  const bySeason=(a,b)=>(b.inSeason?1:0)-(a.inSeason?1:0);

  function suggestedSwaps(m){
    if(!S)return '';
    const pieces=new Map(m.pieces.map(x=>[x.p.id,x])),groups=S.readGroups();
    const pairs=S.suggestions.map(([a,b])=>[pieces.get(a),pieces.get(b)])
      .filter(([a,b])=>a&&b&&!S.interchangeable(a.p.id,groups).includes(b.p.id))
      .sort(([a,b],[c,d])=>Number(c.owned||d.owned)-Number(a.owned||b.owned));
    return `<section class="w5-suggestions" aria-label="Suggested swaps">
      <button class="w5-edit w5-suggest-toggle" type="button" data-action="suggest-swaps" aria-expanded="${ui.showSuggestions}">${I.chain}${ui.showSuggestions?'Hide suggested swaps':'Suggest swaps'}</button>
      ${ui.showSuggestions?(pairs.length?`<ul>${pairs.map(([a,b])=>`<li>
        <div><span>${esc(a.p.name)} <small>${a.owned?'Owned':'Missing'}</small></span>
          <span>${esc(b.p.name)} <small>${b.owned?'Owned':'Missing'}</small></span></div>
        <button class="v5-link" type="button" data-action="link-suggestion" data-id="${esc(a.p.id)}" data-other="${esc(b.p.id)}" aria-label="${esc('Link '+a.p.name+' and '+b.p.name)}">Link</button>
      </li>`).join('')}</ul>`:'<p class="v5-note">You’ve linked all suggested pairs.</p>'):''}
    </section>`;
  }

  function suitcaseView(t){
    const plan=V.travelPlan(t),ids=plan.ids,worn=new Set(t.worn),packed=new Set(t.packed);
    const toPack=ids.filter(id=>!worn.has(id)),wornIds=ids.filter(id=>worn.has(id));
    const checked=toPack.filter(id=>packed.has(id)).length;
    const row=(id,onPlane)=>{
      const p=V.piece(id),src=V.pieceImage(id);
      return '<div class="travel-pack-row"><span class="travel-suggest-photo">'+(src?'<img src="'+esc(src)+'" alt="" loading="lazy">':'')+'</span><div class="travel-suggest-copy"><strong>'+esc(p.name)+'</strong><button class="v5-link travel-plane-link" type="button" data-action="trip-worn" data-id="'+esc(id)+'">'+(onPlane?'Move to suitcase':'Wear on the plane')+'</button></div>'+
        (onPlane?'<span class="travel-plane-mark" aria-label="Worn on the plane">✓</span>':'<button type="button" role="checkbox" aria-checked="'+packed.has(id)+'" aria-label="'+esc('Packed '+p.name)+'" class="travel-pack-check'+(packed.has(id)?' is-packed':'')+'" data-action="trip-packed" data-id="'+esc(id)+'">'+(packed.has(id)?'✓':'')+'</button>')+'</div>';
    };
    return '<header class="v5-header"><h1>Suitcase</h1>'+V.travelModeControl()+'</header>'+V.travelPhaseControl()+ (t.phase==='packing'?V.travelTabs('suitcase'):'')+
      '<section class="travel-plan-summary" aria-live="polite"><span class="travel-kicker">TRAVEL LIGHT</span><div><strong>'+toPack.length+'</strong><b> to pack </b><em>+</em> <strong>'+wornIds.length+'</strong><b> worn</b></div><p>'+ids.length+' total · '+plan.ready.length+' looks ready</p></section>'+
      (ids.length?'<section class="travel-plan-section"><div class="travel-title"><h2>On the plane</h2><span>'+wornIds.length+' pieces</span></div>'+
        (wornIds.length?wornIds.map(id=>row(id,true)).join(''):'<p class="travel-note">Mark what you will wear on the plane so it stays out of the packing checklist.</p>')+'</section>'+
        '<section class="travel-plan-section"><div class="travel-title"><h2>In the suitcase</h2><span>'+checked+' of '+toPack.length+' packed</span></div>'+
        (toPack.length?toPack.map(id=>row(id,false)).join(''):'<p class="travel-note">All selected pieces are marked to wear on the plane.</p>')+
        '<p class="travel-note">Personal essentials are separate.</p></section>':'<section class="travel-plan-section"><p class="travel-note">Choose clothes in Planning to build your suitcase.</p><a class="travel-action-secondary travel-wide" href="looks.html">Back to planning</a></section>')+
      (t.phase==='packing'&&ids.length?'<div class="travel-plan-section"><button class="travel-cta" type="button" data-action="trip-start">Start traveling <span>→</span></button></div>':'');
  }
  function mainView(){
    const travel=V.travel();
    if(travel.mode==='travel')return suitcaseView(travel);
    const m=model();
    const owned=m.pieces.filter(x=>x.owned),miss=m.pieces.filter(x=>!x.owned);
    const list=ui.tab==='owned'?owned:miss;
    const inKind=x=>ui.kind==='All'||x.kind===ui.kind;
    let body='';
    if(ui.tab==='owned'){
      const sort=V.read('fitsWardSortOwned','most');
      const sorted=owned.filter(inKind).sort((a,b)=>bySeason(a,b)||(sort==='least'?(a.worn-b.worn||a.looks-b.looks):(b.worn-a.worn||b.looks-a.looks))||a.p.name.localeCompare(b.p.name));
      const favs=owned.filter(x=>x.star&&inKind(x)).sort((a,b)=>b.looks-a.looks);
      body=ui.rowAll?row('Your favorites',I.heart,favs,ownedLabel,()=>'dark')
        :`${row('Your favorites',I.heart,favs,ownedLabel,()=>'dark')}
        <div class="v5-row-head v5-pad"><h2 class="v5-h2">All owned</h2>${toggle('Sort owned pieces',[['most','Most worn'],['least','Least worn']],sort)}</div>
        ${sorted.length?`<div class="w5-grid">${sorted.map(x=>pieceTile(x,ownedLabel(x),'dark')).join('')}</div>`:'<p class="v5-empty">Nothing owned in this category yet.</p>'}`;
    }else{
      const sort=V.read('fitsWardSortMissing','unlocks');
      const sorted=miss.filter(inKind).sort((a,b)=>bySeason(a,b)||(sort==='looks'?(b.looks-a.looks||b.completes-a.completes):(b.completes-a.completes||b.looks-a.looks))||a.p.name.localeCompare(b.p.name));
      const wish=miss.filter(x=>x.star&&inKind(x)).sort((a,b)=>b.completes-a.completes||b.looks-a.looks);
      body=ui.rowAll?row('Your wishlist',I.bag,wish,missingLabel,missingClass)
        :`${ui.kind==='All'?bestBuy(m):''}
        ${row('Your wishlist',I.bag,wish,missingLabel,missingClass)}
        <div class="v5-row-head v5-pad"><h2 class="v5-h2">All missing</h2>${toggle('Sort missing pieces',[['unlocks','Unlocks most'],['looks','In most looks']],sort)}</div>
        ${sorted.length?`<div class="w5-grid">${sorted.map(x=>pieceTile(x,missingLabel(x),missingClass(x))).join('')}</div>`:'<p class="v5-empty">Nothing missing in this category.</p>'}`;
    }
    const tab=(id,label)=>`<button class="v5-tab${ui.tab===id?' is-active':''}" role="tab" aria-selected="${ui.tab===id}" data-action="tab" data-tab="${id}">${label}</button>`;
    const start=V.read('fitsWardrobeReviewed',false)?'':`<div class="w5-start"><div><strong>Check what you own</strong><span>Tap the pieces you have in one pass. It takes about a minute.</span></div>
      <button class="w5-start-go" type="button" data-action="edit">Start</button><button class="w5-start-close" type="button" data-action="start-dismiss" aria-label="Dismiss">×</button></div>`;
    return`<header class="v5-header"><h1>Wardrobe</h1><button class="w5-edit" type="button" data-action="edit">Edit</button></header>
      ${start}
      ${suggestedSwaps(m)}
      <div class="v5-tabs w5-tabs" role="tablist" aria-label="Wardrobe">${tab('owned',`Owned · ${owned.length}`)}${tab('missing',`Missing · ${miss.length}`)}</div>
      ${chips(list)}
      ${body}
      <a class="v5-hidden-link" href="wardrobe.html?view=hidden"><span>${I.eyeOff}Pieces you hid${m.hiddenPieces.size?` · ${m.hiddenPieces.size}`:''}</span>${I.chevron}</a>`;
  }
  // Edit mode: one list of every piece; tap to mark it owned or missing, then save all changes at once.
  function editView(){
    const m=model(),own=x=>ui.edits.has(x.p.id)?ui.edits.get(x.p.id)==='owned':x.owned;
    const order=x=>V.KINDS.indexOf(x.kind);
    const list=m.pieces.filter(x=>ui.kind==='All'||x.kind===ui.kind).sort((a,b)=>order(a)-order(b)||a.p.name.localeCompare(b.p.name));
    const tile=x=>{const src=img(x.p),on=own(x);return`<button class="w5-pick${on?' is-owned':''}" type="button" data-action="toggle" data-id="${esc(x.p.id)}" aria-pressed="${on}" aria-label="${esc(x.p.name+linkLabel(x))}">
      <span class="w5-tile">${src?`<img src="${esc(src)}" alt="" loading="lazy" onerror="this.classList.add('is-broken')">`:`<span class="w5-noimg">${esc(x.p.name)}</span>`}<span class="w5-check" aria-hidden="true">${on?I.check:''}</span>${linkBadge(x)}</span>
      <span class="w5-pick-name">${esc(x.p.name)}</span></button>`};
    return`<header class="v5-header"><h1>Edit wardrobe</h1><span>${m.pieces.filter(own).length} OWNED</span></header>
      <p class="v5-note">Tap what you own; tap again to mark it missing. Nothing changes until you save.</p>
      ${chips(m.pieces)}
      <div class="w5-grid w5-pick-grid">${list.map(tile).join('')}</div>`;
  }
  function editBar(){
    const n=ui.edits.size;
    return`<div class="w5-editbar" role="region" aria-label="Save wardrobe changes"><span>${n?`${n} ${n===1?'change':'changes'}`:'No changes yet'}</span>
      <button class="w5-editbar-cancel" type="button" data-action="edit-cancel">Cancel</button><button class="w5-editbar-save" type="button" data-action="edit-save"${n?'':' disabled'}>Save</button></div>`;
  }
  function hiddenView(){
    const st=V.state(),hidden=V.read('fitsHiddenPieces',[]).map(V.piece).filter(Boolean);
    return`<div class="v5-back-row"><a class="v5-back" href="wardrobe.html">${I.back}Wardrobe</a></div>
      <header class="v5-header"><h1>Pieces you hid</h1><span>${hidden.length}</span></header>
      <p class="v5-note">Hidden pieces don’t show in Wardrobe or count toward Best next buy.</p>
      ${hidden.length?`<div class="w5-grid">${hidden.map(p=>`<div class="v5-card-wrap">${pieceTile({p,inSeason:true},V.owned(p.id,st)?'Owned':'Missing','plain')}<button class="v5-unhide" type="button" data-action="unhide" data-id="${esc(p.id)}">Unhide</button></div>`).join('')}</div>`:'<p class="v5-empty">You haven’t hidden any pieces.</p>'}`;
  }
  function render(){
    const y=window.scrollY;
    if(ui.editing)V.hideNav();
    root.innerHTML=ui.editing?`<div class="v5 v5-wide">${editView()}</div>${editBar()}`:`<div class="v5 v5-wide">${ui.view==='hidden'?hiddenView():mainView()}</div>${V.nav('wardrobe')}`;
    window.scrollTo(0,y);
  }
  function closeEdit(){
    ui.editing=false;
    ui.edits.clear();
    if(params.has('edit')){
      const url=new URL(location.href);
      url.searchParams.delete('edit');
      history.replaceState(history.state,'',url);
    }
  }
  root.addEventListener('click',e=>{
    const el=e.target.closest('[data-action]');if(!el)return;
    const a=el.dataset.action;
    if(a==='open-buy'){V.track('nextBuyTap');return}
    e.preventDefault();
    if(a==='trip-packed'){V.travelTogglePacked(el.dataset.id)}
    else if(a==='trip-worn'){V.travelToggleWorn(el.dataset.id)}
    else if(a==='trip-start'){V.setTravel({phase:'traveling'});location.href='looks.html';return}
    else if(a==='tab'){ui.tab=el.dataset.tab;ui.rowAll=false;(window.fitsCollectionSession||sessionStorage).setItem('fitsV5WardTab',ui.tab)}
    else if(a==='suggest-swaps'){ui.showSuggestions=!ui.showSuggestions}
    else if(a==='link-suggestion'){S.link(el.dataset.id,el.dataset.other);V.track('swapLinked')}
    else if(a==='kind'){ui.kind=el.dataset.value;(window.fitsCollectionSession||sessionStorage).setItem('fitsV5WardKind',ui.kind)}
    else if(a==='sort'){V.write(ui.tab==='owned'?'fitsWardSortOwned':'fitsWardSortMissing',el.dataset.value)}
    else if(a==='row-all'){ui.rowAll=true;window.scrollTo(0,0)}
    else if(a==='row-back'){ui.rowAll=false}
    else if(a==='edit'){ui.editing=true;ui.edits=new Map();window.scrollTo(0,0);V.track('wardrobeEditOpen')}
    else if(a==='toggle'){
      const id=el.dataset.id,saved=V.owned(id,V.state())?'owned':'missing',cur=ui.edits.get(id)||saved,next=cur==='owned'?'missing':'owned';
      next===saved?ui.edits.delete(id):ui.edits.set(id,next);
    }
    else if(a==='edit-cancel'){closeEdit()}
    else if(a==='edit-save'){
      const w=V.read('fitsWardrobe',{});ui.edits.forEach((v,id)=>{w[id]=v});V.write('fitsWardrobe',w);
      V.write('fitsWardrobeReviewed',true);V.track('wardrobeEditSave');closeEdit();
    }
    else if(a==='start-dismiss'){V.write('fitsWardrobeReviewed',true)}
    else if(a==='unhide'){const h=new Set(V.read('fitsHiddenPieces',[]));h.delete(el.dataset.id);V.write('fitsHiddenPieces',[...h])}
    render();
  });
  window.addEventListener('storage',e=>{if(/^fits/.test(e.key||''))render()});
  window.addEventListener('pageshow',e=>{if(e.persisted)render()});
  window.addEventListener('fitstravelchange',render);
  V.track('wardrobeOpen');
  if(editOnEntry)V.track('wardrobeEditOpen');
  render();
})();
