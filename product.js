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
const modelNames=id==='sofa-straight'?['Nord','Luna','для дома']:['01','02','для дома'];
const validModel=model==='1'||model==='2'||model==='3';
const formatPrice=value=>'от '+new Intl.NumberFormat('ru-RU').format(value)+' ₽';
const documentsBase=new URL(location.pathname.startsWith('/huggemebel-website/')?'/huggemebel-website/':'/',location.origin);
const documentHref=file=>new URL('documents/'+file,documentsBase).href;
const modelDescriptions={"sofa-straight":["Прямой диван Nord — модель мягкой мебели HuggeMebel для зон отдыха, гостиничных номеров и общественных интерьеров. Прямой формат позволяет разместить диван вдоль стены или использовать его для организации отдельной зоны общения. Материалы обивки и технические параметры согласовываются при заказе.","Прямой диван Luna — модель для оформления гостиных, лаунж-зон и пространств гостеприимства. Диван можно рассматривать как самостоятельный предмет мебели или сочетать с креслами и пуфами. Окончательные размеры и исполнение уточняются при согласовании заказа.","Прямой диван для дома — спокойная модель для повседневной гостиной и семейной зоны отдыха. Предусмотрено индивидуальное согласование размеров, конструкции и обивки. Технические параметры подтверждаются перед заказом."],"sofa-corner":["Угловой диван 01 HuggeMebel предназначен для организации зоны отдыха с угловой расстановкой мебели. Подходит для рассмотрения в проектах гостиных и общественных пространств. Размеры и ориентация угла уточняются.","Угловой диван 02 — вариант мягкой мебели для планировок, где требуется объединить посадочные места в одной зоне. Модель можно включить в проект гостиницы или лаунж-пространства. Конструкция и обивка согласовываются отдельно.","Угловой диван для дома — вариант для организации общей семейной зоны отдыха. Сторона угла, размеры, конфигурация и обивка согласовываются под планировку помещения. Технические характеристики подтверждаются перед заказом."],"armchair":["Кресло 01 HuggeMebel — отдельное посадочное место для зоны отдыха, холла или гостиничного номера. Его можно сочетать с диванами и столиками. Габариты и материалы уточняются.","Кресло 02 — модель мягкой мебели для индивидуальных мест отдыха и общения. Подходит для рассмотрения в интерьерных проектах кафе, гостиниц и жилых помещений. Исполнение согласовывается при заказе.","Кресло для дома — отдельное место для чтения и отдыха в гостиной или спальне. Форма, опоры, размеры и обивка уточняются при выборе исполнения. Технические характеристики подтверждаются перед заказом."],"pouf":["Пуф 01 HuggeMebel — дополнительный предмет мягкой мебели для зон ожидания и отдыха. Может дополнять композицию с диваном или креслом. Размеры и обивка уточняются.","Пуф 02 — модель для организации дополнительных посадочных мест в интерьерных проектах. Возможность использования в конкретном пространстве определяется после согласования габаритов и конструкции.","Пуф для дома — компактное дополнение к дивану или креслу для гостиной, спальни или прихожей. Форма, размеры и обивка согласовываются при заказе."],"modular":["Модульный диван 01 HuggeMebel — мебель для проектирования зоны отдыха из отдельных элементов. Состав и совместимость модулей определяются при согласовании проекта.","Модульный диван 02 — вариант для интерьеров, требующих гибкой организации посадочных мест. Конфигурация, размеры и материалы модулей уточняются по техническому заданию.","Модульный диван для дома — конфигурация для семейной зоны отдыха с возможностью подбора совместимых элементов. Состав модулей, соединения и габариты подтверждаются при согласовании проекта."],"banquette":["Банкетка 01 HuggeMebel — модель мягкой мебели для зон ожидания, холлов и гостиничных интерьеров. Размеры, материалы и условия эксплуатации согласовываются при заказе.","Банкетка 02 — дополнительное посадочное решение для общественных и жилых интерьеров. Модель можно включить в проект входной группы или зоны отдыха. Технические параметры уточняются.","Банкетка для дома — компактное посадочное решение для прихожей, спальни или обеденной зоны. Длина, конструкция и обивка согласовываются под интерьер."]};
const homeModelContent={
"sofa-straight":{subtitle:"Для гостиной и семейной зоны отдыха. Размеры и обивка согласуются под ваш интерьер.",features:["Подбор ширины и глубины под помещение","Выбор обивки из согласованной коллекции","Индивидуальное исполнение по согласованию"]},
"sofa-corner":{subtitle:"Для семейной гостиной и общей зоны отдыха. Сторона угла и конфигурация согласуются под планировку.",features:["Выбор ориентации угла","Подбор габаритов под помещение","Согласование обивки и отделки"]},
armchair:{subtitle:"Для чтения и отдыха в гостиной или спальне. Исполнение согласуется с интерьером.",features:["Подбор обивки и цвета","Согласование опор и внешнего вида","Компоновка с диваном и другой мебелью"]},
modular:{subtitle:"Для семейной зоны отдыха с подбором совместимых элементов.",features:["Подбор состава модулей","Согласование габаритов конфигурации","Проверка совместимости соединений"]},
pouf:{subtitle:"Для гостиной, спальни или прихожей — компактное дополнение к мягкой мебели.",features:["Подбор формы и габаритов","Выбор обивки","Сочетание с диваном или креслом"]},
banquette:{subtitle:"Для прихожей, спальни или обеденной зоны. Размер и отделка согласуются под интерьер.",features:["Подбор длины и высоты","Выбор обивки","Согласование конструкции и отделки"]}
};
const p=base&&validModel?{...base,title:id==='sofa-straight'&&model==='1'?'Nord':base.title+' '+modelNames[Number(model)-1],sku:base.sku+'-'+model,description:modelDescriptions[id]?.[Number(model)-1]||base.description,...(model==='3'?homeModelContent[id]:{})}:null;
const nordDimensions=id==="sofa-straight"&&model==="1"?{width:2000,depth:800,height:800}:null;
const nordGallery=nordDimensions?[
 {src:"/huggemebel-website/images/nord/nord-interior-expanded.svg?v=nord-photo-single-table-20261228",label:"В интерьере",alt:"Диван Nord в интерьере гостиной"},
 {src:"/huggemebel-website/images/nord/nord-studio.webp?v=nord-gallery-20261227-2",label:"Без интерьера",alt:"Диван Nord на нейтральном фоне"},
 {src:"/huggemebel-website/images/nord/nord-front.webp?v=nord-gallery-20261227-2",label:"Спереди",alt:"Диван Nord, вид спереди"},
 {src:"/huggemebel-website/images/nord/nord-top.webp?v=nord-gallery-20261227-2",label:"Сверху",alt:"Диван Nord, вид сверху"},
 {src:"/huggemebel-website/images/nord/nord-side.webp?v=nord-gallery-20261227-2",label:"Сбоку",alt:"Диван Nord, вид сбоку"},
 {src:"/huggemebel-website/images/nord/nord-seams.webp?v=nord-gallery-20261227-2",label:"Швы",alt:"Деталь швов обивки дивана Nord"},
 {src:"/huggemebel-website/images/nord/nord-armrest.webp?v=nord-gallery-20261227-2",label:"Боковина",alt:"Деталь боковины дивана Nord"},
 {src:"/huggemebel-website/images/nord/nord-back.webp?v=nord-gallery-20261227-2",label:"Спинка",alt:"Деталь спинки дивана Nord"}
]:null;
if(nordGallery){base.image=nordGallery[0].src;p.image=nordGallery[0].src;}
if(base&&(!model||validModel)){const canonicalUrl=new URL(routePath(id,validModel?model:null),'https://deniskropachev-source.github.io/huggemebel-website/');let canonical=document.querySelector('link[rel="canonical"]');if(!canonical){canonical=document.createElement('link');canonical.rel='canonical';document.head.append(canonical);}canonical.href=canonicalUrl.href;const setMeta=(property,value)=>{let tag=document.querySelector('meta[property="'+property+'"]');if(!tag){tag=document.createElement('meta');tag.setAttribute('property',property);document.head.append(tag);}tag.content=value;};setMeta('og:url',canonicalUrl.href);setMeta('og:title',(p?.title||base.title)+' — HuggeMebel');setMeta('og:description',p?.description||base.description);if(!p||model==='1')setMeta('og:image',base.image);}

