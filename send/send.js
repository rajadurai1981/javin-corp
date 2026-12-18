(function () {
    'use strict';
    var $ = function (id) { return document.getElementById(id); };
    var CARD = 'https://javincorp.co.in/card';
    var KEY_LOG = 'javin_qs_leads_v1', KEY_SET = 'javin_qs_settings_v1', KEY_LANG = 'javin_qs_lang_v1';

    var PRODUCTS = [
        { id: 'general', en: 'General Intro', ta: 'பொது அறிமுகம்', c: '#0f1b3d',
          noteTa: 'Javin Corp — உங்கள் தொழிலுக்கு ஏற்ற, தரமான, பயன்படுத்த எளிதான software. Custom software, Cloud & Android apps — தமிழ் மற்றும் English-ல்.',
          noteEn: 'Javin Corp builds quality, user-friendly software for every business — custom software, cloud and Android apps, in Tamil and English.' },
        { id: 'medical-erp', en: 'Medical ERP', ta: 'Medical ERP', c: '#0f766e',
          noteTa: 'Javin Medical ERP — மருந்தகங்கள், கிளினிக், மருத்துவமனைகளுக்கான billing, batch & expiry stock, purchases மற்றும் GST billing.',
          noteEn: 'Javin Medical ERP — billing, batch & expiry stock, purchases and GST billing for pharmacies, clinics and hospitals.' },
        { id: 'billing', en: 'Billing/GST/Accounting', ta: 'Billing/GST/Accounting', c: '#c2410c',
          noteTa: 'Javin Billing — கடைகள், பேக்கரி, உணவகங்களுக்கான வேகமான billing, barcode billing, GST bills மற்றும் WhatsApp receipts.',
          noteEn: 'Javin Billing — fast billing for shops, bakeries and restaurants, with barcode billing, GST bills and WhatsApp receipts.' },
        { id: 'erp', en: 'Business ERP', ta: 'Business ERP', c: '#4338ca',
          noteTa: 'Javin ERP — sales, purchases, stock, accounts மற்றும் reports அனைத்தும் ஒரே software-ல்.',
          noteEn: 'Javin ERP — sales, purchases, stock, accounts and reports, all in one system.' },
        { id: 'finance', en: 'Finance ERP', ta: 'Finance ERP', c: '#047857',
          noteTa: 'Javin Finance — loans, EMI & வட்டி, field collections, customer passbook மற்றும் Day Book.',
          noteEn: 'Javin Finance — loans, EMI & interest, field collections, customer passbooks and a daily Day Book.' },
        { id: 'chit-fund', en: 'Chit Fund ERP', ta: 'Chit Fund ERP', c: '#6d28d9',
          noteTa: 'Javin Chit Fund — குழுக்கள் & உறுப்பினர்கள், ஏலம் & டிவிடெண்ட், வசூல் மற்றும் குழு அறிக்கைகள்.',
          noteEn: 'Javin Chit Fund — groups & members, auctions & dividends, collections and group statements.' },
        { id: 'pawn-broking', en: 'Pawn Broking ERP', ta: 'Pawn Broking ERP', c: '#b45309',
          noteTa: 'Javin Pawn Broking — அடகு பதிவு (எடை, தரம்), வட்டி, மீட்பு மற்றும் நிலுவை கண்காணிப்பு.',
          noteEn: 'Javin Pawn Broking — pledges with weight and purity, interest, closures and overdue tracking.' },
        { id: 'hrms', en: 'HRMS', ta: 'HRMS', c: '#0369a1',
          noteTa: 'Javin HRMS — GPS வருகைப் பதிவு (Android), விடுப்பு, சம்பளம், payslip மற்றும் பணியாளர் self-service.',
          noteEn: 'Javin HRMS — GPS attendance on Android, leave, payroll, payslips and employee self-service.' },
        { id: 'fabricare', en: 'Fabricare', ta: 'Fabricare', c: '#be123c',
          noteTa: 'Javin Fabricare ERP — சலவை ஆர்டர்கள், pickup & delivery, ஹோட்டல் லினன் மற்றும் கட்டண பட்டியல்.',
          noteEn: 'Javin Fabricare ERP — laundry orders, pickup & delivery, hotel linen and rate cards.' },
        { id: 'agri-erp', en: 'Agri ERP', ta: 'Agri ERP', c: '#3f6212',
          noteTa: 'Javin Agri ERP — விவசாய கொள்முதல் & stock, விவசாயி & விற்பனையாளர் கணக்குகள் மற்றும் கிடங்கு மேலாண்மை.',
          noteEn: 'Javin Agri ERP — procurement & stock, farmer and vendor accounts and warehouse management.' },
        { id: 'mobile-apps', en: 'Android Mobile Apps', ta: 'Android Mobile Apps', c: '#1d4ed8',
          noteTa: 'Javin Mobile Apps — field staff, வசூல் முகவர்கள் மற்றும் வாடிக்கையாளர்களுக்கான Android apps.',
          noteEn: 'Javin Mobile Apps — Android apps for field teams, collection agents and customers.' },
        { id: 'ai-chatbot', en: 'AI WhatsApp Chatbot', ta: 'AI WhatsApp Chatbot', c: '#a21caf',
          noteTa: 'Javin AI Chatbot — WhatsApp-ல் தமிழ் மற்றும் English-ல் தானியங்கி பதில்கள்; ஒவ்வொரு விசாரணையும் lead ஆக பதிவு.',
          noteEn: 'Javin AI Chatbot — automatic replies on WhatsApp in Tamil and English, with every enquiry captured as a lead.' },
        { id: 'jvc-crm', en: 'JVC CRM', ta: 'JVC CRM', c: '#0e7490',
          noteTa: 'JVC CRM — field sales குழுவிற்கான mobile CRM: telecalling, GPS field visits, lead-to-deal pipeline, targets மற்றும் quotations.',
          noteEn: 'JVC CRM — a mobile-first field sales CRM: telecalling, GPS field visits, lead-to-deal pipeline, targets and quotations.' }
    ];

    function load(key, def) { try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : def; } catch (e) { return def; } }
    function save(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); return true; } catch (e) { return false; } }

    var lang = load(KEY_LANG, 'ta') === 'en' ? 'en' : 'ta';
    var edited = false;

    // ---------- phone ----------
    function cleanPhone(v) {
        var d = String(v || '').replace(/\D/g, '');
        if (d.length === 12 && d.indexOf('91') === 0) d = d.slice(2);
        else if (d.length === 14 && d.indexOf('0091') === 0) d = d.slice(4);
        else if (d.length === 11 && d.charAt(0) === '0') d = d.slice(1);
        return d;
    }
    function validPhone(d) { return /^[6-9]\d{9}$/.test(d); }
    function fmtPhone(d) { return d.length === 10 ? d.slice(0, 5) + ' ' + d.slice(5) : d; }

    // ---------- products ----------
    var prodBox = $('qs-products');
    PRODUCTS.forEach(function (p, i) {
        var lab = document.createElement('label');
        lab.className = 'qs-chip';
        lab.innerHTML = '<input type="radio" name="product" value="' + p.id + '"' + (i === 0 ? ' checked' : '') + '><span style="--c:' + p.c + '"></span>';
        lab.querySelector('span').textContent = p.en;
        prodBox.appendChild(lab);
    });
    function selectedProduct() {
        var r = prodBox.querySelector('input:checked');
        return PRODUCTS.filter(function (p) { return r && p.id === r.value; })[0] || PRODUCTS[0];
    }

    // ---------- message ----------
    function buildMessage() {
        var name = $('qs-name').value.trim(), biz = $('qs-biz').value.trim();
        var p = selectedProduct();
        var lines;
        if (lang === 'ta') {
            var greet = 'வணக்கம்' + (name ? ' ' + name : '') + (biz ? ' (' + biz + ')' : '') + '! 🙏';
            lines = [greet, '',
                'நான் *ராஜதுரை J*, Business Navigator, *Javin Corp*.',
                'எனது டிஜிட்டல் விசிட்டிங் கார்டு: ' + CARD, '',
                p.noteTa, '',
                'உங்கள் வசதிக்கேற்ப ஒரு demo காட்ட விரும்புகிறேன். மேலும் விவரங்களுக்கு என்னை அழைக்கலாம் அல்லது WhatsApp-ல் பதிலளிக்கலாம்.',
                '', 'நன்றி!'];
        } else {
            var g = 'Hello' + (name ? ' ' + name : '') + (biz ? ' (' + biz + ')' : '') + '! 🙏';
            lines = [g, '',
                'I am *Rajadurai J*, Business Navigator, *Javin Corp*.',
                'My digital visiting card: ' + CARD, '',
                p.noteEn, '',
                'I would be happy to show you a demo at your convenience. For more details, please call me or reply here on WhatsApp.',
                '', 'Thank you!'];
        }
        return lines.join('\n');
    }
    function refreshPreview(force) {
        if (edited && !force) return;
        $('qs-preview').value = buildMessage();
        edited = false;
        $('qs-reset').hidden = true;
    }
    function setLang(l) {
        lang = l; save(KEY_LANG, l);
        $('lang-ta').classList.toggle('on', l === 'ta'); $('lang-en').classList.toggle('on', l === 'en');
        $('lang-ta').setAttribute('aria-pressed', l === 'ta'); $('lang-en').setAttribute('aria-pressed', l === 'en');
        document.documentElement.lang = l;
        refreshPreview(true);
    }
    $('lang-ta').addEventListener('click', function () { setLang('ta'); });
    $('lang-en').addEventListener('click', function () { setLang('en'); });
    ['qs-name', 'qs-biz'].forEach(function (id) { $(id).addEventListener('input', function () { refreshPreview(false); }); });
    prodBox.addEventListener('change', function () { refreshPreview(false); });
    $('qs-preview').addEventListener('input', function () { edited = true; $('qs-reset').hidden = false; });
    $('qs-reset').addEventListener('click', function () { refreshPreview(true); });

    // ---------- phone field feedback ----------
    var phoneEl = $('qs-phone'), phoneMsg = $('qs-phone-msg');
    function checkPhone(showEmpty) {
        var raw = phoneEl.value, d = cleanPhone(raw);
        if (!raw.trim()) { phoneEl.classList.remove('bad'); phoneMsg.className = 'qs-msg'; phoneMsg.textContent = showEmpty ? 'Enter the customer WhatsApp number.' : ''; return false; }
        if (validPhone(d)) { phoneEl.classList.remove('bad'); phoneMsg.className = 'qs-msg ok'; phoneMsg.textContent = '✓ +91 ' + fmtPhone(d); return true; }
        phoneEl.classList.add('bad'); phoneMsg.className = 'qs-msg bad'; phoneMsg.textContent = 'Enter a valid 10-digit Indian mobile number.';
        return false;
    }
    phoneEl.addEventListener('input', function () { checkPhone(false); });
    phoneEl.addEventListener('blur', function () { var d = cleanPhone(phoneEl.value); if (validPhone(d)) phoneEl.value = d; checkPhone(false); });
    $('qs-paste').addEventListener('click', function () {
        if (navigator.clipboard && navigator.clipboard.readText) {
            navigator.clipboard.readText().then(function (t) { phoneEl.value = cleanPhone(t) || t; checkPhone(true); }).catch(function () { phoneEl.focus(); });
        } else { phoneEl.focus(); }
    });

    // ---------- leads log ----------
    function leads() { var l = load(KEY_LOG, []); return Array.isArray(l) ? l : []; }
    function isToday(iso) { var d = new Date(iso), n = new Date(); return d.getFullYear() === n.getFullYear() && d.getMonth() === n.getMonth() && d.getDate() === n.getDate(); }
    function fmtWhen(iso) { var d = new Date(iso); return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) + ', ' + d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }); }
    function renderLog() {
        var all = leads(), q = $('qs-search').value.trim().toLowerCase();
        $('qs-today').textContent = all.filter(function (x) { return isToday(x.at); }).length;
        $('qs-all').textContent = all.length;
        var list = $('qs-list'); list.innerHTML = '';
        var shown = all.filter(function (x) {
            if (!q) return true;
            return [x.name, x.phone, x.business, x.product].join(' ').toLowerCase().indexOf(q) !== -1;
        }).sort(function (a, b) { return b.at.localeCompare(a.at); });
        shown.forEach(function (x) {
            var li = document.createElement('li'); li.className = 'qs-item';
            var who = document.createElement('div'); who.className = 'who';
            var t = document.createElement('strong'); t.textContent = x.name || 'Customer';
            var ph = document.createElement('span'); ph.className = 'ph'; ph.textContent = '+91 ' + fmtPhone(x.phone);
            var s = document.createElement('small'); s.textContent = fmtWhen(x.at) + (x.business ? ' · ' + x.business : '');
            who.appendChild(t); who.appendChild(ph); who.appendChild(s);
            var prod = document.createElement('span'); prod.className = 'prod'; prod.textContent = x.product;
            var re = document.createElement('a'); re.className = 're'; re.href = x.url; re.target = '_blank'; re.rel = 'noopener'; re.setAttribute('aria-label', 'Open WhatsApp again for ' + (x.name || x.phone)); re.innerHTML = '<i class="bi bi-whatsapp" aria-hidden="true"></i>';
            var del = document.createElement('button'); del.type = 'button'; del.className = 'del'; del.setAttribute('aria-label', 'Delete lead ' + (x.name || x.phone)); del.innerHTML = '<i class="bi bi-trash" aria-hidden="true"></i>';
            del.addEventListener('click', function () { save(KEY_LOG, leads().filter(function (y) { return y.id !== x.id; })); renderLog(); });
            li.appendChild(who); li.appendChild(prod); li.appendChild(re); li.appendChild(del);
            list.appendChild(li);
        });
        var empty = $('qs-empty');
        empty.hidden = shown.length > 0;
        empty.textContent = all.length ? 'No leads match your search.' : 'No leads sent yet.';
    }
    $('qs-search').addEventListener('input', renderLog);
    $('qs-clear').addEventListener('click', function () {
        if (!leads().length) return;
        if (confirm('Delete all saved leads from this phone? Export to CSV first if you need a backup.')) { save(KEY_LOG, []); renderLog(); }
    });
    function csvCell(v) { v = String(v == null ? '' : v); if (/^[=+\-@]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; }
    $('qs-export').addEventListener('click', function () {
        var rows = [['Date', 'Time', 'Customer Name', 'Phone', 'Business', 'Product', 'Language', 'Message']];
        leads().slice().sort(function (a, b) { return a.at.localeCompare(b.at); }).forEach(function (x) {
            var d = new Date(x.at);
            rows.push([d.toLocaleDateString('en-CA'), d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }), x.name, '+91 ' + x.phone, x.business, x.product, x.lang === 'ta' ? 'Tamil' : 'English', x.message]);
        });
        var csv = '\uFEFF' + rows.map(function (r) { return r.map(csvCell).join(','); }).join('\r\n');
        var blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'javin-quick-send-leads-' + new Date().toLocaleDateString('en-CA') + '.csv';
        document.body.appendChild(a); a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    });

    // ---------- CRM webhook (optional, non-blocking) ----------
    function settings() { return load(KEY_SET, {}) || {}; }
    function postWebhook(payload, cb) {
        var s = settings();
        if (!s.webhook) { if (cb) cb(null, 'No webhook set.'); return; }
        var headers = { 'Content-Type': 'application/json' };
        if (s.secret) headers['X-API-Secret'] = s.secret;
        var ctrl = window.AbortController ? new AbortController() : null;
        var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 10000) : null;
        fetch(s.webhook, { method: 'POST', headers: headers, body: JSON.stringify(payload), keepalive: true, signal: ctrl ? ctrl.signal : undefined })
            .then(function (r) { if (timer) clearTimeout(timer); if (cb) cb(r.ok, 'HTTP ' + r.status); })
            .catch(function (e) { if (timer) clearTimeout(timer); if (cb) cb(false, e && e.name === 'AbortError' ? 'Timed out' : 'Network/CORS error'); });
    }

    // ---------- send ----------
    $('qs-form').addEventListener('submit', function (e) {
        e.preventDefault();
        if (!checkPhone(true)) { phoneEl.focus(); return; }
        var d = cleanPhone(phoneEl.value);
        phoneEl.value = d;
        var msg = $('qs-preview').value;
        var p = selectedProduct();
        var url = 'https://wa.me/91' + d + '?text=' + encodeURIComponent(msg);
        var lead = {
            id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
            at: new Date().toISOString(),
            name: $('qs-name').value.trim(), business: $('qs-biz').value.trim(),
            phone: d, product: p.en, productId: p.id, lang: lang, message: msg, url: url
        };
        var all = leads(); all.push(lead); save(KEY_LOG, all);
        renderLog();
        var status = $('qs-status');
        status.className = 'qs-status ok';
        status.textContent = 'Saved to Sent Leads. Opening WhatsApp…';
        // Open WhatsApp straight away (must be inside the tap for popup blockers)
        var w = window.open(url, '_blank');
        if (!w) window.location.href = url;
        if (settings().webhook) {
            postWebhook({ source: 'javin-quick-send', name: lead.name, business: lead.business, phone: '+91' + d, product: lead.product, language: lang === 'ta' ? 'Tamil' : 'English', message: msg, sentAt: lead.at },
                function (ok, info) { if (ok === false) { status.className = 'qs-status'; status.textContent = 'Saved locally. CRM webhook not reached (' + info + ').'; } else if (ok) { status.textContent = 'Saved locally and sent to CRM.'; } });
        }
        // Ready for the next customer
        $('qs-name').value = ''; $('qs-biz').value = ''; phoneEl.value = ''; phoneMsg.textContent = '';
        var first = prodBox.querySelector('input'); if (first) first.checked = true;
        refreshPreview(true);
    });

    // ---------- settings ----------
    var setStatus = $('qs-settings-status');
    (function initSettings() {
        var s = settings();
        $('qs-webhook').value = s.webhook || '';
        $('qs-secret').value = s.secret || '';
        if (s.webhook) $('qs-settings').open = false;
    })();
    $('qs-eye').addEventListener('click', function () { var s = $('qs-secret'); s.type = s.type === 'password' ? 'text' : 'password'; });
    function readSettingsForm() {
        var url = $('qs-webhook').value.trim();
        if (url && !/^https:\/\/[^\s]+$/i.test(url)) return null;
        return { webhook: url, secret: $('qs-secret').value.trim() };
    }
    $('qs-settings-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var s = readSettingsForm();
        if (!s) { $('qs-webhook-msg').className = 'qs-msg bad'; $('qs-webhook-msg').textContent = 'Enter a full https:// URL, or leave it empty.'; return; }
        $('qs-webhook-msg').className = 'qs-msg'; $('qs-webhook-msg').textContent = '';
        save(KEY_SET, s);
        setStatus.className = 'qs-status ok'; setStatus.textContent = s.webhook ? 'Settings saved. New leads will be posted to the CRM webhook.' : 'Settings saved. Webhook is off.';
    });
    $('qs-test').addEventListener('click', function () {
        var s = readSettingsForm();
        if (!s || !s.webhook) { setStatus.className = 'qs-status bad'; setStatus.textContent = 'Enter a valid https:// webhook URL first.'; return; }
        save(KEY_SET, s);
        setStatus.className = 'qs-status'; setStatus.textContent = 'Sending test…';
        postWebhook({ source: 'javin-quick-send', test: true, sentAt: new Date().toISOString() }, function (ok, info) {
            setStatus.className = 'qs-status ' + (ok ? 'ok' : 'bad');
            setStatus.textContent = ok ? 'Test delivered (' + info + ').' : 'Test failed (' + info + ').';
        });
    });

    function fitPreview() { var t = $('qs-preview'); t.style.height = 'auto'; t.style.height = (t.scrollHeight + 2) + 'px'; }
    ['qs-preview', 'qs-name', 'qs-biz', 'lang-ta', 'lang-en', 'qs-reset'].forEach(function (id) { $(id).addEventListener(id === 'qs-preview' ? 'input' : 'click', function () { setTimeout(fitPreview, 0); }); });
    prodBox.addEventListener('change', function () { setTimeout(fitPreview, 0); });
    $('qs-form').addEventListener('submit', function () { setTimeout(fitPreview, 0); });
    window.addEventListener('resize', fitPreview);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitPreview);

    setLang(lang);
    renderLog();
    fitPreview();
})();
