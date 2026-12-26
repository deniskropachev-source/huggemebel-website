/* HuggeMebel consent manager.
   GTM is loaded only after explicit analytics consent (basic consent mode).
   GTM-PBQS35VX contains GA4 and Yandex Metrica tags.
*/
(() => {
  'use strict';

  const GTM_ID = 'GTM-PBQS35VX';
  const STORAGE_KEY = 'hm-analytics-consent-v1';
  const CONSENT_GRANTED_EVENT = 'analytics_consent_granted';

  const readConsent = () => {
    try { return localStorage.getItem(STORAGE_KEY); }
    catch (_) { return null; }
  };

  const ensureDataLayer = () => {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () {
      window.dataLayer.push(arguments);
    };
  };

  const setConsentDefault = () => {
    ensureDataLayer();
    window.gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied',
      functionality_storage: 'granted',
      personalization_storage: 'denied',
      security_storage: 'granted',
      wait_for_update: 500
    });
  };

  const updateConsent = (granted) => {
    ensureDataLayer();
    window.gtag('consent', 'update', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: granted ? 'granted' : 'denied',
      functionality_storage: 'granted',
      personalization_storage: 'denied',
      security_storage: 'granted'
    });
  };

  const loadGTM = () => {
    if (window.__hmGtmLoaded) return;
    window.__hmGtmLoaded = true;
    ensureDataLayer();
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });

    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(GTM_ID);
    tag.onerror = () => { window.__hmGtmLoaded = false; };
    document.head.appendChild(tag);

    // This exact event activates the existing Yandex Metrica trigger in GTM.
    window.dataLayer.push({ event: CONSENT_GRANTED_EVENT });
  };

  const track = (eventName, params = {}) => {
    if (readConsent() !== 'granted' || !window.__hmGtmLoaded) return;
    if (typeof eventName !== 'string' || !eventName) return;
    window.dataLayer.push({ event: eventName, ...params });
  };

  window.hmAnalytics = { track, containerId: GTM_ID };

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
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-modal', 'true');
    banner.setAttribute('aria-label', 'Настройки cookies');
    banner.innerHTML = '<p><strong>Настройки конфиденциальности</strong></p><p>Необходимые технологии обеспечивают работу сайта. С вашего согласия мы подключим Google Analytics и Яндекс Метрику для анализа посещаемости и улучшения магазина. Аналитические счётчики не запускаются до вашего выбора. Вы можете изменить решение в любое время через кнопку «Настройки cookies».</p><div class="hm-cookie-actions"><button type="button" class="hm-cookie-accept">Разрешить аналитику</button><button type="button" class="hm-cookie-reject">Только необходимые</button></div>';

    const finish = (choice) => {
      const previousConsent = readConsent();
      try { localStorage.setItem(STORAGE_KEY, choice); } catch (_) {}

      if (choice === 'granted') {
        updateConsent(true);
        banner.remove();
        loadGTM();
        return;
      }

      if (previousConsent === 'granted') {
        updateConsent(false);
        banner.remove();
        // A fresh page context ensures the already loaded analytics scripts stop running.
        window.location.reload();
        return;
      }

      banner.remove();
    };

    banner.querySelector('.hm-cookie-accept').addEventListener('click', () => finish('granted'));
    banner.querySelector('.hm-cookie-reject').addEventListener('click', () => finish('denied'));
    document.body.appendChild(banner);
    banner.querySelector('.hm-cookie-accept').focus();
  };

  const settings = document.createElement('button');
  settings.type = 'button';
  settings.className = 'hm-cookie-settings';
  settings.textContent = 'Настройки cookies';
  settings.addEventListener('click', showSettings);

  // Establish denied defaults before any Google tag can be loaded.
  setConsentDefault();

  document.addEventListener('DOMContentLoaded', () => {
    document.body.appendChild(settings);
    const consent = readConsent();

    if (consent === 'granted') {
      updateConsent(true);
      loadGTM();
    } else if (consent !== 'denied') {
      showSettings();
    }
  });
})();
