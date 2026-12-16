/* Updates stay in the latest ten after being read. Prior dismissals mean read, not deleted. */
(()=>{
  const V=window.FITS_V5;
  if(!V)return;
  const MAX_HISTORY=10, READ_KEY='fitsReadUpdatesV1', LEGACY_KEY='fitsDismissedUpdates';
  const session=new Set();
  const array=(a)=>Array.isArray(a)?a:[];
  const readIds=()=>new Set([...array(V.read(LEGACY_KEY,[])),...array(V.read(READ_KEY,[])),...session]);
  const history=()=>{
    const unique=new Map();
    for(const row of array(window.FITS_UPDATES))if(row?.id&&!unique.has(row.id))unique.set(row.id,row);
    return [...unique.values()].slice(0,MAX_HISTORY);
  };
  const markRead=ids=>{
    if(!ids.length)return;
    const read=readIds();
    for(const id of ids){session.add(id);read.add(id)}
    V.write(READ_KEY,[...read]);
  };
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const bellIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 6-3 6-3 8h18c0-2-3-2-3-8M10 20a2 2 0 0 0 4 0"/></svg>';
  const down='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 8 4 4 4-4"/></svg>';
  const check='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8 3 3 6-6"/></svg>';
  const closeIcon='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg>';
  const bellName=count=>count?`What’s new, ${count} unread ${count===1?'update':'updates'}`:'What’s new';
  const withStatus=(row,read)=>read.has(row.id)?'Read':'Unread';
  let dialog=null, expanded=null, goToPicks=false;
  const badge=count=>count?`<span class="v5-updates-badge" aria-hidden="true">${count}</span>`:'';
  const bell=()=>{
    const read=readIds(),count=history().filter(row=>!read.has(row.id)).length;
    return `<button type="button" class="v5-updates-bell" data-action="updates-toggle" aria-haspopup="dialog" aria-controls="looks-updates" aria-expanded="${!!dialog?.open}" aria-label="${bellName(count)}">${bellIcon}${badge(count)}</button>`;
  };
  const statusIcon=read=>read===true?check:'<i class="fits-news-dot"></i>';
  function rowMarkup(row,read,index,featured){
    const open=expanded===row.id,done=read.has(row.id),status=withStatus(row,read);
    const hasPicks=row.anchor==='today-picks'&&!!document.querySelector('.fits-today');
    const art=featured&&Array.isArray(row.images)&&row.images.length?`<div class="fits-news-images" aria-hidden="true">${row.images.map(s=>`<img src="${esc(s)}" alt="" width="120" height="90" decoding="async">`).join('')}</div>`:'';
    return `<article class="fits-news-entry${featured?' fits-news-feature':''}" data-news-entry="${esc(row.id)}" data-read="${done}">
      <h3><button type="button" class="fits-news-entry-toggle" aria-expanded="${open}" aria-controls="fits-news-detail-${index}" data-news-toggle="${esc(row.id)}">
        ${art}
        <span class="fits-news-row">
          <span class="fits-news-status" title="${status}">${statusIcon(done)}<span class="fits-news-sr">${status}: </span></span>
          <span class="fits-news-copy">${featured?'<span class="fits-news-kicker">Featured</span>':''}<span class="fits-news-entry-title">${esc(row.title)}</span>${featured&&row.summary?`<span class="fits-news-summary">${esc(row.summary)}</span>`:''}${!featured&&row.category?`<span class="fits-news-category">${esc(row.category)}</span>`:''}</span>
          <span class="fits-news-caret">${down}</span>
        </span>
      </button></h3>
      <div class="fits-news-details" id="fits-news-detail-${index}" ${open?'':'hidden'}>
        <p>${esc(row.body)}</p>
        ${hasPicks?'<button class="fits-news-jump" type="button" data-news-jump>See in Looks</button>':''}
      </div>
    </article>`;
  }
  function populate(){
    const all=history(),read=readIds(),featured=all.find(x=>x.featured)??null;
    const ordered=featured?[featured,...all.filter(x=>x!==featured)]:all;
    dialog.querySelector('.fits-news-list').innerHTML=ordered.length?ordered.map((r,i)=>rowMarkup(r,read,i,r===featured)).join(''):'<p class="fits-news-empty">No updates yet.</p>';
    sync();
  }
  function sync(){
    const all=history(),read=readIds(),unread=all.filter(row=>!read.has(row.id)).length;
    const trigger=document.querySelector('[data-action="updates-toggle"]');
    if(trigger){
      trigger.querySelector('.v5-updates-badge')?.remove();
      if(unread)trigger.insertAdjacentHTML('beforeend',badge(unread));
      trigger.setAttribute('aria-label',bellName(unread));
      trigger.setAttribute('aria-expanded',String(!!dialog?.open));
    }
    if(!dialog)return;
    dialog.querySelector('[data-news-all]').setAttribute('aria-disabled',String(unread===0));
    dialog.querySelector('.fits-news-unread').textContent=unread?`${unread} unread`:'All caught up';
    for(const el of dialog.querySelectorAll('[data-news-entry]')){
      const id=el.dataset.newsEntry,isRead=read.has(id),isOpen=expanded===id;
      el.dataset.read=String(isRead);
      const status=isRead?'Read':'Unread';
      const indicator=el.querySelector('.fits-news-status');
      indicator.title=status;
      indicator.innerHTML=statusIcon(isRead)+`<span class="fits-news-sr">${status}: </span>`;
      el.querySelector('[data-news-toggle]').setAttribute('aria-expanded',String(isOpen));
      el.querySelector('.fits-news-details').hidden=!isOpen;
    }
  }
  function createDialog(){
    const d=document.createElement('dialog');
    d.id='looks-updates';d.className='fits-news-modal';d.setAttribute('aria-labelledby','fits-news-title');
    d.innerHTML=`<div class="fits-news-frame">
      <header class="fits-news-head">
        <div class="fits-news-top"><h2 id="fits-news-title">What’s new</h2><button type="button" class="fits-news-close" data-news-close autofocus aria-label="Close What’s new">${closeIcon}</button></div>
        <div class="fits-news-meta"><span class="fits-news-unread" role="status"></span><button type="button" data-news-all>Mark all as read</button></div>
      </header>
      <div class="fits-news-list"></div>
    </div>`;
    document.body.append(d);
    d.addEventListener('click',e=>{
      if(e.target===d){
        const r=d.getBoundingClientRect();
        if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
        return;
      }
      if(e.target.closest('[data-news-close]')){d.close();return}
      if(e.target.closest('[data-news-jump]')){goToPicks=true;d.close();return}
      if(e.target.closest('[data-news-all]')){const read=readIds();markRead(history().filter(x=>!read.has(x.id)).map(x=>x.id));sync();return}
      const target=e.target.closest('[data-news-toggle]');
      if(!target)return;
      const id=target.dataset.newsToggle,opening=expanded!==id;
      expanded=opening?id:null;
      if(opening&&!readIds().has(id))markRead([id]);
      sync();
    });
    d.addEventListener('close',()=>{
      if(d.open)return;
      document.documentElement.classList.remove('fits-news-open');
      sync();
      const picks=goToPicks?document.querySelector('.fits-today'):null;
      goToPicks=false;
      if(picks){
        picks.scrollIntoView({block:'start'});
        picks.querySelector('button')?.focus({preventScroll:true});
      }else document.querySelector('[data-action="updates-toggle"]')?.focus({preventScroll:true});
    });
    return d;
  }
  function open(){
    dialog??=createDialog();
    if(dialog.open)return;
    expanded=null;goToPicks=false;
    populate();
    dialog.showModal();
    document.documentElement.classList.add('fits-news-open');
    dialog.querySelector('.fits-news-list').scrollTop=0;
    sync();
  }
  window.addEventListener('storage',e=>{if(dialog?.open&&(!e.key||e.key.endsWith(READ_KEY)||e.key.endsWith(LEGACY_KEY)))sync()});
  window.FITS_NEWS={bell,open,isOpen:()=>!!dialog?.open};
})();
