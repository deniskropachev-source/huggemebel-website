const root=document.getElementById('product-root');
const id=new URLSearchParams(location.search).get('id');
const base=window.HUGGE_PRODUCTS?.[id];
const model=new URLSearchParams(location.search).get('model');
const modelNames=id==='sofa-straight'?['Nord','Luna']:['01','02'];
const validModel=model==='1'||model==='2';
const p=base&&validModel?{...base,title:base.title+' '+modelNames[Number(model)-1],sku:base.sku+'-'+model}:null;
if(root&&base&&!validModel){
 document.title=base.title+' — модели HuggeMebel';
 root.innerHTML=`<section class="catalog-hero model-category-hero"><div class="container"><div class="catalog-breadcrumb"><a href="index.html">Главная</a><span>/</span><a href="catalog.html">Каталог</a><span>/</span><b>${base.title}</b></div><h1>${base.title} <em>HuggeMebel.</em></h1><p>Выберите модель</p></div></section><section class="section model-selection"><div class="container model-grid">${modelNames.map((name,i)=>`<article class="model-card"><a href="product.html?id=${id}&amp;model=${i+1}">${i===0?`<img src="${base.image}" alt="Иллюстрация категории" decoding="async">`:'<div class="model-placeholder">Фото модели готовится</div>'}<div class="model-card-body"><h2>${base.title} ${name}</h2><p class="model-price">10 000 ₽</p><small class="model-price-caption">Стандартная комплектация · пример цены</small><span>Подробнее ↗</span></div></a></article>`).join('')}</div></section>`;
}