if(root&&base&&!validModel){
 document.title=base.title+' — модели HuggeMebel';
 root.innerHTML=`<section class="catalog-hero model-category-hero"><div class="container"><div class="catalog-breadcrumb"><a href="index.html">Главная</a><span>/</span><b>${base.title}</b></div><h1>${base.title} <em>HuggeMebel.</em></h1><p>Выберите модель</p></div></section><section class="section model-selection"><div class="container model-grid">${modelNames.map((name,i)=>`<article class="model-card"><a href="${routePath(id,i+1)}">${i===0?`<img src="${base.image}" alt="Иллюстрация категории: ${base.title}" decoding="async">`:'<div class="model-placeholder">Фото модели готовится</div>'}<div class="model-card-body">${i===2?'<span class="home-model-label">Для дома</span>':''}<h2>${base.title} ${name}</h2><p class="model-price">${formatPrice(base.price)}</p><span>Подробнее ↗</span></div></a></article>`).join('')}</div></section>`;
 const categoryUrl='https://deniskropachev-source.github.io/huggemebel-website/'+routePath(id,null);
 const breadcrumbData={"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Главная","item":"https://deniskropachev-source.github.io/huggemebel-website/"},{"@type":"ListItem","position":2,"name":base.title,"item":categoryUrl}]};
 let breadcrumbScript=document.getElementById('category-breadcrumb-jsonld');
 if(!breadcrumbScript){breadcrumbScript=document.createElement('script');breadcrumbScript.type='application/ld+json';breadcrumbScript.id='category-breadcrumb-jsonld';document.head.appendChild(breadcrumbScript);}
 breadcrumbScript.textContent=JSON.stringify(breadcrumbData);
}

