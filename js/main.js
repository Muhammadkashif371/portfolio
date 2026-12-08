/* ------------------------------------------------------------------
   EDIT ME
   Paste your profile links between the quotes. Anything left empty is
   hidden on the site automatically.
------------------------------------------------------------------- */
var SOCIAL = {
  github: '',    // e.g. 'https://github.com/your-username'
  linkedin: ''   // e.g. 'https://www.linkedin.com/in/your-username'
};
var WHATSAPP = '923110106787';
var EMAIL = 'muhammadkashu96@gmail.com';
var ROLES = ['Full Stack Developer', 'Python Programmer', 'AI Enthusiast', 'Web Developer'];
/* ---------------------------------------------------------------- */

(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* social links: fill in or hide */
  $$('[data-social]').forEach(function (a) {
    var url = SOCIAL[a.getAttribute('data-social')];
    if (url) a.href = url; else a.remove();
  });

  $('#year').textContent = new Date().getFullYear();

  /* code window: lines appear one after another */
  $$('.code .ln').forEach(function (l, i) { l.style.setProperty('--i', i); });

  /* staggered children */
  $$('[data-stagger]').forEach(function (group) {
    $$(':scope > *', group).forEach(function (el, i) {
      if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', '');
      el.style.setProperty('--d', (i % 4) * 0.09 + 's');
    });
  });

  /* count-up for skill percentages */
  function countUp(el) {
    var end = +el.getAttribute('data-count'), t0 = null;
    if (reduce) { el.textContent = end; return; }
    function tick(t) {
      if (!t0) t0 = t;
      var k = Math.min((t - t0) / 1500, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* scroll reveal */
  function show(el) {
    if (el.classList.contains('in')) return;
    el.classList.add('in');
    $$('[data-count]', el).forEach(countUp);
    // after the entrance finishes, let hover transitions take over
    setTimeout(function () { el.classList.add('done'); el.style.removeProperty('--d'); }, 1400);
  }
  var revealEls = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(show);
  }

  /* typing effect */
  var typed = $('#typed');
  if (typed && !reduce) {
    var ri = 0, ci = ROLES[0].length, del = true;
    (function type() {
      var word = ROLES[ri], wait = del ? 45 : 85;
      typed.textContent = word.slice(0, ci);
      if (del) {
        if (ci === word.length) { wait = 1800; }
        ci--;
        if (ci < 0) { del = false; ri = (ri + 1) % ROLES.length; ci = 0; wait = 350; }
      } else {
        ci++;
        if (ci > word.length) { del = true; ci = word.length; wait = 0; }
      }
      setTimeout(type, wait);
    })();
  }

  /* scroll-driven bits: progress bar, nav state, back-to-top, timeline line, active link */
  var progress = $('#progress'), nav = $('#nav'), up = $('#up'), tl = $('#timeline');
  var navLinks = $$('#links a');
  var sections = navLinks.map(function (a) { return $(a.getAttribute('href')); });
  var ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.scrollY, vh = window.innerHeight;
    var max = document.documentElement.scrollHeight - vh;
    progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0) + ')';
    nav.classList.toggle('scrolled', y > 20);
    up.classList.toggle('show', y > 500);

    if (tl && !reduce) {
      var r = tl.getBoundingClientRect();
      tl.style.setProperty('--p', Math.max(0, Math.min(1, (vh * 0.75 - r.top) / r.height)));
    }

    var current = -1;
    sections.forEach(function (s, i) { if (s && s.getBoundingClientRect().top <= vh * 0.4) current = i; });
    if (max > 0 && y >= max - 2) current = sections.length - 1;
    navLinks.forEach(function (a, i) { a.classList.toggle('active', i === current); });
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  up.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });

  /* cursor spotlight on cards */
  if (window.matchMedia('(hover: hover)').matches) {
    $$('.glow').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  /* mobile menu */
  var links = $('#links'), burger = $('#burger'), burgerIcon = $('i', burger);
  function setMenu(open) {
    links.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burgerIcon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  }
  burger.addEventListener('click', function () { setMenu(!links.classList.contains('open')); });
  links.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', function (e) { if (!nav.contains(e.target)) setMenu(false); });

  /* FAQ accordion (one open at a time) */
  $$('.fq button').forEach(function (b) {
    b.addEventListener('click', function () {
      var item = b.parentElement, open = !item.classList.contains('open');
      $$('.fq.open').forEach(function (o) {
        o.classList.remove('open');
        $('button', o).setAttribute('aria-expanded', 'false');
      });
      item.classList.toggle('open', open);
      b.setAttribute('aria-expanded', open);
    });
  });

  /* contact form -> WhatsApp or email, with the visitor's message already filled in */
  var form = $('#cform'), note = $('#formNote'), mailLink = $('#mailLink');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements, name = f.name.value.trim();
    var lines = ['Hello Kashif, I found you through your portfolio.', '', 'Name: ' + name];
    if (f.email.value.trim()) lines.push('Email: ' + f.email.value.trim());
    if (f.phone.value.trim()) lines.push('Phone: ' + f.phone.value.trim());
    lines.push('', f.message.value.trim());
    var text = encodeURIComponent(lines.join('\n'));

    if (e.submitter && e.submitter.value === 'email') {
      mailLink.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Portfolio enquiry from ' + name) + '&body=' + text;
      mailLink.click();
      note.textContent = 'Your email app opened — press send there to deliver your message.';
    } else {
      window.open('https://wa.me/' + WHATSAPP + '?text=' + text, '_blank', 'noopener');
      note.textContent = 'WhatsApp opened — press send there to deliver your message.';
    }
    note.classList.add('ok');
    form.reset();
  });
})();
