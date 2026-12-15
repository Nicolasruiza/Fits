const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
function browser(url,seed={},detail=false){
 const values=new Map(Object.entries(seed)),handlers={};
 const storage={get length(){return values.size},key:i=>[...values.keys()][i],getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)};
 const root={innerHTML:'',addEventListener:(event,fn)=>{handlers[event]=fn},querySelector:()=>null};
 const location=new URL(url,'http://localhost:8765');
 const history={state:{},replaceState(s){this.state=s}};
 const c=vm.createContext({root,URL,URLSearchParams,localStorage:storage,sessionStorage:storage,location,history,CSS:{escape:String},
 document:{createElement:()=>({setAttribute(){},dataset:{}}),body:{appendChild(){}},getElementById:()=>root,querySelector:sel=>sel==='.app'?{insertAdjacentHTML(_position,html){root.innerHTML+=html}}:null,addEventListener(){},documentElement:{hasAttribute:()=>false}},
 scrollY:0,scrollTo(){},addEventListener(){},setTimeout,console});
 c.window=c; const run=f=>vm.runInContext(fs.readFileSync(f,'utf8'),c,{filename:f});
 run('fits-collection.js');run('fits-pipeline.js');c.FITS_PIPELINE.forEach(f=>run(f.split('?')[0]));
 run('today-looks.js');if(detail)run('detail-v3.js');else if(location.pathname.endsWith('/stats.html'))['looks-v5-core.js','stats-v5.js'].forEach(run);else ['looks-v5-core.js','fits-weather.js','looks-v5.js'].forEach(run);
 c.click=(action,extra={})=>{const target={dataset:{action,...extra}};handlers.click({target:{closest:()=>target},preventDefault(){}})};
 c.slots=()=>[...c.root.innerHTML.matchAll(/data-today-look="([^"]+)"/g)].map(x=>x[1]);
 return c;
}
const initial=browser('/looks.html?collection=men'),V=initial.FITS_V5,T=initial.FITS_TODAY,date=V.todayKey();
const seed={fitsWardrobe:JSON.stringify(Object.fromEntries(initial.FITS_DATA.pieces.map(p=>[p.id,'owned']))),
 fitsSeasonV5:JSON.stringify({season:'Transition',date}),fitsOccasionV5:JSON.stringify({value:'Office',date}),
 fitsSavedVariants:'{"look-228":true}'};
const c=browser('/looks.html?collection=men',seed);
let ids=c.slots();assert.equal(ids.length,3);assert(c.root.innerHTML.includes('>Office</strong>'));assert(c.root.innerHTML.includes('id="today-options" hidden'));assert(c.root.innerHTML.indexOf('class="v5-weather"')<c.root.innerHTML.indexOf('How do you want to dress?'));assert(!c.root.innerHTML.includes('data-today-context'));assert.equal((c.root.innerHTML.match(/aria-label="Occasion"/g)||[]).length,1);
assert(ids.every(id=>c.FITS_V5.look(id).badges.includes('Office')));
assert(ids.every(id=>c.FITS_V5.look(id).style==='Smart casual'));
assert(!c.root.innerHTML.includes('Your favorites'));
if(c.FITS_TODAY.vote(ids[0])!=='more')c.FITS_TODAY.toggle(ids[0],'more');c.FITS_TODAY.toggle(ids[1],'less');c.click('today-options');
assert.deepEqual(c.slots(),ids);
assert(c.root.innerHTML.includes('Replace 1'));
c.click('today-refresh');
assert.equal(c.slots()[0],ids[0]);assert.equal(c.slots()[2],ids[2]);assert(!c.slots().includes(ids[1]));
assert.equal(c.FITS_TODAY.vote(ids[0]),'more');assert(!c.root.innerHTML.includes('data-action="today-vote"'));
c.click('taste-filter');assert(c.root.innerHTML.includes('Liked looks'));assert(c.root.innerHTML.includes('look=look-228'));
assert(!(JSON.parse(c.localStorage.getItem('fitsHiddenLooks')||'[]').includes(ids[1])));
c.click('today-mood',{value:'Relaxed'});assert(c.slots().every(id=>c.FITS_TODAY.matchesMood(c.FITS_V5.look(id),'Relaxed','Office',c.FITS_V5.piece,c.FITS_KINDS.kind)));
c.click('today-options');c.click('occasion',{value:'Dinner'});
assert(c.root.innerHTML.includes('>Dinner</strong>'));assert(c.root.innerHTML.includes('aria-checked="true" data-action="today-mood" data-value="Relaxed"'));
const quarter='look-navy-quarterzip-white-tee-charcoal-chinos-taupe-chelsea';
assert(T.matchesMood(V.look(quarter),'Relaxed','Office',V.piece,initial.FITS_KINDS.kind));
const quarterOnly={...seed,fitsWardrobe:JSON.stringify(Object.fromEntries(V.look(quarter).pieces.map(id=>[id,'owned']))),
 fitsWeatherHome:JSON.stringify({ts:Date.now(),temp:12,apparent:12,maxTemp:12})};
