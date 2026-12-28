const searchField=document.getElementById('site-search-input');
const filterButtons=[...document.querySelectorAll('.filter-chip')];
const tiles=[...document.querySelectorAll('.catalog-tile')];
const empty=document.getElementById('catalog-empty');
const resultCount=document.getElementById('catalog-result-count');
let activeFilter='all';
const catalogParams=new URLSearchParams(location.search);
const allowedFilters=new Set(filterButtons.map(button=>button.dataset.filter));
const requestedFilter=catalogParams.get('category');
if(allowedFilters.has(requestedFilter))activeFilter=requestedFilter;
function syncFilters(){filterButtons.forEach(button=>{const active=button.dataset.filter===activeFilter;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});}
function syncUrl(){const url=new URL(location.href);const q=searchField?.value.trim();if(q)url.searchParams.set('q',q);else url.searchParams.delete('q');if(activeFilter==='all')url.searchParams.delete('category');else url.searchParams.set('category',activeFilter);history.replaceState(history.state,'',url);}

const searchTerms={
 sofa:'диван диваны прямой прямые угловой угловые мягкая мебель ресторан рестораны кафе бар отель отели гостиница гостиницы лаунж lounge lobby лобби зона ожидания зона отдыха',
 armchair:'кресло кресла мягкое посадка ресторан рестораны кафе отель отели гостиница гостиницы лаунж зона отдыха зона ожидания',
 banquette:'банкетка банкетки ресторан рестораны кафе отель гостиница посадка ресторанная booth встроенная диванная зона',
 pouf:'пуф пуфы пуфик пуфики зона отдыха лаунж кафе отель гостиница дополнительное место',
 modular:'модульный модульные модуль диван диваны конфигурация секционный ресторан отель лаунж общественное пространство'
};
const normalize=value=>value.toLocaleLowerCase('ru').replace(/ё/g,'е').replace(/[^a-zа-я0-9\s-]/gi,' ').replace(/\s+/g,' ').trim();
function filterCatalog(){
 const q=normalize(searchField?.value||'');
 const words=q.split(' ').filter(word=>word&&!['для','и','в','на','по','с','из','под'].includes(word));
 let visible=0;
 tiles.forEach(tile=>{
  const category=tile.dataset.category||'';
  const text=normalize(tile.textContent+' '+(tile.dataset.search||'')+' '+(searchTerms[category]||''));
  const categoryMatch=activeFilter==='all'||category===activeFilter;
  const textMatch=!words.length||words.every(word=>text.includes(word));
  const show=categoryMatch&&textMatch;
  tile.hidden=!show;
  if(show)visible++;
 });
 if(empty)empty.hidden=visible!==0;
 if(resultCount)resultCount.textContent=q||activeFilter!=='all'?'Найдено категорий: '+visible:'В каталоге: '+visible+' направлений';
}
filterButtons.forEach(button=>button.addEventListener('click',()=>{
 activeFilter=button.dataset.filter;
 syncFilters();
 syncUrl();
 filterCatalog();
}));
searchField?.addEventListener('input',()=>{filterCatalog();syncUrl();});
searchField?.closest('form')?.addEventListener('submit',event=>{event.preventDefault();filterCatalog();syncUrl();});
const initialQuery=catalogParams.get('q');
if(searchField&&initialQuery)searchField.value=initialQuery;
syncFilters();filterCatalog();


document.querySelectorAll('.catalog-favorite').forEach(button=>{
 button.addEventListener('click',()=>{
  const active=button.getAttribute('aria-pressed')==='true';
  button.setAttribute('aria-pressed',String(!active));
  const title=button.closest('.catalog-tile')?.querySelector('h2')?.textContent?.trim()||'модель';
  button.setAttribute('aria-label',(!active?'Убрать':'Добавить')+' «'+title+'» '+(!active?'из':'в')+' избранного');
 });
});
