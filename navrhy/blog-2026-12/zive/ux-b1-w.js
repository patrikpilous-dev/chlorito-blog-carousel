/* Chlorito B1 v2: mobilní kategorie. Nasazeno 2026-11-04. Jen do 767 px.
   v2: úpravy se použijí znovu po každém překreslení obsahu (filtry a řazení dkLab načítají stránku bez obnovení),
   Nejprodávanější bez štítku slevy. v3: text Zobrazit další kategorie.
   v4: sleduje jen přidání a odebrání prvků (ne změny tříd), méně práce při scrollu; skrývání Nejprodávanějších řeší CSS.
   v5: jen mobilní verze stránky (body.mobile). */
(function () {
  var MQ = window.matchMedia('(max-width: 767px)');
  var CHEV = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';

  function apply() {
    if (!document.body || !document.body.classList.contains('type-category') || !document.body.classList.contains('mobile') || !MQ.matches) return;

    // Podkategorie: od páté schované v CSS, tlačítko na rozbalení hned za seznamem
    var ul = document.querySelector('.subcategories.with-image');
    if (ul && ul.children.length > 4) {
      var next = ul.nextElementSibling;
      if (!next || !next.classList.contains('ux-more-cats')) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'ux-more-cats';
        b.setAttribute('aria-expanded', ul.classList.contains('ux-open') ? 'true' : 'false');
        b.innerHTML = '<span>' + (ul.classList.contains('ux-open') ? 'Zobrazit méně kategorií' : 'Zobrazit další kategorie') + '</span>' + CHEV;
        ul.parentNode.insertBefore(b, ul.nextSibling);
      }
    }

    // Nejprodávanější: všechny 3 viditelné
    var top = document.querySelectorAll('#productsTop .product.inactive');
    for (var i = 0; i < top.length; i++) {
      top[i].classList.remove('inactive');
      top[i].classList.add('active');
      top[i].setAttribute('aria-hidden', 'false');
    }
    var tw = document.querySelector('.products-top-wrapper.has-inactive');
    if (tw) tw.classList.remove('has-inactive');
    // akční cena: přeškrtnutá původní cena viditelná (šablona ji schovává pravidlem, které CSS nepřebije)
    var ps = document.querySelectorAll('#productsTop .price-standard-wrapper:not(.price-standard-wrapper-placeholder)');
    for (var j = 0; j < ps.length; j++) {
      if (ps[j].style.getPropertyValue('display') !== 'inline') ps[j].style.setProperty('display', 'inline', 'important');
    }

    // Tlačítko filtrů: jen „Filtry“
    var ub = document.querySelector('.unveil-button');
    if (ub && ub.textContent.trim() !== 'Filtry') { ub.textContent = 'Filtry'; ub.setAttribute('data-other-text', 'Filtry'); }

    // Popis kategorie: „Chci se dozvědět víc“ -> „Více“
    var a = document.querySelector('.fvstudio-showmore-wrapper a');
    if (a && a.textContent.trim() === 'Chci se dozvědět víc') a.textContent = 'Více';
  }

  // rozbalení kategorií (delegované, funguje i po překreslení)
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.ux-more-cats');
    if (!b) return;
    var ul = b.previousElementSibling;
    if (!ul) return;
    var open = ul.classList.toggle('ux-open');
    b.setAttribute('aria-expanded', open);
    b.firstChild.textContent = open ? 'Zobrazit méně kategorií' : 'Zobrazit další kategorie';
  });

  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    setTimeout(function () { queued = false; apply(); }, 30);
  }

  function start() {
    apply();
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
    document.addEventListener('ShoptetDOMPageContentLoaded', schedule);
    MQ.addEventListener ? MQ.addEventListener('change', schedule) : MQ.addListener(schedule);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* Organization JSON-LD (Chlorito, 2026-11-16, zdroj strukturovana-data/org_v3.min.json) */
(function(){try{if(document.getElementById('chl-org-ld'))return;var s=document.createElement('script');s.type='application/ld+json';s.id='chl-org-ld';s.textContent=JSON.stringify({"@context":"https://schema.org","@type":["OnlineStore","Store"],"@id":"https://www.chlorito.cz/#organization","name":"Chlorito","legalName":"JOKI s.r.o.","alternateName":"Chlorito.cz","url":"https://www.chlorito.cz","logo":{"@type":"ImageObject","url":"https://cdn.myshoptet.com/usr/www.chlorito.cz/user/logos/logo.png","caption":"Chlorito","width":1797,"height":445},"image":"https://cdn.myshoptet.com/usr/www.chlorito.cz/user/front_images/ogImage/hp.jpg","description":"Specializovaný e-shop s bazénovou chemií a technikou pro domácí bazény, vířivky, sauny i provozovatele veřejných koupališť. Vlastní sklad v Praze-Běchovicích, expedice do 24 hodin.","slogan":"Poctivá česká bazénová chemie","foundingDate":"2014-09-10","email":"info@chlorito.cz","telephone":"+420608463018","vatID":"CZ03389821","taxID":"03389821","priceRange":"$$","identifier":[{"@type":"PropertyValue","propertyID":"ICO","value":"03389821"},{"@type":"PropertyValue","propertyID":"DIC","value":"CZ03389821"}],"address":{"@type":"PostalAddress","streetAddress":"Podnikatelská 565","addressLocality":"Praha-Běchovice","addressRegion":"Praha","postalCode":"19011","addressCountry":"CZ"},"geo":{"@type":"GeoCoordinates","latitude":50.0927408,"longitude":14.6179872},"openingHoursSpecification":[{"@type":"OpeningHoursSpecification","dayOfWeek":"Monday","opens":"09:00","closes":"17:00"},{"@type":"OpeningHoursSpecification","dayOfWeek":"Tuesday","opens":"09:00","closes":"17:00"},{"@type":"OpeningHoursSpecification","dayOfWeek":"Wednesday","opens":"08:30","closes":"15:00"},{"@type":"OpeningHoursSpecification","dayOfWeek":"Thursday","opens":"08:30","closes":"16:00"},{"@type":"OpeningHoursSpecification","dayOfWeek":"Friday","opens":"09:00","closes":"16:00"}],"contactPoint":[{"@type":"ContactPoint","contactType":"customer support","telephone":"+420608463018","email":"info@chlorito.cz","availableLanguage":["cs","sk"],"areaServed":["CZ","SK"],"hoursAvailable":{"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday"],"opens":"08:00","closes":"18:00"}}],"employee":{"@type":"Person","name":"Tomáš Fuka"},"areaServed":[{"@type":"Country","name":"Česká republika"},{"@type":"Country","name":"Slovensko"}],"currenciesAccepted":"CZK","paymentAccepted":"Platba kartou online, Google Pay, Apple Pay, online bankovní převod, bankovní převod, dobírka, hotovost na prodejně","brand":{"@type":"Brand","name":"Chlorito"},"knowsAbout":["bazénová chemie","úprava a dezinfekce bazénové vody","úprava pH vody v bazénu","chlornan sodný","multi tablety do bazénu","odstranění řas a zákalu v bazénu","bazénová filtrace a technika","chemie do vířivky a sauny","posypová a tabletová sůl"],"hasMerchantReturnPolicy":{"@type":"MerchantReturnPolicy","applicableCountry":"CZ","returnPolicyCategory":"https://schema.org/MerchantReturnFiniteReturnWindow","merchantReturnDays":14,"returnMethod":"https://schema.org/ReturnByMail","returnFees":"https://schema.org/ReturnShippingFees","merchantReturnLink":"https://www.chlorito.cz/obchodni-podminky/"},"sameAs":["https://www.facebook.com/chlorito","https://www.instagram.com/chlorito_cz/","https://www.youtube.com/@chlorito_cz","https://www.tiktok.com/@chlorito.cz","https://obchody.heureka.cz/chlorito-cz/recenze/","https://www.zbozi.cz/obchod/105411/","https://www.firmy.cz/detail/12903762-chlorito-praha-bechovice.html"]});document.head.appendChild(s);}catch(e){}})();
/* Chlorito: Nejprodávanější v kategoriích, ostrá verze (2026-11-24, z testu top-test.src.js).
   V bloku jen produkty skladem (InStock, včetně externího skladu), doplněné z výpisu kategorie
   řazeného podle prodejnosti s filtrem skladem; nová cena první černě, původní červeně přeškrtnutá;
   medaile 1, 2, 3 na počítači i mobilu. */
