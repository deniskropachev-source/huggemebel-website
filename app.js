const siteBasePath = window.location.pathname.startsWith('/huggemebel-website/') ? '/huggemebel-website/' : '/';
const siteBase = new URL(siteBasePath, window.location.origin);
const siteHref = path => new URL(String(path).replace(/^(?:\.\.\/)+/, ''), siteBase).href;
const homeConstructorIcon = '<svg class="product-constructor-icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="none" stroke="#fff" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="m9.5 2.8 7 4v7l-7 4-7-4v-7l7-4Z"/><path d="m9.5 9.8 7-3M9.5 9.8v8M9.5 9.8l-7-3"/><path d="M14 12.2v8.2l2.1-2.1 1.8 3.1 1.5-.9-1.8-3.1h3.1L14 12.2Z" fill="#fff" stroke="#fff" stroke-width="1" stroke-linejoin="round"/></svg>';

/* Render one shared header on every public page. */
(() => {
  const header = document.querySelector('.header');
  if (!header) return;
  header.innerHTML =
    '<div class="container header-inner">' +
      '<div class="header-utility" aria-label="Ссылки и контакты">' +
        '<a href="' + siteHref("designers-architects.html") + '">Дизайнерам</a>' +
        '<a href="' + siteHref("catalog.html") + '">Покупателям</a>' +
        '<a href="' + siteHref("contacts.html") + '">Контакты</a>' +
        '<a class="nav-phone" href="tel:+79229446670"><span aria-hidden="true">☎ </span>8 922 944-66-70</a>' +
      '</div>' +
      '<div class="header-top">' +
        '<a class="brand" href="' + siteHref("index.html") + '" aria-label="HuggeMebel — главная"><span class="brand-mark">H</span><span>Hugge<span class="brand-light">Mebel</span></span></a>' +
        '<form class="site-search" action="' + siteHref("catalog.html") + '" method="get" role="search">' +
          '<label class="sr-only" for="hm-site-search-input">Поиск по сайту</label>' +
          '<input id="hm-site-search-input" type="search" list="hm-furniture-search-suggestions" name="q" placeholder="Поиск мебели…" aria-label="Поиск по каталогу">' +
          '<button type="submit" aria-label="Найти"><span aria-hidden="true">⌕</span></button>' +
        '</form>' +
        '<div class="nav-actions">' +
          '<a class="nav-account nav-icon-action" href="' + siteHref("account.html") + '" aria-label="Кабинет"><span class="header-action-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5"></circle><path d="M5 20c.7-3.4 3.1-5.2 7-5.2s6.3 1.8 7 5.2"></path></svg></span><span class="header-action-label">Кабинет</span></a>' +
          '<a class="nav-account nav-favorites nav-icon-action" href="' + siteHref("favorites.html") + '" aria-label="Избранное"><span class="header-action-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"></path></svg></span><span class="header-action-label">Избранное</span></a>' +
          '<a class="nav-account nav-cart nav-icon-action" href="' + siteHref("cart.html") + '" aria-label="Корзина"><span class="header-action-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L21 8H6"></path><circle cx="10" cy="20" r="1"></circle><circle cx="18" cy="20" r="1"></circle></svg><span class="cart-count" aria-hidden="true" hidden>0</span></span><span class="header-action-label">Корзина</span></a>' +
          '<a class="nav-config-cta" href="https://deniskropachev-source.github.io/soft-furniture-3d-configurator/?v=60&amp;step=4" target="_blank" rel="noopener">' + homeConstructorIcon + '3D-конструктор</a>' +
        '</div>' +
      '</div>' +
      '<div class="header-bottom">' +
        '<button class="menu-toggle" type="button" aria-label="Открыть меню" aria-expanded="false" aria-controls="main-menu">☰</button>' +
        '<nav class="menu" id="main-menu" aria-label="Основная навигация">' +
          '<a href="' + siteHref("catalog.html") + '">Каталог</a>' +
          '<a href="' + siteHref("divany/") + '">Диваны</a>' +
          '<a href="' + siteHref("kresla/") + '">Кресла</a>' +
          '<a href="' + siteHref("pufy/") + '">Пуфы</a>' +
          '<a href="' + siteHref("banketki/") + '">Банкетки</a>' +
          '<a href="' + siteHref("mebel-dlya-doma/") + '">Для дома</a>' +
          '<a href="' + siteHref("business-horeca.html") + '">HoReCa</a>' +
          '<a class="menu-custom-order-link" href="' + siteHref("custom-furniture.html") + '">Мебель на заказ</a>' +
          '<a class="menu-promo-link" href="' + siteHref("catalog.html") + '">Акции <span class="menu-promo-icon" aria-hidden="true">%</span></a>' +
          '<a class="nav-config-cta nav-config-mobile" href="https://deniskropachev-source.github.io/soft-furniture-3d-configurator/?v=60&amp;step=4" target="_blank" rel="noopener">' + homeConstructorIcon + '3D-конструктор</a>' +
        '</nav>' +
      '</div>' +
      '<datalist id="hm-furniture-search-suggestions"><option value="Диваны"></option><option value="Прямые диваны"></option><option value="Угловые диваны"></option><option value="Модульные диваны"></option><option value="Кресла"></option><option value="Банкетки"></option><option value="Пуфы"></option><option value="Мебель на заказ"></option><option value="Мебель для отелей"></option><option value="Мебель для ресторанов"></option></datalist>' +
    '</div>';
  document.querySelectorAll('datalist#furniture-search-suggestions').forEach(list => list.remove());
})();
const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');
if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const opened = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(opened));
    toggle.textContent = opened ? '×' : '☰';
  });
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = '☰';
  }));
}


