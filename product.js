---
layout: null
---
const root=document.getElementById('product-root');
const id=window.HUGGE_ROUTE?.id||new URLSearchParams(location.search).get('id');
const base=window.HUGGE_PRODUCTS?.[id];
const model=window.HUGGE_ROUTE?window.HUGGE_ROUTE.model:new URLSearchParams(location.search).get('model');
const routeSlugs={'sofa-straight':'divany','sofa-corner':'uglovye-divany',armchair:'kresla',pouf:'pufy',modular:'modulnye-divany',banquette:'banketki'};
const productBreadcrumbs={
 'sofa-straight':{category:'Диваны',categoryHref:'catalog.html?q=диваны',subcategory:'Прямые диваны'},
 'sofa-corner':{category:'Диваны',categoryHref:'catalog.html?q=диваны',subcategory:'Угловые диваны'},
 modular:{category:'Диваны',categoryHref:'catalog.html?q=диваны',subcategory:'Модульные диваны'},
 armchair:{category:'Мягкая мебель',categoryHref:'catalog.html',subcategory:'Кресла'},
 pouf:{category:'Мягкая мебель',categoryHref:'catalog.html',subcategory:'Пуфы'},
 banquette:{category:'Мягкая мебель',categoryHref:'catalog.html',subcategory:'Банкетки'}
};
function routePath(k,n){return routeSlugs[k]+'/'+(n?(k==='sofa-straight'?['nord','luna','home-01'][Number(n)-1]:String(n).padStart(2,'0'))+'/':'');}
const modelNames=id==='sofa-straight'?['Nord','Skagen','Fjord']:['01','02','для дома'];
const validModel=model==='1'||model==='2'||model==='3';
if(root&&base&&validModel)document.body.classList.add('product-page-template');
const formatPrice=value=>new Intl.NumberFormat('ru-RU').format(value)+' ₽';
const documentsBase=new URL(location.pathname.startsWith('/huggemebel-website/')?'/huggemebel-website/':'/',location.origin);
const documentHref=file=>new URL('documents/'+file,documentsBase).href;
const modelDescriptions={"sofa-straight":["Прямой диван Nord — модель мягкой мебели HuggeMebel для зон отдыха, гостиничных номеров и общественных интерьеров. Прямой формат позволяет разместить диван вдоль стены или использовать его для организации отдельной зоны общения. Материалы обивки и технические параметры согласовываются при заказе. Лаконичный силуэт легко сочетается с разными стилями интерьера.","Прямой диван Skagen — модель для оформления гостиных, лаунж-зон и пространств гостеприимства. Диван можно рассматривать как самостоятельный предмет мебели или сочетать с креслами и пуфами. Окончательные размеры и исполнение уточняются при согласовании заказа.","Прямой диван Fjord — модель для повседневной гостиной и семейной зоны отдыха. Размеры, конструкция и обивка согласовываются перед заказом."],"sofa-corner":["Угловой диван 01 HuggeMebel предназначен для организации зоны отдыха с угловой расстановкой мебели. Подходит для рассмотрения в проектах гостиных и общественных пространств. Размеры и ориентация угла уточняются.","Угловой диван 02 — вариант мягкой мебели для планировок, где требуется объединить посадочные места в одной зоне. Модель можно включить в проект гостиницы или лаунж-пространства. Конструкция и обивка согласовываются отдельно.","Угловой диван для дома — вариант для организации общей семейной зоны отдыха. Сторона угла, размеры, конфигурация и обивка согласовываются под планировку помещения. Технические характеристики подтверждаются перед заказом."],"armchair":["Кресло 01 HuggeMebel — отдельное посадочное место для зоны отдыха, холла или гостиничного номера. Его можно сочетать с диванами и столиками. Габариты и материалы уточняются.","Кресло 02 — модель мягкой мебели для индивидуальных мест отдыха и общения. Подходит для рассмотрения в интерьерных проектах кафе, гостиниц и жилых помещений. Исполнение согласовывается при заказе.","Кресло для дома — отдельное место для чтения и отдыха в гостиной или спальне. Форма, опоры, размеры и обивка уточняются при выборе исполнения. Технические характеристики подтверждаются перед заказом."],"pouf":["Пуф 01 HuggeMebel — дополнительный предмет мягкой мебели для зон ожидания и отдыха. Может дополнять композицию с диваном или креслом. Размеры и обивка уточняются.","Пуф 02 — модель для организации дополнительных посадочных мест в интерьерных проектах. Возможность использования в конкретном пространстве определяется после согласования габаритов и конструкции.","Пуф для дома — компактное дополнение к дивану или креслу для гостиной, спальни или прихожей. Форма, размеры и обивка согласовываются при заказе."],"modular":["Модульный диван 01 HuggeMebel — мебель для проектирования зоны отдыха из отдельных элементов. Состав и совместимость модулей определяются при согласовании проекта.","Модульный диван 02 — вариант для интерьеров, требующих гибкой организации посадочных мест. Конфигурация, размеры и материалы модулей уточняются по техническому заданию.","Модульный диван для дома — конфигурация для семейной зоны отдыха с возможностью подбора совместимых элементов. Состав модулей, соединения и габариты подтверждаются при согласовании проекта."],"banquette":["Банкетка 01 HuggeMebel — модель мягкой мебели для зон ожидания, холлов и гостиничных интерьеров. Размеры, материалы и условия эксплуатации согласовываются при заказе.","Банкетка 02 — дополнительное посадочное решение для общественных и жилых интерьеров. Модель можно включить в проект входной группы или зоны отдыха. Технические параметры уточняются.","Банкетка для дома — компактное посадочное решение для прихожей, спальни или обеденной зоны. Длина, конструкция и обивка согласовываются под интерьер."]};
const homeModelContent={
"sofa-straight":{subtitle:"Для гостиной и семейной зоны отдыха. Размеры и обивка согласуются под ваш интерьер.",features:["Подбор ширины и глубины под помещение","Выбор обивки из согласованной коллекции","Индивидуальное исполнение по согласованию"]},
"sofa-corner":{subtitle:"Для семейной гостиной и общей зоны отдыха. Сторона угла и конфигурация согласуются под планировку.",features:["Выбор ориентации угла","Подбор габаритов под помещение","Согласование обивки и отделки"]},
armchair:{subtitle:"Для чтения и отдыха в гостиной или спальне. Исполнение согласуется с интерьером.",features:["Подбор обивки и цвета","Согласование опор и внешнего вида","Компоновка с диваном и другой мебелью"]},
modular:{subtitle:"Для семейной зоны отдыха с подбором совместимых элементов.",features:["Подбор состава модулей","Согласование габаритов конфигурации","Проверка совместимости соединений"]},
pouf:{subtitle:"Для гостиной, спальни или прихожей — компактное дополнение к мягкой мебели.",features:["Подбор формы и габаритов","Выбор обивки","Сочетание с диваном или креслом"]},
banquette:{subtitle:"Для прихожей, спальни или обеденной зоны. Размер и отделка согласуются под интерьер.",features:["Подбор длины и высоты","Выбор обивки","Согласование конструкции и отделки"]}
};
const p=base&&validModel?{...base,price:base.modelPrices?.[model]??base.price,title:id==='sofa-straight'?(model==='1'?'Nord':model==='2'?'Skagen':'Fjord'):base.title+' '+modelNames[Number(model)-1],sku:base.sku+'-'+model,description:modelDescriptions[id]?.[Number(model)-1]||base.description,...(model==='3'?homeModelContent[id]:{})}:null;
const nordDimensions=id==="sofa-straight"&&model==="1"?{width:2000,depth:800,height:800}:null;
const modelTypeLabels={"sofa-straight":"Прямой диван","sofa-corner":"Угловой диван",armchair:"Кресло",pouf:"Пуф",modular:"Модульный диван",banquette:"Банкетка"};
const modelSpecRows=[["Тип",modelTypeLabels[id]||p?.title||"Модель"],...Object.entries(window.HUGGE_MODEL_SPECS?.[p?.sku]||{}).map(([label,value])=>[label,value??"Уточняется"])];
const dimensionValues=nordDimensions?[nordDimensions.width,nordDimensions.depth,nordDimensions.height]:(String(window.HUGGE_MODEL_SPECS?.[p?.sku]?.["Габариты (Ш × Г × В)"]||"").match(/\d+/g)||[]).slice(0,3);
const modelDimensions=dimensionValues.length===3&&dimensionValues.every(Number.isFinite)?{width:dimensionValues[0],depth:dimensionValues[1],height:dimensionValues[2]}:null;
const sizeSummaryMarkup=[{label:"Ширина",icon:"↔"},{label:"Глубина",icon:"↗"},{label:"Высота",icon:"↕"}].map((item,index)=>"<div><span aria-hidden=\"true\">"+item.icon+"</span><small>"+item.label+"</small><b>"+(dimensionValues[index]?dimensionValues[index]+" мм":"Уточняется")+"</b></div>").join("");
const nordFabricGalleryPhotos=[
 {id:"MAT-DEMO-01",tone:"Изумрудный",file:"nord-primary-living-v2.png?v=nord-gallery-fabrics-v1"},
 {id:"MAT-DEMO-02",tone:"Графитовый",file:"fabrics/graphite.webp"},
 {id:"MAT-DEMO-03",tone:"Тёмно-синий",file:"fabrics/ocean.webp"},
 {id:"MAT-DEMO-04",tone:"Песочный",file:"fabrics/sand.webp"},
 {id:"MAT-DEMO-05",tone:"Светло-серый",file:"fabrics/silver.webp"},
 {id:"MAT-DEMO-06",tone:"Молочный",file:"fabrics/ivory.webp"},
 {id:"MAT-DEMO-07",tone:"Бежевый",file:"fabrics/beige.webp"},
 {id:"MAT-DEMO-08",tone:"Шоколадный",file:"fabrics/chocolate.webp"},
 {id:"MAT-DEMO-09",tone:"Терракотовый",file:"fabrics/terracotta.webp"},
 {id:"MAT-DEMO-10",tone:"Бордовый",file:"fabrics/burgundy.webp"}
];
const nordGallery=nordDimensions?[
 ...nordFabricGalleryPhotos.map(fabric=>({fabricId:fabric.id,fabricTone:fabric.tone,src:new URL("images/nord/"+fabric.file,documentsBase).href,label:"Ткань: "+fabric.tone,alt:"Диван Nord в ткани «"+fabric.tone+"» в том же интерьере"})),
 {src:new URL("images/nord/nord-side-v2.png",documentsBase).href,label:"Вид сбоку",alt:"Диван Nord, вид сбоку"},
 {src:new URL("images/nord/nord-rear-v2.png",documentsBase).href,label:"Вид сзади",alt:"Диван Nord, вид сзади"},
 {src:new URL("images/nord/nord-side-angle.webp",documentsBase).href,label:"Ракурс 3/4",alt:"Диван Nord, боковой ракурс"},
 {src:new URL("images/nord/nord-back-angle.webp",documentsBase).href,label:"Задний ракурс",alt:"Диван Nord сзади под углом"},
 {src:new URL("images/nord/nord-green-armrest.webp",documentsBase).href,label:"Подлокотник",alt:"Обивка и форма подлокотника дивана Nord"},
 {src:new URL("images/nord/nord-green-fabric.webp",documentsBase).href,label:"Фактура обивки",alt:"Фактура ткани дивана Nord"}
]:((id==='sofa-straight'||id==='sofa-corner'||id==='modular')&&validModel)?(()=>{const key=id==='sofa-straight'?(model==='2'?'luna':'straight-home'):id==='sofa-corner'?(model==='1'?'corner-01':model==='2'?'corner-02':'corner-home'):(model==='1'?'modular-01':model==='2'?'modular-02':'modular-home');const basePath='images/sofas/'+key+'/';return [{src:new URL(basePath+'interior.png',documentsBase).href,label:'В интерьере',alt:p.title+' в интерьере'},...Array.from({length:9},(_,i)=>({src:new URL(basePath+'angle-'+String(i+1).padStart(2,'0')+'.png',documentsBase).href,label:'Ракурс '+(i+1),alt:p.title+' — 3D ракурс '+(i+1)}))]})():null;
if(base&&(!model||validModel)){const canonicalUrl=new URL(routePath(id,validModel?model:null),'https://deniskropachev-source.github.io/huggemebel-website/');let canonical=document.querySelector('link[rel="canonical"]');if(!canonical){canonical=document.createElement('link');canonical.rel='canonical';document.head.append(canonical);}canonical.href=canonicalUrl.href;const setMeta=(property,value)=>{let tag=document.querySelector('meta[property="'+property+'"]');if(!tag){tag=document.createElement('meta');tag.setAttribute('property',property);document.head.append(tag);}tag.content=value;};const setNameMeta=(name,value)=>{let tag=document.querySelector('meta[name="'+name+'"]');if(!tag){tag=document.createElement('meta');tag.name=name;document.head.append(tag);}tag.content=value;};setMeta('og:url',canonicalUrl.href);setMeta('og:title',(p?.title||base.title)+' — HuggeMebel');setMeta('og:description',p?.description||base.description);if(p){const socialImage=nordDimensions?new URL('images/nord/nord-generated-main.png',documentsBase).href:p.image;setMeta('og:image',socialImage);setMeta('og:image:alt',nordDimensions?'Диван Nord, общий вид на светлом фоне':p.title);setNameMeta('twitter:title',p.title+' — HuggeMebel');setNameMeta('twitter:description',p.description||base.description);setNameMeta('twitter:image',socialImage);setNameMeta('twitter:image:alt',nordDimensions?'Диван Nord в интерьере гостиной':p.title);}}