(function () {
  var P = '.type-category .products-top-wrapper .products-top';
  var css =
    P + ' .product .p::before{width:30px!important;height:30px!important;min-width:30px!important;max-width:30px!important;flex:0 0 30px!important;border-radius:50%!important;padding:0!important;display:flex!important;align-items:center;justify-content:center;line-height:1!important;font-size:15px!important;font-weight:700;box-shadow:inset 0 -2px 0 rgba(0,0,0,.18),0 1px 3px rgba(0,0,0,.18);align-self:center}' +
    P + ' .product:nth-child(1) .p::before{background:radial-gradient(circle at 35% 30%,#FBE38A,#D4A017 70%)!important;color:#5A4300!important}' +
    P + ' .product:nth-child(2) .p::before{background:radial-gradient(circle at 35% 30%,#F1F3F5,#A7AFB7 70%)!important;color:#3E454C!important}' +
    P + ' .product:nth-child(3) .p::before{background:radial-gradient(circle at 35% 30%,#EDB98A,#B0703A 70%)!important;color:#4A2A0E!important}' +
    P + ' .prices{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 8px}' +
    P + ' .prices .price-final{order:0}' +
    P + ' .prices .price-standard-wrapper{order:1}' +
    P + ' .prices .price-standard-wrapper-placeholder,' + P + ' .prices .price-standard-label,' + P + ' .prices .price-save{display:none!important}' +
    P + ' .prices .price-standard{display:inline!important;text-decoration:line-through;color:#E53935!important;font-size:13px}' +
    P + ' .prices .price-standard *{color:#E53935!important}' +
    P + ' .prices .price-standard strong{font-weight:400}' +
    P + ' .prices:has(.price-standard) .price-final,' + P + ' .prices:has(.price-standard) .price-final strong{color:#1F1F1F!important}';

  function txt(el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; }
  function inStock(p) {
    var o = p.querySelector('[data-micro-availability]');
    return !!o && /InStock/.test(o.getAttribute('data-micro-availability'));
  }
  function showStd(root) {
    var ps = root.querySelectorAll('.price-standard-wrapper:not(.price-standard-wrapper-placeholder)');
    for (var i = 0; i < ps.length; i++) ps[i].style.setProperty('display', 'inline', 'important');
  }
  function smallImg(src, tpl) {
    try {
      var u = new URL(src, location.href), t = new URL(tpl, location.href);
      u.pathname = u.pathname.replace(/\/shop\/(detail|big|category)\//, '/shop/related/');
      ['x', 'y', 'q', 'sg'].forEach(function (k) { if (t.searchParams.get(k)) u.searchParams.set(k, t.searchParams.get(k)); });
      return u.href;
    } catch (e) { return src; }
  }

  // karta do bloku z karty výpisu, šablonou je existující karta bloku
  function build(tplCard, li) {
    var c = tplCard.cloneNode(true), p = c.querySelector('.p'), lp = li;
    c.className = 'product active';
    c.setAttribute('aria-hidden', 'false');
    c.removeAttribute('style');
    var m = c.querySelectorAll('meta[id]');
    for (var i = 0; i < m.length; i++) m[i].remove();
    p.setAttribute('data-micro-product-id', lp.getAttribute('data-micro-product-id'));
    var href = lp.querySelector('a.name').getAttribute('href');
    c.querySelectorAll('a.image, a.name').forEach(function (a) { a.setAttribute('href', href); });
    c.querySelector('[data-micro="name"]').textContent = txt(lp.querySelector('[data-micro="name"]'));
    var li_img = lp.querySelector('a.image img'), img = c.querySelector('a.image img');
    if (img && li_img) {
      var big = li_img.getAttribute('data-micro-image') || '';
      var src = li_img.getAttribute('data-src') || li_img.getAttribute('src');
      var tpl = img.getAttribute('data-src') || img.getAttribute('src');
      var s = smallImg(/^data:/.test(src) ? big : src, tpl);
      img.removeAttribute('data-src');
      img.setAttribute('alt', li_img.getAttribute('alt') || '');
      img.setAttribute('data-micro-image', big);
      img.onerror = function () { img.onerror = null; img.src = /^data:/.test(src) ? big : src; };
      img.setAttribute('src', s);
      var mi = c.querySelector('a.image meta[itemprop="image"]');
      if (mi) mi.setAttribute('content', big);
    }
    var fe = c.querySelector('.flags-extra'), lfe = lp.querySelector('.flags-extra');
    if (fe) fe.innerHTML = lfe ? lfe.innerHTML : '';
    var av = c.querySelector('.availability'), lav = lp.querySelector('.availability');
    if (av && lav) av.innerHTML = lav.innerHTML;
    var sku = c.querySelector('[data-micro="sku"]'), lsku = lp.querySelector('[data-micro="sku"]');
    if (sku) { if (lsku) sku.textContent = txt(lsku); else sku.closest('.p-code').remove(); }
    var off = c.querySelector('[data-micro="offer"]'), loff = lp.querySelector('[data-micro="offer"]');
    if (off && loff) ['data-micro-price', 'data-micro-availability'].forEach(function (k) { off.setAttribute(k, loff.getAttribute(k) || ''); });
    var pr = c.querySelector('.prices'), lpr = lp.querySelector('.prices');
    if (pr && lpr) {
      var fin = txt(lpr.querySelector('.price-final strong') || lpr.querySelector('.price-final'));
      var std = txt(lpr.querySelector('.price-standard'));
      var save = txt(lpr.querySelector('.price-save')).replace(/[()]/g, '');
      pr.innerHTML = (std
        ? '<span class="price-standard-wrapper"><span class="price-standard-label">Původní: </span><span class="price-standard"><span>' + std + '</span></span></span><span class="price-save">&nbsp;(' + save + ')</span>'
        : '<span class="price-standard-wrapper price-standard-wrapper-placeholder">&nbsp;</span>') +
        '<div class="price price-final" data-testid="productCardPrice"><strong>' + fin + '</strong></div>';
    }
    return c;
  }

  var busy = false;
  function run() {
    if (!document.body || !document.body.classList.contains('type-category')) return;
    var top = document.getElementById('productsTop');
    if (!top) return;
    showStd(top);
    if (top.getAttribute('data-chl-top') || busy) return;
    var cards = [].slice.call(top.children).filter(function (c) { return c.classList.contains('product'); });
    if (!cards.length) return;
    var n = cards.length;
    if (cards.every(function (c) { return inStock(c); })) { top.setAttribute('data-chl-top', 'ok'); return; }
    busy = true;
    var path = location.pathname.replace(/strana-\d+\/?$/, '');
    fetch(path + '?order=bestseller&stock=1', { credentials: 'same-origin' })
      .then(function (r) { if (!r.ok) throw 0; return r.text(); })
      .then(function (h) {
        var doc = new DOMParser().parseFromString(h, 'text/html');
        var list = [].slice.call(doc.querySelectorAll('#products .p[data-micro-product-id]')).filter(inStock).slice(0, n);
        var tpl = cards[0], frag = document.createDocumentFragment();
        list.forEach(function (lp) { frag.appendChild(build(tpl, lp)); });
        cards.forEach(function (c) { c.remove(); });
        top.appendChild(frag);
        top.setAttribute('data-chl-top', 'nahrazeno');
        var w = top.closest('.products-top-wrapper');
        if (w) { w.classList.remove('has-inactive'); if (!list.length) w.style.display = 'none'; }
        showStd(top);
      })
      .catch(function () { top.setAttribute('data-chl-top', 'chyba'); })
      .then(function () { busy = false; });
  }

  var queued = false;
  function schedule() { if (queued) return; queued = true; setTimeout(function () { queued = false; run(); }, 40); }
  function start() {
    var st = document.createElement('style'); st.id = 'chl-top-css'; st.textContent = css; document.head.appendChild(st);
    run();
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
    document.addEventListener('ShoptetDOMPageContentLoaded', schedule);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* Karty produktů (4. 12. 2026 počítač, 5. 12. mobil): štítky v pořadí a nejvýš 2, procento slevy do štítku Akce, Outfit pro štítky. Počítač: řádek cena a dostupnost, kopírování názvu ve sliderech. Mobil (zatím test za ?karty-test=1): slidery jako posuvný pás bez klonů. */
(function(){
  var b=document.body;if(!b)return;var D=b.classList.contains('desktop'),M=b.classList.contains('mobile');
  /* mobil zatím jen za přepínačem: ?karty-test=1 zapne (localStorage chlKartyTest), ?karty-test=0 vypne */
  var T=/[?&]karty-test=([01])/.exec(location.search),MT=false;try{if(T){if(T[1]==='1')localStorage.setItem('chlKartyTest','1');else localStorage.removeItem('chlKartyTest')}MT=localStorage.getItem('chlKartyTest')==='1'}catch(x){}
  M=M&&MT;if(M)document.documentElement.classList.add('chl-mt');if(!D&&!M)return;
  if(!document.getElementById('chl-outfit')){var l=document.createElement('link');l.id='chl-outfit';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Outfit:wght@700&display=swap';document.head.appendChild(l)}
  var PORADI=['flag-action','flag-custom1','flag-tip','flag-vyrobeno-v-eu','flag-new'];
  function po(f){for(var i=0;i<PORADI.length;i++)if(f.classList.contains(PORADI[i]))return i;return 9}
  function stitky(w){var F=[],ch=w.children;for(var i=0;i<ch.length;i++)if(ch[i].classList.contains('flag'))F.push(ch[i]);F.sort(function(a,b){return po(a)-po(b)});for(var j=0;j<F.length;j++){F[j].classList.toggle('chl-skryt',j>1);F[j].classList.toggle('chl-druhy',j===1)}}
  function sleva(a,s){if(!a||!s)return;var t=s.textContent.replace(/[()\s]/g,'').replace('\u2013','\u2212').replace('%','\u00a0%');if(t&&a.getAttribute('data-sleva')!==t)a.setAttribute('data-sleva',t)}
  function klony(){var S=document.querySelectorAll('#content .product-slider .products-block');for(var i=0;i<S.length;i++){var P=S[i].children,n=P.length,id=[],c={};for(var j=0;j<n;j++){var e=P[j].querySelector('[data-micro-identifier]'),k=e?e.getAttribute('data-micro-identifier'):'x'+j;id.push(k);c[k]=(c[k]||0)+1}for(var j=0;j<n;j++){var kl=c[id[j]]>1&&(j===0||j===n-1);if(P[j].classList.contains('chl-klon')!==kl)P[j].classList.toggle('chl-klon',kl)}}}
  function oznac(){var P=document.querySelectorAll('#content .products-block .product');for(var i=0;i<P.length;i++){var p=P[i];if(D){var bt=p.querySelector('.p-bottom');if(bt&&!p.querySelector('.p-price-row')){var pr=p.querySelector('.prices'),av=p.querySelector('.availability');if(pr&&av){var rw=document.createElement('div');rw.className='p-price-row';bt.insertBefore(rw,bt.firstChild);rw.appendChild(pr);rw.appendChild(av)}}var nm=p.querySelector('.name');if(nm&&nm.getAttribute('draggable')!=='false')nm.setAttribute('draggable','false')}sleva(p.querySelector('.flag-action'),p.querySelector('.price-save'))}
    var W=document.querySelectorAll('#content .products-block .flags-default, #content .p-image>.flags-default');for(var k=0;k<W.length;k++)stitky(W[k]);
    sleva(document.querySelector('#content .p-image>.flags-default .flag-action'),document.querySelector('#content .p-final-price-wrapper .price-save'));
    if(M)klony()}
  var c;function plan(){clearTimeout(c);c=setTimeout(oznac,50)}
  oznac();document.addEventListener('ShoptetDOMPageContentLoaded',plan);
  var k=document.getElementById('content')||document.body;new MutationObserver(plan).observe(k,{childList:true,subtree:true});
  function vSlideru(t){return t&&t.closest&&t.closest('.product-slider-holder .products-block, .products-block.product-slider')}
  if(M){
    /* mobil: slider neposouvá sám, pás se posouvá prstem nativně */
    ['touchstart','touchmove','touchend','pointerdown','pointermove','pointerup','mousedown'].forEach(function(n){document.addEventListener(n,function(e){if(vSlideru(e.target))e.stopPropagation()},{capture:true,passive:true})});
    return}
  /* počítač, slidery: myš netáhne, aby šel označit a zkopírovat název; klik po označení textu neotevře produkt */
  var mx=0,my=0;['mousedown','pointerdown','mousemove','pointermove'].forEach(function(n){document.addEventListener(n,function(e){if(n.indexOf('pointer')===0&&e.pointerType!=='mouse')return;if(n==='mousedown'){mx=e.clientX;my=e.clientY}var tl=n.slice(-4)==='move'?(e.buttons&1):e.button===0;if(tl&&vSlideru(e.target))e.stopPropagation()},true)});
  function bod(x,y){if(document.caretRangeFromPoint){var r=document.caretRangeFromPoint(x,y);return r&&{n:r.startContainer,o:r.startOffset}}if(document.caretPositionFromPoint){var q=document.caretPositionFromPoint(x,y);return q&&{n:q.offsetNode,o:q.offset}}}
  var vyb=null;document.addEventListener('mousedown',function(e){var a=e.button===0&&vSlideru(e.target)&&e.target.closest('.name');vyb=a?bod(e.clientX,e.clientY):null;if(vyb)e.preventDefault()},true);
  document.addEventListener('mousemove',function(e){if(!vyb||!(e.buttons&1))return;var k=bod(e.clientX,e.clientY);if(k)try{window.getSelection().setBaseAndExtent(vyb.n,vyb.o,k.n,k.o)}catch(x){}},true);
  document.addEventListener('mouseup',function(){vyb=null},true);
  document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('#content .products-block .name');if(!a)return;var s=window.getSelection(),tah=Math.abs(e.clientX-mx)+Math.abs(e.clientY-my)>6;if(tah||(s&&String(s).length&&a.contains(s.anchorNode))){e.preventDefault();e.stopPropagation()}},true);
})();

/* ===== Blog: vzhled clanku C1 (4. 12. 2026). Zdroj projects/chlorito/blog-vzhled-2026-12/nasazeni/blog-c1.js.
   Jen detail clanku (body.type-post). Zahlavi v modrem pasu (rubrika badge, delfin, perex, autor, datum, cas cteni),
   Rada chemika u citaci chemika, siroke fotky 16:9, na konci autor a Ctete dal se 2 clanky.
   Mereni GA4: blog_klik_<typ> (prokliky z clanku), blog_konec_clanku (dočteno do konce textu). ===== */
(function(){
 var GA='G-Y2XT91J533';
 function ga(n,p){try{p=p||{};p.send_to=GA;p.article=location.pathname;if(typeof window.gtag==='function')window.gtag('event',n,p);}catch(e){}}
 function run(){try{
  var b=document.body;if(!b||!b.classList.contains('type-post'))return;
  var d=document.querySelector('.news-item-detail'),hd=d&&d.querySelector('article>header'),t=d&&d.querySelector('.text'),h1=hd&&hd.querySelector('h1');
  if(!hd||!t||!h1||hd.querySelector('.chl-c-in'))return;
  /* autori: ciselnik a prirazeni clanku (generator autori/autori.py), bez zaznamu = Tomas */
  var AU={tomas:{jmeno:"Ing. Tomáš Fuka",foto:'/user/documents/upload/chl-autor-tomas-fuka.jpg',url:'/autor-tomas-fuka/',role:"Chemik a zakladatel Chlorito",bio:"Vystudovaný chemik a zakladatel několika společností v oblasti chemické výroby a bazénové chemie. V Chloritu vyvíjí a vyrábí bazénovou chemii v Běchovicích u Prahy."},lukas:{jmeno:"Lukáš Fuka",foto:'/user/documents/upload/chl-autor-lukas-fuka.jpg',url:'/autor-lukas-fuka/',role:"Chemik, výroba a sklad Chlorito",bio:"Vystudovaný chemik a zakladatel několika firem. V Chloritu vede výrobu a sklad v Běchovicích u Prahy a schvaluje texty etiket přípravků."},redakce:{jmeno:"Redakce Chlorito",foto:'/user/documents/upload/b2b-delfin-kolecko-v4.jpg',url:'/autor-redakce-chlorito/',role:"Tým Chlorito",bio:"Tým Chlorito z Běchovic u Prahy, kde vyrábíme bazénovou chemii.",org:1},patrik:{jmeno:"Patrik Pilous",foto:'/user/documents/upload/chl-autor-patrik-pilous.jpg',url:'/autor-patrik-pilous/',role:"Externí CMO Chlorito a marketér",bio:"Externí CMO Chlorito a marketér."}};
  var KDO={"bazen-na-podzim": "redakce", "bazenova-hadice-clanek": "redakce", "bazenove-prislusenstvi-clanek": "redakce", "casto-kladene-otazky-o-solarnich-sprchach": "redakce", "cisteni-venkovni-dlazby": "lukas", "co-dat-pod-bazen-podklad": "redakce", "darek-pro-majitele-virivky": "patrik", "domaci-sauna-na-zahrade-jako-doplnek-k-bazenu-v-zimnim-obdobi": "redakce", "doplnky-do-sauny": "redakce", "finska-sauna-do-bytu": "redakce", "finska-sauna-pro-dva": "patrik", "infrasauna-nebo-finska-sauna": "patrik", "jak-casto-se-saunovat": "patrik", "jak-funguje-posypova-sul": "redakce", "jak-funguje-solarni-sprcha--pruvodce-ekologickym-ohrevem-vody-na-vasi-zahrade": "redakce", "jak-odstranit-vodni-kamen": "lukas", "jak-prodlouzit-koupaci-sezonu": "patrik", "jak-se-zbavit-kuny--pomohou-chlorove-tablety-ci-savo": "lukas", "jak-udrzuji-cesi-cistou-vodu-v-bazenu": "redakce", "jak-vybrat-spravnou-teleskopickou-tyc-pro-vas-bazen": "redakce", "jak-vycistit-saunu": "redakce", "jak-vyrobit-pristresek-na-filtraci": "redakce", "jaky-vysavac-do-bazenu-vybrat": "redakce", "kam-a-proc-se-dava-sul-do-mycky": "lukas", "ledovka-naledi": "redakce", "modra-skalice--lepsi-na-mech-nez-do-bazenu": "lukas", "ochlazovaci-kad-k-saune": "redakce", "otuzovani-v-bazenu-na-podzim": "redakce", "otuzovani-v-domacim-bazenu": "patrik", "peroxid-vodiku-vanocni-uklid": "lukas", "plisen-na-zdi-jak-ji-zlikvidovat": "lukas", "polevani-kamenu-v-saune": "redakce", "posypova-sul--efektivni-pomocnik-pri-zimni-udrzbe-komunikaci-a-chodniku": "redakce", "potapnik-v-bazenu": "redakce", "romanticky-vecer-tipy": "patrik", "slozeni-bomby-do-koupele": "lukas", "snehova-kalamita--co-to-je-a-jak-se-muzeme-pripravit": "redakce", "solarni-plachty-na-bazen--vyhody--pouziti-a-tipy-pro-vyber": "redakce", "solarni-sprchy--prakticky-pruvodce-vyberem-a-pouzivanim": "redakce", "solarni-sprchy-na-zahradu": "redakce", "solny-most-ve-zmekcovaci": "lukas", "sul-do-zmekcovace-vody": "lukas", "sul-kamenna--zajimavosti--vlastnosti--nejcastejsi-pouziti": "redakce", "ucinky-sauny-a-infrasauny": "redakce", "vecerni-wellness-ritual-ve-virivce": "patrik", "vetsi-akce-ve-virivce": "patrik", "vse-o-soleni-silnic-a-chodniku": "redakce", "vykaly-v-bazenu-clanek": "redakce", "vykon-kamen-do-sauny": "redakce", "wim-hofova-metoda": "patrik", "za-jak-dlouho-ohreje-tepelne-cerpadlo-bazen": "redakce", "zimni-dilatacni-plovaky-clanek": "redakce", "zimni-kryci-plachty-na-bazen---ochrana-pro-vas-bazen-behem-zimy": "redakce", "zivotopis-senora-chlorita": "redakce", "znecisteni-bazenove-vody-clanek": "redakce"};
  var A=AU[KDO[location.pathname.replace(/^\/blog\/|\/$/g,'')]||'tomas'];
  function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
  /* cas cteni bez carouselu */
  var kl=t.cloneNode(true);[].forEach.call(kl.querySelectorAll('.ppcar,script,style'),function(e){e.parentNode.removeChild(e)});
  var min=Math.max(1,Math.round(kl.textContent.trim().split(/\s+/).length/200));
  function cz(iso){var m=(iso||'').match(/^(\d{4})-(\d{2})-(\d{2})/);return m?(+m[3])+'. '+(+m[2])+'. '+m[1]:'';}
  var pub=cz((d.querySelector('meta[itemprop=datePublished]')||{}).content),upr=cz((d.querySelector('meta[itemprop=dateModified]')||{}).content);
  var datum=upr&&upr!==pub?'Aktualizováno '+upr:pub;
  /* rubrika z drobeckove navigace */
  var bc=[].slice.call(document.querySelectorAll('.breadcrumbs a')).filter(function(a){return a.getAttribute('href')!=='/'}).pop();
  var kat=el('a','chl-kat',bc?bc.textContent.trim():'Blog');kat.href=bc?bc.getAttribute('href'):'/blog/';
  /* perex: jen kdyz text zacina odstavcem s textem */
  var p1=t.firstElementChild;if(!(p1&&p1.tagName==='P'&&!p1.querySelector('img')&&p1.textContent.trim().length>=60))p1=null;
  var inc=el('div','chl-c-in');
  var df=el('img','chl-delfin');df.src='/user/documents/upload/b2b-delfin-kolecko-v4.jpg';df.alt='';df.width=150;df.height=150;
  inc.appendChild(df);inc.appendChild(kat);inc.appendChild(h1);
  if(p1){var px=el('p','chl-perex');px.innerHTML=p1.innerHTML;inc.appendChild(px);p1.parentNode.removeChild(p1);}
  var meta=el('p','chl-meta');
  var ao=el('a','chl-autor-odkaz');ao.href=A.url;var av=el('img','chl-avatar');av.src=A.foto;av.alt='';ao.appendChild(av);ao.appendChild(document.createTextNode(A.jmeno));
  meta.appendChild(ao);if(datum){meta.appendChild(el('i',null,'|'));meta.appendChild(document.createTextNode(datum));}
  meta.appendChild(el('i',null,'|'));meta.appendChild(el('b',null,'Čtení na '+min+' min'));
  inc.appendChild(meta);hd.appendChild(inc);
  document.documentElement.classList.add('chl-c1');
  /* Rada chemika jen u citaci (zacinaji uvozovkami), ne u nabidkovych boxu */
  [].forEach.call(t.querySelectorAll('blockquote'),function(q){if(/^\s*[„"“]/.test(q.textContent))q.classList.add('chl-rada');});
  /* fotky: jpg na sirku od 1000 px pres sloupec v puvodnim pomeru (bez orezu a ramecku), ostatni cele do 480 px */
  [].forEach.call(t.querySelectorAll('img'),function(im){if(im.closest('.ppcar'))return;
   function k(){var w=im.naturalWidth,h=im.naturalHeight,s=(im.currentSrc||im.src||'').split('?')[0];if(w>=1000&&h&&w/h>=1.2&&!/\.(png|gif|svg|webp)$/i.test(s))im.classList.add('chl-foto');}
   im.addEventListener('load',k);if(im.complete)k();});
  /* konec: autor */
  var konec=el('div','chl-konec');var au=el('div','chl-autor');au.id='chl-autor';
  var fo=el('img','chl-foto');fo.src=A.foto;fo.alt=A.jmeno;fo.loading='lazy';
  var tx=el('div');tx.appendChild(el('small',null,'Autor článku'));var bn=el('b');var bl=el('a',null,A.jmeno);bl.href=A.url;bn.appendChild(bl);tx.appendChild(bn);tx.appendChild(el('span',null,A.bio));
  var vs=el('a','chl-autor-vse','Všechny články autora →');vs.href=A.url;tx.appendChild(vs);
  /* mikrodata: autor do NewsArticle (Shoptet ho neuvadi) */
  var na=document.querySelector('[itemtype*="NewsArticle"],[itemtype*="BlogPosting"]');if(na&&!na.querySelector('[itemprop=author]')){var pe=el('span');pe.setAttribute('itemprop','author');pe.setAttribute('itemscope','');pe.setAttribute('itemtype',A.org?'https://schema.org/Organization':'https://schema.org/Person');pe.hidden=true;
   var mn=el('meta');mn.setAttribute('itemprop','name');mn.content=A.jmeno;var lu=el('link');lu.setAttribute('itemprop','url');lu.href=location.origin+A.url;var mj=el('meta');mj.setAttribute('itemprop','jobTitle');mj.content=A.role;pe.appendChild(mn);pe.appendChild(lu);if(!A.org)pe.appendChild(mj);na.appendChild(pe);}
  au.appendChild(fo);au.appendChild(tx);konec.appendChild(au);t.parentNode.insertBefore(konec,t.nextSibling);
  /* Ctete dal: mapa souvisejicich clanku na GitHub Pages (souvisejici/<slug>.json, generator nasazeni/souvisejici.py: odkazy z textu, pak nejpodobnejsi obsah).
     Novy clanek mimo mapu: odkazy z textu, chybejici doplni nejnovejsi z /blog/. Nacita se az u konce clanku. */
  var here=location.pathname,seen={};seen[here]=1;
  function blogUrls(root){return [].slice.call(root.querySelectorAll('a[href*="/blog/"]')).map(function(a){return (a.getAttribute('href')||'').replace(/^https?:\/\/(www\.)?chlorito\.cz/,'').split(/[?#]/)[0]}).filter(function(u){if(seen[u]||!/^\/blog\/[^/]+\/$/.test(u))return false;return seen[u]=1;});}
  function html(u){return fetch(u,{credentials:'same-origin'}).then(function(r){return r.text()}).then(function(h){return new DOMParser().parseFromString(h,'text/html')});}
  function karta(u){return html(u).then(function(x){var g=function(p){var m=x.querySelector('meta[property="og:'+p+'"]');return m?m.content:''};
   var h=x.querySelector('.news-item-detail h1')||x.querySelector('h1');var po=g('description');
   return {url:u,titul:(h&&h.textContent.trim())||g('title'),img:g('image'),popis:po.length>120?po.slice(0,120)+'…':po};});}
  function dal(){var slug=here.replace(/^\/blog\/|\/$/g,'');
   var pln=fetch('https://patrikpilous-dev.github.io/chlorito-blog-carousel/souvisejici/'+encodeURIComponent(slug)+'.json').then(function(r){if(!r.ok)throw 0;return r.json()}).catch(function(){
    var urls=blogUrls(t).slice(0,2);
    return (urls.length<2?html('/blog/').then(function(x){return urls.concat(blogUrls(x.querySelector('#content')||x.body)).slice(0,2)}):Promise.resolve(urls)).then(function(us){return Promise.all(us.map(karta))});});
   pln.then(function(list){if(!list||list.length<2)return;list=list.slice(0,2);
    var w=el('div','chl-dal');w.appendChild(el('h2','chl-dal-h','Čtěte dál'));var g=el('div','chl-dal-g');
    list.forEach(function(a){var k=el('a','chl-dal-k');k.href=a.url;var im=el('span','chl-dal-img');if(a.img)im.style.backgroundImage='url("'+a.img.replace(/"/g,'')+'")';
     k.appendChild(im);k.appendChild(el('b',null,a.titul));k.appendChild(el('span',null,a.popis));
     g.appendChild(k);});
    w.appendChild(g);konec.appendChild(w);}).catch(function(){});}
  /* prokliky kamkoli z clanku (5. 12. 2026): udalost blog_klik_<typ> s link_url a link_text. Typy: carousel, ctete_dal, autor, dalsi_clanek,
     clanek (odkaz na blog v textu), rubrika, eshop (produkt nebo kategorie Chlorita), externi, kontakt, kotva. Nahrazuje blog_ctete_dal_click. */
  d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||!d.contains(a))return;var h=a.getAttribute('href')||'',typ;
   if(a.closest('.ppcar'))typ='carousel';else if(a.closest('.chl-dal'))typ='ctete_dal';else if(a.closest('.next-prev'))typ='dalsi_clanek';
   else if(/^(mailto|tel):/i.test(h))typ='kontakt';else if(h.charAt(0)==='#')typ='kotva';else{var u;try{u=new URL(a.href,location.href)}catch(x){return}
    if(u.hostname.replace(/^www\./,'')!==location.hostname.replace(/^www\./,''))typ='externi';else if(/^\/autor-/.test(u.pathname))typ='autor';
    else if(a.closest('.chl-kat'))typ='rubrika';else if(/^\/blog\/[^/]+\//.test(u.pathname))typ='clanek';else typ='eshop';}
   ga('blog_klik_'+typ,{link_url:a.href,link_text:(a.textContent||'').trim().slice(0,80)});},true);
  if('IntersectionObserver' in window){var hot=0,io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!hot){hot=1;dal();}})},{rootMargin:'800px 0px'});io.observe(konec);
   var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io2.disconnect();ga('blog_konec_clanku',{reading_min:min});}})});io2.observe(au);}
  else dal();
 }catch(e){}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
