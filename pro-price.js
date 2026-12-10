// Single source of the Pro price on the website. The Early Bird price ends at midnight
// Polish time on 1 February 2027 — keep the date in step with ProPrice.cs in the app.
// Both Stripe links stay live: the server accepts either price as Pro.
window.KarafyPro = (function () {
  var earlyBird = Date.now() < Date.parse('2027-02-01T00:00:00+01:00');
  return {
    earlyBird: earlyBird,
    price: earlyBird ? '19.99' : '29.99',
    checkout: earlyBird ? 'https://buy.stripe.com/aFaeVcbkI0Kwcm30bU0co00'
                        : 'https://buy.stripe.com/5kQfZgdsQ1OA0DlcYG0co05'
  };
})();

// After the switch: an element with data-pro-regular shows that text instead,
// or disappears when the attribute is empty (e.g. the "until January 31" badge).
document.addEventListener('DOMContentLoaded', function () {
  if (KarafyPro.earlyBird) return;
  document.querySelectorAll('[data-pro-regular]').forEach(function (el) {
    if (el.dataset.proRegular === '') el.remove(); else el.textContent = el.dataset.proRegular;
  });
  document.querySelectorAll('script[type="application/ld+json"]').forEach(function (s) {
    s.textContent = s.textContent.replace('"price": "19.99"', '"price": "29.99"');
  });
});
