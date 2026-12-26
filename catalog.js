const searchField=document.getElementById('site-search-input');
const filterButtons=[...document.querySelectorAll('.filter-chip')];
const tiles=[...document.querySelectorAll('.catalog-tile')];
const empty=document.getElementById('catalog-empty');
const resultCount=document.getElementById('catalog-result-count');
let activeFilter='all';
const searchTerms={
 'sofa-straight':'диван диваны nord luna прямой прямые двухместный мягкая мебель недорогой недорогие от производителя ресторан рестораны кафе отель отели гостиница гостиницы лаунж зона ожидания зона отдыха',
 'sofa-corner':'диван диваны угловой угловые недорогой недорогие от производителя ресторан рестораны кафе отель отели гостиница гостиницы лаунж зона ожидания зона отдыха',
 armchair:'кресло кресла forma sfera округлое мягкое посадка ресторан рестораны кафе отель отели гостиница гостиницы лаунж зона отдыха зона ожидания',
 banquette:'банкетка банкетки arc плавная спинка ресторан рестораны кафе отель гостиница посадка ресторанная booth встроенная диванная зона',
 pouf:'пуф пуфы round cube кубический пуфик пуфики зона отдыха лаунж кафе отель гостиница дополнительное место',
 modular:'модульный модульные link система модуль диван диваны конфигурация секционный ресторан отель лаунж общественное пространство'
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
 if(resultCount)resultCount.textContent=q||activeFilter!=='all'?'Найдено изделий: '+visible:'В каталоге: '+visible+' направлений';
}
filterButtons.forEach(button=>button.addEventListener('click',()=>{
 activeFilter=button.dataset.filter;
 filterButtons.forEach(item=>item.classList.toggle('active',item===button));
 filterCatalog();
}));
searchField?.addEventListener('input',filterCatalog);
const catalogParams=new URLSearchParams(window.location.search);
const initialQuery=catalogParams.get('q');
if(searchField&&initialQuery){searchField.value=initialQuery;filterCatalog();}else{filterCatalog();}
const aliases={'диван':'sofa-straight','диваны':'sofa-straight','прямые диваны':'sofa-straight','угловые диваны':'sofa-corner','прямой диван':'sofa-straight','угловой диван':'sofa-corner','кресло':'armchair','кресла':'armchair','банкетка':'banquette','банкетки':'banquette','пуф':'pouf','пуфы':'pouf','модульные диваны':'modular','модульный':'modular'};
if(searchField)searchField.addEventListener('change',()=>{
 const category=aliases[normalize(searchField.value)];
 if(category){activeFilter=category;filterButtons.forEach(button=>button.classList.toggle('active',button.dataset.filter===category));}
 filterCatalog();
});