if(root&&base&&!validModel){
 document.title=base.title+' — модели HuggeMebel';
 const escapeModelCardText=value=>String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
 const modelFilterDefinitions=[
  {key:"price",label:"Цена, ₽",type:"price"},
  {key:"configuration",label:"Конфигурация"},
  {key:"mechanism",label:"Механизм"},
  {key:"color",label:"Цвет"},
  {key:"depth",label:"Глубина, см",unit:"см"},
  {key:"width",label:"Ширина, см",unit:"см"},
  {key:"height",label:"Высота, см",unit:"см"},
  {key:"upholstery",label:"Тип обивки"},
  {key:"frame",label:"Материал каркаса"},
  {key:"filling",label:"Наполнение"},
  {key:"armrests",label:"Подлокотники",type:"check"},
  {key:"sleeping-width",label:"Ширина спального места, см",unit:"см"},
  {key:"sleeping-depth",label:"Глубина спального места, см",unit:"см"},
  {key:"foldable",label:"Раскладной",type:"check"},
  {key:"style",label:"Стиль"},
  {key:"linen-box",label:"Ящик для хранения белья",type:"check"},
  {key:"series",label:"Серия"},
  {key:"pillows",label:"Декоративные подушки"},
  {key:"max-load",label:"Максимальная нагрузка, кг",unit:"кг"}
 ];
 const cleanFilterValue=value=>{if(value===null||value===undefined)return "";const text=String(value).trim();return !text||/^(уточняется|уточняются|не указано|не указана|—|-)$/i.test(text)?"":text;};
 const getSpecValue=(spec,...keys)=>{for(const key of keys){const value=cleanFilterValue(spec?.[key]);if(value)return value;}return "";};
 const parseFilterFlag=value=>{const text=cleanFilterValue(value).toLocaleLowerCase("ru");if(["да","есть","true","1","в наличии"].includes(text))return "Да";if(["нет","false","0","отсутствует"].includes(text))return "Нет";return "";};
 const toCentimeters=(value,text)=>{if(!Number.isFinite(value))return "";const centimeters=/мм/i.test(text)?value/10:value;return String(Math.round(centimeters*10)/10);};
 const categoryModelRecords=modelNames.map((name,index)=>{
  const modelNumber=String(index+1);
  const modelTitle=id==="sofa-straight"?"Прямой диван "+String(modelNames[index]||name||""):String(base.title||"")+" "+String(name||"");
  const modelHref=routePath(id,index+1);
  const modelPrice=base.modelPrices?.[modelNumber]??null;
  const modelSku=String(base.sku||"")+"-"+modelNumber;
  const specs=window.HUGGE_MODEL_SPECS?.[modelSku]||{};
  const modelSpec=specs["Габариты (Ш × Г × В)"];
  const dimensionNumbers=typeof modelSpec==="string"?(modelSpec.match(/\d+(?:[.,]\d+)?/g)||[]).slice(0,3).map(Number):[];
  const cardDimensions=dimensionNumbers.length===3&&dimensionNumbers.every(Number.isFinite)?dimensionNumbers:(id==="sofa-straight"&&index===0?[2000,800,800]:null);
  const sleepingSpec=getSpecValue(specs,"Спальное место","Габариты спального места");
  const sleepingNumbers=sleepingSpec?(sleepingSpec.match(/\d+(?:[.,]\d+)?/g)||[]).map(Number):[];
  const booleanValue=(...keys)=>{for(const key of keys){const parsed=parseFilterFlag(specs[key]);if(parsed)return parsed;}return "";};
  const filterValues={
   price:modelPrice===null?"":String(modelPrice),
   configuration:getSpecValue(specs,"Состав модулей","Конфигурация"),
   mechanism:getSpecValue(specs,"Механизм трансформации"),
   color:getSpecValue(specs,"Цвет"),
   depth:cardDimensions?toCentimeters(cardDimensions[1],modelSpec):"",
   width:cardDimensions?toCentimeters(cardDimensions[0],modelSpec):"",
   height:cardDimensions?toCentimeters(cardDimensions[2],modelSpec):"",
   upholstery:getSpecValue(specs,"Материал обивки"),
   frame:getSpecValue(specs,"Материал каркаса"),
   filling:getSpecValue(specs,"Наполнитель сиденья"),
   armrests:booleanValue("Подлокотники")||(getSpecValue(specs,"Высота подлокотников")?"Да":""),
   "sleeping-width":sleepingNumbers.length>=2?toCentimeters(sleepingNumbers[0],sleepingSpec):"",
   "sleeping-depth":sleepingNumbers.length>=2?toCentimeters(sleepingNumbers[1],sleepingSpec):"",
   foldable:booleanValue("Раскладной")||(getSpecValue(specs,"Механизм трансформации")?"Да":""),
   style:getSpecValue(specs,"Стиль"),
   "linen-box":booleanValue("Ящик для белья"),
   series:getSpecValue(specs,"Серия"),
   pillows:getSpecValue(specs,"Декоративные подушки"),
   "max-load":getSpecValue(specs,"Максимальная нагрузка на посадочное место","Максимальная нагрузка на спальное место").replace(/\s*кг\s*$/i,"")
  };
  return {name,index,modelNumber,modelTitle,modelHref,modelPrice,modelSku,modelSpec,cardDimensions,filterValues};
 });
 const modelCards=categoryModelRecords.map(record=>{
  const {index,modelNumber,modelTitle,modelHref,modelPrice,modelSku,cardDimensions}=record;
  const filterDataAttrs=modelFilterDefinitions.map(field=>' data-model-filter-'+field.key+'="'+escapeModelCardText(record.filterValues[field.key]||"")+'"').join("");
  const constructorUrl=new URL("https://deniskropachev-source.github.io/soft-furniture-3d-configurator/");
  const constructorParams={v:"101",step:"1",source:"huggemebel",category:id,model:modelNumber,sku:modelSku,configuration:"standard",currency:"RUB",quantity:"1"};
  if(cardDimensions){constructorParams.widthMm=String(cardDimensions[0]);constructorParams.depthMm=String(cardDimensions[1]);constructorParams.heightMm=String(cardDimensions[2]);}
  constructorUrl.search=new URLSearchParams(constructorParams).toString();
  const sofaKey=id==='sofa-straight'?(index===0?'nord':index===1?'luna':'straight-home'):id==='sofa-corner'?(index===0?'corner-01':index===1?'corner-02':'corner-home'):id==='modular'?(index===0?'modular-01':index===1?'modular-02':'modular-home'):null;
  const modelImage=sofaKey?(sofaKey==='nord'?new URL('images/nord/nord-primary-living-v2.png',documentsBase).href:new URL('images/sofas/'+sofaKey+'/interior.png',documentsBase).href):(index===0?base.image:'');
  if(sofaKey&&sofaKey!=='nord')constructorUrl.href=new URL('sofa-3d.html?model='+sofaKey,documentsBase).href;
  const imageMarkup=modelImage
   ?'<img src="'+escapeModelCardText(modelImage)+'" alt="'+escapeModelCardText(modelTitle)+'" loading="lazy" decoding="async">'
   :'<div class="model-placeholder model-card-placeholder"><span class="model-placeholder-icon" aria-hidden="true">⌂</span><span>Фотография скоро появится</span></div>';
  const dimensionsMarkup=cardDimensions
   ?'<div class="model-card-dimensions" role="group" aria-label="Габариты дивана">'+
    '<span class="model-card-dimension"><span class="model-card-dimension-icon" aria-hidden="true">↔</span><span class="model-card-dimension-label">Ширина</span><strong>'+cardDimensions[0]+' мм</strong></span>'+
    '<span class="model-card-dimension"><span class="model-card-dimension-icon" aria-hidden="true">↗</span><span class="model-card-dimension-label">Глубина</span><strong>'+cardDimensions[1]+' мм</strong></span>'+
    '<span class="model-card-dimension"><span class="model-card-dimension-icon" aria-hidden="true">↕</span><span class="model-card-dimension-label">Высота</span><strong>'+cardDimensions[2]+' мм</strong></span>'+
    '</div>'
   :'<p class="model-card-dimensions model-card-dimensions-pending">Размеры уточняются</p>';
  const priceMarkup=modelPrice
   ?'<p class="model-card-price">'+formatPrice(modelPrice)+'</p>'
   :'<p class="model-card-price model-card-price-request">Цена по запросу</p>';
  const homeLabel=index===2?'<span class="home-model-label">Для дома</span>':"";
  const cardTitleMarkup=id==="sofa-straight"?escapeModelCardText(modelNames[index]):escapeModelCardText(modelTitle);
  return '<article class="model-card" data-model-number="'+modelNumber+'"'+filterDataAttrs+'>'+
   '<div class="model-card-media">'+
    '<a class="model-card-image" href="'+escapeModelCardText(modelHref)+'" aria-label="Открыть '+escapeModelCardText(modelTitle)+'">'+imageMarkup+'</a>'+
    '<button class="model-card-favorite" type="button" data-model-number="'+modelNumber+'" data-model-title="'+escapeModelCardText(modelTitle)+'" aria-label="Добавить «'+escapeModelCardText(modelTitle)+'» в избранное" aria-pressed="false">♡</button>'+
    homeLabel+
   '</div>'+
   '<div class="model-card-body">'+
    '<div class="model-card-heading"><h2><a href="'+escapeModelCardText(modelHref)+'">'+cardTitleMarkup+'</a></h2>'+priceMarkup+'</div>'+
    dimensionsMarkup+
    '<div class="model-card-actions">'+
     '<button type="button" class="model-card-cart-button" data-model-number="'+modelNumber+'" data-model-title="'+escapeModelCardText(modelTitle)+'" data-model-sku="'+escapeModelCardText(modelSku)+'" data-model-price="'+escapeModelCardText(modelPrice??base.price??10000)+'" data-model-width="'+(cardDimensions?cardDimensions[0]:"")+'" data-model-depth="'+(cardDimensions?cardDimensions[1]:"")+'" data-model-height="'+(cardDimensions?cardDimensions[2]:"")+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 3.5h2.2l2.1 11.1a2 2 0 0 0 2 1.6h8.1a2 2 0 0 0 2-1.6l1.5-7.2H5.4"></path><circle cx="9.5" cy="20" r="1.1"></circle><circle cx="17.5" cy="20" r="1.1"></circle></svg><span>В корзину</span></button>'+
    '</div>'+
   '</div>'+
  '</article>';
 }).join("");
 const getFilterValues=field=>{
  if(field.type==="price"){
   const bounds=[{min:0,max:25000,label:"до 25 000 ₽"},{min:25000,max:50000,label:"25 000–50 000 ₽"},{min:50000,max:100000,label:"50 000–100 000 ₽"},{min:100000,max:Infinity,label:"от 100 000 ₽"}];
   return bounds.filter(bound=>categoryModelRecords.some(record=>{const rawPrice=record.filterValues.price;if(!rawPrice)return false;const price=Number(rawPrice);return Number.isFinite(price)&&price>=bound.min&&price<bound.max;})).map(bound=>({value:bound.min+":"+bound.max,label:bound.label}));
  }
  const values=[...new Set(categoryModelRecords.map(record=>cleanFilterValue(record.filterValues[field.key])).filter(Boolean))];
  values.sort((a,b)=>{const left=Number(a.replace(",",".")),right=Number(b.replace(",","."));return Number.isFinite(left)&&Number.isFinite(right)?left-right:a.localeCompare(b,"ru");});
  return values.map(value=>({value,label:value+(field.unit?" "+field.unit:"")}));
 };
 const filterControlsMarkup=modelFilterDefinitions.map(field=>{
  const values=getFilterValues(field);
  if(field.type==="check"){
   const enabled=categoryModelRecords.some(record=>Boolean(cleanFilterValue(record.filterValues[field.key])));
   return '<label class="category-filter-check'+(enabled?"":" is-disabled")+'"><input type="checkbox" data-category-filter="'+field.key+'"'+(enabled?"":" disabled")+'><span>'+field.label+'</span></label>';
  }
  const disabled=values.length?"":" disabled";
  const options=values.length?values.map(option=>'<option value="'+escapeModelCardText(option.value)+'">'+escapeModelCardText(option.label)+'</option>').join(""):'<option value="">Параметр пока не заполнен</option>';
  return '<label class="category-filter-select"><span class="sr-only">'+field.label+'</span><select data-category-filter="'+field.key+'"'+disabled+'><option value="">'+field.label+'</option>'+options+'</select><span class="category-filter-chevron" aria-hidden="true">⌄</span></label>';
 }).join("");
const categoryHref=escapeModelCardText(new URL("index.html",documentsBase).href);
 root.innerHTML=
  '<section class="catalog-hero model-category-hero"><div class="container">'+
   '<div class="catalog-breadcrumb"><a href="'+categoryHref+'">huggemebel.ru</a><span>/</span><b>'+escapeModelCardText(base.title)+'</b></div>'+
   '<h1 class="sr-only">'+escapeModelCardText(base.title)+'</h1>'+
  '</div></section>'+
  '<section class="section model-selection"><div class="container">'+
   '<section class="category-advanced-filter" aria-label="Расширенный фильтр">'+
    '<button type="button" class="category-filter-toggle" id="category-filter-toggle" aria-expanded="false" aria-controls="category-filter-panel"><span>Расширенный фильтр</span><span class="category-filter-toggle-arrow" aria-hidden="true">⌄</span></button>'+
    '<div class="category-filter-panel" id="category-filter-panel" hidden><div class="category-filter-grid">'+filterControlsMarkup+'</div><div class="category-filter-footer"><p class="category-filter-status" id="category-filter-status" aria-live="polite"></p><p class="category-filter-note">Фильтры доступны по мере заполнения характеристик моделей.</p><button type="button" class="category-filter-reset" id="category-filter-reset">Сбросить</button></div></div>'+
    '<p class="category-filter-empty" id="category-filter-empty" hidden>По выбранным параметрам моделей не найдено.</p>'+
   '</section>'+
   '<div class="model-grid">'+modelCards+'</div>'+
  '</div></section>';
 const categoryFilterToggle=root.querySelector("#category-filter-toggle");
 const categoryFilterPanel=root.querySelector("#category-filter-panel");
 const categoryFilterReset=root.querySelector("#category-filter-reset");
 const categoryFilterStatus=root.querySelector("#category-filter-status");
 const categoryFilterEmpty=root.querySelector("#category-filter-empty");
 const categoryFilterInputs=[...root.querySelectorAll("[data-category-filter]")];
 const categoryModelCards=[...root.querySelectorAll(".model-card")];
 const categoryFilterValue=value=>String(value??"").toLocaleLowerCase("ru").replace(/ё/g,"е").trim();
 const applyCategoryModelFilters=()=>{
  let visible=0;
  categoryModelCards.forEach(card=>{
   const matches=categoryFilterInputs.every(input=>{
    if(input.disabled)return true;
    const value=input.type==="checkbox"?(input.checked?"Да":""):input.value;
    if(!value)return true;
    const actual=card.getAttribute("data-model-filter-"+input.dataset.categoryFilter)||"";
    if(input.dataset.categoryFilter==="price"){
     const [minText,maxText]=value.split(":");
     if(!actual)return false;
     const price=Number(actual),min=Number(minText),max=Number(maxText);
     return Number.isFinite(price)&&price>=min&&price<max;
    }
    return categoryFilterValue(actual)===categoryFilterValue(value);
   });
   card.hidden=!matches;
   if(matches)visible++;
  });
  if(categoryFilterStatus)categoryFilterStatus.textContent="Показано моделей: "+visible+" из "+categoryModelCards.length;
  if(categoryFilterEmpty)categoryFilterEmpty.hidden=visible!==0;
 };
 categoryFilterToggle?.addEventListener("click",()=>{
  const expanded=categoryFilterToggle.getAttribute("aria-expanded")==="true";
  categoryFilterToggle.setAttribute("aria-expanded",String(!expanded));
  if(categoryFilterPanel)categoryFilterPanel.hidden=expanded;
 });
 categoryFilterInputs.forEach(input=>input.addEventListener("change",applyCategoryModelFilters));
 categoryFilterReset?.addEventListener("click",()=>{
  categoryFilterInputs.forEach(input=>{if(input.type==="checkbox")input.checked=false;else input.value="";});
  applyCategoryModelFilters();
 });
 applyCategoryModelFilters();
 const syncModelFavorite=button=>{
  const modelNumber=button.dataset.modelNumber||"";
  const title=button.dataset.modelTitle||"модель";
  const active=Boolean(window.HMFavorites&&window.HMFavorites.has(id,modelNumber));
  button.setAttribute("aria-pressed",String(active));
  button.setAttribute("aria-label",(active?"Убрать":"Добавить")+" «"+title+"» "+(active?"из избранного":"в избранное"));
 };
 root.querySelectorAll(".model-card-favorite").forEach(button=>{
  syncModelFavorite(button);
  button.addEventListener("click",()=>{
   if(!window.HMFavorites)return;
   window.HMFavorites.toggle(id,button.dataset.modelNumber);
   syncModelFavorite(button);
  });
 });
 root.querySelectorAll(".model-card-cart-button").forEach(button=>{
  button.addEventListener("click",()=>{
   const label="В корзину";
   const card=button.closest(".model-card");
   const image=card?.querySelector(".model-card-image img")?.src||base.image||"";
   const amount=value=>{const parsed=Number(value);return Number.isFinite(parsed)&&parsed>0?parsed:null;};
   try{
    if(!window.HMCart||typeof window.HMCart.add!=="function")throw new Error("Cart unavailable");
    window.HMCart.add({
     title:button.dataset.modelTitle||base.title,
     sku:button.dataset.modelSku||String(base.sku||"")+"-"+String(button.dataset.modelNumber||""),
     price:Number(button.dataset.modelPrice)||Number(base.price)||10000,
     image,category:id,model:button.dataset.modelNumber||"",custom:false,quantity:1,
     width:amount(button.dataset.modelWidth),depth:amount(button.dataset.modelDepth),height:amount(button.dataset.modelHeight),
     purpose:"Для дома",fabric:null
    });
    button.disabled=true;
    button.textContent="Добавлено ✓";
    window.setTimeout(()=>{button.textContent=label;button.disabled=false;},1400);
   }catch(error){
    button.textContent="Попробуйте ещё раз";
    window.setTimeout(()=>{button.textContent=label;},1800);
   }
  });
 });
 const categoryUrl='https://deniskropachev-source.github.io/huggemebel-website/'+routePath(id,null);
 const breadcrumbData={"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"huggemebel.ru","item":"https://deniskropachev-source.github.io/huggemebel-website/"},{"@type":"ListItem","position":2,"name":base.title,"item":categoryUrl}]};
 let breadcrumbScript=document.getElementById('category-breadcrumb-jsonld');
 if(!breadcrumbScript){breadcrumbScript=document.createElement('script');breadcrumbScript.type='application/ld+json';breadcrumbScript.id='category-breadcrumb-jsonld';document.head.appendChild(breadcrumbScript);}
 breadcrumbScript.textContent=JSON.stringify(breadcrumbData);
}

const demoFabricTypes=[{id:"velour",name:"Велюр"},{id:"chenille",name:"Шенилл"},{id:"boucle",name:"Букле"},{id:"eco-leather",name:"Экокожа"},{id:"matting",name:"Рогожка"}];
const demoFabricColors=[
{id:"MAT-DEMO-01",name:"Emerald",tone:"Изумрудный",hex:"#164b3c",galleryStatus:"available"},
{id:"MAT-DEMO-02",name:"Graphite",tone:"Графитовый",hex:"#46515a",galleryStatus:"available"},
{id:"MAT-DEMO-03",name:"Ocean",tone:"Тёмно-синий",hex:"#244b64",galleryStatus:"available"},
{id:"MAT-DEMO-04",name:"Sand",tone:"Песочный",hex:"#d8cbb9",galleryStatus:"available"},
{id:"MAT-DEMO-05",name:"Silver",tone:"Светло-серый",hex:"#aab4bc",galleryStatus:"available"},
{id:"MAT-DEMO-06",name:"Ivory",tone:"Молочный",hex:"#eee7d8",galleryStatus:"available"},
{id:"MAT-DEMO-07",name:"Beige",tone:"Бежевый",hex:"#b99b78",galleryStatus:"available"},
{id:"MAT-DEMO-08",name:"Chocolate",tone:"Шоколадный",hex:"#604334",galleryStatus:"available"},
{id:"MAT-DEMO-09",name:"Terracotta",tone:"Терракотовый",hex:"#b9654b",galleryStatus:"available"},
{id:"MAT-DEMO-10",name:"Burgundy",tone:"Бордовый",hex:"#702d3b",galleryStatus:"available"}];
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
  {id:"02",name:"Carmina",photo:"https://www.aguafabrics.com/images/jcogs_img_pro/cache/agua_fabrics-1669_f_carmina_aqua150mm_x_150mm_300dpi__28de80__9bc655ff21be9e4945bf1480f3addc64cb3d5fe2.webp",description:"Велюр с мягкой поверхностью и эффектом crushed.",shades:"14 оттенков",article:"Каталог Agua Fabrics",composition:"100% обработанный полиэстер",density:"340 г/м² ±5%",abrasion:"Более 50 000 циклов Мартиндейла",care:"По инструкции производителя",source:"https://www.aguafabrics.com/collections/carmina",samples:[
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
  {"id":"03","name":"Primeira","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-ARTICHOKE/thumb.webp","description":"Износостойкий велюр для интенсивной эксплуатации и коммерческих интерьеров.","shades":"30 оттенков","article":"Каталог Agua Fabrics","composition":"100% обработанный полиэстер","density":"Уточняется по артикулу","abrasion":"Уточняется по артикулу","care":"По инструкции производителя","source":"https://www.aguafabrics.com/collections/primeira","samples":[{"id":"Blush Pink","name":"Blush Pink","ru":"Розовый","hex":"#c99399","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-BLUSH-PINK/thumb.webp"},{"id":"Clay","name":"Clay","ru":"Глиняный","hex":"#b77869","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-CLAY/thumb.webp"},{"id":"Artichoke","name":"Artichoke","ru":"Артишок","hex":"#55513a","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-ARTICHOKE/thumb.webp"},{"id":"Tumeric","name":"Tumeric","ru":"Куркума","hex":"#b79a44","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-TUMERIC/thumb.webp"},{"id":"Mauve","name":"Mauve","ru":"Мов","hex":"#8e777d","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-MAUVE/thumb.webp"},{"id":"Cerise","name":"Cerise","ru":"Вишнёвый","hex":"#a52a5d","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-CERISE/thumb.webp"},{"id":"Apple Green","name":"Apple Green","ru":"Яблочно-зелёный","hex":"#77884e","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-APPLE-GREEN/thumb.webp"},{"id":"Paprika","name":"Paprika","ru":"Паприка","hex":"#a34b38","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-PAPRIKA/thumb.webp"},{"id":"Burgundy","name":"Burgundy","ru":"Бордовый","hex":"#633340","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-BURGUNDY/thumb.webp"},{"id":"Marine","name":"Marine","ru":"Морской","hex":"#263f56","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-MARINE/thumb.webp"},{"id":"Aqua","name":"Aqua","ru":"Аква","hex":"#3b6a69","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-AQUA/thumb.webp"},{"id":"Marigold","name":"Marigold","ru":"Золотистый","hex":"#a86b32","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-MARIGOLD/thumb.webp"},{"id":"Aubergine","name":"Aubergine","ru":"Баклажановый","hex":"#4a3848","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-AUBERGINE/thumb.webp"},{"id":"Mallard","name":"Mallard","ru":"Тёмно-бирюзовый","hex":"#305756","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-MALLARD/thumb.webp"},{"id":"Forest","name":"Forest","ru":"Лесной","hex":"#27483c","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-FOREST/thumb.webp"},{"id":"Cinnamon","name":"Cinnamon","ru":"Коричный","hex":"#826343","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-CINNAMON/thumb.webp"},{"id":"Putty","name":"Putty","ru":"Серо-бежевый","hex":"#b6aa98","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-PUTTY/thumb.webp"},{"id":"Silver","name":"Silver","ru":"Серебристый","hex":"#aab0b3","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-SILVER/thumb.webp"},{"id":"Coffee","name":"Coffee","ru":"Кофейный","hex":"#8a7668","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-COFFEE/thumb.webp"},{"id":"Dolphin","name":"Dolphin","ru":"Дельфин","hex":"#777a7b","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-DOLPHIN/thumb.webp"},{"id":"Grey","name":"Grey","ru":"Серый","hex":"#6e7071","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-GREY/thumb.webp"},{"id":"Tempest","name":"Tempest","ru":"Штормовой","hex":"#535c68","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-TEMPEST/thumb.webp"},{"id":"Tobacco","name":"Tobacco","ru":"Табачный","hex":"#765944","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-TOBACCO/thumb.webp"},{"id":"Mole","name":"Mole","ru":"Тауп","hex":"#685d55","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-MOLE/thumb.webp"},{"id":"Slate","name":"Slate","ru":"Сланцевый","hex":"#4f5356","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-SLATE/thumb.webp"},{"id":"Pacific","name":"Pacific","ru":"Тихоокеанский","hex":"#234953","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-PACIFIC/thumb.webp"},{"id":"Mushroom","name":"Mushroom","ru":"Грибной","hex":"#82786d","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-MUSHROOM/thumb.webp"},{"id":"Asphalt","name":"Asphalt","ru":"Асфальт","hex":"#35383b","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-ASPHALT/thumb.webp"},{"id":"Steel","name":"Steel","ru":"Стальной","hex":"#626b70","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-STEEL/thumb.webp"},{"id":"Black","name":"Black","ru":"Чёрный","hex":"#292a2b","photo":"https://swatches.valleyupholstery.co.uk/cat/fabrics/agua-fabrics/PRIMEIRA-BLACK/thumb.webp"}]}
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
 const defaults=demoFabricCollectionsByType[typeId]||demoFabricCollections;const mergedRows=libraryRows.map(row=>{const fallback=defaults.find(item=>item.name===row.name);return fallback?{...fallback,...row,photo:row.name==="Primeira"?(fallback.photo||row.photo||""):(row.photo||fallback.photo||""),samples:Array.isArray(row.samples)&&row.samples.length?row.samples:fallback.samples}:row;});return [...mergedRows,...defaults.filter(item=>!libraryRows.some(row=>row.name===item.name))];
}
const getFabricSampleOptions=collection=>{
 const samples=Array.isArray(collection?.samples)?collection.samples:[];
 if(samples.length)return samples.map(sample=>sample.photo?sample:(collection?.name==="Romantica"?{...sample,photo:romanticaSwatchSprite}:sample));
 return collection?.photo?[{id:"collection-photo",name:collection.name,ru:"Фото ткани",hex:"#aab4bc",photo:collection.photo}]:[];
};
function makeFabricSelection(typeId,colorId,collectionId){
 const type=fabricTypes.find(x=>x.id===typeId)||fabricTypes[0],color=fabricColors.find(x=>x.id===colorId)||fabricColors[0];
 fabricCollections=getFabricCollections(type?.id,color?.id);
 const collection=fabricCollections.find(x=>x.id===collectionId)||fabricCollections[0]||demoFabricCollections[0];
 return {...color,...collection,id:(collection.recordId||color.id+"-"+type.id+"-"+collection.id),baseColorId:color.id,type:type.name,typeId:type.id,collection:collection.name,collectionId:collection.id,photo:collection.photo||""};
}
if(root&&!base){root.innerHTML='<section class="catalog-hero"><div class="container"><p class="eyebrow dark"><span></span> Каталог HuggeMebel</p><h1>Изделие <em>не найдено.</em></h1><p>Вернитесь в каталог и выберите интересующую категорию.</p><a class="button button-dark" href="catalog.html">Вернуться в каталог ↗</a></div></section>';}
function dimensionDiagram(){const seat=id==="pouf"?'<rect x="95" y="75" width="170" height="85" rx="14"/>':'<rect x="95" y="45" width="170" height="65" rx="12"/><rect x="95" y="110" width="170" height="50" rx="8"/><rect x="75" y="90" width="20" height="70" rx="6"/><rect x="265" y="90" width="20" height="70" rx="6"/>';const labels=["Ширина","Глубина","Высота"].map((label,index)=>dimensionValues[index]?label+": "+dimensionValues[index]+" мм":label+" ("+["Ш","Г","В"][index]+")");const seatHeight=window.HUGGE_MODEL_SPECS?.[p?.sku]?.["Высота"];const sideHeightLabel=seatHeight&&!/уточняется/i.test(String(seatHeight))?"Высота: "+seatHeight:"Высота (В)";return `<section class="dimension-drawing"><h2>Габаритная схема</h2><div class="drawing-grid"><figure><svg viewBox="0 0 360 220" role="img" aria-label="Вид спереди: ширина и высота"><g fill="#e8eee9" stroke="#17252B" stroke-width="1.5">${seat}</g><g stroke="#155638" fill="none"><path d="M75 174v22 M285 174v22 M75 188H285 M75 188l7 -4m-7 4 7 4 M285 188l-7 -4m7 4 -7 4 M55 45H65 M55 160H65 M60 45V160"/></g><g fill="#17252B" font-size="12" text-anchor="middle"><text x="180" y="207">${labels[0]}</text><text x="43" y="103" transform="rotate(-90 43 103)">${labels[2]}</text></g></svg><figcaption>Вид спереди</figcaption></figure><figure><svg viewBox="0 0 360 220" role="img" aria-label="Вид сбоку: глубина и высота"><g fill="#e8eee9" stroke="#17252B" stroke-width="1.5">${id==="pouf"?'<rect x="95" y="75" width="170" height="85" rx="14"/>':'<rect x="95" y="45" width="42" height="115" rx="10"/><rect x="137" y="110" width="128" height="50" rx="8"/>'}</g><g stroke="#155638" fill="none"><path d="M95 174v22 M265 174v22 M95 188H265 M95 188l7 -4m-7 4 7 4 M265 188l-7 -4m7 4 -7 4 M278 110h12 M278 160h12 M284 110v50"/></g><g fill="#17252B" font-size="12" text-anchor="middle"><text x="180" y="207">${labels[1]}</text><text x="302" y="135" transform="rotate(-90 302 135)">${sideHeightLabel}</text></g></svg><figcaption>Вид сбоку</figcaption></figure></div></section>`;}
function relatedModelImage(category,number,product){
 const imageKey=category==="sofa-straight"?(number===1?"nord":number===2?"luna":"straight-home"):category==="sofa-corner"?(number===1?"corner-01":number===2?"corner-02":"corner-home"):category==="modular"?(number===1?"modular-01":number===2?"modular-02":"modular-home"):null;
 if(imageKey==="nord")return {src:new URL("images/nord/nord-primary-living-v2.png",documentsBase).href,alt:"Диван Nord в интерьере"};
 if(imageKey)return {src:new URL("images/sofas/"+imageKey+"/interior.png",documentsBase).href,alt:product.title+" — фото в интерьере"};
 return product.image?{src:product.image.replace(/&w=1400/,"&w=640"),alt:"Иллюстрация категории: "+product.title}:null;
}
function relatedModels(){const pairs={ "sofa-straight":["armchair","pouf"],"sofa-corner":["pouf","armchair"],armchair:["sofa-straight","pouf"],pouf:["armchair","sofa-straight"],modular:["pouf","armchair"],banquette:["armchair","pouf"]};const choices=[[id,model==="1"?2:1],...(pairs[id]||[]).map(k=>[k,1])];return '<section class="section related-products"><div class="container"><h2>Другие модели</h2><p>Другие варианты мебели для вашего интерьера.</p><div class="related-grid">'+choices.map(([k,n])=>{const x=window.HUGGE_PRODUCTS[k];if(!x)return "";const name=x.title+" "+(k==="sofa-straight"?["Fjord","Skagen","для дома"][n-1]:["01","02","для дома"][n-1]);const image=relatedModelImage(k,n,x);return '<article class="related-card"><a href="'+routePath(k,n)+'"><div class="related-image">'+(image?'<img src="'+image.src+'" alt="'+image.alt+'" loading="lazy" decoding="async">':'<span>Фото модели готовится</span>')+'</div><div class="related-body"><h3>'+name+'</h3><b>'+("от "+formatPrice(x.modelPrices?.[String(n)]??x.price).replace(/^от\s+/i,""))+'</b></div></a><button type="button" class="related-favorite" data-category="'+k+'" data-model="'+n+'" aria-label="Добавить в избранное" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/></svg></button></article>';}).join("")+'</div></div></section>';}
if(root&&p){
const productBreadcrumb={...(productBreadcrumbs[id]||{category:'Мягкая мебель',categoryHref:'catalog.html',subcategory:p.category}),subcategoryHref:routePath(id,null)};
document.title=p.title+' — HuggeMebel';
root.innerHTML=`<section class="catalog-hero product-compact-hero"><div class="container"><nav class="catalog-breadcrumb product-breadcrumb" aria-label="Хлебные крошки"><a href="index.html">huggemebel.ru</a><span>/</span><a href="${productBreadcrumb.categoryHref}">${productBreadcrumb.category}</a><span>/</span><a href="${productBreadcrumb.subcategoryHref}">${productBreadcrumb.subcategory}</a><span>/</span><b>${p.title}</b></nav></div></section><section class="section product-detail"><div class="container product-layout"><div class="product-visual"><div class="product-gallery"><div class="product-main-image">${(nordGallery||model==="1")?`<button type="button" class="gallery-open" aria-label="Увеличить фотографию"><img src="${nordGallery?nordGallery[0].src:p.image}" alt="${nordGallery?nordGallery[0].alt:"Демонстрационное изображение категории"}" loading="eager" fetchpriority="high" decoding="async"></button>`:`<div class="model-placeholder">Фото модели готовится</div>`}</div><div class="gallery-thumbs" aria-label="${nordGallery?"Фотографии "+p.title:"Фотографии изделия"}">${nordGallery?nordGallery.map((item,index)=>'<button type="button" class="gallery-thumb'+(index===0?' active':'')+'" data-gallery-index="'+index+'" aria-label="'+item.alt.replace(/"/g,'&quot;')+'" aria-pressed="'+(index===0)+'"><img src="'+item.src+'" alt="" loading="lazy"></button>').join(""):model==="1"?`<button type="button" class="gallery-thumb" aria-label="Основное фото" aria-pressed="true"><img src="${p.image}" alt="" loading="lazy"></button><span class="gallery-pending">Дополнительные ракурсы готовятся</span>`:""}</div></div>${nordGallery?"":`<p class="product-photo-caption">Фотографии демонстрационные. Дополнительные ракурсы готовятся.</p>`}<div class="fabric-picker compact-color-picker"><div class="product-color-row"><button type="button" class="button button-outline fabric-open" id="open-fabric-picker" aria-haspopup="dialog" aria-controls="fabric-picker-dialog">Выбрать ткань: Велюр · Изумрудный · Коллекция 01</button><span class="fabric-selected-swatch" id="fabric-selected-swatch" role="img" aria-label="Выбранный цвет ткани: Изумрудный" title="Изумрудный" style="--fabric-color:#164b3c"><i aria-hidden="true"></i><span id="fabric-selected-swatch-name">Изумрудный</span></span><a class="button button-dark product-view-3d" href="https://deniskropachev-source.github.io/soft-furniture-3d-configurator/?v=60&amp;step=4" target="_blank" rel="noopener"><svg class="product-constructor-icon" viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 20 7.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="M12 12 20 7.5M12 12v9M12 12 4 7.5M8 5.2 16 9.7"/></svg><span>3D-конструктор</span></a></div><dialog class="fabric-picker-dialog" id="fabric-picker-dialog" aria-labelledby="fabric-picker-title"><div class="fabric-picker-dialog-head"><div><p class="eyebrow">${p.title} · обивка</p><h2 id="fabric-picker-title">Выберите ткань</h2></div><button type="button" class="fabric-picker-close" aria-label="Закрыть">×</button></div><p class="fabric-picker-intro">Сначала выберите цвет, затем тип ткани и одну из трёх коллекций.</p><section class="fabric-choice-section"><h3>1. Цвет</h3><div class="fabric-swatches" id="fabric-swatches" role="group" aria-label="Цвет обивки"></div></section><section class="fabric-choice-section"><h3>2. Тип ткани</h3><div class="fabric-type-options" id="fabric-type-options" role="group" aria-label="Тип ткани"></div></section><section class="fabric-choice-section"><h3>3. Коллекция ткани</h3><div class="fabric-collection-options" id="fabric-collection-options" role="group" aria-label="Коллекция ткани"></div></section><div class="fabric-variants-host" id="fabric-variants" aria-live="polite"></div><p class="fabric-picker-note" id="fabric-picker-note">Подборка реальных коллекций из открытых каталогов производителей. Цвет на экране ориентировочный; наличие, артикул и характеристики конкретного образца подтверждаются поставщиком.</p><p class="fabric-gallery-status" id="fabric-gallery-status" aria-live="polite"></p><div class="fabric-picker-dialog-actions"><button type="button" class="button button-dark fabric-picker-done">Готово</button></div></dialog></div></div><div class="product-info">${nordDimensions?`<div class="product-meta-row"><span class="product-sku">АРТИКУЛ-КАРКАС · ${p.sku}</span><div class="product-top-actions" aria-label="Отзывы и поделиться"><a class="product-review-count" href="reviews.html" aria-label="Отзывы покупателей"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5c0 4.15-3.8 7.5-8.5 7.5-1.36 0-2.64-.28-3.78-.78L3 20l1.5-4.02A7.1 7.1 0 0 1 3 11.5C3 7.36 6.8 4 11.5 4S20 7.36 20 11.5Z"/></svg><span>Отзывы покупателей</span></a><button type="button" class="product-share-icon" aria-label="Поделиться ссылкой на Nord" title="Поделиться"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 12l9-5M7 12l9 5"/><circle cx="5" cy="12" r="2.5"/><circle cx="18" cy="5" r="2.5"/><circle cx="18" cy="19" r="2.5"/></svg></button></div></div>`:`<span class="product-sku">АРТИКУЛ-КАРКАС · ${p.sku}</span>`}<h1>${p.title}${nordDimensions?' <small class="product-category-subtitle">диван прямой</small>':""}</h1><div class="product-price-note"><b class="standard-model-price">от ${formatPrice(p.price)}</b></div><div class="product-size-summary" aria-label="Габариты модели">${sizeSummaryMarkup}</div><input type="hidden" name="configuration" value="standard"><div class="product-purchase-row"><button type="button" class="button button-dark" id="add-to-cart"><svg class="product-cart-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 1.9-1.4L21 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg><span>В корзину</span></button><button type="button" class="compare-toggle product-favorite-button" id="favorite-model" aria-label="Добавить в избранное" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/></svg></button></div><button type="button" class="button button-outline product-checkout-now" id="checkout-now">Оформить заказ</button><p id="cart-feedback" role="status"></p><p id="favorite-feedback" role="status"></p><section class="nord-config-summary" id="nord-config-summary" hidden aria-live="polite"><div class="nord-config-summary-head"><div><p class="eyebrow">Ваша комплектация</p><h3>Моя конфигурация</h3></div><span class="nord-config-summary-status">Сохранено</span></div><dl><div><dt>Модель</dt><dd id="nord-summary-model">Nord</dd></div><div><dt>Габариты</dt><dd id="nord-summary-dimensions">—</dd></div><div><dt>Обивка</dt><dd id="nord-summary-fabric">—</dd></div><div><dt>Спинка</dt><dd id="nord-summary-back">—</dd></div><div><dt>Боковины</dt><dd id="nord-summary-arms">—</dd></div><div><dt>Сиденье</dt><dd id="nord-summary-seat">—</dd></div></dl><p class="nord-config-summary-note">Параметры получены из 3D-конструктора. Окончательная комплектация и стоимость подтверждаются менеджером.</p></section><div class="product-service-info product-service-inline" aria-label="Доставка, оплата, сборка и гарантия"><div class="product-service-grid"><div class="product-service-item"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5h13v12H2z M15 9h4l3 4v4h-7 M5 17a2 2 0 1 0 4 0 M17 17a2 2 0 1 0 4 0"/></svg><div><h3>Доставка</h3><p>Условия и сроки</p></div></div><div class="product-service-item"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3z M3 10h18 M6 15h4"/></svg><div><h3>Оплата</h3><p>Способы оплаты</p></div></div><div class="product-service-item"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 0 0 1 7.94-7.94z"/></svg><div><h3>Сборка</h3><p>Услуги сборки</p></div></div><div class="product-service-item"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l9 4v6c0 5-9 10-9 10S3 17 3 12V6z M8 12l3 3 5-6"/></svg><div><h3>Гарантия</h3><p>Условия гарантии</p></div></div></div></div></div></div></section><section class="section product-description-wide"><div class="container"><div class="product-description-under-photos"><h2 class="model-description-title">Описание модели</h2><p>${p.description}</p><ul>${p.features.map(x=>`<li>${x}</li>`).join("")}</ul></div></div></section><section class="section product-specs"><div class="container">${dimensionDiagram()}<div class="product-specs-details"><h2>Характеристики модели</h2><p class="specs-note">Характеристики стандартной комплектации. Неутверждённые параметры уточняются.</p><dl class="model-spec-grid" style="display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px 14px!important;margin:12px 0 0!important">${modelSpecRows.map(([label,value])=>`<div class="model-spec-row" style="display:block!important;grid-column:auto!important;min-width:0!important;padding:6px 0!important;border:0!important;box-shadow:none!important;line-height:1.45!important;overflow-wrap:break-word!important;word-break:normal!important;hyphens:auto!important"><dt style="display:inline!important;margin:0!important;border:0!important;text-decoration:none!important">${label}:</dt> <dd style="display:inline!important;margin:0!important;border:0!important;text-decoration:none!important">${value}</dd></div>`).join("")}</dl></div></div></section><section class="product-documents product-documents-inline"><div class="container"><h2>Полезные файлы</h2><div class="product-document-list"><a class="product-document-card" href="${documentHref('passport-template.pdf')}" download="passport-izdeliya-template.pdf" aria-label="Скачать шаблон паспорта изделия, PDF"><span class="product-document-type" aria-hidden="true">PDF</span><span class="product-document-copy"><b>Паспорт изделия</b><small class="product-document-action">Скачать ↗</small></span></a><a class="product-document-card" href="${documentHref('assembly-instruction-template.pdf')}" download="instruktsiya-po-sborke-template.pdf" aria-label="Скачать шаблон инструкции по сборке, PDF"><span class="product-document-type" aria-hidden="true">PDF</span><span class="product-document-copy"><b>Инструкция по сборке</b><small class="product-document-action">Скачать ↗</small></span></a></div></div></section>${relatedModels()}`;
if(validModel){
 const decorate=(selector,...classes)=>root.querySelectorAll(selector).forEach(element=>element.classList.add(...classes));
 document.body.classList.add("pc-page");
 decorate(".product-layout","pc-product");
 decorate(".product-visual","pc-gallery");
 decorate(".product-main-image","pc-main-photo");
 decorate(".gallery-thumbs","pc-thumbnails");
 decorate(".product-info","pc-product-info");
 decorate(".product-price-note","pc-price");
 decorate(".product-size-summary","pc-size-strip");
 decorate(".compact-color-picker","pc-fabric");
 decorate(".product-purchase-row","pc-cart-row");
 decorate("#add-to-cart","pc-add-cart");
 decorate("#favorite-model","pc-favorite");
 decorate("#favorite-model svg","pc-favorite-icon");
 decorate(".product-description-wide","pc-section","pc-description");
 decorate(".dimension-drawing","pc-section","pc-dimensions");
 decorate(".drawing-grid","pc-drawing-grid");
 decorate(".product-specs-details","pc-section","pc-specs");
 decorate(".model-spec-grid","pc-spec-grid");
 decorate(".product-specs","pc-specs-section");
 decorate(".specs-note","pc-section-note");
 decorate(".product-documents-inline","pc-section","pc-files");
 decorate(".product-document-list","pc-file-list");
 decorate(".product-document-card","pc-file");
 decorate(".product-document-type","pc-file-mark");
 decorate(".product-related","pc-related");
 decorate(".related-products","pc-section","pc-related");
 decorate(".related-grid","pc-related-grid");
 decorate(".related-card","pc-related-card");
 decorate(".product-compact-hero .product-breadcrumb","pc-breadcrumb");
 const visual=root.querySelector(".product-visual");
 if(visual&&!visual.querySelector(".gallery-open")){
  const photo=document.createElement("button");photo.type="button";photo.className="gallery-open";photo.setAttribute("aria-label","Открыть фотографию");
  const image=document.createElement("img");image.src=p.image;image.alt=p.title;image.loading="eager";image.fetchPriority="high";image.decoding="async";photo.append(image);
  visual.querySelector(".product-main-image")?.replaceChildren(photo);
 }
 const heroImage=root.querySelector(".product-main-image .gallery-open img");
 if(heroImage&&!nordGallery){heroImage.alt=p.title+" — фото модели";}
 const thumbStrip=root.querySelector(".gallery-thumbs");
 if(thumbStrip&&!thumbStrip.querySelector(".gallery-thumb")){
  const thumb=document.createElement("button");thumb.type="button";thumb.className="gallery-thumb active";thumb.setAttribute("aria-label","Основное фото: "+p.title);thumb.setAttribute("aria-pressed","true");
  const image=document.createElement("img");image.src=p.image;image.alt="";image.loading="lazy";thumb.append(image);thumbStrip.replaceChildren(thumb);
 }
 root.querySelector(".product-photo-caption")?.remove();
 root.querySelectorAll(".model-spec-grid,.model-spec-row,.model-spec-row dt,.model-spec-row dd").forEach(element=>element.removeAttribute("style"));
 const heading=root.querySelector(".product-info h1");
 if(heading&&!heading.querySelector("small")){const subtitle=document.createElement("small");subtitle.className="product-category-subtitle";subtitle.textContent=(modelTypeLabels[id]||p.category||"").toLocaleLowerCase("ru");heading.append(subtitle);}
 const info=root.querySelector(".product-info");
 if(info){
  let meta=info.querySelector(".product-meta-row");
  const sku=info.querySelector(".product-sku");
  if(!meta){meta=document.createElement("div");meta.className="product-meta-row";if(sku){sku.replaceWith(meta);meta.append(sku);}else info.prepend(meta);}
  meta.classList.add("pc-meta-line");
  meta.querySelector(".product-top-actions")?.remove();
  const skuLabel=meta.querySelector(".product-sku");
  const shareMarkup='<div class="pc-rating"><b>Нет оценок</b><a href="reviews.html" aria-label="Отзывы покупателей">(0 отзывов)</a><i aria-hidden="true"></i><div class="pc-share-wrap"><button class="pc-share-toggle" type="button" data-share-toggle aria-haspopup="true" aria-expanded="false" aria-controls="pc-share-menu">↗ Поделиться</button><div class="pc-share-menu" id="pc-share-menu" role="menu" aria-label="Поделиться ссылкой" hidden><a role="menuitem" data-share-service="telegram" target="_blank" rel="noopener noreferrer"><span class="pc-share-wordmark" aria-hidden="true">➤</span>Telegram</a><a role="menuitem" data-share-service="vk" target="_blank" rel="noopener noreferrer"><span class="pc-share-wordmark" aria-hidden="true">VK</span>ВКонтакте</a><a role="menuitem" data-share-service="max" target="_blank" rel="noopener noreferrer"><span class="pc-share-wordmark" aria-hidden="true">M</span>MAX</a><button type="button" role="menuitem" data-copy-share-link>▢ Скопировать ссылку</button><span class="pc-share-status" data-share-status role="status" aria-live="polite"></span></div></div></div>';
  if(skuLabel)skuLabel.classList.add("pc-sku");
  const heading=info.querySelector("h1");
  if(heading)heading.insertAdjacentHTML("afterend",shareMarkup);else meta.insertAdjacentHTML("beforeend",shareMarkup);
 }
 decorate(".product-action-row","pc-action-row");
 const view3d=root.querySelector(".product-view-3d");
 if(view3d){view3d.href="https://deniskropachev-source.github.io/soft-furniture-3d-configurator/?v=101&step=1&source=huggemebel&category="+encodeURIComponent(id)+"&model="+encodeURIComponent(model);view3d.classList.add("pc-3d-button");}
 decorate(".product-checkout-now","pc-checkout-button");
 const fabricPicker=root.querySelector(".product-visual > .compact-color-picker");
 const productInfo=root.querySelector(".product-info");
 if(fabricPicker&&productInfo){
   const purchaseRow=productInfo.querySelector(".product-purchase-row");
   if(purchaseRow)purchaseRow.before(fabricPicker);
   else productInfo.append(fabricPicker);
  const colorRow=fabricPicker.querySelector(".product-color-row");
  const fabricOpen=colorRow?.querySelector(".fabric-open");
  const selectedSwatch=colorRow?.querySelector(".fabric-selected-swatch");
  const view3d=colorRow?.querySelector(".product-view-3d");
  if(colorRow&&fabricOpen&&selectedSwatch&&view3d){
   const fabricSelection=document.createElement("div");
   fabricSelection.className="nord-fabric-selection";
   const quickSwatches=document.createElement("div");
   quickSwatches.className="nord-inline-fabric-swatches";
   fabricSelection.append(fabricOpen,selectedSwatch,quickSwatches);
   colorRow.replaceChildren(fabricSelection);
    const checkoutButton=productInfo.querySelector(".product-checkout-now");
    const productActionRow=document.createElement("div");
    productActionRow.className="product-action-row product-primary-actions pc-action-row";
    productActionRow.append(view3d);
    if(checkoutButton)productActionRow.append(checkoutButton);
    if(purchaseRow)purchaseRow.after(productActionRow);
    else fabricPicker.after(productActionRow);
  }
 }
  productInfo?.querySelector(".product-service-inline")?.remove();
}
const shareButton=root.querySelector(".product-share-icon");
if(shareButton){
 const shareStatus=document.createElement("span");
 shareStatus.className="product-share-status";
 shareStatus.setAttribute("role","status");
 shareStatus.setAttribute("aria-live","polite");
 shareButton.after(shareStatus);
 shareButton.addEventListener("click",async()=>{
  const data={title:p.title+" — HuggeMebel",text:"Посмотрите модель "+p.title+" на сайте HuggeMebel.",url:location.href};
  try{
   if(typeof navigator.share==="function"){
    await navigator.share(data);
    shareStatus.textContent="Ссылка готова к отправке.";
   }else if(navigator.clipboard&&typeof navigator.clipboard.writeText==="function"){
    await navigator.clipboard.writeText(data.url);
    shareStatus.textContent="Ссылка скопирована.";
   }else{
    const field=document.createElement("textarea");
    field.value=data.url;field.setAttribute("readonly","");
    field.style.position="fixed";field.style.opacity="0";
    document.body.append(field);field.select();
    const copied=document.execCommand("copy");field.remove();
    shareStatus.textContent=copied?"Ссылка скопирована.":"Не удалось скопировать ссылку.";
   }
  }catch(error){
   if(error?.name==="AbortError")return;
   shareStatus.textContent="Не удалось поделиться. Скопируйте адрес страницы вручную.";
  }
 });
}
const serviceDialog=document.createElement("dialog");serviceDialog.className="product-service-dialog";serviceDialog.innerHTML='<form method="dialog"><button class="service-close" aria-label="Закрыть">×</button></form><h2></h2><p></p>';root.append(serviceDialog);const serviceDetails=["Стоимость и сроки доставки согласовываются с менеджером при оформлении заказа.","Способ и порядок оплаты согласовываются при оформлении заказа.","Необходимость сборки и условия её выполнения согласовываются при оформлении заказа.","Условия и срок гарантии уточняются в документах на изделие при оформлении заказа."];root.querySelectorAll(".product-service-inline .product-service-item").forEach((item,i)=>{const h=item.querySelector("h3");const b=document.createElement("button");b.type="button";b.className="service-detail-trigger";b.textContent=h.textContent;h.replaceChildren(b);b.addEventListener("click",()=>{serviceDialog.querySelector("h2").textContent=b.textContent;serviceDialog.querySelector("p").textContent=serviceDetails[i];serviceDialog.showModal();});});
const galleryOpen=root.querySelector(".gallery-open");
if(galleryOpen){
 let items=nordGallery||[{src:p.image,label:"Основное фото",alt:p.title}];
 const dialog=document.createElement("dialog");dialog.className="product-lightbox";
 dialog.innerHTML=`<button type="button" class="gallery-close" aria-label="Закрыть">×</button><div class="product-lightbox-thumbs" aria-label="Фотографии изделия"></div><div class="product-lightbox-stage"><button type="button" class="gallery-nav gallery-prev" aria-label="Предыдущая фотография">‹</button><img alt=""><button type="button" class="gallery-nav gallery-next" aria-label="Следующая фотография">›</button><span class="gallery-counter" aria-live="polite"></span></div>`;
 root.appendChild(dialog);
 const lightboxThumbContainer=dialog.querySelector(".product-lightbox-thumbs");
 lightboxThumbContainer.innerHTML=items.map((item,index)=>`<button type="button" class="product-lightbox-thumb${index===0?" active":""}" data-lightbox-index="${index}" aria-label="${item.alt}" aria-pressed="${index===0}"><img src="${item.src}" alt=""></button>`).join("");
 const mainImage=galleryOpen.querySelector("img"),dialogImage=dialog.querySelector(".product-lightbox-stage img");
 const lightboxStage=dialog.querySelector(".product-lightbox-stage");
 let zoomLevel=1,panX=0,panY=0,isPanning=false,panStartX=0,panStartY=0,panOriginX=0,panOriginY=0;
 const applyZoom=()=>{
  dialogImage.style.transform="translate("+panX+"px,"+panY+"px) scale("+zoomLevel+")";
  dialogImage.classList.toggle("is-zoomed",zoomLevel>1);
  lightboxStage.classList.toggle("is-zoomed",zoomLevel>1);
 };
 const resetZoom=()=>{zoomLevel=1;panX=0;panY=0;applyZoom();};
 const changeZoom=(delta,clientX,clientY)=>{
  const next=Math.max(1,Math.min(4,zoomLevel+delta));
  if(next===zoomLevel)return;
  const rect=lightboxStage.getBoundingClientRect();
  const x=clientX-rect.left-rect.width/2-panX;
  const y=clientY-rect.top-rect.height/2-panY;
  const ratio=next/zoomLevel;
  panX=panX-x*(ratio-1);panY=panY-y*(ratio-1);
  zoomLevel=next;
  if(zoomLevel===1){panX=0;panY=0;}
  applyZoom();
 };
 let thumbs=[...root.querySelectorAll(".gallery-thumb")],lightboxThumbs=[...dialog.querySelectorAll(".product-lightbox-thumb")];let activeIndex=0;
 function setPhotoBackdrop(frame,src){
  if(!frame||!src)return;
  const safeSrc=new URL(src,document.baseURI).href.replace(/"/g,"%22");
  frame.style.setProperty("--gallery-photo-backdrop",`url("${safeSrc}")`);
 }
 setPhotoBackdrop(galleryOpen,items[0]?.src||mainImage.src);
 thumbs.forEach((button,i)=>setPhotoBackdrop(button,items[i]?.src||button.querySelector("img")?.src));
 function rebuildGallery(nextItems){
  if(nordGallery)return false; if(!Array.isArray(nextItems)||!nextItems.length)return false;
  items=nextItems;activeIndex=0;
  const strip=root.querySelector(".gallery-thumbs");
  const threeDButton=strip?.querySelector(".nord-3d-thumb");
  if(strip)strip.innerHTML=items.map((item,index)=>'<button type="button" class="gallery-thumb'+(index===0?' active':'')+'" data-gallery-index="'+index+'" aria-label="'+item.alt.replace(/"/g,'&quot;')+'" aria-pressed="'+(index===0)+'"><img src="'+item.src+'" alt="'+item.alt.replace(/"/g,'&quot;')+'" loading="lazy"></button>').join("");
  if(threeDButton&&strip)strip.prepend(threeDButton);
  lightboxThumbContainer.innerHTML=items.map((item,index)=>'<button type="button" class="product-lightbox-thumb'+(index===0?' active':'')+'" data-lightbox-index="'+index+'" aria-label="'+item.alt.replace(/"/g,'&quot;')+'" aria-pressed="'+(index===0)+'"><img src="'+item.src+'" alt="" loading="lazy"></button>').join("");
  thumbs=[...root.querySelectorAll(".gallery-thumb")];lightboxThumbs=[...dialog.querySelectorAll(".product-lightbox-thumb")];
  thumbs.forEach((button,i)=>{setPhotoBackdrop(button,items[i].src);button.addEventListener("click",()=>selectImage(i));});
  lightboxThumbs.forEach((button,i)=>button.addEventListener("click",()=>selectImage(i)));
  selectImage(0);return true;
 }
 const imagePreloadCache=new Map();
 function preloadGalleryImage(item){
  if(!item?.src||imagePreloadCache.has(item.src))return imagePreloadCache.get(item?.src);
  const image=new Image();image.decoding="async";image.fetchPriority="high";
  const promise=new Promise(resolve=>{image.onload=()=>resolve(true);image.onerror=()=>{imagePreloadCache.delete(item.src);resolve(false);};});
  image.src=item.src;imagePreloadCache.set(item.src,promise);return promise;
 }
 function preloadNearbyImages(index){if(items.length<2)return;[1,2].forEach(offset=>preloadGalleryImage(items[(index+offset)%items.length]));}
 function selectImage(index,open=false,direction=0){
  if(!items.length)return;
  activeIndex=Math.max(0,Math.min(Number.isFinite(index)?Math.trunc(index):0,items.length-1));const item=items[activeIndex];
  mainImage.src=item.src;mainImage.alt=item.alt;
  dialogImage.loading="eager";dialogImage.decoding="async";dialogImage.fetchPriority="high";
  dialogImage.src=item.src;dialogImage.alt=item.alt;
  dialogImage.classList.remove("gallery-slide-next","gallery-slide-prev");
  void dialogImage.offsetWidth;
  if(direction)dialogImage.classList.add(direction>0?"gallery-slide-next":"gallery-slide-prev");
  preloadNearbyImages(activeIndex);
  resetZoom();
  setPhotoBackdrop(galleryOpen,item.src);
  thumbs.forEach((button,i)=>{button.classList.toggle("active",i===activeIndex);button.setAttribute("aria-pressed",String(i===activeIndex));});
  lightboxThumbs.forEach((button,i)=>{button.classList.toggle("active",i===activeIndex);button.setAttribute("aria-pressed",String(i===activeIndex));});
  dialog.querySelector(".gallery-counter").textContent=(activeIndex+1)+" / "+items.length;
  dialog.querySelector(".gallery-prev").disabled=items.length<2;
  dialog.querySelector(".gallery-next").disabled=items.length<2;
  if(open&&!dialog.open)dialog.showModal();
 }
 const moveGallery=step=>selectImage((activeIndex+step+items.length)%items.length,false,step);
 dialog.querySelector(".gallery-prev").addEventListener("click",()=>moveGallery(-1));
 dialog.querySelector(".gallery-next").addEventListener("click",()=>moveGallery(1));
 dialog.addEventListener("keydown",event=>{
  if(event.key==="ArrowLeft"){event.preventDefault();moveGallery(-1);}
  if(event.key==="ArrowRight"){event.preventDefault();moveGallery(1);}
 });
 thumbs.forEach((button,i)=>button.addEventListener("click",()=>selectImage(nordGallery?Number(button.dataset.galleryIndex):i)));
 lightboxThumbs.forEach((button,i)=>button.addEventListener("click",()=>selectImage(i)));
 galleryOpen.addEventListener("click",()=>{selectImage(activeIndex,true);preloadNearbyImages(activeIndex);});
 // Initialize the hero image from the same source as the first thumbnail.
 selectImage(0);
 dialog.querySelector(".gallery-close").addEventListener("click",()=>dialog.close());
 dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
 lightboxStage.addEventListener("wheel",event=>{
  event.preventDefault();
  changeZoom(event.deltaY<0?.25:-.25,event.clientX,event.clientY);
 },{passive:false});
 dialogImage.addEventListener("dblclick",event=>{
  if(zoomLevel>1)resetZoom();
  else changeZoom(1.5,event.clientX,event.clientY);
 });
 dialogImage.addEventListener("pointerdown",event=>{
  if(event.pointerType==="touch"||zoomLevel<=1)return;
  isPanning=true;panStartX=event.clientX;panStartY=event.clientY;
  panOriginX=panX;panOriginY=panY;dialogImage.setPointerCapture(event.pointerId);
 });
 dialogImage.addEventListener("pointermove",event=>{
  if(event.pointerType==="touch"||!isPanning)return;
  panX=panOriginX+event.clientX-panStartX;panY=panOriginY+event.clientY-panStartY;applyZoom();
 });
 const stopPanning=()=>{isPanning=false;};
 dialogImage.addEventListener("pointerup",stopPanning);
 dialogImage.addEventListener("pointercancel",stopPanning);
 let touchStartDistance=0,touchStartZoom=1,touchStartCenterX=0,touchStartCenterY=0,touchStartPanX=0,touchStartPanY=0,touchSwipeStartX=0,touchSwipeStartY=0,touchSwipeStartTime=0,touchSwipeEligible=false;
 const touchDistance=touches=>Math.hypot(touches[0].clientX-touches[1].clientX,touches[0].clientY-touches[1].clientY);
 const touchCenter=touches=>({x:(touches[0].clientX+touches[1].clientX)/2,y:(touches[0].clientY+touches[1].clientY)/2});
 dialogImage.addEventListener("touchstart",event=>{
  touchSwipeEligible=event.touches.length===1&&zoomLevel===1;
  if(touchSwipeEligible){touchSwipeStartX=event.touches[0].clientX;touchSwipeStartY=event.touches[0].clientY;touchSwipeStartTime=Date.now();}
  if(event.touches.length===2){
   touchSwipeEligible=false;
   event.preventDefault();touchStartDistance=touchDistance(event.touches);touchStartZoom=zoomLevel;
   const center=touchCenter(event.touches);touchStartCenterX=center.x;touchStartCenterY=center.y;
   touchStartPanX=panX;touchStartPanY=panY;
  }else if(event.touches.length===1&&zoomLevel>1){
   touchStartCenterX=event.touches[0].clientX;touchStartCenterY=event.touches[0].clientY;
   touchStartPanX=panX;touchStartPanY=panY;
  }
 },{passive:false});
 dialogImage.addEventListener("touchmove",event=>{
  if(event.touches.length===2&&touchStartDistance>0){
   event.preventDefault();const center=touchCenter(event.touches);
   zoomLevel=Math.max(1,Math.min(4,touchStartZoom*touchDistance(event.touches)/touchStartDistance));
   if(zoomLevel<=1){panX=0;panY=0;}else{panX=touchStartPanX+center.x-touchStartCenterX;panY=touchStartPanY+center.y-touchStartCenterY;}
   applyZoom();
  }else if(event.touches.length===1&&zoomLevel>1){
   event.preventDefault();panX=touchStartPanX+event.touches[0].clientX-touchStartCenterX;panY=touchStartPanY+event.touches[0].clientY-touchStartCenterY;applyZoom();
  }
 },{passive:false});
 dialogImage.addEventListener("touchend",event=>{
  if(event.touches.length<2)touchStartDistance=0;
  if(touchSwipeEligible&&event.changedTouches.length){
   const touch=event.changedTouches[0],dx=touch.clientX-touchSwipeStartX,dy=touch.clientY-touchSwipeStartY;
   if(Math.abs(dx)>55&&Math.abs(dy)<85&&Date.now()-touchSwipeStartTime<900&&zoomLevel===1)moveGallery(dx<0?1:-1);
  }
  touchSwipeEligible=false;
  if(zoomLevel<=1)resetZoom();
 },{passive:true});
 dialogImage.addEventListener("touchcancel",()=>{touchStartDistance=0;touchSwipeEligible=false;},{passive:true});
 galleryOpen.addEventListener("mousemove",event=>{
  const rect=galleryOpen.getBoundingClientRect();
  const x=((event.clientX-rect.left)/rect.width)*100;
  const y=((event.clientY-rect.top)/rect.height)*100;
  mainImage.style.transformOrigin=x+"% "+y+"%";
 });
 galleryOpen.addEventListener("mouseleave",()=>{mainImage.style.transformOrigin="center";});
 root.addEventListener("nord-fabric-change",()=>{
  if(!nordDimensions)return;
  const status=root.querySelector("#fabric-gallery-status");
  if(status)status.textContent="Выбран оттенок "+selected.tone+". В галерее показаны базовые фотографии изумрудного Nord.";
 });

}
const savedConfigKey="huggemebel-nord-upholstery-v1";let savedConfig=null;try{savedConfig=JSON.parse(localStorage.getItem(savedConfigKey)||"null")}catch(e){}

if(nordDimensions){
const thumb=document.createElement("button");thumb.type="button";thumb.className="nord-3d-thumb";thumb.setAttribute("aria-label","Открыть 3D-модель Nord");thumb.style.setProperty("--nord-3d-thumb-image",'url("'+nordGallery[0].src+'")');const marker=document.createElement("span");marker.className="nord-3d-badge";marker.textContent="3D";marker.setAttribute("aria-hidden","true");thumb.append(marker);const galleryStrip=root.querySelector(".gallery-thumbs")||root.querySelector(".gallery-thumb")?.parentElement||root.querySelector(".product-visual");if(galleryStrip){thumb.style.setProperty("order","-999","important");galleryStrip.insertBefore(thumb,galleryStrip.firstElementChild);}
const viewer=document.createElement("dialog");viewer.className="nord-3d-dialog";viewer.setAttribute("aria-label","3D-модель Nord");viewer.innerHTML='<div class="nord-3d-header"><h2>Nord — 3D-модель</h2><button type="button" class="nord-3d-close" aria-label="Закрыть">×</button></div><div class="nord-3d-stage"></div><div class="nord-3d-footer"><span>Перетаскивайте для вращения · колесо или два пальца для масштаба</span><div class="nord-3d-controls"><button type="button" class="nord-3d-spin" aria-pressed="false">Автовращение</button><button type="button" class="nord-3d-full">На весь экран</button><button type="button" class="nord-3d-reset">Исходный вид</button></div></div>';root.append(viewer);
let instance=null,session=0;root.addEventListener("nord-fabric-change",()=>{if(instance){instance.setColor(selected.hex);instance.setFabricType(selected.typeId);}});const stage=viewer.querySelector(".nord-3d-stage");const saveButton=document.createElement("button");saveButton.type="button";saveButton.className="nord-3d-save-button";saveButton.textContent="Сохранить изменения";saveButton.onclick=()=>{saveUpholsteryConfig();saveButton.textContent="Сохранено ✓";};stage.before(saveButton);const presetsPanel=document.createElement("section");presetsPanel.className="nord-3d-presets";presetsPanel.innerHTML='<strong>Мои варианты обивки</strong><p>Сохраняйте несколько исполнений и сравнивайте их.</p><div class="nord-3d-presets-list" role="list"></div>';saveButton.after(presetsPanel);const presetsList=presetsPanel.querySelector(".nord-3d-presets-list");const compareSelected=new Set();let compareInstances=[];const compareButton=document.createElement("button");compareButton.type="button";compareButton.className="nord-3d-compare-button";compareButton.textContent="Сравнить выбранные (0)";presetsPanel.append(compareButton);const compareArea=document.createElement("div");compareArea.className="nord-3d-compare-area";compareArea.hidden=true;presetsPanel.append(compareArea);const presetsKey="huggemebel-nord-upholstery-presets-v1";const readPresets=()=>{try{const data=JSON.parse(localStorage.getItem(presetsKey)||"[]");return Array.isArray(data)?data.filter(item=>item&&typeof item==="object"&&typeof item.id==="string"):[]}catch(e){return []}};const drawPresets=()=>{const items=readPresets();presetsList.replaceChildren();compareSelected.forEach(id=>{if(!items.some(x=>x.id===id))compareSelected.delete(id)});compareButton.textContent="Сравнить выбранные ("+compareSelected.size+")";if(!items.length){const empty=document.createElement("small");empty.textContent="Пока нет сохранённых вариантов.";presetsList.append(empty);return;}items.forEach((item,index)=>{const row=document.createElement("div");row.className="nord-3d-preset-row";row.setAttribute("role","listitem");const load=document.createElement("button");load.type="button";load.className="nord-3d-preset-load";load.textContent=item.name+" · "+item.typeName+" · "+item.colorName;load.onclick=()=>{selectedTypeId=item.typeId;selectedColorId=item.colorId;selectedCollectionId=item.collectionId;selectedFabricSampleId=item.sampleId||"";selected=makeFabricSelection(selectedTypeId,selectedColorId,selectedCollectionId);structuralConfig={...structuralConfig,back:item.back||0,arm:item.arm||0,seat:item.seat||0};moduleControl.querySelectorAll("select").forEach(select=>{select.value=String(structuralConfig[select.dataset.module]);});rebuildNord();renderFabricChoices();renderFabric();updateRequest();const scale=viewer.querySelector("#nord-texture-scale"),direction=viewer.querySelector("#nord-texture-direction"),intensity=viewer.querySelector("#nord-texture-intensity");if(scale){scale.value=item.textureScale;scale.dispatchEvent(new Event("input"));}if(direction){direction.value=item.textureRotation;direction.dispatchEvent(new Event("input"));}if(intensity){intensity.value=item.textureIntensity;intensity.dispatchEvent(new Event("input"));}root.dispatchEvent(new Event("nord-fabric-change"));saveButton.textContent="Исполнение загружено ✓";};const del=document.createElement("button");del.type="button";del.className="nord-3d-preset-delete";del.textContent="Удалить";del.setAttribute("aria-label","Удалить "+item.name);del.onclick=()=>{const next=readPresets().filter(x=>x.id!==item.id);localStorage.setItem(presetsKey,JSON.stringify(next));drawPresets();};const pick=document.createElement("input");pick.type="checkbox";pick.checked=compareSelected.has(item.id);pick.setAttribute("aria-label","Выбрать "+item.name+" для сравнения");pick.onchange=()=>{if(pick.checked){if(compareSelected.size>=3){pick.checked=false;return;}compareSelected.add(item.id);}else compareSelected.delete(item.id);compareButton.textContent="Сравнить выбранные ("+compareSelected.size+")";};row.append(pick,load,del);presetsList.append(row);});};saveButton.onclick=()=>{const items=readPresets();const record={id:"preset-"+Date.now(),name:"Вариант "+(items.length+1),back:structuralConfig.back,arm:structuralConfig.arm,seat:structuralConfig.seat,typeId:selectedTypeId,typeName:selected.type,colorId:selectedColorId,colorName:selected.tone,collectionId:selectedCollectionId,sampleId:selectedFabricSampleId,textureScale:Number(viewer.querySelector("#nord-texture-scale")?.value||100),textureRotation:Number(viewer.querySelector("#nord-texture-direction")?.value||0),textureIntensity:Number(viewer.querySelector("#nord-texture-intensity")?.value??100),savedAt:new Date().toISOString()};if(items.length>=6)items.shift();items.push(record);try{localStorage.setItem(presetsKey,JSON.stringify(items));drawPresets();saveButton.textContent="Изменения сохранены ✓";}catch(e){saveButton.textContent="Не удалось сохранить";}};drawPresets();compareButton.onclick=async()=>{const chosen=readPresets().filter(x=>compareSelected.has(x.id));if(chosen.length<2){compareArea.hidden=false;compareArea.textContent="Выберите минимум два варианта и максимум три.";return;}compareInstances.forEach(x=>x.dispose());compareInstances=[];compareArea.replaceChildren();compareArea.hidden=false;const heading=document.createElement("strong");heading.className="nord-3d-compare-heading";heading.textContent="Сравнение исполнений";compareArea.append(heading);const grid=document.createElement("div");grid.className="nord-3d-compare-grid";compareArea.append(grid);try{const module=await import(new URL("nord-viewer.js?v=nord-3d-refresh-20261229-v3",documentsBase).href);if(!viewer.open)return;chosen.forEach(item=>{const card=document.createElement("article");card.className="nord-3d-compare-card";const title=document.createElement("strong");title.textContent=item.name+" · "+item.typeName+" · "+item.colorName;const stage=document.createElement("div");stage.className="nord-3d-compare-stage";card.append(title,stage);grid.append(card);const model=module.mountNord(stage,item.hex||makeFabricSelection(item.typeId,item.colorId,item.collectionId).hex,item.typeId,{back:item.back||0,arm:item.arm||0,seat:item.seat||0});model.setTextureScale(Number(item.textureScale||100)/100);model.setTextureRotation(Number(item.textureRotation||0));model.setTextureIntensity(Number(item.textureIntensity??100)/100);compareInstances.push(model);});}catch(error){compareInstances.forEach(x=>x.dispose());compareInstances=[];compareArea.textContent="Не удалось загрузить сравнение. Проверьте подключение и поддержку WebGL.";}};let structuralConfig={back:0,arm:0,seat:0,width:2000,depth:800};const moduleControl=document.createElement("section");moduleControl.className="nord-3d-module-controls";moduleControl.innerHTML='<strong>Конструкция дивана</strong><p>Выберите взаимозаменяемые модули. Изменения сразу отобразятся в 3D.</p><div class="nord-3d-module-fields"><label>Спинка<select data-module="back"><option value="0">Nord</option><option value="1">Низкая</option><option value="2">Высокая</option><option value="3">Вертикальные швы</option><option value="4">Наклонная</option></select></label><label>Боковины<select data-module="arm"><option value="0">Nord</option><option value="1">Узкие</option><option value="2">Широкие</option><option value="3">Скруглённые</option><option value="4">Наклонные</option></select></label><label>Сиденье<select data-module="seat"><option value="0">Nord</option><option value="1">Две подушки</option><option value="2">Три подушки</option><option value="3">Стёжка</option><option value="4">Низкий профиль</option></select></label></div><p class="nord-3d-module-status" role="status">Стандартная комплектация Nord</p>';stage.before(moduleControl);const moduleStatus=moduleControl.querySelector(".nord-3d-module-status");const rebuildNord=()=>{try{const next={...structuralConfig};const token=++session;if(instance){instance.dispose();instance=null;}const moduleStage=stage;const moduleUrl=new URL("nord-viewer.js?v=nord-3d-refresh-20261229-v3",documentsBase).href;import(moduleUrl).then(mod=>{if(!viewer.open||token!==session)return;instance=mod.mountNord(moduleStage,selected.hex,selected.typeId,next);instance.setTextureScale(Number(textureRange.value)/100);instance.setTextureRotation(Number(directionRange.value));instance.setTextureIntensity(Number(intensityRange.value)/100);moduleStatus.textContent="Конструкция обновлена.";}).catch(()=>{moduleStatus.textContent="Не удалось перестроить модель.";});}catch(e){moduleStatus.textContent="Выбранная комбинация требует проверки.";}};moduleControl.querySelectorAll("select").forEach(select=>select.addEventListener("change",()=>{structuralConfig[select.dataset.module]=Number(select.value);rebuildNord();}));const views=document.createElement("div");views.className="nord-3d-views";views.innerHTML='<strong>Ракурс</strong>'+[['front','Спереди'],['back','Сзади'],['left','Слева'],['right','Справа'],['top','Сверху'],['iso','Изометрия']].map(([key,label])=>'<button type="button" data-view="'+key+'">'+label+'</button>').join('');stage.before(views);const textureControl=document.createElement("div");textureControl.className="nord-3d-texture-scale";textureControl.innerHTML='<label for="nord-texture-scale"><strong>Масштаб фактуры</strong><output for="nord-texture-scale">100%</output></label><input id="nord-texture-scale" type="range" min="50" max="200" step="10" value="'+(savedConfig?.textureScale||100)+'" aria-label="Масштаб фактуры ткани"><div class="nord-3d-texture-hints"><span>Мелкая</span><span>Крупная</span></div>';views.after(textureControl);const directionControl=document.createElement("div");directionControl.className="nord-3d-texture-scale";directionControl.innerHTML='<label for="nord-texture-direction"><strong>Направление плетения и ворса</strong><output for="nord-texture-direction">0°</output></label><input id="nord-texture-direction" type="range" min="0" max="180" step="15" value="'+(savedConfig?.textureRotation||0)+'" aria-label="Направление плетения и ворса"><div class="nord-3d-texture-hints"><span>Продольное</span><span>Поперечное</span></div>';textureControl.after(directionControl);const intensityControl=document.createElement("div");intensityControl.className="nord-3d-texture-scale";intensityControl.innerHTML='<label for="nord-texture-intensity"><strong>Выраженность фактуры</strong><output for="nord-texture-intensity">100%</output></label><input id="nord-texture-intensity" type="range" min="0" max="200" step="10" value="'+(savedConfig?.textureIntensity??100)+'" aria-label="Выраженность фактуры ткани"><div class="nord-3d-texture-hints"><span>Гладкая</span><span>Рельефная</span></div>';directionControl.after(intensityControl);const intensityRange=intensityControl.querySelector("input");const intensityOutput=intensityControl.querySelector("output");intensityRange.addEventListener("input",()=>{const value=Number(intensityRange.value);intensityOutput.value=value+"%";if(instance)instance.setTextureIntensity(value/100);saveUpholsteryConfig();});const directionRange=directionControl.querySelector("input");const directionOutput=directionControl.querySelector("output");directionRange.addEventListener("input",()=>{const value=Number(directionRange.value);directionOutput.value=value+"°";if(instance)instance.setTextureRotation(value);saveUpholsteryConfig();});const textureRange=textureControl.querySelector("input");const textureOutput=textureControl.querySelector("output");textureRange.addEventListener("input",()=>{const value=Number(textureRange.value);textureOutput.value=value+"%";if(instance)instance.setTextureScale(value/100);saveUpholsteryConfig();});views.querySelectorAll("[data-view]").forEach(b=>b.onclick=()=>{if(!instance)return;instance.view(b.dataset.view);viewer.querySelector(".nord-3d-spin").setAttribute("aria-pressed","false");});const exports=document.createElement("div");exports.className="nord-3d-exports";exports.innerHTML='<strong>Сохранить модель</strong><button type="button" data-export="glb">GLB</button><button type="button" data-export="obj">OBJ</button><button type="button" data-export="jpg">JPG</button><span role="status"></span>';stage.after(exports);const next=document.createElement("div");next.className="nord-3d-next";next.innerHTML='<div><strong>Понравилась модель?</strong><small>Настройте диван под себя в 3D-конструкторе.</small></div><a class="product-config-link nord-3d-config" href="#">3D-конструктор →</a>';exports.after(next);const controlPanel=document.createElement("section");controlPanel.className="nord-3d-control-panel";stage.after(controlPanel);controlPanel.append(saveButton,views,exports,next);const bottomDock=document.createElement("div");bottomDock.className="nord-3d-bottom-dock";viewer.append(bottomDock);bottomDock.append(controlPanel,viewer.querySelector(".nord-3d-footer"));const configuratorLink=next.querySelector(".nord-3d-config");exports.append(configuratorLink);configuratorLink.addEventListener("click",event=>{event.preventDefault();saveUpholsteryConfig();const target=new URL(configuratorLink.href);const selectedModuleName=key=>moduleControl.querySelector('[data-module="'+key+'"]')?.selectedOptions[0]?.textContent?.trim()||"Nord";target.searchParams.set("back",selectedModuleName("back"));target.searchParams.set("arms",selectedModuleName("arm"));target.searchParams.set("seat",selectedModuleName("seat"));target.searchParams.set("widthMm",String(structuralConfig.width||2000));target.searchParams.set("depthMm",String(structuralConfig.depth||800));window.location.assign(target.href);});viewer.querySelector(".nord-3d-header").after(stage);stage.style.setProperty("display","block","important");stage.style.setProperty("position","relative","important");stage.style.setProperty("flex","0 0 clamp(360px,58vh,560px)","important");stage.style.setProperty("width","100%","important");stage.style.setProperty("height","clamp(360px,58vh,560px)","important");stage.style.setProperty("min-height","360px","important");stage.style.setProperty("overflow","hidden","important");stage.style.setProperty("background","#e9e7e2","important");exports.querySelectorAll("button").forEach(b=>b.onclick=async()=>{const status=exports.querySelector("[role=status]");if(!instance){status.textContent="Дождитесь загрузки модели.";return;}b.disabled=true;status.textContent="Подготовка файла…";try{await instance.exportFile(b.dataset.export);status.textContent="Файл подготовлен.";}catch(e){status.textContent="Не удалось сохранить файл. Повторите попытку.";}finally{b.disabled=false;}});thumb.onclick=async function(event){event.preventDefault();event.stopPropagation();if(viewer.open)return;const token=++session;viewer.showModal();stage.textContent="Загрузка 3D-модели…";try{const module=await import(new URL("nord-viewer.js?v=nord-3d-refresh-20261229-v3",documentsBase).href);if(!viewer.open||token!==session)return;instance=module.mountNord(stage,selected.hex,selected.typeId,structuralConfig);instance.setTextureScale(Number(textureRange.value)/100);instance.setTextureRotation(Number(directionRange.value));instance.setTextureIntensity(Number(intensityRange.value)/100);}catch(error){console.error("Nord 3D load failed",error);if(viewer.open&&token===session){stage.replaceChildren();const message=document.createElement("p");message.textContent="Не удалось загрузить 3D-модель. Проверьте подключение к интернету и поддержку WebGL либо откройте 3D-конструктор.";const retry=document.createElement("button");retry.type="button";retry.textContent="Повторить загрузку";retry.onclick=()=>{viewer.close();setTimeout(()=>thumb.click(),0);};stage.append(message,retry);}}};viewer.querySelector(".nord-3d-close").onclick=()=>viewer.close();viewer.querySelector(".nord-3d-reset").onclick=()=>{instance?.reset();viewer.querySelector(".nord-3d-spin").setAttribute("aria-pressed","false");};const spin=viewer.querySelector(".nord-3d-spin");spin.onclick=()=>{if(!instance)return;const on=spin.getAttribute("aria-pressed")!=="true";spin.setAttribute("aria-pressed",String(on));instance.rotate(on);};viewer.querySelector(".nord-3d-full").onclick=()=>{const on=viewer.classList.toggle("nord-3d-expanded");viewer.querySelector(".nord-3d-full").textContent=on?"Обычный размер":"На весь экран";viewer.style.setProperty("width",on?"100vw":"94vw","important");viewer.style.setProperty("height",on?"100dvh":"94vh","important");viewer.style.setProperty("inset",on?"0":"3vh 3vw","important");};viewer.addEventListener("close",()=>{spin.setAttribute("aria-pressed","false");});viewer.addEventListener("close",()=>{session++;instance?.dispose();instance=null;compareInstances.forEach(x=>x.dispose());compareInstances=[];compareArea.hidden=true;compareArea.replaceChildren();});
}
// SEO: publish product-specific metadata and structured data after the product is resolved.
const seoDescription=(p.description||p.subtitle||p.title).replace(/\s+/g,' ').slice(0,300);
let descriptionTag=document.querySelector('meta[name="description"]');
if(!descriptionTag){descriptionTag=document.createElement('meta');descriptionTag.name='description';document.head.appendChild(descriptionTag);}
descriptionTag.content=seoDescription.slice(0,160).replace(/\s+\S*$/,'')+'.';
const productStructuredData={
  "@context":"https://schema.org",
  "@graph":[
    {"@type":"Product","name":p.title,"description":seoDescription,"sku":p.sku,"image":p.image,"category":p.category,"brand":{"@type":"Brand","name":"HuggeMebel"},"manufacturer":{"@type":"Organization","name":"HuggeMebel","url":"https://deniskropachev-source.github.io/huggemebel-website/"}},
    {"@type":"BreadcrumbList","itemListElement":[
      {"@type":"ListItem","position":1,"name":"huggemebel.ru","item":"https://deniskropachev-source.github.io/huggemebel-website/"},
      {"@type":"ListItem","position":2,"name":productBreadcrumb.category,"item":new URL(productBreadcrumb.categoryHref,"https://deniskropachev-source.github.io/huggemebel-website/").href},
      {"@type":"ListItem","position":3,"name":productBreadcrumb.subcategory,"item":new URL(productBreadcrumb.subcategoryHref,"https://deniskropachev-source.github.io/huggemebel-website/").href},
      {"@type":"ListItem","position":4,"name":p.title,"item":"https://deniskropachev-source.github.io/huggemebel-website/"+routePath(id,model)}
    ]}
  ]
};
let productLd=document.getElementById('product-jsonld');
if(!productLd){productLd=document.createElement('script');productLd.type='application/ld+json';productLd.id='product-jsonld';document.head.appendChild(productLd);}
productLd.textContent=JSON.stringify(productStructuredData);
let selected=makeFabricSelection(savedConfig?.typeId||fabricTypes[0]?.id||"velour",savedConfig?.colorId||fabricColors[0]?.id||"MAT-DEMO-01",savedConfig?.collectionId||"01");
let selectedTypeId=selected.typeId,selectedColorId=selected.baseColorId,selectedCollectionId=selected.collectionId,selectedFabricSampleId=savedConfig?.sampleId||"";
const saveUpholsteryConfig=()=>{try{localStorage.setItem(savedConfigKey,JSON.stringify({typeId:selectedTypeId,colorId:selectedColorId,collectionId:selectedCollectionId,sampleId:selectedFabricSampleId,textureScale:Number(document.querySelector("#nord-texture-scale")?.value||100),textureRotation:Number(document.querySelector("#nord-texture-direction")?.value||0),textureIntensity:Number(document.querySelector("#nord-texture-intensity")?.value||100),savedAt:new Date().toISOString()}));}catch(e){console.warn("Не удалось сохранить конфигурацию обивки",e);}};
const current=root.querySelector('#fabric-current'),fabricDialog=root.querySelector("#fabric-picker-dialog"),fabricOpen=root.querySelector("#open-fabric-picker"),colorSwatch=root.querySelector("#fabric-selected-swatch"),colorSwatchName=root.querySelector("#fabric-selected-swatch-name");
const typeOptions=root.querySelector("#fabric-type-options"),swatches=root.querySelector("#fabric-swatches"),collectionOptions=root.querySelector("#fabric-collection-options");
function fabricSampleForColor(color){
 const collections=getFabricCollections(selectedTypeId,color.id);
 const collection=collections.find(item=>item.id===selectedCollectionId)||collections[0];
 const samples=getFabricSampleOptions(collection);
 if(!samples.length)return null;
 const preferred=getPreferredFabricSampleByColor(collection?.name);
 const defaultColor=demoFabricColors.find(item=>normalizeFabricTone(item.tone)===normalizeFabricTone(color.tone));
 const preferredId=preferred[color.id]||preferred[defaultColor?.id];
 const preferredSample=samples.find(item=>item.id===preferredId);
 if(preferredSample)return preferredSample;
 const rgb=hex=>{const match=String(hex||"").match(/^#([0-9a-f]{6})$/i);return match?match[1].match(/../g).map(value=>parseInt(value,16)):null;};
 const target=rgb(color.hex);
 if(target){
  const closest=samples.map(item=>({item,rgb:rgb(item.hex)})).filter(entry=>entry.rgb).sort((a,b)=>a.rgb.reduce((sum,value,index)=>sum+(value-target[index])**2,0)-b.rgb.reduce((sum,value,index)=>sum+(value-target[index])**2,0))[0];
  if(closest)return closest.item;
 }
 return samples[0];
}
function samplePhotoStyle(sample){
 const photo=sample?.photo||"";
 if(!photo)return "";
 const safePhoto=photo.replace(/["'()\\\\\\s]/g,character=>encodeURIComponent(character));
 return 'background-image:url("'+safePhoto+'");background-position:'+(sample.position||"center")+';background-size:'+(sample.position?"400% 200%":"cover")+';background-repeat:no-repeat;';
}
function renderFabricChoices(){
 if(typeOptions)typeOptions.innerHTML=fabricTypes.map(t=>`<button type="button" class="fabric-type-option${t.id===selectedTypeId?" selected":""}" data-fabric-type="${t.id}" aria-pressed="${t.id===selectedTypeId}">${t.name}</button>`).join("");
 if(swatches)swatches.innerHTML=fabricColors.map(f=>{const sample=fabricSampleForColor(f);return `<button type="button" class="fabric-swatch${f.id===selectedColorId?" selected":""}" data-fabric-color="${f.id}" aria-pressed="${f.id===selectedColorId}" aria-label="${f.tone}" title="${f.tone}"><i style="--fabric-color:${f.hex};${samplePhotoStyle(sample)}"></i><span>${f.tone}</span></button>`;}).join("");
 fabricCollections=getFabricCollections(selectedTypeId,selectedColorId);const activeFabricCollection=fabricCollections.find(item=>item.id===selectedCollectionId);const activeFabricSamples=getFabricSampleOptions(activeFabricCollection);const preferredSampleByColor=getPreferredFabricSampleByColor(activeFabricCollection?.name);if(activeFabricSamples.length&&!activeFabricSamples.some(item=>item.id===selectedFabricSampleId)){selectedFabricSampleId=activeFabricSamples.find(item=>item.id===preferredSampleByColor[selectedColorId])?.id||activeFabricSamples[0].id;}const activeFabricSample=activeFabricSamples.find(item=>item.id===selectedFabricSampleId);if(activeFabricSample&&activeFabricSample.id!=="collection-photo")selected={...selected,tone:activeFabricSample.ru||activeFabricSample.name,hex:activeFabricSample.hex,sampleId:activeFabricSample.id,samplePhoto:activeFabricSample.photo||"",samplePosition:activeFabricSample.position||"",galleryStatus:"available"};
 if(collectionOptions){collectionOptions.innerHTML=fabricCollections.map(f=>`<button type="button" class="fabric-collection-option${f.id===selectedCollectionId?" selected":""}" data-fabric-collection="${f.id}" aria-pressed="${f.id===selectedCollectionId}"><span class="fabric-collection-texture texture-${f.id}" data-fabric-type="${selected.typeId}" style="--fabric-color:${selected.hex}">${f.photo?`<img src="${f.photo}" alt="${f.name} — образец ткани" loading="lazy" decoding="async">`:""}</span><strong>${f.name}</strong><small>${selected.type} · ${selected.tone} · ${f.shades||"палитра уточняется"}</small></button>`).join("");collectionOptions.querySelectorAll(".fabric-collection-texture img").forEach(img=>img.addEventListener("error",()=>img.remove(),{once:true}));}
 const variants=root.querySelector("#fabric-variants");
 const collection=fabricCollections.find(f=>f.id===selectedCollectionId)||fabricCollections[0]||demoFabricCollections[0];
 if(variants){
  const samples=getFabricSampleOptions(collection);
  variants.innerHTML=samples.length?'<section class="fabric-variants"><h3>4. Выберите ткань</h3><p class="fabric-variants-help">'+(collection.samples?.length?"Фотографии отдельных однотонных образцов выбранной коллекции.":"Фотография ткани выбранной коллекции.")+'</p><div class="fabric-variant-grid">'+samples.map(sample=>{
   const photo=sample.photo||"";
   const safePhoto=photo.replace(/[\"'()\\\\\\s]/g,character=>encodeURIComponent(character));
   const style=photo?'background-color:'+sample.hex+';background-image:url('+safePhoto+');background-position:'+(sample.position||"center")+';background-size:'+(sample.position?"400% 200%":"cover")+';background-repeat:no-repeat;':'background-color:'+sample.hex+';';
   return '<button type="button" class="fabric-variant-option'+(sample.id===selectedFabricSampleId?' selected':'')+'" data-fabric-sample="'+sample.id+'" aria-pressed="'+(sample.id===selectedFabricSampleId)+'"><span class="fabric-variant-photo" style="'+style+'"></span><strong>'+sample.name+'</strong><small>'+sample.ru+'</small></button>';
  }).join('')+'</div></section>':'';
  variants.querySelectorAll(".fabric-variant-photo").forEach(photo=>photo.addEventListener("error",()=>photo.remove(),{once:true}));
 }

}
const openFabricDialog=event=>{event?.preventDefault?.();event?.stopPropagation?.();if(fabricDialog&&!fabricDialog.open){try{fabricDialog.showModal();}catch(_){fabricDialog.setAttribute("open","");}}};
if(fabricOpen&&fabricDialog){
 fabricOpen.addEventListener("click",openFabricDialog,true);
 fabricOpen.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){openFabricDialog(event);}},true);
 fabricOpen.style.setProperty("pointer-events","auto","important");
 fabricOpen.style.setProperty("position","relative","important");
 fabricOpen.style.setProperty("z-index","5","important");
 if(colorSwatch){colorSwatch.setAttribute("role","button");colorSwatch.tabIndex=0;colorSwatch.setAttribute("aria-haspopup","dialog");colorSwatch.setAttribute("aria-controls","fabric-picker-dialog");colorSwatch.style.setProperty("cursor","pointer","important");colorSwatch.style.setProperty("pointer-events","auto","important");colorSwatch.style.setProperty("position","relative","important");colorSwatch.style.setProperty("z-index","5","important");colorSwatch.addEventListener("click",openFabricDialog,true);colorSwatch.addEventListener("pointerup",openFabricDialog,true);colorSwatch.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){openFabricDialog(event);}},true);}
}
if(fabricDialog){
 fabricDialog.querySelector(".fabric-picker-close")?.addEventListener("click",()=>fabricDialog.close());
 fabricDialog.querySelector(".fabric-picker-done")?.addEventListener("click",()=>fabricDialog.close());
 fabricDialog.addEventListener("click",event=>{if(event.target===fabricDialog)fabricDialog.close();});
}

if(typeOptions)typeOptions.addEventListener("click",event=>{const btn=event.target.closest("[data-fabric-type]");if(!btn)return;selectedTypeId=btn.dataset.fabricType;selected=makeFabricSelection(selectedTypeId,selectedColorId,selectedCollectionId);selectedFabricSampleId="";renderFabricChoices();renderFabric();updateRequest();saveUpholsteryConfig();root.dispatchEvent(new Event("nord-fabric-change"));});
if(swatches)swatches.addEventListener("click",event=>{const btn=event.target.closest("[data-fabric-color]");if(!btn)return;selectedColorId=btn.dataset.fabricColor;selected=makeFabricSelection(selectedTypeId,selectedColorId,selectedCollectionId);selectedFabricSampleId="";renderFabricChoices();renderFabric();updateRequest();saveUpholsteryConfig();root.dispatchEvent(new Event("nord-fabric-change"));});
const inlineSwatches=root.querySelector(".nord-inline-fabric-swatches");
if(inlineSwatches)inlineSwatches.addEventListener("click",event=>{
 const btn=event.target.closest("[data-fabric-color]");
 if(!btn||!swatches)return;
 const dialogSwatch=Array.from(swatches.querySelectorAll("[data-fabric-color]")).find(item=>item.dataset.fabricColor===btn.dataset.fabricColor);
 if(dialogSwatch){dialogSwatch.click();openFabricDialog(event);}
});
if(collectionOptions)collectionOptions.addEventListener("click",event=>{const btn=event.target.closest("[data-fabric-collection]");if(!btn)return;selectedCollectionId=btn.dataset.fabricCollection;selected=makeFabricSelection(selectedTypeId,selectedColorId,selectedCollectionId);const availableSamples=getFabricCollections(selectedTypeId,selectedColorId).find(item=>item.id===selectedCollectionId)?.samples||[];const activeCollectionName=getFabricCollections(selectedTypeId,selectedColorId).find(item=>item.id===selectedCollectionId)?.name;const preferredSampleByColor=getPreferredFabricSampleByColor(activeCollectionName);selectedFabricSampleId=availableSamples.find(sample=>sample.id===preferredSampleByColor[selectedColorId])?.id||availableSamples.find(sample=>sample.id==="Pine")?.id||availableSamples[0]?.id||"";renderFabricChoices();renderFabric();updateRequest();saveUpholsteryConfig();root.dispatchEvent(new Event("nord-fabric-change"));});
renderFabricChoices();
const fabricVariants=root.querySelector("#fabric-variants");
if(fabricVariants)fabricVariants.addEventListener("click",event=>{const button=event.target.closest("[data-fabric-sample]");if(!button)return;selectedFabricSampleId=button.dataset.fabricSample;renderFabricChoices();renderFabric();updateRequest();saveUpholsteryConfig();root.dispatchEvent(new Event("nord-fabric-change"));});
const isCustom=()=>false; // Размеры в карточке товара не редактируются; индивидуальные параметры задаются в 3D-конфигураторе.
function syncConfiguratorLink(){
 const url=new URL('https://deniskropachev-source.github.io/soft-furniture-3d-configurator/');const params={v:'101',step:'1',source:'huggemebel',category:id,model,sku:p.sku,configuration:isCustom()?'custom':'standard',currency:'RUB',quantity:1};if(isCustom()){for(const k of ['width','depth']){const el=root.querySelector('#custom-'+k);if(el.value&&el.checkValidity())params[k+'Mm']=el.value;}}if(id==='sofa-straight'&&model==='1'){params.widthMm=params.widthMm||2000;params.depthMm=params.depthMm||800;params.heightMm=800;}params.fabricId=selected.id;params.fabricName=selected.tone;params.fabricColor=selected.hex;params.fabricType=selected.type;params.fabricCollection=selected.collection;params.fabricCollectionId=selected.collectionId;params.fabricArticle=selected.article||"";params.fabricComposition=selected.composition||"";params.fabricDensity=selected.density||"";url.search=new URLSearchParams(params).toString();root.querySelectorAll('.product-view-3d,.product-config-link').forEach(a=>a.href=url.href);}
function updateRequest(){syncConfiguratorLink();}

function syncNordGalleryToFabric(){
 if(!nordDimensions||!nordGallery)return;
 const color=fabricColors.find(item=>item.id===selectedColorId);
 const index=nordGallery.findIndex(item=>item.fabricTone&&normalizeFabricTone(item.fabricTone)===normalizeFabricTone(color?.tone));
 if(index<0)return;
 root.querySelector('.gallery-thumb[data-gallery-index="'+index+'"]')?.click();
}
function renderFabric(){const label=selected.type+" · "+selected.tone+" · "+selected.collection;if(current)current.textContent="Выбрано: "+label;if(fabricOpen){fabricOpen.textContent="Выберите обивку";fabricOpen.setAttribute("aria-label",nordDimensions?"Выберите обивку":"Выбрать ткань. Сейчас выбрано: "+label);}if(colorSwatch){const chosenColor=fabricColors.find(item=>item.id===selectedColorId);colorSwatch.style.setProperty("--fabric-color",(nordDimensions?chosenColor?.hex:selected.hex)||"#164b3c");colorSwatch.setAttribute("aria-label",nordDimensions?"Изменить обивку. Сейчас выбрано: "+label:"Выбранная обивка: "+label);colorSwatch.title=selected.tone;const colorPhoto=colorSwatch.querySelector("i");if(colorPhoto){const safePhoto=selected.samplePhoto?encodeURI(String(selected.samplePhoto)):"";colorPhoto.style.setProperty("background-image",safePhoto?`url("${safePhoto}")`:"none");colorPhoto.style.setProperty("background-position",selected.samplePosition||"center");colorPhoto.style.setProperty("background-size",selected.samplePosition?"400% 200%":"cover");}}if(colorSwatchName)colorSwatchName.textContent=selected.type+" · "+selected.tone;
const quickSwatches=root.querySelector(".nord-inline-fabric-swatches");
if(quickSwatches){
 const activeColors=fabricColors.slice(0,10);
 const currentColor=fabricColors.find(item=>item.id===selectedColorId);
 if(currentColor&&!activeColors.some(item=>item.id===currentColor.id))activeColors[activeColors.length-1]=currentColor;
 quickSwatches.innerHTML=activeColors.map(item=>{const sample=fabricSampleForColor(item);return '<button type="button" class="nord-inline-fabric-swatch'+(item.id===selectedColorId?' selected':'')+'" data-fabric-color="'+item.id+'" aria-label="'+String(item.tone).replace(/"/g,'&quot;')+'" title="'+String(item.tone).replace(/"/g,'&quot;')+'" aria-pressed="'+(item.id===selectedColorId)+'"><i style="--fabric-color:'+item.hex+';'+samplePhotoStyle(sample)+'"></i></button>';}).join("");
}const note=root.querySelector("#fabric-picker-note");if(note)note.textContent="Выбирайте оттенок по фотографиям образцов. Цвет на экране может немного отличаться от реального материала.";const status=root.querySelector("#fabric-gallery-status");if(status)status.textContent=selectedFabricSampleId?"Выбран образец "+selected.tone+". Фактический оттенок подтверждается по физическому образцу.":selected.galleryStatus==="available"?"Выбран оттенок ткани.":"Фотографии выбранного исполнения ещё не загружены.";syncNordGalleryToFabric();}
renderFabric();
function applyNordReturnedConfig(config){
 if(!config||config.product?.id!=="HM-NORD"||!config.dimensions||!config.upholstery)return false;
 const hex=String(config.upholstery.color||"");
 if(!/^#[0-9a-f]{6}$/i.test(hex))return false;
 const materialName=String(config.upholstery.material||"");
 const matchingType=fabricTypes.find(item=>item.name===materialName);
 if(matchingType)selectedTypeId=matchingType.id;
 const matchingColor=fabricColors.find(item=>item.hex?.toLowerCase()===hex.toLowerCase());
 if(matchingColor)selectedColorId=matchingColor.id;
 selected={...selected,tone:String(config.upholstery.name||selected.tone).slice(0,100),hex,type:materialName||selected.type,typeId:selectedTypeId};
 renderFabricChoices();renderFabric();
 const note=root.querySelector("#fabric-gallery-status");
 if(note)note.textContent="Конфигурация из 3D-конструктора получена. Цвет: "+selected.tone+"; модули: "+[config.modules?.back,config.modules?.arms,config.modules?.seat].filter(Boolean).join(", ");
 updateRequest();
 renderNordConfigurationSummary(config);
 saveUpholsteryConfig();
 root.dispatchEvent(new CustomEvent("nord-configuration-returned",{detail:config}));
 return true;
}
window.addEventListener("message",event=>{
 if(event.origin!=="https://deniskropachev-source.github.io"||event.data?.type!=="HUGGEMEBEL_NORD_CONFIG")return;
 applyNordReturnedConfig(event.data.payload);
});
try{
 const returned=JSON.parse(localStorage.getItem("huggemebel-nord-return-v1")||"null");
 if(applyNordReturnedConfig(returned))localStorage.removeItem("huggemebel-nord-return-v1");
}catch(error){console.warn("Не удалось восстановить конфигурацию Nord",error);}
function renderNordConfigurationSummary(config){
 const panel=root.querySelector("#nord-config-summary");if(!panel||!config)return;if(typeof config.previewImage==="string"&&config.previewImage.startsWith("data:image/jpeg;base64,")&&config.previewImage.length<2500000){panel.dataset.previewImage=config.previewImage;try{sessionStorage.setItem("nord-returned-preview",config.previewImage);}catch(_){}}
 const dims=config.dimensions||{};
 const put=(id,value)=>{const el=root.querySelector("#"+id);if(el)el.textContent=value||"Не выбрано";};
 put("nord-summary-model",config.product?.name||"Nord");
 put("nord-summary-dimensions",[dims.width,dims.depth,dims.height].every(Number.isFinite)?dims.width+" × "+dims.depth+" × "+dims.height+" мм":"Размеры уточняются");
 put("nord-summary-fabric",config.upholstery?.name||selected.tone);
 put("nord-summary-back",config.modules?.back);
 put("nord-summary-arms",config.modules?.arms);
 put("nord-summary-seat",config.modules?.seat);
 panel.hidden=false;
 try{sessionStorage.setItem("nord-returned-configuration",JSON.stringify(config));}catch(_){}
}
function syncConfiguration(){const fabricPicker=root.querySelector(".fabric-picker");if(fabricPicker)fabricPicker.hidden=false;updateRequest();}
root.querySelectorAll("[name=configuration]").forEach(el=>el.addEventListener("change",syncConfiguration));


const addToCartButton=root.querySelector("#add-to-cart");
let addToCartFeedbackTimer=0;
if(addToCartButton)addToCartButton.addEventListener("click",()=>{
 const custom=isCustom(),w=root.querySelector("#custom-width"),d=root.querySelector("#custom-depth"),feedback=root.querySelector("#cart-feedback");
 if(custom){for(const el of [w,d]){if(!el||!el.value||!el.checkValidity()){el?.reportValidity();return;}}}
 if(feedback){feedback.classList.remove("is-success");feedback.replaceChildren();}
 if(!window.HMCart||typeof window.HMCart.add!=="function"){if(feedback)feedback.textContent="Корзина временно недоступна. Обновите страницу и попробуйте ещё раз.";return;}
 addToCartButton.disabled=true;addToCartButton.setAttribute("aria-busy","true");
 try{
  let returnedConfig=null;
  if(nordDimensions){try{returnedConfig=JSON.parse(sessionStorage.getItem("nord-returned-configuration")||"null");}catch(_){}}
  const returnedDimensions=returnedConfig?.product?.id==="HM-NORD"?returnedConfig.dimensions||{}:{};
  window.HMCart.add({image:new URL(nordGallery?.[0]?.src||p.image,document.baseURI).href,title:p.title,sku:p.sku,price:p.price,category:id,model,custom,quantity:1,width:custom?Number(w.value):(Number.isFinite(returnedDimensions.width)?returnedDimensions.width:(modelDimensions?.width??null)),depth:custom?Number(d.value):(Number.isFinite(returnedDimensions.depth)?returnedDimensions.depth:(modelDimensions?.depth??null)),height:Number.isFinite(returnedDimensions.height)?returnedDimensions.height:(modelDimensions?.height??null),fabric:selected.type+" — "+selected.tone+" — "+selected.collection+" ("+selected.id+")",purpose:"Для дома",configuration:nordDimensions?sessionStorage.getItem("nord-returned-configuration")||null:null,previewImage:nordDimensions?sessionStorage.getItem("nord-returned-preview")||null:null});
  addToCartButton.dataset.defaultLabel=addToCartButton.dataset.defaultLabel||addToCartButton.textContent.trim();
  addToCartButton.textContent="Добавлено ✓";addToCartButton.classList.add("is-added");
  clearTimeout(addToCartFeedbackTimer);
  addToCartFeedbackTimer=setTimeout(()=>{addToCartButton.textContent=addToCartButton.dataset.defaultLabel;addToCartButton.classList.remove("is-added");},2400);
 }catch(error){if(feedback)feedback.textContent="Не удалось добавить товар. Проверьте свободное место в браузере и попробуйте ещё раз.";}
 finally{addToCartButton.disabled=false;addToCartButton.removeAttribute("aria-busy");}
});
const checkoutNowButton=root.querySelector("#checkout-now");
if(checkoutNowButton)checkoutNowButton.addEventListener("click",()=>{
 if(!window.HMCart||typeof window.HMCart.read!=="function"){const feedback=root.querySelector("#cart-feedback");if(feedback)feedback.textContent="Корзина временно недоступна. Обновите страницу и попробуйте ещё раз.";return;}
 const before=window.HMCart.read().reduce((sum,item)=>sum+item.quantity,0);
 if(addToCartButton&&!addToCartButton.disabled)addToCartButton.click();
 const after=window.HMCart.read().reduce((sum,item)=>sum+item.quantity,0);
 if(after>before){checkoutNowButton.disabled=true;checkoutNowButton.setAttribute("aria-busy","true");const base=location.pathname.startsWith("/huggemebel-website/")?"/huggemebel-website/":"/";location.href=new URL("cart.html",new URL(base,location.origin)).href;}
});
syncConfiguration();
updateRequest();
}


if(root&&!base){
 document.title="Товар не найден — HuggeMebel";
 root.innerHTML='<section class="section product-not-found"><div class="container"><p class="eyebrow">HuggeMebel</p><h1>Товар не найден</h1><p>Возможно, ссылка устарела или модель временно недоступна.</p><a class="button button-dark" href="catalog.html">Вернуться в каталог</a></div></section>';
}

 
 
if(root&&p){
 const b=document.getElementById('favorite-model'),f=document.getElementById('favorite-feedback');
 const relatedButtons=[...root.querySelectorAll('.related-favorite')];
 function refreshFavorite(){
  relatedButtons.forEach(el=>{const active=window.HMFavorites.has(el.dataset.category,el.dataset.model);el.setAttribute('aria-pressed',String(active));el.setAttribute('aria-label',active?'Убрать из избранного':'Добавить в избранное');});
  const active=window.HMFavorites.has(id,model);
  
  if(b){b.setAttribute('aria-label',active?'Убрать из избранного':'Добавить в избранное');b.setAttribute('aria-pressed',String(active));}
 }
 relatedButtons.forEach(el=>el.onclick=()=>{try{window.HMFavorites.toggle(el.dataset.category,el.dataset.model);refreshFavorite();}catch{f.textContent='Не удалось сохранить выбор.';}});
 if(b)b.onclick=()=>{try{if(!window.HMFavorites)throw Error('Favorites unavailable');window.HMFavorites.toggle(id,model);refreshFavorite();if(f)f.textContent=window.HMFavorites.has(id,model)?'Модель добавлена в избранное.':'Модель удалена из избранного.';}catch{if(f)f.textContent='Не удалось сохранить выбор.';}};
 window.addEventListener('hm:favorites-changed',refreshFavorite);
 window.addEventListener('storage',event=>{if(event.key==='hm-favorites-models-v1'||event.key===null)refreshFavorite();});
 window.addEventListener('pageshow',refreshFavorite);
 refreshFavorite();
 root.dataset.productControlsReady='true';
}
