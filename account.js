const tabs=[...document.querySelectorAll('.account-tab')];const panels=[...document.querySelectorAll('.account-panel')];function openTab(name){tabs.forEach(t=>t.classList.toggle('active',t.dataset.tab===name));panels.forEach(p=>p.classList.toggle('active',p.id==='panel-'+name));}tabs.forEach(t=>t.addEventListener('click',()=>openTab(t.dataset.tab)));document.querySelectorAll('[data-open-tab]').forEach(b=>b.addEventListener('click',event=>{event.preventDefault();openTab(b.dataset.openTab);}));

const roleButtons=[...document.querySelectorAll('.account-role')];
const roleTitle=document.getElementById('role-workspace-title');
const roleDescription=document.getElementById('role-workspace-description');
const roleLinks=document.getElementById('role-workspace-links');
const roleContent={
 buyer:{
  title:'Покупки и персональные подборки',
  description:'Сохраняйте понравившиеся модели, конфигурации и следите за заказами в одном месте.',
  links:[['Избранное','favorites.html'],['Подбор обивки','materials.html'],['Сохранённые конфигурации','catalog.html']]
 },
 designer:{
  title:'Проекты и инструменты дизайнера',
  description:'Собирайте мебельные решения для объектов, запрашивайте расчёты и используйте материалы для подготовки проекта.',
  links:[['Мои дизайн-проекты','project-request.html'],['Техническая информация и материалы','materials.html'],['Запросить расчёт проекта','project-request.html']]
 },
 business:{
  title:'Корпоративные заказы и снабжение',
  description:'Работайте с заказами организации, коммерческими предложениями, документами и несколькими контактными лицами.',
  links:[['Заказы организации','#panel-orders'],['Коммерческие предложения','#panel-quotes'],['Запросить условия для компании','project-request.html']]
 }
};
function setAccountRole(role){
 const data=roleContent[role]||roleContent.buyer;
 roleButtons.forEach(button=>{
  const active=button.dataset.role===role;
  button.classList.toggle('active',active);
  button.setAttribute('aria-pressed',String(active));
 });
 if(roleTitle) roleTitle.textContent=data.title;
 if(roleDescription) roleDescription.textContent=data.description;
 if(roleLinks) roleLinks.innerHTML=data.links.map(([label,href])=>'<a href="'+href+'">'+label+' ↗</a>').join('');
}
roleButtons.forEach(button=>button.addEventListener('click',()=>setAccountRole(button.dataset.role)));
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


