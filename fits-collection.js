(() => {
  if(typeof location==="undefined"||typeof URLSearchParams==="undefined"||!document.documentElement)return;
  const key='fits.collection.v1', womenPrefix='fits.collection.women.v1.';
  const valid=value=>value==='men'||value==='women';
  const query=new URLSearchParams(location.search);
  const requested=query.get('collection'), selected=valid(requested)?requested:null;
  const isEntry=document.documentElement.hasAttribute('data-fits-entry');
  const forceClassic=query.get('ui')==='classic';
  const detailId=query.get('look')||query.get('family')||query.get('id');
  function decide() {
    let remembered=null, prior=false;
    try{
      remembered=localStorage.getItem(key);
      prior=Array.from({length:localStorage.length},(_,i)=>localStorage.key(i)||'').some(k=>/^fits[A-Z]/.test(k));
    }catch{return{collection:selected||'men',needsWelcome:false}}
    const collection=selected||(forceClassic?'men':null)||(detailId?(detailId.startsWith('women-')?'women':'men'):null)||(valid(remembered)?remembered:null)||'men';
    const needsWelcome=isEntry&&!selected&&!forceClassic&&!valid(remembered)&&!prior;
    if(!needsWelcome&&(!detailId||selected))try{localStorage.setItem(key,collection)}catch{}
    return {collection,needsWelcome};
  }
  const state=decide(), women=state.collection==='women';
  const scoped=kind=>({
    getItem(k){return window[kind].getItem(womenPrefix+String(k));},
    setItem(k,v){return window[kind].setItem(womenPrefix+String(k),v);},
    removeItem(k){return window[kind].removeItem(womenPrefix+String(k));}
  });
  window.FITS_COLLECTION=state.collection;
  window.FITS_NEEDS_WELCOME=state.needsWelcome;
  if(women){
    window.fitsCollectionLocal=scoped('localStorage');
    window.fitsCollectionSession=scoped('sessionStorage');
  }
})();