const fabricOptions=[
{id:'MAT-DEMO-01',name:'Nord Velvet',tone:'Светло-серый',hex:'#aab4bc',type:'Велюр'},
{id:'MAT-DEMO-02',name:'Graphite Touch',tone:'Графит',hex:'#46515a',type:'Велюр'},
{id:'MAT-DEMO-03',name:'Ocean Blue',tone:'Синий',hex:'#244b64',type:'Шенилл'},
{id:'MAT-DEMO-04',name:'Sand Linen',tone:'Бежевый',hex:'#d8cbb9',type:'Рогожка'},
{id:'MAT-DEMO-05',name:'Soft Sky',tone:'Голубой',hex:'#77afc9',type:'Букле'},
{id:'MAT-DEMO-06',name:'Black Contract',tone:'Чёрный',hex:'#252b30',type:'Искусственная кожа'}
];
if(root&&!base){root.innerHTML='<section class="catalog-hero"><div class="container"><p class="eyebrow dark"><span></span> Каталог HuggeMebel</p><h1>Изделие <em>не найдено.</em></h1><p>Вернитесь в каталог и выберите интересующую категорию.</p><a class="button button-dark" href="catalog.html">Вернуться в каталог ↗</a></div></section>';}
if(root&&p){
document.title=p.title+' — HuggeMebel';
root.innerHTML=`<section class="catalog-hero product-compact-hero"><div class="container"><div class="catalog-breadcrumb"><a href="index.html">Главная</a><span>/</span><a href="catalog.html">Каталог</a><span>/</span><a href="product.html?id=${encodeURIComponent(id)}">${p.category}</a><span>/</span><b>${p.title}</b></div></div></section><section class="section product-detail"><div class="container product-layout"><div class="product-visual"><div class="product-main-image">${model==="1"?`<img src="${p.image}" alt="Демонстрационное изображение категории" decoding="async">`:`<div class="model-placeholder">Фото модели готовится</div>`}</div><p class="product-photo-caption">Фотографии демонстрационные. Дополнительные ракурсы готовятся.</p><a class="button button-dark product-view-3d" href="https://deniskropachev-source.github.io/soft-furniture-3d-configurator/?v=60&amp;step=4" target="_blank" rel="noopener">Открыть 3D-конфигуратор ↗</a></div><div class="product-info"><span class="product-sku">АРТИКУЛ-КАРКАС · ${p.sku}</span><h1>${p.title}</h1><p>${p.subtitle}</p><div class="product-price-note"><b class="standard-model-price">10 000 ₽</b><small>Пример цены за стандартную комплектацию. Индивидуальные изменения рассчитываются отдельно. Цена зависит от размеров, конструкции, материалов, количества и условий проекта. Подтверждённая цена будет указана в коммерческом предложении.</small></div><section class="product-customizer" aria-labelledby="custom-size-title"><h3 id="custom-size-title">Размеры и количество</h3><p>Укажите желаемые габариты. Допустимость размеров и итоговая стоимость подтверждаются для выбранной модели.</p><div class="product-dimensions"><label>Ширина, мм<input type="number" id="custom-width" min="1" step="10" placeholder="Например, 2200"></label><label>Глубина, мм<input type="number" id="custom-depth" min="1" step="10" placeholder="Например, 950"></label><label>Высота, мм<input type="number" id="custom-height" min="1" step="10" placeholder="Например, 850"></label><label>Количество<input type="number" id="custom-quantity" min="1" step="1" value="1"></label></div><div class="mixed-price-note"><b>Цена формируется из базовой модели и выбранной комплектации</b><span>Материал, размеры и количество могут влиять на итоговую стоимость. Подтверждённый расчёт будет показан до оформления заказа.</span></div></section><div class="fabric-picker"><div class="fabric-picker-heading"><h3>Выберите направление обивки</h3><a href="materials.html">Все материалы ↗</a></div><p class="fabric-picker-help">Демонстрационные варианты для предварительного выбора. Фактический артикул и наличие подтверждаются менеджером.</p><div class="fabric-swatches" role="group" aria-label="Выбор демонстрационного материала">${fabricOptions.map((f,i)=>`<button type="button" class="fabric-swatch${i===0?' selected':''}" data-fabric-id="${f.id}" aria-pressed="${i===0}" title="${f.name} — ${f.tone}"><i style="--fabric-color:${f.hex}"></i><span>${f.name}</span></button>`).join('')}</div><div class="fabric-current" id="fabric-current">Выбрано: <b>Nord Velvet — светло-серый</b></div></div><a class="button button-primary" id="product-request" href="#">Запросить расчёт ↗</a><a class="product-config-link" href="https://deniskropachev-source.github.io/soft-furniture-3d-configurator/?v=60&step=4" target="_blank" rel="noopener">Открыть 3D-конфигуратор ↗</a><small class="product-disclaimer">Выбранный демонстрационный материал пока не передаётся в конфигуратор автоматически. Изображение и описание демонстрационные; точные параметры, наличие и характеристики подтверждаются производителем.</small></div></div></section><section class="section product-specs"><div class="container"><h2>Описание и характеристики</h2><p>${p.description}</p><ul>${p.features.map(x=>`<li>${x}</li>`).join("")}</ul></div></section><section class="section product-bottom"><div class="container"><p class="eyebrow dark"><span></span> Следующий шаг</p><h2>Подберём исполнение <em>под ваш проект.</em></h2><p>Передайте размеры, количество и требования к эксплуатации — команда HuggeMebel подготовит техническое решение и расчёт.</p><a class="button button-dark" href="index.html#contacts">Обсудить изделие ↗</a></div></section>`;
// SEO: publish product-specific metadata and structured data after the product is resolved.
const seoDescription=(p.description||p.subtitle||p.title).replace(/\s+/g,' ').slice(0,300);
let descriptionTag=document.querySelector('meta[name="description"]');
if(!descriptionTag){descriptionTag=document.createElement('meta');descriptionTag.name='description';document.head.appendChild(descriptionTag);}
descriptionTag.content=p.title+' — '+seoDescription+' Индивидуальные размеры, выбор обивки и изготовление под заказ в HuggeMebel.';
const productStructuredData={
  "@context":"https://schema.org",
  "@graph":[
    {"@type":"Product","name":p.title,"description":seoDescription,"sku":p.sku,"image":p.image,"category":p.category,"brand":{"@type":"Brand","name":"HuggeMebel"},"manufacturer":{"@type":"Organization","name":"HuggeMebel","url":"https://deniskropachev-source.github.io/huggemebel-website/"}},
    {"@type":"BreadcrumbList","itemListElement":[
      {"@type":"ListItem","position":1,"name":"Главная","item":"https://deniskropachev-source.github.io/huggemebel-website/"},
      {"@type":"ListItem","position":2,"name":"Каталог","item":"https://deniskropachev-source.github.io/huggemebel-website/catalog.html"},
      {"@type":"ListItem","position":3,"name":p.category},
      {"@type":"ListItem","position":4,"name":p.title}
    ]}
  ]
};
let productLd=document.getElementById('product-jsonld');
if(!productLd){productLd=document.createElement('script');productLd.type='application/ld+json';productLd.id='product-jsonld';document.head.appendChild(productLd);}
productLd.textContent=JSON.stringify(productStructuredData);
let selected=fabricOptions[0];
const swatches=[...root.querySelectorAll('.fabric-swatch')];
const current=root.querySelector('#fabric-current');
const request=root.querySelector('#product-request');
function updateRequest(){const dims=['width','depth','height'].map(k=>{const el=root.querySelector('#custom-'+k);return el&&el.value?({width:'Ширина',depth:'Глубина',height:'Высота'}[k]+': '+el.value+' мм'):'';}).filter(Boolean).join('\n');const quantity=root.querySelector('#custom-quantity')?.value||'1';const subject=encodeURIComponent('Запрос расчёта — '+p.title+' ('+p.sku+')');const body=encodeURIComponent('Прошу связаться со мной по изделию: '+p.title+'; артикул: '+p.sku+'; выбранный материал: '+selected.name+' — '+selected.tone+' ('+selected.id+').\n'+(dims||'Размеры: требуется консультация')+'\nКоличество: '+quantity+'\n\nПрошу подтвердить возможность изготовления и рассчитать стоимость выбранной комплектации.');request.href='mailto:info@huggemebel.ru?subject='+subject+'&body='+body;}
swatches.forEach(btn=>btn.addEventListener('click',()=>{selected=fabricOptions.find(f=>f.id===btn.dataset.fabricId)||fabricOptions[0];swatches.forEach(b=>{const active=b===btn;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active));});current.innerHTML='Выбрано: <b>'+selected.name+' — '+selected.tone+'</b>';updateRequest();}));
root.querySelectorAll(".product-dimensions input").forEach(el=>el.addEventListener("input",updateRequest));
updateRequest();
}