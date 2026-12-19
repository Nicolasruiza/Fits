(()=>{
  const D=window.FITS_DATA;if(!D)return;
  const aliases={'beige-buttondown':'owned-cream-buttondown','stone-shirt':'owned-cream-buttondown','green-buttonup':'olive-buttondown','cognac-suede-jacket':'brown-suede-jacket','owned-lightblue-microcheck-shirt':'light-blue-oxford','beige-sneakers':'taupe-suede-shoes','beige-shorts':'khaki-shorts',
    'cream-knit-sweater':'cream-crewneck-sweater',
    'brown-leather-jacket':'owned-dark-brown-leather-cafe-racer',
    'lightgrey-polo':'grey-polo',
    'cream-cargo-joggers':'cream-joggers'
  };
  const canonical=id=>Object.hasOwn(aliases,id)?aliases[id]:id;
  const names=[
    [/Cream knit(?: sweater)?(?=\s*(?:\+|$))/gi,'Cream crewneck sweater'],
    [/Brown leather jacket/gi,'Dark brown leather café racer'],
    [/Light grey polo(?: shirt)?/gi,'Grey polo'],
    [/Cream cargo joggers/gi,'Cream joggers']
  ];
  const rename=name=>names.reduce((text,[pattern,replacement])=>text.replace(pattern,replacement),name);
  window.FITS_CANONICAL_PIECE=canonical;

  // Older mockups used the light blue Oxford. The confirmed white linen pinstripe is now kept distinct.
  const legacyStripedSlot=new Set(['look-navy-blazer-striped-shirt-beige-chinos','look-navy-vneck-striped-shirt-charcoal-dress','look-65','look-89']);
  D.looks.forEach(look=>{
    if(legacyStripedSlot.has(look.id))look.pieces=[...new Set((look.pieces||[]).map(id=>id==='striped-blue-linen-shirt'?'light-blue-oxford':id))];
  });
  const oxfordName=/Blue striped linen shirt|Striped linen shirt|Blue striped shirt|Light blue micro-check shirt/i;

  Object.entries(aliases).forEach(([from,to])=>{
    D.looks.forEach(look=>{
      if(!Array.isArray(look.pieces))return;
      look.pieces=[...new Set(look.pieces.map(id=>id===from?to:id))];
      if(from==='beige-buttondown'||from==='stone-shirt')look.name=look.name.replace(/Beige shirt|Stone shirt/i,'Cream shirt');
      if(from==='green-buttonup')look.name=look.name.replace(/Green button-up/i,'Olive button-down');
      if(from==='cognac-suede-jacket')look.name=look.name.replace(/Cognac suede jacket/i,'Brown suede jacket');
      if(to==='light-blue-oxford')look.name=look.name.replace(oxfordName,'Light blue Oxford');
    });
    const oldPiece=D.pieces.find(p=>p.id===from),kept=D.pieces.find(p=>p.id===to);
    if(oldPiece&&kept&&oldPiece.status==='owned')kept.status='owned';
    D.pieces=D.pieces.filter(p=>p.id!==from);
  });

  D.looks.forEach(look=>{look.name=rename(look.name)});
  D.families.forEach(f=>{f.name=rename(f.name.replace(/Cognac suede/i,'Brown suede').replace(oxfordName,'Light blue Oxford'))});

  const roles={
    'light-blue-dress-shirt':{label:'Dress shirt · solid light blue',note:'A smooth solid dress shirt for tailored trousers and sharper office combinations.'},
    'light-blue-oxford':{label:'Oxford · smart casual',note:'A sturdier, more relaxed shirt for the office and the weekend, from spring to autumn, with chinos, denim, knitwear and unstructured layers.'},
    'black-dress-trousers':{label:'Dress trousers · black',note:'Tailored black trousers for the most formal dark combinations.'},
    'dark-charcoal-dress-trousers':{label:'Dress trousers · dark charcoal',note:'Near-black tailored trousers that remain visibly grey beside black pieces.'},
    'grey-dress-trousers':{label:'Dress trousers · grey',note:'Medium-grey tailored trousers with a pressed crease.'},
    'navy-dress-trousers':{label:'Dress trousers · navy',note:'Tailored navy trousers for dress-shirt and cap-toe combinations.'},
    'owned-cream-buttondown':{label:'Neutral shirt · versatile layer',note:'One cream shirt now covers the former beige and stone suggestions across casual and dressed-up looks.'},
    'olive-buttondown':{label:'Casual shirt · earthy neutral',note:'One olive shirt now covers both green suggestions without duplicating the same wardrobe role.'},
    'brown-suede-jacket':{label:'Suede jacket · warm brown',note:'One brown suede jacket covers the dark-brown and cognac references across all associated looks.'}
  };
  Object.entries(roles).forEach(([id,meta])=>{const p=D.pieces.find(x=>x.id===id);if(p)Object.assign(p,{styleRole:meta.label,styleNote:meta.note})});

  // Record the ownership baseline before the legacy migrations can populate storage.
  let ownershipDefaults='empty';
  try{
    const stored=localStorage.getItem('fitsWardrobe');
    ownershipDefaults=localStorage.getItem('fitsWardrobeDefaults')||(stored===null?'empty':'legacy');
    localStorage.setItem('fitsWardrobeDefaults',ownershipDefaults);
    const wardrobe=JSON.parse(stored||'{}');let changed=false;
    Object.entries(aliases).forEach(([from,to])=>{if(!Object.hasOwn(wardrobe,from))return;if(wardrobe[from]==='owned')wardrobe[to]='owned';delete wardrobe[from];changed=true});
    // Once: the user confirmed (2026-10-27) they own the light blue Oxford, even if Edit mode had marked it missing.
    if(!localStorage.getItem('fitsOxfordOwnedConfirmed')){if(wardrobe['light-blue-oxford']!=='owned'&&Object.hasOwn(wardrobe,'light-blue-oxford')){wardrobe['light-blue-oxford']='owned';changed=true}localStorage.setItem('fitsOxfordOwnedConfirmed','1')}
    // Once: the summer linen wardrobe was confirmed while adding the 2026-10-28 summer look set.
    if(ownershipDefaults==='legacy'&&!localStorage.getItem('fitsSummerLinenOwnedConfirmed')){
      ['grey-tee','white-linen-shirt','beige-linen-shirt','navy-linen-shirt','pink-linen-shirt','white-linen-shorts','cream-linen-trousers','navy-linen-trousers','navy-tailored-shorts'].forEach(id=>{if(!Object.hasOwn(wardrobe,id)){wardrobe[id]='owned';changed=true}});
      localStorage.setItem('fitsSummerLinenOwnedConfirmed','1');
    }
    // Once for existing wardrobes: this linen shirt was confirmed as a separate owned piece.
    if(ownershipDefaults==='legacy'&&!localStorage.getItem('fitsWhitePinstripeLinenConfirmed')){
      if(!Object.hasOwn(wardrobe,'striped-blue-linen-shirt')){wardrobe['striped-blue-linen-shirt']='owned';changed=true}
      localStorage.setItem('fitsWhitePinstripeLinenConfirmed','1');
    }
    // These travel tops are separate pieces confirmed in the user's existing closet.
    if(ownershipDefaults==='legacy'&&!localStorage.getItem('fitsMiamiHollisterDedicatedTopsConfirmed')){
      for(const id of ['owned-br-slate-blue-tee','owned-br-smoky-olive-tee','owned-br-sage-grey-tee','owned-br-ink-one-button-polo']){
        if(!Object.hasOwn(wardrobe,id)){wardrobe[id]='owned';changed=true}
      }
      localStorage.setItem('fitsMiamiHollisterDedicatedTopsConfirmed','1');
    }
    if(changed)localStorage.setItem('fitsWardrobe',JSON.stringify(wardrobe));
    ['fitsWishlistPieces','fitsHiddenPieces'].forEach(key=>{const values=JSON.parse(localStorage.getItem(key)||'[]');if(!Array.isArray(values))return;const migrated=[...new Set(values.map(id=>aliases[id]||id))];if(migrated.join('|')!==values.join('|'))localStorage.setItem(key,JSON.stringify(migrated))});
    function migrate(key,transform){
      const previous=JSON.parse(localStorage.getItem(key)||'{}');
      const next=transform(previous);
      if(JSON.stringify(next)!==JSON.stringify(previous))localStorage.setItem(key,JSON.stringify(next));
    }
    migrate('fitsClosetSwaps',swaps=>Object.fromEntries(Object.entries(swaps).map(([lookId,map])=>{
      const next={};
      for(const [original,replacement] of Object.entries(map||{})){
        const from=canonical(original),to=canonical(replacement);
        if(from!==to&&(from===original||!Object.hasOwn(next,from)))next[from]=to;
      }
      return [lookId,next];
    })));
    migrate('fitsRejectedSwaps',swaps=>Object.fromEntries(Object.entries(swaps).map(([lookId,map])=>{
      const next={};
      for(const [original,replacements] of Object.entries(map||{})){
        const from=canonical(original);
        next[from]=[...new Set([...(next[from]||[]),...replacements.map(canonical)])].filter(to=>to!==from);
      }
      return [lookId,next];
    })));
    migrate('fitsInterchangeable',groups=>{
      const next={};
      for(const [original,replacements] of Object.entries(groups)){
        const from=canonical(original);
        const links=[...new Set([...(next[from]||[]),...replacements.map(canonical)])].filter(to=>to!==from);
        if(links.length)next[from]=links;
      }
      return next;
    });
  }catch(_){/* The catalog still works when storage is unavailable. */}
  window.FITS_WARDROBE_DEFAULTS=ownershipDefaults;
})();
