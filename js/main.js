(function () {
    'use strict';

    var root = document.documentElement;
    var $  = function (s, c) { return (c || document).querySelector(s); };
    var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

    /* ---------- Ganti tema ---------- */
    var themeBtn = $('#themeToggle');
    if (themeBtn) {
        themeBtn.addEventListener('click', function () {
            var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-theme', next);
            try { localStorage.setItem('theme', next); } catch (e) {}
        });
    }

    /* ---------- Bar progress scroll ---------- */
    var progress = $('#progress');
    function onScroll() {
        if (!progress) return;
        var h = document.documentElement.scrollHeight - window.innerHeight;
        var y = window.scrollY || window.pageYOffset;
        progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---------- Menu HP ---------- */
    var burger = $('#burger'), links = $('#navLinks');
    if (burger && links) {
        burger.addEventListener('click', function () {
            var open = links.classList.toggle('is-open');
            burger.setAttribute('aria-expanded', String(open));
        });
        $$('a', links).forEach(function (a) {
            a.addEventListener('click', function () {
                links.classList.remove('is-open');
                burger.setAttribute('aria-expanded', 'false');
            });
        });
    }

    /* ---------- Penanda menu aktif (scrollspy) ---------- */
    var spyLinks = $$('a[href^="#"]', links || document);
    if ('IntersectionObserver' in window && spyLinks.length) {
        var spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (!en.isIntersecting) return;
                spyLinks.forEach(function (a) {
                    a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id);
                });
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        spyLinks.forEach(function (a) {
            var target = $(a.getAttribute('href'));
            if (target) spy.observe(target);
        });
    }

    /* ---------- Animasi muncul saat scroll ---------- */
    var revealSel = '.hero__text, .section__head, .about > *, .skill-group, .project, .timeline__item';
    var revealEls = $$(revealSel);

    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (!en.isIntersecting) return;
                var el = en.target;
                var index = Array.prototype.indexOf.call(el.parentNode.children, el);
                el.style.animationDelay = ((index % 3) * 0.08) + 's';
                el.classList.add('is-visible');
                io.unobserve(el);
            });
        }, { threshold: 0.12 });
        revealEls.forEach(function (el) { io.observe(el); });
    } else {
        revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    }

    /* ---------- Filter project ---------- */
    var filters = $$('.filter'), cards = $$('.project');
    filters.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var f = btn.getAttribute('data-filter');
            filters.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
            cards.forEach(function (c) {
                var show = f === 'all' || c.getAttribute('data-category') === f;
                c.classList.toggle('is-hidden', !show);
                if (show) c.classList.add('is-visible');
            });
        });
    });
})();