/* Three-level catalogue navigation: Каталог → группа → категория */

/* Keep the 3D configurator at the right edge of the desktop header. */
const desktopHeaderActions = document.querySelector('.header-top .nav-actions, .header-top .catalog-nav-actions');
const isProductCardPage = Boolean(document.querySelector('#product-root'));
if (isProductCardPage) {
  document.querySelector('.header')?.classList.add('product-card-page');
  desktopHeaderActions?.querySelectorAll(':scope > .nav-config-cta').forEach(link => link.remove());
  const headerTop = document.querySelector('.header-top');
  if (headerTop && !headerTop.querySelector('.site-search')) {
    const searchForm = document.createElement('form');
    searchForm.className = 'site-search';
    searchForm.action = siteHref('catalog.html');
    searchForm.method = 'get';
    searchForm.setAttribute('role', 'search');
    searchForm.innerHTML = '<label class="sr-only" for="product-site-search-input">Поиск по сайту</label><input id="product-site-search-input" type="search" list="product-furniture-search-suggestions" name="q" placeholder="Поиск мебели…" aria-label="Поиск по каталогу"><button type="submit" aria-label="Найти"><span aria-hidden="true">⌕</span></button>';
    const suggestions = document.createElement('datalist');
    suggestions.id = 'product-furniture-search-suggestions';
    ['Диваны', 'Прямые диваны', 'Угловые диваны', 'Модульные диваны', 'Кресла', 'Банкетки', 'Пуфы', 'Мебель на заказ', 'Мебель для отелей', 'Мебель для ресторанов'].forEach(value => {
      const option = document.createElement('option');
      option.value = value;
      suggestions.appendChild(option);
    });
    headerTop.insertBefore(searchForm, desktopHeaderActions || null);
    headerTop.appendChild(suggestions);
  }
} else if (desktopHeaderActions && !Array.from(desktopHeaderActions.children).some(child => child.classList.contains('nav-config-cta'))) {
  const configuratorLink = document.createElement('a');
  configuratorLink.className = 'nav-config-cta';
  configuratorLink.href = 'https://deniskropachev-source.github.io/soft-furniture-3d-configurator/?v=60&step=4';
  configuratorLink.target = '_blank';
  configuratorLink.rel = 'noopener';
  configuratorLink.innerHTML = homeConstructorIcon + (homeConstructorIcon ? '3D-конструктор' : '3D-конфигуратор');
  desktopHeaderActions.appendChild(configuratorLink);
}


/* Small-screen search for legacy page headers. Desktop layout is unchanged. */
(() => {
  const headerTop=document.querySelector('.header-top');
  if(!headerTop||headerTop.querySelector('.site-search'))return;
  const search=document.createElement('form');
  search.className='site-search mobile-only-site-search';
  search.action=siteHref('catalog.html');
  search.method='get';
  search.setAttribute('role','search');
  search.innerHTML='<label class="sr-only" for="mobile-site-search-input">Поиск по сайту</label><input id="mobile-site-search-input" type="search" name="q" placeholder="Поиск мебели…" aria-label="Поиск по каталогу"><button type="submit" aria-label="Найти"><span aria-hidden="true">⌕</span></button>';
  headerTop.insertBefore(search,desktopHeaderActions||null);
})();

/* Favorites shortcut in the main header, immediately after the account link and before the cart when present. */
const addFavoritesShortcut = (container, mobile = false) => {
  if (!container || container.querySelector('.nav-favorites, .mobile-favorites-link')) return;
  const link = document.createElement('a');
  link.className = mobile ? 'mobile-favorites-link' : 'nav-account nav-favorites';
  link.href = siteHref('favorites.html');
  link.textContent = 'Избранное';
  const cartLink = Array.from(container.querySelectorAll('a')).find(a =>
    /корзин|cart/i.test((a.textContent || '') + ' ' + a.getAttribute('href'))
  );
  const accountLink = Array.from(container.querySelectorAll('a')).find(a =>
    a.getAttribute('href')?.includes('account.html') || a.textContent.trim() === 'Кабинет'
  );
  const configurator = container.querySelector('.nav-config-cta');
  if (cartLink) container.insertBefore(link, cartLink);
  else if (accountLink?.parentElement === container) accountLink.after(link);
  else if (configurator) container.insertBefore(link, configurator);
  else container.appendChild(link);
};
addFavoritesShortcut(document.querySelector('.header-top .nav-actions, .header-top .catalog-nav-actions'));
// Keep account and favorites only in the utility header, not in the category navigation.
document.querySelectorAll('.header-bottom .menu > .mobile-account-link, .header-bottom .menu > .mobile-favorites-link').forEach(link => link.remove());

