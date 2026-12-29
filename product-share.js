(() => {
  const toggle = document.querySelector('[data-share-toggle]');
  const menu = document.querySelector('#pc-share-menu');
  if (!toggle || !menu) return;

  const canonical = document.querySelector('link[rel="canonical"]')?.href;
  const pageUrl = new URL(canonical || 'https://deniskropachev-source.github.io/huggemebel-website/divany/nord/', document.baseURI).href;
  const title = document.querySelector('#pc-product-title')?.textContent?.replace(/\s+/g, ' ').trim() || document.title || 'Диван Nord — HuggeMebel';
  const status = menu.querySelector('[data-share-status]');
  const copyButton = menu.querySelector('[data-copy-share-link]');
  const shareUrls = {
    vk: `https://vk.com/share.php?url=${encodeURIComponent(pageUrl)}&title=${encodeURIComponent(title)}`,
    telegram: `https://t.me/share/url?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(title)}`,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(`${title}\n${pageUrl}`)}`,
    max: `https://max.ru/:share?text=${encodeURIComponent(`${title}\n${pageUrl}`)}`
  };

  menu.querySelectorAll('[data-share-service]').forEach(link => {
    link.href = shareUrls[link.dataset.shareService] || pageUrl;
  });

  const closeMenu = (restoreFocus = false) => {
    menu.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    if (restoreFocus) toggle.focus();
  };

  toggle.addEventListener('click', () => {
    const opening = menu.hidden;
    menu.hidden = !opening;
    toggle.setAttribute('aria-expanded', String(opening));
    if (opening) menu.querySelector('a,button')?.focus();
  });

  menu.addEventListener('click', event => {
    if (event.target.closest('[data-share-service]')) closeMenu();
  });

  document.addEventListener('click', event => {
    if (!menu.hidden && !menu.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !menu.hidden) closeMenu(true);
  });

  copyButton?.addEventListener('click', async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(pageUrl);
      } else {
        const field = document.createElement('textarea');
        field.value = pageUrl;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.append(field);
        field.select();
        const copied = document.execCommand('copy');
        field.remove();
        if (!copied) throw new Error('Clipboard unavailable');
      }
      if (status) status.textContent = 'Ссылка скопирована';
    } catch {
      if (status) status.textContent = 'Не удалось скопировать ссылку';
    }
  });
})();
