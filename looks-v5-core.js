/* Fits v5 core: readiness, season, occasion and "best next buy" logic shared by
   looks.html and next-buy.html. Reads the same (window.fitsCollectionLocal||localStorage) keys as the classic app,
   so wardrobe, favorites, hidden looks, swaps and wear history carry over. */
(()=>{
  const D=window.FITS_DATA,C=window.FITS_CLIMATE,S=window.FITS_SWAPS;
  if(!D)return;
  const women=window.FITS_COLLECTION==='women';

  const read=(key,fallback)=>{try{const raw=(window.fitsCollectionLocal||localStorage).getItem(key);return raw?JSON.parse(raw):fallback}catch(e){return fallback}};
  const write=(key,value)=>{try{(window.fitsCollectionLocal||localStorage).setItem(key,JSON.stringify(value))}catch(e){}};
  const todayKey=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};

  const pieceById=new Map((D.pieces||[]).map(p=>[p.id,p]));
  const lookById=new Map((D.looks||[]).map(l=>[l.id,l]));
  const piece=id=>pieceById.get(id);
  const look=id=>lookById.get(id);

  function state(){
    return{
      wardrobe:read('fitsWardrobe',{}),
      swaps:read('fitsClosetSwaps',{}),
      swapGroups:S?.readGroups(),
      rejectedSwaps:read('fitsRejectedSwaps',{}),
      saved:read('fitsSavedVariants',{}),
      hidden:new Set(read('fitsHiddenLooks',[])),
      wishlist:new Set(read('fitsWishlistPieces',[])),
      weather:read('fitsWeatherHome',null)
    };
  }
  const owned=(id,st)=>S?S.owned(id,st.wardrobe):(st.wardrobe[id]==='owned'||(!st.wardrobe[id]&&piece(id)?.status==='owned'));
  const readiness=(l,st)=>S?S.resolve(l,st.wardrobe,st.swaps,st.swapGroups,st.rejectedSwaps)
    :{missing:(l.pieces||[]).filter(id=>!owned(id,st)),replacements:[]};
  const missing=(l,st)=>readiness(l,st).missing;

  /* ---------- Season: decided by the week's weather, overridable for today only ---------- */
  const SEASONS=women?['All','Summer','Transition']:['Summer','Transition','Winter'];
  function seasonFromMonth(d=new Date()){const m=d.getMonth();return m>=5&&m<=7?'Summer':(m===11||m<=2)?'Winter':'Transition'}
  function autoSeason(w){
    if(!C)return seasonFromMonth();
    const week=Array.isArray(w?.week)?w.week.filter(d=>Number.isFinite(d.hi)&&Number.isFinite(d.lo)):[];
    if(week.length>=3){
      const votes={Summer:0,Transition:0,Winter:0};
      week.forEach(d=>{votes[C.weatherContext({temp:(d.hi+d.lo)/2,maxTemp:d.hi}).season]++});
      return Object.entries(votes).sort((a,b)=>b[1]-a[1]||(a[0]==='Transition'?-1:1))[0][0];
    }
    if(w&&Number.isFinite(Number(w.temp)))return C.weatherContext(w).season;
    return seasonFromMonth();
  }
  function season(st=state()){
    const o=read('fitsSeasonV5',null);
    if(o&&o.date===todayKey()&&SEASONS.includes(o.season))return{season:o.season,auto:false,autoSeason:autoSeason(st.weather)};
    const s=women?'All':autoSeason(st.weather);return{season:s,auto:true,autoSeason:s};
  }
  function setSeason(value){
    if(!value)(window.fitsCollectionLocal||localStorage).removeItem('fitsSeasonV5');
    else write('fitsSeasonV5',{season:value,date:todayKey()});
  }
  function seasonMatch(l,s){
    if(s==='All')return true;
    const list=l.climate?.seasons||(C?C.classifyLook(l).seasons:['Transition']);
    return list.includes(s)||(s==='Winter'&&!!l.winterLayerable);
  }

  /* ---------- Occasion: weekday = Office, weekend = Weekend, overridable for today ---------- */
  const OCCASIONS=women?['Office','Weekend','Dinner']:['Office','Weekend','Dinner','Travel'];
  // Garment groups come from garment-kinds.js, shared with Wardrobe and the classic Looks.
  const K=window.FITS_KINDS,GARMENTS=['All',...K.LOOK_GARMENTS];
  function autoOccasion(d=new Date()){const day=d.getDay();return day===0||day===6?'Weekend':'Office'}
  function occasion(){
    const o=read('fitsOccasionV5',null);
    if(o&&o.date===todayKey()&&(o.value==='All'||OCCASIONS.includes(o.value)))return{occasion:o.value,auto:false};
    return{occasion:women?'All':autoOccasion(),auto:true};
  }
  function setOccasion(value){write('fitsOccasionV5',{value,date:todayKey()})}
  const occasionMatch=(l,o)=>o==='All'||(l.badges||[]).includes(o);

  /* ---------- Style: how dressed-up (formality-rules.js), defaulting from the occasion ---------- */
  const STYLES=window.FITS_FORMALITY?.STYLES||['Relaxed','Smart casual','Sharp'];
  const STYLE_DEFAULTS={Office:['Smart casual','Sharp'],Weekend:['Relaxed','Smart casual'],Dinner:['Smart casual','Sharp'],Travel:['Relaxed','Smart casual']};
  // A choice made today sticks to the occasion it was made for; a new occasion or a new day starts from its default.
  function styles(occ){
    const o=read('fitsStyleV5',null);
    if(o&&o.date===todayKey()&&o.occasion===occ&&Array.isArray(o.values)&&o.values.some(v=>STYLES.includes(v)))return{values:o.values.filter(v=>STYLES.includes(v)),auto:false};
    return{values:STYLE_DEFAULTS[occ]||STYLES,auto:true};
  }
  function setStyles(occ,values){
    if(values)write('fitsStyleV5',{occasion:occ,values,date:todayKey()});else (window.fitsCollectionLocal||localStorage).removeItem('fitsStyleV5');
  }
  const styleMatch=(l,list)=>!list||!l.style||list.includes(l.style);
  const garmentKind=K.garment;
  const garmentMatch=(l,g)=>!g||g==='All'||(l.pieces||[]).some(id=>garmentKind(piece(id))===g);

  /* ---------- Warmth label and sort ---------- */
  function feel(l){
    const t=l.climate?.thermal||['Mild'];
    if(t.length===1)return t[0];
    return t.includes('Mild')?'Mild':t[0];
  }
  const warmth=l=>Number(l.climate?.warmth)||0;

  const RECENT_WINDOW=14*86400000;
  function isNewLook(look,today=todayKey()){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(look.publishedOn||''))return false;
    const age=Date.parse(today)-Date.parse(look.publishedOn);
    return age>=0&&age<RECENT_WINDOW;
  }

  /* ---------- Families: one card per family, showing its closest variant ---------- */
  function familyCards(opts={}){
    const st=opts.state||state(),s=opts.season,o=opts.occasion||'All',g=opts.garment||'All',sty=opts.styles,includeHidden=!!opts.hiddenOnly;
    const out=[],today=todayKey();
    (D.families||[]).forEach(f=>{
      const variants=(f.looks||[]).map(look).filter(Boolean)
        .filter(l=>includeHidden?st.hidden.has(l.id):!st.hidden.has(l.id))
        .filter(l=>!opts.lookFilter||opts.lookFilter(l))
        .filter(l=>opts.withoutCoat?window.FITS_WINTER_LAYERS?.canWearWithoutCoat(l):!s||seasonMatch(l,s))
        .filter(l=>occasionMatch(l,o))
        .filter(l=>styleMatch(l,sty))
        .filter(l=>garmentMatch(l,g))
        .filter(l=>!opts.coat||l.pieces.includes(opts.coat.id)||window.FITS_WINTER_LAYERS?.canLayer(l));
      if(!variants.length)return;
      const recent=variants.filter(l=>isNewLook(l,today));
      const eligible=opts.newOnly?recent:variants;
      if(!eligible.length)return;
      const ranked=eligible.map(l=>{
        const result=readiness(l,st);
        return {look:l,missing:result.missing,swapCount:result.replacements.length};
      }).sort((a,b)=>a.missing.length-b.missing.length||(!a.missing.length?a.swapCount-b.swapCount:0)||(opts.newOnly?b.look.publishedOn.localeCompare(a.look.publishedOn):0)||(st.saved[b.look.id]?1:0)-(st.saved[a.look.id]?1:0)||(a.look.id===f.hero?-1:b.look.id===f.hero?1:0));
      const byGroup=new Map();
      for(const item of ranked){
        const group=opts.groupBy?.(item.look)||'';
        if(!byGroup.has(group))byGroup.set(group,[]);
        byGroup.get(group).push(item);
      }
      for(const [group,items] of byGroup){
        const best=items[0],newBadge=items.some(item=>isNewLook(item.look,today))
          ?(f.looks.every(id=>isNewLook(look(id)||{},today))?'New':'New variant'):'';
        out.push({family:f,look:best.look,missing:best.missing,swapCount:best.swapCount,saved:items.some(item=>st.saved[item.look.id]),newBadge,group,coat:opts.coat,eligible:items.map(item=>item.look)});
      }
    });
    return out;
  }
  // Winter Everyday can bring in a long list of coat-compatible variants.
  // Group the same upper outfit, not different shirts/jackets or an assigned pants group.
  function compactWinterCards(cards,st=state()){
    if(women)return cards;
    const groups=new Map();
    const kindOf=p=>K.kind(p);
    for(const card of cards){
      const l=card.look;
      const upper=l.pieces.map(piece).filter(p=>p&&
        !['Pants','Shorts','Shoes','Accessory','Accessories'].includes(p.category)&&
        !['Pants','Shorts','Shoes','Accessories'].includes(kindOf(p))).map(p=>p.id).sort();
      // Styling can change the silhouette even for identical garments.
      const key=upper.length?JSON.stringify([card.group,l.style,l.styling||'',upper]):l.id;
      const set=groups.get(key)||[];set.push(card);groups.set(key,set);
    }
    return [...groups.values()].map(set=>{
      if(set.length===1)return set[0];
      const ranked=set.flatMap(c=>(c.eligible||[c.look]).map(l=>({card:c,look:l,res:readiness(l,st)})));
      ranked.sort((a,b)=>a.res.missing.length-b.res.missing.length
        ||Number(!!st.saved[b.look.id])-Number(!!st.saved[a.look.id])
        ||a.res.replacements.length-b.res.replacements.length
        ||Number(b.look.id===b.card.look.id)-Number(a.look.id===a.card.look.id));
      const best=ranked[0];
      const ids=[...new Set([best.look.id,...ranked.map(x=>x.look.id),...set.flatMap(c=>c.family.looks)])];
      return {...best.card,look:best.look,missing:best.res.missing,swapCount:best.res.replacements.length,
        family:{...best.card.family,looks:ids},winterVariants:ids,
        saved:ranked.some(x=>st.saved[x.look.id]),newBadge:best.card.newBadge};
    });
  }
  // Shorts always lead the Warmer order (and close the Colder one), whatever the rest of the outfit adds.
  const hasShorts=l=>(l.pieces||[]).some(id=>garmentKind(piece(id))==='Shorts');
  function sortByWarmth(cards,dir){
    const k=dir==='colder'?-1:1;
    const score=card=>warmth(card.look)+(card.coat&&!card.look.pieces.includes(card.coat.id)
      ?(C?.pieceWarmth(card.coat)||0)+(C?.config.layerBonus||0):0);
    const sweaterFirst=(a,b)=>a.coat&&b.coat
      ?Number(window.FITS_WINTER_LAYERS.hasSweater(a.look))-Number(window.FITS_WINTER_LAYERS.hasSweater(b.look)):0;
    return[...cards].sort((a,b)=>k*((hasShorts(b.look)-hasShorts(a.look))||sweaterFirst(a,b)||(score(a)-score(b))));
  }

  /* ---------- Best next buy ----------
     Rank each missing piece by the looks where it is the LAST missing piece (wearable the
     day it arrives). Ties go to the piece that appears in more looks. Hidden looks never count. */
  function nextBuys(st=state()){
    const looks=(D.looks||[]).filter(l=>!st.hidden.has(l.id));
    const stats=new Map();
    const get=id=>{if(!stats.has(id))stats.set(id,{id,piece:piece(id),completes:[],appears:[],closer:{1:[],2:[]}});return stats.get(id)};
    looks.forEach(l=>{
      const m=missing(l,st);
      m.forEach(id=>{
        const s=get(id);s.appears.push(l);
        if(m.length===1)s.completes.push(l);
        else if(m.length===2)s.closer[1].push(l);
        else if(m.length===3)s.closer[2].push(l);
      });
    });
    return[...stats.values()].filter(s=>s.piece&&s.completes.length)
      .sort((a,b)=>b.completes.length-a.completes.length||b.appears.length-a.appears.length);
  }
  // Best second piece to buy together with `id`: maximises looks that become complete.
  function betterTogether(id,st=state()){
    const looks=(D.looks||[]).filter(l=>!st.hidden.has(l.id));
    const partners=new Map();
    looks.forEach(l=>{
      const m=missing(l,st);
      if(m.length===2&&m.includes(id)){const other=m.find(x=>x!==id);partners.set(other,(partners.get(other)||[]).concat(l))}
    });
    const solo=looks.filter(l=>{const m=missing(l,st);return m.length===1&&m[0]===id});
    const best=[...partners.entries()].sort((a,b)=>b[1].length-a[1].length)[0];
    if(!best)return null;
    const partnerSolo=looks.filter(l=>{const m=missing(l,st);return m.length===1&&m[0]===best[0]});
    return{partner:piece(best[0]),pairLooks:best[1],total:solo.length+best[1].length+partnerSolo.length};
  }
  function pairsWithOwned(id,st=state()){
    const counts=new Map();
    (D.looks||[]).filter(l=>!st.hidden.has(l.id)&&(l.pieces||[]).includes(id)).forEach(l=>{
      (l.pieces||[]).forEach(p=>{if(p!==id&&owned(p,st)&&piece(p)?.category!=='Accessory')counts.set(p,(counts.get(p)||0)+1)});
    });
    return[...counts.entries()].sort((a,b)=>b[1]-a[1]).map(([p,n])=>({piece:piece(p),count:n})).filter(x=>x.piece);
  }
  const pieceImage=id=>(window.PIECE_IMAGES&&window.PIECE_IMAGES[id])||(window.FITS_CATALOG_IMAGES&&window.FITS_CATALOG_IMAGES[id])||'';
  const detailHref=(l,coat)=>`detail.html?family=${encodeURIComponent(l.family||'')}&look=${encodeURIComponent(l.id)}${coat?`&coat=${encodeURIComponent(coat.id)}`:''}`;

  const escHtml=s=>String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  /* The "Best next buy" card shown on Looks and on Wardrobe; both lead to next-buy.html. */
  function bestBuyCard(st=state()){
    const top=nextBuys(st)[0];
    if(!top)return'';
    const img=pieceImage(top.id),thumbs=top.completes.slice(0,5),more=top.completes.length-thumbs.length;
    return `<a class="v5-buy" href="next-buy.html?piece=${encodeURIComponent(top.id)}" data-action="open-buy">
      <div class="v5-buy-head">${img?`<img class="v5-buy-piece" src="${escHtml(img)}" alt="" onerror="this.classList.add('is-broken')">`:''}
        <div><span class="v5-kicker">Best next buy</span><strong>${escHtml(top.piece.name)}</strong><span>Makes ${top.completes.length} ${top.completes.length===1?'look':'looks'} fully wearable</span></div></div>
      <div class="v5-buy-thumbs">${thumbs.map(l=>`<img src="${escHtml(l.image)}" alt="" loading="lazy" onerror="this.classList.add('is-broken')">`).join('')}${more>0?`<span>+${more}</span>`:''}</div></a>`;
  }

  /* ---------- Light usage log for the A/B comparison (local only) ---------- */
  function track(event){
    const log=read('fitsV5Events',{}),day=todayKey(),ui=read('fitsUI','v5');
    log[day]=log[day]||{};log[day][ui]=log[day][ui]||{};
    log[day][ui][event]=(log[day][ui][event]||0)+1;
    const days=Object.keys(log).sort();while(days.length>120)delete log[days.shift()];
    write('fitsV5Events',log);
  }

  /* ---------- Pieces: kind (category chip), season fit, wear counts ---------- */
  const KINDS=K.KINDS,pieceKind=K.kind;
  // A piece is out of season when it clearly belongs to the opposite end of the year.
  function pieceInSeason(p,s){
    if(!C)return true;
    const g=C.classify(p);
    if(s==='Winter')return!['shorts','open-shoes'].includes(g.cls);
    if(s==='Summer')return!(g.heavy||g.cls==='heavy-knit');
    return true;
  }
  function wearRecords(){
    const wear=read('fitsWearHistory',{});
    return Object.entries(wear).flatMap(([id,dates])=>lookById.has(id)&&Array.isArray(dates)?[...new Set(dates)].filter(d=>/^\d{4}-\d{2}-\d{2}$/.test(d)).map(date=>({lookId:id,date})):[]).sort((a,b)=>b.date.localeCompare(a.date));
  }
  function pieceWearCounts(records){
    const counts=new Map();
    records.forEach(r=>(look(r.lookId)?.pieces||[]).forEach(id=>counts.set(id,(counts.get(id)||0)+1)));
    return counts;
  }
  function logWear(lookId,dateKey=todayKey()){
    const wear=read('fitsWearHistory',{}),list=new Set(wear[lookId]||[]);
    list.add(dateKey);wear[lookId]=[...list].sort();write('fitsWearHistory',wear);
  }
  function unlogWear(lookId,dateKey){
    const wear=read('fitsWearHistory',{});
    wear[lookId]=(wear[lookId]||[]).filter(d=>d!==dateKey);if(!wear[lookId].length)delete wear[lookId];
    write('fitsWearHistory',wear);
    const occasions=read('fitsTodayWearOccasionsV1',{});
    if(occasions[dateKey]?.id===lookId){
      delete occasions[dateKey];
      write('fitsTodayWearOccasionsV1',occasions);
    }
  }
  function daysSince(dateKey){
    if(!dateKey)return Infinity;
    const a=new Date(`${dateKey}T12:00:00`),b=new Date(`${todayKey()}T12:00:00`);
    return Math.round((b-a)/86400000);
  }
  function relativeDay(dateKey){
    const d=daysSince(dateKey);
    if(d===Infinity)return'Never worn';
    if(d<=0)return'Today';if(d===1)return'Yesterday';
    if(d<7)return new Date(`${dateKey}T12:00:00`).toLocaleDateString('en-US',{weekday:'short'});
    return`${d} days ago`;
  }
  const pieceHref=id=>`piece.html?id=${encodeURIComponent(id)}`;

  /* ---------- Buying: preferred stores first, then everywhere ---------- */
  // Use a retailer's search when it supports a shareable query. UNIQLO uses a site-restricted
  // product search. "Everywhere else" opens Google Shopping.
  const SHOP_STORES=[
    // "men" in the term pulls in men's styles (they're named "dress shirt", not "button-up"), and the
    // #department=${women?"Women":"Men"} filter then drops women's items; either alone leaves women's results or none.
    {name:'Banana Republic',url:q=>`https://bananarepublic.gapcanada.ca/browse/search.do?searchText=${encodeURIComponent(`${women?"women":"men"} ${q}`)}#department=${women?"Women":"Men"}`},
    // section=MAN opens the search on the Man tab, so the term needs no "men".
    {name:'Zara',url:q=>`https://www.zara.com/ca/en/search?searchTerm=${encodeURIComponent(q)}&section=${women?"WOMAN":"MAN"}`},
    {name:'UNIQLO',url:q=>`https://www.google.com/search?q=${encodeURIComponent(`site:uniqlo.com/ca/en/products ${women?"women":"men"} ${q}`)}`}
  ];
  const everywhereUrl=q=>`https://www.google.com/search?udm=28&q=${encodeURIComponent(`${q} ${women?"women's":"men's"} clothing Canada`)}`;
  function shopLinks(id){
    const p=piece(id);if(!p)return'';
    const query=p.shopQuery||p.name;
    const link=(label,url,cls='')=>`<a class="v5-shop-link${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer"><span>${esc(label)}</span><span aria-hidden="true">↗</span></a>`;
    return`<section class="v5-shop" id="shop" aria-label="Find it to buy"><h2 class="v5-h2">Find it to buy</h2>
      <div class="v5-shop-links">${SHOP_STORES.map(s=>link(s.name,s.url(query))).join('')}${link('Everywhere else',everywhereUrl(query),' is-all')}</div></section>`;
  }

  /* ---------- Shared bottom navigation ---------- */
  const NAV_ICONS={
    looks:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 7a2 2 0 1 0-2-2M12 7v2L3 16h18l-9-7"/></svg>',
    wardrobe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 3v18"/></svg>',
    suitcase:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><rect x="3" y="7" width="18" height="14" rx="3"/><path d="M7 7v14M17 7v14"/></svg>',
    stats:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 20h16M7 20V11M12 20V5M17 20v-6"/></svg>'
  };
  // Looks follows the v5 / classic choice saved by index.html; Wardrobe and Stats exist only in v5.
  // The bar is built once, as the last element of <body>, and kept across re-renders (it is sticky,
  // see looks-v5.css, so it must stay after the page content). Pages still write ${V.nav(key)}
  // into their template (it returns ''), and call hideNav() for views that have no bar.
  function nav(active){
    const inTravel=travel().mode==='travel',context=`${active}:${inTravel?'travel':'everyday'}`;
    const item=(key,href,label,icon=key)=>key===active
      ?`<a class="is-active" href="${href}" aria-current="page">${NAV_ICONS[icon]}<span>${label}</span></a>`
      :`<a href="${href}" aria-label="${label}">${NAV_ICONS[icon]}</a>`;
    let el=document.querySelector('body>.v5-nav');
    if(!el){el=document.createElement('nav');el.className='v5-nav';el.setAttribute('aria-label','Main');document.body.appendChild(el)}
    if(el.dataset.active!==context){el.dataset.active=context;el.innerHTML=`${item('looks',read('fitsUI','v5')==='classic'?'index.html':'looks.html','Looks')}${item('wardrobe','wardrobe.html',inTravel?'Suitcase':'Wardrobe',inTravel?'suitcase':'wardrobe')}${item('stats','stats.html','Stats')}`}
    el.hidden=false;
    return'';
  }
  function hideNav(){const el=document.querySelector('body>.v5-nav');if(el)el.hidden=true}
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  /* ---------- Travel: one explicit packing plan, shared by Planning and Suitcase ----------
     Keep the old selected-look IDs for safe migration. Once an item plan exists the
     item IDs (not the selected looks) are authoritative. */
  const uniqueIds=ids=>[...new Set(Array.isArray(ids)?ids:[])].filter(id=>pieceById.has(id));
  function effectiveTravelPieceIds(l,st=state()){
    const replacements=new Map(readiness(l,st).replacements.map(({original,replacement})=>[original.id,replacement.id]));
    return [...new Set((l.pieces||[]).map(id=>replacements.get(id)||id))];
  }
  function travel(){
    const saved=read('fitsTravelV1',{})||{};
    const selected=[...new Set(Array.isArray(saved.selected)?saved.selected:[])].filter(id=>lookById.has(id));
    const baseline=uniqueIds(Array.isArray(saved.baseline)?saved.baseline:selected.flatMap(id=>effectiveTravelPieceIds(look(id))));
    const added=uniqueIds(saved.added).filter(id=>!baseline.includes(id));
    const included=new Set([...baseline,...added]);
    const excluded=uniqueIds(saved.excluded).filter(id=>!included.has(id));
    const worn=uniqueIds(saved.worn).filter(id=>included.has(id));
    const packed=uniqueIds(saved.packed).filter(id=>included.has(id)&&!worn.includes(id));
    const travelStyles=(Array.isArray(saved.travelStyles)?saved.travelStyles:
      (['relaxed','balanced','polished'].includes(saved.travelStyle)?[saved.travelStyle]:['balanced'])).filter(x=>['relaxed','balanced','polished'].includes(x));
    return {mode:!women&&saved.mode==='travel'?'travel':'everyday',phase:saved.phase==='traveling'?'traveling':'packing',
      climate:['warm','mild','cold'].includes(saved.climate)?saved.climate:'',purpose:['business','vacation','mixed'].includes(saved.purpose)?saved.purpose:'',
      travelStyles:travelStyles.length?travelStyles:['balanced'],selected,baseline,added,excluded,worn,packed,autoBaseline:!!saved.autoBaseline,baselineRevision:Number(saved.baselineRevision)||0,mustPack:uniqueIds(saved.mustPack).filter(id=>included.has(id))};
  }
  function setTravel(patch){
    const next={...travel(),...patch};
    const ids=new Set([...next.baseline,...next.added]);
    next.packed=next.packed.filter(id=>ids.has(id)&&!next.worn.includes(id));
    next.worn=next.worn.filter(id=>ids.has(id));
    next.mustPack=uniqueIds(next.mustPack).filter(id=>ids.has(id));
    next.excluded=next.excluded.filter(id=>!ids.has(id));
    write('fitsTravelV1',next);return next;
  }
  function suitcaseIds(t=travel()){return uniqueIds([...t.baseline,...t.added])}
  const isCorePiece=id=>!['Shoes','Accessories'].includes(pieceKind(piece(id)))&&!['Shoes','Accessory','Accessories'].includes(piece(id)?.category);
  function countedSuitcaseIds(t=travel()){return suitcaseIds(t)}
  // A shoe/accessory variant can make a look wearable, but cannot inflate outfit counts.
  function travelCoreKey(l,ids){return JSON.stringify([ids.filter(isCorePiece).sort(),l.styling||''])}
  // Travel-only footwear compatibility. Never silently changes wardrobe links or ownership.
  const isShoe=id=>piece(id)?.category==='Shoes'||pieceKind(piece(id))==='Shoes';
  function shoeProfile(id){
    const p=piece(id);if(!p)return null;
    const n=(p.id+' '+p.name+' '+(p.colorIds||[]).join(' ')).toLowerCase();
    const type=/sandal/.test(n)?'sandal':/espadrille/.test(n)?'espadrille':/loafer|moccasin/.test(n)?'loafer':/sneaker|trainer|court/.test(n)?'sneaker':/chelsea|chukka|boot/.test(n)?'boot':/derb|brogue|cap.toe|lace.up|dress shoe/.test(n)?'dress':'other';
    const color=/white|ivory|cream|offwhite/.test(n)?'light':/black/.test(n)?'black':/navy|blue/.test(n)?'blue':/brown|chocolate|cognac|camel|taupe|tan|beige|sand|khaki/.test(n.replace(/sandals?/g,''))?'earth':/grey|gray|charcoal/.test(n)?'grey':'unknown';
    return {type,color};
  }
  function travelShoeCompatible(original,replacement,l,t){
    if(original===replacement)return true;
    if(!isShoe(original)||!isShoe(replacement))return false;
    const a=shoeProfile(original),b=shoeProfile(replacement);
    if(!a||!b||a.color==='unknown'||a.color!==b.color||a.type==='other'||b.type==='other')return false;
    const formal=Number(l.formal)||({Relaxed:1,'Smart casual':2,Sharp:4}[l.style]||3);
    const resort=t.climate==='warm'&&t.purpose!=='business'&&formal<=2&&l.style!=='Sharp'&&(l.badges||[]).some(x=>x==='Weekend'||x==='Travel'||x==='Summer');
    if(b.type==='sandal'||a.type==='sandal')return resort&&['sandal','loafer','espadrille'].includes(a.type)&&['sandal','loafer','espadrille'].includes(b.type);
    if(a.type===b.type)return true;
    return resort&&['loafer','espadrille'].includes(a.type)&&['loafer','espadrille'].includes(b.type);
  }
  // Travel mix-and-match: use the catalog as evidence, not as a closed list.
  // Learn which color pairs and garment/shoe silhouettes have already worked in
  // real summer outfits. Independently test each owned pair; no favored item IDs.
  function travelPalette(id){
    const p=piece(id),n=(p?.name||'').toLowerCase();
    if(/stripe|gingham|check|print|pattern|plaid/.test(n))return null; // no speculative patterned swaps
    const rules=[[/\b(white|ivory|ecru|off-white|offwhite|cream)\b/,'light'],
      [/\b(light blue|sky blue|pale blue|periwinkle|baby blue|celeste)\b/,'light-blue'],
      [/\b(navy|indigo|dark blue|ink|dark denim)\b/,'dark-blue'],
      [/\b(blue|denim)\b/,'blue'],[/\b(beige|khaki|sand|taupe|camel|stone|tan)\b/,'sand'],
      [/\b(olive|sage|green)\b/,'green'],[/\b(black)\b/,'black'],[/\b(grey|gray|charcoal)\b/,'grey'],
      [/\b(brown|chocolate|cognac|tobacco)\b/,'brown'],[/\b(pink|rose|salmon)\b/,'pink'],
      [/\b(burgundy|wine|red)\b/,'red'],[/\b(terracotta|orange|rust)\b/,'orange']];
    return rules.find(([r])=>r.test(n))?.[1]||null;
  }
  function travelTopKind(id){
    const p=piece(id),n=(p?.name||'').toLowerCase(),g=pieceKind(p);
    if(/dress shirt|long.sleeve (?:polo|t-shirt|henley)|flannel|thermal/.test(n))return null;
    if(g==='Shirts')return 'shirt';
    if(g==='Tees & polos')return /polo/.test(n)?'polo':'tee';
    return null;
  }
  function travelBottomKind(id){
    const p=piece(id),n=(p?.name||'').toLowerCase(),g=pieceKind(p);
    if(g==='Shorts')return 'shorts';
    if(g==='Pants'&&/chino|denim|jean|linen|jogger|casual/.test(n))return /denim|jean/.test(n)?'denim':'pants';
    return null;
  }
  const simpleTravelPair=ids=>{
    const core=ids.filter(isCorePiece),tops=core.filter(travelTopKind),bottoms=core.filter(travelBottomKind);
    return core.length===2&&tops.length===1&&bottoms.length===1?[tops[0],bottoms[0]]:null;
  };
  function tripMixEntries(t,st,rows,usable){
    if(t.climate!=='warm'||t.purpose==='business'||!(t.autoBaseline||!suitcaseIds(t).length))return [];
    const styles=new Set(t.travelStyles.flatMap(x=>({relaxed:['Relaxed'],balanced:['Relaxed','Smart casual'],polished:['Smart casual','Sharp']}[x]||[])));
    const colorEvidence=new Set(),shapeEvidence=new Map(),hiddenPairs=new Set();
    // Evidence can come from pieces you do not own; the resulting mix cannot.
    for(const l of D.looks||[]){
      if(!seasonMatch(l,'Summer')||!['Relaxed','Smart casual'].includes(l.style))continue;
      if(!(l.badges||[]).some(b=>b==='Weekend'||b==='Travel'))continue;
      const pair=simpleTravelPair(l.pieces||[]);if(!pair)continue;
      if(st.hidden.has(l.id)){hiddenPairs.add(pair.join('|'));continue;}
      const [a,b]=pair,ca=travelPalette(a),cb=travelPalette(b);
      if(ca&&cb)colorEvidence.add(ca+'|'+cb);
      if(!styles.has(l.style))continue;
      const type=travelTopKind(a)+'|'+travelBottomKind(b),shapes=shapeEvidence.get(type)||new Map();
      for(const id of l.pieces.filter(isShoe)){
        const shoe=shoeProfile(id);if(!shoe||shoe.color==='unknown'||!['sneaker','loafer','espadrille','sandal'].includes(shoe.type))continue;
        const key=shoe.type+'|'+shoe.color;if(!shapes.has(key))shapes.set(key,l.style);
      }
      shapeEvidence.set(type,shapes);
    }
    const available=(D.pieces||[]).map(p=>p.id).filter(usable),tops=available.filter(id=>travelTopKind(id)&&travelPalette(id)&&C.pieceWarmth(piece(id))<=0.6),bottoms=available.filter(id=>travelBottomKind(id)&&travelPalette(id)&&C.pieceWarmth(piece(id))<=0.5);
    const shoes=available.filter(isShoe).map(id=>({id,profile:shoeProfile(id)})).filter(x=>x.profile);
    const existing=new Map();for(const e of rows){const pair=simpleTravelPair(e.ids);if(!pair)continue;const key=pair.join('|');if(!existing.has(key))existing.set(key,[]);existing.get(key).push(e)}
    const mixes=[];
    for(const a of tops)for(const b of bottoms){
      const ca=travelPalette(a),cb=travelPalette(b);
      if(hiddenPairs.has(a+'|'+b)||!colorEvidence.has(ca+'|'+cb))continue;
      const known=existing.get(a+'|'+b)||[];
      const shape=shapeEvidence.get(travelTopKind(a)+'|'+travelBottomKind(b));if(!shape)continue;
      for(const {id,profile} of shoes){
        const style=shape.get(profile.type+'|'+profile.color);if(!style)continue;
        if(known.some(e=>e.ids.includes(id)))continue;
        if(known.some(e=>e.look.pieces.filter(isShoe).some(original=>(st.rejectedSwaps?.[e.look.id]?.[original]||[]).includes(id))))continue;
        const ids=[a,b,id],key=known[0]?.key||JSON.stringify([[a,b].sort(),'']);
        const l={id:'travel-mix:'+a+':'+b,name:piece(a).name+' + '+piece(b).name,pieces:ids,style,badges:['Summer','Travel','Weekend'],styling:''};
        l.climate=C.classifyLook(l);if(!seasonMatch(l,'Summer'))continue;
        mixes.push({look:l,ids,key,shoeSwaps:[],mix:true});
      }
    }
    return mixes;
  }
  function travelEntries(t=travel(),st=state()){
    const season={warm:'Summer',mild:'Transition',cold:'Winter'}[t.climate];
    const styleSets={relaxed:['Relaxed'],balanced:['Relaxed','Smart casual'],polished:['Smart casual','Sharp']};
    const chosen=[...new Set(t.travelStyles.flatMap(x=>styleSets[x]||[]))];
    const hidden=new Set(read('fitsHiddenPieces',[])),included=new Set(suitcaseIds(t));
    const usable=id=>!!piece(id)&&owned(id,st)&&(!hidden.has(id)||included.has(id));
    const ownedShoes=(D.pieces||[]).map(p=>p.id).filter(id=>isShoe(id)&&usable(id));
    const rows=(D.looks||[]).flatMap(l=>{
      if(st.hidden.has(l.id)||season&&!seasonMatch(l,season)||!styleMatch(l,chosen))return [];
      const badges=l.badges||[];
      if(t.purpose==='business'&&!badges.some(b=>b==='Office'||b==='Dinner'))return [];
      if(t.purpose==='vacation'&&!badges.some(b=>b==='Weekend'||b==='Travel'))return [];
      const resolved=readiness(l,st),replacements=new Map(resolved.replacements.map(({original,replacement})=>[original.id,replacement.id]));
      if(resolved.missing.some(id=>!isShoe(id)))return [];
      const originals=[...new Set(l.pieces||[])],shoes=originals.filter(isShoe);
      const nonShoes=originals.filter(id=>!isShoe(id)).map(id=>replacements.get(id)||id);
      if(!nonShoes.length||nonShoes.some(id=>!usable(id)))return [];
      let variants=[{ids:nonShoes,shoeSwaps:[]}];
      for(const id of shoes){
        const blocked=new Set(st.rejectedSwaps?.[l.id]?.[id]||[]);
        const explicit=[replacements.get(id),...(st.swapGroups?.[id]||[])].filter(x=>x&&usable(x)&&!blocked.has(x)&&isShoe(x));
        const candidates=[...new Set([...(usable(id)?[id]:[]),...explicit,...ownedShoes.filter(x=>!blocked.has(x)&&travelShoeCompatible(id,x,l,t))])];
        if(!candidates.length)return [];
        variants=variants.flatMap(v=>candidates.filter(x=>!v.ids.includes(x)).map(x=>({ids:[...v.ids,x],shoeSwaps:x===id?v.shoeSwaps:[...v.shoeSwaps,{original:id,replacement:x}]})));
      }
      return variants.map(v=>({look:l,...v,key:travelCoreKey(l,v.ids)}));
    });
    return [...rows,...tripMixEntries(t,st,rows,usable)];
  }
  const swapCount=e=>e.shoeSwaps?.length||0;
  const uniqueEntries=entries=>{
    const chosen=new Map();for(const e of entries){const prev=chosen.get(e.key);if(!prev||Number(!!e.mix)<Number(!!prev.mix)||!!e.mix===!!prev.mix&&swapCount(e)<swapCount(prev))chosen.set(e.key,e)}
    return [...chosen.values()];
  };
  // Search whole outfits, not the popularity of isolated pieces. A bounded beam
  // tracks the best complete combinations at each suitcase size, including evidence-backed mixes.
  let startingCache=null;
  function suggestTravelBaseline(t=travel(),st=state(),budget=7,required=[]){
    required=uniqueIds(required);budget=Math.max(budget,required.length);
    const cacheKey=JSON.stringify([budget,required,t.climate,t.purpose,t.travelStyles,t.autoBaseline,t.baseline,t.added,t.excluded,st.wardrobe,st.swapGroups,st.swaps,st.rejectedSwaps,[...st.hidden],read('fitsHiddenPieces',[])]);
    if(startingCache?.key===cacheKey)return startingCache.value;
    const excluded=new Set(t.excluded),rows=travelEntries(t,st).filter(e=>!e.ids.some(id=>excluded.has(id))&&e.ids.length<=budget);
    const pieceIds=[...new Set([...required,...rows.flatMap(e=>e.ids)])],bits=new Map(pieceIds.map((id,i)=>[id,1n<<BigInt(i)]));
    const grouped=new Map(),unions=new Map(),warmLeisure=t.climate==='warm'&&t.purpose!=='business';
    for(const e of rows){
      const mask=e.ids.reduce((m,id)=>m|bits.get(id),0n);
      if(!grouped.has(e.key))grouped.set(e.key,{masks:new Set(),shorts:e.ids.some(id=>pieceKind(piece(id))==='Shorts'),warmth:warmth(e.look),mix:!!e.mix});
      grouped.get(e.key).masks.add(mask);unions.set(mask,e.ids.length);
    }
    const groups=[...grouped.values()].map(g=>({...g,masks:[...g.masks]})),moves=[...unions.keys()];
    const pop=m=>{let n=0;while(m){m&=m-1n;n++}return n};
    // Each suitcase has at most seven pieces: enumerate its <=128 subsets and
    // use a direct mask index, rather than scanning every catalog outfit per candidate.
    const byMask=new Map();groups.forEach((g,i)=>g.masks.forEach(mask=>{if(!byMask.has(mask))byMask.set(mask,[]);byMask.get(mask).push(i)}));
    const score=m=>{let count=0,shorts=0,heat=0,photo=0;const matched=new Set();if(pop(m)<=12){for(let sub=m;sub;sub=(sub-1n)&m)for(const i of byMask.get(sub)||[])matched.add(i)}else groups.forEach((g,i)=>{if(g.masks.some(mask=>(m&mask)===mask))matched.add(i)});for(const i of matched){const g=groups[i];count++;if(g.shorts)shorts++;if(!g.mix)photo++;heat+=g.warmth}return {count,shorts,heat,photo}};
    // Warm leisure needs at least one genuinely wearable shorts outfit when possible.
    // Within that constraint maximize distinct looks; then minimize the suitcase,
    // prefer additional warm-weather options, and use actual catalog warmth as tie-break.
    const climateFit=(a,b)=>warmLeisure?(Number(b.shorts>0)-Number(a.shorts>0)):0;
    const thermalTie=(a,b)=>t.climate==='warm'?((warmLeisure?b.shorts-a.shorts:0)||b.photo-a.photo||a.heat-b.heat):t.climate==='cold'?b.heat-a.heat:0;
    const compare=(a,b)=>climateFit(a,b)||b.count-a.count;
    const buckets=Array.from({length:budget+1},()=>new Map()),seen=new Set();
    const add=(m,size)=>{if(seen.has(m)||size>budget)return;seen.add(m);buckets[size].set(m,score(m))};
    const requiredMask=required.reduce((m,id)=>m|bits.get(id),0n);
    if(requiredMask)add(requiredMask,required.length);
    for(const [m] of unions){const union=m|requiredMask;add(union,pop(union))}
    let best=requiredMask,bestScore=score(requiredMask),bestSize=required.length;
    const rank=(a,b)=>compare(a[1],b[1])||thermalTie(a[1],b[1])||(a[0]<b[0]?-1:1);
    const consider=(m,n,size)=>{const better=compare(n,bestScore);if(better<0||(!better&&(size<bestSize||(size===bestSize&&thermalTie(n,bestScore)<0)))){best=m;bestScore=n;bestSize=size;return true}return false};
    // Small personal wardrobes: exact constrained search. Large catalogs: bounded
    // beam followed by an exhaustive one-piece exchange to fix local blind spots.
    if(pieceIds.length<=16){
      const optional=pieceIds.filter(id=>!required.includes(id)).map(id=>bits.get(id));
      const visit=(i,m,size)=>{consider(m,score(m),size);if(size>=budget)return;for(let j=i;j<optional.length;j++)visit(j+1,m|optional[j],size+1)};
      visit(0,requiredMask,required.length);
    }else{
      for(let size=1;size<=budget;size++){
        const top=[...buckets[size]].sort(rank).slice(0,24);
        for(const [m,n] of top){
          consider(m,n,size);
          if(size===budget)continue;
          for(const next of moves){const union=m|next;if(union===m||seen.has(union))continue;const count=size+pop(next&~m);if(count<=budget)add(union,count)}
        }
        buckets[size].clear();
      }
      for(let pass=0;pass<7;pass++){
        const prev=best,chosen=pieceIds.map(id=>bits.get(id)).filter(bit=>(prev&bit)!==0n&&(requiredMask&bit)===0n),other=pieceIds.map(id=>bits.get(id)).filter(bit=>(prev&bit)===0n);
        for(const bit of chosen){const removed=prev&~bit;consider(removed,score(removed),pop(removed));for(const add of other){const m=removed|add;consider(m,score(m),pop(m))}}
        if(pop(prev)<budget)for(const bit of other){const m=prev|bit;consider(m,score(m),pop(m))}
        if(prev===best)break;
      }
    }
    const ids=pieceIds.filter(id=>(best&bits.get(id))!==0n),selected=new Set(ids);
    const ready=uniqueEntries(rows.filter(e=>e.ids.every(id=>selected.has(id))));
    const value={ids,ready};startingCache={key:cacheKey,value};return value;
  }
  // Automatic starting plan. Preserve explicitly chosen additions and packed/worn
  // items when changing the base; pins are hard constraints, never recommendations.
  function rebuildTravelBase(t=travel(),st=state(),pins=t.mustPack){
    if(!t.climate||!t.purpose)return t;
    const required=uniqueIds([...pins,...t.packed,...t.worn]);
    const excluded=t.excluded.filter(id=>!required.includes(id));
    const starter=suggestTravelBaseline({...t,excluded,autoBaseline:true},st,7,required);
    return setTravel({baseline:starter.ids,added:t.added.filter(id=>!starter.ids.includes(id)),excluded,mustPack:uniqueIds(pins),autoBaseline:true,baselineRevision:3});
  }
  function ensureTravelBase(t=travel(),st=state()){
    if(t.mode!=='travel'||t.phase!=='packing'||!t.climate||!t.purpose)return t;
    if(!suitcaseIds(t).length&&!t.autoBaseline)return rebuildTravelBase(t,st);
    if(t.autoBaseline&&t.baselineRevision<3&&t.climate==='warm'&&t.purpose!=='business')return rebuildTravelBase(t,st);
    return t;
  }
  function toggleTravelMustPack(id){
    const t=travel(),st=state();if(!piece(id)||!owned(id,st))return t;
    const pins=t.mustPack.includes(id)?t.mustPack.filter(p=>p!==id):uniqueIds([...t.mustPack,id]);
    return rebuildTravelBase(t,st,pins);
  }
  function updateTravelPreferences(patch){
    const t=setTravel(patch);
    return t.phase==='packing'&&t.climate&&t.purpose&&(t.autoBaseline||!suitcaseIds(t).length)?rebuildTravelBase(t):t;
  }
  function travelPlan(t=travel(),st=state()){
    const ids=suitcaseIds(t),included=new Set(ids),base=new Set(t.baseline),excluded=new Set(t.excluded);
    const entries=travelEntries(t,st),allowed=entries.filter(e=>!e.ids.some(id=>excluded.has(id)));
    const readyVariants=allowed.filter(e=>e.ids.every(id=>included.has(id)));
    const ready=uniqueEntries(readyVariants),baseline=uniqueEntries(allowed.filter(e=>e.ids.every(id=>base.has(id))));
    const keys=new Set(ready.map(x=>x.key)),baseKeys=new Set(baseline.map(x=>x.key));
    const newLooks=ready.filter(e=>!baseKeys.has(e.key));
    const pending=new Map(),near=[];
    for(const entry of allowed){
      if(keys.has(entry.key))continue;
      const missing=entry.ids.filter(id=>!included.has(id));
      if(!missing.length)continue;
      near.push({...entry,missing});
      if(missing.length===1){
        const id=missing[0];if(!pending.has(id))pending.set(id,[]);
        pending.get(id).push(entry);
      }
    }
    const suggestions=[...pending].map(([id,rows])=>{
      const looks=uniqueEntries(rows);
      const combines=[...new Set(looks.flatMap(e=>e.ids.filter(p=>p!==id&&included.has(p)&&isCorePiece(p))))];
      return {id,looks,gain:looks.length,combines};
    }).sort((a,b)=>b.gain-a.gain||piece(a.id).name.localeCompare(piece(b.id).name));
    const losses=id=>{const after=new Set(readyVariants.filter(e=>!e.ids.includes(id)).map(e=>e.key));return ready.filter(e=>!after.has(e.key)).length};
    // Count outfits containing this garment, not shoe alternatives.
    const uses=id=>new Set(readyVariants.filter(e=>e.ids.includes(id)).map(e=>e.key)).size;
    // For a look with several possible shoe variants, keep the one requiring fewest additions.
    near.sort((a,b)=>a.missing.length-b.missing.length||swapCount(a)-swapCount(b)||b.ids.length-a.ids.length);
    const distinctNear=new Map();for(const e of near)if(!distinctNear.has(e.key))distinctNear.set(e.key,e);
    return {ids,ready,baseline,newLooks,suggestions,near:[...distinctNear.values()],entries,losses,uses};
  }
  function selectedTravelLooks(t=travel(),st=state()){return travelPlan(t,st).ready.map(e=>e.look)}
  function travelDelta(l,t=travel(),st=state()){
    const packed=new Set(suitcaseIds(t)),entry=bestTravelEntry(l.id,t,st),ids=entry?.ids||effectiveTravelPieceIds(l,st);
    return {newItems:ids.filter(id=>!packed.has(id)),reused:ids.filter(id=>packed.has(id))};
  }
  function travelAdd(ids,asBase=false){
    const t=travel(),selected=new Set(suitcaseIds(t)),excluded=new Set(t.excluded);
    const extra=uniqueIds(ids).filter(id=>!selected.has(id)&&!excluded.has(id)&&owned(id,state()));
    return setTravel(asBase?{baseline:[...t.baseline,...extra]}:{added:[...t.added,...extra]});
  }
  function travelRemove(id,exclude=false){
    const t=travel();
    return setTravel({baseline:t.baseline.filter(p=>p!==id),added:t.added.filter(p=>p!==id),
      excluded:exclude?uniqueIds([...t.excluded,id]):t.excluded,mustPack:t.mustPack.filter(p=>p!==id)});
  }
  function travelRestore(id){return setTravel({excluded:travel().excluded.filter(p=>p!==id)})}
  function bestTravelEntry(id,t=travel(),st=state()){const packed=new Set(suitcaseIds(t)),blocked=new Set(t.excluded);return travelEntries(t,st).filter(e=>e.look.id===id&&!e.ids.some(p=>blocked.has(p))).sort((a,b)=>a.ids.filter(p=>!packed.has(p)).length-b.ids.filter(p=>!packed.has(p)).length||Number(!!a.mix)-Number(!!b.mix)||swapCount(a)-swapCount(b))[0]}
  function travelAddLook(id){const t=travel(),st=state();
    const entry=bestTravelEntry(id,t,st);
    if(!entry||entry.ids.some(p=>t.excluded.includes(p)))return t;
    return travelAdd(entry.ids,!t.baseline.length&&!t.added.length);
  }
  function travelTogglePacked(id){
    const t=travel();if(!suitcaseIds(t).includes(id)||t.worn.includes(id))return t;
    return setTravel({packed:t.packed.includes(id)?t.packed.filter(p=>p!==id):[...t.packed,id]});
  }
  function travelToggleWorn(id){
    const t=travel();if(!suitcaseIds(t).includes(id))return t;
    return setTravel({worn:t.worn.includes(id)?t.worn.filter(p=>p!==id):[...t.worn,id]});
  }
  function toggleTravelLook(id){return travelAddLook(id)}
  function travelTabs(active){
    return '<div class="travel-plan-tabs" aria-label="Trip planning"><a href="looks.html" '+(active==='planning'?'aria-current="page"':'')+'>Planning</a><a href="wardrobe.html" '+(active==='suitcase'?'aria-current="page"':'')+'>Suitcase</a></div>';
  }
  function travelModeControl(){
    const t=travel();
    return`<div class="travel-mode" role="radiogroup" aria-label="FITS mode"><button type="button" role="radio" aria-checked="${t.mode==='everyday'}" data-travel-mode="everyday">Everyday</button><button type="button" role="radio" aria-checked="${t.mode==='travel'}" data-travel-mode="travel" ${women?'disabled title="Not available for Women yet"':''}>Travel</button></div>`;
  }
  function travelPhaseControl(){
    const t=travel();if(t.mode!=='travel')return'';
    return`<section class="travel-context"><div><span class="travel-kicker">TRAVEL MODE</span><strong>${t.phase==='packing'?'Pack less. Wear more.':'Ready to wear.'}</strong></div><div class="travel-phase" role="radiogroup" aria-label="Travel stage"><button type="button" role="radio" aria-checked="${t.phase==='packing'}" data-travel-phase="packing">Packing</button><button type="button" role="radio" aria-checked="${t.phase==='traveling'}" data-travel-phase="traveling" ${suitcaseIds(t).length?'':'disabled'}>Traveling</button></div></section>`;
  }
  document.addEventListener('click',e=>{
    const mode=e.target.closest('[data-travel-mode]'),phase=e.target.closest('[data-travel-phase]');
    if(!mode&&!phase)return;
    if(mode){
      const current=travel(),nextMode=mode.dataset.travelMode;
      if(current.mode==='travel'&&current.phase==='traveling'&&nextMode==='everyday'){
        const dialog=document.createElement('dialog');
        dialog.setAttribute('aria-labelledby','fits-trip-end-title');
        dialog.style.cssText='border:0;border-radius:24px;padding:24px;width:calc(100% - 48px);max-width:360px;box-sizing:border-box;background:#fff;color:#1d2225;box-shadow:0 12px 60px #0004;font:inherit;text-align:center';
        dialog.innerHTML='<style>dialog::backdrop{background:#0006}</style><button type="button" aria-label="Close" style="position:absolute;right:14px;top:12px;border:0;background:transparent;font-size:24px;line-height:1;color:inherit;padding:6px" data-trip-close>×</button><div aria-hidden="true" style="display:grid;place-items:center;width:56px;height:56px;border-radius:50%;background:#e4f2e8;margin:0 auto 18px"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-8l-5-3-5 3v8l5-2 5 2M12 10V3M3 14l9-5 9 5"/></svg></div><h2 id="fits-trip-end-title" style="font-size:21px;margin:0 0 24px">Did you end the trip?</h2><form method="dialog" style="display:grid;gap:10px"><button value="keep" autofocus style="border:0;border-radius:999px;background:#1d2225;color:white;padding:14px;font:inherit;font-weight:600">Keep suitcase</button><button value="reset" style="border:0;border-radius:999px;background:#f0f0f0;color:#1d2225;padding:14px;font:inherit;font-weight:600">Reset suitcase</button></form>';
        dialog.querySelector('[data-trip-close]').addEventListener('click',()=>dialog.close());
        dialog.addEventListener('close',()=>{
          const choice=dialog.returnValue;dialog.remove();
          if(choice==='reset')setTravel({mode:'everyday',phase:'packing',selected:[],baseline:[],added:[],excluded:[],packed:[],worn:[],autoBaseline:false,baselineRevision:0,mustPack:[]});
          else if(choice==='keep')setTravel({mode:'everyday'});
          else return;
          window.dispatchEvent(new CustomEvent('fitstravelchange'));
        },{once:true});
        document.body.append(dialog);dialog.showModal();return;
      }else setTravel({mode:nextMode});
    }
    if(phase&&!phase.disabled)setTravel({mode:'travel',phase:phase.dataset.travelPhase});
    window.dispatchEvent(new CustomEvent('fitstravelchange'));
  });

  window.FITS_V5={bestBuyCard,read,write,todayKey,piece,look,state,owned,readiness,missing,SEASONS,OCCASIONS,GARMENTS,season,setSeason,autoSeason,seasonMatch,occasion,setOccasion,occasionMatch,STYLES,styles,setStyles,styleMatch,garmentMatch,feel,warmth,isNewLook,familyCards,compactWinterCards,sortByWarmth,nextBuys,betterTogether,pairsWithOwned,pieceImage,detailHref,track,
    KINDS,pieceKind,pieceInSeason,wearRecords,pieceWearCounts,logWear,unlogWear,daysSince,relativeDay,pieceHref,nav,esc,SHOP_STORES,shopLinks,hideNav,
    travel,setTravel,selectedTravelLooks,effectiveTravelPieceIds,suitcaseIds,countedSuitcaseIds,travelDelta,toggleTravelLook,travelModeControl,travelPhaseControl,travelPlan,suggestTravelBaseline,rebuildTravelBase,ensureTravelBase,toggleTravelMustPack,updateTravelPreferences,bestTravelEntry,travelShoeCompatible,travelAdd,travelRemove,travelRestore,travelAddLook,travelTogglePacked,travelToggleWorn,travelTabs};
})();