const headerIconSvg = {
  account: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5"></circle><path d="M5 20c.7-3.4 3.1-5.2 7-5.2s6.3 1.8 7 5.2"></path></svg>',
  favorites: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"></path></svg>'
};
const decorateHeaderIcon = (link, type) => {
  if (!link || link.querySelector('.header-action-icon')) return;
  const icon = document.createElement('span');
  icon.className = 'header-action-icon';
  icon.innerHTML = headerIconSvg[type];
  link.prepend(icon);
};
const headerNav = document.querySelector('.header-top .nav-actions, .header-top .catalog-nav-actions');
decorateHeaderIcon(headerNav?.querySelector('a[href*="account.html"]'), 'account');
decorateHeaderIcon(headerNav?.querySelector('.nav-favorites'), 'favorites');

/* Browser-local favorites: one model identity shared by header, products and dashboard. */
(() => {
  const key = 'hm-favorites-models-v1';
  const categories = new Set(['sofa-straight','sofa-corner','armchair','pouf','modular','banquette']);
  const normalize = items => {
    if (!Array.isArray(items)) return [];
    const unique = new Map();
    for (const item of items) {
      if (!item || !categories.has(item.id) || !['1','2','3'].includes(String(item.model))) continue;
      const model = String(item.model);
      unique.set(item.id + ':' + model, {id:item.id, model});
    }
    return [...unique.values()];
  };
  const read = () => {
    try { return normalize(JSON.parse(localStorage.getItem(key) || '[]')); }
    catch { return []; }
  };
  const same = (item,id,model) => item.id === id && item.model === String(model);
  const save = items => {
    localStorage.setItem(key, JSON.stringify(normalize(items)));
    window.dispatchEvent(new Event('hm:favorites-changed'));
  };
  window.HMFavorites = {
    read,
    has(id,model) { return read().some(item => same(item,id,model)); },
    toggle(id,model) {
      const items = read();
      const active = items.some(item => same(item,id,model));
      if (!active && (!categories.has(id) || !['1','2','3'].includes(String(model)))) throw Error('Модель не найдена');
      save(active ? items.filter(item => !same(item,id,model)) : [...items,{id,model:String(model)}]);
    },
    remove(id,model) { save(read().filter(item => !same(item,id,model))); }
  };
  const update = () => {
    const count = read().length;
    document.querySelectorAll('.nav-favorites').forEach(link => {
      const icon = link.querySelector('.header-action-icon');
      if (!icon) return;
      let badge = icon.querySelector('.favorites-count');
      if (!badge) {
        badge = document.createElement('span');
        badge.className = 'favorites-count';
        badge.setAttribute('aria-hidden','true');
        icon.append(badge);
      }
      badge.textContent = String(count);
      badge.hidden = count === 0;
      link.setAttribute('aria-label', count ? 'Избранное, сохранено моделей: ' + count : 'Избранное');
    });
  };
  window.addEventListener('hm:favorites-changed', update);
  window.addEventListener('storage', event => { if (event.key === key || event.key === null) update(); });
  window.addEventListener('pageshow', update);
  update();
})();

/* Browser-local model comparison, shared across catalogue and product cards. */
(() => {
  const key='hm-compare-v1', limit=3;
  const categories=new Set(['sofa-straight','sofa-corner','armchair','pouf','modular','banquette']);
  const valid=(id,model)=>categories.has(id)&&['1','2','3'].includes(String(model));
  const same=(item,id,model)=>item.id===id&&item.model===String(model);
  const normalize=items=>{
    if(!Array.isArray(items))return [];
    const unique=new Map();
    for(const x of items){
      if(!x||!valid(x.id,x.model))continue;
      const model=String(x.model),identity=x.id+':'+model;
      if(!unique.has(identity))unique.set(identity,{id:x.id,model});
      if(unique.size===limit)break;
    }
    return [...unique.values()];
  };
  const read=()=>{try{return normalize(JSON.parse(localStorage.getItem(key)||'[]'));}catch{return [];}};
  const save=items=>{
    localStorage.setItem(key,JSON.stringify(normalize(items)));
    window.dispatchEvent(new Event('hm:compare-changed'));
  };
  const refreshLinks=()=>{
    const count=read().length;
    document.querySelectorAll('[data-compare-link]').forEach(link=>{
      link.textContent='Сравнение ('+count+'/'+limit+') ↗';
      link.setAttribute('aria-label','Сравнение: '+count+' из '+limit+' моделей');
    });
  };
  window.HMCompare={
    read,limit,refreshLinks,
    has(id,model){return read().some(x=>same(x,id,model));},
    toggle(id,model){
      if(!valid(id,model))throw Error('Модель не найдена');
      const items=read();
      if(items.some(x=>same(x,id,model))){save(items.filter(x=>!same(x,id,model)));return 'removed';}
      if(items.length>=limit)return 'limit';
      save([...items,{id,model:String(model)}]);
      return 'added';
    },
    remove(id,model){save(read().filter(x=>!same(x,id,model)));},
    clear(){save([]);}
  };
  window.addEventListener('hm:compare-changed',refreshLinks);
  window.addEventListener('storage',event=>{if(event.key===key||event.key===null)refreshLinks();});
  window.addEventListener('pageshow',refreshLinks);
  refreshLinks();
})();