const fabricOptions=[
{id:'MAT-DEMO-01',name:'Emerald',tone:'Изумрудный',hex:'#164b3c',type:'Велюр'},
{id:'MAT-DEMO-02',name:'Graphite',tone:'Графитовый',hex:'#46515a',type:'Велюр'},
{id:'MAT-DEMO-03',name:'Ocean',tone:'Тёмно-синий',hex:'#244b64',type:'Велюр'},
{id:'MAT-DEMO-04',name:'Sand',tone:'Песочный',hex:'#d8cbb9',type:'Велюр'},
{id:'MAT-DEMO-05',name:'Silver',tone:'Светло-серый',hex:'#aab4bc',type:'Велюр'}
];
if(root&&!base){root.innerHTML='<section class="catalog-hero"><div class="container"><p class="eyebrow dark"><span></span> Каталог HuggeMebel</p><h1>Изделие <em>не найдено.</em></h1><p>Вернитесь в каталог и выберите интересующую категорию.</p><a class="button button-dark" href="catalog.html">Вернуться в каталог ↗</a></div></section>';}
function dimensionDiagram(){const seat=id==="pouf"?'<rect x="95" y="75" width="170" height="85" rx="14"/>':'<rect x="95" y="45" width="170" height="65" rx="12"/><rect x="95" y="110" width="170" height="50" rx="8"/><rect x="75" y="90" width="20" height="70" rx="6"/><rect x="265" y="90" width="20" height="70" rx="6"/>';return `<section class="dimension-drawing"><h2>Габаритная схема</h2><p>Условная схема измерения, не чертёж конкретной модели.</p><div class="drawing-grid"><figure><svg viewBox="0 0 360 220" role="img" aria-label="Вид спереди: ширина и высота"><g fill="#e1e6e3" stroke="#17252B" stroke-width="1.5">${seat}</g><g stroke="#459bb4" fill="none"><path d="M75 174v22 M285 174v22 M75 188H285 M75 188l7 -4m-7 4 7 4 M285 188l-7 -4m7 4 -7 4 M55 45H65 M55 160H65 M60 45V160"/></g><g fill="#17252B" font-size="12" text-anchor="middle"><text x="180" y="207">${nordDimensions?"Ширина: "+nordDimensions.width+" мм":"Ширина (Ш)"}</text><text x="43" y="103" transform="rotate(-90 43 103)">${nordDimensions?"Высота: "+nordDimensions.height+" мм":"Высота (В)"}</text></g></svg><figcaption>Вид спереди</figcaption></figure><figure><svg viewBox="0 0 360 220" role="img" aria-label="Вид сбоку: глубина и высота сиденья"><g fill="#e1e6e3" stroke="#17252B" stroke-width="1.5">${id==="pouf"?'<rect x="95" y="75" width="170" height="85" rx="14"/>':'<rect x="95" y="45" width="42" height="115" rx="10"/><rect x="137" y="110" width="128" height="50" rx="8"/>'}</g><g stroke="#459bb4" fill="none"><path d="M95 174v22 M265 174v22 M95 188H265 M95 188l7 -4m-7 4 7 4 M265 188l-7 -4m7 4 -7 4 M278 110h12 M278 160h12 M284 110v50"/></g><g fill="#17252B" font-size="12" text-anchor="middle"><text x="180" y="207">${nordDimensions?"Глубина: "+nordDimensions.depth+" мм":"Глубина (Г)"}</text><text x="302" y="135" transform="rotate(-90 302 135)">Высота сиденья: 450 мм</text></g></svg><figcaption>Вид сбоку</figcaption></figure></div></section>`;}
function relatedModels(){const pairs={ "sofa-straight":["armchair","pouf"],"sofa-corner":["pouf","armchair"],armchair:["sofa-straight","pouf"],pouf:["armchair","sofa-straight"],modular:["pouf","armchair"],banquette:["armchair","pouf"]};const choices=[[id,model==="1"?2:1],...(pairs[id]||[]).map(k=>[k,1])];return '<section class="section related-products"><div class="container"><h2>Похожие и сопутствующие модели</h2><p>Другие варианты мебели для вашего интерьера.</p><div class="related-grid">'+choices.map(([k,n])=>{const x=window.HUGGE_PRODUCTS[k];if(!x)return "";const name=x.title+" "+(k==="sofa-straight"?["Nord","Luna"][n-1]:["01","02"][n-1]);return '<article class="related-card"><a href="'+routePath(k,n)+'"><div class="related-image">'+(n===1&&k!=="pouf"?'<img src="'+x.image.replace(/&w=1400/,"&w=640")+'" alt="Иллюстрация категории: '+x.title+'" loading="lazy" decoding="async">':'<span>Фото модели готовится</span>')+'</div><div class="related-body"><h3>'+name+'</h3><b>'+formatPrice(x.price)+'</b><small>Цена модели</small><span class="related-link">Подробнее ↗</span></div></a></article>';}).join("")+'</div></div></section>';}
if(root&&p){
const productBreadcrumb={...(productBreadcrumbs[id]||{category:'Мягкая мебель',categoryHref:'catalog.html',subcategory:p.category}),subcategoryHref:routePath(id,null)};
document.title=p.title+' — HuggeMebel';
root.innerHTML=`<section class="catalog-hero product-compact-hero"><div class="container"><nav class="catalog-breadcrumb product-breadcrumb" aria-label="Хлебные крошки"><a href="index.html">huggemebel.ru</a><span>/</span><a href="${productBreadcrumb.categoryHref}">${productBreadcrumb.category}</a><span>/</span><a href="${productBreadcrumb.subcategoryHref}">${productBreadcrumb.subcategory}</a><span>/</span><b>${p.title}</b></nav></div></section><section class="section product-detail"><div class="container product-layout"><div class="product-visual"><div class="product-gallery"><div class="product-main-image">${model==="1"?`<button type="button" class="gallery-open" aria-label="Увеличить фотографию"><img src="${p.image}" alt="${nordGallery?nordGallery[0].alt:"Демонстрационное изображение категории"}" decoding="async"></button>`:`<div class="model-placeholder">Фото модели готовится</div>`}</div><div class="gallery-thumbs" aria-label="Фотографии изделия">${nordGallery?nordGallery.map((item,i)=>`<button type="button" class="gallery-thumb${i===0?" active":""}" data-gallery-index="${i}" aria-label="${item.alt}" aria-pressed="${i===0}"><img src="${item.src}" alt="${item.alt}" loading="lazy"></button>`).join(""):model==="1"?`<button type="button" class="gallery-thumb" aria-label="Основное фото" aria-pressed="true"><img src="${p.image}" alt="" loading="lazy"></button><span class="gallery-pending">Дополнительные ракурсы готовятся</span>`:""}</div></div>${nordGallery?"":`<p class="product-photo-caption">Фотографии демонстрационные. Дополнительные ракурсы готовятся.</p>`}</div><div class="product-info">${nordDimensions?`<div class="product-meta-row"><span class="product-sku">АРТИКУЛ-КАРКАС · ${p.sku}</span><div class="product-top-actions" aria-label="Отзывы и поделиться"><a class="product-review-count" href="reviews.html" aria-label="Отзывы покупателей"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5c0 4.15-3.8 7.5-8.5 7.5-1.36 0-2.64-.28-3.78-.78L3 20l1.5-4.02A7.1 7.1 0 0 1 3 11.5C3 7.36 6.8 4 11.5 4S20 7.36 20 11.5Z"/></svg><span>Отзывы покупателей</span></a><span class="product-share-icon" role="img" aria-label="Поделиться"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 12l9-5M7 12l9 5"/><circle cx="5" cy="12" r="2.5"/><circle cx="18" cy="5" r="2.5"/><circle cx="18" cy="19" r="2.5"/></svg></span></div></div>`:`<span class="product-sku">АРТИКУЛ-КАРКАС · ${p.sku}</span>`}<h1>${p.title}${nordDimensions?' <small class="product-category-subtitle">диван прямой</small>':""}</h1><div class="product-price-note"><b class="standard-model-price">${formatPrice(p.price)}</b></div>${nordDimensions?`<div class="product-size-summary" aria-label="Габариты модели"><div><span>Ширина</span><b>${nordDimensions.width} мм</b></div><div><span>Глубина</span><b>${nordDimensions.depth} мм</b></div><div><span>Высота</span><b>${nordDimensions.height} мм</b></div></div>`:""}<input type="hidden" name="configuration" value="standard"><section class="product-customizer" aria-labelledby="custom-size-title"><h3 id="custom-size-title">Габариты изделия</h3><p>Ширина и глубина изменяются с шагом 100 мм. Высота фиксирована для модели. Допустимые диапазоны пока уточняются производителем.</p><div class="product-dimensions">${["width","depth"].map(k=>`<div class="dimension-control"><label for="custom-${k}">${k==="width"?"Ширина":"Глубина"}, мм</label><div class="dimension-stepper"><button type="button" data-dimension="${k}" data-delta="-100" aria-label="Уменьшить ${k==="width"?"ширину":"глубину"}">−</button><input type="number" id="custom-${k}" min="100" step="100" placeholder="мм" required><button type="button" data-dimension="${k}" data-delta="100" aria-label="Увеличить ${k==="width"?"ширину":"глубину"}">+</button></div></div>`).join("")}<div class="dimension-fixed"><b>Высота</b><span>Фиксированная для модели · уточняется</span></div></div><div class="mixed-price-note"><b>Цена модели — ${formatPrice(p.price)}</b><span>Цена указана за одну модель; итоговая стоимость зависит от количества.</span></div></section><div class="fabric-picker compact-color-picker"><div class="fabric-picker-heading"><h3>Цвет обивки</h3></div><div class="product-color-row"><div class="fabric-swatches" role="group" aria-label="Цвет обивки">${fabricOptions.map((f,i)=>`<button type="button" class="fabric-swatch${i===0?' selected':''}" data-fabric-id="${f.id}" aria-pressed="${i===0}" aria-label="${f.tone}" title="${f.tone}"><i style="--fabric-color:${f.hex}"></i></button>`).join('')}</div><div class="product-action-row"><a class="button button-dark product-view-3d" href="https://deniskropachev-source.github.io/soft-furniture-3d-configurator/?v=60&amp;step=4" target="_blank" rel="noopener">3D-конструктор ↗</a></div></div><p class="fabric-current" id="fabric-current" aria-live="polite"></p><small>Цвета демонстрационные, наличие уточняется.</small></div><div class="product-purchase-row"><button type="button" class="button button-dark" id="add-to-cart">В корзину</button><button type="button" class="compare-toggle product-favorite-button" id="favorite-model" aria-label="Добавить в избранное" aria-pressed="false"><span aria-hidden="true">♡</span></button></div><p id="cart-feedback" role="status"></p><p id="favorite-feedback" role="status"></p></div></div></section><section class="section product-description-wide"><div class="container"><div class="product-description-under-photos"><h2 class="model-description-title">Описание модели</h2><p>${p.description}</p><ul>${p.features.map(x=>`<li>${x}</li>`).join("")}</ul></div></div></section><section class="section product-specs"><div class="container product-specs-layout">${dimensionDiagram()}<div class="product-specs-details"><h2>Характеристики модели</h2><p class="specs-note">Характеристики стандартной комплектации. Неутверждённые параметры уточняются.</p><dl class="model-spec-grid">${Object.entries(window.HUGGE_MODEL_SPECS?.[p.sku]||{}).map(([label,value])=>`<div class="model-spec-row"><dt>${label}:</dt> <dd>${value??"Уточняется"}</dd></div>`).join("")}</dl></div></div></section><section class="product-documents product-documents-inline"><div class="container"><h2>Полезные файлы</h2><div class="product-document-list"><a class="product-document-card" href="${documentHref('passport-template.pdf')}" download="passport-izdeliya-template.pdf" aria-label="Скачать шаблон паспорта изделия, PDF"><span class="product-document-type" aria-hidden="true">PDF</span><span class="product-document-copy"><b>Паспорт изделия</b><small class="product-document-action">Скачать ↗</small></span></a><a class="product-document-card" href="${documentHref('assembly-instruction-template.pdf')}" download="instruktsiya-po-sborke-template.pdf" aria-label="Скачать шаблон инструкции по сборке, PDF"><span class="product-document-type" aria-hidden="true">PDF</span><span class="product-document-copy"><b>Инструкция по сборке</b><small class="product-document-action">Скачать ↗</small></span></a></div></div></section>${relatedModels()}`;
const galleryOpen=root.querySelector(".gallery-open");
if(galleryOpen){
 const items=nordGallery||[{src:p.image,label:"Основное фото",alt:p.title}];
 const dialog=document.createElement("dialog");dialog.className="product-lightbox";
 dialog.innerHTML=`<button type="button" class="gallery-close" aria-label="Закрыть">×</button><div class="product-lightbox-thumbs" aria-label="Фотографии изделия"></div><div class="product-lightbox-stage"><img alt=""></div>`;
 root.appendChild(dialog);
 const lightboxThumbContainer=dialog.querySelector(".product-lightbox-thumbs");
 lightboxThumbContainer.innerHTML=items.map((item,index)=>`<button type="button" class="product-lightbox-thumb${index===0?" active":""}" data-lightbox-index="${index}" aria-label="${item.alt}" aria-pressed="${index===0}"><img src="${item.src}" alt=""></button>`).join("");
 const mainImage=galleryOpen.querySelector("img"),dialogImage=dialog.querySelector(".product-lightbox-stage img");
 const thumbs=[...root.querySelectorAll(".gallery-thumb")],lightboxThumbs=[...dialog.querySelectorAll(".product-lightbox-thumb")];let activeIndex=0;
 function setPhotoBackdrop(frame,src){
  if(!frame||!src)return;
  const safeSrc=new URL(src,document.baseURI).href.replace(/"/g,"%22");
  frame.style.setProperty("--gallery-photo-backdrop",`url("${safeSrc}")`);
 }
 setPhotoBackdrop(galleryOpen,items[0]?.src||mainImage.src);
 thumbs.forEach((button,i)=>setPhotoBackdrop(button,items[i]?.src||button.querySelector("img")?.src));
 function selectImage(index,open=false){
  activeIndex=Math.max(0,Math.min(index,items.length-1));const item=items[activeIndex];
  mainImage.src=item.src;mainImage.alt=item.alt;dialogImage.src=item.src;dialogImage.alt=item.alt;
  setPhotoBackdrop(galleryOpen,item.src);
  thumbs.forEach((button,i)=>{button.classList.toggle("active",i===activeIndex);button.setAttribute("aria-pressed",String(i===activeIndex));});
  lightboxThumbs.forEach((button,i)=>{button.classList.toggle("active",i===activeIndex);button.setAttribute("aria-pressed",String(i===activeIndex));});
  if(open&&!dialog.open)dialog.showModal();
 }
 thumbs.forEach((button,i)=>button.addEventListener("click",()=>selectImage(nordGallery?Number(button.dataset.galleryIndex):i)));
 lightboxThumbs.forEach((button,i)=>button.addEventListener("click",()=>selectImage(i)));
 galleryOpen.addEventListener("click",()=>selectImage(activeIndex,true));
 dialog.querySelector(".gallery-close").addEventListener("click",()=>dialog.close());
 dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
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
let selected=fabricOptions[0];
const swatches=[...root.querySelectorAll('.fabric-swatch')];
const current=root.querySelector('#fabric-current');

const isCustom=()=>root.querySelector("[name=configuration]").value==='custom';
function syncConfiguratorLink(){const url=new URL('https://deniskropachev-source.github.io/soft-furniture-3d-configurator/');const params={v:'60',step:'4',source:'huggemebel',category:id,model,sku:p.sku,configuration:isCustom()?'custom':'standard',currency:'RUB',quantity:1};if(isCustom()){for(const k of ['width','depth']){const el=root.querySelector('#custom-'+k);if(el.value&&el.checkValidity())params[k+'Mm']=el.value;}}params.fabricId=selected.id;params.fabricColor=selected.hex;url.search=new URLSearchParams(params).toString();root.querySelectorAll('.product-view-3d,.product-config-link').forEach(a=>a.href=url.href);}
function updateRequest(){syncConfiguratorLink();const drawing=root.querySelector(".drawing-values");if(drawing){const w=root.querySelector("#custom-width"),d=root.querySelector("#custom-depth");drawing.textContent=isCustom()?"Выбранные размеры: ширина "+(w.value&&w.checkValidity()?w.value+" мм":"не задана")+", глубина "+(d.value&&d.checkValidity()?d.value+" мм":"не задана")+". "+(nordDimensions?"Высота фиксирована: "+nordDimensions.height+" мм.":"Высота фиксирована, уточняется."):(nordDimensions?"Размеры модели Nord: "+nordDimensions.width+" × "+nordDimensions.depth+" × "+nordDimensions.height+" мм.":"Стандартные размеры уточняются.");}}
swatches.forEach(btn=>btn.addEventListener('click',()=>{selected=fabricOptions.find(f=>f.id===btn.dataset.fabricId)||fabricOptions[0];swatches.forEach(b=>{const active=b===btn;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active));});renderFabric();updateRequest();}));
function renderFabric(){current.textContent='Выбран цвет: '+selected.tone;}
renderFabric();
function syncConfiguration(){const custom=isCustom();root.querySelector(".product-customizer").hidden=!custom;root.querySelector(".fabric-picker").hidden=!custom;updateRequest();}
root.querySelectorAll("[name=configuration]").forEach(el=>el.addEventListener("change",syncConfiguration));
root.querySelectorAll(".product-dimensions input").forEach(el=>el.addEventListener("input",updateRequest));
root.querySelectorAll("[data-dimension]").forEach(b=>b.addEventListener("click",()=>{const el=root.querySelector("#custom-"+b.dataset.dimension);if(!el.value){el.focus();return;}el.value=String(Math.max(100,Math.round(Number(el.value)/100)*100+Number(b.dataset.delta)));updateRequest();}));

root.querySelector("#add-to-cart").addEventListener("click",()=>{const custom=isCustom();const w=root.querySelector("#custom-width");const d=root.querySelector("#custom-depth");if(custom){for(const el of [w,d]){if(!el.value||!el.checkValidity()){el.reportValidity();return;}}}const quantity=1;const feedback=root.querySelector("#cart-feedback");try{window.HMCart.add({title:p.title,sku:p.sku,price:p.price,category:id,model,custom,quantity,width:custom?Number(w.value):null,depth:custom?Number(d.value):null,fabric:selected.name+" — "+selected.tone+" ("+selected.id+")",purpose:"Для дома"});feedback.replaceChildren(document.createTextNode("Добавлено. "));const a=document.createElement("a");a.href="cart.html";a.textContent="Перейти в корзину";feedback.append(a);}catch{feedback.textContent="Не удалось сохранить корзину. Проверьте настройки браузера.";}});
syncConfiguration();
updateRequest();
}


if(root&&p){
 const b=document.getElementById('favorite-model'),f=document.getElementById('favorite-feedback');
 function refreshFavorite(){
  const active=window.HMFavorites.has(id,model);
  b.querySelector('span').textContent=active?'♥':'♡';
  b.setAttribute('aria-label',active?'Убрать из избранного':'Добавить в избранное');
  b.setAttribute('aria-pressed',String(active));
 }
 b.onclick=()=>{try{window.HMFavorites.toggle(id,model);refreshFavorite();f.textContent='';}catch{f.textContent='Не удалось сохранить выбор.';}};
 window.addEventListener('hm:favorites-changed',refreshFavorite);
 window.addEventListener('storage',event=>{if(event.key==='hm-favorites-models-v1'||event.key===null)refreshFavorite();});
 window.addEventListener('pageshow',refreshFavorite);
 refreshFavorite();
}
