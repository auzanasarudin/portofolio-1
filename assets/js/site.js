/* Renders the page from assets/js/data.js. Handles language (ID/EN), sheet (Ringkas/Mendalam),
   the hero reel, the gallery + lightbox, and scroll reveals. */
(function () {
  'use strict';
  var D = window.SITE, V = D.v2, root = document.documentElement;
  var $ = function (s) { return document.querySelector(s); };
  var lang = 'id', mode = 'overview';
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } } };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var tx = function (o) { return o == null ? '' : typeof o === 'string' ? o : (o[lang] != null ? o[lang] : o.id); };
  var T = function (path) { var o = D.t; path.split('.').forEach(function (k) { o = o && o[k]; }); return tx(o); };
  var set = function (id, v) { var el = document.getElementById(id); if (el) el.textContent = v; };
  var rp = function (n) { return 'Rp' + Number(n).toLocaleString('id-ID'); };
  var EXT = ' target="_blank" rel="noopener"', AR = ' <span aria-hidden="true">→</span>';
  var caseById = function (id) { return D.cases.filter(function (c) { return c.id === id; })[0]; };
  var price = function () { return ''; };   // harga hanya di halaman harga/
  var buy = function (k) { return 'harga/#' + k; };
  var BRIEF = { monitor: 11, reverse: 12, ws: 10, erp: 10, review: 1, umkm: 8, dashboard: 0, automation: 1, iso: 9, change: 2, bom: 2, costing: 4, robot: 3, retainer: 7 };
  var org = function (k) { return D.org[k] || { name: k }; };
  var orgLink = function (k, cls) { var o = org(k); return o.url ? '<a class="' + (cls || 'olink') + '" href="' + o.url + '"' + EXT + '>' + esc(o.name) + ' <span aria-hidden="true">↗</span></a>' : '<span class="' + (cls || 'olink') + '">' + esc(o.name) + '</span>'; };
  var gFilter = 'all', gAll = false, lbList = [], lbIdx = 0;
  var gLimit = function () { return 6; };

  /* ---------------- overview (showreel) ---------------- */
  function rChrome() {
    root.lang = lang;
    document.querySelectorAll('[data-t]').forEach(function (el) { var v = T(el.getAttribute('data-t')); if (v) el.textContent = v; });
    document.querySelectorAll('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
    document.title = lang === 'id' ? 'Auzan Asarudin — Production Engineer · Data & Otomasi Manufaktur' : 'Auzan Asarudin — Production Engineer · Manufacturing Data & Automation';
    var nav = mode === 'deep'
      ? [['penawaran', lang === 'id' ? 'Solusi' : 'Solutions'], ['tangga', lang === 'id' ? 'Cara beli' : 'How to buy'], ['bukti', lang === 'id' ? 'Bukti' : 'Proof'], ['studi', lang === 'id' ? 'Studi kasus' : 'Cases'], ['kenapa-tidak', lang === 'id' ? 'Keberatan' : 'Objections'], ['kontak', T('nav.kontak')]]
      : [['fitur', lang === 'id' ? 'Karya & fitur' : 'Work & features'], ['tentang', T('nav.tentang')], ['pengakuan', lang === 'id' ? 'Pencapaian' : 'Achievements'], ['kontak', T('nav.kontak')]];
    $('#nav').innerHTML = nav.map(function (n) { return '<a href="#' + n[0] + '">' + esc(n[1]) + '</a>'; }).join('');
    document.querySelectorAll('#modeSeg [data-mode-btn]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-mode-btn') === mode)); });
    $('#modeSeg').setAttribute('aria-label', T('mode.label'));
  }
  function rHero() {
    set('hRole', tx(V.role)); set('hHello', tx(V.hello)); set('hLine', tx(V.line)); set('hLineDeep', tx(V.lineDeep)); set('hBook', tx(V.sell.book)); set('hSol', tx(V.sell.a).replace('.', '') + ' →'); set('bigword', V.bigword);
    $('#hSee').innerHTML = esc(tx(V.see)) + ' <span aria-hidden="true">↓</span>';
    $('#hStats').innerHTML = V.stats.map(function (s) { return '<li><b>' + (s[1] ? '<small>' + esc(tx(s[0])) + '</small>' + esc(s[1]) : esc(s[0])) + '</b><span>' + esc(tx(s[2])) + '</span></li>'; }).join('');
    $('#hFeat').innerHTML = V.heroFeat.map(function (f) { return '<li>' + (window.PixelIcon ? PixelIcon(f[0], 36) : '') + '<b>' + esc(tx(f[1])) + '</b><span>' + esc(tx(f[2])) + '</span></li>'; }).join('');
    if (window.LaboScene && !$('#scene svg')) LaboScene($('#scene'));
    set('placesLbl', tx(V.places));
    var p = V.placeList.map(function (k) { var o = org(k); return o.url ? '<a href="' + o.url + '"' + EXT + '>' + esc(o.name) + '</a>' : '<span>' + esc(o.name) + '</span>'; }).join('');
    $('#places').innerHTML = p + p.replace(/<(a|span)( |>)/g, '<$1 aria-hidden="true" tabindex="-1"$2');
  }
  var reelT, reelI = 0;
  function rReel() {
    var reel = $('#reel'), dots = $('#reelDots');
    reel.innerHTML = D.hero.map(function (f, i) { var g = D.gallery.filter(function (x) { return x.f === f; })[0]; return '<img src="assets/img/g/' + f + '.webp" alt="' + esc(tx(g.cap)) + '"' + (i ? ' loading="lazy"' : ' fetchpriority="high"') + ' width="1440" height="900"' + (i === reelI ? ' class="on"' : '') + '>'; }).join('');
    dots.innerHTML = D.hero.map(function (f, i) { return '<button type="button" data-reel="' + i + '" aria-label="' + (i + 1) + '"' + (i === reelI ? ' aria-current="true"' : '') + '></button>'; }).join('');
    showReel(reelI);
  }
  function showReel(i) {
    reelI = (i + D.hero.length) % D.hero.length;
    document.querySelectorAll('#reel img').forEach(function (im, k) { im.classList.toggle('on', k === reelI); });
    document.querySelectorAll('#reelDots button').forEach(function (b, k) { if (k === reelI) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    var f = D.hero[reelI], g = D.gallery.filter(function (x) { return x.f === f; })[0];
    set('hUrl', g.c ? 'auzanasarudin.github.io/portofolio-1/demos/' + g.c : 'auzanasarudin.github.io/laboru');
    clearTimeout(reelT);
    if (!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) reelT = setTimeout(function () { showReel(reelI + 1); }, 4200);
  }
  function rGallery() {
    set('s1a', lang === 'id' ? 'Semua cuplikan' : 'All screenshots'); set('s1lead', lang === 'id' ? 'Klik untuk memperbesar.' : 'Click to enlarge.');
    $('#filters').innerHTML = V.filters.map(function (f) { return '<button type="button" data-filter="' + f[0] + '" aria-pressed="' + (gFilter === f[0]) + '">' + esc(tx(f[1])) + '</button>'; }).join('');
    $('#gal').innerHTML = D.gallery.map(function (g, i) {
      var tag = g.t === 'laboru' ? 'LABORU' : g.t === 'sistem' ? 'Demo' : (g.c ? tx(caseById(g.c).name) : 'Demo');
      return '<button type="button" class="tile' + (g.s[1] > g.s[0] ? ' tall' : '') + '" data-g="' + i + '"' + (tileHidden(g, i) ? ' hidden' : '') + '>' +
        (g.s[1] > g.s[0] ? '<img class="bg" src="assets/img/g/' + g.f + '-s.webp" loading="lazy" decoding="async" alt="">' : '') +
        '<img src="assets/img/g/' + g.f + '-s.webp" width="' + g.s[0] + '" height="' + g.s[1] + '" loading="lazy" decoding="async" alt="">' +
        '<span class="cap"><small>' + esc(tag) + '</small><b>' + esc(tx(g.cap)) + '</b></span></button>';
    }).join('') + '';
    syncMore();
  }
  function tileHidden(g, i) { return gFilter !== 'all' ? g.t !== gFilter : (!gAll && i >= gLimit()); }
  function syncMore() {
    var b = $('#galMore'), n = D.gallery.length;
    if (!b) return;
    b.hidden = gFilter !== 'all' || gAll || n <= gLimit();
    b.textContent = (lang === 'id' ? 'Lihat semua ' + n + ' cuplikan' : 'See all ' + n + ' previews') + ' ↓';
  }
  function rRecognition() {
    set('s2n', V.s2.n); set('s2a', tx(V.s2.a)); set('s2b', tx(V.s2.b)); set('s2sub', tx(V.s2.bigSub));
    $('#awards').innerHTML = V.awards.map(function (a) { return '<li><b>' + esc(tx(a[1])) + '</b><span>' + esc(tx(a[2])) + (a[3] ? ' · <a href="' + a[3] + '"' + EXT + '>' + (lang === 'id' ? 'sumber' : 'source') + ' ↗</a>' : '') + '</span><i>' + esc(tx(a[0])) + '</i></li>'; }).join('');
  }
  function rBehind() {
    var s = V.s3; set('s3n', s.n); set('s3a', tx(s.a)); set('s3b', tx(s.b)); set('s3text', tx(s.text)); set('s3quote', tx(s.quote));
    $('#pillars').innerHTML = s.pillars.map(function (p, i) { return '<article class="pillar"><span>' + ('0' + (i + 1)).slice(-2) + '</span><h3>' + esc(tx(p[0])) + '</h3><p>' + esc(tx(p[1])) + '</p></article>'; }).join('');
    set('stdLbl', tx(s.stdLbl)); set('s3who', tx(s.who));
    $('#std').innerHTML = s.std.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
  }
  function rJourney() {
    var s = V.s4; set('s4n', s.n); set('s4a', tx(s.a)); set('s4b', tx(s.b)); set('w1', tx(s.w1)); set('w2', tx(s.w2));
    $('#tl').innerHTML = V.outline.map(function (t) { return '<li' + (t[3] ? ' class="now"' : '') + '><span class="y">' + esc(t[0]) + '</span><div><b>' + esc(tx(t[1])) + '</b><span>' + esc(tx(t[2])) + '</span></div></li>'; }).join('');
    $('#wins').innerHTML = V.wins.map(function (w) { return '<li>' + esc(tx(w)) + '</li>'; }).join('');
  }
  function rLaboru() {
    var s = V.s5; set('s5n', s.n); set('s5a', tx(s.a)); set('s5b', tx(s.b)); set('s5text', tx(s.text));
    var a = $('#s5cta'); a.href = D.links.laboru; a.innerHTML = esc(tx(s.cta)) + ' <span aria-hidden="true">↗</span>';
    $('#laboBig').innerHTML = window.LaboSprite ? LaboSprite.svg('happy', 120) : '';
    $('#phones').innerHTML = ['lb-ratrace', 'lb-title', 'lb-pet'].map(function (f) { var i = D.gallery.map(function (g) { return g.f; }).indexOf(f); return '<button type="button" class="phone" data-g="' + i + '" aria-label="' + esc(tx(D.gallery[i].cap)) + '"><img src="assets/img/g/' + f + '-s.webp" loading="lazy" decoding="async" alt=""></button>'; }).join('');
  }
  function rContact() {
    var s = V.s6, p = D.person; set('s6a', tx(s.a)); set('s6b', tx(s.b)); set('s6text', tx(s.text)); set('s6side', tx(s.side)); set('s6deep', tx(s.deep)); set('deepIntro', tx(V.deepIntro)); set('cBase', tx(p.base));
    var row = function (lbl, val, href, extra) { return '<li><span class="c-lbl">' + esc(lbl) + '</span>' + (href ? '<a class="c-val" href="' + href + '"' + (/^https?:/.test(href) ? EXT : '') + '>' + esc(val) + ' <span aria-hidden="true">↗</span></a>' : '<span class="c-val">' + esc(val) + '</span>') + (extra || '') + '</li>'; };
    $('#chan').innerHTML = row('Email', p.email, 'mailto:' + p.email, '<button type="button" class="btn sm" id="copyMail">' + esc(T('btn.copy')) + '</button>') +
      row('LinkedIn', 'Auzan Asarudin', p.linkedin) + row('Instagram', '@laboru_id', D.links.laboruInstagram) +
      (p.whatsapp ? row('WhatsApp', '+' + p.whatsapp.replace(/\D/g, ''), 'https://wa.me/' + p.whatsapp.replace(/\D/g, '')) : '');
    if (window.LaboSprite) { $('#cLabo').innerHTML = LaboSprite.svg('happy', 64); $('#nbLabo').innerHTML = LaboSprite.svg('wow', 110); }
    var n = V.nudge; set('nbA', tx(n.a)); set('nbText', tx(n.text)); set('nbBubble', tx(n.bubble)); $('#nbCta').innerHTML = esc(tx(n.cta)) + AR;
    var sel = $('#f-topic'), cur = sel.selectedIndex;
    sel.innerHTML = D.t.form.topics.map(function (t, i) { return '<option value="' + i + '">' + esc(tx(t)) + '</option>'; }).join('');
    if (cur >= 0) sel.selectedIndex = cur;
    $('#f-msg').placeholder = T('form.ph');
    $('#footLinks').innerHTML = '<a href="' + p.linkedin + '"' + EXT + '>LinkedIn</a><a href="' + D.links.laboru + '"' + EXT + '>LABORU</a><a href="' + D.links.zonion + '"' + EXT + '>Z-ONION</a>' +
      D.cases.map(function (c) { return '<a href="' + c.demo + '">' + esc(tx(c.name)) + '</a>'; }).join('') + '<a href="#top">' + esc(T('foot.top')) + '</a>';
  }

  /* ---------------- deep (reading + offers) ---------------- */
  function rDeep() {
    var stLbl = { built: T('lbl.built'), progress: T('lbl.progress'), research: T('lbl.research'), planned: T('lbl.planned') };
    $('#caps').innerHTML = '<thead><tr><th>' + esc(T('lbl.no')) + '</th><th>' + esc(T('lbl.cap')) + '</th><th>' + esc(T('lbl.evidence')) + '</th><th>' + esc(T('lbl.level')) + '</th></tr></thead><tbody>' +
      D.caps.map(function (c, i) { return '<tr><td class="n">' + ('0' + (i + 1)).slice(-2) + '</td><td><b>' + esc(tx(c[0])) + '</b></td><td>' + esc(tx(c[1])) + '</td><td><span class="lv ' + c[2] + '">' + esc(tx(D.levels[c[2]])) + '</span></td></tr>'; }).join('') + '</tbody>';
    $('#path').innerHTML = D.path.map(function (p) { return '<li><b>' + esc(tx(p.h)) + '</b><span>' + p.items.map(function (i) { return esc(tx(i)); }).join('<br>') + '</span></li>'; }).join('');
    $('#probs').innerHTML = D.problems.map(function (p) { var c = caseById(p.to); return '<article class="prob"><q>' + esc(tx(p.q)) + '</q><p>' + esc(tx(p.a)) + '</p><a class="tlink" href="#case-' + c.id + '">' + esc(tx(c.name)) + AR + '</a></article>'; }).join('');
    $('#cases').innerHTML = D.cases.map(function (c, i) {
      var box = function (h, body, wide) { return '<div class="box' + (wide ? ' wide' : '') + '"><h4>' + esc(h) + '</h4>' + body + '</div>'; };
      return '<article class="case" id="case-' + c.id + '"><figure class="fig"><a href="' + c.demo + '"><img src="' + c.img + '.webp" srcset="' + c.img + '-800.webp 800w, ' + c.img + '.webp 1600w" sizes="(max-width:1050px) 94vw, 700px" width="1600" height="1040" loading="lazy" decoding="async" alt="' + esc(c.name + ' — ' + tx(c.title)) + '"></a><figcaption>Fig. ' + (i + 1) + ' · ' + esc(tx(c.name)) + ' · ' + esc(T('lbl.demoNote')) + '</figcaption></figure>' +
        '<div><p class="eyebrow">' + esc(tx(c.kicker)) + '</p><h3>' + esc(tx(c.name)) + '</h3><p class="ttl">' + esc(tx(c.title)) + '</p><p class="sum">' + esc(tx(c.summary)) + '</p><ul class="ticks">' + c.bullets.map(function (b) { return '<li>' + esc(tx(b)) + '</li>'; }).join('') + '</ul><div class="acts"><a class="btn pri" href="' + c.demo + '">' + esc(T('btn.demo')) + AR + '</a></div></div>' +
        '<div class="detail">' + box(T('lbl.context'), '<p>' + esc(tx(c.context)) + '</p>') + box(T('lbl.problem'), '<p>' + esc(tx(c.problem)) + '</p>') +
        box(T('lbl.approach'), '<ol>' + c.approach.map(function (a) { return '<li>' + esc(tx(a)) + '</li>'; }).join('') + '</ol>') +
        box(T('lbl.status'), '<ul class="sts">' + c.status.map(function (s) { return '<li><span>' + esc(tx(s[0])) + '</span><span class="tagst ' + s[1] + '">' + esc(stLbl[s[1]]) + '</span></li>'; }).join('') + '</ul>') +
        box(T('lbl.arch'), '<div class="pipe">' + c.arch.map(function (a) { return '<span>' + esc(tx(a)) + '</span>'; }).join('') + '</div>', true) +
        (c.qa ? box(T('lbl.qa'), '<dl class="qa">' + c.qa.map(function (q) { return '<div><dt>' + esc(tx(q[0])) + '</dt><dd>' + esc(tx(q[1])) + '</dd></div>'; }).join('') + '</dl>', true) : '') +
        box(T('lbl.stack'), '<div class="chips">' + c.stack.map(function (s) { return '<span class="chip">' + esc(s) + '</span>'; }).join('') + '</div>') + box(T('lbl.data'), '<p>' + esc(tx(c.limits)) + '</p>') + '</div></article>';
    }).join('');
    $('#more').innerHTML = D.more.map(function (m) {
      var act = m.wip ? '<span class="pill">' + esc(T('lbl.wip')) + '</span>' : m.link ? '<a class="tlink" href="' + D.links[m.link] + '"' + EXT + '>' + esc(T('btn.' + m.cta)) + AR + '</a>' : '<a class="tlink" href="' + m.href + '">' + esc(T('btn.' + m.cta)) + AR + '</a>';
      return '<article class="box"><span class="chip" style="align-self:flex-start">' + esc(m.tag) + '</span><b>' + esc(tx(m.name)) + '</b><p>' + esc(tx(m.text)) + '</p><div class="acts">' + act + '</div></article>';
    }).join('');
    $('#method').innerHTML = D.method.map(function (m) { return '<li><b>' + esc(tx(m.h)) + '</b><span>' + esc(tx(m.text)) + '</span></li>'; }).join('');
    var r = D.research;
    $('#research').innerHTML = '<div class="about"><div class="story"><p><b>' + esc(tx(r.title)) + '.</b> ' + esc(tx(r.text)) + '</p><p><span class="tagst progress">' + esc(T('lbl.progress')) + '</span></p></div><div class="tw"><table class="t"><tbody>' + r.points.map(function (p) { return '<tr><td class="n">' + esc(tx(p[0])) + '</td><td>' + esc(tx(p[1])) + '</td></tr>'; }).join('') + '</tbody></table></div></div>';
    $('#story').innerHTML = D.story.map(function (p) { return '<p>' + esc(tx(p)) + '</p>'; }).join('');
    $('#beliefs').innerHTML = D.beliefs.map(function (b) { return '<li>' + esc(tx(b)) + '</li>'; }).join('');
    var who = function (k, fallback) { return k === 'hcmi' && !D.person.employerPublic ? '<span class="olink">' + esc(tx(fallback)) + '</span>' : orgLink(k); };
    $('#timeline').innerHTML = D.timeline.map(function (t) { return '<li' + (t.now ? ' class="now"' : '') + '><span class="y">' + esc(t.y) + '</span><div><b>' + esc(tx(t.what)) + '</b><p class="at">' + who(t.o, t.where) + ' <small>' + esc(tx(t.where)) + '</small></p><p>' + esc(tx(t.text)) + '</p></div></li>'; }).join('');
    $('#edu').innerHTML = D.education.map(function (e) { return '<article class="box"><p class="eyebrow">' + esc(e.y) + '</p><h4 class="eh">' + esc(tx(e.h)) + '</h4><p class="at">' + orgLink(e.o) + '</p><p class="sub">' + esc(tx(e.sub)) + '</p><ul class="ticks">' + e.items.map(function (i) { return '<li>' + esc(tx(i)) + '</li>'; }).join('') + '</ul></article>'; }).join('');
    $('#certs').innerHTML = '<tbody>' + D.certs.map(function (c) { return '<tr><td><b>' + esc(tx(c.h)) + '</b><small>' + esc(tx(c.by)) + '</small></td><td class="r n">' + esc(c.y) + '</td></tr>'; }).join('') + '</tbody>';
    $('#orgs').innerHTML = D.orgs.map(function (o) { var h = esc(tx(o.h)), url = o.url || (o.o && org(o.o).url); return '<article class="box"><b>' + (url ? '<a href="' + url + '"' + EXT + '>' + h + ' ↗</a>' : h) + '</b><p>' + esc(tx(o.text)) + '</p></article>'; }).join('');
    $('#faqList').innerHTML = D.faq.map(function (q) { return '<details class="q"><summary>' + esc(tx(q[0])) + '</summary><p>' + esc(tx(q[1])) + '</p></details>'; }).join('');
    rProducts(); rServices();
  }
  function rProducts() {
    $('#showcase').innerHTML = D.showcase.map(function (p) { return '<article class="feat sc"><a class="shots" href="' + p.demo + '"><img src="' + p.img + '" width="1440" height="900" loading="lazy" alt="' + esc(tx(p.name)) + '"></a><div><p class="eyebrow">LABORU · ' + esc(T('lbl.demoNote')) + '</p><h3>' + esc(tx(p.name)) + '</h3><p>' + esc(tx(p.text)) + '</p><ul class="ticks">' + p.bullets.map(function (b) { return '<li>' + esc(tx(b)) + '</li>'; }).join('') + '</ul><div class="acts"><a class="btn pri" href="' + p.demo + '">' + esc(T('btn.demo')) + AR + '</a>' + (p.href ? '<a class="btn ghost" href="' + p.href + '" data-brief="10" data-note="' + esc(tx(p.name)) + '">' + esc(tx(p.priceTxt)) + '</a>' : '<a class="btn ghost" href="' + buy(p.k) + '">' + esc(T('btn.buy')) + '</a>') + '</div></div></article>'; }).join('');
    var f = D.featured;
    $('#featured').innerHTML = '<div class="feat"><div class="shots"><img src="' + f.img + '" width="1280" height="720" loading="lazy" alt="' + esc(f.name) + '"><img src="' + f.img2 + '" width="960" height="540" loading="lazy" alt=""></div><div><p class="eyebrow">LABORU</p><h3>' + esc(f.name) + '</h3><p>' + esc(tx(f.text)) + '</p><div class="tiers">' + f.tiers.map(function (t) { return '<div class="tier"><b>' + esc(t.name) + '</b><span>' + esc(tx(t.sub)) + '</span><div class="pr">' + price(t.k) + '</div></div>'; }).join('') + '</div><div class="acts"><a class="btn pri" href="' + D.links.laboru + '"' + EXT + '>' + esc(tx(f.cta)) + AR + '</a></div></div></div>';
    var n = f.tiers.length + D.products.length;
    $('#catalog').innerHTML = esc(lang === 'id' ? n + ' produk sekali bayar: template CV, toolkit Excel, ebook, dan aplikasi. Daftar dan harganya ada di halaman Harga.' : n + ' one-time products: CV templates, Excel toolkits, ebooks and apps. The list and prices are on the Prices page.') + ' <a class="tlink" href="harga/#k-produk">' + esc(T('btn.prices')) + AR + '</a>';
    $('#pipeline').innerHTML = D.pipeline.map(function (p) { return '<article class="pcard"><span class="pill" style="align-self:flex-start">' + esc(T('lbl.prep')) + '</span><b>' + esc(p.name) + '</b><p>' + esc(tx(p.text)) + '</p><div class="foot"><a class="tlink" href="#kontak" data-brief="7" data-note="' + esc(p.name) + '">' + esc(T('btn.notify')) + '</a></div></article>'; }).join('');
  }
  function rServices() {
    var C = D.catalog;
    $('#services').innerHTML = C.cats.map(function (c) {
      var ex = c.svc ? D.services.map(function (s) { return tx(s.name); }) : C.items.filter(function (i) { return i.c === c.k; }).map(function (i) { return i.n; });
      return '<article class="svc" id="cat-' + c.k + '"><h3>' + esc(tx(c.n)) + '</h3><p class="pb">' + esc(tx(c.d)) + '</p><ul class="ticks" style="margin:4px 0 6px">' + ex.slice(0, 3).map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>' +
        '<div class="meta">' + ex.length + (lang === 'id' ? ' jasa' : ' services') + '</div><div class="acts"><a class="btn sm" href="harga/#k-' + c.k + '">' + esc(T('btn.prices')) + AR + '</a></div></article>';
    }).join('');
  }
  var seg = null;
  var svcBy = function (id) { return D.services.filter(function (x) { return x.id === id; })[0]; };
  var ICON = { monitor: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="9" width="36" height="24" rx="4"/><path d="M12 26l6-7 6 4 6-9 6 5"/><path d="M18 39h12M24 33v6"/></svg>', auto: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="7"/><path d="M24 7v6M24 35v6M7 24h6M35 24h6M12 12l4 4M32 32l4 4M12 36l4-4M32 16l4-4"/></svg>', tools: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 38l14-14M26 12a8 8 0 1 0 10 10l-6-2-2-6z"/><rect x="28" y="30" width="12" height="10" rx="2"/></svg>', reverse: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 16l14-8 14 8v16l-14 8-14-8z"/><path d="M10 16l14 8 14-8M24 24v16"/><circle cx="24" cy="8" r="1.5"/><circle cx="10" cy="32" r="1.5"/><circle cx="38" cy="32" r="1.5"/></svg>' };
  function segLink(k) { return location.origin + location.pathname + '?untuk=' + k; }
  function rSell() {
    var X = V.sell; set('offN', X.n); set('offA', tx(X.a)); set('offB', tx(X.b)); set('offLead', tx(X.lead));
    $('#segPick').innerHTML = D.segments.map(function (g, i) { return '<button type="button" role="tab" data-seg="' + g.k + '" aria-selected="' + (seg === g.k) + '"><small>0' + (i + 1) + '</small>' + esc(tx(g.n)) + '</button>'; }).join('');
    var g = D.segments.filter(function (x) { return x.k === seg; })[0];
    var demoBtns = function (g) { return g.demos.map(function (d) { return '<a class="btn sm" href="' + d[0] + '">' + esc(tx(d[1])) + AR + '</a>'; }).join(''); };
    $('#segBox').innerHTML = g ? '<div class="sg-grid"><div><p class="eyebrow">' + esc(tx(X.pain)) + '</p><p>' + esc(tx(g.pain)) + '</p></div><div><p class="eyebrow">' + esc(tx(X.win)) + '</p><p>' + esc(tx(g.win)) + '</p></div></div><p class="eyebrow" style="margin-top:14px">' + esc(tx(X.try)) + '</p><div class="acts">' + demoBtns(g) + '<button type="button" class="btn sm ghost" data-copyseg="' + g.k + '">' + esc(tx(X.copy)) + '</button></div>' : '';
    var order = g ? g.offers.concat(D.offers.map(function (o) { return o.k; }).filter(function (k) { return g.offers.indexOf(k) < 0; })) : D.offers.map(function (o) { return o.k; });
    $('#offers').innerHTML = order.map(function (k, i) {
      var o = D.offers.filter(function (x) { return x.k === k; })[0], sv = svcBy(o.svc), pr = '';
      return '<article class="offer' + (g && i === 0 ? ' top' : '') + '"><div class="of-ic">' + ICON[o.icon] + '</div><h3>' + esc(tx(o.n)) + '</h3><p class="of-tag">' + esc(tx(o.tag)) + '</p><p class="of-pain">' + esc(tx(o.pain)) + '</p><p class="eyebrow">' + esc(tx(X.build)) + '</p><ul class="ticks">' + o.build.map(function (b) { return '<li>' + esc(tx(b)) + '</li>'; }).join('') + '</ul>' +
        '<div class="of-demos">' + o.demos.map(function (d) { return '<a class="tlink" href="' + d[0] + '">' + esc(tx(d[1])) + AR + '</a>'; }).join('') + '</div>' +
        '<div class="of-foot"><div class="price"><small>' + esc(tx(X.from)) + '</small>' + pr + (sv && sv.per ? ' <small>' + esc(tx(sv.per)) + '</small>' : '') + '</div><div class="acts"><button type="button" class="btn sm" data-lab3d="' + o.lab + '">' + esc(tx(X.see3d)) + '</button><a class="btn sm pri" href="#kontak" data-brief="' + BRIEF[o.svc] + '" data-note="' + esc(tx(o.n)) + '">' + esc(tx(X.quote)) + AR + '</a><a class="btn sm ghost" href="harga/#' + o.svc + '">' + esc(T('btn.prices')) + '</a></div></div></article>';
    }).join('');
    var b = $('#untuk'); b.hidden = !g;
    if (g) $('#segBanner').innerHTML = '<p class="eyebrow">' + esc(tx(X.forU)) + '</p><h2 class="sb-h">' + esc(tx(g.n)) + '</h2><p class="lead">' + esc(tx(g.win)) + '</p><div class="acts"><a class="btn pri" href="#kontak" data-brief="7" data-note="' + esc(tx(g.n)) + '">' + esc(tx(X.book)) + AR + '</a>' + demoBtns(g) + '</div>';
    var Lb = V.lab; set('labN', Lb.n); set('labA', tx(Lb.a)); set('labB', tx(Lb.b)); set('labLead', tx(Lb.lead));
    $('#hlGrid').innerHTML = D.highlights.map(function (h) { return '<a class="hl" href="' + h.href + '"><span class="hl-img"><img src="assets/img/g/' + h.f + '-s.webp" width="720" height="450" loading="lazy" alt=""></span><span class="hl-kind">' + (h.kind === '3d' ? '3D' : (lang === 'id' ? 'Prediktif' : 'Predictive')) + '</span><b>' + esc(tx(h.t)) + '</b><span class="hl-d">' + esc(tx(h.d)) + '</span><span class="tlink">' + esc(T('btn.demo')) + AR + '</span></a>'; }).join('');
    var K = V.ks; set('ksA', tx(K.a)); set('ksB', tx(K.b)); set('ksLead', tx(K.lead)); set('ksBook', tx(K.book)); set('ksPrice', tx(K.price));
    $('#ksSteps').innerHTML = D.engage.steps.map(function (x) { return '<li><b>' + esc(tx(x[0])) + '</b><span>' + esc(tx(x[1])) + '</span></li>'; }).join('');
    $('#ksTrust').innerHTML = D.engage.trust.map(function (x) { return '<li>' + esc(tx(x)) + '</li>'; }).join('');
  }

  /* ---------------- Make Value Visible (Mendalam) ---------------- */
  function waLink(note) { var n = (D.person.whatsapp || '').replace(/\D/g, ''); return n ? 'https://wa.me/' + n + '?text=' + encodeURIComponent(tx(D.mvv.wa) + (note || '')) : '#kontak'; }
  function head(id, o, i) { set(id + 'N', ('0' + i).slice(-2) + ' · ' + tx(o.n)); set(id + 'A', tx(o.a)); set(id + 'B', tx(o.b)); set(id + 'Lead', tx(o.lead)); }
  function rMvv() {
    var M = D.mvv; if (!M || !$('#chainSteps')) return;
    head('nilai', M.chain, 1); head('untuk-siapa', M.personas, 2); head('tangga', M.ladder, 3); head('bukti', M.evidence, 4); head('ukur', M.measure, 5); head('kenapa-tidak', M.objections, 6); head('purnajual', M.after, 7);
    var dl = lang === 'id' ? 'Coba demo' : 'Try the demo';
    $('#chainSteps').innerHTML = M.chain.steps.map(function (x) { return '<li><b>' + esc(tx(x.h)) + '</b><span>' + esc(tx(x.d)) + '</span><small>' + esc(tx(x.x)) + '</small><a class="tlink" href="' + x.demo + '">' + dl + AR + '</a></li>'; }).join('');
    set('chainOut', tx(M.chain.out));
    $('#personaList').innerHTML = M.personas.list.map(function (p) { return '<article class="prob"><p class="eyebrow">' + esc(tx(p.who)) + '</p><q>' + esc(tx(p.q)) + '</q><p>' + esc(tx(p.proof)) + '</p><a class="tlink" href="' + p.to + '">' + (lang === 'id' ? 'Lihat buktinya' : 'See the proof') + AR + '</a></article>'; }).join('');
    var E = M.evidence;
    $('#evLevels').innerHTML = E.levels.map(function (l) { return '<li><b>' + esc(tx(l.h)) + '</b><span>' + esc(tx(l.d)) + '</span></li>'; }).join('');
    var badge = function (n, note) { return '<span class="lvn l' + n + '">L' + n + ' · ' + esc(tx(E.levels[n - 1].h)) + '</span>' + (note ? '<small>' + esc(tx(note)) + '</small>' : ''); };
    $('#evTable').innerHTML = '<thead><tr>' + E.head.map(function (h) { return '<th>' + esc(tx(h)) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      E.rows.map(function (r) { return '<tr><td><b>' + esc(tx(r[0])) + '</b></td><td>' + esc(tx(r[1])) + '</td><td>' + badge(r[2], lang === 'id' ? 'data sintetis' : 'synthetic data') + '</td><td>' + badge(r[3][0], r[3][1]) + '</td><td>' + esc(tx(r[4])) + '</td></tr>'; }).join('') + '</tbody>';
    set('evRule', tx(E.rule)); $('#evCta').innerHTML = esc(tx(E.cta)) + AR;
    var G = M.measure;
    $('#msDims').innerHTML = '<thead><tr><th>' + (lang === 'id' ? 'Dimensi' : 'Dimension') + '</th><th>' + (lang === 'id' ? 'Indikator' : 'Indicator') + '</th></tr></thead><tbody>' + G.dims.map(function (d) { return '<tr><td><b>' + esc(tx(d[0])) + '</b></td><td>' + esc(tx(d[1])) + '</td></tr>'; }).join('') + '</tbody>';
    $('#msForm').innerHTML = '<h4>' + (lang === 'id' ? 'RUMUS' : 'FORMULAS') + '</h4>' + G.formulas.map(function (f) { return '<p class="mv-f"><b>' + esc(tx(f[0])) + '</b><code>' + esc(tx(f[1])) + '</code></p>'; }).join('');
    $('#msKinds').innerHTML = G.kinds.map(function (k, i) { return '<div class="box"><h4>0' + (i + 1) + '</h4><b>' + esc(tx(k[0])) + '</b><p>' + esc(tx(k[1])) + '</p></div>'; }).join('');
    var Ld = M.ladder;
    $('#ladSteps').innerHTML = Ld.steps.map(function (x) { return '<li><span class="pill">' + esc(tx(x.t)) + '</span><b>' + esc(tx(x.h)) + '</b><span>' + esc(tx(x.d)) + '</span></li>'; }).join('');
    $('#ladTerms').innerHTML = Ld.terms.map(function (x) { return '<li>' + esc(tx(x)) + '</li>'; }).join('');
    var w = $('#ladWa'); w.href = waLink(''); w.innerHTML = esc(lang === 'id' ? 'Diskusi awal gratis via WhatsApp' : 'Free first call on WhatsApp') + AR; set('ladPrice', T('btn.prices'));
    $('#objList').innerHTML = M.objections.list.map(function (q, i) { return '<details class="q"><summary><span class="mv-i">' + ('0' + (i + 1)).slice(-2) + '</span>' + esc(tx(q[0])) + '</summary><p>' + esc(tx(q[1])) + '</p></details>'; }).join('');
    $('#afSteps').innerHTML = M.after.steps.map(function (x) { return '<li><b>' + esc(tx(x[0])) + '</b><span>' + esc(tx(x[1])) + '</span></li>'; }).join('');
    set('afQuote', tx(M.after.quote));
  }

  /* ---------------- waktu yang kembali (dua mode) + lipatan Mendalam ---------------- */
  function rImpact() {
    var I = D.mvv && D.mvv.impact; if (!I || !$('#wkGrid')) return;
    set('wkN', tx(I.n)); set('wkA', tx(I.a)); set('wkNote', tx(I.note));
    $('#wkGrid').innerHTML = I.list.map(function (x) {
      return '<article class="wk"><p class="wk-kind">' + esc(tx(x.kind)) + '</p><p class="wk-t"><s>' + esc(tx(x.t0)) + '</s><span aria-hidden="true">→</span><b>' + esc(tx(x.t1)) + '</b></p><p class="wk-what">' + esc(tx(x.what)) + '</p>' +
        '<button type="button" class="tlink only-overview" data-mode-btn="deep" data-anchor="' + x.to + '">' + esc(tx(I.more)) + AR + '</button><a class="tlink only-deep" href="' + x.demo + '">' + esc(T('btn.demo')) + AR + '</a></article>';
    }).join('');
    var byDemo = {}; I.list.forEach(function (x) { byDemo[x.demo] = x; });
    document.querySelectorAll('#hlGrid .hl').forEach(function (a) { var x = byDemo[a.getAttribute('href')]; if (x && !a.querySelector('.hl-imp')) { var b = document.createElement('span'); b.className = 'hl-imp'; b.textContent = tx(x.t0) + ' → ' + tx(x.t1) + ' · ' + tx(x.what); a.insertBefore(b, a.querySelector('b')); } });
    var OFF = { monitor: 1, auto: 3, tools: 0 };
    document.querySelectorAll('#offers .offer').forEach(function (o) { var t = o.querySelector('.of-tag'), btn = o.querySelector('[data-lab3d]'), k = btn && btn.getAttribute('data-lab3d'), x = I.list[OFF[k]]; if (x != null && t && !o.querySelector('.hl-imp')) t.insertAdjacentHTML('afterend', '<p class="hl-imp">' + esc(tx(x.t0) + ' → ' + tx(x.t1) + ' · ' + tx(x.what)) + '</p>'); });
    document.querySelectorAll('.case').forEach(function (c) { var x = I.list.filter(function (y) { return 'case-' === c.id.slice(0, 5) && y.to === c.id; })[0], tl = c.querySelector('.ttl'); if (x && tl && !c.querySelector('.hl-imp')) tl.insertAdjacentHTML('afterend', '<p class="hl-imp">' + esc(tx(x.t0) + ' → ' + tx(x.t1) + ' · ' + tx(x.what)) + '</p>'); });
  }
  function fold() {
    var close = lang === 'id' ? 'Tutup detail' : 'Hide details';
    var NM = { tentang: ['Buka cerita saya', 'Open my story'], perjalanan: ['Buka perjalanan kerja', 'Open my career path'], laboru: ['Buka cerita LABORU', 'Open the LABORU story'] };
    var mk = function (host, body, extraCls) {
      var sc = host.closest('section'), nm = !extraCls && sc && NM[sc.id], open = nm ? nm[lang === 'id' ? 0 : 1] : (lang === 'id' ? 'Buka detail' : 'Show details');
      var btn = host.querySelector(':scope > .fold-btn');
      if (!btn) { btn = document.createElement('button'); btn.type = 'button'; btn.className = 'btn ghost sm fold-btn' + (extraCls || ''); btn.setAttribute('aria-expanded', 'false'); body.hidden = true; body.after(btn); btn.addEventListener('click', function () { var o = btn.getAttribute('aria-expanded') !== 'true'; btn.setAttribute('aria-expanded', String(o)); body.hidden = !o; btn.textContent = btn.getAttribute(o ? 'data-c' : 'data-o') + (o ? ' ▴' : ' ▾'); }); }
      btn.setAttribute('data-o', open); btn.setAttribute('data-c', close);
      var o = btn.getAttribute('aria-expanded') === 'true'; btn.textContent = (o ? close : open) + (o ? ' ▴' : ' ▾');
    };
    document.querySelectorAll('section.fold > .wrap').forEach(function (w) {
      var body = w.querySelector(':scope > .fold-body');
      if (!body) { body = document.createElement('div'); body.className = 'fold-body'; var kids = [].slice.call(w.children).filter(function (k) { return !k.classList.contains('sh') && !(k.classList.contains('num') && !k.closest('.sh')); }); if (!kids.length) return; kids[0].before(body); kids.forEach(function (k) { body.appendChild(k); }); }
      mk(w, body);
    });
    document.querySelectorAll('.case > .detail').forEach(function (d) { var wrap = d.parentNode.querySelector(':scope > .fold-btn'); mk(d.parentNode, d, ' case-fold'); });
  }
  function unfoldTo(el) { var b = el && el.closest('.fold-body, .detail'); if (b && b.hidden) { var btn = b.nextElementSibling; if (btn && btn.classList.contains('fold-btn')) btn.click(); } var s = el && el.closest('section.fold'); if (s && el === s) { var f = s.querySelector('.fold-body'); if (f && f.hidden) f.nextElementSibling.click(); } }

  function rWaste() {
    var W = D.mvv && D.mvv.waste; if (!W || !$('#wsTables')) return;
    var fmt = function (m) { var id = lang === 'id'; if (m >= 1440 && m % 480 === 0 && m >= 2400) return (m / 480) + (id ? ' hari kerja' : ' workdays'); if (m >= 480 && m % 480 === 0) return (m / 480) + (id ? ' hari' : (m === 480 ? ' day' : ' days')); if (m >= 60 && m % 60 === 0) return (m / 60) + (id ? ' jam' : (m === 60 ? ' hour' : ' hours')); return m + (id ? ' menit' : ' min'); };
    var hrs = function (x) { return (x.b - x.a) * x.f / 60; }, n1 = function (v) { return Math.round(v).toLocaleString(lang === 'id' ? 'id-ID' : 'en-US'); };
    var freq = function (f) { return f < 1 ? (lang === 'id' ? '2× setahun' : '2× a year') : f + '×'; };
    var tot = 0, roles = W.roles.map(function (r) { var h = r.items.reduce(function (a, x) { return a + hrs(x); }, 0); tot += h; return [r, h]; });
    set('wasteN', '00 · ' + tx(W.n)); set('wasteA', tx(W.a)); set('wasteB', tx(W.b)); set('wasteLead', tx(W.lead)); set('wsNote', tx(W.note));
    $('#wsRoles').innerHTML = roles.map(function (x) { return '<div class="ws-r"><b>±' + n1(x[1]) + '</b><span>' + (lang === 'id' ? 'jam/bulan · ' : 'h/month · ') + esc(tx(x[0].r)) + '</span></div>'; }).join('');
    $('#wsTables').innerHTML = roles.map(function (x) {
      var r = x[0], items = r.items.slice().sort(function (p, q) { return hrs(q) - hrs(p); });
      return '<h3 class="h3 ws-h">' + esc(tx(r.r)) + '</h3><div class="tw"><table class="t"><thead><tr>' + W.head.map(function (h) { return '<th>' + esc(tx(h)) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        items.map(function (i) { return '<tr><td><b>' + esc(tx(i.w)) + '</b>' + (i.ok ? '' : ' <span class="lvn l1">' + esc(tx(W.est)) + '</span>') + '<small><a class="tlink" href="' + i.demo + '">' + esc(T('btn.demo')) + AR + '</a></small></td><td class="n">' + esc(fmt(i.b)) + ' → <b class="ws-a">' + esc(fmt(i.a)) + '</b></td><td class="n">' + freq(i.f) + '</td><td class="r"><b>' + n1(hrs(i)) + '</b></td></tr>'; }).join('') + '</tbody></table></div>';
    }).join('');
    var t = $('#wkTotal'); if (t) t.innerHTML = '<b>±' + n1(tot) + '</b> ' + esc(lang === 'id' ? 'jam kerja per bulan bisa kembali di ' + W.roles.length + ' bagian (perkiraan).' : 'work hours a month can come back across ' + W.roles.length + ' sections (estimate).') + ' <button type="button" class="tlink only-overview" data-mode-btn="deep" data-anchor="waste">' + esc(lang === 'id' ? 'Lihat cara hitung & 19 pekerjaannya' : 'See the method & all 19 tasks') + AR + '</button>';
  }

  /* pratinjau 3D: klip hanya diunduh saat terlihat, dan tidak diputar bila pengunjung minta hemat data atau gerak minimal */
  var p3Io;
  function rP3d() {
    var P = D.p3d; if (!P || !$('#p3Grid')) return;
    var U = 'demos/pabrik-3d/', diam = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection && navigator.connection.saveData;
    set('p3A', tx(P.a)); set('p3B', tx(P.b)); set('p3Lead', tx(P.lead));
    $('#p3Grid').innerHTML = P.list.map(function (x, i) {
      var im = x.v ? 'assets/klip/' + x.v + '.webp' : U + 'foto/' + x.f + '-s.webp';
      return '<a class="p3-t' + (i ? '' : ' big') + '" href="' + U + 'index.html#' + x.ke + '"><img src="' + im + '" width="' + (i ? 720 : 960) + '" height="' + (i ? 450 : 600) + '" loading="lazy" decoding="async" alt="">' +
        (x.v && !diam ? '<video data-src="assets/klip/' + x.v + '.mp4" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>' : '') +
        '<span class="cap"><small>' + esc(tx(x.g)) + '</small><b>' + esc(tx(x.t)) + '</b></span></a>';
    }).join('');
    $('#p3Act').innerHTML = '<a class="btn pri" href="' + U + 'index.html?3d#pabrik">' + esc(tx(P.btn)) + AR + '</a><span class="note">' + esc(tx(P.size)) + '</span>';
    if (p3Io) p3Io.disconnect();
    if (!('IntersectionObserver' in window)) return;
    p3Io = new IntersectionObserver(function (es) { es.forEach(function (e) {
      var v = e.target; if (!e.isIntersecting) return v.pause();
      if (!v.src) { v.src = v.getAttribute('data-src'); v.muted = true; v.addEventListener('playing', function () { v.classList.add('on'); }, { once: true }); }
      var p = v.play(); if (p) p.catch(function () {});
    }); }, { threshold: .35 });
    document.querySelectorAll('#p3Grid video').forEach(function (v) { p3Io.observe(v); });
  }

  var ftG = 'all', ftAll = false;
  function rFeats() {
    var F = D.mvv && D.mvv.feats; if (!F || !$('#ftGrid')) return;
    set('ftN', tx(F.n)); set('ftA', tx(F.a)); set('ftB', tx(F.b)); set('ftLead', tx(F.lead)); set('ftNote', tx(F.note));
    var deep = mode === 'deep', gn = {}; F.groups.forEach(function (g) { gn[g.k] = tx(g.n); });
    $('#ftF').innerHTML = [['all', tx(F.all)]].concat(F.groups.map(function (g) { return [g.k, tx(g.n)]; })).map(function (g) { return '<button type="button" data-ftg="' + g[0] + '" aria-pressed="' + (ftG === g[0]) + '">' + esc(g[1]) + '</button>'; }).join('');
    var list = deep ? F.list.filter(function (x) { return ftG === 'all' || x.g === ftG; }) : F.ov.map(function (id) { return F.list.filter(function (x) { return x.id === id; })[0]; });
    /* HP: Mendalam mulai dari 6 kartu, sisanya dibuka lewat tombol */
    var rest = deep && !ftAll && ftG === 'all' && window.innerWidth <= 620 ? list.length - 6 : 0; if (rest > 0) list = list.slice(0, 6);
    $('#ftGrid').innerHTML = list.map(function (x) {
      return '<article class="ft"><a class="ft-img" href="' + x.demo + '"><img loading="lazy" src="assets/img/fitur/' + x.img + '.webp" alt="' + esc(tx(x.n)) + '" width="1200" height="750"></a><div class="ft-b"><p class="wk-kind">' + esc(gn[x.g]) + '</p>' +
        '<p class="wk-t"><s>' + esc(tx(x.t0)) + '</s><span aria-hidden="true">→</span><b>' + esc(tx(x.t1)) + '</b></p><h3 class="ft-n">' + esc(tx(x.n)) + '</h3>' +
        (deep ? '<p class="ft-p"><span>' + esc(tx(F.pain)) + '</span>' + esc(tx(x.pain)) + '</p><p class="ft-p ok"><span>' + esc(tx(F.does)) + '</span>' + esc(tx(x.does)) + '</p><a class="tlink" href="' + x.demo + '">' + esc(tx(F.open)) + AR + '</a>' : '') + '</div></article>';
    }).join('') + (deep ? (rest > 0 ? '<p class="ft-more"><button type="button" class="btn" data-ftall>' + (lang === 'id' ? 'Lihat ' + rest + ' fitur lainnya' : 'See ' + rest + ' more features') + ' ↓</button></p>' : '') : '<p class="ft-more"><button type="button" class="btn" data-mode-btn="deep" data-anchor="fitur">' + esc(tx(F.more)) + AR + '</button></p>');
  }
  function renderAll() { rChrome(); rHero(); rReel(); rGallery(); rRecognition(); rBehind(); rJourney(); rLaboru(); rContact(); rSell(); rDeep(); rMvv(); rImpact(); rWaste(); rP3d(); rFeats(); fold(); reveal(); document.dispatchEvent(new CustomEvent('site:render')); }

  /* ---------------- lightbox ---------------- */
  function openLb(i) {
    lbList = D.gallery.map(function (g, k) { return k; }).filter(function (k) { return gFilter === 'all' || D.gallery[k].t === gFilter || D.gallery[k].t === 'laboru' && D.gallery[i].t === 'laboru'; });
    if (lbList.indexOf(i) < 0) lbList = D.gallery.map(function (g, k) { return k; });
    lbIdx = lbList.indexOf(i); showLb(); $('#lb').hidden = false; document.body.style.overflow = 'hidden'; $('#lbClose').focus();
  }
  function showLb() {
    var g = D.gallery[lbList[lbIdx]], c = g.c && caseById(g.c);
    $('#lbImg').src = 'assets/img/g/' + g.f + '.webp'; $('#lbImg').width = g.s[0] * 2; $('#lbImg').height = g.s[1] * 2; $('#lbImg').alt = tx(g.cap); $('#lbImg').className = g.s[1] > g.s[0] ? 'tall' : ''; $('#lbImg').parentNode.scrollLeft = 0; set('lbCap', tx(g.cap));
    $('#lbActs').innerHTML = g.demo ? '<a class="btn pri sm" href="' + g.demo + '">' + esc(tx(V.open)) + AR + '</a>' : c ? '<a class="btn pri sm" href="' + c.demo + '">' + esc(tx(V.open)) + AR + '</a><button type="button" class="btn sm" data-go-deep="case-' + c.id + '" data-lb="close">' + esc(tx(V.readCase)) + '</button>' : '<a class="btn pri sm" href="' + D.links.laboru + '"' + EXT + '>LABORU ↗</a>';
    $('#lbClose').setAttribute('aria-label', tx(V.close));
  }
  function closeLb() { $('#lb').hidden = true; document.body.style.overflow = ''; }

  /* ---------------- sheet + language ---------------- */
  function setHash() { var t = [lang === 'en' ? 'en' : '', mode === 'deep' ? 'deep' : ''].filter(Boolean).join('-'); try { history.replaceState(null, '', t ? '#' + t : location.pathname + location.search); } catch (e) { /* sandbox */ } }
  function setMode(m, anchor) {
    if (m !== 'deep' && m !== 'overview') return;
    var apply = function () {
      mode = m; root.setAttribute('data-mode', m); gAll = false; rChrome(); rGallery(); rFeats(); setHash(); reveal();
      var el = anchor && document.getElementById(anchor);
      if (el) unfoldTo(el);
      if (el && el.offsetParent !== null) el.scrollIntoView({ block: 'start' }); else window.scrollTo({ top: 0, behavior: 'instant' });
      document.dispatchEvent(new CustomEvent('site:mode', { detail: m }));
    };
    if (document.startViewTransition && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) document.startViewTransition(apply); else apply();
  }
  function setLang(l) { if (l !== 'id' && l !== 'en') return; lang = l; store.set('aa_lang', l); renderAll(); setHash(); document.dispatchEvent(new CustomEvent('site:lang', { detail: l })); }

  /* ---------------- reveal on scroll ---------------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' }) : null;
  function reveal() {
    if (!io) return;
    document.querySelectorAll('.sh, .tile, .awards li, .pillar, .quote, .tl li, .hist li, .wins li, .phone, .bignum, .stack, h2.one, .huge').forEach(function (el) { if (!el.classList.contains('rv')) { el.classList.add('rv'); var r = el.getBoundingClientRect(); if (r.top < innerHeight) el.classList.add('in'); else io.observe(el); } });
  }

  /* ---------------- contact ---------------- */
  var meN = 0, meT = 0;
  function briefText() { var t = $('#f-topic'); return (lang === 'id' ? 'Nama: ' : 'Name: ') + $('#f-name').value.trim() + '\n' + (lang === 'id' ? 'Perusahaan: ' : 'Company: ') + ($('#f-org').value.trim() || '-') + '\n' + (lang === 'id' ? 'Topik: ' : 'Topic: ') + t.options[t.selectedIndex].text + '\n\n' + $('#f-msg').value.trim() + '\n'; }
  function say(m) { set('formMsg', m); }
  function copy(text, done) { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); }); else done(false); }
  function prefill(idx, note) { var sel = $('#f-topic'), msg = $('#f-msg'); if (idx != null && sel.options[idx]) sel.selectedIndex = +idx; if (note && !msg.value.trim()) msg.value = (lang === 'id' ? 'Saya tertarik dengan: ' : 'I am interested in: ') + note + '. '; }

  document.addEventListener('click', function (e) {
    var t = e.target; if (!t.closest) return;
    var b = t.closest('[data-lang]'); if (b) return setLang(b.getAttribute('data-lang'));
    b = t.closest('[data-lb]'); if (b) { var k = b.getAttribute('data-lb'); if (k === 'close') closeLb(); if (k === 'prev') { lbIdx = (lbIdx - 1 + lbList.length) % lbList.length; showLb(); } if (k === 'next') { lbIdx = (lbIdx + 1) % lbList.length; showLb(); } }
    if (t.closest('[data-ftall]')) { ftAll = true; rFeats(); return; }
    b = t.closest('[data-ftg]'); if (b) { ftG = b.getAttribute('data-ftg'); rFeats(); return; }
    b = t.closest('[data-mode-btn]'); if (b) return setMode(b.getAttribute('data-mode-btn'), b.getAttribute('data-anchor'));
    b = t.closest('[data-go-deep]'); if (b) return setMode('deep', b.getAttribute('data-go-deep'));
    b = t.closest('[data-filter]'); if (b) { gFilter = b.getAttribute('data-filter'); document.querySelectorAll('[data-filter]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); document.querySelectorAll('#gal .tile').forEach(function (x) { var i = +x.getAttribute('data-g'); x.hidden = tileHidden(D.gallery[i], i); x.classList.add('in'); }); syncMore(); return; }
    if (t.id === 'galMore') { gAll = true; document.querySelectorAll('#gal .tile').forEach(function (x) { x.hidden = false; x.classList.add('in'); }); syncMore(); return; }
    b = t.closest('[data-seg]'); if (b) { seg = b.getAttribute('data-seg'); rSell(); return; }
    b = t.closest('[data-copyseg]'); if (b) { var u = segLink(b.getAttribute('data-copyseg')); return copy(u, function (ok) { b.textContent = ok ? tx(V.sell.copied) : u; }); }
    b = t.closest('[data-lab3d]'); if (b) { var lab = $('#fitur'); if (lab) lab.scrollIntoView({ block: 'start' }); return; }
    b = t.closest('[data-g]'); if (b) return openLb(+b.getAttribute('data-g'));
    b = t.closest('[data-reel]'); if (b) return showReel(+b.getAttribute('data-reel'));
    b = t.closest('[data-brief]'); if (b) prefill(b.getAttribute('data-brief'), b.getAttribute('data-note'));
    if (t.id === 'lb' ) closeLb();
    if (t.id === 'askLabo') return document.dispatchEvent(new CustomEvent('labo:open'));
    if (t.id === 'me') { meN = (Date.now() - meT < 1500) ? meN + 1 : 1; meT = Date.now(); if (meN >= 3) location.href = 'me/'; return; }
    if (t.id === 'copyMail') return copy(D.person.email, function (ok) { t.textContent = ok ? T('btn.copied') : D.person.email; setTimeout(function () { t.textContent = T('btn.copy'); }, 1600); });
    if (t.id === 'copyBrief') { if (!$('#f-name').value.trim() || !$('#f-msg').value.trim()) return say(T('form.need')); return copy(briefText(), function (ok) { say(ok ? T('btn.copied') : D.person.email); }); }
  });
  document.addEventListener('keydown', function (e) {
    if ($('#lb').hidden) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowRight') { lbIdx = (lbIdx + 1) % lbList.length; showLb(); }
    if (e.key === 'ArrowLeft') { lbIdx = (lbIdx - 1 + lbList.length) % lbList.length; showLb(); }
  });
  $('#brief').addEventListener('submit', function (e) {
    e.preventDefault();
    if (!$('#f-name').value.trim() || !$('#f-msg').value.trim()) return say(T('form.need'));
    say(T('form.emailLbl') + ' ' + D.person.email);
    location.href = 'mailto:' + D.person.email + '?subject=' + encodeURIComponent(T('form.subject') + ' — ' + $('#f-name').value.trim()) + '&body=' + encodeURIComponent(briefText());
  });
  function loadPrices() {
    if (!D.priceSheetId || !window.fetch || !window.AbortController) return;
    var ctl = new AbortController(); setTimeout(function () { ctl.abort(); }, 4000);
    fetch('https://docs.google.com/spreadsheets/d/' + D.priceSheetId + '/gviz/tq?tqx=out:csv', { signal: ctl.signal }).then(function (r) { return r.ok ? r.text() : Promise.reject(); }).then(function (txt) {
      var changed = false;
      txt.split(/\r?\n/).slice(1).forEach(function (line) { var c = line.match(/("([^"]|"")*"|[^,]*)(,|$)/g); if (!c || c.length < 5) return; c = c.map(function (x) { return x.replace(/,$/, '').replace(/^"|"$/g, '').replace(/""/g, '"').trim(); }); var k = c[0], n = Number(String(c[2]).replace(/[^0-9]/g, '')); if (D.prices[k] && n > 0) { D.prices[k] = [n, /^https?:\/\//.test(c[4]) ? c[4] : D.prices[k][1]]; changed = true; } });
      if (changed) rProducts();
    }).catch(function () { /* keep data.js prices */ });
  }

  /* ---------------- start ---------------- */
  root.classList.add('js');
  var h = location.hash.replace('#', ''), anchor = null;
  if (h && /^(en|id)?-?(deep)?$/.test(h)) { lang = /^en/.test(h) ? 'en' : /^id/.test(h) ? 'id' : (store.get('aa_lang') === 'en' ? 'en' : 'id'); if (/deep$/.test(h)) mode = 'deep'; }
  else { lang = store.get('aa_lang') === 'en' ? 'en' : 'id'; anchor = h; }
  try { var q = new URLSearchParams(location.search).get('untuk'); if (q && D.segments.some(function (x) { return x.k === q; })) { seg = q; mode = 'deep'; anchor = null; } } catch (e) { /* lama */ }
  root.setAttribute('data-mode', mode);
  renderAll();
  if (seg) { setHash(); window.scrollTo(0, 0); }
  if (anchor) { var el = document.getElementById(anchor); if (el) { if (el.offsetParent === null) { mode = 'deep'; root.setAttribute('data-mode', 'deep'); rChrome(); } el.scrollIntoView(); } }
  loadPrices();
  window.SiteAPI = { lang: function () { return lang; }, mode: function () { return mode; }, setMode: setMode, setLang: setLang, prefill: prefill, tx: tx, T: T };
})();
