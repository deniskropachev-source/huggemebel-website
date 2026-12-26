/* HuggeMebel analytics consent + Google Analytics 4.
   GA is not loaded until the visitor explicitly accepts analytics cookies. */
(() => {
  const MEASUREMENT_ID = 'G-WR8FCDRE7B';
  const STORAGE_KEY = 'hm-analytics-consent-v1';
  const readConsent = () => {
    try { return localStorage.getItem(STORAGE_KEY); } catch (_) { return null; }
  };
  const loadGA = () => {
    if (window.__hmGaLoaded) return;
    window.__hmGaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    function gtag(){ window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', MEASUREMENT_ID, { send_page_view: true });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(MEASUREMENT_ID);
    document.head.appendChild(tag);
  };
  const track = (eventName, params = {}) => {
    if (readConsent() !== 'granted' || !window.gtag) return;
    window.gtag('event', eventName, params);
  };
  window.hmAnalytics = { track, measurementId: MEASUREMENT_ID };
  const style = document.createElement('style');
  style.textContent = `
    .hm-cookie-banner{position:fixed;z-index:99999;left:20px;right:20px;bottom:20px;max-width:760px;margin:auto;background:#17252b;color:#fff;padding:22px 24px;border-radius:14px;box-shadow:0 12px 40px #0003;font:14px/1.5 Arial,sans-serif}
    .hm-cookie-banner p{margin:0 0 12px;color:#e3eaec}.hm-cookie-banner a{color:#b9dce2;text-decoration:underline}
    .hm-cookie-actions{display:flex;gap:10px;flex-wrap:wrap}.hm-cookie-actions button,.hm-cookie-settings{border:1px solid #9aafb4;border-radius:7px;padding:10px 15px;cursor:pointer;font-weight:600}
    .hm-cookie-accept{background:#d7ecee;color:#17252b}.hm-cookie-reject,.hm-cookie-settings{background:transparent;color:#fff}
    .hm-cookie-settings{position:fixed;z-index:9998;right:16px;bottom:16px;background:#17252b;color:#fff;font:12px Arial,sans-serif}
    @media(max-width:600px){.hm-cookie-banner{left:10px;right:10px;bottom:10px;padding:18px}.hm-cookie-actions button{flex:1}}
  `;
  document.head.appendChild(style);
  const showSettings = () => {
    if (document.querySelector('.hm-cookie-banner')) return;
    const banner = document.createElement('section');
    banner.className = 'hm-cookie-banner';
    banner.setAttribute('role','dialog');
    banner.setAttribute('aria-label','Настройки cookies');
    banner.innerHTML = '<p><strong>Настройки конфиденциальности</strong></p><p>Мы используем необходимые технологии для работы сайта. С вашего согласия подключим Google Analytics для анализа посещаемости и улучшения магазина. Аналитика не запускается до выбора. Перед запуском аналитики посетитель должен иметь доступ к политике конфиденциальности и информации об обработке персональных данных.</p><div class="hm-cookie-actions"><button type="button" class="hm-cookie-accept">Разрешить аналитику</button><button type="button" class="hm-cookie-reject">Только необходимые</button></div>';
    const finish = (choice) => {
      try { localStorage.setItem(STORAGE_KEY, choice); } catch (_) {}
      banner.remove();
      if (choice === 'granted') loadGA();
    };
    banner.querySelector('.hm-cookie-accept').addEventListener('click', () => finish('granted'));
    banner.querySelector('.hm-cookie-reject').addEventListener('click', () => finish('denied'));
    document.body.appendChild(banner);
  };
  const settings = document.createElement('button');
  settings.type = 'button';
  settings.className = 'hm-cookie-settings';
  settings.textContent = 'Настройки cookies';
  settings.addEventListener('click', showSettings);
  document.addEventListener('DOMContentLoaded', () => {
    document.body.appendChild(settings);
    const consent = readConsent();
    if (consent === 'granted') loadGA();
    else if (consent !== 'denied') showSettings();
  });
})();
