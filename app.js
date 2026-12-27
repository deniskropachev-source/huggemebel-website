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

/* Decorative social and video service icons in the main navigation. */
if (menu && !menu.querySelector('.menu-social-icons')) {
  const socialIcons = document.createElement('div');
  socialIcons.className = 'menu-social-icons';
  socialIcons.setAttribute('role', 'group');
  socialIcons.setAttribute('aria-label', 'Мессенджеры и видеоканалы');
  socialIcons.innerHTML = `
    <span class="menu-social-icon menu-social-max" role="img" aria-label="MAX" title="MAX"><svg viewBox="0 0 32 32" aria-hidden="true"><rect x="2" y="2" width="28" height="28" rx="9" fill="#526dfe"/><path d="M8 22V10h3l5 6 5-6h3v12h-3v-7.1l-5 5.8-5-5.8V22z" fill="#fff"/></svg></span>
    <span class="menu-social-icon menu-social-telegram" role="img" aria-label="Telegram" title="Telegram"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="#2aabee"/><path d="M7.2 15.3 23.8 8.9c.8-.3 1.5.2 1.2 1.2l-2.8 13c-.2.9-.8 1.1-1.6.6l-4.3-3.2-2.1 2.1c-.2.2-.4.4-.8.4l.3-4.5 8.2-7.4c.4-.4-.1-.6-.6-.3L10.9 17l-4.3-1.3c-.9-.3-.9-.9.6-1.4Z" fill="#fff"/></svg></span>
    <span class="menu-social-icon menu-social-rutube" role="img" aria-label="RuTube" title="RuTube"><svg viewBox="0 0 32 32" aria-hidden="true"><rect x="2" y="2" width="28" height="28" rx="8" fill="#211c3b"/><path d="M8 23V9h8.2c4.3 0 6.5 1.8 6.5 5.1 0 2.3-1.2 3.8-3.4 4.5l4.1 4.4h-5l-3.5-4h-2.8v4Zm4.1-7.5h3.8c1.7 0 2.6-.5 2.6-1.5s-.9-1.5-2.6-1.5h-3.8Z" fill="#fff"/><path d="m24 8 5 4-5 4" fill="#ff4d80"/></svg></span>
    <span class="menu-social-icon menu-social-youtube" role="img" aria-label="YouTube" title="YouTube"><svg viewBox="0 0 32 32" aria-hidden="true"><rect x="2" y="5" width="28" height="22" rx="7" fill="#f00"/><path d="m13 10.5 9 5.5-9 5.5z" fill="#fff"/></svg></span>
    <span class="menu-social-icon menu-social-vk" role="img" aria-label="VK" title="VK"><svg viewBox="0 0 32 32" aria-hidden="true"><rect x="2" y="2" width="28" height="28" rx="9" fill="#0077ff"/><path d="M7.2 10.5h3.4c.2 3.7 1.7 5.3 2.9 5.6v-5.6h3.2v3.2c1.2-.1 2.4-1.7 2.8-3.2h3.2c-.3 2-1.7 3.7-2.8 4.5 1.1.6 2.7 2.1 3.4 4.5h-3.6c-.5-1.5-1.7-2.7-3-2.8v2.8h-.4c-4.2 0-6.6-2.9-7.1-9Z" fill="#fff"/></svg></span>
  `;
  menu.appendChild(socialIcons);
}
