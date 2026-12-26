(()=> {
 const KEY='huggemebel-cart-v1',itemsRoot=document.getElementById('cart-items'),countNode=document.getElementById('cart-count');
 const read=()=>{try{const v=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(v)?v:[]}catch(_){return[]}};
 const write=items=>{localStorage.setItem(KEY,JSON.stringify(items));render()};
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const packageNames={economy:'Эконом',standard:'Стандарт',comfort:'Комфорт'};
 function render(){
  const items=read(),qty=items.reduce((n,x)=>n+(Number(x.quantity)||1),0);
  if(countNode)countNode.textContent=String(qty);
  if(!items.length){itemsRoot.innerHTML='<div class="cart-empty"><h2>Корзина пока пуста</h2><p>Добавьте изделие из каталога, чтобы сохранить его размеры и пожелания.</p><a class="button button-primary" href="catalog.html">Перейти в каталог ↗</a></div>';return;}
  itemsRoot.innerHTML=items.map((x,i)=>'<article class="cart-item"><div class="cart-item-main"><div><span class="cart-sku">'+esc(x.sku)+'</span><h3>'+esc(x.title)+'</h3><p>'+esc(x.category)+'</p></div><button class="cart-remove" type="button" data-remove="'+i+'" aria-label="Удалить '+esc(x.title)+'">Удалить</button></div><dl><div><dt>Размеры, мм</dt><dd>'+esc([x.width||'—',x.depth||'—',x.height||'—'].join(' × '))+'</dd></div><div><dt>Количество</dt><dd><input class="cart-quantity" data-quantity="'+i+'" type="number" min="1" max="999" step="1" value="'+esc(x.quantity||1)+'" aria-label="Количество '+esc(x.title)+'"></dd></div><div><dt>Бюджет</dt><dd>'+esc(packageNames[x.budget]||'Не выбран')+'</dd></div><div><dt>Обивка</dt><dd>'+esc(x.fabric||'Не выбрана')+'</dd></div></dl>'+(x.config?'<p class="cart-config-note">Приложена демонстрационная 3D-конфигурация: '+esc(x.config.product?.name||'модель')+'. Требует проверки.</p>':'')+'<p class="cart-price">Цена: <b>по расчёту</b></p></article>').join('');
  itemsRoot.querySelectorAll('[data-remove]').forEach(b=>b.addEventListener('click',()=>{const a=read();a.splice(Number(b.dataset.remove),1);write(a)}));
  itemsRoot.querySelectorAll('[data-quantity]').forEach(el=>el.addEventListener('change',()=>{const n=Math.max(1,Math.min(999,Math.floor(Number(el.value)||1))),a=read();a[Number(el.dataset.quantity)].quantity=n;write(a)}));
 }
 const form=document.getElementById('checkout-form');
 form?.addEventListener('submit',e=>{
  e.preventDefault();if(!form.reportValidity())return;
  const items=read();if(!items.length){alert('Добавьте хотя бы одно изделие в корзину.');return;}
  const fd=new FormData(form),name=String(fd.get('name')||''),phone=String(fd.get('phone')||''),email=String(fd.get('email')||''),comment=String(fd.get('comment')||'');
  const lines=items.map((x,i)=>(i+1)+'. '+x.title+' ('+x.sku+')\nРазмеры: '+[x.width||'не заданы',x.depth||'не заданы',x.height||'не заданы'].join(' × ')+' мм; количество: '+(x.quantity||1)+'\nБюджет: '+(packageNames[x.budget]||'не выбран')+'; обивка: '+(x.fabric||'не выбрана')+'\n3D-конфигурация: '+(x.config?JSON.stringify(x.config):'не приложена')).join('\n\n');
  const body='ЗАПРОС НА РАСЧЁТ HUGGEMEBEL\n\nКлиент: '+name+'\nТелефон: '+phone+'\nEmail: '+email+'\n\nСостав запроса:\n'+lines+'\n\nКомментарий: '+comment+'\n\nПрошу подтвердить возможность изготовления, стоимость и срок.';
  const href='mailto:info@huggemebel.ru?subject='+encodeURIComponent('Запрос на расчёт — HuggeMebel')+'&body='+encodeURIComponent(body);
  const a=document.createElement('a');a.href=href;a.click();
  const notice=document.createElement('p');notice.className='cart-send-notice';notice.textContent='Открылось почтовое приложение с подготовленным запросом. Проверьте письмо и нажмите «Отправить». Корзина сохранена до подтверждения отправки.';form.appendChild(notice);
 });
 render();
})();