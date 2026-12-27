(() => {
  const root=document.getElementById('comparison');
  if(!root)return;
  const store=window.HMCompare;
  const controls=document.getElementById('compare-controls');
  const count=document.getElementById('compare-selection-count');
  const differences=document.getElementById('compare-differences');
  const clear=document.getElementById('compare-clear');
  const feedback=document.getElementById('compare-status');
  const routes={'sofa-straight':'divany','sofa-corner':'uglovye-divany',armchair:'kresla',pouf:'pufy',modular:'modulnye-divany',banquette:'banketki'};
  const modelUrl=(id,model)=>routes[id]+'/'+(id==='sofa-straight'?['nord','luna','home-01'][Number(model)-1]:String(model).padStart(2,'0'))+'/';
  const modelTitle=(p,id,model)=>id==='sofa-straight'&&model==='1'?'Nord':p.title+' '+(id==='sofa-straight'?['Nord','Luna','для дома']:['01','02','для дома'])[Number(model)-1];
  const price=p=>typeof p.price==='number'&&Number.isFinite(p.price)?'от '+new Intl.NumberFormat('ru-RU').format(p.price)+' ₽':'Уточняется';
  const known=value=>value!==null&&value!==undefined&&String(value).trim()!=='';
  const valueText=(value,hasField)=>hasField?(known(value)?String(value):'Уточняется'):'—';
  const make=(tag,cls,text)=>{
    const el=document.createElement(tag);
    if(cls)el.className=cls;
    if(text!==undefined)el.textContent=text;
    return el;
  };
  function render(){
    const models=store.read().filter(x=>Object.hasOwn(window.HUGGE_PRODUCTS,x.id)).map(x=>{
      const p=window.HUGGE_PRODUCTS[x.id],sku=p.sku+'-'+x.model;
      return {...x,p,sku,title:modelTitle(p,x.id,x.model),url:modelUrl(x.id,x.model),specs:window.HUGGE_MODEL_SPECS?.[sku]||{}};
    });
    count.textContent='Выбрано '+models.length+' из '+store.limit;
    controls.hidden=models.length===0;
    differences.disabled=models.length<2;
    if(differences.disabled)differences.checked=false;
    root.replaceChildren();
    if(!models.length){
      const empty=make('div','compare-empty');
      empty.append(make('h2','','Нет моделей для сравнения'),make('p','','Откройте карточку товара и нажмите «Добавить к сравнению». Можно выбрать до трёх моделей.'));
      const link=make('a','button button-dark','Перейти в каталог');link.href='catalog.html';
      empty.append(link);root.append(empty);
      return;
    }
    const table=make('table','compare-table');
    table.setAttribute('data-model-count',String(models.length));
    const caption=make('caption','sr-only','Сравнение базовых моделей мягкой мебели');table.append(caption);
    const head=table.createTHead().insertRow();
    const th=make('th','compare-label','Характеристика');th.scope='col';head.append(th);
    models.forEach(model=>{
      const col=make('th','compare-model-heading');col.scope='col';
      const link=make('a','compare-model-link',model.title);link.href=model.url;
      const sku=make('small','compare-model-sku',model.sku);
      const remove=make('button','compare-remove','Удалить');remove.type='button';
      remove.setAttribute('aria-label','Удалить из сравнения: '+model.title);
      remove.addEventListener('click',()=>{
        try{store.remove(model.id,model.model);feedback.textContent='Модель удалена.';}
        catch{feedback.textContent='Не удалось обновить список.';}
      });
      col.append(link,sku,remove);head.append(col);
    });
    const body=table.createTBody();
    function row(label,values,raw=values){
      // Preserve known distinctions; unknown values never count as measured differences.
      if(differences.checked){
        const distinct=new Set(raw.filter(known).map(String));
        if(distinct.size<2)return false;
      }
      const tr=body.insertRow(),h=make('th','compare-label',label);h.scope='row';tr.append(h);
      values.forEach(v=>tr.insertCell().textContent=v);
      return true;
    }
    let visible=0;
    visible+=Number(row('Категория',models.map(m=>m.p.category)));
    visible+=Number(row('Базовая цена',models.map(m=>price(m.p)),models.map(m=>m.p.price)));
    for(const k of new Set(models.flatMap(m=>Object.keys(m.specs)))){
      visible+=Number(row(k,models.map(m=>valueText(m.specs[k],Object.hasOwn(m.specs,k))),models.map(m=>m.specs[k])));
    }
    if(!visible){
      const tr=body.insertRow(),td=tr.insertCell();td.colSpan=models.length+1;td.textContent='Нет подтверждённых различий по заполненным характеристикам. Снимите фильтр, чтобы увидеть все данные, включая уточняемые.';
    }
    root.append(table);
  }
  differences.addEventListener('change',render);
  clear.addEventListener('click',()=>{try{store.clear();feedback.textContent='Список сравнения очищен.';}catch{feedback.textContent='Не удалось очистить список.';}});
  window.addEventListener('hm:compare-changed',render);
  window.addEventListener('storage',event=>{if(event.key==='hm-compare-v1'||event.key===null)render();});
  window.addEventListener('pageshow',render);
  render();
})();
