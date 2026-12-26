const root=document.getElementById('product-root');
const params=new URLSearchParams(location.search);
const id=params.get('id');
const p=window.HUGGE_PRODUCTS?.[id];
const escapeHtml=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const fabricOptions=[
{id:'MAT-DEMO-01',name:'Nord Velvet',tone:'Светло-серый',hex:'#aab4bc',type:'Велюр'},
{id:'MAT-DEMO-02',name:'Graphite Touch',tone:'Графит',hex:'#46515a',type:'Велюр'},
{id:'MAT-DEMO-03',name:'Ocean Blue',tone:'Синий',hex:'#244b64',type:'Шенилл'},
{id:'MAT-DEMO-04',name:'Sand Linen',tone:'Бежевый',hex:'#d8cbb9',type:'Рогожка'},
{id:'MAT-DEMO-05',name:'Soft Sky',tone:'Голубой',hex:'#77afc9',type:'Букле'},
{id:'MAT-DEMO-06',name:'Black Contract',tone:'Чёрный',hex:'#252b30',type:'Искусственная кожа'}
];
if(root&&!p){
 root.innerHTML='<section class="catalog-hero"><div class="container"><p class="eyebrow dark"><span></span> Каталог HuggeMebel</p><h1>Изделие <em>не найдено.</em></h1><p>Вернитесь в каталог и выберите интересующую категорию.</p><a class="button button-dark" href="catalog.html">Вернуться в каталог ↗</a></div></section>';
}
if(root&&p){
 const title=escapeHtml(p.title),category=escapeHtml(p.category),sku=escapeHtml(p.sku);
 document.title=p.title+' — HuggeMebel';
 const packageNames={economy:'Эконом',standard:'Стандарт',comfort:'Комфорт'};
 const packages=(p.budgetPackages||[]).map((item,index)=>`<label class="budget-option"><input type="radio" name="budget-package" value="${escapeHtml(item.id)}" ${index===1?'checked':''}><span><b>${escapeHtml(packageNames[item.id]||item.name)}</b><small>Предпочтение по бюджету. Состав и стоимость уточняются.</small><em>Состав согласуется</em></span></label>`).join('');
 root.innerHTML=`
 <section class="catalog-hero"><div class="container"><div class="catalog-breadcrumb"><a href="index.html">Главная</a><span>/</span><a href="catalog.html">Каталог</a><span>/</span><b>${category}</b></div><p class="eyebrow dark"><span></span> ${category} · ${sku}</p><h1>${title} <em>HuggeMebel.</em></h1><p>${escapeHtml(p.subtitle)}</p></div></section>
 <section class="section product-detail"><div class="container product-layout">
  <div class="product-gallery"><div class="product-main-image"><img src="${escapeHtml(p.image)}" alt="${title}" loading="eager"></div><p class="product-image-caption">Концептуальная визуализация модели ${escapeHtml(p.modelCode||p.sku)}. Финальная конструкция и отделка подтверждаются перед производством.</p></div>
  <div class="product-info">
   <span class="product-sku">АРТИКУЛ · ${sku} · ${escapeHtml(p.modelCode||"HM")}</span><span class="product-model-status">КОНЦЕПТУАЛЬНАЯ МОДЕЛЬ · ПРОИЗВОДСТВЕННЫЕ ПАРАМЕТРЫ СОГЛАСУЮТСЯ</span><h2>${title}</h2><p>${escapeHtml(p.description)}</p>
   <div class="product-price-note"><b>Стоимость рассчитывается по запросу</b><small>Цена зависит от габаритов, конструкции, выбранных материалов, комплектации и количества. Подтверждённая стоимость будет указана в коммерческом предложении.</small></div>
   <h3>Особенности исполнения</h3><ul>${(p.features||[]).map(x=>'<li>'+escapeHtml(x)+'</li>').join('')}</ul>
   <section class="product-customizer" aria-labelledby="custom-size-title"><h3 id="custom-size-title">1. Размеры и количество</h3><p>Укажите желаемые размеры в миллиметрах. Если ограничения конкретной модели ещё не утверждены, возможность изготовления проверит менеджер.</p>
    <div class="product-dimensions">
     <label>Ширина, мм<input type="number" id="custom-width" min="1" step="1" inputmode="numeric" placeholder="Например, 2200"></label>
     <label>Глубина, мм<input type="number" id="custom-depth" min="1" step="1" inputmode="numeric" placeholder="Например, 950"></label>
     <label>Высота, мм<input type="number" id="custom-height" min="1" step="1" inputmode="numeric" ${p.id==="sofa-straight"?"value=\"900\" readonly aria-describedby=\"fixed-height-note\"":"placeholder=\"Уточняется\""}></label>
     <label>Количество<input type="number" id="custom-quantity" min="1" max="999" step="1" inputmode="numeric" value="1"></label>
    </div><p class="product-field-hint" id="dimensions-hint">${p.id==="sofa-straight"?"Для базового дивана высота зафиксирована: 900 мм. Ширина и глубина согласуются по заказу.":"Габариты этой концептуальной модели согласуются с менеджером и конструктором перед производством."}</p>
   </section>
   <section class="budget-picker" aria-labelledby="budget-title"><h3 id="budget-title">2. Предпочтительный бюджет</h3><p>Выберите ориентир для подбора материалов и конструкции. Это не готовый тариф и не фиксированная цена.</p><div class="budget-options">${packages}</div></section>
   <section class="fabric-picker"><div class="fabric-picker-heading"><h3>3. Направление обивки</h3><a href="materials.html">Все материалы ↗</a></div><p class="fabric-picker-help">Цветовые образцы ниже демонстрационные и не являются подтверждёнными артикулами или данными о наличии.</p><div class="fabric-swatches" role="group" aria-label="Демонстрационные варианты цвета обивки">${fabricOptions.map((f,i)=>`<button type="button" class="fabric-swatch${i===0?' selected':''}" data-fabric-id="${f.id}" aria-pressed="${i===0}" title="${f.name} — ${f.tone}"><i style="--fabric-color:${f.hex}"></i><span>${f.name}</span></button>`).join('')}</div><div class="fabric-current" id="fabric-current">Демонстрационный выбор: <b>Nord Velvet — светло-серый</b></div></section>
   <div class="product-request-summary" aria-live="polite"><b>Ваш запрос</b><span id="request-summary-text">Размеры и комплектация будут добавлены в письмо менеджеру.</span><small>Это запрос на расчёт, не подтверждённый заказ.</small></div>
   <div class="product-actions"><button class="button button-dark" id="add-to-cart" type="button">Добавить в корзину</button><a class="button button-primary product-request-button" id="product-request" href="mailto:info@huggemebel.ru">Запросить расчёт ↗</a></div>
   <a class="product-config-link" id="open-product-configurator" href="https://deniskropachev-source.github.io/soft-furniture-3d-configurator/" target="_blank">Открыть демонстрационный 3D-конфигуратор ↗</a>
   <small class="product-disclaimer">Связь этой товарной позиции с конкретной 3D-моделью ещё настраивается. Демонстрационные материалы не передаются в конфигуратор автоматически. Точные параметры, наличие, состав комплектации и стоимость подтверждаются производителем.</small>
  </div>
 </div></section>
 <section class="section product-spec-section"><div class="container"><div class="product-spec-heading"><div><p class="eyebrow dark"><span></span> Карточка модели</p><h2>Особенности <em>и исполнение.</em></h2></div><p>Ниже — описание концепции. Точные значения и материалы фиксируются в спецификации после согласования заказа.</p></div><div class="product-spec-grid"><article class="product-spec-card"><span>01 / ДИЗАЙН</span><h3>Внешний вид</h3><p>\${escapeHtml(p.description)}</p></article><article class="product-spec-card"><span>02 / ГАБАРИТЫ</span><h3>Размеры под помещение</h3><p>\${p.id==="sofa-straight"?"Высота базового дивана — 900 мм. Ширина и глубина определяются при подборе конфигурации.":"Ширина, глубина и высота согласуются под задачу и условия размещения."} Производственные пределы проверяются до подтверждения заказа.</p></article><article class="product-spec-card"><span>03 / МАТЕРИАЛЫ</span><h3>Обивка и отделка</h3><p>Доступность ткани, её состав, износостойкость, цвет и уход подтверждаются по актуальной коллекции образцов. Цветовые плашки на этой странице — только ориентир.</p></article><article class="product-spec-card"><span>04 / ПРОИЗВОДСТВО</span><h3>Изготовление</h3><p>Каркас, наполнение, крепления, допустимая нагрузка и технология изготовления проходят техническое согласование перед запуском в работу.</p></article></div><div class="product-spec-note"><b>Статус модели: концепция каталога.</b> Изображение показывает направление дизайна, а не утверждённый чертёж или точную производственную геометрию. Цена и срок изготовления рассчитываются после уточнения требований.</div></div></section><section class="section product-bottom"><div class="container"><p class="eyebrow dark"><span></span> Следующий шаг</p><h2>Подберём исполнение <em>под ваш проект.</em></h2><p>Передайте размеры, количество и требования к эксплуатации — команда HuggeMebel подготовит техническое решение и расчёт.</p><a class="button button-dark" href="project-request.html">Обсудить индивидуальный проект ↗</a></div></section>`;
 const configuratorLink=root.querySelector("#open-product-configurator");
 if(!p.configurator?.enabled){
  if(configuratorLink)configuratorLink.hidden=true;
  const note=root.querySelector(".product-disclaimer");
  if(note)note.textContent="3D-конфигуратор для этой категории пока не поддерживает отдельную проверенную модель. Укажите размеры и отправьте запрос менеджеру; похожая демонстрационная модель не будет подставляться вместо вашего изделия.";
 }else if(p.configurator.productMapping!=="approved"){
  const note=root.querySelector(".product-disclaimer");
  if(note)note.textContent="Для этой категории доступен только демонстрационный 3D-конструктор. Точная модель не сопоставлена с артикулом сайта, поэтому конфигурация будет предварительным запросом и потребует проверки менеджером.";
 }
 const selectedFabric=fabricOptions[0];
 let fabric=selectedFabric;
 let returnedConfigurator=null;
 let configuratorWindow=null;
 const configuratorOrigin="https://deniskropachev-source.github.io";
 const formFields=['width','depth','height','quantity'];
 const fieldLabels={width:'Ширина',depth:'Глубина',height:'Высота',quantity:'Количество'};
 const field=id=>root.querySelector('#custom-'+id);
 const selectedPackage=()=>root.querySelector('input[name="budget-package"]:checked')?.value||'standard';
 function updateRequest(){
  const values={};
  formFields.forEach(key=>{const el=field(key);values[key]=el?.value?.trim()||'';});
  const dims=formFields.slice(0,3).filter(key=>values[key]).map(key=>fieldLabels[key]+': '+values[key]+' мм').join('; ');
  const pack=packageNames[selectedPackage()]||'Стандарт';
  const quantity=values.quantity||'1';
  const configSummary=returnedConfigurator?'3D: '+returnedConfigurator.product.name+' · '+returnedConfigurator.dimensions.width+'×'+returnedConfigurator.dimensions.depth+'×'+returnedConfigurator.dimensions.height+' мм · '+returnedConfigurator.modules.back+', '+returnedConfigurator.modules.arms+', '+returnedConfigurator.modules.seat:'3D-конфигурация ещё не передана';
  const summary=[dims||'Размеры: требуется согласование','Бюджет: '+pack,'Количество: '+quantity,'Обивка (демо): '+fabric.name+' — '+fabric.tone,configSummary].join(' · ');
  root.querySelector('#request-summary-text').textContent=summary;
  const subject=encodeURIComponent('Запрос расчёта — '+p.title+' ('+p.sku+')');
  const body=encodeURIComponent('Прошу рассчитать изделие '+p.title+'; артикул '+p.sku+'.\n'+(dims||'Размеры: требуется консультация')+'\nПредпочтительный бюджет: '+pack+' (состав требует согласования).\nКоличество: '+quantity+'\nДемонстрационный цветовой ориентир: '+fabric.name+' — '+fabric.tone+' ('+fabric.id+').\n'+(returnedConfigurator?'\nПараметры 3D-конфигуратора (JSON):\n'+JSON.stringify(returnedConfigurator,null,2)+'\n':'\n3D-конфигурация не передана.\n')+'\nПрошу подтвердить возможность изготовления, предложить состав комплектации и сообщить стоимость.');
  root.querySelector('#product-request').href='mailto:info@huggemebel.ru?subject='+subject+'&body='+body;
 }
 formFields.forEach(key=>field(key)?.addEventListener('input',()=>{
  const el=field(key);
  if(el.value&&Number(el.value)<=0)el.setCustomValidity('Введите положительное значение.');
  else if(key==='quantity'&&el.value&&(!Number.isInteger(Number(el.value))||Number(el.value)>999))el.setCustomValidity('Количество должно быть целым числом от 1 до 999.');
  else el.setCustomValidity('');
  updateRequest();
 }));
 root.querySelectorAll('input[name="budget-package"]').forEach(el=>el.addEventListener('change',updateRequest));
 root.querySelectorAll('.fabric-swatch').forEach(btn=>btn.addEventListener('click',()=>{
  fabric=fabricOptions.find(item=>item.id===btn.dataset.fabricId)||selectedFabric;
  root.querySelectorAll('.fabric-swatch').forEach(item=>{const active=item===btn;item.classList.toggle('selected',active);item.setAttribute('aria-pressed',String(active));});
  root.querySelector('#fabric-current').innerHTML='Демонстрационный выбор: <b>'+escapeHtml(fabric.name)+' — '+escapeHtml(fabric.tone)+'</b>';
  updateRequest();
 }));
 root.querySelector('#open-product-configurator')?.addEventListener('click',event=>{
  event.preventDefault();
  const returnUrl=new URL(location.href);
  const target=new URL('https://deniskropachev-source.github.io/soft-furniture-3d-configurator/');
  target.searchParams.set('returnUrl',returnUrl.href);
  target.searchParams.set('siteProductId',p.id);
  configuratorWindow=window.open(target.href,'_blank');
  if(!configuratorWindow){alert('Браузер заблокировал новое окно. Разрешите открытие вкладки для 3D-конфигуратора и повторите попытку.');}
 });
 window.addEventListener('message',event=>{
  if(event.origin!==configuratorOrigin||event.source!==configuratorWindow)return;
  const data=event.data;
  if(!data||data.type!=='HUGGEMEBEL_CONFIG_V1'||!data.config)return;
  const config=data.config,dimensions=config.dimensions,modules=config.modules,product=config.product,upholstery=config.upholstery;
  if(config.schemaVersion!==1||!product||!['sofas','chairs','poufs'].includes(product.category)||!dimensions||dimensions.unit!=='mm'||!['width','depth','height'].every(key=>Number.isFinite(Number(dimensions[key]))&&Number(dimensions[key])>0)||!modules||!upholstery)return;
  returnedConfigurator=config;
  const link=document.getElementById('open-product-configurator');
  if(link)link.textContent='Изменить 3D-конфигурацию ↗';
  const disclaimer=root.querySelector('.product-disclaimer');
  if(disclaimer)disclaimer.textContent='3D-конфигурация получена из демонстрационного конструктора. Она приложена к запросу расчёта, но пока не сопоставлена с производственным SKU, не проверена конструктором и не является подтверждённой спецификацией или заказом.';
  updateRequest();
  root.querySelector('#request-summary-text')?.scrollIntoView({behavior:'smooth',block:'nearest'});
 });
 updateRequest();
 root.querySelector('#add-to-cart')?.addEventListener('click',()=>{
  const values={};formFields.forEach(key=>{const el=field(key);values[key]=el?.value?.trim()||'';});
  for(const key of ['width','depth','height']){if(values[key]&&(!Number.isFinite(Number(values[key]))||Number(values[key])<=0)){field(key)?.focus();field(key)?.reportValidity();return;}}
  if(values.quantity&&(!Number.isInteger(Number(values.quantity))||Number(values.quantity)<1||Number(values.quantity)>999)){field('quantity')?.focus();field('quantity')?.reportValidity();return;}
  const entry={lineId:'HM-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),productId:p.id,sku:p.sku,title:p.title,category:p.category,width:values.width,depth:values.depth,height:values.height,quantity:Number(values.quantity||1),budget:selectedPackage(),fabric:fabric.name+' — '+fabric.tone,config:returnedConfigurator,addedAt:new Date().toISOString(),priceStatus:'on_request'};
  let cart=[];try{cart=JSON.parse(localStorage.getItem('huggemebel-cart-v1')||'[]');if(!Array.isArray(cart))cart=[];}catch(_){cart=[];}
  cart.push(entry);localStorage.setItem('huggemebel-cart-v1',JSON.stringify(cart));
  const btn=root.querySelector('#add-to-cart');if(btn){btn.textContent='Добавлено в корзину ✓';btn.disabled=true;}
  const notice=document.createElement('p');notice.className='cart-send-notice';notice.innerHTML='Изделие сохранено. <a href="cart.html">Перейти в корзину ↗</a>';btn?.parentNode?.appendChild(notice);
 });
 // SEO: product metadata is specific to the resolved catalogue item; no fictional Offer/price is emitted.
 const seoDescription=(p.description||p.subtitle||p.title).replace(/\s+/g,' ').slice(0,280);
 let descriptionTag=document.querySelector('meta[name="description"]');
 if(!descriptionTag){descriptionTag=document.createElement('meta');descriptionTag.name='description';document.head.appendChild(descriptionTag);}
 descriptionTag.content=p.title+' — '+seoDescription+' Индивидуальные размеры и изготовление под заказ в HuggeMebel.';
 const ogTitle=document.querySelector('meta[property="og:title"]');if(ogTitle)ogTitle.content=p.title+' — HuggeMebel';
 const ogDescription=document.querySelector('meta[property="og:description"]');if(ogDescription)ogDescription.content=descriptionTag.content;
 const productStructuredData={"@context":"https://schema.org","@graph":[
  {"@type":"Product","name":p.title,"description":seoDescription,"sku":p.sku,"image":p.image,"category":p.category,"brand":{"@type":"Brand","name":"HuggeMebel"},"manufacturer":{"@type":"Organization","name":"HuggeMebel","url":"https://deniskropachev-source.github.io/huggemebel-website/"}},
  {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Главная","item":"https://deniskropachev-source.github.io/huggemebel-website/"},{"@type":"ListItem","position":2,"name":"Каталог","item":"https://deniskropachev-source.github.io/huggemebel-website/catalog.html"},{"@type":"ListItem","position":3,"name":p.category},{"@type":"ListItem","position":4,"name":p.title}]}
 ]};
 let productLd=document.getElementById('product-jsonld');
 if(!productLd){productLd=document.createElement('script');productLd.type='application/ld+json';productLd.id='product-jsonld';document.head.appendChild(productLd);}
 productLd.textContent=JSON.stringify(productStructuredData);
}
