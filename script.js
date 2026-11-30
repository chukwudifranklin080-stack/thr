// ODECOBIG DELUXE: menu sheet, portfolio filter, copy number, enquiry form
(function () {
  var WHATSAPP = '2348144047312';
  var sheet = document.getElementById('sheet'), scrim = document.getElementById('scrim');
  function menu(open) {
    sheet.hidden = scrim.hidden = !open;
    if (open) document.getElementById('closeMenu').focus();
  }
  document.querySelectorAll('[data-menu]').forEach(function (b) { b.addEventListener('click', function () { menu(true); }); });
  document.getElementById('closeMenu').addEventListener('click', function () { menu(false); });
  scrim.addEventListener('click', function () { menu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') menu(false); });

  var filters = document.querySelectorAll('[data-filter]');
  filters.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.dataset.filter;
      filters.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      document.querySelectorAll('[data-cat]').forEach(function (c) { c.hidden = f !== 'all' && c.dataset.cat !== f; });
    });
  });

  var copy = document.getElementById('copyNumber');
  if (copy) copy.addEventListener('click', function () {
    var done = function () { copy.textContent = 'Number copied'; };
    var fail = function () { copy.textContent = 'Press and hold the number to copy'; };
    if (navigator.clipboard) navigator.clipboard.writeText('08144047312').then(done, fail); else fail();
  });

  var form = document.getElementById('enquiry');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = new FormData(form);
    var text = 'Hello ODECOBIG DELUXE,\n' +
      'Name: ' + d.get('name') + '\nPhone: ' + d.get('phone') +
      '\nService: ' + d.get('service') + '\nMessage: ' + d.get('message');
    var url = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text);
    var link = document.getElementById('waLink');
    link.href = url;
    document.getElementById('ready').hidden = false;
    window.open(url, '_blank', 'noopener');
  });
})();

// preloader, smooth scroll, scroll to top
(function () {
  var loader = document.getElementById('preloader');
  function done() { loader.classList.add('done'); }
  if (document.readyState === 'complete') done(); else window.addEventListener('load', done);
  setTimeout(done, 2500);

  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var behavior = calm ? 'auto' : 'smooth';
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.getElementById(a.getAttribute('href').slice(1));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: behavior }); }
    });
  });

  var top = document.getElementById('toTop');
  function toggle() { top.hidden = window.scrollY < 300; }
  window.addEventListener('scroll', toggle, { passive: true });
  toggle();
  top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: behavior }); });
})();