const office=browser('/looks.html?collection=men',quarterOnly);
office.click('today-mood',{value:'Relaxed'});assert(office.slots().includes(quarter));
office.click('today-mood',{value:'Sharp'});assert(!office.slots().includes(quarter));

const alt=browser('/looks.html?collection=men',seed),before=alt.slots();
alt.click('today-refresh');assert.equal(alt.slots().length,3);assert(alt.slots().every(id=>!before.includes(id)));
assert.equal(alt.localStorage.getItem('fitsTodayFeedbackV1'),null);
const d=browser('/detail.html?look='+ids[0]+'&occasion=Office',seed,true);
assert.match(d.root.innerHTML,/Show more/);assert.match(d.root.innerHTML,/Show less/);assert.match(d.root.innerHTML,/I wore this/);
d.wearToday();assert.equal(d.FITS_TODAY.wearEvents()[date].occasion,'Office');
assert.equal(d.FITS_TODAY.wearEvents()[date].id,ids[0]);
d.wearToday();assert.equal(d.FITS_TODAY.wearEvents()[date],undefined);
d.toggleTodayTaste('less');assert.equal(d.FITS_TODAY.vote(ids[0]),'less');d.toggleTodayTaste('less');assert.equal(d.FITS_TODAY.vote(ids[0]),'');
const nav=browser('/detail.html?look='+ids[0]+'&visit=test&position=0',{...seed,'fitsLookVisit:test':JSON.stringify({cards:ids.map(id=>'/detail.html?look='+id)})},true);
assert(nav.root.innerHTML.includes('look-swipe-compact'));assert(nav.root.innerHTML.includes('Next look'));
assert(nav.root.innerHTML.includes('swipe-prev" disabled'));assert(!nav.root.innerHTML.includes('class="statusrow"'));
assert(!nav.root.innerHTML.includes('<span>Next</span>'));assert(nav.root.innerHTML.includes('swipe-surface'));
const previousDate=(days)=>new Date(Date.parse(date)-days*86400000).toISOString().slice(0,10);
const repeat=browser('/detail.html?look='+ids[0]+'&occasion=Office',{...seed,fitsWearHistory:JSON.stringify({[ids[0]]:[previousDate(14)]})},true);
assert(repeat.root.innerHTML.includes('Last worn · 14 days ago'));
repeat.wearToday();assert(repeat.root.innerHTML.includes('You wore this 14 days ago'));
assert(!JSON.parse(repeat.localStorage.getItem('fitsWearHistory'))[ids[0]].includes(date));
repeat.cancelWearReplacement();assert(!repeat.root.innerHTML.includes('wear-recent-title'));
repeat.wearToday();repeat.confirmRecentWear();
assert(JSON.parse(repeat.localStorage.getItem('fitsWearHistory'))[ids[0]].includes(date));
assert.equal(T.lastUse([previousDate(22)],date).days,22);
c.click('group',{value:'outer'});assert(c.root.innerHTML.includes('data-action="taste-filter" aria-pressed="true"'));
c.click('sort',{value:'colder'});assert(c.root.innerHTML.includes('data-action="taste-filter" aria-pressed="true"'));
assert.equal(c.localStorage.getItem('fitsTodayFilterLikedV1'),'true');
const travel=browser('/looks.html?collection=men',{...seed,fitsTravelV1:'{"mode":"travel","climate":"mild","purpose":"mixed"}'});
assert(!travel.root.innerHTML.includes('today-moods'));assert(!travel.root.innerHTML.includes('today-filter'));
const women=browser('/looks.html?collection=women');women.FITS_TODAY.toggle('women-look-x','more');
assert.equal(women.localStorage.getItem('fitsTodayFeedbackV1'),null);
assert(women.localStorage.getItem('fits.collection.women.v1.fitsTodayFeedbackV1'));
const fixture={
 a:{id:'a',pieces:['top','pants','boots'],badges:['Office']},same:{id:'same',pieces:['top','pants','sneakers'],badges:['Office']},
 b:{id:'b',pieces:['cardigan','pants'],badges:['Office','Dinner']},c:{id:'c',pieces:['crewneck','pants'],badges:['Weekend','Office']},
 z:{id:'z',pieces:['tee','pants'],badges:['Office']},x:{id:'x',pieces:['shirt','pants'],badges:['Office']}
};
const pick=T.picks({candidates:Object.values(fixture).map(look=>({look})),lookup:id=>fixture[id],pieceKind:id=>['boots','sneakers'].includes(id)?'Shoes':'Pants',
 occasion:'Office',day:'2026-12-15',wear:{a:['2026-12-08'],b:['2026-12-10'],c:['2026-12-14']},
 events:{'2026-12-08':{id:'a',occasion:'Office'},'2026-12-10':{id:'b',occasion:'Office'},'2026-12-14':{id:'c',occasion:'Weekend'}},status:()=>''});
