(()=>{
  const D=window.FITS_DATA;if(!D)return;
  const safe=(key,fallback)=>{try{const raw=(window.fitsCollectionLocal||localStorage).getItem(key);return raw?JSON.parse(raw):fallback}catch(e){return fallback}};
  const piece=id=>(D.pieces||[]).find(p=>p.id===id);
  const text=p=>`${p?.name||''} ${p?.category||''}`.toLowerCase();
  const isWinterCoat=p=>/overcoat|topcoat|wool coat|winter coat|parka|puffer|trench|gab[aá]n/.test(text(p));
  const isOuterLayer=p=>/overcoat|topcoat|coat|parka|puffer|trench|gab[aá]n|jacket|blazer|overshirt|bomber/.test(text(p));
  const sweaterClasses=['knit','heavy-knit','cardigan'];
  const isJacket=p=>['casual-jacket','leather-jacket'].includes(window.FITS_CLIMATE?.classify(p).cls)
    &&!/vest|waistcoat/.test(text(p));
  const isSweater=p=>sweaterClasses.includes(window.FITS_CLIMATE?.classify(p).cls);
  function hasLongSleeves(p){
    const name=text(p);
    if(/short[- ]sleeve/.test(name))return false;
    const type=window.FITS_CLIMATE?.classify(p).cls;
    return isSweater(p)||['shirt','linen-shirt','long-sleeve-light','blazer','overshirt'].includes(type)
      ||/long[- ]sleeve|sweatshirt|hoodie/.test(name);
  }
  const wardrobe=()=>safe('fitsWardrobe',{});
  const owned=(p,w=wardrobe())=>w[p.id]==='owned'||(!w[p.id]&&p.status==='owned');
  const piecesFor=look=>(look?.pieces||[]).map(piece).filter(Boolean);
  const hasWinterCoat=look=>piecesFor(look).some(isWinterCoat);
  const hasLongBottom=pieces=>pieces.some(p=>p.category==='Pants')&&!pieces.some(p=>/shorts?|bermuda/i.test(p.name));
  const canLayer=look=>{
    const ps=piecesFor(look);
    return !ps.some(p=>isWinterCoat(p)||isJacket(p))&&ps.some(hasLongSleeves)&&hasLongBottom(ps);
  };
  const canWearWithoutCoat=look=>{
    const ps=piecesFor(look);
    return !ps.some(isWinterCoat)&&hasLongBottom(ps)&&(look.climate?.seasons.includes('Winter')||ps.some(isJacket));
  };
  const coats=()=>D.pieces.filter(isWinterCoat);
  const ownedCoats=(w=wardrobe())=>coats().filter(p=>owned(p,w));
  const hasSweater=look=>piecesFor(look).some(isSweater);
  const selections=()=>safe('fitsWinterLayers',{});
  const selected=look=>{
    const id=selections()[look?.id],p=piece(id);
    return p&&isWinterCoat(p)&&owned(p)?p:null;
  };
  const choose=(lookId,pieceId)=>{
    const next=selections();
    if(pieceId)next[lookId]=pieceId;else delete next[lookId];
    (window.fitsCollectionLocal||localStorage).setItem('fitsWinterLayers',JSON.stringify(next));
    window.dispatchEvent(new CustomEvent('fits:winter-layer-changed',{detail:{lookId,pieceId:pieceId||null}}));
  };
  window.FITS_WINTER_LAYERS={isWinterCoat,isOuterLayer,hasWinterCoat,canLayer,canWearWithoutCoat,hasSweater,coats,ownedCoats,selected,choose,owned};
})();
