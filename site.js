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

    // Partner join form -> WhatsApp
    var pf = document.getElementById('partner-form');
    if (pf) {
        var ok = document.getElementById('partner-success');
        var cleanMobile = function (v) {
            var d = String(v || '').replace(/[\s\-()]/g, '');
            if (d.indexOf('+91') === 0) d = d.slice(3); else if (d.length === 12 && d.indexOf('91') === 0) d = d.slice(2); else if (d.length === 11 && d.charAt(0) === '0') d = d.slice(1);
            return /^[6-9][0-9]{9}$/.test(d) ? d : '';
        };
        var setErr = function (el, bad) { el.classList.toggle('is-invalid', bad); el.setAttribute('aria-invalid', bad ? 'true' : 'false'); };
        var checks = {
            'pf-name': function (el) { return el.value.trim().length >= 2; },
            'pf-mobile': function (el) { return !!cleanMobile(el.value); },
            'pf-city': function (el) { return el.value.trim().length >= 2; },
            'pf-state': function (el) { return !!el.value; }
        };
        Object.keys(checks).forEach(function (id) {
            var el = document.getElementById(id);
            el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', function () { if (el.classList.contains('is-invalid')) setErr(el, !checks[id](el)); });
            el.addEventListener('blur', function () { if (el.value) setErr(el, !checks[id](el)); });
        });
        pf.addEventListener('submit', function (e) {
            e.preventDefault();
            var firstBad = null;
            Object.keys(checks).forEach(function (id) {
                var el = document.getElementById(id); var bad = !checks[id](el);
                setErr(el, bad); if (bad && !firstBad) firstBad = el;
            });
            if (firstBad) { firstBad.focus(); return; }
            var v = function (n) { var el = pf.elements[n]; return el ? String(el.value || '').trim() : ''; };
            var type = pf.querySelector('input[name="ptype"]:checked');
            var lines = [
                'Javin Partner Application',
                'Name: ' + v('name'),
                'Mobile: +91 ' + cleanMobile(v('mobile')),
                'City/District: ' + v('city'),
                'State: ' + v('state')
            ];
            if (v('company')) lines.push('Company/Business: ' + v('company'));
            lines.push('Partner type: ' + (type ? type.value : 'Not specified'));
            if (v('message')) lines.push('Message: ' + v('message'));
            var url = 'https://wa.me/919962985155?text=' + encodeURIComponent(lines.join('\n'));
            window.open(url, '_blank', 'noopener');
            document.getElementById('ps-wa').setAttribute('href', url);
            document.getElementById('ps-name').textContent = ', ' + v('name').split(' ')[0];
            pf.hidden = true; ok.hidden = false; ok.focus();
        });
        document.getElementById('ps-edit').addEventListener('click', function () {
            ok.hidden = true; pf.hidden = false; document.getElementById('pf-name').focus();
        });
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
