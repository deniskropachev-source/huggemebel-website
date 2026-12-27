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
const siteBasePath = window.location.pathname.startsWith('/huggemebel-website/') ? '/huggemebel-website/' : '/';
const siteBase = new URL(siteBasePath, window.location.origin);
const siteHref = path => new URL(String(path).replace(/^(?:\.\.\/)+/, ''), siteBase).href;
/* Buyers menu: payment, delivery, and warranty links */
const buyersLink = Array.from(document.querySelectorAll('.header-top .nav-actions a, .header-top .catalog-nav-actions a'))
  .find(link => link.textContent.trim() === 'Покупателям');
if (buyersLink) {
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
    panel.innerHTML = '<a href="delivery.html#payment">Оплата</a><a href="delivery.html#delivery">Доставка</a><a href="service.html#warranty">Гарантия</a>';
    wrapper.append(trigger, panel);
    const setOpen = opened => {
      wrapper.classList.toggle('is-open', opened);
      trigger.setAttribute('aria-expanded', String(opened));
    };
    trigger.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      const desktop = window.matchMedia('(min-width: 801px)').matches;
      setOpen(desktop || !wrapper.classList.contains('is-open'));
    });
    wrapper.addEventListener('pointerenter', () => {
      if (window.matchMedia('(min-width: 801px)').matches) setOpen(true);
    });
    wrapper.addEventListener('pointerleave', () => {
      if (window.matchMedia('(min-width: 801px)').matches) setOpen(false);
    });
    wrapper.addEventListener('focusout', event => {
      if (!wrapper.contains(event.relatedTarget)) setOpen(false);
    });
    wrapper.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        setOpen(false);
        trigger.focus();
      }
    });
    document.addEventListener('click', event => {
      if (!wrapper.contains(event.target)) setOpen(false);
    });
    return wrapper;
  };
  buyersLink.replaceWith(makeBuyersMenu('buyers-menu-desktop'));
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
    saleMenuLink.replaceChildren(icon, document.createTextNode('Акции'));
    const mobileAccount = menu.querySelector(':scope > .mobile-account-link');
    menu.insertBefore(saleMenuLink, mobileAccount || null);
  }

  // Put contacts and the existing configurator action in the lower navigation row.
  const topConfigurator = document.querySelector('.header-top .nav-actions > .nav-config-cta, .header-top .catalog-nav-actions > .nav-config-cta');
  const oldMobileConfigurator = menu.querySelector(':scope > .nav-config-mobile');
  if (oldMobileConfigurator) oldMobileConfigurator.remove();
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
  if (headerActions) headerActions.insertBefore(desktopContactsLink, headerAccountLink || null);
  const mobileContactsLink = document.createElement('a');
  mobileContactsLink.className = 'menu-contact-link';
  mobileContactsLink.href = siteHref('index.html#contacts');
  mobileContactsLink.textContent = 'Контакты';
  mobileContactsLink.addEventListener('click', closeNavigationMenu);
  const accountPosition = menu.querySelector(':scope > .mobile-account-link');
  menu.insertBefore(mobileContactsLink, accountPosition || null);
  if (topConfigurator) {
    topConfigurator.classList.add('nav-config-mobile');
    topConfigurator.addEventListener('click', closeNavigationMenu);
    menu.insertBefore(topConfigurator, accountPosition || null);
  }
}
// Keyboard accessibility for the responsive navigation.
if (toggle && menu) {
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Открыть меню');
    toggle.textContent = '☰';
    menu.querySelectorAll('.submenu-open').forEach(item => item.classList.remove('submenu-open'));
    menu.querySelectorAll('[aria-expanded="true"]').forEach(button => button.setAttribute('aria-expanded', 'false'));
    toggle.focus();
  });
  toggle.addEventListener('click', () => {
    toggle.setAttribute('aria-label', menu.classList.contains('open') ? 'Закрыть меню' : 'Открыть меню');
  });
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
const form = document.getElementById('contact-form');
if (form) form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent('Запрос с сайта HuggeMebel');
  const body = encodeURIComponent('Имя: ' + data.get('name') + '\nКонтакт: ' + data.get('contact') + '\nПроект: ' + data.get('message'));
  window.location.href = 'mailto:info@huggemebel.ru?subject=' + subject + '&body=' + body;
});