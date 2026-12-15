(()=>{
  const D=window.FITS_DATA;if(!D)return;
  const piece=id=>(D.pieces||[]).find(p=>p.id===id);
  const safe=(key,fallback)=>{try{const raw=(window.fitsCollectionLocal||localStorage).getItem(key);return raw?JSON.parse(raw):fallback}catch(e){return fallback}};
  const owned=(id,wardrobe)=>wardrobe?.[id]==='owned'||(!wardrobe?.[id]&&piece(id)?.status==='owned');
  // Interchangeable pieces are chosen by the user (Wardrobe > piece > Interchangeable with), always both ways
  // and only within one category. The map is {pieceId:[otherPieceIds]}.
  const readGroups=()=>safe('fitsInterchangeable',{});
  const interchangeable=(id,groups=readGroups())=>(groups?.[id]||[]).filter(other=>piece(other)&&piece(other).category===piece(id)?.category);
  function link(a,b){
    if(!piece(a)||!piece(b)||a===b||piece(a).category!==piece(b).category)return;
    const groups=readGroups();
    groups[a]=[...new Set([...(groups[a]||[]),b])];
    groups[b]=[...new Set([...(groups[b]||[]),a])];
    (window.fitsCollectionLocal||localStorage).setItem('fitsInterchangeable',JSON.stringify(groups));
  }
  function unlink(a,b){
    const groups=readGroups();
    groups[a]=(groups[a]||[]).filter(x=>x!==b);groups[b]=(groups[b]||[]).filter(x=>x!==a);
    [a,b].forEach(k=>{if(!groups[k].length)delete groups[k]});
    (window.fitsCollectionLocal||localStorage).setItem('fitsInterchangeable',JSON.stringify(groups));
  }
  function resolve(look,wardrobe,swaps=safe('fitsClosetSwaps',{}),groups=readGroups(),rejected=safe('fitsRejectedSwaps',{})){
    const unavailable=new Set(look.pieces||[]);
    const originals=[...unavailable].filter(id=>!owned(id,wardrobe));
    const matches=new Map();
    const candidates=new Map(originals.map(id=>{
      const preferred=swaps?.[look.id]?.[id],blocked=rejected?.[look.id]?.[id]||[];
      const available=interchangeable(id,groups).filter(other=>
        owned(other,wardrobe)&&!unavailable.has(other)&&(other===preferred||!blocked.includes(other)));
      available.sort((a,b)=>Number(b===preferred)-Number(a===preferred)||a.localeCompare(b));
      return [id,available];
    }));
    // Find the most replacements possible while using each owned piece only once.
    function match(id,visited){
      for(const other of candidates.get(id)){
        if(visited.has(other))continue;
        visited.add(other);
        if(!matches.has(other)||match(matches.get(other),visited)){
          matches.set(other,id);
          return true;
        }
      }
      return false;
    }
    const missing=originals.filter(id=>!match(id,new Set()));
    const byOriginal=new Map([...matches].map(([other,id])=>[id,other]));
    const replacements=originals.filter(id=>byOriginal.has(id)).map(id=>({
      original:piece(id),replacement:piece(byOriginal.get(id))
    }));
    return {missing,replacements};
  }
  const accepted=(look,wardrobe,swaps)=>resolve(look,wardrobe,swaps).replacements;
  const missing=(look,wardrobe,swaps)=>resolve(look,wardrobe,swaps).missing;
  const suggestions=[
    ['white-tee','white-long-sleeve-crew-neck-tee'],
    ['white-tee','white-polo'],
    ['white-long-sleeve-crew-neck-tee','white-polo'],
    ['navy-crewneck','navy-vneck-sweater'],
    ['owned-black-vneck','dark-crewneck'],
    ['owned-brown-leather-captoe','brown-casual-shoes'],
    ['owned-darkbrown-suede-italian-laceup','darkbrown-suede-loafers']
  ];
  function reject(lookId,originalId,replacementId){const all=safe('fitsRejectedSwaps',{}),ids=new Set(all?.[lookId]?.[originalId]||[]);ids.add(replacementId);all[lookId]={...(all[lookId]||{}),[originalId]:[...ids]};(window.fitsCollectionLocal||localStorage).setItem('fitsRejectedSwaps',JSON.stringify(all))}
  function clearRejected(lookId,originalId){
    const all=safe('fitsRejectedSwaps',{});
    if(!all[lookId])return;
    delete all[lookId][originalId];
    if(!Object.keys(all[lookId]).length)delete all[lookId];
    (window.fitsCollectionLocal||localStorage).setItem('fitsRejectedSwaps',JSON.stringify(all));
  }
  function remove(lookId,originalId){const all=safe('fitsClosetSwaps',{});if(all[lookId]){delete all[lookId][originalId];if(!Object.keys(all[lookId]).length)delete all[lookId]}(window.fitsCollectionLocal||localStorage).setItem('fitsClosetSwaps',JSON.stringify(all))}
  // Seed close substitutes once so removing them in Wardrobe remains effective.
  try{
    const key='fitsTanTaupeChelseaLinked';
    if(!(window.fitsCollectionLocal||localStorage).getItem(key)){
      link('tan-chelsea','taupe-suede-chelsea');
      (window.fitsCollectionLocal||localStorage).setItem(key,'1');
    }
    const teeKey='fitsNeutralTeesLinked';
    if(!(window.fitsCollectionLocal||localStorage).getItem(teeKey)){
      link('white-tee','offwhite-tee');
      (window.fitsCollectionLocal||localStorage).setItem(teeKey,'1');
    }
  }catch(_){}
  window.FITS_SWAPS={owned,interchangeable,link,unlink,readGroups,suggestions,resolve,accepted,missing,reject,clearRejected,remove,read:()=>safe('fitsClosetSwaps',{})};
})();