/* Buyers menu: shared links on the utility row and other headers. */
const buyersLink = Array.from(document.querySelectorAll('.header-utility > a, .header-top .nav-actions > a, .header-top .catalog-nav-actions > a'))
  .find(link => link.textContent.trim() === 'Покупателям');
if (buyersLink) {
  const inUtilityRow = Boolean(buyersLink.closest('.header-utility'));
  const makeBuyersMenu = className => {
    const wrapper = document.createElement('div');
    wrapper.className = 'buyers-menu ' + className;
    const trigger = document.createElement('button');
    trigger.className = 'buyers-menu-toggle nav-account';
    trigger.type = 'button';
    trigger.setAttribute('aria-expanded', 'false');
    trigger.innerHTML = 'Покупателям <span aria-hidden="true">⌄</span>';
    const panel = document.createElement('div');
    panel.className = 'buyers-menu-panel';
    panel.innerHTML = '<a href="' + siteHref('delivery.html') + '">Доставка и оплата</a><a href="' + siteHref('reviews.html') + '">Отзывы</a><a href="' + siteHref('materials.html') + '">Материалы и обивки</a><a href="' + siteHref('service.html#warranty') + '">Гарантия</a>';
    panel.id = 'buyers-panel-' + className;
    trigger.setAttribute('aria-controls', panel.id);
    wrapper.append(trigger, panel);
    const setOpen = opened => {
      wrapper.classList.toggle('is-open', opened);
      trigger.setAttribute('aria-expanded', String(opened));
    };
    const canHover = () => window.matchMedia('(min-width: 801px) and (hover: hover)').matches;
    trigger.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      setOpen(canHover() && event.detail > 0 || !wrapper.classList.contains('is-open'));
    });
    wrapper.addEventListener('pointerenter', () => { if (canHover()) setOpen(true); });
    wrapper.addEventListener('pointerleave', () => { if (canHover() && !wrapper.contains(document.activeElement)) setOpen(false); });
    wrapper.addEventListener('focusout', event => {
      if (!wrapper.contains(event.relatedTarget)) setOpen(false);
    });
    wrapper.addEventListener('keydown', event => {
      if (event.key === 'Escape' && wrapper.classList.contains('is-open')) {
        event.preventDefault();
        event.stopPropagation();
        setOpen(false);
        trigger.focus();
      }
    });
    panel.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setOpen(false)));
    document.addEventListener('click', event => {
      if (!wrapper.contains(event.target)) setOpen(false);
    });
    return wrapper;
  };
  buyersLink.replaceWith(makeBuyersMenu(inUtilityRow ? 'buyers-menu-utility' : 'buyers-menu-desktop'));
  if (menu) {
    const mobileMenu = makeBuyersMenu('buyers-menu-mobile');
    const insertBefore = menu.querySelector(':scope > .mobile-account-link') || menu.querySelector(':scope > .nav-config-mobile');
    menu.insertBefore(mobileMenu, insertBefore || null);
  }
}


