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
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
const form = document.getElementById('contact-form');
if (form) form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent('Запрос с сайта HuggeMebel');
  const body = encodeURIComponent('Имя: ' + data.get('name') + '\\nКонтакт: ' + data.get('contact') + '\\nПроект: ' + data.get('message'));
  window.location.href = 'mailto:info@huggemebel.ru?subject=' + subject + '&body=' + body;
});
const cartCount = document.querySelector('[data-cart-count]');
if (cartCount) {
  try {
    const cart = JSON.parse(localStorage.getItem('huggemebel-cart-v1') || '[]');
    cartCount.textContent = String(Array.isArray(cart) ? cart.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0) : 0);
  } catch (_) { cartCount.textContent = '0'; }
}
