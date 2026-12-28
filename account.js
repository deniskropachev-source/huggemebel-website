const tabs=[...document.querySelectorAll('.account-tab')];const panels=[...document.querySelectorAll('.account-panel')];let activeAccountRole='buyer';
function openTab(name){
 const selected=tabs.find(tab=>tab.dataset.tab===name);
 if(!selected||selected.hidden)return;
 if(activeAccountRole==='buyer'){
  tabs.forEach(tab=>tab.classList.toggle('active',tab===selected));
  document.getElementById('panel-'+name)?.scrollIntoView({behavior:'smooth',block:'start'});
  return;
 }
 tabs.forEach(tab=>tab.classList.toggle('active',tab===selected));
 panels.forEach(panel=>panel.classList.toggle('active',panel.id==='panel-'+name));
}
tabs.forEach(tab=>tab.addEventListener('click',()=>openTab(tab.dataset.tab)));
document.querySelectorAll('[data-open-tab]').forEach(button=>button.addEventListener('click',event=>{event.preventDefault();openTab(button.dataset.openTab);}));

const roleButtons=[...document.querySelectorAll('.account-role')];
const roleTitle=document.getElementById('role-workspace-title');
const roleDescription=document.getElementById('role-workspace-description');
const roleLinks=document.getElementById('role-workspace-links');
const roleContent={
 buyer:{
  title:'Покупки и персональные подборки',
  description:'Сохраняйте понравившиеся модели, конфигурации и следите за заказами в одном месте.',
  links:[['Избранное','favorites.html'],['Подбор обивки','materials.html'],['Каталог мебели','catalog.html']]
 },
 designer:{
  title:'Проекты и инструменты дизайнера',
  description:'Собирайте мебельные решения для объектов, запрашивайте расчёты и используйте материалы для подготовки проекта.',
  links:[['Сотрудничество с дизайнерами','designers-architects.html'],['Техническая информация и материалы','materials.html'],['Запросить расчёт проекта','commercial-offer.html']]
 },
 business:{
  title:'Корпоративные заказы и снабжение',
  description:'Работайте с заказами организации, коммерческими предложениями, документами и несколькими контактными лицами.',
  links:[['Заказы организации','#panel-orders'],['Коммерческие предложения','#panel-quotes'],['Запросить условия для компании','commercial-offer.html']]
 }
};
const buyerHiddenTabs=new Set(['quotes','profile']);
function setAccountRole(role){
 activeAccountRole=role;
 const buyerMode=role==='buyer';
 document.querySelector('.account-content')?.classList.toggle('buyer-single-page',buyerMode);
 document.querySelector('.account-layout')?.classList.toggle('buyer-single-page',buyerMode);
 const data=roleContent[role]||roleContent.buyer;
 tabs.forEach(tab=>{const hidden=buyerMode&&buyerHiddenTabs.has(tab.dataset.tab);tab.hidden=hidden;tab.style.display=hidden?'none':'';});
 panels.forEach(panel=>{const hidden=buyerMode&&buyerHiddenTabs.has(panel.id.replace('panel-',''));panel.hidden=hidden;panel.style.display=hidden?'none':'';});
 roleButtons.forEach(button=>{
  const active=button.dataset.role===role;
  button.classList.toggle('active',active);
  button.setAttribute('aria-pressed',String(active));
 });
 if(roleTitle) roleTitle.textContent=data.title;
 if(roleDescription) roleDescription.textContent=data.description;
 if(roleLinks) roleLinks.innerHTML=data.links.map(([label,href])=>'<a href="'+href+'">'+label+' ↗</a>').join('');
 openTab('overview');
}
roleButtons.forEach(button=>button.addEventListener('click',()=>setAccountRole(button.dataset.role)));
setAccountRole(roleButtons.find(button=>button.classList.contains('active'))?.dataset.role||'buyer');
roleLinks?.addEventListener('click',event=>{
 const link=event.target.closest('a[href^="#panel-"]');
 if(!link)return;
 event.preventDefault();
 openTab(link.getAttribute('href').replace('#panel-',''));
});


