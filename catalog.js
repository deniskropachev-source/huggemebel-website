const searchField=document.getElementById('catalog-search');
const filterButtons=[...document.querySelectorAll('.filter-chip')];
const tiles=[...document.querySelectorAll('.catalog-tile')];
const empty=document.getElementById('catalog-empty');
let activeFilter='all';
function filterCatalog(){const q=(searchField?.value||'').trim().toLocaleLowerCase('ru');let visible=0;tiles.forEach(tile=>{const categoryMatch=activeFilter==='all'||tile.dataset.category===activeFilter;const textMatch=tile.textContent.toLocaleLowerCase('ru').includes(q);const show=categoryMatch&&textMatch;tile.hidden=!show;if(show)visible++;});if(empty)empty.hidden=visible!==0;}
filterButtons.forEach(button=>button.addEventListener('click',()=>{activeFilter=button.dataset.filter;filterButtons.forEach(item=>item.classList.toggle('active',item===button));filterCatalog();}));
searchField?.addEventListener('input',filterCatalog);
const catalogParams=new URLSearchParams(window.location.search);
const initialQuery=catalogParams.get("q");
if(searchField && initialQuery){searchField.value=initialQuery;filterCatalog();}
