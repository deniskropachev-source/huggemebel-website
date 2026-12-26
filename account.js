const tabs=[...document.querySelectorAll('.account-tab')];const panels=[...document.querySelectorAll('.account-panel')];function openTab(name){tabs.forEach(t=>t.classList.toggle('active',t.dataset.tab===name));panels.forEach(p=>p.classList.toggle('active',p.id==='panel-'+name));}tabs.forEach(t=>t.addEventListener('click',()=>openTab(t.dataset.tab)));document.querySelectorAll('[data-open-tab]').forEach(b=>b.addEventListener('click',event=>{event.preventDefault();openTab(b.dataset.openTab);}));

const roleButtons=[...document.querySelectorAll('.account-role')];
const roleTitle=document.getElementById('role-workspace-title');
const roleDescription=document.getElementById('role-workspace-description');
const roleLinks=document.getElementById('role-workspace-links');
const roleContent={
 buyer:{
  title:'Покупки и персональные подборки',
  description:'Сохраняйте понравившиеся модели, конфигурации и следите за заказами в одном месте.',
  links:[['Избранное и каталог','catalog.html'],['Подбор обивки','materials.html'],['Сохранённые конфигурации','catalog.html']]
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
