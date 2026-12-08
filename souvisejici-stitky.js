/* Chlorito: štítky na kartách Související produkty v detailu produktu (8. 12. 2026).
 * 1. karta: „Chlorito doporučuje“ s delfínem, 2. karta: „🔥 Nejprodávanější za poslední měsíc“,
 * stejné štítky jako blogový carousel (varianta K4, grafický manuál kap. 6a).
 * Pořadí Souvisejících určuje generátor crosssell-upsell/bloky_generator.py (Shoptet API).
 * Štítek 2 jen u produktu ze seznamu data/nejprodavanejsi-30d.json (50 nejprodávanějších za 30 dní,
 * aspoň 5 objednávek), jinak se nevykreslí, ať tvrzení platí. Seznam starší než 10 dní se nebere.
 * Měření GA4: souvisejici_klik a souvisejici_do_kosiku s pozicí a štítkem (item_list_id souvisejici_detail).
 * Načítá se z Zápatí HTML kódů Shoptetu se SRI otiskem. Po každé změně vyměnit otisk.
 */
(function () {
  "use strict";
  if (window.__chlSbLoaded) return;
  window.__chlSbLoaded = true;
  if (!document.body || !document.body.classList.contains("type-detail")) return;

  var BASE = "https://patrikpilous-dev.github.io/chlorito-blog-carousel";
  var GA_ID = "G-Y2XT91J533";
  var STITKY = [
    { top: "Chlorito", bottom: "doporučuje", bg: "#8CD2F4", fg: "#1A1937", delfin: true },
    { top: "🔥 Nejprodávanější", bottom: "za poslední měsíc", bg: "#DB2420", fg: "#fff" }
  ];
  var top30 = null;

  var css =
    ".chl-sb{position:absolute;top:10px;left:6px;z-index:3;transform:rotate(-3deg);transform-origin:left top;" +
    "padding:5px 11px 6px;font-size:11px;font-weight:400;line-height:1.2;text-align:center;pointer-events:none;" +
    "font-family:inherit;white-space:nowrap}" +
    ".chl-sb b{display:block;font-size:13px;font-weight:800}" +
    ".chl-sb.chl-sb2{transform:rotate(1.5deg)}" +
    ".chl-sb.chl-sb-df{padding-right:34px}" +
    ".chl-sb img.chl-sb-dfi{position:absolute;right:-12px;bottom:-12px;width:auto!important;height:44px!important;" +
    "max-width:none!important;background:none;margin:0!important}" +
    "@media(max-width:767px){.chl-sb{font-size:10px;padding:4px 8px 5px}.chl-sb b{font-size:12px}" +
    ".chl-sb img.chl-sb-dfi{height:40px!important}}" +
    /* mobilní karty (ux-b1 CSS) dávají obrázkům v kartě height:auto a max-height 128 px silnějším selektorem */
    "body #content .p .image .chl-sb img.chl-sb-dfi{height:44px!important;max-height:none!important;width:auto!important}" +
    "@media(max-width:767px){body #content .p .image .chl-sb img.chl-sb-dfi{height:40px!important}}";

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }

  function stitek(i) {
    var b = STITKY[i];
    var el = document.createElement("span");
    el.className = "chl-sb chl-sb" + (i + 1) + (b.delfin ? " chl-sb-df" : "");
    el.style.background = b.bg;
    el.style.color = b.fg;
    el.innerHTML = "<b>" + esc(b.top) + "</b>" + esc(b.bottom) +
      (b.delfin ? "<img class=\"chl-sb-dfi\" src=\"" + BASE + "/delfin-sombrero.png\" alt=\"\" loading=\"lazy\">" : "");
    return el;
  }

  function blok() { return document.querySelector('[data-testid="relatedProducts"]'); }

  /* první dvě různé karty v pořadí z administrace (slider může mít klony) */
  function poradi(b) {
    var guidy = [];
    [].forEach.call(b.querySelectorAll(".p[data-micro-identifier]"), function (p) {
      if (p.closest(".slick-cloned")) return;
      var g = p.getAttribute("data-micro-identifier");
      if (guidy.indexOf(g) < 0) guidy.push(g);
    });
    return guidy;
  }

  function vykresli() {
    var b = blok();
    if (!b) return;
    var guidy = poradi(b);
    [].forEach.call(b.querySelectorAll(".p[data-micro-identifier]"), function (p) {
      var g = p.getAttribute("data-micro-identifier");
      var i = guidy.indexOf(g);
      if (i === 1 && !(top30 && top30.indexOf(g) >= 0)) i = -1;
      if (i < 0 || i > 1) return;
      var a = p.querySelector("a.image") || p;
      if (a.querySelector(".chl-sb")) return;
      var el = stitek(i);
      a.appendChild(el);
      p.classList.add("chl-sb-ma");
      /* štítky Shoptetu (Tip, Vyrobeno v EU) pod náš štítek, šablona má vlastní !important */
      var fl = a.querySelector(".flags-default");
      if (fl) fl.style.setProperty("top", (el.offsetHeight + 18) + "px", "important");
      p.setAttribute("data-chl-sb", String(i + 1));
    });
  }

  function gaEvent(nazev, p, b) {
    if (typeof window.gtag !== "function") return;
    var guidy = poradi(b);
    var g = p.getAttribute("data-micro-identifier");
    var jm = p.querySelector('[data-testid="productCardName"]');
    window.gtag("event", nazev, {
      send_to: GA_ID,
      item_list_id: "souvisejici_detail",
      pozice: guidy.indexOf(g) + 1,
      stitek: p.getAttribute("data-chl-sb") || "0",
      item_id: p.getAttribute("data-micro-product-id") || "",
      item_name: jm ? jm.textContent.trim() : ""
    });
  }

  function mereni() {
    var b = blok();
    if (!b || b.__chlSbMer) return;
    b.__chlSbMer = true;
    b.addEventListener("click", function (e) {
      var p = e.target.closest && e.target.closest(".p[data-micro-identifier]");
      if (!p) return;
      if (e.target.closest("form, button")) return;
      if (e.target.closest("a")) gaEvent("souvisejici_klik", p, b);
    }, true);
    b.addEventListener("submit", function (e) {
      var p = e.target.closest && e.target.closest(".p[data-micro-identifier]");
      if (p) gaEvent("souvisejici_do_kosiku", p, b);
    }, true);
  }

  function start() {
    var b = blok();
    if (!b) return;
    var st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);
    vykresli();
    mereni();
    try {
      var c = JSON.parse(sessionStorage.getItem("chlSbTop30") || "null");
      if (c && c.t > Date.now() - 6 * 3600e3) { top30 = c.d; vykresli(); }
    } catch (e) {}
    if (!top30) {
      fetch(BASE + "/data/nejprodavanejsi-30d.json", { cache: "no-cache" })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          if (!d || !d.nejprodavanejsi) return;
          /* data starší než 10 dní (týdenní úloha na NUC neběží) = štítek 2 se nevykreslí, tvrzení by neplatilo */
          if (!d.aktualizovano || Date.now() - Date.parse(d.aktualizovano) > 10 * 864e5) return;
          top30 = d.nejprodavanejsi;
          try { sessionStorage.setItem("chlSbTop30", JSON.stringify({ t: Date.now(), d: top30 })); } catch (e) {}
          vykresli();
        })
        .catch(function () {});
    }
    /* slider a úpravy karet (ux-b1) mění DOM, štítky se doplní znovu */
    var t;
    new MutationObserver(function () { clearTimeout(t); t = setTimeout(vykresli, 120); })
      .observe(b, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
