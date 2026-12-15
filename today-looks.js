/* Everyday recommendations. Feedback is exact-look only, not inferred from browsing. */
(()=>{
  const local=()=>window.fitsCollectionLocal||localStorage;
  const read=(key,other)=>{try{return JSON.parse(local().getItem(key))??other}catch{return other}};
  const write=(key,value)=>local().setItem(key,JSON.stringify(value));
  const own=(obj,id)=>Object.prototype.hasOwnProperty.call(obj,id);
  const key='fitsTodayFeedbackV1', wearKey='fitsTodayWearOccasionsV1';
  const heart='M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z';
  const icon=type=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+heart+'"/>'+(type==='less'?'<path class="today-heart-crack" d="m12 5.67-2.5 5.4 4 .9-2.3 4.6"/>':'')+'</svg>';
  const label=type=>type==='more'?'Show more':'Show less';
  const statuses=()=>read(key,{});
  const vote=(id,map=statuses(),saved=read('fitsSavedVariants',{}),legacy=read('fitsLookFeedback',{}))=>(own(map,id)?map[id]:saved[id]||legacy[id]==='like'?'more':'');
  function toggle(id,value){
    const map=statuses(),saved=read('fitsSavedVariants',{}),next=vote(id,map,saved)===value?'':value;
    map[id]=next;
    if(next==='more')saved[id]=true;else delete saved[id];
    write(key,map);write('fitsSavedVariants',saved);
    // Old detail pages must not resurrect a migrated favorite on another visit.
    const legacy=read('fitsLookFeedback',{});
    if(legacy[id]==='like'){delete legacy[id];write('fitsLookFeedback',legacy)}
    return next;
  }
  const button=(type,attrs,value,showLabel)=>'<button class="fits-taste-button" type="button" data-taste="'+type+'" aria-pressed="'+(value===type)+'" title="'+label(type)+'" aria-label="'+label(type)+'" '+attrs+'>'+icon(type)+(showLabel?'<span>'+label(type)+'</span>':'')+'</button>';
  function lastUse(dates,now){
    const day=(Array.isArray(dates)?dates:[]).filter(d=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&d<=now).sort().pop();
    const n=day?Math.round((Date.parse(now)-Date.parse(day))/86400000):null;
    return n===null||!Number.isFinite(n)?null:{day,days:n,label:n===0?'Today':n===1?'1 day ago':n+' days ago'};
  }
  function record(day,id,occasion){
    const history=read(wearKey,{});if(id)history[day]={id,occasion};else delete history[day];write(wearKey,history);
  }
  const outfitKey=(look,pieceKind)=>[...new Set((look.pieces||[]).filter(id=>!['Shoes','Accessories'].includes(pieceKind(id))))].sort().join('|')||look.id;
  // A soft Office outfit remains office-appropriate; the catalog's global style is unchanged.
  function matchesMood(look,mood,occasion,piece,kind){
    if(look.style===mood)return true;
    if(mood!=='Relaxed'||occasion!=='Office'||look.style!=='Smart casual')return false;
    const clothes=look.pieces.map(piece).filter(Boolean);
    return clothes.some(p=>['Knitwear','Tees & polos'].includes(kind(p)))&&
      !clothes.some(p=>['Shirts','Blazers'].includes(kind(p))||/dress trousers|dress shoes|cap.toe/i.test(p.name));
  }
  function picks({candidates,lookup,pieceKind,occasion,day,wear,events,status,keep=[],exclude=[],weatherFit=()=>0,limit=3}){
    const dated=[];
    for(const [id,days] of Object.entries(wear))for(const date of days){
      if(date>day)continue;
      // A catalog tag describes where a look could be worn, not where it was worn.
      const event=events[date],context=event?.id===id?event.occasion:null;
      if(date===day||occasion==='All'||context===occasion)dated.push({id,date});
    }
    dated.sort((a,b)=>b.date.localeCompare(a.date));
    const recentDays=new Set([...new Set(dated.filter(x=>x.date!==day).map(x=>x.date))].slice(0,2));
    const recent=dated.filter(x=>x.date===day||recentDays.has(x.date)).map(x=>lookup(x.id)).filter(Boolean);
    const banned=new Set([...recent.map(x=>outfitKey(x,pieceKind)),...keep.map(x=>outfitKey(x.look,pieceKind))]);
    const blocked=new Set(exclude),families=new Set(keep.map(x=>x.look.family).filter(Boolean)),selected=[], counts=id=>(wear[id]||[]).length;
    const rank=x=>(status(x.look.id)==='more'?0:1)*9+Math.min(4,x.swapCount||0)+weatherFit(x)*1.25;
    const available=candidates.filter(x=>status(x.look.id)!=='less'&&!blocked.has(x.look.id)&&!banned.has(outfitKey(x.look,pieceKind)));
    for(let i=0;i<limit;i++){
      const pool=available.filter(x=>!banned.has(outfitKey(x.look,pieceKind))&&(!x.look.family||!families.has(x.look.family)));
      pool.sort((a,b)=>((i+keep.length===2?Math.min(counts(a.look.id),6)-Math.min(counts(b.look.id),6):0))||rank(a)-rank(b)||counts(a.look.id)-counts(b.look.id)||a.look.id.localeCompare(b.look.id));
      if(!pool.length)break;
      selected.push(pool[0]);if(pool[0].look.family)families.add(pool[0].look.family);banned.add(outfitKey(pool[0].look,pieceKind));
    }
    return selected;
  }
  window.FITS_TODAY={icon,button,statuses,vote,toggle,lastUse,record,wearEvents:()=>read(wearKey,{}),picks,outfitKey,matchesMood};
})();
