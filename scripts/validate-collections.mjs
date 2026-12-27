import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const makeStorage=(records={})=>{const data=new Map(Object.entries(records));return{get length(){return data.size},key:i=>[...data.keys()][i]??null,getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,String(v)),removeItem:k=>data.delete(k)}};
const read=f=>fs.readFileSync(f,'utf8');
const store=makeStorage();
const count=type=> (ctx,files) => {for(const f of files)vm.runInContext(read(f),ctx,{filename:f})};
const run=count();
function page(local,index=false,search=''){
  const location={search};
  const document={addEventListener(){},documentElement:{hasAttribute:()=>index}};
  const ctx=vm.createContext({location,document,URLSearchParams,localStorage:local,sessionStorage:makeStorage()});
  ctx.window=ctx;
  run(ctx,['fits-collection.js']);return ctx;
}
let fresh=page(store,true);
assert(fresh.FITS_NEEDS_WELCOME);
assert.equal(store.getItem('fits.collection.v1'),null);
const legacy=makeStorage({
 fitsWardrobe:JSON.stringify({'dark-denim':'owned'}),
 fitsSavedVariants:JSON.stringify({'look-41':true}),
 fitsWearHistory:JSON.stringify({'look-41':['2026-12-01']}),
 fitsTravelV1:JSON.stringify({mode:'travel',phase:'packing',selected:['look-41']}),
 fitsUI:'"v5"'
});
const before=Object.fromEntries(Array.from({length:legacy.length},(_,i)=>{const k=legacy.key(i);return[k,legacy.getItem(k)]}));
let old=page(legacy,true);
assert.equal(old.FITS_COLLECTION,'men');assert.equal(old.FITS_NEEDS_WELCOME,false);
assert.equal(old.fitsCollectionLocal,undefined);
const women=page(legacy,false,'?edit=1&collection=women');
assert.equal(women.FITS_COLLECTION,'women');
run(women,['fits-pipeline.js']);
run(women,women.FITS_PIPELINE.map(f=>f.split('?')[0]));
run(women,['looks-v5-core.js']);
assert.equal(women.FITS_HEALTH.looks,47);
assert.equal(women.FITS_HEALTH.pieces,50);
assert.equal(women.FITS_DATA.looks.filter(x=>x.pieces.includes('women-indigo-straight-jeans')).length,14);
for(const src of [...Object.values(women.FITS_CATALOG_IMAGES),...women.FITS_DATA.looks.map(l=>l.image)])assert(fs.statSync(src.split('?')[0]).size>1024,src);
assert.equal(Object.keys(women.FITS_CATALOG_IMAGES).length,50);
const scarlet=women.FITS_DATA.looks.filter(look=>look.id.startsWith('women-look-scarlet-'));
assert.equal(scarlet.length,3);
assert.equal(new Set(scarlet.map(look=>look.family)).size,3);
for(const look of scarlet){
  const family=women.FITS_DATA.families.find(f=>f.id===look.family);
  assert.deepEqual(Array.from(family.looks),[look.id]);
  assert(look.pieces.includes('women-scarlet-pleated-trousers'));
  assert.deepEqual(Array.from(look.climate.seasons),['Summer']);
  assert(look.pieces.every(piece=>women.FITS_CATALOG_IMAGES[piece]));
}
const newLooks = ["women-look-corduroy-ivory","women-look-corduroy-blue-shirt","women-look-corduroy-burgundy","women-look-chocolate-white-tee","women-look-chocolate-blue-shirt","women-look-chocolate-black-top","women-look-linen-white-chocolate","women-look-linen-white-scarlet","women-look-linen-white-indigo","women-look-linen-white-tonal","women-look-linen-white-olive","women-look-linen-white-champagne","women-look-linen-white-black"].map(id=>women.FITS_DATA.looks.find(look=>look.id===id));
assert.equal(new Set(newLooks.map(look=>look.family)).size,13);
for(const look of newLooks) {
  assert(look.pieces.every(id=>women.FITS_CATALOG_IMAGES[id]));
  const family=women.FITS_DATA.families.find(f=>f.id===look.family);
  assert.deepEqual(Array.from(family.looks),[look.id]);
  assert(!look.id.includes('linen-white-')||look.pieces.includes('women-white-linen-shirt'));
}
const remixes = [["women-look-olive-tank-chocolate-trousers",["women-olive-crewneck-tank","women-chocolate-wide-leg-trousers","women-brown-flat-sandal","women-woven-raffia-clutch"]],["women-look-white-cami-scarlet-trousers",["women-white-v-neck-cami-bodysuit","women-scarlet-pleated-trousers","women-black-strappy-sandals","women-gold-hoops"]],["women-look-burgundy-satin-indigo",["women-burgundy-satin-blouse","women-indigo-straight-jeans","women-black-strappy-sandals"]]];
for(const [id,pieces] of remixes){
  const look=women.FITS_DATA.looks.find(l=>l.id===id);
  assert.deepEqual(Array.from(look.pieces),pieces);
  assert(look.pieces.every(piece=>women.FITS_CATALOG_IMAGES[piece]));
  assert.deepEqual(Array.from(women.FITS_DATA.families.find(f=>f.id===look.family).looks),[id]);
  assert.deepEqual(Array.from(look.climate.seasons),['Summer']);
}
const latest = ["women-look-denim-short-white-linen","women-look-denim-short-cami-body","women-look-denim-short-black-top","women-look-olive-tank-denim-short","women-look-olive-tank-indigo","women-look-olive-tank-white-pleats","women-look-oatmeal-body-white-jean","women-look-oatmeal-body-denim-short","women-look-burgundy-satin-white-jeans","women-look-white-pleats-blue-shirt","women-look-white-pleats-white-linen","women-look-white-pleats-black-top"].map(id=>women.FITS_DATA.looks.find(l=>l.id===id));
assert.equal(new Set(latest.map(l=>l.family)).size,12);
assert.notEqual(women.FITS_CATALOG_IMAGES['women-white-straight-leg-jeans'],women.FITS_CATALOG_IMAGES['women-white-wide-leg-trousers']);
for (const [id, src] of Object.entries(women.FITS_CATALOG_IMAGES)) {
 const bytes=fs.readFileSync(src.split('?')[0]);
 const chunk=bytes.toString('ascii',12,16);
 const alpha=(chunk==='VP8X'&&(bytes[20]&16))||(chunk==='VP8L'&&((bytes.readUInt32LE(21)>>>28)&1));
 assert(alpha,`Wardrobe alpha missing: ${id}`);
}
assert.equal(Object.keys(women.FITS_V5.state().wardrobe).length,0);
women.FITS_V5.write('fitsWardrobe',{'women-indigo-straight-jeans':'owned'});
women.FITS_V5.write('fitsSavedVariants',{'women-look-12':true});
women.FITS_V5.write('fitsTravelV1',{mode:'travel'});
assert.equal(women.FITS_V5.travel().mode,'everyday');
for(const [k,v] of Object.entries(before))assert.equal(legacy.getItem(k),v,k);
const back=page(legacy,false,'?edit=1&collection=men');
assert.equal(back.FITS_COLLECTION,'men');
const again=page(legacy,false,'?collection=women');
assert.equal(again.fitsCollectionLocal.getItem('fitsWardrobe'),'{"women-indigo-straight-jeans":"owned"}');
assert.equal(page(legacy,false,'?look=look-41').FITS_COLLECTION,'men');
assert.equal(page(legacy,false,'?look=women-look-12').FITS_COLLECTION,'women');
console.log('Collections: new onboarding, existing men, isolated wardrobe/favorites/Travel, shareable looks, all women assets OK');
