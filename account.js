const tabs=[...document.querySelectorAll('.account-tab')];const panels=[...document.querySelectorAll('.account-panel')];function openTab(name){tabs.forEach(t=>t.classList.toggle('active',t.dataset.tab===name));panels.forEach(p=>p.classList.toggle('active',p.id==='panel-'+name));}tabs.forEach(t=>t.addEventListener('click',()=>openTab(t.dataset.tab)));document.querySelectorAll('[data-open-tab]').forEach(b=>b.addEventListener('click',()=>openTab(b.dataset.openTab)));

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
