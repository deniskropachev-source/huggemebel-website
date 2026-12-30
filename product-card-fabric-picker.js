(() => {
const demoFabricTypes=[{id:"velour",name:"Велюр"},{id:"chenille",name:"Шенилл"},{id:"boucle",name:"Букле"},{id:"eco-leather",name:"Экокожа"},{id:"matting",name:"Рогожка"}];
const demoFabricColors=[
{id:"MAT-DEMO-01",name:"Emerald",tone:"Изумрудный",hex:"#164b3c",galleryStatus:"available"},
{id:"MAT-DEMO-02",name:"Graphite",tone:"Графитовый",hex:"#46515a",galleryStatus:"awaiting_photos"},
{id:"MAT-DEMO-03",name:"Ocean",tone:"Тёмно-синий",hex:"#244b64",galleryStatus:"awaiting_photos"},
{id:"MAT-DEMO-04",name:"Sand",tone:"Песочный",hex:"#d8cbb9",galleryStatus:"awaiting_photos"},
{id:"MAT-DEMO-05",name:"Silver",tone:"Светло-серый",hex:"#aab4bc",galleryStatus:"awaiting_photos"},
{id:"MAT-DEMO-06",name:"Ivory",tone:"Молочный",hex:"#eee7d8",galleryStatus:"awaiting_photos"},
{id:"MAT-DEMO-07",name:"Beige",tone:"Бежевый",hex:"#b99b78",galleryStatus:"awaiting_photos"},
{id:"MAT-DEMO-08",name:"Chocolate",tone:"Шоколадный",hex:"#604334",galleryStatus:"awaiting_photos"},
{id:"MAT-DEMO-09",name:"Terracotta",tone:"Терракотовый",hex:"#b9654b",galleryStatus:"awaiting_photos"},
{id:"MAT-DEMO-10",name:"Burgundy",tone:"Бордовый",hex:"#702d3b",galleryStatus:"awaiting_photos"}];
const carminaSampleByColor={"MAT-DEMO-01":"Aqua","MAT-DEMO-02":"Ebony","MAT-DEMO-03":"Denim","MAT-DEMO-04":"Truffle","MAT-DEMO-05":"Silver","MAT-DEMO-06":"Cream","MAT-DEMO-07":"Truffle","MAT-DEMO-08":"Chocolate","MAT-DEMO-09":"Red","MAT-DEMO-10":"Mulberry"};
const primeiraSampleByColor={"MAT-DEMO-01":"Forest","MAT-DEMO-02":"Asphalt","MAT-DEMO-03":"Marine","MAT-DEMO-04":"Putty","MAT-DEMO-05":"Silver","MAT-DEMO-06":"Putty","MAT-DEMO-07":"Mushroom","MAT-DEMO-08":"Tobacco","MAT-DEMO-09":"Paprika","MAT-DEMO-10":"Burgundy"};
const defaultFabricSampleByColor={"MAT-DEMO-01":"Bottle","MAT-DEMO-02":"Silver","MAT-DEMO-03":"Navy","MAT-DEMO-04":"Putty","MAT-DEMO-05":"Silver","MAT-DEMO-06":"Putty","MAT-DEMO-07":"Putty","MAT-DEMO-08":"Stone","MAT-DEMO-09":"Terracotta","MAT-DEMO-10":"Damson"};
const getPreferredFabricSampleByColor=name=>name==="Carmina"?carminaSampleByColor:name==="Primeira"?primeiraSampleByColor:defaultFabricSampleByColor;
const romanticaSwatchSprite="data:image/webp;base64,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";
const demoFabricCollectionsByType={
 velour:[
  {id:"01",name:"Segunda",photo:"/huggemebel-website/assets/fabrics/segunda-fan.webp?v=20261228",description:"Трикотажный велюр для обивки мебели и штор.",shades:"21 оттенок",article:"Каталог Agua Fabrics",composition:"100% обработанный полиэстер",density:"320 г/м² ±5%",abrasion:"Более 50 000 циклов Мартиндейла",care:"По инструкции производителя",source:"https://www.aguafabrics.com/collections/segunda",samples:[
   {id:"Putty",name:"Putty",ru:"Путти",hex:"#b9aa95",photo:"/huggemebel-website/assets/fabrics/segunda-swatch-grid.webp?v=20261228",position:"0% 0%"},
   {id:"Stone",name:"Stone",ru:"Стоун",hex:"#877f73",photo:"/huggemebel-website/assets/fabrics/segunda-swatch-grid.webp?v=20261228",position:"33.333% 0%"},
   {id:"Silver",name:"Silver",ru:"Серебристый",hex:"#aeb4b8",photo:"/huggemebel-website/assets/fabrics/segunda-swatch-grid.webp?v=20261228",position:"66.667% 0%"},
   {id:"Apple",name:"Apple",ru:"Яблочный",hex:"#87945c",photo:"/huggemebel-website/assets/fabrics/segunda-swatch-grid.webp?v=20261228",position:"100% 0%"},
   {id:"Bottle",name:"Bottle",ru:"Бутылочный",hex:"#164b40",photo:"/huggemebel-website/assets/fabrics/segunda-swatch-grid.webp?v=20261228",position:"0% 100%"},
   {id:"Petrol",name:"Petrol",ru:"Петроль",hex:"#14565a",photo:"/huggemebel-website/assets/fabrics/segunda-swatch-grid.webp?v=20261228",position:"33.333% 100%"},
   {id:"Navy",name:"Navy",ru:"Тёмно-синий",hex:"#243d57",photo:"/huggemebel-website/assets/fabrics/segunda-swatch-grid.webp?v=20261228",position:"66.667% 100%"},
   {id:"Terracotta",name:"Terracotta",ru:"Терракотовый",hex:"#a85e49",photo:"/huggemebel-website/assets/fabrics/segunda-swatch-grid.webp?v=20261228",position:"100% 100%"}
  ]},
  {id:"02",name:"Carmina",photo:"/huggemebel-website/assets/fabrics/carmina-aqua.webp?v=20261229",description:"Велюр с мягкой поверхностью и эффектом crushed.",shades:"14 оттенков",article:"Каталог Agua Fabrics",composition:"100% обработанный полиэстер",density:"340 г/м² ±5%",abrasion:"Более 50 000 циклов Мартиндейла",care:"По инструкции производителя",source:"https://www.aguafabrics.com/collections/carmina",samples:[
   {id:"Amethyst",name:"Amethyst",ru:"Аметист",hex:"#807185",photo:"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/CARMINA-AMETHYST/thumb.webp"},
   {id:"Aqua",name:"Aqua",ru:"Аква",hex:"#3b7180",photo:"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/CARMINA-AQUA/thumb.webp"},
   {id:"Chocolate",name:"Chocolate",ru:"Шоколадный",hex:"#59443a",photo:"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/CARMINA-CHOCOLATE/thumb.webp"},
   {id:"Cream",name:"Cream",ru:"Кремовый",hex:"#e8dfce",photo:"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/CARMINA-CREAM/thumb.webp"},
   {id:"Denim",name:"Denim",ru:"Деним",hex:"#536a7b",photo:"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/CARMINA-DENIM/thumb.webp"},
   {id:"Ebony",name:"Ebony",ru:"Угольный",hex:"#303234",photo:"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/CARMINA-EBONY/thumb.webp"},
   {id:"Fuschia",name:"Fuschia",ru:"Фуксия",hex:"#a54362",photo:"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/CARMINA-FUSCHIA/thumb.webp"},
   {id:"Ice",name:"Ice",ru:"Ледяной",hex:"#d7dbdc",photo:"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/CARMINA-ICE/thumb.webp"},
   {id:"Lavender",name:"Lavender",ru:"Лавандовый",hex:"#a59cac",photo:"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/CARMINA-LAVENDER/thumb.webp"},
   {id:"Mulberry",name:"Mulberry",ru:"Малберри",hex:"#633e50",photo:"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/CARMINA-MULBERRY/thumb.webp"},
   {id:"Purple",name:"Purple",ru:"Фиолетовый",hex:"#59485f",photo:"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/CARMINA-PURPLE/thumb.webp"},
   {id:"Red",name:"Red",ru:"Красный",hex:"#91404a",photo:"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/CARMINA-RED/thumb.webp"},
   {id:"Silver",name:"Silver",ru:"Серебристый",hex:"#a5aaad",photo:"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/CARMINA-SILVER/thumb.webp"},
   {id:"Truffle",name:"Truffle",ru:"Трюфельный",hex:"#8a7664",photo:"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/CARMINA-TRUFFLE/thumb.webp"}
  ]},
  {"id":"03","name":"Primeira","photo":"/huggemebel-website/assets/fabrics/primeira-artichoke.webp?v=20261229","description":"Износостойкий велюр для интенсивной эксплуатации и коммерческих интерьеров.","shades":"30 оттенков","article":"Каталог Agua Fabrics","composition":"100% обработанный полиэстер","density":"Уточняется по артикулу","abrasion":"Уточняется по артикулу","care":"По инструкции производителя","source":"https://www.aguafabrics.com/collections/primeira","samples":[{"id":"Blush Pink","name":"Blush Pink","ru":"Розовый","hex":"#c99399","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-BLUSH-PINK/thumb.webp"},{"id":"Clay","name":"Clay","ru":"Глиняный","hex":"#b77869","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-CLAY/thumb.webp"},{"id":"Artichoke","name":"Artichoke","ru":"Артишок","hex":"#55513a","photo":"/huggemebel-website/assets/fabrics/primeira-artichoke.webp?v=20261229"},{"id":"Tumeric","name":"Tumeric","ru":"Куркума","hex":"#b79a44","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-TUMERIC/thumb.webp"},{"id":"Mauve","name":"Mauve","ru":"Мов","hex":"#8e777d","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-MAUVE/thumb.webp"},{"id":"Cerise","name":"Cerise","ru":"Вишнёвый","hex":"#a52a5d","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-CERISE/thumb.webp"},{"id":"Apple Green","name":"Apple Green","ru":"Яблочно-зелёный","hex":"#77884e","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-APPLE-GREEN/thumb.webp"},{"id":"Paprika","name":"Paprika","ru":"Паприка","hex":"#a34b38","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-PAPRIKA/thumb.webp"},{"id":"Burgundy","name":"Burgundy","ru":"Бордовый","hex":"#633340","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-BURGUNDY/thumb.webp"},{"id":"Marine","name":"Marine","ru":"Морской","hex":"#263f56","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-MARINE/thumb.webp"},{"id":"Aqua","name":"Aqua","ru":"Аква","hex":"#3b6a69","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-AQUA/thumb.webp"},{"id":"Marigold","name":"Marigold","ru":"Золотистый","hex":"#a86b32","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-MARIGOLD/thumb.webp"},{"id":"Aubergine","name":"Aubergine","ru":"Баклажановый","hex":"#4a3848","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-AUBERGINE/thumb.webp"},{"id":"Mallard","name":"Mallard","ru":"Тёмно-бирюзовый","hex":"#305756","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-MALLARD/thumb.webp"},{"id":"Forest","name":"Forest","ru":"Лесной","hex":"#27483c","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-FOREST/thumb.webp"},{"id":"Cinnamon","name":"Cinnamon","ru":"Коричный","hex":"#826343","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-CINNAMON/thumb.webp"},{"id":"Putty","name":"Putty","ru":"Серо-бежевый","hex":"#b6aa98","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-PUTTY/thumb.webp"},{"id":"Silver","name":"Silver","ru":"Серебристый","hex":"#aab0b3","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-SILVER/thumb.webp"},{"id":"Coffee","name":"Coffee","ru":"Кофейный","hex":"#8a7668","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-COFFEE/thumb.webp"},{"id":"Dolphin","name":"Dolphin","ru":"Дельфин","hex":"#777a7b","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-DOLPHIN/thumb.webp"},{"id":"Grey","name":"Grey","ru":"Серый","hex":"#6e7071","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-GREY/thumb.webp"},{"id":"Tempest","name":"Tempest","ru":"Штормовой","hex":"#535c68","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-TEMPEST/thumb.webp"},{"id":"Tobacco","name":"Tobacco","ru":"Табачный","hex":"#765944","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-TOBACCO/thumb.webp"},{"id":"Mole","name":"Mole","ru":"Тауп","hex":"#685d55","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-MOLE/thumb.webp"},{"id":"Slate","name":"Slate","ru":"Сланцевый","hex":"#4f5356","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-SLATE/thumb.webp"},{"id":"Pacific","name":"Pacific","ru":"Тихоокеанский","hex":"#234953","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-PACIFIC/thumb.webp"},{"id":"Mushroom","name":"Mushroom","ru":"Грибной","hex":"#82786d","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-MUSHROOM/thumb.webp"},{"id":"Asphalt","name":"Asphalt","ru":"Асфальт","hex":"#35383b","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-ASPHALT/thumb.webp"},{"id":"Steel","name":"Steel","ru":"Стальной","hex":"#626b70","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-STEEL/thumb.webp"},{"id":"Black","name":"Black","ru":"Чёрный","hex":"#292a2b","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-BLACK/thumb.webp"}]}
 ],
 chenille:[
  {id:"01",name:"Romantica",photo:"https://lipeck.textile.plus/i/solutionstp_detail/811838.jpg",description:"Дизайнерский шенилл с эффектом вязки и рисунком «ёлочка».",shades:"18+ оттенков",article:"Каталог Textile Plus",composition:"100% полиэстер (лицевая сторона и флисовая основа)",density:"400 ±30 г/м²",abrasion:"120 000 циклов Мартиндейла",care:"По инструкции производителя",source:"https://lipeck.textile.plus/catalog/detail/610/romantica.html",samples:[{id:"Navy",name:"Romantica Navy",ru:"Романтика Балтика",hex:"#1d3654",position:"0% 0%"},{id:"Pebble",name:"Romantica Pebble",ru:"Романтика Галька",hex:"#aaa9a5",position:"33.333% 0%"},{id:"Pine",name:"Romantica Pine",ru:"Романтика Сосна",hex:"#33483e",position:"66.666% 0%"},{id:"Rust",name:"Romantica Rust",ru:"Романтика Ржавчина",hex:"#b86a55",position:"100% 0%"},{id:"Silver",name:"Romantica Silver",ru:"Романтика Серебро",hex:"#92979a",position:"0% 100%"},{id:"Steel",name:"Romantica Steel",ru:"Романтика Сталь",hex:"#777a78",position:"33.333% 100%"},{id:"Sugar",name:"Romantica Sugar",ru:"Романтика Сахар",hex:"#d0d0c8",position:"66.666% 100%"},{id:"Yellow",name:"Romantica Yellow",ru:"Романтика Жёлтый",hex:"#c49a22",position:"100% 100%"}]},
  {id:"02",name:"Oruga",photo:"https://www.aguafabrics.com/images/jcogs_img_pro/cache/agua_fabrics_f_oruga_crow_150mmx150mm_300dpi__28de80__85c7ee77b592efd37c708d046a02472fd2511293.webp",description:"Мягкий шенилл с объёмной фактурой для обивки мебели.",shades:"16 оттенков",article:"Каталог Agua Fabrics",composition:"100% обработанный полиэстер",density:"430 г/м² ±5%",abrasion:"Более 100 000 циклов Мартиндейла",care:"По инструкции производителя",source:"https://www.aguafabrics.com/collections/oruga"},
  {id:"03",name:"Juno",photo:"https://www.aguafabrics.com/images/jcogs_img_pro/cache/agua_fabrics-1306_f_juno_antiquegold150mm_x_150mm_300dpi__28de80__ce9dba0e1ac953aee940bd13abd33cd2f0bdeba8.webp",description:"Мягкий мебельный шенилл с широкой палитрой оттенков.",shades:"24 оттенка",article:"Каталог Agua Fabrics",composition:"Уточняется по артикулу",density:"Уточняется по артикулу",abrasion:"Уточняется по артикулу",care:"По инструкции производителя",source:"https://www.aguafabrics.com/collections/juno"}
 ],
 boucle:[
  {id:"01",name:"Hana",photo:"https://www.aguafabrics.com/images/jcogs_img_pro/cache/agua_fabrics__work_hana_sage_150mm_x_150mm_300dpi__28de80__3971dd9d4a3b19144541e905190142751ecb0954.webp",description:"Букле с мягкой петлевой фактурой и повышенной практичностью.",shades:"16 оттенков",article:"Каталог Agua Fabrics",composition:"Уточняется по артикулу",density:"Уточняется по артикулу",abrasion:"Уточняется по артикулу",care:"По инструкции производителя",source:"https://www.aguafabrics.com/collections/hana"},
  {id:"02",name:"Boucle",photo:"https://www.aguafabrics.com/images/jcogs_img_pro/cache/agua_fabrics_f_boucle_latte_150mm_x_150mm_300dpi__28de80__9730ad6d275ba46c3031826bf1b00729298ed6bf.webp",description:"Современное букле с выраженной фактурой и мягкой поверхностью.",shades:"16 оттенков",article:"Каталог Agua Fabrics",composition:"100% обработанный полиэстер",density:"Уточняется по артикулу",abrasion:"Более 70 000 циклов Мартиндейла",care:"По инструкции производителя",source:"https://www.aguafabrics.com/collections/boucle"},
  {id:"03",name:"Atlas",photo:"https://www.janeclayton.co.uk/media/catalog/product/cache/04f3c6c3e6655e7be184d6c72b803cfa/a/t/atlas-warwick-khaki-fabric-ats-khak-image01.jpg",description:"Плотное букле с разнотонной петлевой нитью и рельефной поверхностью.",shades:"11 оттенков",article:"Каталог Warwick",composition:"93% полиэстер, 7% хлопок",density:"Уточняется по артикулу",abrasion:"Более 60 000 циклов Мартиндейла",care:"Сухая чистка; уточнять по этикетке",source:"https://www.warwick.co.uk/qualities/atlas-4"}
 ],
 "eco-leather":[
  {id:"01",name:"Taurus",photo:"https://www.aguafabrics.com/images/jcogs_img_pro/cache/agua_fabrics-1402_f_taurus_conifer150mm_x_150mm_300dpi__28de80__4c5bd66422586b80bfcbaa42cf1c6642f6c6e944.webp",description:"Искусственная кожа с деликатной зернистой фактурой.",shades:"54 оттенка",article:"Каталог Agua Fabrics",composition:"Уточняется по артикулу",density:"Уточняется по артикулу",abrasion:"Уточняется по артикулу",care:"По инструкции производителя",source:"https://www.aguafabrics.com/collections/taurus"},
  {id:"02",name:"Lunar",photo:"https://www.aguafabrics.com/images/jcogs_img_pro/cache/agua_fabrics-1573_f_lunar_scorpio_navy150mm_x_150mm_300dpi__28de80__1b0fb7f3647753081c5c824df4c5a9a906adb8e6.webp",description:"Мелкозернистая искусственная кожа с сочетанием гладких и тиснёных вариантов.",shades:"37 оттенков",article:"Каталог Agua Fabrics",composition:"Уточняется по артикулу",density:"Уточняется по артикулу",abrasion:"Уточняется по артикулу",care:"По инструкции производителя",source:"https://www.aguafabrics.com/collections/lunar"},
  {id:"03",name:"Aries",photo:"https://www.aguafabrics.com/images/jcogs_img_pro/cache/agua_fabrics-1602_f_aries_apple150mm_x_150mm_300dpi__28de80__8176d620e900f4c3126a27493916e73e34574e0c.webp",description:"Мягкая искусственная кожа с мелким зерном для интерьерной и уличной мебели.",shades:"39 оттенков",article:"Каталог Agua Fabrics",composition:"Уточняется по артикулу",density:"Уточняется по артикулу",abrasion:"Уточняется по артикулу",care:"По инструкции производителя",source:"https://www.aguafabrics.com/collections/aries"}
 ],
 matting:[
  {id:"01",name:"Austin",photo:"https://images.prom.ua/2325542789_w640_h640_mebleva-tkanina-austin.jpg",description:"Мебельная рогожка с плотным переплетением нитей.",shades:"Палитра уточняется",article:"Каталог Артекс",composition:"100% полиэстер",density:"Уточняется по артикулу",abrasion:"115 000 циклов Мартиндейла",care:"По инструкции производителя",source:"https://artextkani.ru/wp-content/uploads/2026/06/austin-new-prezentacziya.pdf"},
  {id:"02",name:"Nola",photo:"https://www.obivtkani.ru/wa-data/public/shop/products/84/47/4784/images/9634/9634.970.jpg",description:"Рогожка с выразительной трёхцветной нитью и мелким геометричным переплетением.",shades:"Палитра уточняется",article:"Каталог Эгида",composition:"Уточняется по артикулу",density:"Уточняется по артикулу",abrasion:"Уточняется по артикулу",care:"По инструкции производителя",source:"https://tkani.egida.ru/product-category/nola/"},
  {id:"03",name:"Сан (Sun)",photo:"https://mollero.ru/_next/image?q=75&url=https%3A%2F%2Fmollero.ru%2Fmedia%2Fcatalog%2Fmaterials%2Fcolors%2F01-sq.webp&w=2048",description:"Классическая мебельная рогожка с практичной тканой фактурой.",shades:"Палитра производителя",article:"Каталог Эгида",composition:"Уточняется по артикулу",density:"Уточняется по артикулу",abrasion:"До 100 000 циклов по данным каталога",care:"По инструкции производителя",source:"https://egida24.ru/category/textiles/basketweave/"}
 ]
};
const demoFabricCollections=demoFabricCollectionsByType.velour;
const fabricLibrary=(()=>{try{const rows=JSON.parse(localStorage.getItem("hm-fabric-library-v1")||"[]");return Array.isArray(rows)?rows.filter(x=>x&&x.status==="active"):[]}catch(e){return []}})();
const slug=s=>String(s||"").toLowerCase().replace(/ё/g,"е").replace(/[^a-zа-я0-9]+/g,"-").replace(/^-|-$/g,"");
const fabricTypes=[...new Map([...demoFabricTypes,...fabricLibrary.map(x=>({id:slug(x.type),name:x.type}))].map(x=>[x.id,x])).values()];
const libraryFabricColors=[...new Map(fabricLibrary.map(x=>[x.color,{id:"LIB-"+slug(x.color),name:x.color,tone:x.color,hex:/^#[0-9a-f]{6}$/i.test(x.hex||"")?x.hex:"#aab4bc",galleryStatus:x.photo?"available":"awaiting_photos"}])).values()];
const normalizeFabricTone=value=>String(value||"").trim().toLocaleLowerCase("ru");
const fabricColors=fabricLibrary.length?[
 ...demoFabricColors.map(color=>libraryFabricColors.find(item=>normalizeFabricTone(item.tone)===normalizeFabricTone(color.tone))||color),
 ...libraryFabricColors.filter(item=>!demoFabricColors.some(color=>normalizeFabricTone(color.tone)===normalizeFabricTone(item.tone)))
]:demoFabricColors;
let fabricCollections=demoFabricCollections;
function getFabricCollections(typeId,colorId){
 const type=fabricTypes.find(x=>x.id===typeId),color=fabricColors.find(x=>x.id===colorId);
 const libraryRows=fabricLibrary.filter(x=>x.type===type?.name&&x.color===color?.tone).map(x=>({id:String(x.id),name:x.collection,article:x.article||"Не указан",composition:x.composition||"Не указан",density:x.density||"Не указана",abrasion:x.abrasion||"Не указана",care:x.care||"По инструкции производителя",photo:x.photo||"",hex:x.hex||color?.hex,recordId:x.id,source:x.source||""}));
 const defaults=demoFabricCollectionsByType[typeId]||demoFabricCollections;const mergedRows=libraryRows.map(row=>{const fallback=defaults.find(item=>item.name===row.name);return fallback?{...fallback,...row,photo:row.name==="Primeira"?(fallback.photo||row.photo||""):(row.photo||fallback.photo||""),samples:Array.isArray(row.samples)&&row.samples.length?row.samples.map(sample=>{const match=(fallback.samples||[]).find(defaultSample=>String(defaultSample.id)===String(sample.id)||defaultSample.name===sample.name||defaultSample.ru===sample.ru);return {...match,...sample,photo:sample.photo||match?.photo||"",position:sample.position||match?.position||""}}):fallback.samples}:row;});return [...mergedRows,...defaults.filter(item=>!libraryRows.some(row=>row.name===item.name))];
}
const getFabricSampleOptions=collection=>{
 const samples=Array.isArray(collection?.samples)?collection.samples:[];
 const fallbackSamples=Object.values(demoFabricCollectionsByType).flat().find(item=>item.name===collection?.name)?.samples||[];
 if(samples.length)return samples.map(sample=>{const match=fallbackSamples.find(item=>String(item.id)===String(sample.id)||item.name===sample.name||item.ru===sample.ru);return {...match,...sample,photo:sample.photo||match?.photo||collection?.photo||(collection?.name==="Romantica"?romanticaSwatchSprite:""),position:sample.position||match?.position||""}});
 return collection?.photo?[{id:"collection-photo",name:collection.name,ru:"Фото ткани",hex:"#aab4bc",photo:collection.photo}]:[];
};
function fabricSampleImageMarkup(sample){
 if(!sample?.photo)return "";
 const photo=escapeHtml(sample.photo);
 const alt=escapeHtml(sample.ru||sample.name||"Образец ткани");
 if(sample.position){const coordinates=sample.position.split(/\s+/).map(value=>Number.parseFloat(value)||0);return '<img class="fabric-variant-photo-image" src="'+photo+'" alt="'+alt+'" loading="lazy" decoding="async" style="position:absolute;width:400%;height:200%;max-width:none;left:'+(-coordinates[0]*3)+'%;top:'+(-coordinates[1])+'%">'}
 return '<img class="fabric-variant-photo-image" src="'+photo+'" alt="'+alt+'" loading="lazy" decoding="async" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">';
}
function makeFabricSelection(typeId,colorId,collectionId){
 const type=fabricTypes.find(x=>x.id===typeId)||fabricTypes[0],color=fabricColors.find(x=>x.id===colorId)||fabricColors[0];
 fabricCollections=getFabricCollections(type?.id,color?.id);
 const collection=fabricCollections.find(x=>x.id===collectionId)||fabricCollections[0]||demoFabricCollections[0];
 return {...color,...collection,id:(collection.recordId||color.id+"-"+type.id+"-"+collection.id),baseColorId:color.id,type:type.name,typeId:type.id,collection:collection.name,collectionId:collection.id,photo:collection.photo||""};
}

const savedConfigKey = 'huggemebel-nord-upholstery-v1';
let savedConfig = null;
try { savedConfig = JSON.parse(localStorage.getItem(savedConfigKey) || 'null'); } catch (_) {}
const root = document.querySelector('#product-root');
const fabricOpen = document.querySelector('#pc-open-fabric-picker');
const fabricDialog = document.querySelector('#fabric-picker-dialog');
const fabricCurrent = document.querySelector('#pc-fabric-current');
const fabricSwatch = document.querySelector('#pc-fabric-swatch');
const typeOptions = root.querySelector('#fabric-type-options');
const swatches = root.querySelector('#fabric-swatches');
const collectionOptions = root.querySelector('#fabric-collection-options');
const variantsHost = root.querySelector('#fabric-variants');
let selectedTypeId = fabricTypes.some(item => item.id === savedConfig?.typeId) ? savedConfig.typeId : 'velour';
let selectedColorId = fabricColors.some(item => item.id === savedConfig?.colorId) ? savedConfig.colorId : 'MAT-DEMO-01';
let selectedCollectionId = savedConfig?.collectionId || '01';
let selectedFabricSampleId = savedConfig?.sampleId || '';
let selected = makeFabricSelection(selectedTypeId, selectedColorId, selectedCollectionId);

const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const getActiveCollection = () => {
  fabricCollections = getFabricCollections(selectedTypeId, selectedColorId);
  return fabricCollections.find(item => item.id === selectedCollectionId) || fabricCollections[0] || demoFabricCollections[0];
};
const getActiveSamples = collection => getFabricSampleOptions(collection);
function preferredSampleForColor(color, collection) {
  const samples = getActiveSamples(collection);
  const preferred = getPreferredFabricSampleByColor(collection?.name);
  const defaultColor = demoFabricColors.find(item => normalizeFabricTone(item.tone) === normalizeFabricTone(color.tone));
  const preferredId = preferred[color.id] || preferred[defaultColor?.id];
  return samples.find(item => item.id === preferredId) || samples[0] || null;
}
function fabricSampleForColor(color) {
  const collection = getFabricCollections(selectedTypeId, color.id).find(item => item.id === selectedCollectionId) || getFabricCollections(selectedTypeId, color.id)[0];
  return preferredSampleForColor(color, collection);
}
function samplePhotoStyle(sample) {
  const photo = sample?.photo || '';
  if (!photo) return '';
  const safePhoto = photo.replace(/["'()\\\s]/g, character => encodeURIComponent(character));
  return 'background-image:url("' + safePhoto + '");background-position:' + (sample.position || 'center') + ';background-size:' + (sample.position ? '400% 200%' : 'cover') + ';background-repeat:no-repeat;';
}
function syncSelectedSample() {
  const collection = getActiveCollection();
  const samples = getActiveSamples(collection);
  let sample = samples.find(item => item.id === selectedFabricSampleId);
  if (!sample) {
    const color = fabricColors.find(item => item.id === selectedColorId) || fabricColors[0];
    sample = preferredSampleForColor(color, collection);
    selectedFabricSampleId = sample?.id || '';
  }
  selected = makeFabricSelection(selectedTypeId, selectedColorId, collection.id);
  if (sample && sample.id !== 'collection-photo') {
    selected = {...selected, tone:sample.ru || sample.name || selected.tone, hex:sample.hex || selected.hex, samplePhoto:sample.photo || '', samplePosition:sample.position || ''};
  }
  return {collection, samples};
}
function updateConfiguratorLinks() {
  document.querySelectorAll('.pc-3d-link,.pc-action-row a[href*="soft-furniture-3d-configurator"]').forEach(link => {
    try {
      const url = new URL(link.href);
      url.searchParams.set('fabricId', selected.id);
      url.searchParams.set('fabricName', selected.tone);
      url.searchParams.set('fabricColor', selected.hex);
      url.searchParams.set('fabricType', selected.type);
      url.searchParams.set('fabricCollection', selected.collection);
      url.searchParams.set('fabricCollectionId', selected.collectionId);
      url.searchParams.set('fabricArticle', selected.article || '');
      url.searchParams.set('fabricComposition', selected.composition || '');
      url.searchParams.set('fabricDensity', selected.density || '');
      link.href = url.href;
    } catch (_) {}
  });
}
function saveSelection() {
  try { localStorage.setItem(savedConfigKey, JSON.stringify({typeId:selectedTypeId,colorId:selectedColorId,collectionId:selectedCollectionId,sampleId:selectedFabricSampleId})); } catch (_) {}
}
function syncNordGalleryToFabric() {
  const sampleKey = [selectedTypeId, selectedCollectionId, selectedFabricSampleId].join('|');
  const galleryButtons = Array.from(document.querySelectorAll('.pc-thumbnails button'));
  const sampleButton = galleryButtons.find(button => button.dataset.fabricSampleKey === sampleKey);
  const colorButton = galleryButtons.find(button => button.dataset.fabricColorKey === selectedColorId);
  const button = sampleButton || colorButton;
  if (button && !button.classList.contains('is-active')) button.click();
}
function updateCurrent() {
  const label = selected.type + ' · ' + selected.tone;
  fabricCurrent.textContent = label;
  fabricSwatch.style.backgroundColor = selected.hex || '#164b3c';
  const samplePhoto=selected.samplePhoto&&!selected.samplePhoto.toLowerCase().startsWith('http')?selected.samplePhoto:(selected.photo||selected.samplePhoto||'');
  if(samplePhoto){const safePhoto=samplePhoto.replace(/["'()\\\s]/g,character=>encodeURIComponent(character));fabricSwatch.style.backgroundImage='url("'+safePhoto+'")';fabricSwatch.style.backgroundPosition=selected.samplePosition||'center';fabricSwatch.style.backgroundSize=selected.samplePosition?'400% 200%':'cover';fabricSwatch.style.backgroundRepeat='no-repeat';}
  else{fabricSwatch.style.backgroundImage='none';fabricSwatch.style.backgroundPosition='center';fabricSwatch.style.backgroundSize='cover';}
  fabricOpen.setAttribute('aria-label', 'Выбрать обивку. Сейчас выбрано: ' + label);
  updateConfiguratorLinks();
  syncNordGalleryToFabric();
}
function renderFabricChoices() {
  const state = syncSelectedSample();
  const collection = state.collection;
  const samples = state.samples;
  typeOptions.innerHTML = fabricTypes.map(item => '<button type="button" class="fabric-type-option' + (item.id === selectedTypeId ? ' selected' : '') + '" data-fabric-type="' + escapeHtml(item.id) + '" aria-pressed="' + (item.id === selectedTypeId) + '">' + escapeHtml(item.name) + '</button>').join('');
  swatches.innerHTML = fabricColors.map(color => {
    const sample = fabricSampleForColor(color);
    return '<button type="button" class="fabric-swatch' + (color.id === selectedColorId ? ' selected' : '') + '" data-fabric-color="' + escapeHtml(color.id) + '" aria-pressed="' + (color.id === selectedColorId) + '" aria-label="' + escapeHtml(color.tone) + '" title="' + escapeHtml(color.tone) + '"><i style="--fabric-color:' + escapeHtml(color.hex) + ';' + samplePhotoStyle(sample) + '"></i><span>' + escapeHtml(color.tone) + '</span></button>';
  }).join('');
  collectionOptions.innerHTML = fabricCollections.map(item => '<button type="button" class="fabric-collection-option' + (item.id === collection.id ? ' selected' : '') + '" data-fabric-collection="' + escapeHtml(item.id) + '" aria-pressed="' + (item.id === collection.id) + '"><span class="fabric-collection-texture texture-' + escapeHtml(item.id) + '" style="--fabric-color:' + escapeHtml(selected.hex) + '">' + (item.photo ? '<img src="' + escapeHtml(item.photo) + '" alt="' + escapeHtml(item.name) + ' — образец ткани" loading="lazy" decoding="async">' : '') + '</span><strong>' + escapeHtml(item.name) + '</strong><small>' + escapeHtml(selected.type + ' · ' + selected.tone + ' · ' + (item.shades || 'палитра уточняется')) + '</small></button>').join('');
  collectionOptions.querySelectorAll('.fabric-collection-texture img').forEach(image => image.addEventListener('error', () => image.remove(), {once:true}));
  variantsHost.innerHTML = samples.length ? '<section class="fabric-variants"><h3>4. Выберите ткань</h3><p class="fabric-variants-help">Фотографии и оттенки образцов выбранной коллекции.</p><div class="fabric-variant-grid">' + samples.map(sample => {
    const style = 'background-color:' + (sample.hex || selected.hex || '#aab4bc') + ';position:relative;overflow:hidden;';
    return '<button type="button" class="fabric-variant-option' + (sample.id === selectedFabricSampleId ? ' selected' : '') + '" data-fabric-sample="' + escapeHtml(sample.id) + '" aria-pressed="' + (sample.id === selectedFabricSampleId) + '"><span class="fabric-variant-photo" style="' + style + '">' + fabricSampleImageMarkup(sample) + '</span><strong>' + escapeHtml(sample.name || sample.ru || 'Образец') + '</strong><small>' + escapeHtml(sample.ru || sample.name || '') + '</small></button>';
  }).join('') + '</div></section>' : '';
  updateCurrent();
}
function changeType(id) {
  if (!fabricTypes.some(item => item.id === id)) return;
  selectedTypeId = id;
  const collections = getFabricCollections(selectedTypeId, selectedColorId);
  if (!collections.some(item => item.id === selectedCollectionId)) selectedCollectionId = collections[0]?.id || '01';
  selectedFabricSampleId = '';
  renderFabricChoices(); saveSelection();
}
typeOptions.addEventListener('click', event => { const button = event.target.closest('[data-fabric-type]'); if (button) changeType(button.dataset.fabricType); });
swatches.addEventListener('click', event => {
  const button = event.target.closest('[data-fabric-color]'); if (!button) return;
  selectedColorId = button.dataset.fabricColor;
  const collections = getFabricCollections(selectedTypeId, selectedColorId);
  if (!collections.some(item => item.id === selectedCollectionId)) selectedCollectionId = collections[0]?.id || '01';
  selectedFabricSampleId = '';
  renderFabricChoices(); saveSelection();
});
collectionOptions.addEventListener('click', event => {
  const button = event.target.closest('[data-fabric-collection]'); if (!button) return;
  selectedCollectionId = button.dataset.fabricCollection; selectedFabricSampleId = '';
  renderFabricChoices(); saveSelection();
});
variantsHost.addEventListener('click', event => {
  const button = event.target.closest('[data-fabric-sample]'); if (!button) return;
  selectedFabricSampleId = button.dataset.fabricSample;
  renderFabricChoices(); saveSelection();
});
fabricOpen.addEventListener('click', () => {
  if (!fabricDialog.open) { fabricDialog.showModal(); fabricOpen.setAttribute('aria-expanded', 'true'); }
});
fabricDialog.querySelector('.fabric-picker-close').addEventListener('click', () => fabricDialog.close());
fabricDialog.querySelector('.fabric-picker-done').addEventListener('click', () => fabricDialog.close());
fabricDialog.addEventListener('click', event => { if (event.target === fabricDialog) fabricDialog.close(); });
fabricDialog.addEventListener('close', () => { fabricOpen.setAttribute('aria-expanded', 'false'); fabricOpen.focus(); });

const favoriteButton = document.querySelector('.pc-favorite');
const refreshFavorite = () => {
  const active = Boolean(window.HMFavorites?.has('sofa-straight', '1'));
  favoriteButton.setAttribute('aria-pressed', String(active));
  favoriteButton.setAttribute('aria-label', active ? 'Убрать из избранного' : 'Добавить в избранное');
};
favoriteButton.addEventListener('click', () => {
  try { window.HMFavorites.toggle('sofa-straight', '1'); refreshFavorite(); }
  catch (_) { favoriteButton.setAttribute('aria-label', 'Не удалось сохранить выбор'); }
});
window.addEventListener('hm:favorites-changed', refreshFavorite);
window.addEventListener('storage', event => { if (event.key === 'hm-favorites-models-v1' || event.key === null) refreshFavorite(); });
refreshFavorite();

const cartButton = document.querySelector('.pc-add-cart');
const cartLabel = cartButton.querySelector('span');
let cartResetTimer = 0;
cartButton.addEventListener('click', () => {
  if (!window.HMCart || typeof window.HMCart.add !== 'function') { cartLabel.textContent = 'Корзина недоступна'; return; }
  try {
    window.HMCart.add({image:new URL('images/nord/nord-primary-living-v2.png', document.baseURI).href,title:'Диван Fjord',sku:'HM-SF-001-1',price:23990,category:'sofa-straight',model:'1',custom:false,quantity:1,width:2000,depth:800,height:800,fabric:selected.type + ' — ' + selected.tone + ' — ' + selected.collection + ' (' + selected.id + ')',purpose:'Для дома'});
    cartButton.classList.add('is-added'); cartLabel.textContent = 'Добавлено ✓';
    clearTimeout(cartResetTimer); cartResetTimer = setTimeout(() => { cartButton.classList.remove('is-added'); cartLabel.textContent = 'В корзину'; }, 2400);
  } catch (_) { cartLabel.textContent = 'Не удалось добавить'; }
});

renderFabricChoices();
saveSelection();
})();
