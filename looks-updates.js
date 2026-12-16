(()=>{
  const latest=[
  {
    "id": "dec-2026-daily-style-and-occasion",
    "category": "Style & occasion",
    "title": "Start with how you want to dress",
    "body": "Choose Relaxed, Smart casual, or Sharp right in Looks. FITS starts with Office on weekdays or Weekend on weekends. Tap the occasion to change it. Office + Relaxed is still an office look."
  },
  {
    "id": "dec-2026-three-daily-picks",
    "title": "Up to three picks from your wardrobe",
    "featured": true,
    "summary": "Your wardrobe, your weather, your style.",
    "anchor": "today-picks",
    "images": window.FITS_COLLECTION==='women'
      ? ['assets/women/look-19.webp','assets/women/look-21.webp','assets/women/look-23.webp']
      : ['assets/look-navy-polo-cream-linen.webp','assets/look-all-black-blazer.webp','assets/look-white-tee-chocolate-linen.webp'],
    "body": "Picks use your clothes, the weather, your occasion, and your style. Rotation is based on what you actually wore for that occasion. Replace just the picks you give a broken heart, or ask for a fresh set."
  },
  {
    "id": "dec-2026-favorites-look-filter",
    "category": "Filters",
    "title": "Favorites are now a filter",
    "body": "Tap the heart filter in Looks to see only outfits you’ve liked. It stays on when you filter by layers or sort by warmth. On a look, use the heart for Show more or the broken heart for Show less."
  },
  {
    "id": "dec-2026-swipe-between-looks",
    "category": "Navigation",
    "title": "Swipe left or right between looks",
    "body": "On a look’s detail page, swipe through the outfit photos or use the Previous and Next arrows. Swiping doesn’t cast a vote."
  },
  {
    "id": "dec-2026-last-worn-reminder",
    "category": "Wear history",
    "title": "See when you last wore it",
    "body": "See when you last wore an outfit. If you try to log it again within three weeks, FITS asks you to confirm."
  },
  {
    "id": "dec-2026-simpler-looks-and-stats",
    "category": "Looks & Stats",
    "title": "More room for your looks",
    "body": "Ready and Inspiration take up less space. Daily picks live in Looks; Stats focuses on what you’ve worn."
  }
];
  window.FITS_UPDATES=[...latest,...(window.FITS_COLLECTION==='women'?[{
    id:'women-eight-looks',title:'Explore the Woman collection',body:'Mark the pieces you own in Wardrobe to see which looks you can wear.'
  }]:[
{id:'fits-collections',title:'A new FITS collection',body:'The current collection is unchanged. To explore Woman, use Change collection at the bottom of Looks.'},
  {
    id:'summer-2026-fifteen-new-outfits',
    title:'15 new summer outfits',
    body:'Explore 15 new warm-weather looks in Summer, all ready to add to your Travel suitcase.'
  },
  {
    id:'travel-mode',
    title:'Pack with Travel mode',
    body:'Choose your trip, select versatile looks, then switch to Traveling to dress from your suitcase.'
  },
  {
    id:'looks-by-garment',
    title:'Find looks by garment',
    body:'Group Looks by pants, outer layer, or shirt type. Style adjusts to the occasion and you can change it anytime.'
  },
  {
    id:'wardrobe-swaps',
    title:'Swaps unlock more looks',
    body:'Link similar pieces in Wardrobe. If an owned piece completes an outfit, look for the Ready with swap badge.'
  },
  {
    id:'look-navigation-and-variants',
    title:'Browse looks without losing your place',
    body:'Swipe through the looks you were viewing and tap Back to return. Similar outfits can share a card with multiple variants.'
  },
  {
    id:'wardrobe-welcome',
    title:'A fresh start for new wardrobes',
    body:'New wardrobes start with every item unselected. Tap Update my wardrobe on the welcome screen to mark what you own.'
  },
  {
    id:'shorter-titles-and-uniqlo',
    title:'Shorter names, better shopping links',
    body:'We shortened 43 wardrobe titles. Shopping searches keep the useful details and now include UNIQLO Canada.'
  }
  ])];
})();
