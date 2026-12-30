(()=> {
 const root=document.getElementById('favorites-root');
 const routes={
  "sofa-straight":"divany",
  "sofa-corner":"uglovye-divany",
  "armchair":"kresla",
  "pouf":"pufy",
  "modular":"modulnye-divany",
  "banquette":"banketki"
 };
 const names={
  "sofa-straight":["Fjord","Skagen","для дома"],
  "sofa-corner":["01","02","для дома"],
  "armchair":["01","02","для дома"],
  "pouf":["01","02","для дома"],
  "modular":["01","02","для дома"],
  "banquette":["01","02","для дома"]
 };
 const read=()=>window.HMFavorites.read().filter(x=>window.HUGGE_PRODUCTS?.[x.id]&&routes[x.id]);
 const modelUrl=x=>routes[x.id]+'/'+(x.id==='sofa-straight'?['nord','luna','home-01'][Number(x.model)-1]:String(x.model).padStart(2,'0'))+'/';
 const modelImage=x=>{
  if(x.id==='sofa-straight'&&String(x.model)==='1')return 'images/nord/nord-interior.webp';
  return window.HUGGE_PRODUCTS[x.id].image;
 };
 const make=(tag,cls,text)=>{
  const el=document.createElement(tag);
  if(cls)el.className=cls;
  if(text!==undefined)el.textContent=text;
  return el;
 };
 function render(){
  if(!root)return;
  const items=read();
  root.replaceChildren();
  if(!items.length){
   const empty=make('div','favorites-empty');
   empty.append(make('h2','','Пока нет избранных моделей'),make('p','','Добавляйте понравившиеся товары с помощью кнопки «В избранное» в карточке товара.'));
   const link=make('a','button button-dark','Перейти в каталог');
   link.href='catalog.html';
   empty.append(link);
   root.append(empty);
   return;
  }
  items.forEach((x,index)=>{
   const p=window.HUGGE_PRODUCTS[x.id];
   const modelName=names[x.id][Number(x.model)-1]||String(x.model);
   const title=x.id==='sofa-straight'&&x.model==='1'?'Fjord':p.title+' '+modelName;
   const sku=p.sku+'-'+x.model;
   const card=make('article','favorite-card');
   const imageLink=make('a','favorite-card-image');
   imageLink.href=modelUrl(x);
   const img=make('img');
   img.src=modelImage(x);
   img.alt=title;
   img.loading='lazy';
   imageLink.append(img);
   const content=make('div','favorite-card-content');
   content.append(make('p','favorite-card-category',p.category),make('h2','',title),make('p','favorite-card-price','от '+new Intl.NumberFormat('ru-RU').format(p.price)+' ₽'));
   const actions=make('div','favorite-card-actions');
   const open=make('a','button button-dark','Открыть модель');
   open.href=modelUrl(x);
   const remove=make('button','favorite-remove','Убрать из избранного');
   remove.type='button';
   remove.addEventListener('click',()=>{
    try{
     window.HMFavorites.remove(x.id,x.model);
    }catch{card.querySelector('[role=status]').textContent='Не удалось обновить список.'}
   });
   const add=make('button','favorite-add','В корзину');
   add.type='button';
   const status=make('p','favorite-status','');
   status.setAttribute('role','status');
   add.addEventListener('click',()=>{
    try{
     window.HMCart.add({title,sku,price:p.price,category:x.id,model:String(x.model),purpose:'Для дома',custom:false,quantity:1,width:null,depth:null,fabric:null});
     status.textContent='Добавлено в корзину.';
    }catch{status.textContent='Не удалось добавить товар в корзину.'}
   });
   actions.append(open,add,remove);
   content.append(actions,status);
   card.append(imageLink,content);
   root.append(card);
  });
 }
 window.addEventListener('hm:favorites-changed',render);
 window.addEventListener('storage',event=>{if(event.key==='hm-favorites-models-v1'||event.key===null)render();});
 window.addEventListener('pageshow',render);
 render();
})();