const catalogueLink = menu && Array.from(menu.querySelectorAll(':scope > a')).find(link => link.textContent.trim() === 'Каталог');
if (catalogueLink) {
  const dropdown = document.createElement('div');
  dropdown.className = 'menu-dropdown';
  dropdown.innerHTML = `
    <div class="menu-dropdown-head">
      <a class="menu-dropdown-main" data-menu-href="catalog.html">Каталог</a>
      <button class="menu-sub-toggle" type="button" aria-label="Открыть категории каталога" aria-expanded="false">⌄</button>
    </div>
    <div class="menu-level menu-level-two">
      <div class="menu-item has-sub"><a data-menu-href="catalog.html?q=диваны">Диваны</a><button type="button" class="menu-sub-toggle" aria-label="Подкатегории диванов" aria-expanded="false">›</button>
        <div class="menu-level menu-level-three"><a data-menu-href="catalog.html?q=диваны">Все диваны</a><a data-menu-href="divany/">Прямые диваны</a><a data-menu-href="uglovye-divany/">Угловые диваны</a><a data-menu-href="modulnye-divany/">Модульные диваны</a></div>
      </div>
      <div class="menu-item has-sub"><a data-menu-href="kresla/">Кресла</a><button type="button" class="menu-sub-toggle" aria-label="Подкатегории кресел" aria-expanded="false">›</button>
        <div class="menu-level menu-level-three"><a data-menu-href="kresla/">Все кресла</a><a data-menu-href="kresla/01/">Модель 01</a><a data-menu-href="kresla/02/">Модель 02</a><a data-menu-href="kresla/03/">Кресло для дома</a></div>
      </div>
      <div class="menu-item has-sub"><a data-menu-href="pufy/">Пуфы</a><button type="button" class="menu-sub-toggle" aria-label="Подкатегории пуфов" aria-expanded="false">›</button>
        <div class="menu-level menu-level-three"><a data-menu-href="pufy/">Все пуфы</a><a data-menu-href="pufy/01/">Модель 01</a><a data-menu-href="pufy/02/">Модель 02</a><a data-menu-href="pufy/03/">Пуф для дома</a></div>
      </div>
      <div class="menu-item has-sub"><a data-menu-href="banketki/">Банкетки</a><button type="button" class="menu-sub-toggle" aria-label="Подкатегории банкеток" aria-expanded="false">›</button>
        <div class="menu-level menu-level-three"><a data-menu-href="banketki/">Все банкетки</a><a data-menu-href="banketki/01/">Модель 01</a><a data-menu-href="banketki/02/">Модель 02</a><a data-menu-href="banketki/03/">Банкетка для дома</a></div>
      </div>
      <a class="menu-all-link" data-menu-href="catalog.html">Весь каталог ↗</a>
    </div>`;
  catalogueLink.replaceWith(dropdown);
  dropdown.querySelectorAll('[data-menu-href]').forEach(link => {
    link.setAttribute('href', siteHref(link.dataset.menuHref));
    link.removeAttribute('data-menu-href');
  });
  dropdown.querySelectorAll('.menu-sub-toggle').forEach(button => button.addEventListener('click', event => {
    event.preventDefault();
    event.stopPropagation();
    const parent = button.closest('.menu-dropdown, .menu-item');
    const opened = !parent.classList.contains('submenu-open');
    const scope = parent.classList.contains('menu-dropdown') ? dropdown : parent.parentElement;
    scope.querySelectorAll(':scope > .menu-item.submenu-open').forEach(item => {
      item.classList.remove('submenu-open');
      const control = item.querySelector(':scope > .menu-sub-toggle');
      if (control) control.setAttribute('aria-expanded', 'false');
    });
    if (parent.classList.contains('menu-dropdown')) {
      dropdown.querySelectorAll('.menu-item.submenu-open').forEach(item => item.classList.remove('submenu-open'));
      dropdown.querySelectorAll('.menu-item .menu-sub-toggle[aria-expanded="true"]').forEach(control => control.setAttribute('aria-expanded', 'false'));
    }
    parent.classList.toggle('submenu-open', opened);
    button.setAttribute('aria-expanded', String(opened));
  }));
  dropdown.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menu.classList.remove('open');
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = '☰';
    }
  }));
  dropdown.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      dropdown.querySelectorAll('.submenu-open').forEach(item => item.classList.remove('submenu-open'));
      dropdown.querySelectorAll('[aria-expanded="true"]').forEach(button => button.setAttribute('aria-expanded', 'false'));
    }
  });
}

