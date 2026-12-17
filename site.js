(function () {
    var nav = document.querySelector('.site-nav');
    var onScroll = function () { if (nav) nav.classList.toggle('scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Close the mobile menu after choosing a link
    var menu = document.getElementById('navbarNav');
    if (menu && window.bootstrap) {
        menu.querySelectorAll('a.nav-link').forEach(function (a) {
            a.addEventListener('click', function () {
                if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
            });
        });
    }

    // Product detail modals: deep links via #p-<id>, keep URL in sync
    if (window.bootstrap) {
        var modals = document.querySelectorAll('.product-modal');
        var byHash = {};
        modals.forEach(function (m) {
            byHash['#' + m.getAttribute('data-hash')] = m;
            m.addEventListener('shown.bs.modal', function () {
                var h = '#' + m.getAttribute('data-hash');
                if (location.hash !== h && history.replaceState) history.replaceState(null, '', h);
            });
            m.addEventListener('hidden.bs.modal', function () {
                if (location.hash === '#' + m.getAttribute('data-hash') && history.replaceState) history.replaceState(null, '', location.pathname + location.search);
            });
        });
        var openFromHash = function () {
            var m = byHash[location.hash];
            if (!m) return;
            var open = document.querySelector('.product-modal.show');
            if (open && open !== m) bootstrap.Modal.getOrCreateInstance(open).hide();
            bootstrap.Modal.getOrCreateInstance(m).show();
        };
        window.addEventListener('hashchange', openFromHash);
        openFromHash();
    }

    // Scroll reveal (skipped when reduced motion is preferred)
    var items = document.querySelectorAll('.reveal');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
        items.forEach(function (el) { el.classList.add('in'); });
        return;
    }
    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
        });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
})();
