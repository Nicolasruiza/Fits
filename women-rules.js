(() => {
 const D=window.FITS_DATA;
 window.FITS_CANONICAL_PIECE=(id)=>id;
 window.FITS_FORMALITY={STYLES:['Relaxed','Smart casual','Sharp']};
 for(const l of D.looks){
  const summer=l.badges.includes('Summer');
  l.climate={...window.FITS_CLIMATE.classifyLook(l),seasons:[summer?'Summer':'Transition'],thermal:[summer?'Warm':'Mild'],warmth:summer?1.5:3};
  l.winterLayerable=false;
 }
})();