/* Expandable order cards and their status timelines */
document.querySelectorAll('.order-detail-toggle').forEach(button=>{
 button.addEventListener('click',()=>{
  const panel=document.getElementById(button.getAttribute('aria-controls'));
  if(!panel)return;
  const expanded=button.getAttribute('aria-expanded')==='true';
  button.setAttribute('aria-expanded',String(!expanded));
  panel.hidden=expanded;
  button.innerHTML=expanded?'Подробнее <span>＋</span>':'Свернуть <span>−</span>';
 });
});

/* Demonstration only: no CRM calls, legal signatures, payment or persistent storage. */
(() => {
 const checks = [...document.querySelectorAll('[data-approval-item]')];
 const approve = document.getElementById('approve-order');
 const revise = document.getElementById('request-revision');
 const form = document.getElementById('revision-form');
 const note = document.getElementById('revision-note');
 const status = document.getElementById('approval-status');
 const count = document.getElementById('approval-count');
 const feedback = document.getElementById('approval-feedback');
 const history = document.getElementById('approval-history');
 let completed = false;
 function refresh(){
  const checked = checks.filter(item=>item.checked).length;
  count.textContent='Проверено: '+checked+' из '+checks.length;
  approve.disabled=completed || checked!==checks.length || !form.hidden;
 }
 function addHistory(title, comment){
  const row=document.createElement('li');
  const label=document.createElement('b');
  label.textContent=title;
  const meta=document.createElement('small');
  meta.textContent='Демонстрационное действие · текущий сеанс';
  row.append(label,meta);
  if(comment){const detail=document.createElement('p');detail.textContent=comment;row.append(detail);}
  history.prepend(row);
 }
 function finish(label, message){
  completed=true;
  checks.forEach(item=>item.disabled=true);
  revise.disabled=true;
  form.hidden=true;
  revise.setAttribute('aria-expanded','false');
  status.textContent=label;
  feedback.textContent=message;
  refresh();
 }
 checks.forEach(item=>item.addEventListener('change',refresh));
 approve.addEventListener('click',()=>{
  if(approve.disabled)return;
  addHistory('Комплектация редакции 1 согласована (пример)');
  finish('Согласовано в демо','Тестовое согласование записано в историю. Договор, оплата и передача в производство не подтверждены.');
 });
 revise.addEventListener('click',()=>{
  if(completed)return;
  form.hidden=!form.hidden;
  revise.setAttribute('aria-expanded',String(!form.hidden));
  if(!form.hidden)note.focus();
  refresh();
 });
 document.getElementById('cancel-revision').addEventListener('click',()=>{
  form.hidden=true;note.value='';revise.setAttribute('aria-expanded','false');refresh();revise.focus();
 });
 form.addEventListener('submit',event=>{
  event.preventDefault();
  if(completed)return;
  const comment=note.value.trim();
  if(!comment){note.setCustomValidity('Введите тестовое замечание.');note.reportValidity();return;}
  addHistory('Запрошена новая редакция (пример)',comment);
  note.value='';
  finish('Нужны изменения','Тестовое замечание записано в историю. В рабочей версии менеджер подготовит новую редакцию; сейчас ничего не отправлено.');
 });
 note.addEventListener('input',()=>note.setCustomValidity(''));
 document.querySelectorAll('[data-review-order]').forEach(link=>link.addEventListener('click',event=>{
  event.preventDefault();
  openTab('orders');
  const toggle=document.querySelector('[aria-controls="order-detail-demo-1"]');
  if(toggle?.getAttribute('aria-expanded')==='false')toggle.click();
  document.getElementById('approval-heading')?.scrollIntoView({block:'center'});
 }));
 const filters=[...document.querySelectorAll('[data-document-filter]')];
 filters.forEach(button=>button.addEventListener('click',()=>{
  const type=button.dataset.documentFilter;
  filters.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  document.querySelectorAll('[data-document-type]').forEach(row=>row.hidden=type!=='all' && row.dataset.documentType!==type);
 }));
 refresh();
})();