assert.deepEqual([...pick.map(c=>c.look.id)].sort(),['c','x','z']);
console.log('Everyday DOM: three same-context looks, individual replacement, reroll without preference, migrated filter, detail vote/wear, travel isolation.');
console.log('Ranking: two office uses, weekend does not consume slot, footwear-only duplicates excluded.');

const stats=browser('/stats.html?collection=men',seed);assert(!stats.root.innerHTML.includes('Wear next'));assert(stats.root.innerHTML.includes('Choose a look'));
const statsWorn=browser('/stats.html?collection=men',{...seed,fitsWearHistory:JSON.stringify({[ids[0]]:[date]})});assert(!statsWorn.root.innerHTML.includes('Wear next'));assert(statsWorn.root.innerHTML.includes('Wearing today'));assert(statsWorn.root.innerHTML.includes('Undo'));

// Legacy dates still show in Stats, but cannot occupy an occasion-specific rotation slot.
const legacyOnly=T.picks({candidates:[{look:fixture.a}],lookup:id=>fixture[id],pieceKind:()=>'',occasion:'Office',
 day:'2026-12-15',wear:{a:['2026-12-08']},events:{},status:()=>''});
assert.equal(legacyOnly[0]?.look.id,'a');
const dateOff=previousDate(5), dateWeekend=previousDate(2), dateLegacy=previousDate(7);
const logged=browser('/stats.html?collection=men&view=history',{...seed,
 fitsWearHistory:JSON.stringify({[ids[0]]:[dateOff],[ids[1]]:[dateWeekend],[ids[2]]:[dateLegacy]}),
 fitsTodayWearOccasionsV1:JSON.stringify({[dateOff]:{id:ids[0],occasion:'Office'},[dateWeekend]:{id:ids[1],occasion:'Weekend'}})});
assert(logged.root.innerHTML.includes(ids[2]));
logged.click('undo',{look:ids[0],date:dateOff});
assert.equal(logged.FITS_TODAY.wearEvents()[dateOff],undefined);
assert.equal(logged.FITS_TODAY.wearEvents()[dateWeekend].occasion,'Weekend');
assert(!logged.root.innerHTML.includes(ids[0]));assert(logged.root.innerHTML.includes(ids[2]));
console.log('Office at 12 °C: quarter-zip included in Relaxed, not Sharp; Stats Undo clears only the matching occasion.');
const resumed=browser('/looks.html?collection=men',seed);
const previousPicks=resumed.slots();
const priorVote=resumed.FITS_TODAY.vote(previousPicks[0]);
resumed.FITS_V5.logWear(previousPicks[0],date);
resumed.FITS_TODAY.record(date,previousPicks[0],'Office');
resumed.click('today-options');
assert(!resumed.slots().includes(previousPicks[0]));
assert.equal(resumed.FITS_TODAY.vote(previousPicks[0]),priorVote);
resumed.FITS_V5.unlogWear(previousPicks[0],date);
resumed.click('today-options');
assert.deepEqual(resumed.slots(),previousPicks);