// Resolve the remaining local navigation links from the site root on every page.
if (menu) menu.querySelectorAll('a[href]').forEach(link => {
  const href = link.getAttribute('href');
  if (!/^(?:https?:|mailto:|tel:|#)/i.test(href)) link.setAttribute('href', siteHref(href));
});

// Both audience entry points intentionally open the shared catalogue.
if (menu) menu.querySelectorAll('a').forEach(link => {
  const label = link.textContent.trim().replace(/\s+/g, ' ');
  if (label === 'Для дома' || label === 'HoReCa' || label === 'Для HoReCa') link.setAttribute('href', siteHref('catalog.html'));
});

/* Main menu shortcuts and right-aligned promotions link */
if (menu) {
  const saleMenuLink = Array.from(menu.querySelectorAll(':scope > a')).find(link => link.textContent.trim() === 'Акции');
  const audienceStart = Array.from(menu.querySelectorAll(':scope > a')).find(link => /^(?:Для дома|HoReCa|Для HoReCa)$/.test(link.textContent.trim()));
  const categoryShortcuts = [
    { label: 'Диваны', href: 'catalog.html?q=диваны' },
    { label: 'Кресла', href: 'kresla/' },
    { label: 'Пуфы', href: 'pufy/' },
    { label: 'Банкетки', href: 'banketki/' }
  ];
  categoryShortcuts.forEach(item => {
    const alreadyPresent = Array.from(menu.querySelectorAll(':scope > a')).some(link => link.textContent.trim() === item.label);
    if (alreadyPresent) return;
    const link = document.createElement('a');
    link.className = 'menu-category-link';
    link.href = siteHref(item.href);
    link.textContent = item.label;
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      if (toggle) {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.textContent = '☰';
      }
    });
    menu.insertBefore(link, audienceStart || saleMenuLink || null);
  });
  if (saleMenuLink) {
    saleMenuLink.classList.add('menu-promo-link');
    saleMenuLink.href = siteHref('catalog.html');
    const icon = document.createElement('span');
    icon.className = 'menu-promo-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = '%';
    saleMenuLink.replaceChildren(document.createTextNode('Акции'), icon);
    const mobileAccount = menu.querySelector(':scope > .mobile-account-link');
    menu.insertBefore(saleMenuLink, mobileAccount || null);
  }

  // Put contacts and the existing configurator action in the lower navigation row.
  const closeNavigationMenu = () => {
    menu.classList.remove('open');
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = '☰';
    }
  };
  const headerActions = Array.from(document.querySelectorAll('.header-top .nav-actions, .header-top .catalog-nav-actions'))
    .find(actions => actions.querySelector('a[href*="account.html"]'));
  const headerAccountLink = headerActions?.querySelector('a[href*="account.html"]');
  const desktopContactsLink = document.createElement('a');
  desktopContactsLink.className = 'nav-account';
  desktopContactsLink.href = siteHref('index.html#contacts');
  desktopContactsLink.textContent = 'Контакты';
  const utilityNavigation = document.querySelector('.header-utility');
  const alreadyHasUtilityContact = utilityNavigation && Array.from(utilityNavigation.querySelectorAll('a')).some(link => link.textContent.trim() === 'Контакты');
  if (utilityNavigation && !alreadyHasUtilityContact) utilityNavigation.appendChild(desktopContactsLink);
  else if (!utilityNavigation && headerActions) headerActions.insertBefore(desktopContactsLink, headerAccountLink || null);
  const mobileContactsLink = document.createElement('a');
  mobileContactsLink.className = 'menu-contact-link';
  mobileContactsLink.href = siteHref('index.html#contacts');
  mobileContactsLink.textContent = 'Контакты';
  mobileContactsLink.addEventListener('click', closeNavigationMenu);
  const accountPosition = menu.querySelector(':scope > .mobile-account-link');
  menu.insertBefore(mobileContactsLink, accountPosition || null);
  const mobilePhoneLink=document.createElement('a');
  mobilePhoneLink.className='menu-mobile-phone';
  mobilePhoneLink.href='tel:+79229446670';
  mobilePhoneLink.textContent='8 922 944-66-70';
  mobilePhoneLink.addEventListener('click',closeNavigationMenu);
  menu.insertBefore(mobilePhoneLink,mobileContactsLink.nextSibling);
}
// Keep the narrow-screen menu state consistent after dismissal or a viewport change.
if (toggle && menu) {
  const closeMobileMenu=(restoreFocus=false)=>{
    menu.classList.remove('open');
    menu.querySelectorAll('.submenu-open,.is-open').forEach(item=>item.classList.remove('submenu-open','is-open'));
    menu.querySelectorAll('[aria-expanded="true"]').forEach(button=>button.setAttribute('aria-expanded','false'));
    toggle.setAttribute('aria-expanded','false');
    toggle.setAttribute('aria-label','Открыть меню');
    toggle.textContent='☰';
    if(restoreFocus)toggle.focus();
  };
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&menu.classList.contains('open'))closeMobileMenu(true);
  });
  document.addEventListener('click',event=>{
    if(menu.classList.contains('open')&&!menu.contains(event.target)&&!toggle.contains(event.target))closeMobileMenu();
  });
  menu.addEventListener('click',event=>{
    if(event.target.closest('a[href]'))closeMobileMenu();
  });
  toggle.addEventListener('click',()=>{
    if(menu.classList.contains('open'))toggle.setAttribute('aria-label','Закрыть меню');
    else closeMobileMenu();
  });
  const narrow=window.matchMedia('(max-width: 800px)');
  const onViewportChange=()=>{if(!narrow.matches)closeMobileMenu();};
  if(narrow.addEventListener)narrow.addEventListener('change',onViewportChange);
  else if(narrow.addListener)narrow.addListener(onViewportChange);
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
const form = document.getElementById('contact-form');
if (form) form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent('Запрос с сайта HuggeMebel');
  const body = encodeURIComponent('Имя: ' + data.get('name') + '\nКонтакт: ' + data.get('contact') + '\nПроект: ' + data.get('message'));
  window.location.href = 'mailto:info@huggemebel.com?subject=' + subject + '&body=' + body;
});

