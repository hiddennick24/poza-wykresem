// Link „Ustawienia prywatności” w stopce: ponownie otwiera okienko zgód Google (Funding Choices / CMP z AdSense).
(function () {
  window.googlefc = window.googlefc || {};
  window.googlefc.callbackQueue = window.googlefc.callbackQueue || [];
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-ustawienia-prywatnosci]');
    if (!b) return;
    e.preventDefault();
    window.googlefc.callbackQueue.push(function () {
      if (window.googlefc.showRevocationMessage) window.googlefc.showRevocationMessage();
    });
  });
})();
