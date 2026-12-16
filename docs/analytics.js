// Google Analytics. Local previews are not counted.
(function () {
  var ID = 'G-JQ314MVT7W';
  if (['localhost', '127.0.0.1', ''].indexOf(location.hostname) !== -1 && !window.CAMELBEE_TEST_ANALYTICS) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', ID);
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
})();