/* Place custom-order navigation and site-styled social icons in the lower menu. */
const lowerNavigationMenu = document.querySelector('.header-bottom .menu');
const closeLowerNavigationMenu = () => {
  if (!lowerNavigationMenu) return;
  lowerNavigationMenu.classList.remove('open');
  if (toggle) {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = '☰';
  }
};
if (lowerNavigationMenu) {
  const horecaLink = Array.from(lowerNavigationMenu.querySelectorAll(':scope > a')).find(link => /^(?:HoReCa|Для HoReCa)$/.test(link.textContent.trim()));
  if (horecaLink && !lowerNavigationMenu.querySelector(':scope > .menu-custom-order-link')) {
    const orderLink = document.createElement('a');
    orderLink.className = 'menu-custom-order-link';
    orderLink.href = siteHref('custom-furniture.html');
    orderLink.textContent = 'Мебель на заказ';
    orderLink.addEventListener('click', closeLowerNavigationMenu);
    horecaLink.insertAdjacentElement('afterend', orderLink);
  }
}
const footerLegal = document.querySelector('#site-footer .footer-legal');
if (footerLegal && !footerLegal.closest('footer')?.querySelector('.footer-platform-icons')) {
  const socialIcons = document.createElement('div');
  socialIcons.className = 'footer-platform-icons';
  socialIcons.setAttribute('role', 'group');
  socialIcons.setAttribute('aria-label', 'Мессенджеры и видеоканалы');
  socialIcons.innerHTML = `
      <span class="footer-platform-icon" role="img" aria-label="MAX" title="MAX"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#78c7df" d="M4 18V7h2.5l5.5 6.2L17.5 7H20v11h-2.8v-6.3L12 17.2l-5.2-5.5V18z"/></svg></span>
      <span class="footer-platform-icon" role="img" aria-label="Telegram" title="Telegram"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#78c7df" d="m2.8 11.2 17.1-6.6c.9-.3 1.6.2 1.3 1.3l-2.9 13.5c-.2 1-.8 1.1-1.6.7l-4.5-3.3-2.2 2.2c-.2.2-.4.4-.8.4l.3-4.7 8.5-7.7c.4-.4-.1-.6-.6-.3L6.6 14.6l-4.5-1.4c-1-.3-1-1 .7-1.7Z"/></svg></span>
      <span class="footer-platform-icon" role="img" aria-label="RuTube" title="RuTube"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#78c7df" d="M4 19V5h8.2c4.1 0 6.3 1.8 6.3 5 0 2.2-1.1 3.7-3.2 4.4l4 4.6h-4.2l-3.6-4.2H7.5V19Zm3.5-7.2h4.4c2 0 3-.6 3-1.8s-1-1.8-3-1.8H7.5Z"/><path fill="#78c7df" d="m19 7 4 3.5-4 3.5z"/></svg></span>
      <span class="footer-platform-icon" role="img" aria-label="YouTube" title="YouTube"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#78c7df" d="M21.4 7.1a2.7 2.7 0 0 0-1.9-1.9C17.8 4.8 12 4.8 12 4.8s-5.8 0-7.5.4a2.7 2.7 0 0 0-1.9 1.9C2.2 8.8 2.2 12 2.2 12s0 3.2.4 4.9a2.7 2.7 0 0 0 1.9 1.9c1.7.4 7.5.4 7.5.4s5.8 0 7.5-.4a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.9.4-4.9s0-3.2-.4-4.9ZM10 15.6V8.4l6.2 3.6z"/></svg></span>
      <span class="footer-platform-icon" role="img" aria-label="VK" title="VK"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#78c7df" d="M3.3 7h3.3c.2 3.5 1.5 5.2 2.7 5.5V7h3.1v3.1c1.2-.1 2.3-1.6 2.7-3.1h3.2c-.3 1.9-1.6 3.5-2.7 4.3 1.1.6 2.6 2 3.3 4.7h-3.5c-.5-1.6-1.7-2.8-3-2.9V16h-.4C8 16 5 13 3.3 7Z"/></svg></span>
    `;
  footerLegal.appendChild(socialIcons);
}