/* Browser-local message composer prototype. */
(() => {
 const root=document.getElementById('message-center');
 if(!root)return;
 const storageKey='huggemebel-account-messages-v2';
 const threads={
  'HM-DEMO-001':{title:'Оснащение ресторанной зоны',subtitle:'HM-DEMO-001 · Менеджер проекта'},
  'HM-DEMO-002':{title:'Банкетки по размерам',subtitle:'HM-DEMO-002 · Менеджер проекта'}
 };
 let active='HM-DEMO-001', messages={};
 try{messages=JSON.parse(localStorage.getItem(storageKey)||'{}')||{};}catch(_){messages={};}
 Object.keys(threads).forEach(id=>{if(!Array.isArray(messages[id]))messages[id]=[];});
 const stream=document.getElementById('message-stream');
 const form=document.getElementById('message-composer');
 const input=document.getElementById('message-input');
 const fileInput=document.getElementById('message-files');
 const pending=document.getElementById('message-pending-files');
 const title=document.getElementById('message-thread-title');
 const subtitle=document.getElementById('message-thread-subtitle');
 let selectedFiles=[];
 function save(){try{localStorage.setItem(storageKey,JSON.stringify(messages));}catch(_){/* storage may be unavailable */}}
 function formatSize(bytes){
  if(bytes<1024)return bytes+' Б';
  if(bytes<1024*1024)return Math.round(bytes/1024)+' КБ';
  return (bytes/(1024*1024)).toFixed(1)+' МБ';
 }
 function renderPending(){
  pending.replaceChildren();
  pending.hidden=selectedFiles.length===0;
  selectedFiles.forEach((file,index)=>{
   const item=document.createElement('div');item.className='message-file-chip';
   const name=document.createElement('span');name.textContent=file.name+' · '+formatSize(file.size);
   const remove=document.createElement('button');remove.type='button';remove.dataset.removeFile=String(index);remove.setAttribute('aria-label','Убрать файл '+file.name);remove.textContent='×';
   item.append(name,remove);pending.append(item);
  });
 }
 function render(){
  const data=threads[active];title.textContent=data.title;subtitle.textContent=data.subtitle;stream.replaceChildren();
  if(messages[active].length===0){
   const empty=document.createElement('p');empty.className='message-empty-state';empty.textContent='Напишите менеджеру по этому проекту или прикрепите файл.';
   stream.append(empty);
  }
  messages[active].forEach(item=>{
   const bubble=document.createElement('article');bubble.className='message-bubble '+(item.author==='client'?'message-own':'message-from');
   const meta=document.createElement('div');meta.className='message-meta';
   const name=document.createElement('b');name.textContent=item.name;
   const time=document.createElement('time');time.textContent=item.time;
   meta.append(name,time);bubble.append(meta);
   if(item.text){const body=document.createElement('p');body.textContent=item.text;bubble.append(body);}
   if(Array.isArray(item.files)&&item.files.length){
    const files=document.createElement('div');files.className='message-file-list';
    item.files.forEach(file=>{
     const attachment=document.createElement('div');attachment.className='message-file-attachment';
     const name=document.createElement('span');name.textContent=file.name;
     const size=document.createElement('small');size.textContent=formatSize(file.size);
     attachment.append(name,size);files.append(attachment);
    });
    bubble.append(files);
   }
   stream.append(bubble);
  });
  stream.scrollTop=stream.scrollHeight;
 }
 root.querySelectorAll('[data-thread]').forEach(button=>button.addEventListener('click',()=>{
  active=button.dataset.thread;
  root.querySelectorAll('[data-thread]').forEach(item=>{const selected=item===button;item.classList.toggle('active',selected);item.setAttribute('aria-pressed',String(selected));});
  render();input.value='';selectedFiles=[];renderPending();
 }));
 fileInput.addEventListener('change',()=>{
  selectedFiles.push(...Array.from(fileInput.files||[]));
  fileInput.value='';renderPending();
 });
 pending.addEventListener('click',event=>{
  const button=event.target.closest('[data-remove-file]');
  if(!button)return;
  selectedFiles.splice(Number(button.dataset.removeFile),1);renderPending();
 });
 form.addEventListener('submit',event=>{
  event.preventDefault();
  const text=input.value.trim();
  if(!text&&!selectedFiles.length)return;
  messages[active].push({
   author:'client',
   name:'Вы',
   time:new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'}),
   text,
   files:selectedFiles.map(file=>({name:file.name,size:file.size,type:file.type}))
  });
  save();render();input.value='';selectedFiles=[];renderPending();input.focus();
 });
 render();
})();
/* Browser-local order draft. The cart stays intact and nothing is submitted. */
(() => {
 const root=document.getElementById('local-checkout');
 if(!root)return;
 const key='hm-order-draft-v1', cart=window.HMCart;
 const list=root.querySelector('#checkout-items'), form=root.querySelector('#checkout-form');
 const saved=root.querySelector('#checkout-saved'), feedback=root.querySelector('#checkout-feedback');
 const delivery=root.querySelector('#checkout-delivery');
 function show(target,rows){
  target.replaceChildren();
  for(const x of rows){
   const p=document.createElement('p');
   p.textContent=x.title+' · '+x.sku+' · '+x.quantity+' шт. · '+(x.custom?x.width+' × '+x.depth+' мм · '+x.fabric:'Стандартная комплектация')+' · '+cart.formatPrice(x.price)+' за шт. · '+cart.formatPrice(x.price*x.quantity);
   target.append(p);
  }
  const b=document.createElement('b');
  b.textContent=rows.length?'Базовая сумма: '+cart.formatPrice(cart.total(rows)):'Корзина пуста';
  target.append(b);
 }
 function refreshCart(){
  const items=cart.read();
  show(list,items);
  form.hidden=items.length===0;
 }
 function renderSaved(){
  saved.replaceChildren();
  try{
   const d=JSON.parse(localStorage.getItem(key)||'null');
   if(!d||!Array.isArray(d.items))return;
   const items=cart.normalize(d.items);
   if(!items.length)return;
   const h=document.createElement('h4');h.textContent='Сохранённый локальный черновик';saved.append(h);
   const p=document.createElement('p');p.textContent=d.id+' · '+d.delivery+' · Не отправлен';saved.append(p);
   const details=document.createElement('div');show(details,items);saved.append(details);
   const note=document.createElement('p');note.textContent='Далее: согласование карточки заказа, договор и предусмотренная договором оплата. Производство не запущено.';saved.append(note);
   const del=document.createElement('button');del.type='button';del.className='workflow-secondary';del.textContent='Удалить черновик';
   del.onclick=()=>{try{localStorage.removeItem(key);renderSaved();feedback.textContent='Черновик удалён.';}catch{feedback.textContent='Не удалось удалить черновик.';}};
   saved.append(del);
  }catch{}
 }
 form.addEventListener('submit',event=>{
  event.preventDefault();
  if(!delivery.checkValidity()){delivery.reportValidity();return;}
  try{
   const current=cart.read();
   if(!current.length){refreshCart();feedback.textContent='Корзина пуста.';return;}
   localStorage.setItem(key,JSON.stringify({id:'HM-DRAFT-'+Date.now(),items:current,delivery:delivery.value,status:'local-draft'}));
   renderSaved();
   feedback.textContent='Черновик сохранён в этом браузере. Корзина не очищена, ничего не отправлено.';
  }catch{feedback.textContent='Не удалось сохранить черновик.';}
 });
 window.addEventListener('hm:cart-changed',refreshCart);
 window.addEventListener('storage',event=>{
  if(event.key==='hm-cart-v1'||event.key===null)refreshCart();
  if(event.key===key||event.key===null)renderSaved();
 });
 window.addEventListener('pageshow',()=>{refreshCart();renderSaved();});
 refreshCart();
 renderSaved();
 if(new URLSearchParams(location.search).get('checkout')==='1'){
  openTab('orders');root.scrollIntoView({block:'start'});
 }
})();

