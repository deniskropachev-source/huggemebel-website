(() => {
  const storageKey = 'hm-cart-v1';
  const BASE_PRICE = 10000;
  const formatPrice = value => new Intl.NumberFormat('ru-RU').format(value) + ' ₽';
  const validPrice = price => typeof price === 'number' && Number.isFinite(price) && price >= 0 && price <= Number.MAX_SAFE_INTEGER;
  const validAmount = (price, quantity) => Number.isSafeInteger(quantity) && quantity > 0 && Number.isFinite(price * quantity) && price * quantity <= Number.MAX_SAFE_INTEGER;
  const itemKey = item => JSON.stringify([item.sku,item.category,item.model,item.purpose,item.custom,item.width,item.depth,item.height,item.fabric,item.price,item.configurationKey||null]);
  const normalizeItem = value => {
    if (!value || typeof value.title !== 'string' || !value.title.trim()) return null;
    const price = validPrice(value.price) ? value.price : BASE_PRICE;
    if (!validAmount(price, value.quantity)) return null;
    const custom = value.custom === true;
    const item = {...value, price, custom, model:String(value.model ?? ''), purpose:typeof value.purpose === 'string' && value.purpose.trim() ? value.purpose : 'Для дома',
      width:Number.isFinite(value.width)&&value.width>0?value.width:null, depth:Number.isFinite(value.depth)&&value.depth>0?value.depth:null, height:Number.isFinite(value.height)&&value.height>0?value.height:null, fabric:typeof value.fabric === 'string' ? value.fabric : null};
    let configuration=value.configuration;
    if(typeof configuration==='string'){try{configuration=JSON.parse(configuration);}catch{configuration=null;}}
    if(configuration&&typeof configuration==='object'&&!Array.isArray(configuration)&&configuration.product?.id==='HM-NORD'){
      const d=configuration.dimensions||{},u=configuration.upholstery||{},m=configuration.modules||{};
      const validHex=typeof u.color==='string'&&/^#[0-9a-f]{6}$/i.test(u.color);
      item.configuration={product:{id:'HM-NORD',name:String(configuration.product.name||'Nord').slice(0,80)},dimensions:{width:Number.isFinite(d.width)?d.width:null,depth:Number.isFinite(d.depth)?d.depth:null,height:Number.isFinite(d.height)?d.height:null},upholstery:{name:String(u.name||'').slice(0,80),material:String(u.material||'').slice(0,80),color:validHex?u.color:null},modules:{back:String(m.back||'').slice(0,100),arms:String(m.arms||'').slice(0,100),seat:String(m.seat||'').slice(0,100),supports:String(m.supports||'').slice(0,100),supportHeight:String(m.supportHeight??'').slice(0,30)}};
      const preview=typeof value.previewImage==="string"&&value.previewImage.startsWith("data:image/jpeg;base64,")&&value.previewImage.length<2500000?value.previewImage:null;
      item.previewImage=preview;
      item.configuration.previewImage=preview;
      const {previewImage: ignoredPreview, ...configurationIdentity}=item.configuration;
      item.configurationKey=JSON.stringify(configurationIdentity);
    }else{item.configuration=null;item.configurationKey=null;}
    item.key = itemKey(item);
    return item;
  };
  const normalize = values => {
    if (!Array.isArray(values)) return [];
    const items = new Map();
    let total = 0, count = 0;
    for (const value of values) {
      const item = normalizeItem(value);
      if (!item || !Number.isSafeInteger(count+item.quantity) || total+item.price*item.quantity > Number.MAX_SAFE_INTEGER) continue;
      const existing = items.get(item.key);
      if (existing && !validAmount(item.price,existing.quantity+item.quantity)) continue;
      if (existing) existing.quantity += item.quantity;
      else items.set(item.key,item);
      total += item.price*item.quantity; count += item.quantity;
    }
    return [...items.values()];
  };
  const read = () => {
    try { return normalize(JSON.parse(localStorage.getItem(storageKey) || '[]')); }
    catch { return []; }
  };
  const total = items => items.reduce((sum,item) => sum + item.price*item.quantity,0);
  const count = items => items.reduce((sum,item) => sum + item.quantity,0);
  const updateCartCount = () => {
    const quantity = count(read());
    document.querySelectorAll('.nav-cart').forEach(link => {
      const icon = link.querySelector('.header-action-icon');
      if (!icon) return;
      let badge = icon.querySelector('.cart-count');
      if (!badge) {
        badge = document.createElement('span');
        badge.className = 'cart-count';
        badge.setAttribute('aria-hidden','true');
        icon.append(badge);
      }
      badge.textContent = String(quantity);
      badge.hidden = quantity === 0;
      link.setAttribute('aria-label',quantity ? 'Корзина, товаров: ' + quantity : 'Корзина');
    });
  };
  const save = items => {
    localStorage.setItem(storageKey,JSON.stringify(items));
    window.dispatchEvent(new Event('hm:cart-changed'));
  };
  const checkTotals = items => {
    if (!Number.isSafeInteger(count(items)) || !Number.isFinite(total(items)) || total(items)>Number.MAX_SAFE_INTEGER) throw Error('Слишком большое количество');
  };
  window.HMCart = {
    read,normalize,total,formatPrice,
    add(value) {
      const item = normalizeItem(value);
      if (!item) throw Error('Недопустимые данные товара');
      const items = read();
      const old = items.find(x => x.key === item.key);
      if (old) {
        if (!validAmount(old.price,old.quantity+item.quantity)) throw Error('Слишком большое количество');
        old.quantity += item.quantity;
        old.title = item.title;
      } else items.push(item);
      checkTotals(items);
      save(items);
    },
    setQuantity(key,quantity) {
      const items = read();
      const item = items.find(x => x.key === key);
      if (!item || !validAmount(item.price,quantity)) throw Error('Недопустимое количество');
      item.quantity = quantity;
      checkTotals(items);
      save(items);
    },
    remove(key) { save(read().filter(item => item.key !== key)); }
  };
  const siteRoot = location.pathname.startsWith('/huggemebel-website/') ? '/huggemebel-website/' : '/';
  const href = path => new URL(path,new URL(siteRoot,location.origin)).href;
  document.querySelectorAll('.nav-actions, .catalog-nav-actions').forEach(n => {
    if (n.querySelector('.nav-cart')) return;
    const a = document.createElement('a');
    a.className = 'nav-account nav-cart';
    a.href = href('cart.html');
    a.innerHTML = '<span class="header-action-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 1.9-1.4L21 8H6"></path><circle cx="10" cy="20" r="1"></circle><circle cx="18" cy="20" r="1"></circle></svg><span class="cart-count" hidden aria-hidden="true"></span></span><span>Корзина</span>';
    const config = n.querySelector('.nav-config-cta');
    if (config) n.insertBefore(a,config); else n.append(a);
  });
  const root = document.getElementById('cart-root');
  const status = document.getElementById('cart-status');
  const message = text => {if(status)status.textContent=text;};
  function render() {
    if (!root) return;
    const items = read();
    root.replaceChildren();
    items.forEach(x => {
      const row = document.createElement('article'); row.className='cart-item';
      const info = document.createElement('div'); info.className='cart-item-info';
      const photo=document.createElement('div');photo.className='cart-item-photo';if(typeof x.previewImage==='string'&&x.previewImage.startsWith('data:image/jpeg;base64,')&&x.previewImage.length<2500000){const img=document.createElement('img');img.src=x.previewImage;img.alt=x.title+' — предварительный просмотр 3D-конфигурации';photo.append(img);}else if(typeof x.image==='string'){try{const u=new URL(x.image,new URL(siteRoot,location.origin));if(u.origin===location.origin){const img=document.createElement('img');img.src=u.href;img.alt=x.title;photo.append(img);}}catch{}}if(!photo.childNodes.length)photo.textContent='Фото модели';
      const title = document.createElement('h2'); title.textContent=x.title; info.append(title);
      const detail = document.createElement('p'); detail.textContent=x.sku+' · '+(x.custom?'Индивидуальная комплектация':'Стандартная комплектация')+(x.fabric?' · '+x.fabric:''); info.append(detail);const dims=document.createElement('p');dims.textContent=[['Ширина',x.width],['Глубина',x.depth],['Высота',x.height]].map(([label,v])=>label+': '+(v?v+' мм':'уточняется')).join(' · ');info.append(dims);
      const price=document.createElement('p'); price.textContent='Цена: '+formatPrice(x.price)+' · Итого: '+formatPrice(x.price*x.quantity); info.append(price);
      if(x.configuration){
        row.classList.add('cart-item-configured');
        const preview=document.createElement('div');preview.className='cart-config-preview';
        const previewTitle=document.createElement('span');previewTitle.textContent='Ваша 3D-комплектация';preview.append(previewTitle);
        if(x.configuration.upholstery.color){const chip=document.createElement('i');chip.className='cart-config-preview-swatch';chip.style.backgroundColor=x.configuration.upholstery.color;chip.setAttribute('aria-label','Цвет обивки '+(x.configuration.upholstery.name||''));preview.append(chip);}
        const previewFabric=document.createElement('strong');previewFabric.textContent=x.configuration.upholstery.name||x.fabric||'Цвет не выбран';preview.append(previewFabric);
        const previewSize=document.createElement('small');const pd=x.configuration.dimensions||{};previewSize.textContent=[pd.width,pd.depth,pd.height].every(Number.isFinite)?pd.width+' × '+pd.depth+' × '+pd.height+' мм':'Габариты уточняются';preview.append(previewSize);
        info.append(preview);
        const cfg=document.createElement('section');cfg.className='cart-config-details';
        const heading=document.createElement('h3');heading.textContent='Комплектация Nord';cfg.append(heading);
        const rows=[['Размеры',[x.configuration.dimensions.width,x.configuration.dimensions.depth,x.configuration.dimensions.height].every(Number.isFinite)?[x.configuration.dimensions.width,x.configuration.dimensions.depth,x.configuration.dimensions.height].join(' × ')+' мм':'Уточняются'],['Обивка',x.configuration.upholstery.name||x.fabric||'Не выбрана'],['Спинка',x.configuration.modules.back||'Не выбрана'],['Боковины',x.configuration.modules.arms||'Не выбраны'],['Сиденье',x.configuration.modules.seat||'Не выбрано'],['Опоры',x.configuration.modules.supports||'Не выбраны'],['Высота опор',x.configuration.modules.supportHeight||'Не указана']];
        rows.forEach(([label,value])=>{const line=document.createElement('p');const strong=document.createElement('strong');strong.textContent=label+': ';line.append(strong,document.createTextNode(value));cfg.append(line);});
        if(x.configuration.upholstery.color){const swatch=document.createElement('span');swatch.className='cart-config-color';swatch.style.backgroundColor=x.configuration.upholstery.color;swatch.setAttribute('aria-label','Цвет обивки '+x.configuration.upholstery.name);cfg.append(swatch);}
        info.append(cfg);
      }
      const purpose=document.createElement('p'); purpose.textContent='Назначение: '+x.purpose;info.append(purpose);
      const label=document.createElement('label');label.className='cart-quantity';label.textContent='Количество ';
      const input=document.createElement('input');input.type='number';input.min='1';input.step='1';input.value=x.quantity;
      input.setAttribute('aria-label','Количество: '+x.title);
      input.onchange=()=>{
        try {
          if(!input.checkValidity())throw Error('Количество должно быть целым положительным числом.');
          window.HMCart.setQuantity(x.key,Number(input.value));
          message('Количество обновлено.');
        } catch {input.value=x.quantity;message('Не удалось изменить количество. Проверьте значение или настройки браузера.');}
      };
      label.append(input);
      const del=document.createElement('button');del.type='button';del.textContent='Удалить';
      del.onclick=()=>{try{window.HMCart.remove(x.key);message('Товар удалён.');}catch{message('Не удалось удалить товар.');}};
      if(x.configuration){
        const edit=document.createElement('a');edit.className='button button-outline cart-edit-config';edit.textContent='Изменить в 3D-конструкторе';
        const c=x.configuration,d=c.dimensions||{},u=c.upholstery||{};
        const m=c.modules||{};const query=new URLSearchParams({source:'huggemebel',category:'sofa-straight',model:'1',widthMm:String(d.width||2000),depthMm:String(d.depth||800),fabricName:u.name||'',fabricType:u.material||'',fabricColor:u.color||'',back:m.back||'',arms:m.arms||'',seat:m.seat||'',supports:m.supports||'',supportHeight:m.supportHeight||''});
        edit.href='https://deniskropachev-source.github.io/soft-furniture-3d-configurator/?'+query.toString();
        edit.target='_blank';edit.rel='noopener';
        info.append(edit);
      }
      row.append(photo,info,label,del);root.append(row);
    });
    const panel=document.createElement('div');panel.className='cart-summary-panel';root.append(panel);const summary=document.createElement('p');summary.className='cart-summary';
    summary.textContent=items.length?'Итого: '+formatPrice(total(items)):'Корзина пока пуста';panel.append(summary);
    if(items.length){
      const link=document.createElement('a');link.className='button button-dark';link.textContent='Оформить черновик заказа';link.href=href('account.html?checkout=1');panel.append(link);
    }
  }
  const refresh=()=>{updateCartCount();render();};
  window.addEventListener('hm:cart-changed',refresh);
  window.addEventListener('storage',event=>{if(event.key===storageKey||event.key===null)refresh();});
  window.addEventListener('pageshow',refresh);
  refresh();
})();
