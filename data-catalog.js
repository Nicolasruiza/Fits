/* FITS catalog: the source data every page starts from. Edit records here directly, one per line.
   Set publishedOn (YYYY-MM-DD) when publishing a new look or variant. Keep it on photo or copy edits.
   fits-pipeline.js loads this first; the steps after it normalize IDs, migrate saved state, rebuild
   families and filter what each page shows, so this file keeps archived and draft records too.

   Folded on 2026-10-25 from data.js, data-batch4..17, data-canonical, data-owned-intake-20261006 and
   data-intake-20261022 (their history is in git). Rules those files recorded:
   - New pieces are 'missing' until ownership is confirmed; nothing is inferred as owned.
   - Removed at the user's request, do not re-add: cognac leather biker jacket (and look-93), charcoal polo,
     camel ribbed crewneck (and look-117), cream leather belt, two tan suede derby shoes, beige blazer,
     look-49 (cream shirt + dark denim + brown loafers), look-200 (beige linen shirt + navy chinos + brown loafers),
     look-80 (blue gingham shirt + beige chinos + cognac loafers; look-207 replaces it with navy chinos).
   - The three olive-shirt looks (look-63, look-94, look-110) share one family as variants of one outfit.
   - The dark charcoal crewneck and the black V-neck are separate garments in separate families.
   - Cognac suede jacket is Outerwear, so it can be linked with the other jackets.
   - The striped linen and micro-check shirts are the owned light blue Oxford (wardrobe-redundancy.js), so the
     striped linen + beige chinos + loafers look is an alias of the identical look-62.
   - A look's `styling` marks the same pieces worn differently, so it is not an exact duplicate (look-203, look-206).
   - lookAliases resolves legacy bookmarks and rotation history to the identical existing look. */