/* Home page offers and bestseller carousels. */
(() => {
  const main = document.querySelector('main');
  const intro = main?.querySelector('.intro');
  if (!main?.querySelector('.hero') || !intro || main.querySelector('.home-product-slider')) return;

  const image = (id, width = 960) => 'https://images.unsplash.com/' + id + '?auto=format&fit=crop&w=' + width + '&h=' + Math.round(width * 0.75) + '&q=85';
  const products = {
    nord: { title: 'Диван Fjord', category: 'Прямой диван', href: 'divany/nord/', image: siteHref('images/nord/nord-interior.webp?v=home-slider-20261229') },
    luna: { title: 'Диван Skagen', category: 'Прямой диван', href: 'divany/luna/', image: image('photo-1555041469-a586c61ea9bc') },
    corner: { title: 'Угловой диван · 01', category: 'Угловой диван', href: 'uglovye-divany/01/', image: image('photo-1550254478-ead40cc54513') },
    armchair: { title: 'Кресло · 01', category: 'Кресло', href: 'kresla/01/', image: image('photo-1567538096630-e0c55bd6374c') },
    modular: { title: 'Модульный диван · 01', category: 'Модульный диван', href: 'modulnye-divany/01/', image: image('photo-1600210492486-724fe5c67fb0') },
    pouf: { title: 'Пуф · 01', category: 'Пуф', href: 'pufy/01/', image: image('photo-1593195150503-8e2a51338ff2') },
    banquette: { title: 'Банкетка · 01', category: 'Банкетка', href: 'banketki/01/', image: image('photo-1414235077428-338989a2e8c0') }
  };

  const make = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };

  function createSlider(config) {
    const section = make('section', 'home-product-slider section');
    section.setAttribute('aria-labelledby', config.id + '-title');
    const wrap = make('div', 'home-product-slider-inner');
    const heading = make('div', 'home-product-slider-heading');
    const titleGroup = make('div', 'home-product-slider-title-group');
    const eyebrow = make('p', 'eyebrow dark', config.eyebrow);
    eyebrow.insertBefore(make('span'), eyebrow.firstChild);
    const title = make('h2', '', config.title);
    title.id = config.id + '-title';
    const description = make('p', 'home-product-slider-description', config.description);
    titleGroup.append(eyebrow, title, description);

    const controls = make('div', 'home-product-slider-controls');
    const allLink = make('a', 'home-product-slider-all', config.allLabel);
    allLink.href = siteHref(config.allHref || 'catalog.html');
    const previous = make('button', 'home-product-slider-arrow', '←');
    previous.type = 'button';
    previous.setAttribute('aria-label', 'Предыдущие товары: ' + config.title);
    const next = make('button', 'home-product-slider-arrow', '→');
    next.type = 'button';
    next.setAttribute('aria-label', 'Следующие товары: ' + config.title);
    controls.append(allLink, previous, next);
    heading.append(titleGroup, controls);

    const track = make('div', 'home-product-slider-track');
    track.id = config.id + '-track';
    track.setAttribute('role', 'list');
    track.setAttribute('aria-label', config.title);
    config.items.forEach((key, index) => {
      const product = products[key];
      if (!product) return;
      const card = make('article', 'home-slider-card');
      card.setAttribute('role', 'listitem');
      const photoLink = make('a', 'home-slider-photo');
      photoLink.href = siteHref(product.href);
      photoLink.setAttribute('aria-label', 'Открыть: ' + product.title);
      const img = make('img');
      img.src = product.image;
      img.alt = product.title;
      img.loading = index < 2 ? 'eager' : 'lazy';
      img.decoding = 'async';
      photoLink.append(img);
      const badge = make('span', 'home-slider-badge' + (config.kind === 'hit' ? ' is-hit' : ''), config.badge);
      if (config.kind === 'new') { badge.style.backgroundColor = '#78c7df'; badge.style.color = '#17252b'; }
      const body = make('div', 'home-slider-card-body');
      body.append(make('span', 'home-slider-category', product.category));
      const name = make('h3');
      const nameLink = make('a', '', product.title);
      nameLink.href = siteHref(product.href);
      name.append(nameLink);
      body.append(name);
      body.append(make('p', 'home-slider-card-note', config.kind === 'sale' ? 'Уточните актуальную скидку у менеджера.' : 'Подбор исполнения и стоимость — по запросу.'));
      const action = make('a', 'home-slider-card-action', config.kind === 'sale' ? 'Узнать условия' : 'Смотреть модель');
      action.href = config.kind === 'sale' ? siteHref('index.html#contacts') : siteHref(product.href);
      body.append(action);
      card.append(photoLink, badge, body);
      track.append(card);
    });

    previous.addEventListener('click', () => track.scrollBy({ left: -track.clientWidth * 0.88, behavior: 'smooth' }));
    next.addEventListener('click', () => track.scrollBy({ left: track.clientWidth * 0.88, behavior: 'smooth' }));
    const updateControls = () => {
      const max = track.scrollWidth - track.clientWidth;
      const hasOverflow = max > 2;
      previous.hidden = next.hidden = !hasOverflow;
      previous.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max - 2;
    };
    track.addEventListener('scroll', updateControls, { passive: true });
    window.addEventListener('resize', updateControls);
    wrap.append(heading, track);
    section.append(wrap);
    return { section, updateControls };
  }

  const sale = createSlider({
    id: 'home-discounts',
    title: 'Скидки',
    eyebrow: 'Предложения HuggeMebel',
    description: 'Выберите модель и уточните актуальные условия скидки у менеджера.',
    badge: 'СКИДКА',
    allLabel: 'Уточнить условия ↗',
    allHref: 'index.html#contacts',
    kind: 'sale',
    items: ['nord', 'luna', 'corner', 'armchair', 'modular', 'pouf']
  });
  const hits = createSlider({
    id: 'home-bestsellers',
    title: 'Хиты продаж',
    eyebrow: 'Популярные модели',
    description: 'Модели для дома и общественных пространств, которые выбирают чаще.',
    badge: 'ХИТ ПРОДАЖ',
    allLabel: 'Весь каталог ↗',
    allHref: 'catalog.html',
    kind: 'hit',
    items: ['nord', 'corner', 'armchair', 'modular', 'banquette', 'pouf']
  });
  intro.insertAdjacentElement('afterend', sale.section);
  sale.section.insertAdjacentElement('afterend', hits.section);
  sale.updateControls();
  hits.updateControls();

  const newItems = createSlider({
    id: 'home-new-arrivals',
    title: 'Новинки',
    eyebrow: 'Новое в каталоге',
    description: 'Новые модели мягкой мебели для дома и общественных пространств.',
    badge: 'НОВИНКА',
    allLabel: 'Весь каталог ↗',
    allHref: 'catalog.html',
    kind: 'new',
    items: ['nord', 'luna', 'corner', 'armchair', 'modular', 'banquette', 'pouf']
  });
  hits.section.insertAdjacentElement('afterend', newItems.section);
  newItems.updateControls();
})();