/* Local-only message centre prototype. Production transport must be implemented server-side via Bitrix24. */
(() => {
 const root=document.getElementById('message-center');
 if(!root)return;
 const storageKey='huggemebel-demo-messages-v1';
 const threads={
  'HM-DEMO-001':{title:'Оснащение ресторанной зоны',subtitle:'HM-DEMO-001 · Менеджер проекта',seed:[{author:'manager',name:'Менеджер проекта',time:'12:10',text:'Здравствуйте! Направили вам демонстрационную карточку заказа. Посмотрите, пожалуйста, комплектацию и материалы обивки.'},{author:'client',name:'Вы',time:'12:24',text:'Добрый день! Проверю размеры и вернусь с замечаниями.'}]},
  'HM-DEMO-002':{title:'Банкетки по размерам',subtitle:'HM-DEMO-002 · Менеджер проекта',seed:[{author:'manager',name:'Менеджер проекта',time:'Вчера',text:'Для подготовки расчёта необходимо уточнить желаемые размеры и количество банкеток.'}]}
 };
 let active='HM-DEMO-001', messages={};
 try{messages=JSON.parse(localStorage.getItem(storageKey)||'{}')||{};}catch(_){messages={};}
 Object.keys(threads).forEach(id=>{if(!Array.isArray(messages[id]))messages[id]=threads[id].seed.slice();});
 const stream=document.getElementById('message-stream'),form=document.getElementById('message-composer'),input=document.getElementById('message-input');
 const title=document.getElementById('message-thread-title'),subtitle=document.getElementById('message-thread-subtitle');
 function save(){try{localStorage.setItem(storageKey,JSON.stringify(messages));}catch(_){/* storage may be unavailable */}}
 function render(){
  const data=threads[active];title.textContent=data.title;subtitle.textContent=data.subtitle;stream.replaceChildren();
  messages[active].forEach(item=>{
   const bubble=document.createElement('article');bubble.className='message-bubble '+(item.author==='client'?'message-own':'message-from');
   const meta=document.createElement('div');meta.className='message-meta';
   const name=document.createElement('b');name.textContent=item.name;
   const time=document.createElement('time');time.textContent=item.time;
   meta.append(name,time);
   const body=document.createElement('p');body.textContent=item.text;
   bubble.append(meta,body);stream.append(bubble);
  });
  stream.scrollTop=stream.scrollHeight;
 }
 root.querySelectorAll('[data-thread]').forEach(button=>button.addEventListener('click',()=>{
  active=button.dataset.thread;
  root.querySelectorAll('[data-thread]').forEach(item=>{const selected=item===button;item.classList.toggle('active',selected);item.setAttribute('aria-pressed',String(selected));});
  render();input.value='';
 }));
 form.addEventListener('submit',event=>{
  event.preventDefault();const text=input.value.trim();if(!text)return;
  messages[active].push({author:'client',name:'Вы',time:new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'}),text});
  save();render();input.value='';input.focus();
 });
 render();
})();

(()=>{const root=document.getElementById('local-checkout');if(!root)return;const key='hm-order-draft-v1';const readCart=()=>{try{const a=JSON.parse(localStorage.getItem('hm-cart-v1')||'[]');return Array.isArray(a)?a.filter(x=>x&&typeof x.title==='string'&&Number.isSafeInteger(x.quantity*10000)&&x.quantity>0):[]}catch{return []}};const items=readCart();const list=root.querySelector('#checkout-items');const form=root.querySelector('#checkout-form');const saved=root.querySelector('#checkout-saved');const feedback=root.querySelector('#checkout-feedback');function show(target,rows){target.replaceChildren();let total=0;for(const x of rows){const p=document.createElement('p');p.textContent=x.title+' · '+x.sku+' · '+x.quantity+' шт. · '+(x.custom?x.width+' × '+x.depth+' мм · '+x.fabric:'Стандартная комплектация');target.append(p);total+=x.quantity*10000;}const b=document.createElement('b');b.textContent=rows.length?'Базовая сумма: '+total.toLocaleString('ru-RU')+' ₽':'Корзина пуста';target.append(b);}show(list,items);form.hidden=!items.length;function renderSaved(){saved.replaceChildren();try{const d=JSON.parse(localStorage.getItem(key)||'null');if(!d||!Array.isArray(d.items))return;const h=document.createElement('h4');h.textContent='Сохранённый локальный черновик';saved.append(h);const p=document.createElement('p');p.textContent=d.id+' · '+d.delivery+' · Не отправлен';saved.append(p);const details=document.createElement('div');show(details,d.items);saved.append(details);const note=document.createElement('p');note.textContent='Далее: согласование карточки заказа, договор и предусмотренная договором оплата. Производство не запущено.';saved.append(note);const del=document.createElement('button');del.type='button';del.className='workflow-secondary';del.textContent='Удалить черновик';del.onclick=()=>{try{localStorage.removeItem(key);renderSaved();feedback.textContent='Черновик удалён.'}catch{feedback.textContent='Не удалось удалить черновик.'}};saved.append(del);}catch{}}form.addEventListener('submit',e=>{e.preventDefault();try{const current=readCart();if(!current.length){feedback.textContent='Корзина пуста.';return;}localStorage.setItem(key,JSON.stringify({id:'HM-DRAFT-'+Date.now(),items:current,delivery:root.querySelector('#checkout-delivery').value,status:'local-draft'}));renderSaved();feedback.textContent='Черновик сохранён в этом браузере. Ничего не отправлено.';}catch{feedback.textContent='Не удалось сохранить черновик.'}});renderSaved();if(new URLSearchParams(location.search).get('checkout')==='1'){openTab('orders');root.scrollIntoView({block:'start'});}})();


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
 function read(){
  try{
   const items=JSON.parse(localStorage.getItem(key)||'[]');
   return Array.isArray(items)?items.filter(x=>x&&window.HUGGE_PRODUCTS?.[x.id]&&routes[x.id]&&['1','2','3'].includes(String(x.model))):[];
  }catch{return []}
 }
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
   label.textContent=product.title+' '+modelName;
   link.append(image,label);
   preview.append(link);
  });
 }
 window.addEventListener('storage',event=>{if(event.key===key)render()});
 window.addEventListener('pageshow',render);
 render();
})();