window.FITS_DATA={
families:[
{id:'family-look-208',name:'Dark brown café racer + charcoal henley + dark denim',hero:'look-208',looks:['look-208']},
{id:'family-look-209',name:'Dark brown café racer + cream crewneck + charcoal trousers',hero:'look-209',looks:['look-209']},
{id:'family-look-210',name:'Dark brown café racer + grey crewneck + dark denim',hero:'look-210',looks:['look-210']},
{id:'family-look-211',name:'Dark brown café racer + black T-shirt + black jeans',hero:'look-211',looks:['look-211']},
{id:'family-look-212',name:'Dark brown café racer + white T-shirt + blue denim',hero:'look-212',looks:['look-212']},
{id:'family-look-213',name:'Dark brown café racer + cream turtleneck + dark denim',hero:'look-213',looks:['look-213']},
{id:'family-look-214',name:'Dark brown café racer + black turtleneck + charcoal trousers',hero:'look-214',looks:['look-214']},
{id:'family-look-215',name:'Dark brown café racer + grey T-shirt + black jeans',hero:'look-215',looks:['look-215']},
{id:'family-look-216',name:'Dark brown café racer + black T-shirt + charcoal jeans',hero:'look-216',looks:['look-216']},
{id:'family-blue-microstripe-waistcoat-navy-dress-trousers',name:'Blue micro-stripe waistcoat + white shirt + navy dress trousers',hero:'look-blue-microstripe-waistcoat-navy-dress-burgundy-tie',looks:['look-blue-microstripe-waistcoat-navy-dress-burgundy-tie','look-blue-microstripe-waistcoat-navy-dress-open-collar']},
{id:'family-blue-waistcoat-grey-dress-trousers',name:'Blue waistcoat + white shirt + grey dress trousers',hero:'look-blue-waistcoat-grey-dress-trousers',looks:['look-blue-waistcoat-grey-dress-trousers']},
{id:'family-blue-waistcoat-beige-chinos',name:'Blue waistcoat + white shirt + beige chinos',hero:'look-blue-waistcoat-beige-chinos',looks:['look-blue-waistcoat-beige-chinos']},
{id:'family-dark-green-crewneck-beige-chinos',name:'Christmas green crewneck + beige chinos + white leather sneakers',hero:'look-dark-green-crewneck-beige-chinos',looks:['look-dark-green-crewneck-beige-chinos']},
{"id":"family-navy-wool-cream-knit-blue-denim","name":"Navy wool shirt jacket + cream crewneck + blue jeans","hero":"look-navy-wool-cream-knit-blue-denim","looks":["look-navy-wool-cream-knit-blue-denim"]},
{"id":"family-brown-quarterzip-dark-denim","name":"Brown quarter-zip + white T-shirt + dark denim","hero":"look-brown-quarterzip-dark-denim","looks":["look-brown-quarterzip-dark-denim"]},
{"id":"family-cream-quarterzip-blue-denim","name":"Cream quarter-zip + white T-shirt + blue jeans","hero":"look-cream-quarterzip-blue-denim","looks":["look-cream-quarterzip-blue-denim"]},
{"id":"family-brown-quarterzip-cream-chinos","name":"Brown quarter-zip + white T-shirt + cream chinos","hero":"look-brown-quarterzip-cream-chinos","looks":["look-brown-quarterzip-cream-chinos"]},
{"id":"family-blue-crewneck-charcoal-denim","name":"Light blue crewneck + charcoal jeans + grey suede sneakers","hero":"look-blue-crewneck-charcoal-denim","looks":["look-blue-crewneck-charcoal-denim"]},
{"id":"family-olive-overshirt-cream-cargo","name":"Olive overshirt + white T-shirt + cream cargo joggers","hero":"look-olive-overshirt-cream-cargo","looks":["look-olive-overshirt-cream-cargo"]},
{"id":"family-grey-crewneck-white-shirt-charcoal-denim","name":"Grey crewneck + white shirt + charcoal jeans","hero":"look-grey-crewneck-white-shirt-charcoal-denim","looks":["look-grey-crewneck-white-shirt-charcoal-denim"]},
{"id":"family-charcoal-crewneck-dark-denim-tan-jacket","name":"Charcoal crewneck + dark denim + tan jacket","hero":"look-charcoal-crewneck-dark-denim-tan-jacket","looks":["look-charcoal-crewneck-dark-denim-tan-jacket"]},
{"id":"family-beige-crewneck-white-shirt-ecru-chinos","name":"Beige crewneck + white shirt + cream chinos","hero":"look-beige-crewneck-white-shirt-ecru-chinos","looks":["look-beige-crewneck-white-shirt-ecru-chinos"]},
{"id":"family-navy-vest-grey-sweatshirt-navy-joggers","name":"Navy quilted vest + light grey sweatshirt + navy joggers","hero":"look-navy-vest-grey-sweatshirt-navy-joggers","looks":["look-navy-vest-grey-sweatshirt-navy-joggers"]},
{"id":"family-brown-workshirt-black-denim-tan-chelsea","name":"Tobacco overshirt + cream T-shirt + black jeans","hero":"look-brown-workshirt-black-denim-tan-chelsea","looks":["look-brown-workshirt-black-denim-tan-chelsea"]},
{"id":"family-beige-polo-olive-chinos-tan-chelsea","name":"Beige long-sleeve polo + dark green chinos + tan Chelsea boots","hero":"look-beige-polo-olive-chinos-tan-chelsea","looks":["look-beige-polo-olive-chinos-tan-chelsea"]},
{"id":"family-taupe-trucker-brown-knit-charcoal-denim","name":"Taupe suede trucker + brown crewneck + charcoal jeans","hero":"look-taupe-trucker-brown-knit-charcoal-denim","looks":["look-taupe-trucker-brown-knit-charcoal-denim"]},
{"id":"family-taupe-bomber-white-tee-blue-denim","name":"Taupe bomber + white T-shirt + blue jeans","hero":"look-taupe-bomber-white-tee-blue-denim","looks":["look-taupe-bomber-white-tee-blue-denim"]},
{id:'family-black-fullzip-white-tee-beige-chinos',name:'Black full-zip sweatshirt jacket + white T-shirt + beige chinos',hero:'look-black-fullzip-white-tee-beige-chinos',looks:['look-black-fullzip-white-tee-beige-chinos']},
{id:'family-olive-polo-black-chinos',name:'Olive polo + black chinos + white leather sneakers',hero:'look-olive-polo-black-chinos',looks:['look-olive-polo-black-chinos']},
{id:'family-cream-crewneck-navy-chinos-white-sneakers',name:'Cream crewneck sweater + navy chinos + white leather sneakers',hero:'look-cream-crewneck-navy-chinos-white-sneakers',looks:['look-cream-crewneck-navy-chinos-white-sneakers']},
{id:'family-white-tee-black-joggers-white-sneakers',name:'White T-shirt + black lightweight joggers + white leather sneakers',hero:'look-white-tee-black-joggers-white-sneakers',looks:['look-white-tee-black-joggers-white-sneakers']},
{id:'family-white-tee-olive-joggers',name:'White T-shirt + olive lightweight joggers + white leather sneakers',hero:'look-white-tee-olive-joggers-white-sneakers',looks:['look-white-tee-olive-joggers-white-sneakers']},
{id:'family-navy-vest-white-longsleeve-beige-joggers',name:'Navy quilted vest + white long-sleeve T-shirt + beige lightweight joggers',hero:'look-navy-vest-white-longsleeve-beige-joggers',looks:['look-navy-vest-white-longsleeve-beige-joggers']},
{id:'family-navy-vest-grey-sweatshirt-navy-chinos',name:'Navy quilted vest + Grey sweatshirt + navy chinos',hero:'look-navy-vest-grey-sweatshirt-navy-chinos',looks:['look-navy-vest-grey-sweatshirt-navy-chinos']},
{id:'family-navy-vest-cream-turtleneck-dark-denim',name:'Navy quilted vest + Cream turtleneck + dark denim',hero:'look-navy-vest-cream-turtleneck-dark-denim',looks:['look-navy-vest-cream-turtleneck-dark-denim','look-navy-vest-cream-knit-brown-chelsea']},
{id:'family-navy-vest-ivory-knit-beige-chinos',name:'Navy quilted vest + Ivory crewneck + light blue Oxford + beige chinos',hero:'look-navy-vest-ivory-knit-beige-chinos',looks:['look-navy-vest-ivory-knit-beige-chinos']},
{id:'family-navy-vest-navy-knit-ecru-chinos',name:'Navy quilted vest + Navy crewneck + ecru chinos',hero:'look-navy-vest-navy-knit-ecru-chinos',looks:['look-navy-vest-navy-knit-ecru-chinos']},
{id:'family-navy-vest-white-shirt-grey-chinos',name:'Navy quilted vest + White shirt + grey chinos',hero:'look-navy-vest-white-shirt-grey-chinos',looks:['look-navy-vest-white-shirt-grey-chinos']},
{id:'family-navy-suit-periwinkle-shirt',name:'Navy suit + periwinkle dress shirt',hero:'look-navy-suit-periwinkle-shirt',looks:['look-navy-suit-periwinkle-shirt']},
{id:'family-green-khaki',name:'Green polo + khaki chinos',hero:'look-01',looks:['look-01','look-67']},
{id:'family-white-navy',name:'White polo + navy chinos',hero:'look-03',looks:['look-03','look-07']},
{id:'family-navy-grey',name:'Navy + grey chinos',hero:'look-04',looks:['look-04','look-08']},
{id:'family-navy-taupe',name:'Navy + taupe chinos',hero:'look-05',looks:['look-05']},
{id:'family-navy-denim',name:'Navy + denim',hero:'look-10',looks:['look-10','look-35']},
{id:'family-lightblue-beige',name:'Light blue Oxford + beige chinos',hero:'look-11',looks:['look-11','look-28','look-62']},
{id:'family-blazer-white-beige',name:'Blazer + shirt',hero:'look-12',looks:['look-12','look-18','look-19','look-26','look-31','look-46']},
{id:'family-dark-blazer-dark',name:'Dark layers + chinos',hero:'look-13',looks:['look-13','look-30']},
{id:'family-overcoat-navy',name:'Overcoat + navy sweater',hero:'look-16',looks:['look-16','look-32']},
{id:'family-lightblue-denim',name:'Light blue Oxford + denim',hero:'look-21',looks:['look-21']},
{id:'family-blazer-tee',name:'Navy blazer + white tee',hero:'look-25',looks:['look-25','look-50','look-92']},
{id:'family-blazer-polo-navy',name:'Navy blazer + white polo',hero:'look-27',looks:['look-27','look-68']},
{id:'family-cardigan-henley-denim',name:'Cardigan + henley + denim',hero:'look-36',looks:['look-36']},
{id:'family-navy-crewneck-beige',name:'Navy crewneck + beige chinos',hero:'look-38',looks:['look-38']},
{id:'family-navy-polo-cream',name:'Navy polo + cream chinos',hero:'look-40',looks:['look-40']},
{id:'family-cognac-suede-navy',name:'Cognac suede + navy trousers',hero:'look-41',looks:['look-41']},
{id:'family-white-taupe',name:'White shirt + taupe trousers',hero:'look-42',looks:['look-42']},
{id:'family-white-tee-beige',name:'White tee + beige chinos',hero:'look-43',looks:['look-43']},
{id:'family-camel-grey-dark',name:'Camel overcoat + grey crewneck',hero:'look-44',looks:['look-44']},
{id:'family-navy-sweater-beige',name:'Navy sweater + beige chinos',hero:'look-45',looks:['look-45']},
{id:'family-white-polo-olive',name:'White polo + olive trousers',hero:'look-47',looks:['look-47']},
{id:'family-grey-crewneck-denim',name:'Grey crewneck + denim',hero:'look-48',looks:['look-48']},
{id:'family-grey-blazer-white-shirt-navy-dress',name:'Grey blazer + white shirt + navy dress trousers',hero:'look-grey-blazer-white-shirt-navy-dress',looks:['look-grey-blazer-white-shirt-navy-dress','look-grey-blazer-white-navy-brown-captoe']},
{id:'family-navy-blazer-white-shirt-charcoal-dress',name:'Navy blazer + white shirt + charcoal dress trousers',hero:'look-navy-blazer-white-shirt-charcoal-dress',looks:['look-navy-blazer-white-shirt-charcoal-dress']},
{id:'family-navy-crewneck-white-shirt-beige-chinos',name:'Navy crewneck + white shirt + beige chinos',hero:'look-navy-crewneck-white-shirt-beige-chinos',looks:['look-navy-crewneck-white-shirt-beige-chinos']},
{id:'family-navy-blazer-striped-shirt-beige-chinos',name:'Navy blazer + striped shirt + beige chinos',hero:'look-navy-blazer-striped-shirt-beige-chinos',looks:['look-navy-blazer-striped-shirt-beige-chinos']},
{id:'family-navy-blazer-white-shirt-cream-chinos',name:'Navy blazer + white shirt + cream chinos',hero:'look-navy-blazer-white-shirt-cream-chinos',looks:['look-navy-blazer-white-shirt-cream-chinos']},
{id:'family-grey-quarterzip-white-shirt-charcoal-dress',name:'Grey quarter-zip + white shirt + charcoal dress trousers',hero:'look-grey-quarterzip-white-shirt-charcoal-dress',looks:['look-grey-quarterzip-white-shirt-charcoal-dress']},
{id:'family-navy-vneck-striped-shirt-charcoal-dress',name:'Navy V-neck + striped shirt + charcoal dress trousers',hero:'look-navy-vneck-striped-shirt-charcoal-dress',looks:['look-navy-vneck-striped-shirt-charcoal-dress']},
{id:'family-white-shirt-beige-chinos-white-sneakers',name:'White shirt + beige chinos + white sneakers',hero:'look-white-shirt-beige-chinos-white-sneakers',looks:['look-white-shirt-beige-chinos-white-sneakers']},
{id:'family-navy-polo-beige-chinos-white-sneakers',name:'Navy polo + beige chinos + white sneakers',hero:'look-navy-polo-beige-chinos-white-sneakers',looks:['look-navy-polo-beige-chinos-white-sneakers']},
{id:'family-black-tee-beige-chinos-white-sneakers',name:'Black T-shirt + beige chinos + white sneakers',hero:'look-black-tee-beige-chinos-white-sneakers',looks:['look-black-tee-beige-chinos-white-sneakers']},
{id:'family-lightblue-dress-shirt-beige-chinos-loafers',name:'Light blue dress shirt + beige chinos + brown loafers',hero:'look-lightblue-dress-shirt-beige-chinos-loafers',looks:['look-lightblue-dress-shirt-beige-chinos-loafers']},
{id:'family-grey-polo-beige-chinos-white-sneakers',name:'Grey polo + beige chinos + white sneakers',hero:'look-grey-polo-beige-chinos-white-sneakers',looks:['look-grey-polo-beige-chinos-white-sneakers']},
{id:'family-navy-blazer-white-tee-beige-chinos',name:'Navy blazer + white T-shirt + beige chinos',hero:'look-navy-blazer-white-tee-beige-chinos',looks:['look-navy-blazer-white-tee-beige-chinos']},
{id:'family-olive-shirt-beige-chinos-white-sneakers',name:'Olive shirt + beige chinos + white sneakers',hero:'look-olive-shirt-beige-chinos-white-sneakers',looks:['look-olive-shirt-beige-chinos-white-sneakers']},
{id:'family-cream-crewneck-beige-chinos-white-sneakers',name:'Cream crewneck + beige chinos + white sneakers',hero:'look-cream-crewneck-beige-chinos-white-sneakers',looks:['look-cream-crewneck-beige-chinos-white-sneakers']},
{id:'family-navy-jacket-white-tee-beige-chinos',name:'Navy jacket + white T-shirt + beige chinos',hero:'look-navy-jacket-white-tee-beige-chinos',looks:['look-navy-jacket-white-tee-beige-chinos']},
{id:'family-white-shirt-olive-trousers-brown-captoe',name:'White shirt + olive trousers + brown cap-toe shoes',hero:'look-white-shirt-olive-trousers-brown-captoe',looks:['look-white-shirt-olive-trousers-brown-captoe']},
{id:'family-lightblue-shirt-beige-chinos-brown-captoe',name:'Light blue dress shirt + beige chinos + brown cap-toe shoes',hero:'look-lightblue-shirt-beige-chinos-brown-captoe',looks:['look-lightblue-shirt-beige-chinos-brown-captoe']},
{id:'family-black-tee-olive-trousers-white-sneakers',name:'Black T-shirt + olive lightweight joggers',hero:'look-black-tee-olive-trousers-white-sneakers',looks:['look-black-tee-olive-trousers-white-sneakers']},
{id:'family-cream-crewneck-lightblue-navy-dress-brown',name:'Cream crewneck + light blue shirt + navy dress trousers',hero:'look-cream-crewneck-lightblue-navy-dress-brown',looks:['look-cream-crewneck-lightblue-navy-dress-brown']},
{id:'family-charcoal-quarterzip-lightblue-black-dress-black',name:'Charcoal quarter-zip + light blue shirt + black dress trousers',hero:'look-charcoal-quarterzip-lightblue-black-dress-black',looks:['look-charcoal-quarterzip-lightblue-black-dress-black']},
{id:'family-charcoal-quarterzip-black-polo-navy-chinos',name:'Charcoal quarter-zip + black polo + navy chinos',hero:'look-charcoal-quarterzip-black-polo-navy-chinos',looks:['look-charcoal-quarterzip-black-polo-navy-chinos']},
{id:'family-navy-crewneck-white-shirt-blue-denim-taupe',name:'Navy crewneck + white shirt + blue denim',hero:'look-navy-crewneck-white-shirt-blue-denim-taupe',looks:['look-navy-crewneck-white-shirt-blue-denim-taupe']},
{id:'family-lightgrey-vneck-white-shirt-navy-dress',name:'Light grey V-neck + white shirt + navy dress trousers',hero:'look-lightgrey-vneck-white-shirt-navy-dress',looks:['look-lightgrey-vneck-white-shirt-navy-dress']},
{id:'family-navy-vneck-lightblue-grey-dress',name:'Navy V-neck + light blue shirt + grey dress trousers',hero:'look-navy-vneck-lightblue-grey-dress',looks:['look-navy-vneck-lightblue-grey-dress']},
{id:'family-olive-overshirt-denim',name:'Olive overshirt + white tee',hero:'look-51',looks:['look-51','look-54']},
{id:'family-black-polo-denim',name:'Black polo + denim',hero:'look-52',looks:['look-52']},
{id:'family-lightblue-cream-knit',name:'Light blue shirt + cream trousers',hero:'look-53',looks:['look-53']},
{id:'family-black-charcoal',name:'Black + charcoal',hero:'look-55',looks:['look-55','look-56']},
{id:'family-earth-suede',name:'Brown suede + olive + beige',hero:'look-57',looks:['look-57','look-66']},
{id:'family-earth-overcoat',name:'Brown overcoat + tan knit + olive',hero:'look-58',looks:['look-58']},
{id:'family-cream-knit-olive',name:'Cream knit + olive trousers',hero:'look-59',looks:['look-59']},
{id:'family-white-shirt-denim',name:'White shirt + denim',hero:'look-60',looks:['look-60']},
{id:'family-black-tee-denim',name:'Black tee + denim',hero:'look-61',looks:['look-61']},
{id:'family-burgundy-knit-grey',name:'Burgundy knit + grey trousers',hero:'look-64',looks:['look-64']},
{id:'family-striped-linen-summer',name:'Light blue Oxford + white linen shorts',hero:'look-65',looks:['look-65']},
{id:'family-navy-crewneck-shirt',name:'Navy crewneck + shirt',hero:'look-70',looks:['look-70','look-73','look-75']},
{id:'family-olive-crewneck-shirt',name:'Pale green crewneck + shirt',hero:'look-71',looks:['look-71','look-72','look-74']},
{id:'family-cognac-suede-denim',name:'Cognac suede + dark denim',hero:'look-76',looks:['look-76']},
{id:'family-tan-overshirt-denim',name:'Tan overshirt + light denim',hero:'look-77',looks:['look-77']},
{id:'family-france-blue-denim',name:'France blue henley + dark denim',hero:'look-78',looks:['look-78']},
{id:'family-black-vneck-navy',name:'Black V-neck + grey chinos',hero:'look-79',looks:['look-79']},
{id:'family-grey-quarterzip-beige',name:'Grey quarter-zip + beige chinos',hero:'look-81',looks:['look-81']},
{id:'family-navy-polo-beige-cognac-sneakers',name:'Navy polo + beige chinos',hero:'look-82',looks:['look-82']},
{id:'family-cream-shirt-green-cognac-sneakers',name:'Cream shirt + dark green chinos',hero:'look-83',looks:['look-83']},
{id:'family-white-henley-denim-cognac-sneakers',name:'White henley + dark denim',hero:'look-84',looks:['look-84']},
{id:'family-beige-crewneck-denim',name:'Beige crewneck + dark denim',hero:'look-85',looks:['look-85']},
{id:'family-olive-cable-denim',name:'Olive cable knit + dark denim',hero:'look-86',looks:['look-86']},
{id:'family-navy-crewneck-blue-denim',name:'Navy crewneck + blue jeans',hero:'look-87',looks:['look-87']},
{id:'family-cream-knit-navy',name:'Cream knit + navy chinos',hero:'look-88',looks:['look-88']},
{id:'family-striped-blue-navy',name:'Blue striped shirt + navy chinos',hero:'look-89',looks:['look-89']},
{id:'family-beige-quarterzip-navy',name:'Beige quarter-zip + navy chinos',hero:'look-90',looks:['look-90']},
{id:'family-brown-ribbed-cream',name:'Brown ribbed knit + cream chinos',hero:'look-91',looks:['look-91']},
{id:'family-olive-buttondown-cream',name:'Olive shirt + chinos',hero:'look-94',looks:['look-94','look-63','look-110']},
{id:'family-white-polo-cream',name:'White polo + cream trousers',hero:'look-95',looks:['look-95']},
{id:'family-burgundy-polo-taupe',name:'Burgundy polo + taupe trousers',hero:'look-96',looks:['look-96']},
{id:'family-beige-shirt-chocolate',name:'Beige shirt + chocolate trousers',hero:'look-97',looks:['look-97']},
{id:'family-lightgrey-polo-charcoal',name:'Light grey polo + charcoal trousers',hero:'look-98',looks:['look-98']},
{id:'family-white-tee-beige-cognac',name:'White tee + beige chinos',hero:'look-99',looks:['look-99']},
{id:'family-navy-polo-denim-cognac',name:'Navy polo + dark denim',hero:'look-100',looks:['look-100']},
{id:'family-white-shirt-grey-sneakers',name:'White shirt + grey trousers',hero:'look-101',looks:['look-101']},
{id:'family-navy-tee-khaki-shorts',name:'Navy tee + khaki shorts',hero:'look-102',looks:['look-102']},
{id:'family-white-polo-chocolate',name:'White polo + chocolate trousers',hero:'look-103',looks:['look-103']},
{id:'family-black-tee-grey',name:'Black tee + grey trousers',hero:'look-104',looks:['look-104']},
{id:'family-offwhite-tee-olive',name:'Off-white tee + olive trousers',hero:'look-105',looks:['look-105']},
{id:'family-black-polo-beige-black',name:'Black polo + beige chinos',hero:'look-106',looks:['look-106']},
{id:'family-grey-tee-denim',name:'Grey tee + dark denim',hero:'look-107',looks:['look-107']},
{id:'family-lightblue-beige-cognac',name:'Light blue shirt + beige chinos',hero:'look-108',looks:['look-108']},
{id:'family-look-109',name:'Grey T-shirt + navy chinos + black cap-toe shoes',hero:'look-109',looks:['look-109']},
{id:'family-look-111',name:'Navy V-neck + white shirt + olive trousers + brown cap-toe shoes',hero:'look-111',looks:['look-111']},
{id:'family-look-112',name:'Black T-shirt + black chinos + black cap-toe shoes',hero:'look-112',looks:['look-112','look-black-tee-black-trousers-suede-loafers']},
{id:'family-look-113',name:'Light blue dress shirt + navy dress trousers + black cap-toe shoes',hero:'look-113',looks:['look-113']},
{id:'family-look-114',name:'Light blue crewneck + white shirt + navy dress trousers + black cap-toe shoes',hero:'look-114',looks:['look-114']},
{id:'family-look-115',name:'Navy V-neck + white shirt + grey dress trousers + black cap-toe shoes',hero:'look-115',looks:['look-115']},
{id:'family-look-116',name:'Light blue dress shirt + khaki chinos + dark brown suede loafers',hero:'look-116',looks:['look-116']},
{id:'family-look-118',name:'Navy crewneck + light blue dress shirt + beige chinos + brown cap-toe shoes',hero:'look-118',looks:['look-118']},
{id:'family-look-119',name:'Black V-neck + white shirt + beige chinos + brown cap-toe shoes',hero:'look-119',looks:['look-119']},
{id:'family-look-120',name:'Cream crewneck sweater + light blue dress shirt + black dress trousers + black cap-toe shoes',hero:'look-120',looks:['look-120']},
{id:'family-look-121',name:'Cream crewneck sweater + white shirt + grey dress trousers + black cap-toe shoes',hero:'look-121',looks:['look-121']},
{id:'family-look-122',name:'Dark charcoal crewneck + light blue dress shirt + dark charcoal dress trousers + brown cap-toe shoes',hero:'look-122',looks:['look-122']},
{id:'family-look-123',name:'Charcoal quarter-zip + white shirt + grey dress trousers + black cap-toe shoes',hero:'look-123',looks:['look-123']},
{id:'family-look-124',name:'Dark charcoal crewneck + white shirt + beige chinos + brown cap-toe shoes',hero:'look-124',looks:['look-124']},
{id:'family-look-125',name:'Dark charcoal crewneck + light blue dress shirt + black chinos',hero:'look-125',looks:['look-125']},
{id:'family-look-126',name:'Christmas green crewneck + white shirt + beige chinos',hero:'look-126',looks:['look-126']},
{id:'family-look-127',name:'Navy crewneck + white shirt + beige chinos',hero:'look-127',looks:['look-127']},
{id:'family-look-128',name:'Navy crewneck + light blue dress shirt + beige chinos',hero:'look-128',looks:['look-128']},
{id:'family-look-129',name:'Cream crewneck + light blue dress shirt + black chinos',hero:'look-129',looks:['look-129']},
{id:'family-look-130',name:'Light blue dress shirt + navy dress trousers',hero:'look-130',looks:['look-130']},
{id:'family-look-131',name:'White shirt + navy dress trousers',hero:'look-131',looks:['look-131']},
{id:'family-look-132',name:'Black T-shirt + beige chinos + brown loafers',hero:'look-132',looks:['look-132']},
{id:'family-look-133',name:'Cream crewneck + white shirt + grey chinos',hero:'look-133',looks:['look-133']},
{id:'family-look-134',name:'Navy crewneck + white shirt + grey dress trousers',hero:'look-134',looks:['look-134']},
{id:'family-look-135',name:'Christmas green crewneck + white shirt + navy dress trousers',hero:'look-135',looks:['look-135']},
{id:'family-look-136',name:'Cream crewneck + light blue dress shirt + navy dress trousers',hero:'look-136',looks:['look-136']},
{id:'family-look-137',name:'Navy crewneck + white shirt + olive trousers',hero:'look-137',looks:['look-137']},
{id:'family-look-138',name:'Dark charcoal crewneck + black chinos + white sneakers',hero:'look-138',looks:['look-138']},
{id:'family-look-139',name:'Light grey V-neck + white shirt + black dress trousers',hero:'look-139',looks:['look-139']},
{id:'family-look-140',name:'Dark charcoal crewneck + white shirt + grey dress trousers',hero:'look-140',looks:['look-140']},
{id:'family-look-141',name:'Navy crewneck + light blue dress shirt + grey dress trousers',hero:'look-141',looks:['look-141']},
{id:'family-look-142',name:'Olive shirt + beige chinos + brown cap-toe shoes',hero:'look-142',looks:['look-142']},
{id:'family-look-143',name:'White T-shirt + navy chinos + black cap-toe shoes',hero:'look-143',looks:['look-143']},
{id:'family-look-144',name:'Navy crewneck + light blue dress shirt + grey chinos',hero:'look-144',looks:['look-144']},
{id:'family-look-145',name:'Cognac suede jacket + white T-shirt + beige chinos',hero:'look-145',looks:['look-145']},
{id:'family-look-146',name:'Tan overshirt + white T-shirt + blue denim',hero:'look-146',looks:['look-146']},
{id:'family-look-147',name:'Cognac suede jacket + cream crewneck + olive trousers',hero:'look-147',looks:['look-147']},
{id:'family-look-148',name:'Cognac suede jacket + white shirt + blue denim',hero:'look-148',looks:['look-148']},
{id:'family-look-149',name:'Black polo + black dress trousers + black loafers',hero:'look-149',looks:['look-149']},
{id:'family-look-150',name:'Navy crewneck + navy chinos + brown cap-toe shoes',hero:'look-150',looks:['look-150']},
{id:'family-look-151',name:'Navy blazer + white shirt + olive trousers',hero:'look-151',looks:['look-151']},
{id:'family-look-152',name:'Cream crewneck + black dress trousers',hero:'look-152',looks:['look-152']},
{id:'family-look-153',name:'Navy blazer + white T-shirt + black chinos',hero:'look-153',looks:['look-153']},
{id:'family-look-154',name:'White shirt + beige chinos + cognac sneakers',hero:'look-154',looks:['look-154']},
{id:'family-look-155',name:'Navy casual jacket + cream crewneck + dark denim',hero:'look-155',looks:['look-155']},
{id:'family-look-156',name:'Cognac suede jacket + cream crewneck + dark denim',hero:'look-156',looks:['look-156']},
{id:'family-look-157',name:'Navy henley + dark denim + tan Chelsea boots',hero:'look-157',looks:['look-157']},
{id:'family-look-158',name:'Grey polo + beige chinos + navy sneakers',hero:'look-158',looks:['look-158']},
{id:'family-look-159',name:'Red white blue check shirt + navy chinos',hero:'look-159',looks:['look-159']},
{id:'family-look-160',name:'Light blue Oxford + grey chinos + navy Chelsea boots',hero:'look-160',looks:['look-160']},
{id:'family-look-161',name:'White shirt + navy dress trousers + navy brogues',hero:'look-161',looks:['look-161']},
{id:'family-look-162',name:'Navy quarter-zip + white shirt + cream chinos',hero:'look-162',looks:['look-162']},
{id:'family-look-163',name:'Navy blazer + white shirt + navy dress trousers',hero:'look-163',looks:['look-163']},
{id:'family-look-164',name:'Navy casual jacket + cream crewneck + cream chinos',hero:'look-164',looks:['look-164']},
{id:'family-look-165',name:'Navy blazer + light blue shirt + grey dress trousers',hero:'look-165',looks:['look-165']},
{id:'family-look-166',name:'Navy blazer + light blue shirt + navy dress trousers',hero:'look-166',looks:['look-166']},
{id:'family-look-167',name:'Navy casual jacket + Christmas green crewneck + navy chinos',hero:'look-167',looks:['look-167']},
{id:'family-look-168',name:'Navy crewneck + white shirt + grey chinos',hero:'look-168',looks:['look-168']},
{id:'family-look-169',name:'Navy quarter-zip + cream shirt + cream chinos',hero:'look-169',looks:['look-169']},
{id:'family-look-170',name:'Navy quarter-zip + white shirt + beige chinos',hero:'look-170',looks:['look-170']},
{id:'family-look-171',name:'White T-shirt + dark denim + white sneakers',hero:'look-171',looks:['look-171']},
{id:'family-look-172',name:'Light blue Oxford + dark denim + brown loafers',hero:'look-172',looks:['look-172']},
{id:'family-look-173',name:'Black polo + dark denim + brown loafers',hero:'look-173',looks:['look-173']},
{id:'family-look-174',name:'Beige quarter-zip + white T-shirt + dark denim',hero:'look-174',looks:['look-174']},
{id:'family-quarterzip-beige',name:'Navy quarter-zip + light blue Oxford + beige chinos',hero:'look-33',looks:['look-33']},
{id:'family-look-175',name:'Navy polo + beige chinos + taupe suede sneakers',hero:'look-175',looks:['look-175']},
{id:'family-look-176',name:'White T-shirt + khaki shorts',hero:'look-176',looks:['look-176']},
{id:'family-look-177',name:'White shirt + blue denim',hero:'look-177',looks:['look-177']},
{id:'family-look-178',name:'White linen shirt + cream trousers',hero:'look-178',looks:['look-178']},
{id:'family-look-179',name:'Olive linen shirt + khaki shorts',hero:'look-179',looks:['look-179']},
{id:'family-look-180',name:'White linen shirt + navy shorts',hero:'look-180',looks:['look-180']},
{id:'family-look-181',name:'Grey T-shirt + khaki shorts',hero:'look-181',looks:['look-181']},
{id:'family-look-182',name:'Light blue linen shirt + white shorts',hero:'look-182',looks:['look-182']},
{id:'family-look-183',name:'Black T-shirt + khaki shorts',hero:'look-183',looks:['look-183']},
{id:'family-look-184',name:'Navy polo + beige lightweight joggers',hero:'look-184',looks:['look-184']}
,{id:'family-look-185',name:'Blue-grey T-shirt + white linen shorts',hero:'look-185',looks:['look-185']}
,{id:'family-look-186',name:'Blue-grey T-shirt + cream linen trousers',hero:'look-186',looks:['look-186']}
,{id:'family-look-187',name:'White linen shirt + white linen shorts',hero:'look-187',looks:['look-187']}
,{id:'family-look-188',name:'White linen shirt + cream linen trousers',hero:'look-188',looks:['look-188']}
,{id:'family-look-189',name:'Beige linen shirt + white linen shorts',hero:'look-189',looks:['look-189']}
,{id:'family-look-190',name:'Beige linen shirt + cream linen trousers',hero:'look-190',looks:['look-190']}
,{id:'family-look-191',name:'Navy linen shirt + white linen shorts',hero:'look-191',looks:['look-191']}
,{id:'family-look-192',name:'Navy linen shirt + cream linen trousers',hero:'look-192',looks:['look-192']}
,{id:'family-look-193',name:'Pink linen shirt + white linen shorts',hero:'look-193',looks:['look-193']}
,{id:'family-look-194',name:'Pink linen shirt + cream linen trousers',hero:'look-194',looks:['look-194']}
,{id:'family-look-195',name:'White linen shirt + navy shorts',hero:'look-195',looks:['look-195']}
,{id:'family-look-196',name:'White linen shirt + navy linen trousers',hero:'look-196',looks:['look-196']}
,{id:'family-look-197',name:'Black blazer + white dress shirt + dark denim',hero:'look-197',looks:['look-197']}
,{id:'family-look-198',name:'Black blazer + white T-shirt + dark denim',hero:'look-198',looks:['look-198']}
,{id:'family-look-199',name:'Light grey quarter-zip + navy chinos',hero:'look-199',looks:['look-199']}
,{id:'family-look-201',name:'Charcoal quarter-zip + black chinos',hero:'look-201',looks:['look-201']}
,{id:'family-look-202',name:'Grey V-neck + striped shirt + navy chinos',hero:'look-202',looks:['look-202']}
,{id:'family-look-203',name:'Striped shirt + black sweater + camel chinos',hero:'look-203',looks:['look-203']}
,{id:'family-look-204',name:'Striped shirt + grey sweater + olive chinos',hero:'look-204',looks:['look-204']}
,{id:'family-look-205',name:'Navy V-neck + striped shirt + camel chinos',hero:'look-205',looks:['look-205']}
,{id:'family-look-206',name:'Black V-neck + striped shirt + beige chinos',hero:'look-206',looks:['look-206']}
,{id:'family-look-207',name:'Blue gingham shirt + navy chinos',hero:'look-207',looks:['look-207']}
,{id:'family-look-217',name:'Navy zip hoodie + grey henley + dark denim',hero:'look-217',looks:['look-217']}
,{id:'family-look-218',name:'Olive henley + blue denim',hero:'look-218',looks:['look-218']}
,{id:'family-look-219',name:'Navy blazer + navy polo + dark grey chinos',hero:'look-219',looks:['look-219']}
,{id:'family-look-220',name:'Grey overshirt + white T-shirt + olive chinos',hero:'look-220',looks:['look-220']}
,{id:'family-look-221',name:'Blue denim jacket + white T-shirt + taupe chinos',hero:'look-221',looks:['look-221']}
,{id:'family-look-222',name:'Grey cardigan + grey henley + dark denim',hero:'look-222',looks:['look-222']}
,{id:'family-look-223',name:'Navy cardigan + light blue Oxford + camel chinos',hero:'look-223',looks:['look-223']}
,{id:'family-look-224',name:'Green polo + khaki shorts + brown loafers',hero:'look-224',looks:['look-224']}
,{id:'family-look-225',name:'Burgundy polo + black trousers + brown loafers',hero:'look-225',looks:['look-225']}
,{id:'family-look-226',name:'Off-white T-shirt + olive shorts + brown sandals',hero:'look-226',looks:['look-226']}
,{id:'family-look-227',name:'Navy T-shirt + khaki shorts + white sneakers',hero:'look-227',looks:['look-227']}
,{id:'family-look-228',name:'Navy blazer + white shirt + beige chinos + white sneakers',hero:'look-228',looks:['look-228']}
,{id:'family-look-229',name:'White shirt + navy trousers + black loafers',hero:'look-229',looks:['look-229']}
,{id:'family-look-230',name:'White shirt + charcoal trousers + brown lace-up shoes',hero:'look-230',looks:['look-230']}
,{id:'family-look-231',name:'White linen shirt + cream linen trousers + brown loafers',hero:'look-231',looks:['look-231']}
,{id:'family-look-232',name:'Navy blazer + grey T-shirt + dark denim + brown suede boots',hero:'look-232',looks:['look-232']}
,{id:'family-look-233',name:'Taupe blazer + green knit + pale blue shirt + dark trousers',hero:'look-233',looks:['look-233']}
,{id:'family-look-234',name:'Navy blazer + light blue shirt + beige chinos + brown loafers',hero:'look-234',looks:['look-234']}
,{id:'family-look-235',name:'Charcoal suit + white shirt + navy tie',hero:'look-235',looks:['look-235']}
,{id:'family-look-236',name:'Navy suit + white shirt + black lace-up shoes',hero:'look-236',looks:['look-236']}
,{id:'family-look-237',name:'Navy blazer + light blue shirt + charcoal trousers + black loafers',hero:'look-237',looks:['look-237']}
,{id:'family-look-238',name:'Navy blazer + white shirt + dark trousers + taupe boots',hero:'look-238',looks:['look-238']}
,{id:'family-look-239',name:'Burgundy polo + charcoal chinos + brown suede shoes',hero:'look-239',looks:['look-239']}
,{id:'family-look-240',name:'Charcoal polo + navy chinos + black loafers',hero:'look-240',looks:['look-240']}
,{id:'family-look-241',name:'Charcoal polo + light grey chinos + white sneakers',hero:'look-241',looks:['look-241']}
,{id:'family-look-242',name:'Navy bomber + grey T-shirt + navy chinos',hero:'look-242',looks:['look-242']}
,{id:'family-look-243',name:'Charcoal cardigan + white T-shirt + dark chinos',hero:'look-243',looks:['look-243']}
,{id:'family-look-244',name:'Brown leather jacket + black turtleneck + beige chinos',hero:'look-244',looks:['look-244']}
,{id:'family-look-245',name:'Navy cardigan + light blue Oxford + light grey chinos',hero:'look-245',looks:['look-245']}
,{id:'family-look-246',name:'Grey henley + dark chinos + taupe sneakers',hero:'look-246',looks:['look-246']}
,{id:'family-look-247',name:'Beige blazer + white shirt + navy chinos',hero:'look-247',looks:['look-247']}
,{id:'family-summer-navy-sand',name:'Navy polo + beige shorts',hero:'look-summer-navy-sand',looks:['look-summer-navy-sand']}
,{id:'family-summer-coastal-blue',name:'Light blue linen shirt + navy shorts',hero:'look-summer-coastal-blue',looks:['look-summer-coastal-blue']}
,{id:'family-summer-white-olive',name:'White T-shirt + olive shorts',hero:'look-summer-white-olive',looks:['look-summer-white-olive']}
,{id:'family-summer-natural-riviera',name:'White linen shirt + beige shorts',hero:'look-summer-natural-riviera',looks:['look-summer-natural-riviera']}
,{id:'family-summer-tuscan',name:'White linen shirt + terracotta shorts',hero:'look-summer-tuscan',looks:['look-summer-tuscan']}
,{id:'family-summer-chocolate-ivory',name:'Chocolate linen shirt + white shorts',hero:'look-summer-chocolate-ivory',looks:['look-summer-chocolate-ivory']}
,{id:'family-summer-portofino',name:'Navy linen shirt + cream shorts',hero:'look-summer-portofino',looks:['look-summer-portofino']}
,{id:'family-summer-olive-coast',name:'Olive linen shirt + white shorts',hero:'look-summer-olive-coast',looks:['look-summer-olive-coast']}
,{id:'family-summer-sage-riviera',name:'Sage band-collar shirt + white shorts',hero:'look-summer-sage-riviera',looks:['look-summer-sage-riviera']}
,{id:'family-summer-coastal-sand',name:'Beige linen shirt + navy shorts',hero:'look-summer-coastal-sand',looks:['look-summer-coastal-sand']}
,{id:'family-summer-total-navy',name:'Navy linen shirt + navy shorts',hero:'look-summer-total-navy',looks:['look-summer-total-navy']}
,{id:'family-summer-natural-stone',name:'Ecru linen shirt + taupe shorts',hero:'look-summer-natural-stone',looks:['look-summer-natural-stone']}
,{id:'family-summer-urban',name:'Grey-green linen shirt + white shorts',hero:'look-summer-urban',looks:['look-summer-urban']}
,{id:'family-navy-quarterzip-white-tee-charcoal-chinos-taupe-chelsea',name:'Navy quarter-zip + white T-shirt + charcoal chinos + taupe Chelsea boots',hero:'look-navy-quarterzip-white-tee-charcoal-chinos-taupe-chelsea',looks:['look-navy-quarterzip-white-tee-charcoal-chinos-taupe-chelsea']}
,{"id":"family-navy-quarterzip-dark-denim-navy-chelsea","name":"Navy quarter-zip + dark denim + navy Chelsea boots","hero":"look-navy-quarterzip-dark-denim-navy-chelsea","looks":["look-navy-quarterzip-dark-denim-navy-chelsea"]}
,{"id":"family-all-black-blazer","name":"Black blazer + black T-shirt + black dress trousers","hero":"look-all-black-blazer","looks":["look-all-black-blazer"]}
,{"id":"family-lightblue-shirt-dark-green-chinos","name":"Light blue dress shirt + dark green chinos + brown cap-toes","hero":"look-lightblue-shirt-dark-green-chinos","looks":["look-lightblue-shirt-dark-green-chinos"]}
,{"id":"family-navy-polo-cream-linen","name":"Navy polo + cream linen trousers + brown loafers","hero":"look-navy-polo-cream-linen","looks":["look-navy-polo-cream-linen"]}
,{"id":"family-navy-short-sleeve-cream-linen","name":"Navy short-sleeve linen shirt + cream linen trousers","hero":"look-navy-short-sleeve-cream-linen","looks":["look-navy-short-sleeve-cream-linen"]}
,{"id":"family-white-tee-chocolate-linen","name":"White T-shirt + chocolate linen trousers + brown sandals","hero":"look-white-tee-chocolate-linen","looks":["look-white-tee-chocolate-linen"]}
,{"id":"family-olive-safari-blazer-light-blue-ecru","name":"Olive safari blazer + light blue shirt + ecru chinos","hero":"look-olive-safari-blazer-light-blue-ecru","looks":["look-olive-safari-blazer-light-blue-ecru"]}
,{"id":"family-navy-cardigan-check-grey-chukka","name":"Navy cardigan + check shirt + charcoal chinos","hero":"look-navy-cardigan-check-grey-chukka","looks":["look-navy-cardigan-check-grey-chukka"]}
,{"id":"family-charcoal-overcoat-grey-knit-denim","name":"Charcoal overcoat + grey crewneck + dark denim","hero":"look-charcoal-overcoat-grey-knit-denim","looks":["look-charcoal-overcoat-grey-knit-denim"]}
,{"id":"family-grey-crewneck-blue-oxford-black-chinos","name":"Grey crewneck + light blue Oxford + black chinos","hero":"look-grey-crewneck-blue-oxford-black-chinos","looks":["look-grey-crewneck-blue-oxford-black-chinos"]}
,{"id":"family-cream-quarterzip-blue-oxford-navy","name":"Cream quarter-zip + light blue Oxford + navy chinos","hero":"look-cream-quarterzip-blue-oxford-navy","looks":["look-cream-quarterzip-blue-oxford-navy"]}
,{"id":"family-camel-overcoat-forest-green-black-chelsea","name":"Camel overcoat + forest green crewneck + black Chelsea boots","hero":"look-camel-overcoat-forest-green-black-chelsea","looks":["look-camel-overcoat-forest-green-black-chelsea"]}
],
looks:[
{id:'look-blue-microstripe-waistcoat-navy-dress-burgundy-tie',family:'family-blue-microstripe-waistcoat-navy-dress-trousers',name:'Blue micro-stripe waistcoat + burgundy tie + navy dress trousers',image:'assets/look-blue-microstripe-waistcoat-navy-dress-burgundy-tie.webp?v=1',publishedOn:'2026-11-10',formal:4,badges:['Office','Dinner'],pieces:['owned-blue-tailored-waistcoat','white-shirt','owned-dark-burgundy-silk-tie','navy-dress-trousers','owned-brown-leather-captoe']},
{id:'look-blue-microstripe-waistcoat-navy-dress-open-collar',family:'family-blue-microstripe-waistcoat-navy-dress-trousers',name:'Blue micro-stripe waistcoat + white shirt + navy dress trousers',image:'assets/look-blue-microstripe-waistcoat-navy-dress-open-collar.webp?v=1',publishedOn:'2026-11-10',formal:3,badges:['Office','Dinner'],pieces:['owned-blue-tailored-waistcoat','white-shirt','navy-dress-trousers','owned-brown-leather-captoe']},
{id:'look-blue-waistcoat-grey-dress-trousers',family:'family-blue-waistcoat-grey-dress-trousers',name:'Blue waistcoat + white shirt + grey dress trousers',image:'assets/look-blue-waistcoat-grey-dress-trousers.webp?v=2',publishedOn:'2026-11-10',formal:3,badges:['Office','Dinner'],pieces:['owned-blue-tailored-waistcoat','white-shirt','grey-dress-trousers','owned-black-leather-captoe']},
{id:'look-blue-waistcoat-beige-chinos',family:'family-blue-waistcoat-beige-chinos',name:'Blue waistcoat + white shirt + beige chinos',image:'assets/look-blue-waistcoat-beige-chinos.webp?v=2',publishedOn:'2026-11-10',formal:2,badges:['Weekend','Dinner'],pieces:['owned-blue-tailored-waistcoat','white-shirt','beige-chinos','brown-loafers']},
{id:'look-dark-green-crewneck-beige-chinos',publishedOn:'2026-11-09',family:'family-dark-green-crewneck-beige-chinos',name:'Christmas green crewneck + beige chinos + white leather sneakers',image:'assets/look-dark-green-crewneck-beige-chinos.webp?v=3',formal:2,badges:['Weekend','Travel'],pieces:['dark-green-crewneck-sweater','beige-chinos','white-leather-sneakers']},
{"id":"look-navy-wool-cream-knit-blue-denim","publishedOn":"2026-11-08","family":"family-navy-wool-cream-knit-blue-denim","name":"Navy wool shirt jacket + cream crewneck + blue jeans","image":"assets/look-navy-wool-cream-knit-blue-denim.webp?v=1","formal":2,"badges":["Weekend","Travel"],"pieces":["navy-wool-shirt-jacket","cream-crewneck-sweater","blue-denim","white-leather-sneakers"]},
{"id":"look-brown-quarterzip-dark-denim","publishedOn":"2026-11-08","family":"family-brown-quarterzip-dark-denim","name":"Brown quarter-zip + white T-shirt + dark denim","image":"assets/look-brown-quarterzip-dark-denim.webp?v=1","formal":2,"badges":["Weekend","Travel"],"pieces":["brown-knit-quarterzip","white-tee","dark-denim","white-leather-sneakers"]},
{"id":"look-navy-vest-cream-knit-brown-chelsea","publishedOn":"2026-11-08","family":"family-navy-vest-cream-turtleneck-dark-denim","name":"Navy quilted vest + cream turtleneck + brown Chelsea boots","image":"assets/look-navy-vest-cream-knit-brown-chelsea.webp?v=1","formal":2,"badges":["Weekend","Dinner"],"pieces":["owned-md-navy-quilted-vest","cream-cable-knit-turtleneck","dark-denim","brown-chelsea"]},
{"id":"look-cream-quarterzip-blue-denim","publishedOn":"2026-11-08","family":"family-cream-quarterzip-blue-denim","name":"Cream quarter-zip + white T-shirt + blue jeans","image":"assets/look-cream-quarterzip-blue-denim.webp?v=1","formal":2,"badges":["Weekend","Travel"],"pieces":["beige-quarterzip","white-tee","blue-denim","white-leather-sneakers"]},
{"id":"look-brown-quarterzip-cream-chinos","publishedOn":"2026-11-08","family":"family-brown-quarterzip-cream-chinos","name":"Brown quarter-zip + white T-shirt + cream chinos","image":"assets/look-brown-quarterzip-cream-chinos.webp?v=1","formal":2,"badges":["Weekend","Travel"],"pieces":["brown-knit-quarterzip","white-tee","cream-chinos","white-leather-sneakers"]},
{"id":"look-blue-crewneck-charcoal-denim","publishedOn":"2026-11-08","family":"family-blue-crewneck-charcoal-denim","name":"Light blue crewneck + charcoal jeans + grey suede sneakers","image":"assets/look-blue-crewneck-charcoal-denim.webp?v=1","formal":2,"badges":["Weekend","Travel"],"pieces":["light-blue-crewneck","charcoal-denim","grey-suede-court-sneakers"]},
{"id":"look-olive-overshirt-cream-cargo","publishedOn":"2026-11-08","family":"family-olive-overshirt-cream-cargo","name":"Olive overshirt + white T-shirt + cream cargo joggers","image":"assets/look-olive-overshirt-cream-cargo.webp?v=1","formal":1,"badges":["Weekend","Travel"],"pieces":["olive-overshirt","white-tee","cream-joggers","white-leather-sneakers"]},
{"id":"look-grey-crewneck-white-shirt-charcoal-denim","publishedOn":"2026-11-08","family":"family-grey-crewneck-white-shirt-charcoal-denim","name":"Grey crewneck + white shirt + charcoal jeans","image":"assets/look-grey-crewneck-white-shirt-charcoal-denim.webp?v=1","formal":2,"badges":["Weekend","Office"],"pieces":["grey-crewneck","white-shirt","charcoal-denim","grey-suede-court-sneakers"]},
{"id":"look-charcoal-crewneck-dark-denim-tan-jacket","publishedOn":"2026-11-08","family":"family-charcoal-crewneck-dark-denim-tan-jacket","name":"Charcoal crewneck + dark denim + tan jacket","image":"assets/look-charcoal-crewneck-dark-denim-tan-jacket.webp?v=1","formal":2,"badges":["Weekend","Travel"],"pieces":["dark-crewneck","white-tee","dark-denim","tan-overshirt","white-leather-sneakers"]},
{"id":"look-beige-crewneck-white-shirt-ecru-chinos","publishedOn":"2026-11-08","family":"family-beige-crewneck-white-shirt-ecru-chinos","name":"Beige crewneck + white shirt + cream chinos","image":"assets/look-beige-crewneck-white-shirt-ecru-chinos.webp?v=1","formal":2,"badges":["Weekend","Office"],"pieces":["tan-knit-sweater","white-shirt","cream-chinos","white-leather-sneakers"]},
{"id":"look-navy-vest-grey-sweatshirt-navy-joggers","publishedOn":"2026-11-08","family":"family-navy-vest-grey-sweatshirt-navy-joggers","name":"Navy quilted vest + light grey sweatshirt + navy joggers","image":"assets/look-navy-vest-grey-sweatshirt-navy-joggers.webp?v=1","formal":1,"badges":["Weekend","Travel"],"pieces":["owned-md-navy-quilted-vest","light-grey-crewneck-sweatshirt","navy-lightweight-joggers","white-leather-sneakers"]},
{"id":"look-brown-workshirt-black-denim-tan-chelsea","publishedOn":"2026-11-08","family":"family-brown-workshirt-black-denim-tan-chelsea","name":"Tobacco overshirt + cream T-shirt + black jeans","image":"assets/look-brown-workshirt-black-denim-tan-chelsea.webp?v=1","formal":2,"badges":["Weekend","Dinner"],"pieces":["tobacco-workwear-overshirt","offwhite-tee","black-denim","tan-chelsea"]},
{"id":"look-beige-polo-olive-chinos-tan-chelsea","publishedOn":"2026-11-08","family":"family-beige-polo-olive-chinos-tan-chelsea","name":"Beige long-sleeve polo + dark green chinos + tan Chelsea boots","image":"assets/look-beige-polo-olive-chinos-tan-chelsea.webp?v=1","formal":2,"badges":["Weekend","Dinner"],"pieces":["beige-long-sleeve-polo","owned-dark-green-chinos","brown-belt","tan-chelsea"]},
{"id":"look-taupe-trucker-brown-knit-charcoal-denim","publishedOn":"2026-11-08","family":"family-taupe-trucker-brown-knit-charcoal-denim","name":"Taupe suede trucker + brown crewneck + charcoal jeans","image":"assets/look-taupe-trucker-brown-knit-charcoal-denim.webp?v=1","formal":2,"badges":["Weekend","Dinner"],"pieces":["taupe-suede-trucker","brown-ribbed-crewneck","charcoal-denim","taupe-suede-chelsea"]},
{"id":"look-taupe-bomber-white-tee-blue-denim","publishedOn":"2026-11-08","family":"family-taupe-bomber-white-tee-blue-denim","name":"Taupe bomber + white T-shirt + blue jeans","image":"assets/look-taupe-bomber-white-tee-blue-denim.webp?v=1","formal":2,"badges":["Weekend","Travel"],"pieces":["taupe-suede-bomber","white-tee","blue-denim","brown-belt","white-leather-sneakers"]},
{id:'look-black-fullzip-white-tee-beige-chinos',publishedOn:'2026-11-08',family:'family-black-fullzip-white-tee-beige-chinos',name:'Black full-zip sweatshirt jacket + white T-shirt + beige chinos',image:'assets/look-black-fullzip-white-tee-beige-chinos.webp?v=1',formal:2,badges:['Weekend', 'Travel'],pieces:['black-fullzip-sweatshirt-jacket', 'white-tee', 'beige-chinos', 'white-leather-sneakers']},
{id:'look-olive-polo-black-chinos',publishedOn:'2026-11-08',family:'family-olive-polo-black-chinos',name:'Olive polo + black chinos + white leather sneakers',image:'assets/look-olive-polo-black-chinos.webp?v=1',formal:2,badges:['Weekend', 'Office', 'Travel'],pieces:['olive-polo', 'black-chinos', 'brown-belt', 'white-leather-sneakers']},
{id:'look-cream-crewneck-navy-chinos-white-sneakers',publishedOn:'2026-11-08',family:'family-cream-crewneck-navy-chinos-white-sneakers',name:'Cream crewneck sweater + navy chinos + white leather sneakers',image:'assets/look-cream-crewneck-navy-chinos-white-sneakers.webp?v=1',formal:2,badges:['Weekend', 'Office', 'Travel'],pieces:['cream-crewneck-sweater', 'navy-trousers', 'white-leather-sneakers']},
{id:'look-white-tee-black-joggers-white-sneakers',publishedOn:'2026-11-08',family:'family-white-tee-black-joggers-white-sneakers',name:'White T-shirt + black lightweight joggers + white leather sneakers',image:'assets/look-white-tee-black-joggers-white-sneakers.webp?v=1',formal:1,badges:['Summer', 'Weekend', 'Travel'],pieces:['white-tee', 'black-lightweight-joggers', 'white-leather-sneakers']},
{id:'look-white-tee-olive-joggers-white-sneakers',publishedOn:'2026-11-08',family:'family-white-tee-olive-joggers',name:'White T-shirt + olive lightweight joggers + white leather sneakers',image:'assets/look-white-tee-olive-joggers-white-sneakers.webp?v=1',formal:1,badges:['Summer','Weekend','Travel'],pieces:['white-tee','owned-olive-lightweight-joggers','white-leather-sneakers']},
{id:'look-navy-vest-white-longsleeve-beige-joggers',publishedOn:'2026-11-08',family:'family-navy-vest-white-longsleeve-beige-joggers',name:'Navy quilted vest + white long-sleeve T-shirt + beige lightweight joggers',image:'assets/look-navy-vest-white-longsleeve-beige-joggers.webp?v=1',formal:1,badges:['Weekend','Travel'],pieces:['owned-md-navy-quilted-vest','white-long-sleeve-crew-neck-tee','owned-beige-lightweight-joggers','white-leather-sneakers']},
{id:'look-navy-vest-grey-sweatshirt-navy-chinos',publishedOn:'2026-11-05',family:'family-navy-vest-grey-sweatshirt-navy-chinos',name:'Navy quilted vest + Grey sweatshirt + navy chinos',image:'assets/look-navy-vest-grey-sweatshirt-navy-chinos.webp?v=1',formal:1,badges:['Weekend','Travel'],pieces:['owned-md-navy-quilted-vest','light-grey-crewneck-sweatshirt','navy-trousers','white-leather-sneakers']},
{id:'look-navy-vest-cream-turtleneck-dark-denim',publishedOn:'2026-11-05',family:'family-navy-vest-cream-turtleneck-dark-denim',name:'Navy quilted vest + Cream turtleneck + dark denim',image:'assets/look-navy-vest-cream-turtleneck-dark-denim.webp?v=1',formal:2,badges:['Weekend','Dinner'],pieces:['owned-md-navy-quilted-vest','cream-cable-knit-turtleneck','dark-denim','white-leather-sneakers']},
{id:'look-navy-vest-ivory-knit-beige-chinos',publishedOn:'2026-11-05',family:'family-navy-vest-ivory-knit-beige-chinos',name:'Navy quilted vest + Ivory crewneck + light blue Oxford + beige chinos',image:'assets/look-navy-vest-ivory-knit-beige-chinos.webp?v=1',formal:2,badges:['Office','Weekend'],pieces:['owned-md-navy-quilted-vest','cream-crewneck-sweater','light-blue-oxford','beige-chinos','white-leather-sneakers']},
{id:'look-navy-vest-navy-knit-ecru-chinos',publishedOn:'2026-11-05',family:'family-navy-vest-navy-knit-ecru-chinos',name:'Navy quilted vest + Navy crewneck + ecru chinos',image:'assets/look-navy-vest-navy-knit-ecru-chinos.webp?v=1',formal:2,badges:['Weekend','Travel'],pieces:['owned-md-navy-quilted-vest','navy-crewneck','cream-chinos','white-leather-sneakers']},
{id:'look-navy-vest-white-shirt-grey-chinos',publishedOn:'2026-11-05',family:'family-navy-vest-white-shirt-grey-chinos',name:'Navy quilted vest + White shirt + grey chinos',image:'assets/look-navy-vest-white-shirt-grey-chinos.webp?v=1',formal:2,badges:['Office','Weekend'],pieces:['owned-md-navy-quilted-vest','white-shirt','grey-trousers','brown-belt','white-leather-sneakers']},
{id:'look-navy-suit-periwinkle-shirt',publishedOn:'2026-11-05',family:'family-navy-suit-periwinkle-shirt',name:'Navy suit + periwinkle dress shirt + brown leather shoes',image:'assets/look-navy-suit-periwinkle-shirt.png?v=1',formal:4,badges:['Office','Dinner'],styling:'Matching navy two-piece suit, open collar, brown leather belt matching the shoes',pieces:['navy-blazer','owned-br-periwinkle-dress-shirt','navy-dress-trousers','brown-belt','owned-brown-leather-captoe']},
{id:'look-01',family:'family-green-khaki',name:'Green polo + khaki chinos',image:'assets/look-01-fits-replacement.webp?v=1',formal:2,badges:['Weekend','Office'],pieces:['green-polo','khaki-chinos','brown-loafers','brown-belt']},
{id:'look-02',family:'family-burgundy-charcoal',name:'Burgundy polo + charcoal chinos',image:'https://d8j0ntlcm91z4.cloudfront.net/user_3CUt7UpZE1V87ctJC99CMT6AYSe/hf_20260911_113208_6c9b6936-983a-4974-90c2-5b74dfe69664_min.webp',formal:3,badges:['Office','Dinner'],pieces:['burgundy-polo','charcoal-trousers','brown-derbies','brown-belt']},
{id:'look-03',family:'family-white-navy',name:'White polo + navy chinos + sneakers',image:'assets/look-03-fits-replacement.webp?v=1',formal:2,badges:['Weekend','Dinner'],pieces:['white-polo','navy-trousers','white-leather-sneakers']},
{id:'look-04',family:'family-navy-grey',name:'Navy polo + grey chinos',image:'assets/look-04-fits-replacement.webp?v=1',formal:3,badges:['Office','Dinner'],pieces:['navy-polo','grey-trousers','brown-loafers','brown-belt']},
{id:'look-05',family:'family-navy-taupe',name:'Navy polo + beige chinos + brown loafers',image:'assets/look-05-fits-replacement.webp?v=1',formal:2,badges:['Office','Travel'],pieces:['navy-polo','beige-chinos','brown-loafers','brown-belt']},
{id:'look-06',family:'family-charcoal-navy',name:'Charcoal polo + navy chinos',image:'https://d8j0ntlcm91z4.cloudfront.net/user_3CUt7UpZE1V87ctJC99CMT6AYSe/hf_20260911_113209_1d7c7581-3637-4ef8-a99e-db207dc62788_min.webp',formal:2,badges:['Weekend','Office'],pieces:['charcoal-polo','navy-trousers','dark-loafers','dark-belt']},
{id:'look-07',family:'family-white-navy',name:'White polo + navy chinos + loafers',image:'assets/look-07-fits-replacement.webp?v=1',formal:3,badges:['Office','Dinner'],pieces:['white-polo','navy-trousers','dark-loafers','dark-belt']},
{id:'look-08',family:'family-navy-grey',name:'Navy blazer + navy polo + grey chinos',image:'assets/look-08-fits-replacement.webp?v=1',formal:4,badges:['Office','Dinner'],pieces:['navy-blazer','navy-polo','grey-trousers','brown-loafers','brown-belt']},
{id:'look-09',family:'family-charcoal-lightgrey',name:'Charcoal polo + light grey chinos',image:'https://d8j0ntlcm91z4.cloudfront.net/user_3CUt7UpZE1V87ctJC99CMT6AYSe/hf_20260911_113252_7705bdc4-4678-44ff-8c84-7fcee52e79d1_min.webp',formal:2,badges:['Travel','Weekend','Office'],pieces:['charcoal-polo','light-grey-trousers','white-leather-sneakers','dark-belt']},
{id:'look-10',family:'family-navy-denim',name:'Navy polo + dark denim',image:'assets/look-10-fits-replacement.webp?v=1',formal:1,badges:['Weekend','Travel'],pieces:['navy-polo','dark-denim','white-leather-sneakers']},
{id:'look-11',family:'family-lightblue-beige',name:'Light blue Oxford + beige chinos + white sneakers',image:'assets/look-11-fits-replacement.webp?v=1',formal:2,badges:['Weekend','Office','Travel'],pieces:['light-blue-oxford','beige-chinos','white-leather-sneakers']},
{id:'look-12',family:'family-blazer-white-beige',name:'Navy blazer + white shirt + beige chinos',image:'assets/look-12-fits-replacement.webp?v=1',formal:4,badges:['Office','Dinner'],pieces:['navy-blazer','white-shirt','beige-chinos','brown-loafers','brown-belt']},
{id:'look-13',family:'family-dark-blazer-dark',name:'Dark blazer + dark crewneck + dark chinos',image:'assets/look-13-fits-replacement.webp?v=1',formal:3,badges:['Dinner','Office'],pieces:['navy-blazer','dark-crewneck','dark-chinos','white-leather-sneakers']},
{id:'look-14',family:'family-bomber-grey',name:'Navy jacket + grey tee + navy chinos',image:'https://d8j0ntlcm91z4.cloudfront.net/user_3CUt7UpZE1V87ctJC99CMT6AYSe/hf_20260911_212239_89e45f0a-7668-462b-9388-587f3ed67837.png',formal:2,badges:['Weekend','Travel'],pieces:['navy-bomber','grey-tee','navy-trousers','tan-chelsea']},
{id:'look-15',family:'family-cardigan-dark',name:'Charcoal cardigan + white tee + dark chinos',image:'https://d8j0ntlcm91z4.cloudfront.net/user_3CUt7UpZE1V87ctJC99CMT6AYSe/hf_20260911_212356_f8a6d9b4-46e5-4b43-96d9-b6852f9693bb.png',formal:2,badges:['Weekend','Dinner'],pieces:['charcoal-cardigan','white-tee','dark-chinos','black-chelsea']},
{id:'look-16',family:'family-overcoat-navy',name:'Charcoal overcoat + navy sweater + dark denim',image:'assets/look-16-fits-replacement.webp?v=1',formal:3,badges:['Office','Dinner','Travel'],pieces:['charcoal-overcoat','navy-crewneck','dark-denim','tan-chelsea']},
{id:'look-17',family:'family-leather-turtleneck',name:'Brown leather jacket + black turtleneck + beige chinos',image:'https://d8j0ntlcm91z4.cloudfront.net/user_3CUt7UpZE1V87ctJC99CMT6AYSe/hf_20260911_212356_be529c6a-c78a-4dc2-a6b4-9711a072a72f.png',formal:2,badges:['Weekend','Dinner'],pieces:['brown-leather-jacket','black-turtleneck','beige-chinos','brown-chelsea']},
{id:'look-18',family:'family-blazer-white-beige',name:'Navy blazer + light blue Oxford + dark chinos',image:'assets/look-18-fits-replacement.webp?v=1',formal:4,badges:['Office','Dinner'],pieces:['navy-blazer','light-blue-oxford','dark-chinos','tan-chelsea','brown-belt']},
{id:'look-19',family:'family-blazer-white-beige',name:'Beige blazer + white shirt + navy chinos',image:'https://d8j0ntlcm91z4.cloudfront.net/user_3CUt7UpZE1V87ctJC99CMT6AYSe/hf_20260911_212456_1fa961de-ca06-42e7-b967-5d7fcaaf436f.png',formal:4,badges:['Office','Dinner'],pieces:['beige-blazer','white-shirt','navy-trousers','tan-suede-derbies','brown-belt']},
{id:'look-20',family:'family-cardigan-light',name:'Navy cardigan + light blue shirt + light chinos',image:'https://d8j0ntlcm91z4.cloudfront.net/user_3CUt7UpZE1V87ctJC99CMT6AYSe/hf_20260911_212456_c0f39832-be2b-48ac-a08a-e926c3a94a6c.png',formal:3,badges:['Office','Dinner'],pieces:['navy-cardigan','light-blue-oxford','light-grey-trousers','taupe-suede-shoes']},
{id:'look-21',family:'family-lightblue-denim',name:'Light blue Oxford + dark denim + taupe Chelsea boots',image:'assets/look-21-fits-replacement.webp?v=1',formal:2,badges:['Weekend','Office'],pieces:['light-blue-oxford','dark-denim','tan-chelsea','brown-belt']},
{id:'look-22',family:'family-henley-dark',name:'Navy henley + dark denim + tan Chelsea boots',image:'https://d8j0ntlcm91z4.cloudfront.net/user_3CUt7UpZE1V87ctJC99CMT6AYSe/hf_20260911_212456_a036838a-1271-44a8-b7aa-31ea3791441c.png',formal:1,badges:['Weekend','Travel'],pieces:['navy-henley','dark-denim','tan-chelsea']},
{id:'look-23',family:'family-henley-dark',name:'Grey henley + dark chinos + taupe suede shoes',image:'https://d8j0ntlcm91z4.cloudfront.net/user_3CUt7UpZE1V87ctJC99CMT6AYSe/hf_20260911_212539_85945672-4424-4158-b528-f8e5489bb551.png',formal:1,badges:['Weekend','Travel'],pieces:['grey-henley','dark-chinos','taupe-suede-shoes']},
{id:'look-24',family:'family-henley-dark',name:'Olive henley + blue denim + tan suede shoes',image:'https://d8j0ntlcm91z4.cloudfront.net/user_3CUt7UpZE1V87ctJC99CMT6AYSe/hf_20260911_212540_780309e8-c244-4baa-b995-d917e2791690.png',formal:1,badges:['Weekend','Travel'],pieces:['olive-henley','blue-denim','tan-suede-shoes']},
{id:'look-25',family:'family-blazer-tee',name:'Navy blazer + white tee + dark chinos + tan Chelsea boots',image:'assets/look-25-fits-replacement.webp?v=1',formal:3,badges:['Dinner','Office'],pieces:['navy-blazer','white-tee','dark-chinos','tan-chelsea']},
{id:'look-26',family:'family-blazer-white-beige',name:'Grey blazer + white shirt + blue denim',image:'assets/look-26-fits-replacement.webp?v=1',formal:3,badges:['Dinner','Office'],pieces:['grey-blazer','white-shirt','blue-denim','owned-brown-leather-captoe','brown-belt']},
{id:'look-27',family:'family-blazer-polo-navy',name:'Navy blazer + white polo + navy chinos + white sneakers',image:'assets/look-27-fits-replacement.webp?v=1',formal:3,badges:['Office','Dinner','Travel'],pieces:['navy-blazer','white-polo','navy-trousers','white-leather-sneakers']},
{id:'look-28',family:'family-lightblue-beige',name:'Light blue Oxford + beige chinos + taupe Chelsea boots',image:'assets/look-28-fits-replacement.webp?v=1',formal:3,badges:['Office','Weekend'],pieces:['light-blue-oxford','beige-chinos','tan-chelsea','brown-belt']},
{id:'look-29',family:'family-grey-polo-beige',name:'Grey polo + beige chinos + navy sneakers',image:'https://d8j0ntlcm91z4.cloudfront.net/user_3CUt7UpZE1V87ctJC99CMT6AYSe/hf_20260911_212632_8cd59341-62ee-4fdf-9f3a-c3d8acc4aa3e.png',formal:1,badges:['Weekend','Travel'],pieces:['grey-polo','beige-chinos','navy-leather-sneakers']},
{id:'look-30',family:'family-dark-blazer-dark',name:'Dark crewneck + dark chinos + tan Chelsea boots',image:'assets/look-30-fits-replacement.webp?v=1',formal:2,badges:['Dinner','Weekend'],pieces:['dark-crewneck','dark-chinos','tan-chelsea']},
{id:'look-31',family:'family-blazer-white-beige',name:'Navy blazer + white shirt + dark denim',image:'assets/look-31-fits-replacement.webp?v=1',formal:3,badges:['Dinner','Office'],pieces:['navy-blazer','white-shirt','dark-denim','brown-loafers','brown-belt']},
{id:'look-32',family:'family-overcoat-navy',name:'Charcoal overcoat + navy sweater + dark chinos',image:'assets/look-32-fits-replacement.webp?v=1',formal:3,badges:['Office','Dinner'],pieces:['charcoal-overcoat','navy-crewneck','dark-chinos','tan-chelsea']},
{id:'look-33',family:'family-quarterzip-beige',name:'Navy quarter-zip + light blue Oxford + beige chinos + brown loafers',image:'assets/look-33-navy-quarterzip-lightblue-beige-loafers.png?v=1',formal:3,badges:['Office','Weekend'],pieces:['navy-quarterzip','light-blue-oxford','beige-chinos','brown-loafers']},
{id:'look-35',family:'family-navy-denim',name:'Navy polo + blue denim + white sneakers',image:'assets/external-look-look-35.png?v=1',formal:1,badges:['Weekend','Travel'],pieces:['navy-polo','blue-denim','white-leather-sneakers']},
{id:'look-36',family:'family-cardigan-henley-denim',name:'Charcoal cardigan + grey henley + blue denim',image:'assets/external-look-look-36.png?v=1',formal:2,badges:['Weekend','Dinner'],pieces:['charcoal-cardigan','grey-henley','blue-denim','brown-casual-shoes']},
{id:'look-38',family:'family-navy-crewneck-beige',name:'Navy crewneck + light blue Oxford + beige chinos',image:'assets/look-38-hq.webp?v=1',formal:3,badges:['Office','Weekend'],pieces:['navy-crewneck','light-blue-oxford','beige-chinos','white-leather-sneakers']},
{id:'look-40',family:'family-navy-polo-cream',name:'Navy polo + cream chinos + brown loafers',image:'assets/look-40-hq.webp?v=1',formal:3,badges:['Office','Dinner','Weekend'],pieces:['navy-polo','cream-chinos','brown-loafers','brown-belt']},
{id:'look-41',family:'family-cognac-suede-navy',name:'Cognac suede jacket + white tee + navy trousers',image:'assets/look-41-hq.webp?v=1',formal:2,badges:['Weekend','Dinner','Travel'],pieces:['cognac-suede-jacket','white-tee','navy-trousers','brown-chelsea']},
{id:'look-42',family:'family-white-taupe',name:'White shirt + taupe trousers + suede loafers',image:'assets/external-look-look-42.png?v=1',formal:3,badges:['Office','Dinner'],pieces:['white-shirt','taupe-trousers','taupe-suede-shoes','brown-belt']},
{id:'look-43',family:'family-white-tee-beige',name:'White tee + beige chinos + white sneakers',image:'assets/look-43-hq.webp?v=1',formal:1,badges:['Weekend','Travel'],pieces:['white-tee','beige-chinos','white-leather-sneakers']},
{id:'look-44',family:'family-camel-grey-dark',name:'Camel overcoat + grey crewneck + dark chinos',image:'assets/look-44-hq.webp?v=1',formal:3,badges:['Office','Dinner','Travel'],pieces:['camel-overcoat','grey-crewneck','dark-chinos','black-chelsea']},
{id:'look-45',family:'family-navy-sweater-beige',name:'Navy sweater + beige chinos + white sneakers',image:'assets/external-look-look-45.png?v=1',formal:2,badges:['Weekend','Office','Travel'],pieces:['navy-crewneck','beige-chinos','white-leather-sneakers']},
{id:'look-46',family:'family-blazer-white-beige',name:'Grey blazer + white shirt + cream trousers + brown loafers',image:'assets/look-46-hq.webp?v=1',formal:4,badges:['Office','Dinner'],pieces:['grey-blazer','white-shirt','cream-chinos','brown-loafers']},
{id:'look-47',family:'family-white-polo-olive',name:'White polo + olive trousers + white sneakers',image:'assets/look-47-hq.webp?v=1',formal:2,badges:['Weekend','Office','Travel'],pieces:['white-polo','olive-trousers','white-leather-sneakers']},
{id:'look-48',family:'family-grey-crewneck-denim',name:'Grey crewneck + dark denim + white sneakers',image:'assets/external-look-look-48.png?v=1',formal:1,badges:['Weekend','Travel'],pieces:['grey-crewneck','dark-denim','white-leather-sneakers']},
{id:'look-50',family:'family-blazer-tee',name:'Navy blazer + white tee + dark denim + white sneakers',image:'assets/external-look-look-50.png?v=1',formal:3,badges:['Office','Dinner','Weekend'],pieces:['navy-blazer','white-tee','dark-denim','white-leather-sneakers']},
{id:'look-grey-blazer-white-shirt-navy-dress',family:'family-grey-blazer-white-shirt-navy-dress',name:'Grey blazer + white shirt + navy dress trousers',image:'assets/look-01-grey-blazer-white-navy-dress-black.webp?v=1',formal:4,badges:['Office','Dinner'],pieces:['grey-blazer','white-shirt','navy-dress-trousers','dark-belt','owned-black-leather-captoe']},
{id:'look-navy-blazer-white-shirt-charcoal-dress',family:'family-navy-blazer-white-shirt-charcoal-dress',name:'Navy blazer + white shirt + charcoal dress trousers',image:'assets/look-02-navy-blazer-white-charcoal-dress-black.webp?v=1',formal:4,badges:['Office','Dinner'],pieces:['navy-blazer','white-shirt','dark-charcoal-dress-trousers','dark-belt','owned-black-leather-captoe']},
{id:'look-navy-crewneck-white-shirt-beige-chinos',family:'family-navy-crewneck-white-shirt-beige-chinos',name:'Navy crewneck + white shirt + beige chinos',image:'assets/look-03-navy-crew-white-beige-white.webp?v=1',formal:2,badges:['Office','Weekend','Travel'],pieces:['navy-crewneck','white-shirt','beige-chinos','white-leather-sneakers']},
{id:'look-navy-blazer-striped-shirt-beige-chinos',family:'family-navy-blazer-striped-shirt-beige-chinos',name:'Navy blazer + striped shirt + beige chinos',image:'assets/look-04-navy-blazer-striped-blue-beige-brown.webp?v=1',formal:4,badges:['Office','Dinner'],pieces:['navy-blazer','sky-blue-striped-dress-shirt','beige-chinos','brown-belt','owned-brown-leather-captoe']},
{id:'look-navy-blazer-white-shirt-cream-chinos',family:'family-navy-blazer-white-shirt-cream-chinos',name:'Navy blazer + white shirt + cream chinos',image:'assets/look-05-navy-blazer-white-cream-loafers.webp?v=1',formal:4,badges:['Office','Dinner'],pieces:['navy-blazer','white-shirt','cream-chinos','brown-belt','brown-loafers']},
{id:'look-grey-quarterzip-white-shirt-charcoal-dress',family:'family-grey-quarterzip-white-shirt-charcoal-dress',name:'Grey quarter-zip + white shirt + charcoal dress trousers',image:'assets/look-06-lightgrey-quarterzip-white-charcoal-brown.webp?v=1',formal:3,badges:['Office','Dinner'],pieces:['owned-grey-quarterzip','white-shirt','dark-charcoal-dress-trousers','brown-belt','owned-brown-leather-captoe']},
{id:'look-navy-vneck-striped-shirt-charcoal-dress',family:'family-navy-vneck-striped-shirt-charcoal-dress',name:'Navy V-neck + striped shirt + charcoal dress trousers',image:'assets/look-07-navy-vneck-striped-charcoal-black.webp?v=1',formal:4,badges:['Office','Dinner'],pieces:['navy-vneck-sweater','sky-blue-striped-dress-shirt','dark-charcoal-dress-trousers','dark-belt','owned-black-leather-captoe']},
{id:'look-white-shirt-beige-chinos-white-sneakers',family:'family-white-shirt-beige-chinos-white-sneakers',name:'White shirt + beige chinos + white sneakers',image:'assets/look-08-white-shirt-beige-white.webp?v=1',formal:2,badges:['Office','Weekend','Travel'],pieces:['white-shirt','beige-chinos','white-leather-sneakers']},
{id:'look-navy-polo-beige-chinos-white-sneakers',family:'family-navy-polo-beige-chinos-white-sneakers',name:'Navy polo + beige chinos + white sneakers',image:'assets/look-09-navy-polo-beige-white-v2.png?v=1',formal:2,badges:['Office','Weekend','Travel'],pieces:['navy-polo','beige-chinos','white-leather-sneakers']},
{id:'look-black-tee-beige-chinos-white-sneakers',family:'family-black-tee-beige-chinos-white-sneakers',name:'Black T-shirt + beige chinos + white sneakers',image:'assets/look-10-black-tee-beige-white.webp?v=1',formal:1,badges:['Weekend','Travel'],pieces:['black-tee','beige-chinos','white-leather-sneakers']},
{id:'look-lightblue-dress-shirt-beige-chinos-loafers',family:'family-lightblue-dress-shirt-beige-chinos-loafers',name:'Light blue dress shirt + beige chinos + brown loafers',image:'assets/look-11-lightblue-dress-beige-loafers.webp?v=1',formal:3,badges:['Office','Dinner'],pieces:['light-blue-dress-shirt','beige-chinos','brown-belt','brown-loafers']},
{id:'look-grey-polo-beige-chinos-white-sneakers',family:'family-grey-polo-beige-chinos-white-sneakers',name:'Grey polo + beige chinos + white sneakers',image:'assets/look-12-grey-polo-beige-white.webp?v=1',formal:2,badges:['Office','Weekend','Travel'],pieces:['grey-polo','beige-chinos','white-leather-sneakers']},
{id:'look-navy-blazer-white-tee-beige-chinos',family:'family-navy-blazer-white-tee-beige-chinos',name:'Navy blazer + white T-shirt + beige chinos',image:'assets/look-13-navy-blazer-white-tee-beige-loafers.webp?v=1',formal:3,badges:['Office','Dinner','Weekend'],pieces:['navy-blazer','white-tee','beige-chinos','brown-belt','brown-loafers']},
{id:'look-olive-shirt-beige-chinos-white-sneakers',family:'family-olive-shirt-beige-chinos-white-sneakers',name:'Olive shirt + beige chinos + white sneakers',image:'assets/look-14-olive-shirt-beige-white.webp?v=1',formal:2,badges:['Office','Weekend','Travel'],pieces:['olive-buttondown','beige-chinos','white-leather-sneakers']},
{id:'look-cream-crewneck-beige-chinos-white-sneakers',family:'family-cream-crewneck-beige-chinos-white-sneakers',name:'Cream crewneck + beige chinos + white sneakers',image:'assets/look-15-cream-crewneck-beige-white.webp?v=1',formal:2,badges:['Office','Weekend','Travel'],pieces:['cream-crewneck-sweater','beige-chinos','white-leather-sneakers']},
{id:'look-navy-jacket-white-tee-beige-chinos',family:'family-navy-jacket-white-tee-beige-chinos',name:'Navy jacket + white T-shirt + beige chinos',image:'assets/look-17-navy-jacket-white-tee-beige-white.webp?v=1',formal:2,badges:['Office','Weekend','Travel'],pieces:['navy-bomber','white-tee','beige-chinos','white-leather-sneakers']},
{id:'look-white-shirt-olive-trousers-brown-captoe',family:'family-white-shirt-olive-trousers-brown-captoe',name:'White shirt + olive trousers + brown cap-toe shoes',image:'assets/look-folder-a-white-shirt-olive-chinos-brown-captoe.webp?v=1',formal:3,badges:['Office','Dinner'],pieces:['white-shirt','olive-trousers','brown-belt','owned-brown-leather-captoe']},
{id:'look-lightblue-shirt-beige-chinos-brown-captoe',family:'family-lightblue-shirt-beige-chinos-brown-captoe',name:'Light blue dress shirt + beige chinos + brown cap-toe shoes',image:'assets/look-folder-b-lightblue-shirt-beige-chinos-brown-captoe.webp?v=1',formal:3,badges:['Office','Dinner'],pieces:['light-blue-dress-shirt','beige-chinos','brown-belt','owned-brown-leather-captoe']},
{id:'look-black-tee-olive-trousers-white-sneakers',family:'family-black-tee-olive-trousers-white-sneakers',name:'Black T-shirt + olive lightweight joggers + white sneakers',image:'assets/look-folder-c-black-tee-olive-trousers-white-sneakers.webp?v=1',formal:1,badges:['Weekend','Travel'],pieces:['black-tee','owned-olive-lightweight-joggers','white-leather-sneakers']},
{id:'look-cream-crewneck-lightblue-navy-dress-brown',family:'family-cream-crewneck-lightblue-navy-dress-brown',name:'Cream crewneck + light blue shirt + navy dress trousers',image:'assets/look-folder-d-lightblue-shirt-cream-layer-navy-chinos-brown-captoe.webp?v=1',formal:4,badges:['Office','Dinner'],pieces:['cream-crewneck-sweater','light-blue-dress-shirt','navy-dress-trousers','brown-belt','owned-brown-leather-captoe']},
{id:'look-charcoal-quarterzip-lightblue-black-dress-black',family:'family-charcoal-quarterzip-lightblue-black-dress-black',name:'Charcoal quarter-zip + light blue shirt + black dress trousers',image:'assets/look-folder-e1-charcoal-quarterzip-lightblue-black-black-captoe.webp?v=1',formal:4,badges:['Office','Dinner'],pieces:['charcoal-quarterzip','light-blue-dress-shirt','black-dress-trousers','dark-belt','owned-black-leather-captoe']},
{id:'look-charcoal-quarterzip-black-polo-navy-chinos',family:'family-charcoal-quarterzip-black-polo-navy-chinos',name:'Charcoal quarter-zip + black polo + navy chinos',image:'assets/look-folder-e2-charcoal-quarterzip-black-polo-navy-brown-captoe.webp?v=1',formal:3,badges:['Office','Dinner'],pieces:['charcoal-quarterzip','black-polo','navy-trousers','brown-belt','owned-brown-leather-captoe']},
{id:'look-navy-crewneck-white-shirt-blue-denim-taupe',family:'family-navy-crewneck-white-shirt-blue-denim-taupe',name:'Navy crewneck + white shirt + blue denim',image:'assets/look-folder-f-navy-crewneck-white-shirt-blue-jeans-taupe-sneakers.webp?v=1',formal:2,badges:['Office','Weekend','Travel'],pieces:['navy-crewneck','white-shirt','blue-denim','taupe-suede-shoes']},
{id:'look-lightgrey-vneck-white-shirt-navy-dress',family:'family-lightgrey-vneck-white-shirt-navy-dress',name:'Light grey V-neck + white shirt + navy dress trousers',image:'assets/look-folder-g-light-grey-vneck-white-shirt-navy-chinos-black-captoe.webp?v=1',formal:4,badges:['Office','Dinner'],pieces:['light-grey-vneck-sweater','white-shirt','navy-dress-trousers','dark-belt','owned-black-leather-captoe']},
{id:'look-navy-vneck-lightblue-grey-dress',family:'family-navy-vneck-lightblue-grey-dress',name:'Navy V-neck + light blue shirt + grey dress trousers',image:'assets/look-folder-h-navy-vneck-lightblue-shirt-grey-chinos-black-captoe.webp?v=1',formal:4,badges:['Office','Dinner'],pieces:['navy-vneck-sweater','light-blue-dress-shirt','grey-dress-trousers','dark-belt','owned-black-leather-captoe']},
{id:'look-51',family:'family-olive-overshirt-denim',name:'Olive overshirt + white tee + dark denim + white sneakers',image:'assets/external-look-look-51.png?v=1',formal:1,badges:['Weekend','Travel'],pieces:['olive-overshirt','white-tee','dark-denim','white-leather-sneakers']},
{id:'look-52',family:'family-black-polo-denim',name:'Black polo + dark denim + white sneakers',image:'assets/external-look-look-52.png?v=1',formal:1,badges:['Weekend','Dinner','Travel'],pieces:['black-polo','dark-denim','white-leather-sneakers']},
{id:'look-53',family:'family-lightblue-cream-knit',name:'Light blue shirt + cream knit + cream trousers + brown loafers',image:'assets/external-look-look-53.png?v=1',formal:3,badges:['Office','Dinner','Weekend'],pieces:['light-blue-oxford','cream-knit-sweater','cream-chinos','brown-loafers','brown-belt']},
{id:'look-54',family:'family-olive-overshirt-denim',name:'Olive overshirt + white tee + cream trousers + white sneakers',image:'assets/external-look-look-54.png?v=1',formal:2,badges:['Weekend','Office','Travel'],pieces:['olive-overshirt','white-tee','cream-chinos','white-leather-sneakers']},
{id:'look-55',family:'family-black-charcoal',name:'Black polo + charcoal trousers + black Chelsea boots',image:'assets/external-look-look-55.png?v=1',formal:3,badges:['Office','Dinner'],pieces:['black-polo','charcoal-trousers','black-chelsea']},
{id:'look-56',family:'family-black-charcoal',name:'Black turtleneck + charcoal trousers + black overcoat',image:'assets/external-look-look-56.png?v=1',formal:4,badges:['Office','Dinner'],pieces:['black-turtleneck','charcoal-trousers','black-overcoat','black-chelsea']},
{id:'look-57',family:'family-earth-suede',name:'Brown suede jacket + olive tee + beige chinos + brown boots',image:'assets/look-57-hq.webp?v=1',formal:2,badges:['Weekend','Dinner','Travel'],pieces:['brown-suede-jacket','olive-tee','beige-chinos','brown-chelsea']},
{id:'look-58',family:'family-earth-overcoat',name:'Brown overcoat + tan knit + olive trousers + brown boots',image:'assets/external-look-look-58.png?v=1',formal:4,badges:['Office','Dinner','Travel'],pieces:['brown-overcoat','tan-knit-sweater','olive-trousers','brown-chelsea']},
{id:'look-59',family:'family-cream-knit-olive',name:'Cream knit sweater + olive trousers + white sneakers',image:'assets/external-look-look-59.png?v=1',formal:2,badges:['Weekend','Office','Travel'],pieces:['cream-knit-sweater','olive-trousers','white-leather-sneakers']},
{id:'look-60',family:'family-white-shirt-denim',name:'White shirt + dark denim + white sneakers',image:'assets/external-look-look-60.png?v=1',formal:2,badges:['Weekend','Office','Dinner'],pieces:['white-shirt','dark-denim','white-leather-sneakers']},
{id:'look-61',family:'family-black-tee-denim',name:'Black tee + dark denim + white sneakers',image:'assets/external-look-look-61.png?v=1',formal:1,badges:['Weekend','Travel','Dinner'],pieces:['black-tee','dark-denim','white-leather-sneakers']},
{id:'look-62',family:'family-lightblue-beige',name:'Light blue shirt + beige chinos + brown loafers',image:'assets/external-look-look-62.png?v=1',formal:3,badges:['Office','Dinner','Weekend'],pieces:['light-blue-oxford','beige-chinos','brown-loafers','brown-belt']},
{id:'look-63',family:'family-olive-buttondown-cream',name:'Green button-up + tan chinos + brown loafers',image:'assets/external-look-look-63.png?v=1',formal:2,badges:['Weekend','Office','Dinner'],pieces:['green-buttonup','khaki-chinos','brown-loafers','brown-belt']},
{id:'look-64',family:'family-burgundy-knit-grey',name:'Burgundy knit polo + grey trousers + dark loafers',image:'assets/external-look-look-64.png?v=1',formal:3,badges:['Office','Dinner','Travel'],pieces:['burgundy-knit-polo','grey-trousers','dark-loafers']},
{id:'look-65',family:'family-striped-linen-summer',name:'Blue striped linen shirt + white linen shorts',image:'assets/external-look-look-65.png?v=1',formal:1,badges:['Weekend','Travel'],pieces:['striped-blue-linen-shirt','white-linen-shorts','tan-espadrilles']},
{id:'look-66',family:'family-earth-suede',name:'Brown suede jacket + black polo + cream trousers + brown loafers',image:'assets/look-66-hq.webp?v=1',formal:3,badges:['Office','Dinner','Weekend'],pieces:['brown-suede-jacket','black-polo','cream-chinos','brown-loafers']},
{id:'look-67',family:'family-green-khaki',name:'Green polo + cream trousers + white sneakers',image:'assets/external-look-look-67.png?v=1',formal:2,badges:['Weekend','Office','Travel'],pieces:['green-polo','cream-chinos','white-leather-sneakers']},
{id:'look-68',family:'family-blazer-polo-navy',name:'Navy blazer + white polo + grey trousers + white sneakers',image:'assets/look-68-hq.webp?v=1',formal:3,badges:['Office','Dinner','Weekend'],pieces:['navy-blazer','white-polo','grey-trousers','white-leather-sneakers']},
{id:'look-70',family:'family-navy-crewneck-shirt',name:'Navy crewneck + light blue shirt + navy trousers + white sneakers',image:'assets/look-70-hq.webp?v=1',formal:3,badges:['Office','Dinner','Travel'],pieces:['navy-crewneck','light-blue-oxford','navy-trousers','white-leather-sneakers']},
{id:'look-73',family:'family-navy-crewneck-shirt',name:'Navy crewneck + white shirt + navy trousers + white sneakers',image:'assets/look-73-hq.webp?v=1',formal:3,badges:['Office','Dinner','Travel'],pieces:['navy-crewneck','white-shirt','navy-trousers','white-leather-sneakers']},
{id:'look-75',family:'family-navy-crewneck-shirt',name:'Navy crewneck + cream shirt + beige chinos + white sneakers',image:'assets/look-75-hq.webp?v=1',formal:2,badges:['Office','Weekend','Travel'],pieces:['navy-crewneck','owned-cream-buttondown','beige-chinos','white-leather-sneakers']},
{id:'look-71',family:'family-olive-crewneck-shirt',name:'Pale green crewneck + light blue shirt + beige chinos + white sneakers',image:'assets/look-71-hq.webp?v=1',formal:2,badges:['Office','Weekend','Travel'],pieces:['owned-green-crewneck','light-blue-oxford','beige-chinos','white-leather-sneakers']},
{id:'look-72',family:'family-olive-crewneck-shirt',name:'Pale green crewneck + light blue shirt + navy trousers + white sneakers',image:'assets/look-72-hq.webp?v=1',formal:2,badges:['Office','Weekend','Travel'],pieces:['owned-green-crewneck','light-blue-oxford','navy-trousers','white-leather-sneakers']},
{id:'look-74',family:'family-olive-crewneck-shirt',name:'Pale green crewneck + cream shirt + beige chinos + white sneakers',image:'assets/look-74-hq.webp?v=1',formal:2,badges:['Office','Weekend','Travel'],pieces:['owned-green-crewneck','owned-cream-buttondown','beige-chinos','white-leather-sneakers']},
{id:'look-76',family:'family-cognac-suede-denim',name:'Cognac suede jacket + cream shirt + dark denim + Italian suede shoes',image:'assets/look-76-hq.webp?v=1',formal:2,badges:['Dinner','Weekend','Travel'],pieces:['cognac-suede-jacket','owned-cream-buttondown','dark-denim','owned-darkbrown-suede-italian-laceup']},
{id:'look-77',family:'family-tan-overshirt-denim',name:'Tan overshirt + white tee + light denim + cognac loafers',image:'assets/look-77-hq.webp?v=1',formal:1,badges:['Weekend','Travel'],pieces:['tan-overshirt','white-tee','blue-denim','brown-loafers']},
{id:'look-78',family:'family-france-blue-denim',name:'France blue henley + dark denim + cognac sneakers',image:'assets/look-78-hq.webp?v=2',formal:1,badges:['Weekend','Travel'],pieces:['owned-france-blue-henley','dark-denim','owned-br-cognac-sneakers']},
{id:'look-79',family:'family-black-vneck-navy',name:'Black V-neck + cream shirt + grey chinos + black cap-toe shoes',image:'assets/look-79-hq.webp?v=2',formal:3,badges:['Office','Dinner'],pieces:['owned-black-vneck','owned-cream-buttondown','grey-trousers','owned-black-leather-captoe']},
{id:'look-81',family:'family-grey-quarterzip-beige',name:'Grey quarter-zip + beige chinos + dark brown suede Chelsea boots',image:'assets/look-81-hq.webp?v=2',formal:2,badges:['Office','Weekend','Travel'],pieces:['owned-grey-quarterzip','beige-chinos','owned-darkbrown-suede-chelsea']},
{id:'look-82',family:'family-navy-polo-beige-cognac-sneakers',name:'Navy polo + beige chinos + cognac leather sneakers',image:'assets/look-82-hq.webp?v=1',formal:2,badges:['Office','Weekend','Travel'],pieces:['navy-polo','beige-chinos','owned-br-cognac-sneakers','brown-belt']},
{id:'look-83',family:'family-cream-shirt-green-cognac-sneakers',name:'Cream shirt + dark green chinos + cognac leather sneakers',image:'assets/look-83-hq.webp?v=1',formal:2,badges:['Office','Weekend','Travel'],pieces:['owned-cream-buttondown','owned-dark-green-chinos','owned-br-cognac-sneakers']},
{id:'look-84',family:'family-white-henley-denim-cognac-sneakers',name:'White henley + dark denim + cognac leather sneakers',image:'assets/look-84-hq.webp?v=1',formal:1,badges:['Weekend','Travel'],pieces:['owned-white-henley','dark-denim','owned-br-cognac-sneakers']},
{id:'look-85',family:'family-beige-crewneck-denim',name:'Beige crewneck + white shirt + dark denim + suede Chelsea boots',image:'assets/look-85-approved-intake.webp?v=1',formal:2,badges:['Weekend','Dinner','Travel'],pieces:['tan-knit-sweater','white-shirt','dark-denim','owned-darkbrown-suede-chelsea']},
{id:'look-86',family:'family-olive-cable-denim',name:'Olive cable knit + white shirt + dark denim + tan Chelsea boots',image:'assets/look-86-approved-intake.webp?v=1',formal:2,badges:['Weekend','Dinner','Travel'],pieces:['olive-cable-knit-sweater','white-shirt','dark-denim','tan-chelsea']},
{id:'look-87',family:'family-navy-crewneck-blue-denim',name:'Navy crewneck + white shirt + blue jeans + suede Chelsea boots',image:'assets/look-87-approved-intake.webp?v=1',formal:2,badges:['Weekend','Dinner','Travel'],pieces:['navy-crewneck','white-shirt','blue-denim','owned-darkbrown-suede-chelsea']},
{id:'look-88',family:'family-cream-knit-navy',name:'Tan overshirt + cream knit + navy chinos + white sneakers',image:'assets/look-88-approved-intake.webp?v=1',formal:2,badges:['Weekend','Dinner','Travel'],pieces:['tan-overshirt','cream-knit-sweater','navy-trousers','white-leather-sneakers']},
{id:'look-89',family:'family-striped-blue-navy',name:'Blue striped shirt + navy chinos + brown cap-toe shoes',image:'assets/look-89-approved-intake.webp?v=1',formal:3,badges:['Office','Dinner','Weekend'],pieces:['striped-blue-linen-shirt','navy-trousers','brown-belt','owned-brown-leather-captoe']},
{id:'look-90',family:'family-beige-quarterzip-navy',name:'Beige quarter-zip + white shirt + navy chinos + suede Chelsea boots',image:'assets/look-90-approved-intake.webp?v=1',formal:2,badges:['Weekend','Dinner','Travel'],pieces:['beige-quarterzip','white-shirt','navy-trousers','owned-darkbrown-suede-chelsea']},
{id:'look-91',family:'family-brown-ribbed-cream',name:'Brown ribbed crewneck + cream chinos + white sneakers',image:'assets/look-91-approved-intake.webp?v=1',formal:2,badges:['Weekend','Dinner','Travel'],pieces:['brown-ribbed-crewneck','cream-chinos','white-leather-sneakers']},
{id:'look-92',family:'family-blazer-tee',name:'Navy blazer + white tee + navy chinos + white sneakers',image:'assets/look-92-approved-intake.webp?v=1',formal:3,badges:['Office','Dinner','Weekend'],pieces:['navy-blazer','white-tee','navy-trousers','white-leather-sneakers']},
{id:'look-94',family:'family-olive-buttondown-cream',name:'Olive button-down + cream trousers + brown loafers',image:'assets/look-94-olive-beige.webp?v=1',formal:3,badges:['Office','Dinner','Weekend'],pieces:['olive-buttondown','cream-chinos','brown-loafers','brown-belt']},
{id:'look-95',family:'family-white-polo-cream',name:'White polo + cream trousers + brown loafers',image:'assets/look-95-white-cream.webp?v=1',formal:3,badges:['Office','Weekend','Dinner'],pieces:['white-polo','cream-chinos','brown-loafers','brown-belt']},
{id:'look-96',family:'family-burgundy-polo-taupe',name:'Burgundy polo + taupe trousers + brown loafers',image:'assets/look-96-burgundy-taupe.webp?v=1',formal:3,badges:['Office','Dinner','Weekend'],pieces:['burgundy-polo','taupe-trousers','brown-loafers','brown-belt']},
{id:'look-97',family:'family-beige-shirt-chocolate',name:'Beige shirt + chocolate trousers + brown loafers',image:'assets/look-97-beige-chocolate.webp?v=1',formal:3,badges:['Office','Dinner'],pieces:['beige-buttondown','chocolate-trousers','brown-loafers','brown-belt']},
{id:'look-98',family:'family-lightgrey-polo-charcoal',name:'Light grey polo + charcoal trousers + black loafers',image:'assets/look-98-lightgrey-charcoal.webp?v=1',formal:3,badges:['Office','Dinner'],pieces:['lightgrey-polo','charcoal-trousers','dark-loafers','dark-belt']},
{id:'look-99',family:'family-white-tee-beige-cognac',name:'White T-shirt + beige chinos + cognac sneakers',image:'assets/look-99-white-beige-brown-sneakers.webp?v=1',formal:1,badges:['Weekend','Travel'],pieces:['white-tee','beige-chinos','owned-br-cognac-sneakers']},
{id:'look-100',family:'family-navy-polo-denim-cognac',name:'Navy polo + dark jeans + cognac sneakers',image:'assets/look-100-navy-denim-brown-sneakers.webp?v=1',formal:1,badges:['Weekend','Travel'],pieces:['navy-polo','dark-denim','owned-br-cognac-sneakers']},
{id:'look-101',family:'family-white-shirt-grey-sneakers',name:'White shirt + grey trousers + white sneakers',image:'assets/look-101-white-grey-white-sneakers.webp?v=1',formal:3,badges:['Office','Dinner'],pieces:['white-shirt','grey-trousers','white-leather-sneakers']},
{id:'look-102',family:'family-navy-tee-khaki-shorts',name:'Navy T-shirt + khaki shorts + taupe suede sneakers',image:'assets/look-102-navy-shorts-beige-sneakers.webp?v=1',formal:1,badges:['Weekend','Travel'],pieces:['navy-tee','khaki-shorts','taupe-suede-shoes']},
{id:'look-103',family:'family-white-polo-chocolate',name:'White polo + chocolate trousers + cognac sneakers',image:'assets/look-103-white-polo-brown-pants.webp?v=1',formal:2,badges:['Office','Weekend'],pieces:['white-polo','chocolate-trousers','owned-br-cognac-sneakers']},
{id:'look-104',family:'family-black-tee-grey',name:'Black T-shirt + grey trousers + black sneakers',image:'assets/look-104-black-grey-black-sneakers.webp?v=1',formal:2,badges:['Dinner','Weekend'],pieces:['black-tee','grey-trousers','black-sneakers']},
{id:'look-105',family:'family-offwhite-tee-olive',name:'Off-white T-shirt + olive trousers + taupe suede sneakers',image:'assets/look-105-offwhite-olive-beige-sneakers.webp?v=1',formal:1,badges:['Weekend','Travel'],pieces:['offwhite-tee','olive-trousers','taupe-suede-shoes']},
{id:'look-106',family:'family-black-polo-beige-black',name:'Black polo + beige chinos + black sneakers',image:'assets/look-106-black-polo-beige-black-sneakers.webp?v=1',formal:2,badges:['Dinner','Office','Weekend'],pieces:['black-polo','beige-chinos','black-sneakers']},
{id:'look-107',family:'family-grey-tee-denim',name:'Grey T-shirt + dark jeans + white sneakers',image:'assets/look-107-grey-tee-denim-white-sneakers.webp?v=1',formal:1,badges:['Weekend','Travel'],pieces:['grey-tee','dark-denim','white-leather-sneakers']},
{id:'look-108',family:'family-lightblue-beige-cognac',name:'Light blue dress shirt + beige chinos + cognac sneakers',image:'assets/look-108-blue-shirt-beige-brown-sneakers.webp?v=1',formal:2,badges:['Office','Weekend'],pieces:['light-blue-dress-shirt','beige-chinos','owned-br-cognac-sneakers']},
{id:'look-109',family:'family-look-109',name:'Grey T-shirt + navy chinos + black cap-toe shoes',image:'assets/look-109-grey-tee-navy-black.jpg?v=1',formal:1,badges:['Weekend','Travel'],pieces:['grey-tee','navy-trousers','owned-black-leather-captoe']},
{id:'look-110',family:'family-olive-buttondown-cream',name:'Olive corduroy shirt + khaki chinos + brown cap-toe shoes',image:'assets/look-110-olive-cord-khaki-brown.jpg?v=1',formal:2,badges:['Weekend','Dinner'],pieces:['olive-buttondown','khaki-chinos','brown-belt','owned-brown-leather-captoe']},
{id:'look-111',family:'family-look-111',name:'Navy V-neck + white shirt + olive trousers + brown cap-toe shoes',image:'assets/look-111-navy-vneck-olive-brown.jpg?v=1',formal:3,badges:['Office','Dinner'],pieces:['navy-vneck-sweater','white-shirt','olive-trousers','brown-belt','owned-brown-leather-captoe']},
{id:'look-112',family:'family-look-112',name:'Black T-shirt + black chinos + black cap-toe shoes',image:'assets/look-112-black-tee-black-black-batch03.webp?v=1',formal:2,badges:['Dinner','Weekend'],pieces:['black-tee','black-chinos','owned-black-leather-captoe']},
{id:'look-113',family:'family-look-113',name:'Light blue dress shirt + navy dress trousers + black cap-toe shoes',image:'assets/look-113-lightblue-navy-black.jpg?v=1',formal:4,badges:['Office','Dinner'],pieces:['light-blue-dress-shirt','navy-dress-trousers','dark-belt','owned-black-leather-captoe']},
{id:'look-114',family:'family-look-114',name:'Light blue crewneck + white shirt + navy dress trousers + black cap-toe shoes',image:'assets/look-114-lightblue-crew-navy-black.jpg?v=1',formal:4,badges:['Office'],pieces:['light-blue-crewneck','white-shirt','navy-dress-trousers','owned-black-leather-captoe']},
{id:'look-115',family:'family-look-115',name:'Navy V-neck + white shirt + grey dress trousers + black cap-toe shoes',image:'assets/look-115-navy-vneck-grey-black.jpg?v=1',formal:4,badges:['Office','Dinner'],pieces:['navy-vneck-sweater','white-shirt','grey-dress-trousers','dark-belt','owned-black-leather-captoe']},
{id:'look-116',family:'family-look-116',name:'Light blue dress shirt + khaki chinos + dark brown suede loafers',image:'assets/look-116-lightblue-khaki-suede-loafers.jpg?v=1',formal:3,badges:['Office','Weekend'],pieces:['light-blue-dress-shirt','khaki-chinos','brown-belt','darkbrown-suede-loafers']},
{id:'look-118',family:'family-look-118',name:'Navy crewneck + light blue dress shirt + beige chinos + brown cap-toe shoes',image:'assets/look-118-navy-crew-lightblue-beige-brown.jpg?v=1',formal:2,badges:['Office','Weekend'],pieces:['navy-crewneck','light-blue-dress-shirt','beige-chinos','owned-brown-leather-captoe']},
{id:'look-119',family:'family-look-119',name:'Black V-neck + white shirt + beige chinos + brown cap-toe shoes',image:'assets/look-119-black-vneck-white-beige-brown.jpg?v=1',formal:3,badges:['Office','Dinner'],pieces:['owned-black-vneck','white-shirt','beige-chinos','owned-brown-leather-captoe']},
{id:'look-120',family:'family-look-120',name:'Cream crewneck sweater + light blue dress shirt + black dress trousers + black cap-toe shoes',image:'assets/look-120-tan-knit-lightblue-black-black.jpg?v=1',formal:4,badges:['Office','Dinner'],pieces:['cream-crewneck-sweater','light-blue-dress-shirt','black-dress-trousers','owned-black-leather-captoe']},
{id:'look-121',family:'family-look-121',name:'Cream crewneck sweater + white shirt + grey dress trousers + black cap-toe shoes',image:'assets/look-121-tan-knit-white-grey-black.jpg?v=1',formal:4,badges:['Office','Dinner'],pieces:['cream-crewneck-sweater','white-shirt','grey-dress-trousers','owned-black-leather-captoe']},
{id:'look-122',family:'family-look-122',name:'Dark charcoal crewneck + light blue dress shirt + dark charcoal dress trousers + brown cap-toe shoes',image:'assets/look-122-dark-crew-lightblue-black-brown.jpg?v=1',formal:4,badges:['Office','Dinner'],pieces:['dark-crewneck','light-blue-dress-shirt','dark-charcoal-dress-trousers','owned-brown-leather-captoe']},
{id:'look-123',family:'family-look-123',name:'Charcoal quarter-zip + white shirt + grey dress trousers + black cap-toe shoes',image:'assets/look-123-charcoal-qz-white-grey-black-batch03.webp?v=1',formal:4,badges:['Office','Weekend'],pieces:['charcoal-quarterzip','white-shirt','grey-dress-trousers','owned-black-leather-captoe']},
{id:'look-124',family:'family-look-124',name:'Dark charcoal crewneck + white shirt + beige chinos + brown cap-toe shoes',image:'assets/look-124-dark-crew-white-beige-brown-batch03.webp?v=1',formal:3,badges:['Office','Dinner'],pieces:['dark-crewneck','white-shirt','beige-chinos','owned-brown-leather-captoe']},
{id:'look-125',family:'family-look-125',name:'Dark charcoal crewneck + light blue dress shirt + black chinos + brown cap-toe shoes',image:'assets/look-125-black-crew-lightblue-black-brown.webp?v=1',formal:3,badges:['Office','Dinner'],pieces:['dark-crewneck','light-blue-dress-shirt','black-chinos','owned-brown-leather-captoe']},
{id:'look-126',family:'family-look-126',name:'Christmas green crewneck + white shirt + beige chinos + black cap-toe shoes',image:'assets/look-126-olive-crew-white-beige-black.webp?v=1',formal:3,badges:['Office','Dinner'],pieces:['dark-green-crewneck-sweater','white-shirt','beige-chinos','owned-black-leather-captoe']},
{id:'look-127',family:'family-look-127',name:'Navy crewneck + white shirt + beige chinos + brown cap-toe shoes',image:'assets/look-127-navy-crew-white-beige-brown.webp?v=1',formal:3,badges:['Office','Dinner'],pieces:['navy-crewneck','white-shirt','beige-chinos','owned-brown-leather-captoe']},
{id:'look-128',family:'family-look-128',name:'Navy crewneck + light blue dress shirt + beige chinos + brown loafers',image:'assets/look-128-navy-crew-lightblue-beige-loafers.webp?v=1',formal:3,badges:['Office','Dinner'],pieces:['navy-crewneck','light-blue-dress-shirt','beige-chinos','brown-loafers']},
{id:'look-129',family:'family-look-129',name:'Cream crewneck + light blue dress shirt + black chinos + black cap-toe shoes',image:'assets/look-129-cream-crew-lightblue-black-black.webp?v=1',formal:3,badges:['Office','Dinner'],pieces:['cream-crewneck-sweater','light-blue-dress-shirt','black-chinos','owned-black-leather-captoe']},
{id:'look-130',family:'family-look-130',name:'Light blue dress shirt + navy dress trousers + brown cap-toe shoes',image:'assets/look-130-lightblue-navy-dress-brown.webp?v=1',formal:4,badges:['Office','Dinner'],pieces:['light-blue-dress-shirt','navy-dress-trousers','owned-brown-leather-captoe']},
{id:'look-131',family:'family-look-131',name:'White shirt + navy dress trousers + brown cap-toe shoes',image:'assets/look-131-white-navy-dress-brown.webp?v=1',formal:4,badges:['Office','Dinner'],pieces:['white-shirt','navy-dress-trousers','owned-brown-leather-captoe']},
{id:'look-132',family:'family-look-132',name:'Black T-shirt + beige chinos + brown loafers',image:'assets/look-132-black-tee-beige-loafers.webp?v=1',formal:2,badges:['Weekend','Dinner'],pieces:['black-tee','beige-chinos','brown-loafers']},
{id:'look-133',family:'family-look-133',name:'Cream crewneck + white shirt + grey chinos + black cap-toe shoes',image:'assets/look-133-cream-crew-white-grey-black.webp?v=1',formal:3,badges:['Office','Dinner'],pieces:['cream-crewneck-sweater','white-shirt','grey-trousers','owned-black-leather-captoe']},
{id:'look-134',family:'family-look-134',name:'Navy crewneck + white shirt + grey dress trousers + black cap-toe shoes',image:'assets/look-134-navy-crew-white-grey-black.webp?v=1',formal:4,badges:['Office','Dinner'],pieces:['navy-crewneck','white-shirt','grey-dress-trousers','owned-black-leather-captoe']},
{id:'look-135',family:'family-look-135',name:'Christmas green crewneck + white shirt + navy dress trousers + black cap-toe shoes',image:'assets/look-135-olive-crew-white-navy-black.webp?v=1',formal:4,badges:['Office','Dinner'],pieces:['dark-green-crewneck-sweater','white-shirt','navy-dress-trousers','owned-black-leather-captoe']},
{id:'look-136',family:'family-look-136',name:'Cream crewneck + light blue dress shirt + navy dress trousers + black cap-toe shoes',image:'assets/look-136-cream-crew-lightblue-navy-black.webp?v=1',formal:4,badges:['Office','Dinner'],pieces:['cream-crewneck-sweater','light-blue-dress-shirt','navy-dress-trousers','owned-black-leather-captoe']},
{id:'look-137',family:'family-look-137',name:'Navy crewneck + white shirt + olive trousers + brown loafers',image:'assets/look-137-navy-crew-white-olive-loafers.webp?v=1',formal:3,badges:['Office','Dinner'],pieces:['navy-crewneck','white-shirt','olive-trousers','brown-loafers']},
{id:'look-138',family:'family-look-138',name:'Dark charcoal crewneck + black chinos + white sneakers',image:'assets/look-138-black-crew-black-white-sneakers.webp?v=1',formal:2,badges:['Weekend','Travel'],pieces:['dark-crewneck','black-chinos','white-leather-sneakers']},
{id:'look-139',family:'family-look-139',name:'Light grey V-neck + white shirt + black dress trousers + brown cap-toe shoes',image:'assets/look-139-lightgrey-vneck-white-black-brown.webp?v=1',formal:4,badges:['Office','Dinner'],pieces:['light-grey-vneck-sweater','white-shirt','black-dress-trousers','owned-brown-leather-captoe']},
{id:'look-140',family:'family-look-140',name:'Dark charcoal crewneck + white shirt + grey dress trousers + black cap-toe shoes',image:'assets/look-140-black-crew-white-grey-black.webp?v=1',formal:4,badges:['Office','Dinner'],pieces:['dark-crewneck','white-shirt','grey-dress-trousers','owned-black-leather-captoe']},
{id:'look-141',family:'family-look-141',name:'Navy crewneck + light blue dress shirt + grey dress trousers + black cap-toe shoes',image:'assets/look-141-navy-crew-lightblue-grey-black.webp?v=1',formal:4,badges:['Office','Dinner'],pieces:['navy-crewneck','light-blue-dress-shirt','grey-dress-trousers','owned-black-leather-captoe']},
{id:'look-142',family:'family-look-142',name:'Olive shirt + beige chinos + brown cap-toe shoes',image:'assets/look-142-olive-shirt-beige-brown.webp?v=1',formal:3,badges:['Office','Weekend'],pieces:['olive-buttondown','beige-chinos','owned-brown-leather-captoe']},
{id:'look-143',family:'family-look-143',name:'White T-shirt + navy chinos + black cap-toe shoes',image:'assets/look-143-white-tee-navy-black.webp?v=1',formal:2,badges:['Dinner','Weekend'],pieces:['white-tee','navy-trousers','owned-black-leather-captoe']},
{id:'look-144',family:'family-look-144',name:'Navy crewneck + light blue dress shirt + grey chinos + brown loafers',image:'assets/look-144-navy-crew-lightblue-grey-loafers.webp?v=1',formal:3,badges:['Office','Dinner'],pieces:['navy-crewneck','light-blue-dress-shirt','grey-trousers','brown-loafers']},
{id:'look-145',family:'family-look-145',name:'Cognac suede jacket + white T-shirt + beige chinos + white sneakers',image:'assets/look-145-cognac-suede-white-tee-beige-white.webp?v=1',formal:2,badges:['Weekend','Travel','Dinner'],pieces:['cognac-suede-jacket','white-tee','beige-chinos','white-leather-sneakers']},
{id:'look-146',family:'family-look-146',name:'Tan overshirt + white T-shirt + blue denim + brown Chelsea boots',image:'assets/look-146-tan-overshirt-white-tee-blue-denim-chelsea.webp?v=1',formal:2,badges:['Weekend','Travel','Dinner'],pieces:['tan-overshirt','white-tee','blue-denim','brown-chelsea']},
{id:'look-147',family:'family-look-147',name:'Cognac suede jacket + cream crewneck + olive trousers + white sneakers',image:'assets/look-147-cognac-suede-cream-olive-white.webp?v=1',formal:2,badges:['Weekend','Travel','Dinner'],pieces:['cognac-suede-jacket','cream-crewneck-sweater','olive-trousers','white-leather-sneakers']},
{id:'look-148',family:'family-look-148',name:'Cognac suede jacket + white shirt + blue denim + brown Chelsea boots',image:'assets/look-148-cognac-suede-white-shirt-blue-denim-chelsea.webp?v=1',formal:3,badges:['Weekend','Dinner','Travel'],pieces:['cognac-suede-jacket','white-shirt','blue-denim','brown-chelsea']},
{id:'look-149',family:'family-look-149',name:'Black polo + black dress trousers + black loafers',image:'assets/look-149-black-polo-black-dress-loafers.webp?v=1',formal:3,badges:['Office','Dinner'],pieces:['black-polo','black-dress-trousers','dark-loafers']},
{id:'look-150',family:'family-look-150',name:'Navy crewneck + navy chinos + brown cap-toe shoes',image:'assets/look-150-navy-crew-navy-chinos-brown.webp?v=1',formal:3,badges:['Office','Dinner'],pieces:['navy-crewneck','navy-trousers','owned-brown-leather-captoe']},
{id:'look-151',family:'family-look-151',name:'Navy blazer + white shirt + olive trousers + brown cap-toe shoes',image:'assets/look-151-navy-blazer-white-olive-brown.webp?v=1',formal:4,badges:['Office','Dinner'],pieces:['navy-blazer','white-shirt','olive-trousers','owned-brown-leather-captoe']},
{id:'look-152',family:'family-look-152',name:'Cream crewneck + black dress trousers + black cap-toe shoes',image:'assets/look-152-cream-crew-black-dress-black.webp?v=1',formal:3,badges:['Office','Dinner'],pieces:['cream-crewneck-sweater','black-dress-trousers','owned-black-leather-captoe']},
{id:'look-153',family:'family-look-153',name:'Navy blazer + white T-shirt + black chinos + white sneakers',image:'assets/look-153-navy-blazer-white-tee-black-white.webp?v=1',formal:3,badges:['Office','Dinner','Weekend'],pieces:['navy-blazer','white-tee','black-chinos','white-leather-sneakers']},
{id:'look-154',family:'family-look-154',name:'White shirt + beige chinos + cognac leather sneakers',image:'assets/look-154-white-shirt-beige-cognac-sneakers.png?v=1',formal:2,badges:['Office','Weekend','Travel'],pieces:['white-shirt','beige-chinos','brown-belt','owned-br-cognac-sneakers']},
{id:'look-155',family:'family-look-155',name:'Navy casual jacket + cream crewneck + dark denim + white sneakers',image:'assets/look-155-navy-jacket-cream-crew-dark-denim-white.png?v=1',formal:2,badges:['Weekend','Travel','Dinner'],pieces:['navy-bomber','cream-crewneck-sweater','dark-denim','white-leather-sneakers']},
{id:'look-156',family:'family-look-156',name:'Cognac suede jacket + cream crewneck + dark denim + white sneakers',image:'assets/look-156-cognac-suede-cream-crew-dark-denim-white.png?v=1',formal:2,badges:['Weekend','Travel','Dinner'],pieces:['cognac-suede-jacket','cream-crewneck-sweater','dark-denim','white-leather-sneakers']},
{id:'look-157',family:'family-look-157',name:'Navy henley + dark denim + tan suede Chelsea boots',image:'assets/look-157-navy-henley-dark-denim-tan-chelsea.png?v=1',formal:1,badges:['Weekend','Travel'],pieces:['navy-henley','dark-denim','tan-chelsea']},
{id:'look-158',family:'family-look-158',name:'Grey polo + beige chinos + navy leather sneakers',image:'assets/look-158-grey-polo-beige-navy-sneakers.png?v=1',formal:2,badges:['Weekend','Travel','Office'],pieces:['grey-polo','beige-chinos','navy-leather-sneakers']},
{id:'look-159',family:'family-look-159',name:'Red white blue check shirt + navy chinos + brown cap-toe shoes',image:'assets/look-159-rwb-check-navy-chinos-brown-captoe.png?v=1',formal:3,badges:['Office','Dinner'],pieces:['owned-rwb-check-shirt','navy-trousers','brown-belt','owned-brown-leather-captoe']},
{id:'look-160',family:'family-look-160',name:'Light blue Oxford + grey chinos + navy suede Chelsea boots',image:'assets/look-160-lightblue-oxford-grey-chinos-navy-chelsea.png?v=1',formal:3,badges:['Office','Dinner','Weekend'],pieces:['light-blue-oxford','grey-trousers','dark-belt','owned-navy-suede-chelsea']},
{id:'look-161',family:'family-look-161',name:'White shirt + navy dress trousers + navy suede brogues',image:'assets/look-161-white-shirt-navy-dress-navy-brogues.png?v=1',formal:4,badges:['Office','Dinner'],pieces:['white-shirt','navy-dress-trousers','dark-belt','owned-navy-suede-brogue']},
{id:'look-162',family:'family-look-162',name:'Navy quarter-zip + white shirt + cream chinos + white sneakers',image:'assets/look-162-navy-quarterzip-white-cream-white.png?v=1',formal:3,badges:['Office','Weekend','Travel'],pieces:['navy-quarterzip','white-shirt','cream-chinos','white-leather-sneakers']},
{id:'look-163',family:'family-look-163',name:'Navy blazer + white shirt + navy dress trousers + brown cap-toe shoes',image:'assets/look-163-navy-blazer-white-navy-brown.png?v=1',formal:4,badges:['Office','Dinner'],pieces:['navy-blazer','white-shirt','navy-dress-trousers','brown-belt','owned-brown-leather-captoe']},
{id:'look-164',family:'family-look-164',name:'Navy casual jacket + cream crewneck + cream chinos + white sneakers',image:'assets/look-164-navy-jacket-cream-crew-cream-white.png?v=1',formal:2,badges:['Weekend','Travel','Dinner'],pieces:['navy-bomber','cream-crewneck-sweater','cream-chinos','white-leather-sneakers']},
{id:'look-165',family:'family-look-165',name:'Navy blazer + light blue dress shirt + grey dress trousers + brown cap-toe shoes',image:'assets/look-165-navy-blazer-lightblue-grey-brown.png?v=1',formal:4,badges:['Office','Dinner'],pieces:['navy-blazer','light-blue-dress-shirt','grey-dress-trousers','brown-belt','owned-brown-leather-captoe']},
{id:'look-166',family:'family-look-166',name:'Navy blazer + light blue dress shirt + navy dress trousers + brown loafers',image:'assets/look-166-navy-blazer-lightblue-navy-loafers.png?v=1',formal:4,badges:['Office','Dinner'],pieces:['navy-blazer','light-blue-dress-shirt','navy-dress-trousers','brown-belt','brown-loafers']},
{id:'look-167',family:'family-look-167',name:'Navy casual jacket + Christmas green crewneck + navy chinos + white sneakers',image:'assets/look-167-navy-jacket-olive-crew-navy-white.png?v=1',formal:2,badges:['Weekend','Travel','Dinner'],pieces:['navy-bomber','dark-green-crewneck-sweater','navy-trousers','white-leather-sneakers']},
{id:'look-168',family:'family-look-168',name:'Navy crewneck + white shirt + grey chinos + navy suede brogues',image:'assets/look-168-navy-crew-white-grey-navy-brogues.png?v=1',formal:3,badges:['Office','Dinner'],pieces:['navy-crewneck','white-shirt','grey-trousers','dark-belt','owned-navy-suede-brogue']},
{id:'look-169',family:'family-look-169',name:'Navy quarter-zip + cream button-down + cream chinos + brown loafers',image:'assets/look-169-navy-quarterzip-cream-shirt-cream-loafers.png?v=1',formal:3,badges:['Office','Dinner','Travel'],pieces:['navy-quarterzip','owned-cream-buttondown','cream-chinos','brown-belt','brown-loafers']},
{id:'look-170',family:'family-look-170',name:'Navy quarter-zip + white shirt + beige chinos + white sneakers',image:'assets/look-170-navy-quarterzip-white-beige-white.png?v=1',formal:3,badges:['Office','Weekend','Travel'],pieces:['navy-quarterzip','white-shirt','beige-chinos','white-leather-sneakers']},
{id:'look-171',family:'family-look-171',name:'White T-shirt + dark denim + white sneakers',image:'assets/look-171-white-tee-dark-denim-white.png?v=1',formal:1,badges:['Weekend','Travel'],pieces:['white-tee','dark-denim','white-leather-sneakers']},
{id:'look-172',family:'family-look-172',name:'Light blue Oxford + dark denim + brown loafers',image:'assets/look-172-lightblue-oxford-dark-denim-loafers.png?v=1',formal:2,badges:['Weekend','Dinner','Office'],pieces:['light-blue-oxford','dark-denim','brown-belt','brown-loafers']},
{id:'look-173',family:'family-look-173',name:'Black polo + dark denim + brown loafers',image:'assets/look-173-black-polo-dark-denim-loafers.png?v=1',formal:2,badges:['Weekend','Dinner'],pieces:['black-polo','dark-denim','brown-belt','brown-loafers']},
{id:'look-174',family:'family-look-174',name:'Beige quarter-zip + white T-shirt + dark denim + white sneakers',image:'assets/look-174-beige-quarterzip-white-tee-dark-denim-white.png?v=1',formal:2,badges:['Weekend','Travel'],pieces:['beige-quarterzip','white-tee','dark-denim','white-leather-sneakers']},
{id:'look-175',family:'family-look-175',name:'Navy polo + beige chinos + taupe suede sneakers',image:'assets/look-175-navy-polo-beige-beige-sneakers.png?v=1',formal:2,badges:['Summer','Weekend','Travel'],pieces:['navy-polo','beige-chinos','taupe-suede-shoes']},
{id:'look-176',family:'family-look-176',name:'White T-shirt + khaki shorts + white sneakers',image:'assets/look-176-white-tee-khaki-shorts-white.png?v=1',formal:1,badges:['Summer','Weekend','Travel'],pieces:['white-tee','khaki-shorts','white-leather-sneakers']},
{id:'look-177',family:'family-look-177',name:'White shirt + blue denim + taupe suede sneakers',image:'assets/look-177-white-shirt-blue-denim-taupe.png?v=1',formal:2,badges:['Weekend','Travel'],pieces:['white-shirt','blue-denim','taupe-suede-shoes']},
{id:'look-178',family:'family-look-178',name:'White linen shirt + cream trousers + brown sandals',image:'assets/look-178-white-linen-cream-brown-sandals.png?v=1',formal:2,badges:['Summer','Weekend','Travel'],pieces:['white-linen-shirt','cream-chinos','brown-sandals']},
{id:'look-179',family:'family-look-179',name:'Olive linen shirt + khaki shorts + white leather sneakers',image:'assets/look-179-olive-linen-khaki-shorts-white-leather.png?v=1',formal:1,badges:['Summer','Weekend','Travel'],pieces:['olive-buttondown','khaki-shorts','white-leather-sneakers']},
{id:'look-180',family:'family-look-180',name:'White linen shirt + white T-shirt + navy shorts + white leather sneakers',image:'assets/look-180-white-linen-navy-shorts-white-leather.png?v=1',formal:1,badges:['Summer','Weekend','Travel'],pieces:['white-linen-shirt','white-tee','navy-tailored-shorts','white-leather-sneakers']},
{id:'look-181',family:'family-look-181',name:'Grey T-shirt + khaki shorts + white leather sneakers',image:'assets/look-181-grey-tee-khaki-shorts-white-leather.png?v=1',formal:1,badges:['Summer','Weekend','Travel'],pieces:['grey-tee','khaki-shorts','white-leather-sneakers']},
{id:'look-182',family:'family-look-182',name:'Light blue linen shirt + white linen shorts + white leather sneakers',image:'assets/look-182-lightblue-linen-white-shorts-white-leather.png?v=1',formal:1,badges:['Summer','Weekend','Travel'],pieces:['light-blue-linen-shirt','white-linen-shorts','white-leather-sneakers']},
{id:'look-183',family:'family-look-183',name:'Black T-shirt + khaki shorts + white leather sneakers',image:'assets/look-183-black-tee-khaki-shorts-white-leather.png?v=1',formal:1,badges:['Summer','Weekend','Travel'],pieces:['black-tee','khaki-shorts','white-leather-sneakers']},
{id:'look-184',publishedOn:'2026-10-28',family:'family-look-184',name:'Navy polo + beige lightweight joggers + white leather sneakers',image:'assets/look-184-navy-polo-beige-joggers-white-leather.png?v=1',formal:1,badges:['Weekend','Travel'],pieces:['navy-polo','owned-beige-lightweight-joggers','white-leather-sneakers']},
{id:'look-185',publishedOn:'2026-10-28',family:'family-look-185',name:'Blue-grey T-shirt + white linen shorts + white leather sneakers',image:'assets/look-185-bluegrey-tee-white-linen-shorts.png?v=1',formal:1,badges:['Summer','Weekend','Travel'],pieces:['grey-tee','white-linen-shorts','white-leather-sneakers']},
{id:'look-186',publishedOn:'2026-10-28',family:'family-look-186',name:'Blue-grey T-shirt + cream linen trousers + white leather sneakers',image:'assets/look-186-bluegrey-tee-cream-linen-trousers.png?v=1',formal:1,badges:['Summer','Weekend','Travel'],pieces:['grey-tee','cream-linen-trousers','white-leather-sneakers']},
{id:'look-187',publishedOn:'2026-10-28',family:'family-look-187',name:'White linen shirt + white linen shorts + white leather sneakers',image:'assets/look-187-white-linen-shirt-white-linen-shorts.png?v=1',formal:2,badges:['Summer','Weekend','Travel'],pieces:['white-linen-shirt','white-linen-shorts','white-leather-sneakers']},
{id:'look-188',publishedOn:'2026-10-28',family:'family-look-188',name:'White linen shirt + cream linen trousers + white leather sneakers',image:'assets/look-188-white-linen-shirt-cream-linen-trousers.png?v=1',formal:2,badges:['Summer','Weekend','Travel'],pieces:['white-linen-shirt','cream-linen-trousers','white-leather-sneakers']},
{id:'look-189',publishedOn:'2026-10-28',family:'family-look-189',name:'Beige linen shirt + white linen shorts + white leather sneakers',image:'assets/look-189-beige-linen-shirt-white-linen-shorts.png?v=1',formal:2,badges:['Summer','Weekend','Travel'],pieces:['beige-linen-shirt','white-linen-shorts','white-leather-sneakers']},
{id:'look-190',publishedOn:'2026-10-28',family:'family-look-190',name:'Beige linen shirt + cream linen trousers + white leather sneakers',image:'assets/look-190-beige-linen-shirt-cream-linen-trousers.png?v=1',formal:2,badges:['Summer','Weekend','Travel'],pieces:['beige-linen-shirt','cream-linen-trousers','white-leather-sneakers']},
{id:'look-191',publishedOn:'2026-10-28',family:'family-look-191',name:'Navy linen shirt + white linen shorts + white leather sneakers',image:'assets/look-191-navy-linen-shirt-white-linen-shorts.png?v=1',formal:2,badges:['Summer','Weekend','Travel'],pieces:['navy-linen-shirt','white-linen-shorts','white-leather-sneakers']},
{id:'look-192',publishedOn:'2026-10-28',family:'family-look-192',name:'Navy linen shirt + cream linen trousers + white leather sneakers',image:'assets/look-192-navy-linen-shirt-cream-linen-trousers.png?v=1',formal:2,badges:['Summer','Weekend','Travel'],pieces:['navy-linen-shirt','cream-linen-trousers','white-leather-sneakers']},
{id:'look-193',publishedOn:'2026-10-28',family:'family-look-193',name:'Pink linen shirt + white linen shorts + white leather sneakers',image:'assets/look-193-pink-linen-shirt-white-linen-shorts.png?v=1',formal:2,badges:['Summer','Weekend','Travel'],pieces:['pink-linen-shirt','white-linen-shorts','white-leather-sneakers']},
{id:'look-194',publishedOn:'2026-10-28',family:'family-look-194',name:'Pink linen shirt + cream linen trousers + white leather sneakers',image:'assets/look-194-pink-linen-shirt-cream-linen-trousers.png?v=1',formal:2,badges:['Summer','Weekend','Travel'],pieces:['pink-linen-shirt','cream-linen-trousers','white-leather-sneakers']},
{id:'look-195',publishedOn:'2026-10-28',family:'family-look-195',name:'White linen shirt + navy shorts + white leather sneakers',image:'assets/look-195-white-linen-shirt-navy-shorts.png?v=1',formal:2,badges:['Summer','Weekend','Travel'],pieces:['white-linen-shirt','navy-tailored-shorts','white-leather-sneakers']},
{id:'look-196',publishedOn:'2026-10-28',family:'family-look-196',name:'White linen shirt + navy linen trousers + white leather sneakers',image:'assets/look-196-white-linen-shirt-navy-linen-trousers.png?v=1',formal:2,badges:['Summer','Weekend','Travel'],pieces:['white-linen-shirt','navy-linen-trousers','white-leather-sneakers']}
,{id:'look-197',publishedOn:'2026-10-29',family:'family-look-197',name:'Black blazer + white dress shirt + dark denim + white leather sneakers',image:'assets/look-197-black-blazer-white-shirt-dark-denim-white.png?v=1',formal:3,badges:['Office','Dinner','Weekend'],pieces:['black-blazer','white-shirt','dark-denim','dark-belt','white-leather-sneakers']}
,{id:'look-198',publishedOn:'2026-10-29',family:'family-look-198',name:'Black blazer + white T-shirt + dark denim + white leather sneakers',image:'assets/look-198-black-blazer-white-tee-dark-denim-white.png?v=1',formal:2,badges:['Dinner','Weekend'],pieces:['black-blazer','white-tee','dark-denim','white-leather-sneakers']}
,{id:'look-199',publishedOn:'2026-11-03',family:'family-look-199',name:'Light grey quarter-zip + navy chinos + white leather sneakers',image:'assets/look-199-grey-quarterzip-navy-chinos-white-sneakers.png?v=1',formal:2,badges:['Office','Weekend','Travel'],pieces:['owned-grey-quarterzip','navy-trousers','white-leather-sneakers']}
,{id:'look-201',publishedOn:'2026-11-03',family:'family-look-201',name:'Charcoal quarter-zip + black chinos + white leather sneakers',image:'assets/look-201-charcoal-quarterzip-black-chinos-white-sneakers.png?v=1',formal:2,badges:['Office','Weekend','Travel'],pieces:['charcoal-quarterzip','grey-tee','black-chinos','white-leather-sneakers']}
,{id:'look-202',publishedOn:'2026-11-03',family:'family-look-202',name:'Light grey V-neck + striped shirt + navy chinos + black cap-toe shoes',image:'assets/look-202-grey-vneck-striped-shirt-navy-black.png?v=1',formal:4,badges:['Office','Dinner'],pieces:['light-grey-vneck-sweater','sky-blue-striped-dress-shirt','navy-trousers','dark-belt','owned-black-leather-captoe']}
,{id:'look-203',publishedOn:'2026-11-03',family:'family-look-203',name:'Striped shirt + black sweater + camel chinos + brown cap-toe shoes',styling:'sweater over the shoulders',image:'assets/look-203-striped-shirt-black-sweater-camel-brown.png?v=1',formal:3,badges:['Office','Dinner','Weekend'],pieces:['sky-blue-striped-dress-shirt','owned-black-vneck','beige-chinos','brown-belt','owned-brown-leather-captoe']}
,{id:'look-204',publishedOn:'2026-11-03',family:'family-look-204',name:'Striped shirt + grey sweater + olive chinos + brown cap-toe shoes',image:'assets/look-204-striped-shirt-grey-sweater-olive-brown.png?v=1',formal:3,badges:['Office','Dinner','Weekend'],pieces:['sky-blue-striped-dress-shirt','grey-crewneck','olive-trousers','brown-belt','owned-brown-leather-captoe']}
,{id:'look-205',publishedOn:'2026-11-03',family:'family-look-205',name:'Navy V-neck + striped shirt + camel chinos + brown cap-toe shoes',image:'assets/look-205-navy-vneck-striped-shirt-camel-brown.png?v=1',formal:4,badges:['Office','Dinner'],pieces:['navy-vneck-sweater','sky-blue-striped-dress-shirt','beige-chinos','brown-belt','owned-brown-leather-captoe']}
,{id:'look-206',publishedOn:'2026-11-03',family:'family-look-206',name:'Black V-neck + striped shirt + beige chinos + brown cap-toe shoes',image:'assets/look-206-black-vneck-striped-shirt-beige-brown.png?v=1',formal:4,badges:['Office','Dinner'],pieces:['owned-black-vneck','sky-blue-striped-dress-shirt','beige-chinos','brown-belt','owned-brown-leather-captoe']}
,{id:'look-207',publishedOn:'2026-11-05',family:'family-look-207',name:'Blue gingham shirt + navy chinos + cognac loafers',image:'assets/look-207-blue-gingham-navy-chinos-brown-loafers.png?v=1',formal:2,badges:['Office','Weekend','Travel'],pieces:['owned-blue-gingham-shirt','navy-trousers','brown-loafers']}
,{id:'look-208',publishedOn:'2026-11-11',family:'family-look-208',name:'Dark brown café racer + charcoal henley + dark denim + brown Chelsea boots',image:'assets/look-208-brown-cafe-racer-charcoal-henley-dark-denim-brown-boots.webp?v=1',formal:2,badges:['Transition','Weekend','Travel','Dinner'],pieces:['owned-dark-brown-leather-cafe-racer','grey-henley','dark-denim','brown-chelsea']}
,{id:'look-209',publishedOn:'2026-11-11',family:'family-look-209',name:'Dark brown café racer + cream crewneck + charcoal trousers + buckle Chelsea boots',image:'assets/look-209-brown-cafe-racer-cream-crew-charcoal-buckle-chelsea.webp?v=1',formal:2,badges:['Transition','Weekend','Dinner'],pieces:['owned-dark-brown-leather-cafe-racer','cream-crewneck-sweater','charcoal-trousers','owned-brown-buckle-chelsea']}
,{id:'look-210',publishedOn:'2026-11-11',family:'family-look-210',name:'Dark brown café racer + grey crewneck + dark denim + taupe Chelsea boots',image:'assets/look-210-brown-cafe-racer-grey-crew-dark-denim-taupe-chelsea.webp?v=1',formal:2,badges:['Transition','Weekend','Dinner'],pieces:['owned-dark-brown-leather-cafe-racer','grey-crewneck','dark-denim','taupe-suede-chelsea']}
,{id:'look-211',publishedOn:'2026-11-11',family:'family-look-211',name:'Dark brown café racer + black T-shirt + black jeans + white leather sneakers',image:'assets/look-211-brown-cafe-racer-black-tee-black-denim-black-boots.webp?v=1',formal:1,badges:['Transition','Weekend','Travel'],pieces:['owned-dark-brown-leather-cafe-racer','black-tee','black-denim','white-leather-sneakers']}
,{id:'look-212',publishedOn:'2026-11-11',family:'family-look-212',name:'Dark brown café racer + white T-shirt + blue denim + white leather sneakers',image:'assets/look-212-brown-cafe-racer-white-tee-blue-denim-white.webp?v=1',formal:1,badges:['Transition','Weekend','Travel'],pieces:['owned-dark-brown-leather-cafe-racer','white-tee','blue-denim','white-leather-sneakers']}
,{id:'look-213',publishedOn:'2026-11-11',family:'family-look-213',name:'Dark brown café racer + cream turtleneck + dark denim + brown Chelsea boots',image:'assets/look-213-brown-cafe-racer-cream-turtleneck-dark-denim-brown-chelsea.webp?v=1',formal:2,badges:['Transition','Dinner','Weekend'],pieces:['owned-dark-brown-leather-cafe-racer','cream-cable-knit-turtleneck','dark-denim','brown-chelsea']}
,{id:'look-214',publishedOn:'2026-11-11',family:'family-look-214',name:'Dark brown café racer + black turtleneck + charcoal trousers + brown Chelsea boots',image:'assets/look-214-brown-cafe-racer-black-turtleneck-charcoal-brown-chelsea.webp?v=1',formal:3,badges:['Transition','Dinner','Office'],pieces:['owned-dark-brown-leather-cafe-racer','black-turtleneck','dark-charcoal-dress-trousers','brown-chelsea']}
,{id:'look-215',publishedOn:'2026-11-11',family:'family-look-215',name:'Dark brown café racer + grey T-shirt + black jeans + white leather sneakers',image:'assets/look-215-brown-cafe-racer-grey-tee-black-denim-white.webp?v=1',formal:1,badges:['Transition','Weekend','Travel'],pieces:['owned-dark-brown-leather-cafe-racer','grey-tee','black-denim','white-leather-sneakers']}
,{id:'look-216',publishedOn:'2026-11-11',family:'family-look-216',name:'Dark brown café racer + black T-shirt + charcoal jeans + white leather sneakers',image:'assets/look-216-brown-cafe-racer-black-tee-charcoal-denim-white.webp?v=1',formal:1,badges:['Transition','Weekend','Travel'],pieces:['owned-dark-brown-leather-cafe-racer','black-tee','charcoal-denim','white-leather-sneakers']}
,{id:'look-217',publishedOn:'2026-11-23',family:'family-look-217',name:'Navy zip hoodie + grey henley + dark denim + white sneakers',image:'assets/look-208-navy-zip-hoodie-grey-henley-dark-denim-white.png?v=1',formal:1,badges:['Weekend','Travel'],pieces:['navy-zip-hoodie','grey-henley','dark-denim','white-leather-sneakers']}
,{id:'look-218',publishedOn:'2026-11-23',family:'family-look-218',name:'Olive henley + blue denim + taupe suede shoes',image:'assets/look-209-olive-henley-blue-denim-taupe-suede.png?v=1',formal:1,badges:['Weekend','Travel'],pieces:['olive-henley','blue-denim','taupe-suede-shoes']}
,{id:'look-219',publishedOn:'2026-11-23',family:'family-look-219',name:'Navy blazer + navy polo + dark grey chinos + white sneakers',image:'assets/look-210-navy-blazer-navy-polo-dark-grey-chinos-white.png?v=2',formal:3,badges:['Office','Dinner','Weekend'],pieces:['navy-blazer','navy-polo','dark-chinos','brown-belt','white-leather-sneakers']}
,{id:'look-220',publishedOn:'2026-11-23',family:'family-look-220',name:'Grey overshirt + white T-shirt + olive chinos + brown cap-toe shoes',image:'assets/look-212-grey-overshirt-white-tee-olive-laceup.png?v=1',formal:2,badges:['Weekend','Office','Dinner'],pieces:['grey-overshirt','white-tee','olive-trousers','brown-belt','owned-brown-leather-captoe']}
,{id:'look-221',publishedOn:'2026-11-23',family:'family-look-221',name:'Blue denim jacket + white T-shirt + taupe chinos + dark boots',image:'assets/look-213-denim-jacket-white-tee-taupe-dark-boots.png?v=2',formal:1,badges:['Weekend','Travel'],pieces:['blue-denim-jacket','white-tee','taupe-trousers','black-chelsea']}
,{id:'look-222',publishedOn:'2026-11-23',family:'family-look-222',name:'Grey cardigan + grey henley + dark denim + brown Chelsea boots',image:'assets/look-214-grey-cardigan-grey-henley-dark-denim-brown.png?v=1',formal:2,badges:['Weekend','Dinner'],pieces:['charcoal-cardigan','grey-henley','dark-denim','brown-chelsea']}
,{id:'look-223',publishedOn:'2026-11-23',family:'family-look-223',name:'Navy cardigan + light blue Oxford + camel chinos + brown lace-up shoes',image:'assets/look-215-navy-cardigan-lightblue-camel-brown-laceup.png?v=1',formal:3,badges:['Office','Dinner'],pieces:['navy-cardigan','light-blue-oxford','beige-chinos','brown-belt','owned-brown-leather-captoe']}
,{id:'look-224',publishedOn:'2026-11-23',family:'family-look-224',name:'Green polo + khaki shorts + brown loafers',image:'assets/look-216-green-polo-stone-shorts-brown-loafers.png?v=1',formal:2,badges:['Summer','Weekend','Travel'],pieces:['green-polo','khaki-shorts','brown-loafers']}
,{id:'look-225',publishedOn:'2026-11-23',family:'family-look-225',name:'Burgundy polo + black trousers + brown loafers',image:'assets/look-217-burgundy-polo-black-trousers-brown-loafers.png?v=1',formal:3,badges:['Office','Dinner'],pieces:['burgundy-polo','black-dress-trousers','brown-belt','brown-loafers']}
,{id:'look-226',publishedOn:'2026-11-23',family:'family-look-226',name:'Off-white T-shirt + olive shorts + brown sandals',image:'assets/look-218-offwhite-tee-olive-shorts-brown-sandals.png?v=1',formal:1,badges:['Summer','Weekend','Travel'],pieces:['offwhite-tee','olive-shorts','brown-sandals']}
,{id:'look-227',publishedOn:'2026-11-23',family:'family-look-227',name:'Navy T-shirt + khaki shorts + white sneakers',image:'assets/look-219-navy-tee-khaki-shorts-white-sneakers.png?v=1',formal:1,badges:['Summer','Weekend','Travel'],pieces:['navy-tee','khaki-shorts','white-leather-sneakers']}
,{id:'look-228',publishedOn:'2026-11-23',family:'family-look-228',name:'Navy blazer + white shirt + beige chinos + white sneakers',image:'assets/look-220-navy-blazer-white-shirt-beige-white-sneakers.png?v=1',formal:3,badges:['Office','Dinner','Weekend'],pieces:['navy-blazer','white-shirt','beige-chinos','white-leather-sneakers']}
,{id:'look-229',publishedOn:'2026-11-23',family:'family-look-229',name:'White shirt + navy trousers + black loafers',image:'assets/look-221-white-shirt-navy-trousers-black-loafers.png?v=1',formal:4,badges:['Office','Dinner'],pieces:['white-shirt','navy-dress-trousers','dark-belt','dark-loafers']}
,{id:'look-230',publishedOn:'2026-11-23',family:'family-look-230',name:'White shirt + charcoal trousers + brown cap-toe shoes',image:'assets/look-222-white-shirt-charcoal-trousers-brown-laceup.png?v=1',formal:4,badges:['Office','Dinner'],pieces:['white-shirt','dark-charcoal-dress-trousers','brown-belt','owned-brown-leather-captoe']}
,{id:'look-231',publishedOn:'2026-11-23',family:'family-look-231',name:'White linen shirt + cream linen trousers + brown loafers',image:'assets/look-223-white-linen-cream-linen-brown-loafers.png?v=1',formal:2,badges:['Summer','Dinner','Travel'],pieces:['white-linen-shirt','cream-linen-trousers','brown-loafers']}
,{id:'look-232',publishedOn:'2026-11-23',family:'family-look-232',name:'Navy blazer + grey T-shirt + dark denim + brown suede Chelsea boots',image:'assets/look-224-navy-blazer-grey-tee-dark-denim-brown-suede.png?v=1',formal:3,badges:['Dinner','Weekend'],pieces:['navy-blazer','grey-tee','dark-denim','owned-darkbrown-suede-chelsea']}
,{id:'look-233',publishedOn:'2026-11-23',family:'family-look-233',name:'Taupe blazer + green crewneck + pale blue shirt + dark trousers + brown boots',image:'assets/look-225-taupe-blazer-green-knit-shirt-dark-trousers-brown.png?v=1',formal:4,badges:['Office','Dinner'],pieces:['taupe-blazer','owned-green-crewneck','light-blue-dress-shirt','dark-charcoal-dress-trousers','brown-chelsea']}
,{id:'look-234',publishedOn:'2026-11-23',family:'family-look-234',name:'Navy blazer + light blue shirt + beige chinos + brown loafers',image:'assets/look-226-navy-blazer-lightblue-beige-brown-loafers.png?v=1',formal:4,badges:['Office','Dinner'],pieces:['navy-blazer','light-blue-dress-shirt','beige-chinos','brown-belt','brown-loafers']}
,{id:'look-235',publishedOn:'2026-11-23',family:'family-look-235',name:'Charcoal suit + white shirt + navy tie + black lace-up shoes',image:'assets/look-227-charcoal-suit-white-shirt-navy-tie-black.png?v=1',formal:5,badges:['Office','Formal'],pieces:['grey-blazer','white-shirt','navy-tie','grey-dress-trousers','dark-belt','owned-black-leather-captoe']}
,{id:'look-236',publishedOn:'2026-11-23',family:'family-look-236',name:'Navy suit + white shirt + black lace-up shoes',image:'assets/look-228-navy-suit-white-shirt-black-laceup.png?v=1',formal:5,badges:['Office','Formal','Dinner'],pieces:['navy-blazer','white-shirt','navy-dress-trousers','dark-belt','owned-black-leather-captoe']}
,{id:'look-237',publishedOn:'2026-11-23',family:'family-look-237',name:'Navy blazer + light blue shirt + charcoal trousers + black loafers',image:'assets/look-229-navy-blazer-lightblue-charcoal-black-loafers.png?v=1',formal:4,badges:['Office','Dinner'],pieces:['navy-blazer','light-blue-dress-shirt','dark-charcoal-dress-trousers','dark-belt','dark-loafers']}
,{id:'look-238',publishedOn:'2026-11-23',family:'family-look-238',name:'Navy blazer + white shirt + dark trousers + taupe suede Chelsea boots',image:'assets/look-230-navy-blazer-white-shirt-dark-trousers-taupe-boots.png?v=1',formal:4,badges:['Office','Dinner'],pieces:['navy-blazer','white-shirt','dark-charcoal-dress-trousers','dark-belt','tan-chelsea']}
,{id:'look-239',publishedOn:'2026-11-23',family:'family-look-239',name:'Burgundy polo + charcoal chinos + brown suede lace-up shoes',image:'assets/look-239-burgundy-polo-charcoal-chinos-brown-derbies.png?v=1',formal:2,badges:['Office','Dinner','Weekend'],pieces:['burgundy-polo','charcoal-trousers','brown-belt','owned-darkbrown-suede-italian-laceup']}
,{id:'look-240',publishedOn:'2026-11-23',family:'family-look-240',name:'Charcoal polo + navy chinos + black loafers',image:'assets/look-240-charcoal-polo-navy-chinos-black-loafers.png?v=1',formal:3,badges:['Office','Dinner','Weekend'],pieces:['charcoal-polo','navy-trousers','dark-belt','dark-loafers']}
,{id:'look-241',publishedOn:'2026-11-23',family:'family-look-241',name:'Charcoal polo + light grey chinos + white sneakers',image:'assets/look-241-charcoal-polo-lightgrey-chinos-white-sneakers.png?v=1',formal:2,badges:['Office','Weekend','Travel'],pieces:['charcoal-polo','light-grey-trousers','white-leather-sneakers']}
,{id:'look-242',publishedOn:'2026-11-23',family:'family-look-242',name:'Navy bomber + grey T-shirt + navy chinos + taupe Chelsea boots',image:'assets/look-242-navy-bomber-grey-tee-navy-chinos-taupe-chelsea.png?v=1',formal:2,badges:['Weekend','Dinner','Travel'],pieces:['navy-bomber','grey-tee','navy-trousers','tan-chelsea']}
,{id:'look-243',publishedOn:'2026-11-23',family:'family-look-243',name:'Charcoal cardigan + white T-shirt + dark chinos + black Chelsea boots',image:'assets/look-243-charcoal-cardigan-white-tee-dark-chinos-black-chelsea.png?v=1',formal:2,badges:['Weekend','Dinner'],pieces:['charcoal-cardigan','white-tee','dark-chinos','black-chelsea']}
,{id:'look-244',publishedOn:'2026-11-23',family:'family-look-244',name:'Brown leather jacket + black turtleneck + beige chinos + brown Chelsea boots',image:'assets/look-244-brown-leather-jacket-black-turtleneck-beige-brown-chelsea.png?v=1',formal:3,badges:['Dinner','Weekend'],pieces:['brown-leather-jacket','black-turtleneck','beige-chinos','brown-chelsea']}
,{id:'look-245',publishedOn:'2026-11-23',family:'family-look-245',name:'Navy cardigan + light blue Oxford + light grey chinos + taupe suede sneakers',image:'assets/look-245-navy-cardigan-lightblue-lightgrey-taupe-sneakers.png?v=1',formal:2,badges:['Office','Weekend','Travel'],pieces:['navy-cardigan','light-blue-oxford','light-grey-trousers','taupe-suede-shoes']}
,{id:'look-246',publishedOn:'2026-11-23',family:'family-look-246',name:'Grey henley + dark chinos + taupe suede sneakers',image:'assets/look-246-grey-henley-dark-chinos-taupe-sneakers.png?v=1',formal:1,badges:['Weekend','Travel'],pieces:['grey-henley','dark-chinos','taupe-suede-shoes']}
,{id:'look-247',publishedOn:'2026-11-23',family:'family-look-247',name:'Beige blazer + white shirt + navy chinos + tan suede derbies',image:'assets/look-247-beige-blazer-white-shirt-navy-chinos-tan-derbies.png?v=1',formal:4,badges:['Office','Dinner'],pieces:['beige-blazer','white-shirt','navy-trousers','brown-belt','tan-suede-derbies']}
,{id:'look-summer-navy-sand',publishedOn:'2026-12-11',family:'family-summer-navy-sand',name:'Navy & Sand — Navy polo + beige shorts',image:'assets/look-summer-navy-sand.png?v=1',formal:1,badges:['Summer','Weekend','Travel'],pieces:['navy-polo','khaki-shorts','white-leather-sneakers']}
,{id:'look-summer-coastal-blue',publishedOn:'2026-12-11',family:'family-summer-coastal-blue',name:'Coastal Blue — Light blue linen shirt + navy shorts',image:'assets/look-summer-coastal-blue.png?v=1',formal:2,badges:['Summer','Weekend','Travel'],pieces:['light-blue-linen-shirt','navy-tailored-shorts','white-leather-sneakers']}
,{id:'look-summer-white-olive',publishedOn:'2026-12-11',family:'family-summer-white-olive',name:'White & Olive — White T-shirt + olive shorts',image:'assets/look-summer-white-olive.png?v=1',formal:1,badges:['Summer','Weekend','Travel'],pieces:['white-tee','olive-shorts','white-leather-sneakers']}
,{id:'look-summer-natural-riviera',publishedOn:'2026-12-11',family:'family-summer-natural-riviera',name:'Natural Riviera — White linen shirt + beige shorts',image:'assets/look-summer-natural-riviera.png?v=1',formal:2,badges:['Summer','Weekend','Travel'],pieces:['white-linen-shirt','khaki-shorts','white-leather-sneakers']}
,{id:'look-summer-tuscan',publishedOn:'2026-12-11',family:'family-summer-tuscan',name:'Tuscan Summer — White linen shirt + terracotta shorts',image:'assets/look-summer-tuscan.png?v=1',formal:2,badges:['Summer','Weekend','Travel'],pieces:['white-linen-shirt','terracotta-tailored-shorts','white-leather-sneakers']}
,{id:'look-summer-chocolate-ivory',publishedOn:'2026-12-11',family:'family-summer-chocolate-ivory',name:'Chocolate & Ivory — Chocolate linen shirt + white shorts',image:'assets/look-summer-chocolate-ivory.png?v=1',formal:2,badges:['Summer','Weekend','Travel'],pieces:['chocolate-linen-shirt','white-linen-shorts','white-leather-sneakers']}
,{id:'look-summer-portofino',publishedOn:'2026-12-11',family:'family-summer-portofino',name:'Portofino — Navy linen shirt + cream shorts',image:'assets/look-summer-portofino.png?v=1',formal:2,badges:['Summer','Weekend','Travel'],pieces:['navy-linen-shirt','cream-tailored-shorts','white-leather-sneakers']}
,{id:'look-summer-olive-coast',publishedOn:'2026-12-11',family:'family-summer-olive-coast',name:'Olive Coast — Olive linen shirt + white shorts',image:'assets/look-summer-olive-coast.png?v=1',formal:2,badges:['Summer','Weekend','Travel'],pieces:['olive-buttondown','white-linen-shorts','white-leather-sneakers']}
,{id:'look-summer-sage-riviera',publishedOn:'2026-12-11',family:'family-summer-sage-riviera',name:'Sage Riviera — Sage band-collar shirt + white shorts',image:'assets/look-summer-sage-riviera.png?v=1',formal:2,badges:['Summer','Weekend','Travel'],pieces:['sage-band-collar-shirt','white-linen-shorts','white-leather-sneakers']}
,{id:'look-summer-coastal-sand',publishedOn:'2026-12-11',family:'family-summer-coastal-sand',name:'Coastal Sand — Beige linen shirt + navy shorts',image:'assets/look-summer-coastal-sand.png?v=1',formal:2,badges:['Summer','Weekend','Travel'],pieces:['beige-linen-shirt','navy-tailored-shorts','white-leather-sneakers']}
,{id:'look-summer-total-navy',publishedOn:'2026-12-11',family:'family-summer-total-navy',name:'Total Navy — Navy linen shirt + navy shorts',image:'assets/look-summer-total-navy.png?v=1',formal:2,badges:['Summer','Weekend','Travel'],pieces:['navy-linen-shirt','navy-tailored-shorts','dark-belt','white-leather-sneakers']}
,{id:'look-summer-natural-stone',publishedOn:'2026-12-11',family:'family-summer-natural-stone',name:'Natural Stone — Ecru linen shirt + taupe shorts',image:'assets/look-summer-natural-stone.png?v=1',formal:2,badges:['Summer','Weekend','Travel'],pieces:['ecru-linen-shirt','taupe-tailored-shorts','white-leather-sneakers']}
,{id:'look-summer-urban',publishedOn:'2026-12-11',family:'family-summer-urban',name:'Urban Summer — Grey-green linen shirt + white shorts',image:'assets/look-summer-urban.png?v=1',formal:2,badges:['Summer','Weekend','Travel'],pieces:['grey-green-linen-shirt','white-linen-shorts','white-leather-sneakers']}
,{id:'look-navy-quarterzip-white-tee-charcoal-chinos-taupe-chelsea',publishedOn:'2026-12-15',family:'family-navy-quarterzip-white-tee-charcoal-chinos-taupe-chelsea',name:'Navy quarter-zip + white T-shirt + charcoal chinos + taupe Chelsea boots',image:'assets/look-navy-quarterzip-white-tee-charcoal-chinos-taupe-chelsea.png?v=1',formal:2,badges:['Transition','Office','Weekend','Travel'],pieces:['navy-quarterzip','white-tee','charcoal-trousers','taupe-suede-chelsea']}
,{"id":"look-navy-quarterzip-dark-denim-navy-chelsea","publishedOn":"2026-12-17","family":"family-navy-quarterzip-dark-denim-navy-chelsea","name":"Navy quarter-zip + dark denim + navy Chelsea boots","image":"assets/look-navy-quarterzip-dark-denim-navy-chelsea.webp?v=1","formal":2,"badges":["Transition","Office","Weekend","Travel"],"pieces":["navy-quarterzip","white-tee","dark-denim","owned-navy-suede-chelsea"]}
,{"id":"look-all-black-blazer","publishedOn":"2026-12-15","family":"family-all-black-blazer","name":"Black blazer + black T-shirt + black dress trousers","image":"assets/look-all-black-blazer.webp?v=1","formal":4,"badges":["Dinner","Office"],"pieces":["black-blazer","black-tee","black-dress-trousers","dark-belt","dark-loafers"]}
,{"id":"look-black-tee-black-trousers-suede-loafers","publishedOn":"2026-12-15","family":"family-look-112","name":"Black T-shirt + black dress trousers + brown suede loafers","image":"assets/look-black-tee-black-trousers-suede-loafers.webp?v=1","formal":3,"badges":["Dinner","Weekend"],"pieces":["black-tee","black-dress-trousers","dark-belt","darkbrown-suede-loafers"]}
,{"id":"look-lightblue-shirt-dark-green-chinos","publishedOn":"2026-12-15","family":"family-lightblue-shirt-dark-green-chinos","name":"Light blue dress shirt + dark green chinos + brown cap-toes","image":"assets/look-lightblue-shirt-dark-green-chinos.webp?v=1","formal":3,"badges":["Office","Dinner","Weekend"],"pieces":["light-blue-dress-shirt","owned-dark-green-chinos","brown-belt","owned-brown-leather-captoe"]}
,{"id":"look-navy-polo-cream-linen","publishedOn":"2026-12-15","family":"family-navy-polo-cream-linen","name":"Navy polo + cream linen trousers + brown loafers","image":"assets/look-navy-polo-cream-linen.webp?v=1","formal":2,"badges":["Summer","Weekend","Dinner","Travel"],"pieces":["navy-polo","cream-linen-trousers","brown-loafers"]}
,{"id":"look-navy-short-sleeve-cream-linen","publishedOn":"2026-12-15","family":"family-navy-short-sleeve-cream-linen","name":"Navy short-sleeve linen shirt + cream linen trousers","image":"assets/look-navy-short-sleeve-cream-linen.webp?v=1","formal":2,"badges":["Summer","Weekend","Dinner","Travel"],"pieces":["navy-short-sleeve-linen-shirt","cream-linen-trousers","brown-loafers"]}
,{"id":"look-white-tee-chocolate-linen","publishedOn":"2026-12-15","family":"family-white-tee-chocolate-linen","name":"White T-shirt + chocolate linen trousers + brown sandals","image":"assets/look-white-tee-chocolate-linen.webp?v=1","formal":1,"badges":["Summer","Weekend","Travel"],"pieces":["white-tee","chocolate-linen-trousers","brown-sandals"]}
,{"id":"look-grey-blazer-white-navy-brown-captoe","publishedOn":"2026-12-18","family":"family-grey-blazer-white-shirt-navy-dress","name":"Grey blazer + navy dress trousers + brown cap-toes","image":"assets/look-grey-blazer-white-navy-brown-captoe.webp?v=1","formal":4,"badges":["Transition","Office","Dinner"],"pieces":["grey-blazer","white-shirt","navy-dress-trousers","brown-belt","owned-brown-leather-captoe"]}
,{"id":"look-olive-safari-blazer-light-blue-ecru","publishedOn":"2026-12-18","family":"family-olive-safari-blazer-light-blue-ecru","name":"Olive safari blazer + light blue shirt + ecru chinos","image":"assets/look-olive-safari-blazer-light-blue-ecru.webp?v=1","formal":3,"badges":["Transition","Office","Dinner","Weekend"],"pieces":["olive-safari-blazer","light-blue-oxford","cream-chinos","brown-belt","darkbrown-suede-loafers"]}
,{"id":"look-navy-cardigan-check-grey-chukka","publishedOn":"2026-12-18","family":"family-navy-cardigan-check-grey-chukka","name":"Navy cardigan + check shirt + charcoal chinos","image":"assets/look-navy-cardigan-check-grey-chukka.webp?v=1","formal":3,"badges":["Transition","Office","Weekend"],"pieces":["navy-cardigan","owned-rwb-check-shirt","charcoal-trousers","brown-belt","darkbrown-suede-chukka"]}
,{"id":"look-charcoal-overcoat-grey-knit-denim","publishedOn":"2026-12-18","family":"family-charcoal-overcoat-grey-knit-denim","name":"Charcoal overcoat + grey crewneck + dark denim","image":"assets/look-charcoal-overcoat-grey-knit-denim.webp?v=1","formal":3,"badges":["Winter","Office","Dinner","Weekend"],"pieces":["charcoal-overcoat","grey-crewneck","dark-denim","dark-belt","darkbrown-leather-service-boots"]}
,{"id":"look-grey-crewneck-blue-oxford-black-chinos","publishedOn":"2026-12-18","family":"family-grey-crewneck-blue-oxford-black-chinos","name":"Grey crewneck + light blue Oxford + black chinos","image":"assets/look-grey-crewneck-blue-oxford-black-chinos.webp?v=1","formal":2,"badges":["Transition","Office","Weekend"],"pieces":["grey-crewneck","light-blue-oxford","black-chinos","white-leather-sneakers"]}
,{"id":"look-cream-quarterzip-blue-oxford-navy","publishedOn":"2026-12-18","family":"family-cream-quarterzip-blue-oxford-navy","name":"Cream quarter-zip + light blue Oxford + navy chinos","image":"assets/look-cream-quarterzip-blue-oxford-navy.webp?v=1","formal":2,"badges":["Transition","Office","Weekend","Travel"],"pieces":["beige-quarterzip","light-blue-oxford","navy-trousers","white-retro-gum-sneakers"]}
,{"id":"look-camel-overcoat-forest-green-black-chelsea","publishedOn":"2026-12-18","family":"family-camel-overcoat-forest-green-black-chelsea","name":"Camel overcoat + forest green crewneck + black Chelsea boots","image":"assets/look-camel-overcoat-forest-green-black-chelsea.webp?v=1","formal":3,"badges":["Winter","Office","Dinner","Weekend"],"pieces":["camel-overcoat","dark-green-crewneck-sweater","black-dress-trousers","black-chelsea"]}
],
pieces:[
{id:'owned-dark-brown-leather-cafe-racer',name:'Brown leather café racer',shopQuery:'Dark brown leather café racer jacket',category:'Outerwear',status:'owned'},
{id:'owned-blue-tailored-waistcoat',name:'Blue pinstripe waistcoat',shopQuery:'Blue micro-stripe tailored waistcoat',category:'Top',status:'owned'},
{id:'owned-dark-burgundy-silk-tie',name:'Burgundy silk tie',shopQuery:'Dark burgundy silk tie',category:'Accessory',status:'owned'},
{id:'dark-green-crewneck-sweater',name:'Forest green crewneck sweater',category:'Top',status:'owned'},
{"id":"navy-wool-shirt-jacket","name":"Navy wool shirt jacket","category":"Outerwear","status":"missing"},
{"id":"brown-knit-quarterzip","name":"Brown quarter-zip sweater","shopQuery":"Brown quarter-zip knit sweater","category":"Top","status":"missing"},
{"id":"charcoal-denim","name":"Washed charcoal jeans","category":"Pants","status":"missing"},
{"id":"grey-suede-court-sneakers","name":"Grey suede court sneakers","category":"Shoes","status":"missing"},
{"id":"cream-joggers","name":"Cream joggers","shopQuery":"Cream pocketless lightweight joggers","category":"Pants","status":"missing","styleNote":"Lightweight drawstring joggers with cuffed ankles and no pockets."},
{"id":"navy-lightweight-joggers","name":"Navy lightweight joggers","category":"Pants","status":"missing"},
{"id":"tobacco-workwear-overshirt","name":"Tobacco workwear overshirt","category":"Outerwear","status":"missing"},
{"id":"black-denim","name":"Black jeans","category":"Pants","status":"missing"},
{"id":"beige-long-sleeve-polo","name":"Beige long-sleeve polo","category":"Top","status":"missing"},
{"id":"taupe-suede-trucker","name":"Taupe suede trucker jacket","category":"Outerwear","status":"missing"},
{"id":"taupe-suede-chelsea","name":"Taupe suede Chelsea boots","category":"Shoes","status":"missing"},
{"id":"taupe-suede-bomber","name":"Taupe suede bomber","shopQuery":"Taupe suede zip bomber jacket","category":"Outerwear","status":"missing"},
{id:'black-fullzip-sweatshirt-jacket',name:'Black zip sweatshirt jacket',shopQuery:'Black full-zip sweatshirt jacket',category:'Outerwear',status:'missing'},
{id:'olive-polo',name:'Olive polo',category:'Top',status:'missing'},
{id:'black-lightweight-joggers',name:'Black lightweight joggers',category:'Pants',status:'missing'},
{id:'white-long-sleeve-crew-neck-tee',name:'White long-sleeve T-shirt',shopQuery:'White long-sleeve crewneck T-shirt',category:'Top',status:'missing'},
{id:'owned-md-navy-quilted-vest',name:'Navy quilted vest',brand:'Massimo Dutti',category:'Outerwear',status:'owned'},
{id:'light-grey-crewneck-sweatshirt',name:'Light grey crewneck sweatshirt',category:'Top',status:'missing'},
{id:'cream-cable-knit-turtleneck',name:'Cream cable-knit turtleneck',shopQuery:'Cream cable-knit turtleneck sweater',category:'Top',status:'missing'},
{id:'owned-br-periwinkle-dress-shirt',name:'Periwinkle dress shirt',brand:'Banana Republic',description:'Standard-fit wrinkle-resistant dress shirt. Pale blue with a subtle violet undertone and fine woven texture; distinct from the light blue dress shirt and Oxford.',category:'Top',status:'owned'},
{id:'navy-quarterzip',name:'Navy quarter-zip sweater',shopQuery:'Navy quarter-zip knit sweater',category:'Top',status:'owned'},
{id:'green-polo',name:'Green polo',category:'Top',status:'missing'},
{id:'charcoal-polo',name:'Charcoal polo',category:'Top',status:'missing'},
{id:'burgundy-polo',name:'Burgundy polo',category:'Top',status:'missing'},
{id:'white-polo',name:'White polo',category:'Top',status:'owned'},
{id:'navy-polo',name:'Navy polo',category:'Top',status:'owned'},
{id:'grey-polo',name:'Grey polo',category:'Top',status:'missing'},
{id:'light-blue-oxford',name:'Light blue Oxford shirt',category:'Top',status:'owned'},
{id:'white-shirt',name:'White button-up shirt',category:'Top',status:'missing'},
{id:'white-tee',name:'White T-shirt',shopQuery:'White crewneck T-shirt',category:'Top',status:'missing'},
{id:'grey-tee',name:'Blue-grey T-shirt',shopQuery:'Blue-grey crewneck T-shirt',category:'Top',status:'owned'},
{id:'dark-crewneck',name:'Charcoal crewneck sweater',shopQuery:'Dark charcoal crewneck sweater',category:'Top',status:'missing'},
{id:'navy-crewneck',name:'Navy crewneck sweater',category:'Top',status:'missing'},
{id:'black-turtleneck',name:'Black turtleneck',category:'Top',status:'missing'},
{id:'navy-henley',name:'Navy henley',category:'Top',status:'owned'},
{id:'grey-henley',name:'Grey henley',category:'Top',status:'missing'},
{id:'khaki-chinos',name:'Khaki chinos',category:'Pants',status:'missing'},
{id:'charcoal-trousers',name:'Charcoal chinos',category:'Pants',status:'missing'},
{id:'navy-trousers',name:'Navy chinos',category:'Pants',status:'owned'},
{id:'grey-trousers',name:'Grey chinos',category:'Pants',status:'owned'},
{id:'taupe-trousers',name:'Taupe chinos',category:'Pants',status:'missing'},
{id:'light-grey-trousers',name:'Light grey chinos',category:'Pants',status:'missing'},
{id:'beige-chinos',name:'Beige chinos',category:'Pants',status:'owned'},
{id:'dark-chinos',name:'Dark chinos',category:'Pants',status:'missing'},
{id:'dark-denim',name:'Dark denim',category:'Pants',status:'owned'},
{id:'blue-denim',name:'Blue denim',category:'Pants',status:'missing'},
{id:'brown-loafers',name:'Cognac loafers',shopQuery:'Cognac leather loafers',category:'Shoes',status:'owned'},
{id:'dark-loafers',name:'Dark loafers',category:'Shoes',status:'missing'},
{id:'brown-casual-shoes',name:'Brown casual shoes',category:'Shoes',status:'missing'},
{id:'white-leather-sneakers',name:'White leather sneakers',category:'Shoes',status:'owned'},
{id:'navy-leather-sneakers',name:'Navy sneakers',category:'Shoes',status:'owned'},
{id:'tan-chelsea',name:'Tan suede Chelsea boots',category:'Shoes',status:'missing'},
{id:'tan-suede-derbies',name:'Tan suede derbies',category:'Shoes',status:'missing'},
{id:'brown-chelsea',name:'Dark brown leather Chelsea boots',category:'Shoes',status:'owned'},
{id:'black-chelsea',name:'Black leather Chelsea boots',category:'Shoes',status:'missing'},
{id:'taupe-suede-shoes',name:'Taupe suede sneakers',category:'Shoes',status:'owned'},
{id:'brown-belt',name:'Brown belt',category:'Accessory',status:'owned'},
{id:'dark-belt',name:'Dark belt',category:'Accessory',status:'owned'},
{id:'navy-blazer',name:'Navy blazer',category:'Outerwear',status:'missing'},
{id:'beige-blazer',name:'Light beige unstructured blazer',category:'Outerwear',status:'missing'},
{id:'grey-blazer',name:'Grey blazer',category:'Outerwear',status:'missing'},
{id:'black-blazer',name:'Black tailored blazer',category:'Outerwear',status:'owned'},
{id:'navy-bomber',name:'Navy casual jacket',category:'Outerwear',status:'missing'},
{id:'charcoal-cardigan',name:'Charcoal cardigan',category:'Outerwear',status:'missing'},
{id:'charcoal-overcoat',name:'Charcoal overcoat',category:'Outerwear',status:'missing'},
{id:'light-blue-linen-shirt',name:'Light blue linen shirt',category:'Top',status:'missing'},
{id:'white-linen-shirt',name:'White linen shirt',category:'Top',status:'owned'},
{id:'pink-linen-shirt',name:'Pink linen shirt',category:'Top',status:'owned'},
{id:'beige-linen-shirt',name:'Beige linen shirt',category:'Top',status:'owned'},
{id:'navy-linen-shirt',name:'Navy linen shirt',category:'Top',status:'owned'},
{id:'denim-shorts',name:'Denim shorts',category:'Pants',status:'missing'},
{id:'olive-shorts',name:'Olive tailored shorts',category:'Pants',status:'missing'},
{id:'grey-shorts',name:'Grey tailored shorts',category:'Pants',status:'missing'},
{id:'cream-linen-trousers',name:'Cream linen trousers',category:'Pants',status:'owned'},
{id:'navy-linen-trousers',name:'Navy linen trousers',category:'Pants',status:'owned'},
{id:'taupe-linen-trousers',name:'Taupe linen trousers',category:'Pants',status:'missing'},
{id:'beige-espadrilles',name:'Beige espadrilles',category:'Shoes',status:'missing'},
{id:'brown-sandals',name:'Brown leather sandals',category:'Shoes',status:'owned'},
{id:'navy-slip-ons',name:'Navy slip-on shoes',category:'Shoes',status:'missing'},
{id:'black-leather-jacket',name:'Black leather jacket',category:'Outerwear',status:'missing'},
{id:'brown-leather-jacket',name:'Brown leather jacket with shirt collar',category:'Outerwear',status:'missing'},
{id:'brown-suede-jacket',name:'Brown suede jacket',category:'Outerwear',status:'missing'},
{id:'blue-denim-jacket',name:'Blue denim jacket',category:'Outerwear',status:'missing'},
{id:'cream-chinos',name:'Cream chinos',category:'Pants',status:'missing'},
{id:'cognac-suede-jacket',name:'Cognac suede jacket',category:'Outerwear',status:'missing'},
{id:'camel-overcoat',name:'Camel overcoat',category:'Outerwear',status:'missing'},
{id:'grey-crewneck',name:'Grey crewneck sweater',category:'Top',status:'missing'},
{id:'olive-trousers',name:'Olive tailored trousers',category:'Pants',status:'missing'},
{id:'stone-shirt',name:'Stone button-up shirt',category:'Top',status:'missing'},
{id:'light-grey-vneck-sweater',name:'Light grey V-neck sweater',category:'Top',status:'missing'},
{id:'olive-overshirt',name:'Olive overshirt',category:'Outerwear',status:'missing'},
{id:'black-polo',name:'Black polo',category:'Top',status:'owned'},
{id:'cream-knit-sweater',name:'Cream knit sweater',category:'Top',status:'missing'},
{id:'olive-tee',name:'Olive T-shirt',shopQuery:'Olive crewneck T-shirt',category:'Top',status:'missing'},
{id:'tan-knit-sweater',name:'Tan knit sweater',category:'Top',status:'missing'},
{id:'black-overcoat',name:'Black overcoat',category:'Outerwear',status:'missing'},
{id:'brown-overcoat',name:'Brown overcoat',category:'Outerwear',status:'missing'},
{id:'black-tee',name:'Black T-shirt',shopQuery:'Black crewneck T-shirt',category:'Top',status:'missing'},
{id:'green-buttonup',name:'Green button-up shirt',category:'Top',status:'missing'},
{id:'burgundy-knit-polo',name:'Burgundy knit polo',category:'Top',status:'missing'},
{id:'striped-blue-linen-shirt',name:'Blue striped linen shirt',category:'Top',status:'missing'},
{id:'white-linen-shorts',name:'White linen shorts',category:'Pants',status:'owned'},
{id:'tan-espadrilles',name:'Tan espadrilles',category:'Shoes',status:'missing'},
{id:'tan-overshirt',name:'Tan cotton overshirt',shopQuery:'Light tan cotton overshirt',category:'Outerwear',status:'missing'},
{id:'olive-cable-knit-sweater',name:'Olive cable-knit sweater',shopQuery:'Olive cable-knit crewneck sweater',category:'Top',status:'missing'},
{id:'beige-quarterzip',name:'Beige quarter-zip sweater',shopQuery:'Beige quarter-zip knit sweater',category:'Top',status:'missing'},
{id:'brown-ribbed-crewneck',name:'Brown ribbed crewneck sweater',category:'Top',status:'missing'},
{id:'olive-buttondown',name:'Olive button-down',shopQuery:'Olive button-down shirt',category:'Top',status:'missing'},
{id:'beige-buttondown',name:'Beige button-down shirt',category:'Top',status:'missing'},
{id:'lightgrey-polo',name:'Light grey polo shirt',category:'Top',status:'missing'},
{id:'chocolate-trousers',name:'Chocolate trousers',shopQuery:'Chocolate brown trousers',category:'Pants',status:'missing'},
{id:'navy-tee',name:'Navy T-shirt',category:'Top',status:'missing'},
{id:'khaki-shorts',name:'Khaki shorts',category:'Pants',status:'owned'},
{id:'navy-tailored-shorts',name:'Navy tailored shorts',category:'Pants',status:'owned'},
{id:'black-sneakers',name:'Black sneakers',category:'Shoes',status:'missing'},
{id:'offwhite-tee',name:'Off-white T-shirt',shopQuery:'Off-white crewneck T-shirt',category:'Top',status:'missing'},
{id:'owned-grey-quarterzip',name:'Light grey quarter-zip sweater',shopQuery:'Light grey quarter-zip knit sweater',category:'Top',status:'owned'},
{id:'owned-brown-buckle-chelsea',name:'Brown buckle Chelsea boots',shopQuery:'Dark brown leather Chelsea boots with buckle',category:'Shoes',status:'owned'},
{id:'owned-lightblue-microcheck-shirt',name:'Light blue micro-check button-down shirt',category:'Top',status:'owned'},
{id:'owned-black-vneck',name:'Black V-neck sweater',category:'Top',status:'owned'},
{id:'owned-green-crewneck',name:'Sage crewneck sweater',category:'Top',status:'owned'},
{id:'owned-france-blue-henley',name:'Bright blue short-sleeve henley',category:'Top',status:'owned'},
{id:'owned-white-henley',name:'White short-sleeve henley',category:'Top',status:'owned'},
{id:'owned-cream-buttondown',name:'Cream button-down',category:'Top',status:'owned'},
{id:'owned-blue-gingham-shirt',name:'Blue gingham shirt',shopQuery:'Blue gingham button-down shirt',category:'Top',status:'owned'},
{id:'owned-rwb-check-shirt',name:'Red-blue check shirt',shopQuery:'Red white and blue check button-down shirt',category:'Top',status:'owned'},
{id:'owned-dark-green-chinos',name:'Dark green chinos',category:'Pants',status:'owned'},
{id:'owned-olive-lightweight-joggers',name:'Olive lightweight joggers',category:'Pants',status:'owned'},
{id:'owned-beige-lightweight-joggers',name:'Beige lightweight joggers',category:'Pants',status:'owned'},
{id:'owned-darkbrown-suede-captoe-shoe',name:'Dark brown suede cap-toe dress shoes',category:'Shoes',status:'owned'},
{id:'owned-darkbrown-suede-italian-laceup',name:'Brown suede lace-ups',shopQuery:'Dark brown suede Italian lace-up shoes',category:'Shoes',status:'owned'},
{id:'owned-navy-suede-chelsea',name:'Navy suede Chelsea boots',category:'Shoes',status:'owned'},
{id:'owned-black-leather-captoe',name:'Black leather cap-toes',shopQuery:'Black leather cap-toe dress shoes',category:'Shoes',status:'owned'},
{id:'owned-navy-suede-brogue',name:'Navy suede brogues',category:'Shoes',status:'owned'},
{id:'owned-brown-leather-captoe',name:'Brown leather cap-toes',shopQuery:'Brown leather cap-toe dress shoes',category:'Shoes',status:'owned'},
{id:'owned-darkbrown-suede-chelsea',name:'Dark brown suede Chelsea boots',category:'Shoes',status:'owned'},
{id:'owned-br-cognac-sneakers',name:'Cognac leather sneakers',category:'Shoes',status:'owned'},
{id:'navy-vneck-sweater',name:'Navy V-neck sweater',category:'Top',status:'missing'},
{id:'light-blue-crewneck',name:'Light blue crewneck sweater',category:'Top',status:'missing'},
{id:'cream-crewneck-sweater',name:'Cream crewneck sweater',category:'Top',status:'missing'},
{id:'charcoal-quarterzip',name:'Charcoal quarter-zip sweater',category:'Top',status:'missing'},
{id:'sky-blue-striped-dress-shirt',name:'Sky blue striped dress shirt',category:'Top',status:'missing'},
{id:'light-blue-dress-shirt',name:'Light blue dress shirt',category:'Top',status:'missing'},
{id:'black-chinos',name:'Black chinos',category:'Pants',status:'missing'},
{id:'black-dress-trousers',name:'Black dress trousers',category:'Pants',status:'missing'},
{id:'dark-charcoal-dress-trousers',name:'Dark charcoal dress trousers',category:'Pants',status:'missing'},
{id:'grey-dress-trousers',name:'Grey dress trousers',category:'Pants',status:'missing'},
{id:'navy-dress-trousers',name:'Navy dress trousers',category:'Pants',status:'owned'},
{id:'darkbrown-suede-loafers',name:'Dark brown suede loafers',category:'Shoes',status:'missing'}
,{id:'navy-zip-hoodie',name:'Navy zip hoodie',shopQuery:'Navy zip-front hoodie',category:'Outerwear',status:'missing'}
,{id:'olive-henley',name:'Olive long-sleeve henley',category:'Top',status:'missing'}
,{id:'grey-overshirt',name:'Grey structured overshirt',category:'Outerwear',status:'missing'}
,{id:'taupe-blazer',name:'Taupe-brown unstructured blazer',category:'Outerwear',status:'missing'}
,{id:'navy-cardigan',name:'Navy button cardigan',category:'Outerwear',status:'missing'}
,{id:'navy-tie',name:'Dark navy silk tie',category:'Accessory',status:'missing'}
,{id:'terracotta-tailored-shorts',name:'Terracotta tailored shorts',category:'Pants',status:'missing'}
,{id:'chocolate-linen-shirt',name:'Chocolate linen shirt',category:'Top',status:'missing'}
,{id:'cream-tailored-shorts',name:'Cream tailored shorts',category:'Pants',status:'missing'}
,{id:'sage-band-collar-shirt',name:'Sage linen band-collar shirt',category:'Top',status:'missing'}
,{id:'ecru-linen-shirt',name:'Ecru linen shirt',category:'Top',status:'missing'}
,{id:'taupe-tailored-shorts',name:'Taupe tailored shorts',category:'Pants',status:'missing'}
,{id:'grey-green-linen-shirt',name:'Grey-green linen shirt',category:'Top',status:'missing'}
,{"id":"navy-short-sleeve-linen-shirt","name":"Navy short-sleeve linen shirt","category":"Top","status":"missing"}
,{"id":"chocolate-linen-trousers","name":"Chocolate linen trousers","category":"Pants","status":"missing"}
,{"id":"olive-safari-blazer","name":"Olive safari blazer","category":"Outerwear","status":"missing","shopQuery":"Olive four-pocket safari blazer for men"}
,{"id":"darkbrown-suede-chukka","name":"Dark brown suede chukka boots","category":"Shoes","status":"missing","shopQuery":"Dark brown suede lace-up chukka boots for men"}
,{"id":"darkbrown-leather-service-boots","name":"Dark brown leather service boots","category":"Shoes","status":"missing","shopQuery":"Dark brown leather lace-up service boots for men"}
,{"id":"white-retro-gum-sneakers","name":"White retro gum-sole sneakers","category":"Shoes","status":"missing","shopQuery":"White retro leather court sneakers with gum sole and black accents for men"}
],
inspirations:[
{id:'inspiration-0548',image:'assets/inspiration-0548.jpeg',title:'Warm-weather shorts',summary:'4 complete combinations',status:'Needs individual photos'},
{id:'inspiration-0549',image:'assets/inspiration-0549.jpeg',title:'Light linen trousers',summary:'3 complete combinations',status:'Needs individual photos'},
{id:'inspiration-0550',image:'assets/inspiration-0550.jpeg',title:'3F warm-weather formula',summary:'2 new shoe variants · 1 duplicate',status:'Needs individual photos'},
{id:'inspiration-0551',image:'assets/inspiration-0551.jpeg',title:'Black leather jacket',summary:'Useful outerwear reference',status:'Footwear not shown'},
{id:'inspiration-0552',image:'assets/inspiration-0552.jpeg',title:'Brown suede jacket',summary:'Useful outerwear reference',status:'Footwear not shown'},
{id:'inspiration-0553',image:'assets/inspiration-0553.jpeg',title:'Navy bomber jacket',summary:'Matches an existing wardrobe piece',status:'Footwear not shown'},
{id:'inspiration-0554',image:'assets/inspiration-0554.jpeg',title:'Blue denim jacket',summary:'Useful outerwear reference',status:'Footwear not shown'}
],
lookAliases:{
'look-69':'look-38',
'look-striped-linen-shirt-beige-chinos-loafers':'look-62'
}
};