/* Local favorites preview in the customer dashboard.
   This is browser-local prototype data, not a signed-in cross-device account. */
(() => {
 const key='hm-favorites-models-v1';
 const summary=document.getElementById('account-favorites-summary');
 const preview=document.getElementById('account-favorites-preview');
 if(!summary||!preview)return;
 const names={
  'sofa-straight':['Nord','Luna','для дома'],
  'sofa-corner':['01','02','для дома'],
  armchair:['01','02','для дома'],
  pouf:['01','02','для дома'],
  modular:['01','02','для дома'],
  banquette:['01','02','для дома']
 };
 const routes={
  'sofa-straight':'divany','sofa-corner':'uglovye-divany',
  armchair:'kresla',pouf:'pufy',modular:'modulnye-divany',banquette:'banketki'
 };
 function read(){return window.HMFavorites.read().filter(x=>window.HUGGE_PRODUCTS?.[x.id]&&routes[x.id]);}
 function render(){
  const items=read();
  summary.textContent=items.length
   ? 'Сохранено моделей: '+items.length+'. Список доступен в этом браузере.'
   : 'Пока нет сохранённых моделей. Добавляйте понравившиеся товары в избранное.';
  preview.replaceChildren();
  items.slice(0,3).forEach(item=>{
   const product=window.HUGGE_PRODUCTS[item.id];
   const modelName=names[item.id][Number(item.model)-1]||String(item.model);
   const link=document.createElement('a');
   link.className='account-favorite-chip';
   link.href=routes[item.id]+'/'+(item.id==='sofa-straight'?['nord','luna','home-01'][Number(item.model)-1]:String(item.model).padStart(2,'0'))+'/';
   const image=document.createElement('img');
   image.alt='';
   image.loading='lazy';
   image.src=item.id==='sofa-straight'&&String(item.model)==='1'?'images/nord/nord-interior.webp':product.image;
   const label=document.createElement('span');
   label.textContent=item.id==='sofa-straight'&&item.model==='1'?'Nord':product.title+' '+modelName;
   link.append(image,label);
   preview.append(link);
  });
 }
 window.addEventListener('hm:favorites-changed',render);
 window.addEventListener('storage',event=>{if(event.key===key||event.key===null)render()});
 window.addEventListener('pageshow',render);
 render();
})();

