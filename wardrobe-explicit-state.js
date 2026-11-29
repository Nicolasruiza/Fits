(()=>{
  const D=window.FITS_DATA;
  if(!D)return;
  for(const piece of D.pieces||[]){
    if(window.FITS_WARDROBE_DEFAULTS!=='legacy'||piece.status!=='owned')piece.status='missing';
  }
})();
