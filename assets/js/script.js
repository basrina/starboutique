/* STAR BOUTIQUE - site scripts (vanilla JS) */
(function () {
  'use strict';

  var WA_NUMBER = '919659743786';

  /* Mobile menu */
  var btn = document.getElementById('menuBtn');
  var nav = document.getElementById('siteNav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* Footer year */
  var yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();

  /* Price poster: show only if the file exists */
  var poster = document.getElementById('posterImg');
  if (poster) {
    var wrap = document.getElementById('posterWrap');
    poster.addEventListener('load', function () { if (wrap) wrap.hidden = false; });
    poster.addEventListener('error', function () { if (wrap) wrap.hidden = true; });
    if (poster.complete && poster.naturalWidth > 0 && wrap) wrap.hidden = false;
  }

  /* Gallery filters + lightbox */
  var items = Array.prototype.slice.call(document.querySelectorAll('button.g-item'));
  if (items.length && document.getElementById('lightbox')) {
    var filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        filterBtns.forEach(function (x) { x.classList.remove('active'); x.setAttribute('aria-pressed', 'false'); });
        b.classList.add('active');
        b.setAttribute('aria-pressed', 'true');
        var cat = b.getAttribute('data-filter');
        items.forEach(function (it) {
          var show = cat === 'all' || it.getAttribute('data-cat') === cat;
          it.classList.toggle('hide', !show);
        });
      });
    });

    var lb = document.getElementById('lightbox');
    var lbImg = document.getElementById('lbImg');
    var lbCap = document.getElementById('lbCap');
    var current = 0;
    var lastFocus = null;

    function visible() { return items.filter(function (i) { return !i.classList.contains('hide'); }); }
    function show(list, idx) {
      var it = list[idx];
      lbImg.src = it.querySelector('img').getAttribute('src');
      lbImg.alt = it.querySelector('img').alt;
      lbCap.textContent = it.getAttribute('data-title');
      current = idx;
    }
    function openLb(item) {
      var list = visible();
      lastFocus = document.activeElement;
      show(list, list.indexOf(item));
      lb.classList.add('open');
      lb.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      document.getElementById('lbClose').focus();
    }
    function closeLb() {
      lb.classList.remove('open');
      lb.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocus) lastFocus.focus();
    }
    function step(d) {
      var list = visible();
      show(list, (current + d + list.length) % list.length);
    }
    items.forEach(function (it) { it.addEventListener('click', function () { openLb(it); }); });
    document.getElementById('lbClose').addEventListener('click', closeLb);
    document.getElementById('lbPrev').addEventListener('click', function () { step(-1); });
    document.getElementById('lbNext').addEventListener('click', function () { step(1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
  }

  /* Booking form -> WhatsApp */
  var form = document.getElementById('enquiryForm');
  if (form) {
    var dateInput = document.getElementById('date');
    if (dateInput) {
      var t = new Date();
      dateInput.min = t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
    }
    // Preselect service from ?service=... link
    var params = new URLSearchParams(window.location.search);
    var pre = params.get('service');
    var sel = document.getElementById('service');
    if (pre && sel) {
      Array.prototype.forEach.call(sel.options, function (o) { if (o.value === pre) sel.value = pre; });
    }

    function setInvalid(id, bad) {
      var f = document.getElementById(id).closest('.field');
      f.classList.toggle('invalid', bad);
      return bad;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('name').value.trim();
      var mobile = document.getElementById('mobile').value.replace(/[\s\-+]/g, '');
      var service = document.getElementById('service').value;
      var date = document.getElementById('date').value;
      var details = document.getElementById('details').value.trim();

      var mobileOk = /^(91)?[6-9]\d{9}$/.test(mobile);
      var bad = false;
      bad = setInvalid('name', name.length < 2) || bad;
      bad = setInvalid('mobile', !mobileOk) || bad;
      bad = setInvalid('service', !service) || bad;
      if (bad) {
        var first = form.querySelector('.invalid input, .invalid select');
        if (first) first.focus();
        return;
      }

      var lines = [
        'Hello STAR BOUTIQUE, I would like to make an enquiry.',
        '',
        'Name: ' + name,
        'Mobile: ' + mobile,
        'Service: ' + service,
        'Preferred date: ' + (date || 'Not specified'),
        'Details: ' + (details || 'None')
      ];
      var url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
      var msg = document.getElementById('formMsg');
      if (msg) msg.hidden = false;
      window.open(url, '_blank', 'noopener');
    });

    form.addEventListener('input', function (e) {
      var f = e.target.closest('.field');
      if (f) f.classList.remove('invalid');
    });
  }
})();