/* Saved configurator projects and their generated documents, shared by this site's origin. */
(() => {
 const root=document.getElementById('saved-configurations');
 if(!root)return;
 const databaseName='huggemebel-cabinet-v1';
 let objectUrls=[];
 function openDatabase(){
  return new Promise((resolve,reject)=>{
   if(!window.indexedDB){reject(new Error('IndexedDB недоступен'));return;}
   const request=indexedDB.open(databaseName,1);
   request.onupgradeneeded=()=>{
    const db=request.result;
    if(!db.objectStoreNames.contains('configurations'))db.createObjectStore('configurations',{keyPath:'configurationId'});
   };
   request.onsuccess=()=>resolve(request.result);
   request.onerror=()=>reject(request.error||new Error('Не удалось открыть хранилище'));
  });
 }
 async function loadConfigurations(){
  const db=await openDatabase();
  return new Promise((resolve,reject)=>{
   const request=db.transaction('configurations','readonly').objectStore('configurations').getAll();
   request.onsuccess=()=>{db.close();resolve(request.result||[]);};
   request.onerror=()=>{const error=request.error||new Error('Не удалось прочитать конфигурации');db.close();reject(error);};
  });
 }
 function el(tag,className,text){
  const node=document.createElement(tag);
  if(className)node.className=className;
  if(text!==undefined)node.textContent=text;
  return node;
 }
 function formatDate(value){
  const date=new Date(value);
  return Number.isNaN(date.getTime())?'Дата не указана':date.toLocaleString('ru-RU',{dateStyle:'medium',timeStyle:'short'});
 }
 function addDocuments(card,record){
  const docs=Array.isArray(record.documents)?record.documents:[];
  card.append(el('h4','saved-configuration-docs-title','Файлы конфигурации'));
  if(!docs.length){card.append(el('p','saved-configuration-no-docs','Для этой записи файлы не сохранены.'));return;}
  const list=el('div','saved-configuration-docs');
  let hasPdf=false;
  docs.forEach(file=>{
   if(!(file.blob instanceof Blob))return;
   const url=URL.createObjectURL(file.blob);objectUrls.push(url);
   const fileName=file.name||'configuration-file';
   const isPdf=/\.pdf$/i.test(fileName)||file.blob.type==='application/pdf';
   if(isPdf)hasPdf=true;
   const link=el('a','saved-configuration-file',file.name||'Скачать файл');
   link.dataset.fileType=isPdf?'pdf':'other';
   link.href=url;link.download=fileName;link.setAttribute('role','button');
   list.append(link);
  });
  if(!list.childElementCount)card.append(el('p','saved-configuration-no-docs','Файлы недоступны в текущем браузере.'));
  else{
   if(hasPdf)card.classList.add('saved-configuration-has-pdf');
   card.append(list);
  }
 }
 async function deleteConfiguration(configurationId){
  const db=await openDatabase();
  await new Promise((resolve,reject)=>{
   const tx=db.transaction('configurations','readwrite');
   tx.objectStore('configurations').delete(configurationId);
   tx.oncomplete=()=>{db.close();resolve();};
   tx.onerror=()=>{const error=tx.error||new Error('Не удалось удалить конфигурацию');db.close();reject(error);};
   tx.onabort=()=>{const error=tx.error||new Error('Удаление конфигурации отменено');db.close();reject(error);};
  });
 }
 function render(records){
  objectUrls.forEach(url=>URL.revokeObjectURL(url));objectUrls=[];
  root.replaceChildren();
  if(!records.length){root.append(el('div','saved-configurations-empty','Пока нет сохранённых конфигураций. Откройте 3D-конфигуратор и нажмите «Сохранить конфигурацию».'));return;}
  records.sort((a,b)=>new Date(b.savedAt||0)-new Date(a.savedAt||0));
  records.forEach(record=>{
   const config=record.config||record;
   const card=el('article','saved-configuration-card');
   const header=el('div','saved-configuration-header');
   const title=record.title||record.productName||config.product?.name||'Конфигурация мебели';
   const actions=el('div','saved-configuration-actions');
   const removeButton=el('button','saved-configuration-delete','Удалить');
   removeButton.type='button';
   removeButton.setAttribute('aria-label','Удалить сохранённую конфигурацию: '+title);
   actions.append(el('time','saved-configuration-date',formatDate(record.savedAt||config.savedAt)),removeButton);
   removeButton.addEventListener('click',async()=>{
    if(!window.confirm('Удалить сохранённую конфигурацию «'+title+'» и связанные с ней файлы?'))return;
    removeButton.disabled=true;
    try{await deleteConfiguration(record.configurationId);await refresh();}
    catch(_){removeButton.disabled=false;window.alert('Не удалось удалить конфигурацию. Попробуйте ещё раз.');}
   });
   header.append(el('h3','',title),actions);
   card.append(header,el('p','saved-configuration-product',(config.product?.name||record.productName||'Модель')+' · '+(config.product?.category||'')));
   const dimensions=config.dimensions||{};
   const grid=el('div','saved-configuration-details');
   [['Габариты',(dimensions.width??'—')+' × '+(dimensions.depth??'—')+' × '+(dimensions.height??'—')+' мм'],['Обивка',[config.upholstery?.material,config.upholstery?.color,config.upholstery?.name].filter(Boolean).join(' · ')||'—'],['Спинка',config.modules?.back||'—'],['Боковины',config.modules?.arms||'—'],['Сиденье',config.modules?.seat||'—'],['Опоры',config.modules?.supports||'—']].forEach(([label,value])=>{const item=el('div','saved-configuration-detail');item.append(el('span','',label),el('b','',String(value)));grid.append(item);});
   card.append(grid);addDocuments(card,record);root.append(card);
  });
 }
 async function refresh(){
  try{render(await loadConfigurations());}
  catch(_){root.replaceChildren(el('div','saved-configurations-empty','Не удалось открыть сохранённые конфигурации. Они доступны в браузере, в котором нажали «Сохранить конфигурацию».'));}
 }
 document.querySelectorAll('.account-tab[data-tab="configurations"]').forEach(tab=>tab.addEventListener('click',refresh));
 window.addEventListener('pageshow',refresh);
 refresh();
})();
