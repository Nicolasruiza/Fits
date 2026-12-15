(()=>{
  const detailPath=new URL('detail.html',location.href).pathname;
  const isDetail=url=>url.origin===location.origin&&url.pathname===detailPath;

  document.addEventListener('click',event=>{
    if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    const card=event.target.closest?.('a[href]');
    if(!card||(card.target&&card.target!=='_self')||!isDetail(new URL(card.href)))return;

    const root=document.getElementById('root');
    if(!root?.contains(card))return;
    const rail=card.closest('.v5-rail,.s5-week,.s5-history,.nb-thumbs');
    const scope=card.matches('.p5-look')?root:rail||card.closest('.today-grid,.grid')||root;
    const selector=card.matches('.v5-card')?'a.v5-card':card.matches('.p5-look')?'a.p5-look':'a[href]';
    const cards=[...scope.querySelectorAll(selector)].filter(link=>
      isDetail(new URL(link.href))&&link.getClientRects().length&&getComputedStyle(link).visibility==='visible'
    );
    const index=cards.indexOf(card);
    if(index<0)return;

    // Each opening has its own snapshot, including when the same look opens from another screen.
    const token=crypto.randomUUID();
    try{
      (window.fitsCollectionSession||sessionStorage).setItem('fitsLookVisit:'+token,JSON.stringify({
        source:location.href,
        cards:cards.map(link=>link.href)
      }));
    }catch(_){return}
    const url=new URL(card.href);
    url.searchParams.set('visit',token);
    url.searchParams.set('position',index);
    event.preventDefault();
    location.assign(url);
  });
})();
