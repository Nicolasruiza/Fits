/* Look detail: tap the look photo to see it full screen; tap again to go back.
   Uses event delegation because the detail screen re-renders the hero. */
(()=>{
  const css=`
  .hero img{cursor:zoom-in}
  .photo-zoom{position:fixed;inset:0;z-index:9999;background:#000;display:flex;align-items:center;justify-content:center;
    padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
    opacity:0;transition:opacity .18s ease;cursor:zoom-out;touch-action:none;-webkit-tap-highlight-color:transparent}
  .photo-zoom.open{opacity:1}
  .photo-zoom img{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;display:block;
    transform:scale(1);touch-action:none;user-select:none;-webkit-user-drag:none}
  .photo-zoom-close{position:absolute;top:calc(env(safe-area-inset-top) + 12px);right:16px;z-index:1;border:0;border-radius:50%;width:44px;height:44px;background:#333;color:white;font-size:26px;cursor:pointer}`;
  const st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);

  let layer=null, prevOverflow='';
  function open(img){
    if(layer)return;
    layer=document.createElement('div');
    layer.className='photo-zoom';
    layer.setAttribute('role','dialog');
    layer.setAttribute('aria-label','Photo, full screen. Pinch or double tap to zoom.');
    const big=document.createElement('img');
    big.src=img.currentSrc||img.src; big.alt=img.alt||'';
    layer.appendChild(big);
    const closeButton=document.createElement('button');
    closeButton.className='photo-zoom-close';closeButton.type='button';closeButton.textContent='×';closeButton.setAttribute('aria-label','Close photo');closeButton.addEventListener('click',close);layer.appendChild(closeButton);
    const pointers=new Map();let scale=1,x=0,y=0,gesture=null,lastTap=0,tapX=0,tapY=0,moved=false;
    const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
    function render(){
      const mx=Math.max(0,(big.offsetWidth*scale-layer.clientWidth)/2),my=Math.max(0,(big.offsetHeight*scale-layer.clientHeight)/2);
      x=clamp(x,-mx,mx);y=clamp(y,-my,my);big.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')';
    }
    function baseline(){
      const p=[...pointers.values()];
      if(p.length>=2){const a=p[0],b=p[1];gesture={distance:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y)),cx:(a.x+b.x)/2,cy:(a.y+b.y)/2,scale,x,y};}
      else if(p.length===1)gesture={cx:p[0].x,cy:p[0].y,x,y};else gesture=null;
    }
    layer.addEventListener('pointerdown',e=>{
      if(e.target===closeButton||pointers.size>=2)return;
      if(!pointers.size)moved=false;else {moved=true;lastTap=0;}
      pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});layer.setPointerCapture(e.pointerId);baseline();
    });
    layer.addEventListener('pointermove',e=>{
      if(!pointers.has(e.pointerId))return;
      pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});const p=[...pointers.values()];
      if(p.length===2){const a=p[0],b=p[1],cx=(a.x+b.x)/2,cy=(a.y+b.y)/2;scale=clamp(gesture.scale*Math.hypot(a.x-b.x,a.y-b.y)/gesture.distance,1,4);const ratio=scale/gesture.scale;const rect=layer.getBoundingClientRect();x=cx-rect.left-rect.width/2-(gesture.cx-rect.left-rect.width/2-gesture.x)*ratio;y=cy-rect.top-rect.height/2-(gesture.cy-rect.top-rect.height/2-gesture.y)*ratio;moved=true;render();}
      else if(gesture){const dx=p[0].x-gesture.cx,dy=p[0].y-gesture.cy;if(Math.hypot(dx,dy)>8)moved=true;if(scale>1){x=gesture.x+dx;y=gesture.y+dy;render();}}
    });
    function finish(e){
      if(!pointers.has(e.pointerId))return;pointers.delete(e.pointerId);
      if(!pointers.size&&!moved&&e.type==='pointerup'){
        const now=Date.now();
        if(now-lastTap<320&&Math.hypot(e.clientX-tapX,e.clientY-tapY)<35){if(scale>1){scale=1;x=y=0;}else{scale=2.5;const rect=layer.getBoundingClientRect();x=(rect.left+rect.width/2-e.clientX)*(scale-1);y=(rect.top+rect.height/2-e.clientY)*(scale-1);}lastTap=0;render();}
        else{lastTap=now;tapX=e.clientX;tapY=e.clientY;}
      }else lastTap=0;
      baseline();
    }
    layer.addEventListener('pointerup',finish);layer.addEventListener('pointercancel',finish);
    layer.addEventListener('wheel',e=>{e.preventDefault();scale=clamp(scale*Math.exp(-e.deltaY*.002),1,4);render();},{passive:false});
    document.body.appendChild(layer);
    prevOverflow=document.documentElement.style.overflow;
    document.documentElement.style.overflow='hidden';
    requestAnimationFrame(()=>layer&&layer.classList.add('open'));
  }
  function close(){
    if(!layer)return;
    const l=layer; layer=null;
    document.documentElement.style.overflow=prevOverflow;
    l.classList.remove('open');
    setTimeout(()=>l.remove(),180);
  }
  /* click only fires on a tap, not after the hero's swipe-to-next-look gesture */
  document.addEventListener('click',e=>{
    const img=e.target.closest&&e.target.closest('.hero img');
    if(img&&img.naturalWidth)open(img);
  });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape')close(); });
  window.addEventListener('popstate',close);
})();
