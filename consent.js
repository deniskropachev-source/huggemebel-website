(function () {
  var GTM_ID = 'GTM-PBQS35VX';
  var STORAGE_KEY = 'hm_analytics_consent_v1';

  window.dataLayer = window.dataLayer || [];
  function gtag(){ window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  // Consent defaults must be queued before GTM loads.
  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
    wait_for_update: 500
  });

  var saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}

  function grantAnalytics() {
    gtag('consent', 'update', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    window.dataLayer.push({ event: 'consent_analytics_granted' });
  }

  if (saved === 'accepted') {
    grantAnalytics();
  } else if (saved === 'rejected') {
    gtag('consent', 'update', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
  }

  // Load the Google Tag Manager container after the consent defaults.
  (function(w,d,s,l,i){
    w[l]=w[l]||[];
    var f=d.getElementsByTagName(s)[0], j=d.createElement(s), dl=l!=='dataLayer'?'&l='+l:'';
    j.async=true;
    j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
    f.parentNode.insertBefore(j,f);
  })(window,document,'script','dataLayer',GTM_ID);

  function showConsentBanner() {
    if (saved === 'accepted' || saved === 'rejected' || document.getElementById('hm-cookie-consent')) return;

    var style = document.createElement('style');
    style.textContent = '#hm-cookie-consent{position:fixed;z-index:99999;left:20px;right:20px;bottom:20px;max-width:760px;margin:auto;padding:20px 22px;background:#17252b;color:#fff;border:1px solid rgba(255,255,255,.18);box-shadow:0 12px 40px rgba(0,0,0,.28);font:14px/1.5 Arial,sans-serif;border-radius:12px}#hm-cookie-consent p{margin:0 0 14px;color:#e5ecee}#hm-cookie-consent strong{display:block;font-size:16px;margin-bottom:6px;color:#fff}#hm-cookie-consent .hm-consent-actions{display:flex;gap:10px;flex-wrap:wrap}#hm-cookie-consent button{border:1px solid #d5e0e2;border-radius:6px;padding:10px 16px;font-weight:600;cursor:pointer}#hm-cookie-consent .hm-accept{background:#d7e5df;color:#17252b}#hm-cookie-consent .hm-reject{background:transparent;color:#fff}';
    document.head.appendChild(style);

    var box = document.createElement('section');
    box.id = 'hm-cookie-consent';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Настройки аналитических файлов cookie');
    box.innerHTML = '<strong>Настройки конфиденциальности</strong><p>Мы используем Яндекс Метрику и Google Analytics, чтобы понимать, как посетители пользуются сайтом, и улучшать его. Аналитика включается только с вашего согласия. Необязательные рекламные cookies не используются.</p><div class="hm-consent-actions"><button type="button" class="hm-accept">Разрешить аналитику</button><button type="button" class="hm-reject">Только необходимые</button></div>';
    document.body.appendChild(box);

    box.querySelector('.hm-accept').addEventListener('click', function () {
      try { localStorage.setItem(STORAGE_KEY, 'accepted'); } catch (e) {}
      saved = 'accepted';
      grantAnalytics();
      box.remove();
    });
    box.querySelector('.hm-reject').addEventListener('click', function () {
      try { localStorage.setItem(STORAGE_KEY, 'rejected'); } catch (e) {}
      saved = 'rejected';
      gtag('consent', 'update', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });
      box.remove();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', showConsentBanner);
  } else {
    showConsentBanner();
  }
})();