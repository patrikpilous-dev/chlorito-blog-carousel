/* ============================================================================
   Chlorito, košík v7 (OSTRÁ, mobil, 6. 12. 2026, Patrik vybral návrh 3)
   Načítá ho loader v patičce jen pro mobilní verzi webu (body.mobile), počítač dál v5.
   1. Košík: box „Výhodnější balení“ (nejvýš 2 položky na košík, úspora za jednotku aspoň 10 %,
      výměna jedním klikem), pod ním 2 karty „Ještě se hodí“ a lišta k 5% slevě.
   2. Okno po vložení do košíku (spodní panel) na výpisu i detailu: větší balení s výměnou
      a pás karet „Často kupují s tímto produktem“. Nahrazuje okno Shoptetu.
   9. v7k (8. 12. 2026): mobilní okno po vložení má pod Do košíku nenápadný textový odkaz Pokračovat v nákupu (zavře okno, GA4 okno_pokracovat).
   8. v7j (7. 12. 2026): po výměně z bubliny a po tipu s + se obnoví košík v hlavičce (updateCartButton s počtem kusů a cenou), karty v mobilním okně po vložení ukážou Přidávám a V košíku.
   7. v7i (6. 12. 2026): měřič v košíku na počítači na střed, v košíku skrytá úspěšná a informační oznámení Shoptetu nahoře (chyby zůstávají).
   6. v7g/v7h (6. 12. 2026): výměny balení v košíku nejvýš 2 na nákup, po výměně se nedogenerují (localStorage chl7:vym, 24 h); měření upsell_baleni_view a upsell_swap s doplatkem a zařízením; bublina a okno bez Nakupovat dál a bez časové čárky; měřič dopravy zdarma nad položkami košíku a v bublině nad produktem.
   5. v7f (6. 12. 2026): počítač na všech stránkách bublina pod košíkem po vložení s nabídkou většího balení; výměnné karty jen „Vyměnit“, doplatek malým písmem pod tlačítkem.
   4. v7e (6. 12. 2026): lišta v košíku měří dopravu zdarma (2 500 Kč) místo 5% slevy, na mobilu viditelné Související produkty u položek.
   3. Okno košíku z hlavičky (v7c, 6. 12. 2026): stránka pod oknem stojí, okno sahá až dolů, tlačítko
      Pokračovat do košíku připnuté dole a nad ním jeden tip ze Souvisejících produktů s tlačítkem +.
   Data: mapa rodin balení (rodiny_baleni.json) a Související produkty z karty produktu.
   GA4 (send_to G-Y2XT91J533): upsell_view, upsell_swap, xsell_add s item_list_id upsell_kosik / upsell_okno.
   Zdroj: crosssell-upsell/build_v7.py (části v6 + v7-novy.js).
   ============================================================================ */
(function () {
  'use strict';
  if (window.__chl7) return; window.__chl7 = true;
  var CFG = { MAX_UPSELL: 2, POPUP_TILES: 4, UPSELL_MIN_SAVE: 0.10, UPSELL_MAX_RATIO: 6, CACHE_MIN: 30, CACHE_VER: 'v7a' };
  var RODINY = {"f":[{"b":"hmotnost","x":[[200.0,"/zazimovaci-ld-pe-tkana-plachta-na-bazen-200g-m2-vyroba-na-prani/"],[250.0,"/zazimovaci-ld-pe-tkana-plachta-na-bazen-250g-m2-vyroba-na-prani/"]]},{"b":"objem","x":[[1000.0,"/zazimovac-gold-1l-pro-zazimovani-bazenu/"],[2000.0,"/zazimovac-gold-2l-pro-zazimovani-bazenu/"],[3000.0,"/zazimovac-gold-3l-pro-zazimovani-bazenu/"],[5000.0,"/zazimovac-gold-5l-pro-zazimovani-bazenu/"]]},{"b":"objem","x":[[1000.0,"/zazimovac-1l-pro-zazimovani-bazenu/"],[2000.0,"/zazimovac-2l-pro-zazimovani-bazenu/"],[3000.0,"/zazimovac-3l-pro-zazimovani-bazenu/"],[5000.0,"/zazimovac-5l-pro-zazimovani-bazenu/"]]},{"b":"objem","x":[[1000.0,"/zakladni-cistic-bazenu-1l/"],[2000.0,"/zakladni-cistic-bazenu-2l/"],[3000.0,"/zakladni-cistic-bazenu-3l/"],[5000.0,"/zakladni-cistic-bazenu-5l/"]]},{"b":"objem","x":[[20.0,"/vonne-esence-pro-virivky-pws-vanilka-20-ml/"],[250.0,"/vonne-esence-pro-virivky-pws-vanilka-250-ml/"],[500.0,"/vonne-esence-pro-virivky-pws-vanilka-0-5-l/"],[1000.0,"/vonne-esence-pro-virivky-pws-vanilka-1000-ml/"],[3000.0,"/vonne-esence-pro-virivky-pws-vanilka-3-l/"],[5000.0,"/vonne-esence-pro-virivky-pws-vanilka-5-l/"]]},{"b":"objem","x":[[20.0,"/vonne-esence-pro-virivky-pws-sweet-california-20-ml/"],[250.0,"/vonne-esence-pro-virivky-pws-sweet-california-250-ml/"],[500.0,"/vonne-esence-pro-virivky-pws-sweet-california-0-5l/"],[1000.0,"/vonne-esence-pro-virivky-pws-sweet-california-1000-ml/"],[3000.0,"/vonne-esence-pro-virivky-pws-sweet-california-3l/"],[5000.0,"/vonne-esence-pro-virivky-pws-sweet-california-5l/"]]},{"b":"objem","x":[[20.0,"/vonne-esence-pro-virivky-pws-spirit-of-australia-20-ml/"],[250.0,"/vonne-esence-pro-virivky-pws-spirit-of-australia-250-ml/"],[500.0,"/vonne-esence-pro-virivky-pws-spirit-of-australia-0-5-l/"],[1000.0,"/vonne-esence-pro-virivky-pws-spirit-of-australia-1000-ml/"],[3000.0,"/vonne-esence-pro-virivky-pws-spirit-of-australia-3-l/"],[5000.0,"/vonne-esence-pro-virivky-pws-spirit-of-australia-5-l/"]]},{"b":"objem","x":[[20.0,"/vonne-esence-pro-virivky-pws-rozkvetla-louka-20-ml/"],[250.0,"/vonne-esence-pro-virivky-pws-rozkvetla-louka-250-ml/"],[500.0,"/vonne-esence-pro-virivky-pws-rozkvetla-louka-0-5-l/"],[1000.0,"/vonne-esence-pro-virivky-pws-rozkvetla-louka-1000-ml/"],[3000.0,"/vonne-esence-pro-virivky-pws-rozkvetla-louka-3-l/"],[5000.0,"/vonne-esence-pro-virivky-pws-rozkvetla-louka-5l/"]]},{"b":"objem","x":[[20.0,"/vonne-esence-pro-virivky-pws-pomeranc-20-ml/"],[250.0,"/vonne-esence-pro-virivky-pws-pomeranc-250-ml/"],[500.0,"/vonne-esence-pro-virivky-pws-pomeranc-0-5-l/"],[1000.0,"/vonne-esence-pro-virivky-pws-pomeranc-1000-ml/"],[3000.0,"/vonne-esence-pro-virivky-pws-pomeranc-3-l/"],[5000.0,"/vonne-esence-pro-virivky-pws-pomeranc-5l/"]]},{"b":"objem","x":[[20.0,"/vonne-esence-pro-virivky-pws-new-zealand-20-ml/"],[250.0,"/vonne-esence-pro-virivky-pws-new-zealand-250-ml/"],[500.0,"/vonne-esence-pro-virivky-pws-new-zealand-0-5-l/"],[1000.0,"/vonne-esence-pro-virivky-pws-new-zealand-1000-ml/"],[3000.0,"/vonne-esence-pro-virivky-pws-new-zealand-3l/"],[5000.0,"/vonne-esence-pro-virivky-pws-new-zealand-5l/"]]},{"b":"objem","x":[[20.0,"/vonne-esence-pro-virivky-pws-morusove-kvety-20-ml/"],[250.0,"/vonne-esence-pro-virivky-pws-morusove-kvety-250-ml/"],[500.0,"/vonne-esence-pro-virivky-pws-morusove-kvety-0-5-l/"],[1000.0,"/vonne-esence-pro-virivky-pws-morusove-kvety-1000-ml/"],[3000.0,"/vonne-esence-pro-virivky-pws-morusove-kvety-3-l/"],[5000.0,"/vonne-esence-pro-virivky-pws-morusove-kvety-5-l/"]]},{"b":"objem","x":[[20.0,"/vonne-esence-pro-virivky-pws-more-20-ml/"],[250.0,"/vonne-esence-pro-virivky-pws-more-250-ml/"],[500.0,"/vonne-esence-pro-virivky-pws-more-0-5-l/"],[1000.0,"/vonne-esence-pro-virivky-pws-more-1000-ml/"],[3000.0,"/vonne-esence-pro-virivky-pws-more-3-l/"],[5000.0,"/vonne-esence-pro-virivky-pws-more-5-l/"]]},{"b":"objem","x":[[20.0,"/vonne-esence-pro-virivky-pws-mata-20-ml/"],[250.0,"/vonne-esence-pro-virivky-pws-mata-250-ml/"],[500.0,"/vonne-esence-pro-virivky-pws-mata-0-5-l/"],[1000.0,"/vonne-esence-pro-virivky-pws-mata-1000-ml/"],[3000.0,"/vonne-esence-pro-virivky-pws-mata-3-l/"],[5000.0,"/vonne-esence-pro-virivky-pws-mata-5-l/"]]},{"b":"objem","x":[[20.0,"/vonne-esence-pro-virivky-pws-mandarinka-20-ml/"],[250.0,"/vonne-esence-pro-virivky-pws-mandarinka-250-ml/"],[500.0,"/vonne-esence-pro-virivky-pws-mandarinka-0-5-l/"],[1000.0,"/vonne-esence-pro-virivky-pws-mandarinka-1000-ml/"],[3000.0,"/vonne-esence-pro-virivky-pws-mandarinka-3-l/"],[5000.0,"/vonne-esence-pro-virivky-pws-mandarinka-5-l/"]]},{"b":"objem","x":[[20.0,"/vonne-esence-pro-virivky-pws-levandule-20-ml/"],[250.0,"/vonne-esence-pro-virivky-pws-levandule-250-ml/"],[500.0,"/vonne-esence-pro-virivky-pws-levandule-0-5-l/"],[1000.0,"/vonne-esence-pro-virivky-pws-levandule-1000-ml/"],[3000.0,"/vonne-esence-pro-virivky-pws-levandule-3-l/"],[5000.0,"/vonne-esence-pro-virivky-pws-levandule-5-l/"]]},{"b":"objem","x":[[20.0,"/vonne-esence-pro-virivky-pws-jahoda-20-ml/"],[250.0,"/vonne-esence-pro-virivky-pws-jahoda-250-ml/"],[500.0,"/vonne-esence-pro-virivky-pws-jahoda-0-5-l/"],[1000.0,"/vonne-esence-pro-virivky-pws-jahoda-1000-ml/"],[3000.0,"/vonne-esence-pro-virivky-pws-jahoda-3-l/"],[5000.0,"/vonne-esence-pro-virivky-pws-jahoda-5-l/"]]},{"b":"objem","x":[[20.0,"/vonne-esence-pro-virivky-pws-havaj-20-ml/"],[250.0,"/vonne-esence-pro-virivky-pws-havaj-250-ml/"],[500.0,"/vonne-esence-pro-virivky-pws-havaj-0-5-l/"],[1000.0,"/vonne-esence-pro-virivky-pws-havaj-1000-ml/"],[3000.0,"/vonne-esence-pro-virivky-pws-havaj-3-l/"],[5000.0,"/vonne-esence-pro-virivky-pws-havaj-5-l/"]]},{"b":"objem","x":[[20.0,"/vonne-esence-pro-virivky-pws-frosty-australia-20-ml/"],[250.0,"/vonne-esence-pro-virivky-pws-frosty-australia-250-ml/"],[500.0,"/vonne-esence-pro-virivky-pws-frosty-australia-0-5-l/"],[1000.0,"/vonne-esence-pro-virivky-pws-frosty-australia-1000-ml/"],[3000.0,"/vonne-esence-pro-virivky-pws-frosty-australia-3-l/"],[5000.0,"/vonne-esence-pro-virivky-pws-frosty-australia-5-l/"]]},{"b":"objem","x":[[20.0,"/vonne-esence-pro-virivky-pws-eukalyptus-20-ml/"],[250.0,"/vonne-esence-pro-virivky-pws-eukalyptus-250-ml/"],[500.0,"/vonne-esence-pro-virivky-pws-eukalyptus-0-5-l/"],[1000.0,"/vonne-esence-pro-virivky-pws-eukalyptus-1000-ml/"],[3000.0,"/vonne-esence-pro-virivky-pws-eukalyptus-3-l/"],[5000.0,"/vonne-esence-pro-virivky-pws-eukalyptus-5-l/"]]},{"b":"objem","x":[[20.0,"/vonne-esence-pro-virivky-pws-citrusove-drevo-20-ml/"],[250.0,"/vonne-esence-pro-virivky-pws-citrusove-drevo-250-ml/"],[500.0,"/vonne-esence-pro-virivky-pws-citrusove-drevo-0-5-l/"],[1000.0,"/vonne-esence-pro-virivky-pws-citrusove-drevo-1000-ml/"],[3000.0,"/vonne-esence-pro-virivky-pws-citrusove-drevo-3-l/"],[5000.0,"/vonne-esence-pro-virivky-pws-citrusove-drevo-5-l/"]]},{"b":"objem","x":[[20.0,"/vonne-esence-pro-virivky-pws-citronela-20-ml/"],[250.0,"/vonne-esence-pro-virivky-pws-citronela-250-ml/"],[500.0,"/vonne-esence-pro-virivky-pws-citronela-0-5-l/"],[1000.0,"/vonne-esence-pro-virivky-pws-citronela-1000-ml/"],[3000.0,"/vonne-esence-pro-virivky-pws-citronela-3-l/"],[5000.0,"/vonne-esence-pro-virivky-pws-citronela-5-l/"]]},{"b":"objem","x":[[20.0,"/vonne-esence-pro-virivky-pws-borovice-pinie-20-ml/"],[250.0,"/vonne-esence-pro-virivky-pws-borovice-pinie-250-ml/"],[500.0,"/vonne-esence-pro-virivky-pws-borovice-pinie-0-5-l/"],[1000.0,"/vonne-esence-pro-virivky-pws-borovice-pinie-1000-ml/"],[3000.0,"/vonne-esence-pro-virivky-pws-borovice-pinie-3-l/"],[5000.0,"/vonne-esence-pro-virivky-pws-borovice-pinie-5-l/"]]},{"b":"objem","x":[[20.0,"/vonne-esence-pro-virivky-pws-australie-20-ml/"],[250.0,"/vonne-esence-pro-virivky-pws-australie-250-ml/"],[500.0,"/vonne-esence-pro-virivky-pws-australie-0-5-l/"],[1000.0,"/vonne-esence-pro-virivky-pws-australie-1000ml/"],[3000.0,"/vonne-esence-pro-virivky-pws-australie-3-l/"],[5000.0,"/vonne-esence-pro-virivky-pws-australie-5-l/"]]},{"b":"objem","x":[[1000.0,"/vlockovac-super-flock-poly-1l/"],[2000.0,"/vlockovac-super-flock-poly-2l/"],[3000.0,"/vlockovac-super-flock-poly-3l/"],[5000.0,"/vlockovac-super-flock-poly-5l/"],[10000.0,"/vlockovac-super-flock-poly-10l/"],[20000.0,"/vlockovac-super-flock-poly-20l/"],[30000.0,"/vlockovac-super-flock-poly-30l/"],[50000.0,"/vlockovac-super-flock-poly-50l/"]]},{"b":"hmotnost","x":[[1000.0,"/vlockovac-granulovany-1kg--doplneni/"],[3000.0,"/vlockovac-granulovany-3kg--doplneni/"],[5000.0,"/vlockovac-granulovany-5kg--doplneni/"],[10000.0,"/vlockovac-granulovany-10kg--doplneni/"]]},{"b":"hmotnost","x":[[1000.0,"/vlockovac-granulovany-1kg/"],[2000.0,"/vlockovac-granulovany-2kg/"],[3000.0,"/vlockovac-granulovany-3kg/"],[5000.0,"/vlockovac-granulovany-5kg/"],[10000.0,"/vlockovac-granulovany-10kg/"],[20000.0,"/vlockovac-granulovany-20kg/"],[30000.0,"/vlockovac-granulovany-30kg/"]]},{"b":"objem","x":[[1000.0,"/vlockovac-1l/"],[2000.0,"/vlockovac-2l/"],[3000.0,"/vlockovac-3l/"],[5000.0,"/vlockovac-5l/"],[10000.0,"/vlockovac-10l/"],[20000.0,"/vlockovac-20l/"],[50000.0,"/vlockovac-50l/"]]},{"b":"hmotnost","x":[[1000.0,"/trio-tablety-do-bazenu-3v1-20g-1kg/"],[2000.0,"/trio-tablety-do-bazenu-3v1-20g-2kg/"],[3000.0,"/trio-tablety-do-bazenu-3v1-20g-3kg/"],[5000.0,"/trio-tablety-do-bazenu-3v1-20g-5kg/"]]},{"b":"hmotnost","x":[[1000.0,"/trio-tablety-do-bazenu-3v1-200g-1kg/"],[2000.0,"/trio-tablety-do-bazenu-3v1-200g-2kg/"],[3000.0,"/trio-tablety-do-bazenu-3v1-200g-3kg/"],[5000.0,"/trio-tablety-do-bazenu-3v1-200g-5kg/"],[10000.0,"/trio-tablety-do-bazenu-3v1-200g-10kg/"]]},{"b":"objem","x":[[125.0,"/tangit-pvc-u-lepidlo-125ml/"],[250.0,"/tangit-pvc-u-lepidlo-250ml/"],[500.0,"/tangit-pvc-u-lepidlo-500ml/"],[1000.0,"/tangit-pvc-u-lepidlo-1000ml/"]]},{"b":"objem","x":[[125.0,"/tangit-pvc-u-cistic-125ml/"],[1000.0,"/tangit-pvc-u-cistic-1000ml/"]]},{"b":"objem","x":[[1000.0,"/snizeni-tvrdosti-bazenove-vody-1l/"],[2000.0,"/snizeni-tvrdosti-bazenove-vody-2l/"],[3000.0,"/snizeni-tvrdosti-bazenove-vody-3l/"],[5000.0,"/snizeni-tvrdosti-bazenove-vody-5l/"],[10000.0,"/snizeni-tvrdosti-bazenove-vody-10l/"],[20000.0,"/snizeni-tvrdosti-bazenove-vody-20l/"]]},{"b":"objem","x":[[50.0,"/sklenena-pipeta-pro-50-ml-lahev-din18/"],[100.0,"/sklenena-pipeta-pro-100-ml-lahev-din18/"]]},{"b":"objem","x":[[1000.0,"/shlukovac-1l/"],[2000.0,"/shlukovac-2l/"],[3000.0,"/shlukovac-3l/"],[5000.0,"/shlukovac-5l/"]]},{"b":"objem","x":[[4000.0,"/saunovy-kbelik-4-l-s-plastovou-vlozkou/"],[7000.0,"/saunovy-kbelik-7-l-s-plastovou-vlozkou/"]]},{"b":"hmotnost","x":[[1000.0,"/rychlorozpustne-tablety-do-bazenu-20g-1kg/"],[2000.0,"/rychlorozpustne-tablety-do-bazenu-20g-2kg/"],[3000.0,"/rychlorozpustne-tablety-do-bazenu-20g-3kg/"],[5000.0,"/rychlorozpustne-tablety-do-bazenu-20g-5kg/"],[10000.0,"/rychlorozpustne-tablety-do-bazenu-20g-10kg/"]]},{"b":"objem","x":[[50.0,"/rento-telovy-krem-50ml-arkticka-borovice/"],[400.0,"/rento-telovy-krem-400ml-arkticka-borovice/"]]},{"b":"objem","x":[[50.0,"/rento-sprchovy-gel-50ml-svatojanska-briza/"],[400.0,"/rento-sprchovy-gel-400ml-svatojanska-briza/"]]},{"b":"objem","x":[[50.0,"/rento-sprchovy-gel-50ml-boruvka/"],[400.0,"/rento-sprchovy-gel-400ml-boruvka/"]]},{"b":"objem","x":[[50.0,"/rento-sprchovy-gel-50ml-arkticka-borovice/"],[400.0,"/rento-sprchovy-gel-400ml-arkticka-borovice/"]]},{"b":"objem","x":[[10.0,"/rento-esence-10-ml-forest/"],[400.0,"/rento-saunova-vune-scent-forest--400-ml/"]]},{"b":"objem","x":[[10.0,"/rento-saunova-vune-zimni-koreni--10ml/"],[400.0,"/rento-saunova-vune-pernik--400ml/"]]},{"b":"objem","x":[[10.0,"/rento-saunova-vune-arctic-berry--10ml/"],[400.0,"/rento-esence-400-ml-arctic-berry/"]]},{"b":"objem","x":[[50.0,"/rento-kondicioner-na-vlasy-50ml-boruvka/"],[400.0,"/rento-kondicioner-na-vlasy-400ml-boruvka/"]]},{"b":"objem","x":[[50.0,"/rento-kondicioner-na-vlasy-50ml-arkticka-borovice/"],[400.0,"/rento-kondicioner-na-vlasy-400ml-arkticka-borovice/"]]},{"b":"objem","x":[[10.0,"/rento-esence-10-ml-vyuzena-brezova-kura/"],[400.0,"/rento-esence-400-ml-vyuzena-brezova-kura/"]]},{"b":"objem","x":[[10.0,"/rento-esence-10-ml-svatojanska-briza/"],[400.0,"/rento-esence-400-ml-svatojanska-briza/"]]},{"b":"objem","x":[[10.0,"/rento-esence-10-ml-eucalyptus/"],[400.0,"/rento-esence-400-ml-eucalyptus/"]]},{"b":"objem","x":[[10.0,"/rento-esence-10-ml-citrus/"],[400.0,"/rento-esence-400-ml-citrus/"]]},{"b":"objem","x":[[1000.0,"/pws-stabilizator-tvrdosti-1l/"],[2000.0,"/pws-stabilizator-tvrdosti-2l/"],[3000.0,"/pws-stabilizator-tvrdosti-3l/"],[5000.0,"/pws-stabilizator-tvrdosti-5l/"],[10000.0,"/pws-stabilizator-tvrdosti-10l/"],[20000.0,"/pws-stabilizator-tvrdosti-20l/"],[30000.0,"/pws-stabilizator-tvrdosti-30l/"],[50000.0,"/pws-stabilizator-tvrdosti-50l/"]]},{"b":"hmotnost","x":[[500.0,"/pws-filtracni-kulicky-500g/"],[700.0,"/pws-filtracni-kulicky-700g/"],[1400.0,"/pws-filtracni-kulicky-1400g/"]]},{"b":"objem","x":[[1000.0,"/pws-cistic-filtracnich-kulicek-1l/"],[2000.0,"/pws-cistic-filtracnich-kulicek-2l/"],[3000.0,"/pws-cistic-filtracnich-kulicek-3l/"]]},{"b":"objem","x":[[1000.0,"/projasnovac-bazenove-vody-1l/"],[2000.0,"/projasnovac-bazenove-vody-2l/"],[3000.0,"/projasnovac-bazenove-vody-3l/"],[5000.0,"/projasnovac-bazenove-vody-5l/"],[10000.0,"/projasnovac-bazenove-vody-10l/"],[20000.0,"/projasnovac-bazenove-vody-20l/"],[50000.0,"/projasnovac-bazenove-vody-50l/"]]},{"b":"objem","x":[[1000.0,"/ph-plus-1l-kapalny/"],[2000.0,"/ph-plus-2l-kapalny/"],[3000.0,"/ph-plus-3l-kapalny/"],[5000.0,"/ph-plus-5l-kapalny/"],[10000.0,"/ph-plus-10l-kapalny/"],[20000.0,"/ph-plus-20l-kapalny/"],[50000.0,"/ph-plus-50l-kapalny/"]]},{"b":"hmotnost","x":[[1000.0,"/ph-plus-1-kg-pro-upravu-ph-vody--doplneni/"],[3000.0,"/ph-plus-3-kg-pro-upravu-ph-vody--doplneni/"],[5000.0,"/ph-plus-5-kg-pro-upravu-ph-vody--doplneni/"],[10000.0,"/ph-plus-10-kg-pro-upravu-ph-vody--doplneni/"]]},{"b":"hmotnost","x":[[1000.0,"/ph-plus-1kg-pro-upravu-ph-vody/"],[2000.0,"/ph-plus-2kg-pro-upravu-ph-vody/"],[3000.0,"/ph-plus-3kg-pro-upravu-ph-vody/"],[5000.0,"/ph-plus-5-kg-pro-upravu-ph-vody/"],[10000.0,"/ph-plus-10kg-pro-upravu-ph-vody/"],[20000.0,"/ph-plus-20kg-pro-upravu-ph-vody/"],[30000.0,"/ph-plus-30-kg-pro-upravu-ph-vody/"],[40000.0,"/ph-plus-40-kg-pro-upravu-ph-vody/"]]},{"b":"hmotnost","x":[[1500.0,"/ph-minus-1-5kg-pro-upravu-ph-vody/"],[2500.0,"/ph-minus-2-5kg-pro-upravu-ph-vody/"],[4500.0,"/ph-minus-4-5kg-pro-upravu-ph-vody/"],[7500.0,"/ph-minus-7-5kg-pro-upravu-ph-vody/"],[14000.0,"/ph-minus-14-kg-pro-upravu-ph-vody/"],[25000.0,"/ph-minus-25-kg-pro-upravu-ph-vody/"],[40000.0,"/ph-minus-40-kg-pro-upravu-ph-vody/"]]},{"b":"objem","x":[[1000.0,"/ph-minus-1l-kapalny/"],[2000.0,"/ph-minus-2l-kapalny/"],[3000.0,"/ph-minus-3l-kapalny/"],[5000.0,"/ph-minus-5l-kapalny/"],[10000.0,"/ph-minus-10l-kapalny/"],[20000.0,"/ph-minus-20l-kapalny-doprava-zdarma-po-cele-cr/"],[20000.0,"/ph-minus-20l-kapalny/"],[50000.0,"/ph-minus-50l-kapalny/"]]},{"b":"hmotnost","x":[[1000.0,"/ph-minus-1-kg-pro-upravu-ph-vody--doplneni/"],[3000.0,"/ph-minus-3-kg-pro-upravu-ph-vody--doplneni/"],[5000.0,"/ph-minus-5-kg-pro-upravu-ph-vody--doplneni/"],[10000.0,"/ph-minus-10-kg-pro-upravu-ph-vody--doplneni/"]]},{"b":"hmotnost","x":[[1000.0,"/oxi-kyslikove-tablety-do-bazenu-200g-1kg/"],[2000.0,"/oxi-kyslikove-tablety-do-bazenu-200g-2kg/"],[3000.0,"/oxi-kyslikove-tablety-do-bazenu-200g-3kg/"],[5000.0,"/oxi-kyslikove-tablety-do-bazenu-200g-5kg/"],[10000.0,"/oxi-kyslikove-tablety-do-bazenu-200g-10kg/"]]},{"b":"objem","x":[[1000.0,"/odpenovac-1l/"],[2000.0,"/odpenovac-2l/"],[3000.0,"/odpenovac-3l/"],[5000.0,"/odpenovac-5l/"]]},{"b":"hmotnost","x":[[1000.0,"/multi-tablety-6v1-do-bazenu-20g-1-kg/"],[2000.0,"/multi-tablety-6v1-do-bazenu-20g-2-kg/"],[3000.0,"/multi-tablety-6v1-do-bazenu-20g-3-kg/"],[5000.0,"/multi-tablety-6v1-do-bazenu-20g-5-kg/"],[10000.0,"/multi-tablety-6v1-do-bazenu-20g-10-kg/"],[20000.0,"/multi-tablety-6v1-do-bazenu-20g-20-kg/"],[30000.0,"/multi-tablety-6v1-do-bazenu-20g-30-kg/"]]},{"b":"hmotnost","x":[[1000.0,"/multi-tablety-6v1-do-bazenu-200g-1-kg/"],[2000.0,"/multi-tablety-6v1-do-bazenu-200g-2kg/"],[3000.0,"/multi-tablety-6v1-do-bazenu-200g-3kg/"],[5000.0,"/multi-tablety-6v1-do-bazenu-200g-5kg/"],[10000.0,"/multi-tablety-6v1-do-bazenu-200g-10kg/"],[20000.0,"/multi-tablety-6v1-do-bazenu-200g-20kg/"],[30000.0,"/multi-tablety-6v1-do-bazenu-200g-30kg/"],[50000.0,"/multi-tablety-6v1-do-bazenu-200g-50kg/"]]},{"b":"hmotnost","x":[[500.0,"/multi-tablety-5v1-do-bazenu-blok-500g-0-5-kg/"],[1500.0,"/multi-tablety-5v1-do-bazenu-blok-500g-1-5-kg/"],[3000.0,"/multi-tablety-5v1-do-bazenu-blok-500g-3-kg/"],[5000.0,"/multi-tablety-5v1-do-bazenu-blok-500g-5-kg/"]]},{"b":"hmotnost","x":[[1000.0,"/multi-tablety-5v1-do-bazenu-20g-1kg/"],[2000.0,"/multi-tablety-5v1-do-bazenu-20g-2-kg/"],[3000.0,"/multi-tablety-5v1-do-bazenu-20g-3-kg/"],[5000.0,"/multi-tablety-5v1-do-bazenu-20g-5-kg/"],[10000.0,"/multi-tablety-5v1-do-bazenu-20g-10-kg/"],[20000.0,"/multi-tablety-5v1-do-bazenu-20g-20-kg/"],[30000.0,"/multi-tablety-5v1-do-bazenu-20g-30-kg/"]]},{"b":"hmotnost","x":[[1000.0,"/multi-tablety-5v1-do-bazenu-200g-1-kg/"],[2000.0,"/multi-tablety-5v1-do-bazenu-200g-2-kg/"],[3000.0,"/multi-tablety-5v1-do-bazenu-200g-3-kg/"],[5000.0,"/multi-tablety-5v1-do-bazenu-200g-5-kg/"],[10000.0,"/multi-tablety-5v1-do-bazenu-200g-10-kg/"],[20000.0,"/multi-tablety-5v1-do-bazenu-200g-20-kg/"],[30000.0,"/multi-tablety-5v1-do-bazenu-200g-30-kg/"],[50000.0,"/multi-tablety-5v1-do-bazenu-200g-50-kg/"]]},{"b":"objem","x":[[250.0,"/lepidlo-pvc-griffon-wdf-05-rychloschnouci-250-ml/"],[500.0,"/lepidlo-pvc-griffon-wdf-05-rychloschnouci-500-ml/"]]},{"b":"objem","x":[[250.0,"/lepidlo-pvc-griffon-uni-100-se-stetcem-250-ml/"],[500.0,"/lepidlo-pvc-griffon-uni-100-se-stetcem-500-ml/"]]},{"b":"objem","x":[[250.0,"/lepidlo-griffon-wdf-05-250-ml/"],[500.0,"/lepidlo-griffon-wdf-05-500ml/"]]},{"b":"hmotnost","x":[[1000.0,"/kyslikovy-granulat-oxi-1kg/"],[2000.0,"/kyslikovy-granulat-oxi-2kg/"],[3000.0,"/kyslikovy-granulat-oxi-3kg/"],[5000.0,"/kyslikovy-granulat-oxi-5kg/"],[10000.0,"/kyslikovy-granulat-oxi-10kg/"],[20000.0,"/kyslikovy-granulat-oxi-20kg/"],[30000.0,"/kyslikovy-granulat-oxi-30kg/"]]},{"b":"objem","x":[[1000.0,"/kyslikovy-aktivator-nepenivy-1l/"],[2000.0,"/kyslikovy-aktivator-nepenivy-2l/"],[3000.0,"/kyslikovy-aktivator-nepenivy-3l/"],[5000.0,"/kyslikovy-aktivator-nepenivy-5l/"]]},{"b":"objem","x":[[1000.0,"/kyslikovy-aktivator-1l/"],[2000.0,"/kyslikovy-aktivator-2l/"],[3000.0,"/kyslikovy-aktivator-3l/"],[5000.0,"/kyslikovy-aktivator-5l/"],[10000.0,"/kyslikovy-aktivator-10l/"],[20000.0,"/kyslikovy-aktivator-20l/"],[50000.0,"/kyslikovy-aktivator-50l/"]]},{"b":"hmotnost","x":[[1000.0,"/chlor-stop-1kg/"],[2000.0,"/chlor-stop-2kg/"],[3000.0,"/chlor-stop-3kg/"],[7000.0,"/chlor-stop-7kg/"],[14000.0,"/chlor-stop-14kg/"],[28000.0,"/chlor-stop-28kg/"],[45000.0,"/chlor-stop-45kg/"]]},{"b":"hmotnost","x":[[1000.0,"/chlor-stabil-pro-stabilizaci-chloru-v-bazenu-1-kg/"],[2000.0,"/chlor-stabil-pro-stabilizaci-chloru-v-bazenu-2-kg/"],[3000.0,"/chlor-stabil-pro-stabilizaci-chloru-v-bazenu-3-kg/"],[5000.0,"/chlor-stabil-pro-stabilizaci-chloru-v-bazenu-5-kg/"]]},{"b":"hmotnost","x":[[1000.0,"/chlor-sok-organicky-granulat-1kg--doplneni/"],[3000.0,"/chlor-sok-organicky-granulat-3kg--doplneni/"],[5000.0,"/chlor-sok-organicky-granulat-5kg--doplneni/"],[10000.0,"/chlor-sok-organicky-granulat-10kg--doplneni/"]]},{"b":"hmotnost","x":[[1000.0,"/chlor-sok-organicky-granulat-1kg/"],[2000.0,"/chlor-sok-organicky-granulat-2kg/"],[3000.0,"/chlor-sok-organicky-granulat-3kg/"],[5000.0,"/chlor-sok-organicky-granulat-5kg/"],[10000.0,"/chlor-sok-organicky-granulat-10kg/"],[20000.0,"/chlor-sok-organicky-granulat-20kg/"],[30000.0,"/chlor-sok-organicky-granulat-30kg/"],[50000.0,"/chlor-sok-organicky-granulat-50kg/"]]},{"b":"hmotnost","x":[[1000.0,"/chlorovy-granulat-rychlorozpustny-1kg/"],[2000.0,"/chlorovy-granulat-rychlorozpustny-2kg/"],[3000.0,"/chlorovy-granulat-rychlorozpustny-3kg/"],[5000.0,"/chlorovy-granulat-rychlorozpustny-5kg/"],[10000.0,"/chlorovy-granulat-rychlorozpustny-10kg/"],[20000.0,"/chlorovy-granulat-rychlorozpustny-20kg/"],[30000.0,"/chlorovy-granulat-rychlorozpustny-30kg/"]]},{"b":"hmotnost","x":[[1000.0,"/chlorove-tablety-pomalurozpustne-20g-1kg/"],[2000.0,"/chlorove-tablety-pomalurozpustne-20g-2kg/"],[3000.0,"/chlorove-tablety-pomalurozpustne-20g-3kg/"],[5000.0,"/chlorove-tablety-pomalurozpustne-20g-5kg/"],[10000.0,"/chlorove-tablety-pomalurozpustne-20g-10kg/"],[20000.0,"/chlorove-tablety-pomalurozpustne-20g-20kg/"],[30000.0,"/chlorove-tablety-pomalurozpustne-20g-30kg/"]]},{"b":"hmotnost","x":[[1000.0,"/chlorove-tablety-pomalurozpustne-200g-1kg/"],[2000.0,"/chlorove-tablety-pomalurozpustne-200g-2kg/"],[3000.0,"/chlorove-tablety-pomalurozpustne-200g-3kg/"],[5000.0,"/chlorove-tablety-pomalurozpustne-200g-5kg/"],[10000.0,"/chlorove-tablety-pomalurozpustne-200g-10kg/"],[20000.0,"/chlorove-tablety-pomalurozpustne-200g-20kg/"],[30000.0,"/chlorove-tablety-pomalurozpustne-200g-30kg/"]]},{"b":"objem","x":[[3000.0,"/chlornan-sodny-stabilizovany-3l/"],[5000.0,"/chlornan-sodny-stabilizovany-5l/"],[10000.0,"/chlornan-sodny-stabilizovany-10l/"],[20000.0,"/chlornan-sodny-stabilizovany-20l-doprava-zdarma-po-cele-cr/"],[20000.0,"/chlornan-sodny-stabilizovany-20l/"],[50000.0,"/chlornan-sodny-stabilizovany-50l/"]]},{"b":"objem","x":[[1000.0,"/hanscraft-bazen-zazimovani-bazenu-1-l-2/"],[5000.0,"/hanscraft-bazen-zazimovani-bazenu-5-l-2/"]]},{"b":"hmotnost","x":[[1000.0,"/hanscraft-bazen-shock-chlor-1-kg-2/"],[2500.0,"/hanscraft-bazen-shock-chlor-2-5-kg-2/"]]},{"b":"hmotnost","x":[[900.0,"/hanscraft-bazen-ph-plus-0-9-kg-2/"],[3000.0,"/hanscraft-bazen-ph-plus-3-kg-2/"]]},{"b":"hmotnost","x":[[1500.0,"/hanscraft-bazen-ph-minus-1-5-kg-2/"],[4500.0,"/hanscraft-bazen-ph-minus-4-5-kg-2/"]]},{"b":"hmotnost","x":[[1000.0,"/hanscraft-bazen-multi-tablety-4v1-1-kg-2/"],[2400.0,"/hanscraft-bazen-multi-tablety-4v1-2-4-kg-2/"]]},{"b":"hmotnost","x":[[200.0,"/geotextilni-podlozka-pod-bazen-4-6-m-200-g-m2/"],[300.0,"/geotextilni-podlozka-pod-bazen-4-6-m-300-g-m2/"]]},{"b":"hmotnost","x":[[200.0,"/geotextilni-podlozka-pod-bazen-3-6-m-200-g-m2/"],[300.0,"/geotextilni-podlozka-pod-bazen-3-6-m-300-g-m2/"]]},{"b":"objem","x":[[1000.0,"/gelovy-cistic-super-ca-1l/"],[2000.0,"/gelovy-cistic-super-ca-2l/"],[3000.0,"/gelovy-cistic-super-ca-3l/"],[5000.0,"/gelovy-cistic-super-ca-5l/"]]},{"b":"hmotnost","x":[[15000.0,"/filtracni-napln-zeolit-1-2-5-mm-15-kg/"],[20000.0,"/filtracni-napln-zeolit-1-2-5-mm-20-kg/"]]},{"b":"hmotnost","x":[[1000.0,"/duo-tablety-do-bazenu-1kg/"],[2000.0,"/duo-tablety-do-bazenu-2kg/"],[3000.0,"/duo-tablety-do-bazenu-3kg/"],[5000.0,"/duo-tablety-do-bazenu-5kg/"],[10000.0,"/duo-tablety-do-bazenu-10kg/"]]},{"b":"objem","x":[[250.0,"/dezinfekcni-gel-aloe-vera--virocid--0-25-l/"],[500.0,"/dezinfekcni-gel-aloe-vera--virocid--0-5-l/"],[1000.0,"/dezinfekcni-gel-aloe-vera--virocid--1-l/"],[3000.0,"/dezinfekcni-gel-aloe-vera--virocid--3-l/"]]},{"b":"objem","x":[[250.0,"/dezinfekce-etl--virocid--0-25-l/"],[500.0,"/dezinfekce-etl--virocid--0-5-l/"],[1000.0,"/dezinfekce-etl--virocid--1-l/"],[3000.0,"/dezinfekce-etl--virocid--3-l/"],[5000.0,"/dezinfekce-etl--virocid--5-l/"],[10000.0,"/dezinfekce-etl--virocid--10-l/"],[30000.0,"/dezinfekce-etl--virocid--30-l/"]]},{"b":"objem","x":[[1000.0,"/cistic-super-a-1l/"],[2000.0,"/cistic-super-a-2l/"],[3000.0,"/cistic-super-a-3l/"],[5000.0,"/cistic-super-a-5l-2/"]]},{"b":"objem","x":[[1000.0,"/cistic-potrubi-1l/"],[2000.0,"/cistic-potrubi-2l/"],[3000.0,"/cistic-potrubi-3l/"],[5000.0,"/cistic-potrubi-5l/"]]},{"b":"objem","x":[[1000.0,"/cistic-plus-1l/"],[2000.0,"/cistic-plus-2l/"],[3000.0,"/cistic-plus-3l/"],[5000.0,"/cistic-plus-5l/"]]},{"b":"objem","x":[[125.0,"/cistic-griffon-pvc--pvc-c-abs-125-ml/"],[250.0,"/cistic-griffon-pvc--pvc-c-abs-250-ml/"],[500.0,"/cistic-griffon-pvc--pvc-c-abs-500-ml/"]]},{"b":"objem","x":[[1000.0,"/cistic-filtru-1l/"],[2000.0,"/cistic-filtru-2l/"],[3000.0,"/cistic-filtru-3l/"],[5000.0,"/cistic-filtru-5l/"]]},{"b":"objem","x":[[1000.0,"/cistic-blue-1l/"],[2000.0,"/cistic-blue-2l/"],[3000.0,"/cistic-blue-3l/"],[5000.0,"/cistic-blue-5l/"]]},{"b":"hmotnost","x":[[800.0,"/bromove-tablety-do-bazenu-0-8-kg/"],[1000.0,"/bromove-tablety-do-bazenu-1-kg/"],[2000.0,"/bromove-tablety-do-bazenu-2-kg/"],[3000.0,"/bromove-tablety-do-bazenu-3-kg/"],[5000.0,"/bromove-tablety-do-bazenu-5-kg/"]]},{"b":"hmotnost","x":[[2500.0,"/automaticky-davkovac-chemie-2-5-kg--on-line-/"],[4500.0,"/automaticky-davkovac-chemie-4-5-kg--on-line-/"]]},{"b":"hmotnost","x":[[2500.0,"/automaticky-davkovac-chemie-2-5-kg--off-line-/"],[4500.0,"/automaticky-davkovac-chemie-4-5-kg--off-line-/"]]},{"b":"hmotnost","x":[[1000.0,"/alkalita-plus-1kg/"],[1500.0,"/alkalita-plus-1-5kg/"],[2000.0,"/alkalita-plus-2kg/"],[4500.0,"/alkalita-plus-4-5kg/"],[9000.0,"/alkalita-plus-9kg/"],[18000.0,"/alkalita-plus-18kg/"],[28000.0,"/alkalita-plus-28kg/"]]},{"b":"hmotnost","x":[[1000.0,"/alkalita-plus-1kg--doplneni/"],[5000.0,"/alkalita-plus-5kg--doplneni/"],[10000.0,"/alkalita-plus-10kg--doplneni/"]]},{"b":"objem","x":[[3000.0,"/alkalicky-cistic-3l/"],[5000.0,"/alkalicky-cistic-5l/"]]},{"b":"objem","x":[[1000.0,"/algicid-1l-na-rasy-v-bazenu-2/"],[2000.0,"/algicid-2l-na-rasy-v-bazenu-2/"],[3000.0,"/algicid-3l-na-rasy-v-bazenu-2/"],[5000.0,"/algicid-5l-na-rasy-v-bazenu-2/"],[10000.0,"/algicid-10l-na-rasy-v-bazenu-2/"],[20000.0,"/algicid-20l-na-rasy-v-bazenu-2/"],[30000.0,"/algicid-30l-na-rasy-v-bazenu-2/"],[50000.0,"/algicid-50l-na-rasy-v-bazenu-2/"]]},{"b":"hmotnost","x":[[1000.0,"/pws-multi-tablety-11v1-maxi-eko-1kg/"],[3000.0,"/pws-multi-tablety-11v1-maxi-eko-3kg/"],[10000.0,"/pws-multi-tablety-11v1-maxi-eko-10kg/"],[20000.0,"/pws-multi-tablety-11v1-maxi-eko-20kg/"],[30000.0,"/pws-multi-tablety-11v1-maxi-eko-30kg/"],[40000.0,"/pws-multi-tablety-11v1-maxi-eko-40kg/"],[50000.0,"/pws-multi-tablety-11v1-maxi-eko-50kg/"]]},{"b":"objem","x":[[1000.0,"/pws-oxy-roztok-1l/"],[2000.0,"/pws-oxy-roztok-2l/"],[3000.0,"/pws-oxy-roztok-3l/"],[5000.0,"/pws-oxy-roztok-5l/"],[10000.0,"/pws-oxy-roztok-10l/"],[20000.0,"/pws-oxy-roztok-20l/"],[30000.0,"/pws-oxy-roztok-30l/"],[50000.0,"/pws-oxy-roztok-50l/"]]},{"b":"objem","x":[[1000.0,"/vlockovac-blue-1l/"],[2000.0,"/vlockovac-blue-2l/"],[3000.0,"/vlockovac-blue-3l/"],[5000.0,"/vlockovac-blue-5l/"]]},{"b":"objem","x":[[250.0,"/koloidni-stribro-20ppm-250-ml/"],[500.0,"/koloidni-stribro-20ppm-500-ml/"],[1000.0,"/koloidni-stribro-20ppm-1000-ml/"]]},{"b":"objem","x":[[75.0,"/pufr---75-ml-tlumici-roztok-4-01---pro-kalibraci-merici-sondy-pro-stanoveni-hodnoty-ph/"],[250.0,"/pufr---250-ml-tlumici-roztok-4-01---pro-kalibraci-merici-sondy-pro-stanoveni-hodnoty-ph/"]]},{"b":"objem","x":[[75.0,"/pufr---75-ml-tlumici-roztok-7-00---pro-kalibraci-merici-sondy-pro-stanoveni-hodnoty-ph/"],[250.0,"/pufr---250-ml-tlumici-roztok-7-00---pro-kalibraci-merici-sondy-pro-stanoveni-hodnoty-ph/"]]},{"b":"hmotnost","x":[[1000.0,"/oxi-kyslikove-tablety-do-bazenu-20g-1kg/"],[2000.0,"/oxi-kyslikove-tablety-do-bazenu-20g-2kg/"],[3000.0,"/oxi-kyslikove-tablety-do-bazenu-20g-3kg/"],[5000.0,"/oxi-kyslikove-tablety-do-bazenu-20g-5kg/"],[10000.0,"/oxi-kyslikove-tablety-do-bazenu-20g-10kg/"]]},{"b":"objem","x":[[20000.0,"/peroxid-vodiku-35-roztok--20l/"],[30000.0,"/peroxid-vodiku-35-roztok--30l/"],[50000.0,"/peroxid-vodiku-35-roztok--50l/"]]},{"b":"hmotnost","x":[[1000.0,"/sul-do-mycky-lavava-1kg/"],[2000.0,"/sul-do-mycky-lavava-eco-2-kg/"],[4000.0,"/sul-do-mycky-lavava-eco-4-kg/"]]},{"b":"hmotnost","x":[[500.0,"/modra-skalice-azurito--siran-mednaty--0-5-kg/"],[1000.0,"/modra-skalice-azurito-siran-mednaty/"]]},{"b":"objem","x":[[1000.0,"/fosfat-minus-allalgas-1l/"],[2000.0,"/fosfat-minus-allalgas-2l/"],[3000.0,"/fosfat-minus-allalgas-3l/"],[5000.0,"/fosfat-minus-allalgas-5l/"]]},{"b":"objem","x":[[1000.0,"/peroxid-vodiku-4-9-technito/"],[5000.0,"/peroxid-vodiku-4-9-technito-5l/"],[10000.0,"/peroxid-vodiku-4-9-technito-10l/"]]}],"p":{"/zazimovaci-ld-pe-tkana-plachta-na-bazen-200g-m2-vyroba-na-prani/":0,"/zazimovaci-ld-pe-tkana-plachta-na-bazen-250g-m2-vyroba-na-prani/":0,"/zazimovac-gold-1l-pro-zazimovani-bazenu/":1,"/zazimovac-gold-2l-pro-zazimovani-bazenu/":1,"/zazimovac-gold-3l-pro-zazimovani-bazenu/":1,"/zazimovac-gold-5l-pro-zazimovani-bazenu/":1,"/zazimovac-1l-pro-zazimovani-bazenu/":2,"/zazimovac-2l-pro-zazimovani-bazenu/":2,"/zazimovac-3l-pro-zazimovani-bazenu/":2,"/zazimovac-5l-pro-zazimovani-bazenu/":2,"/zakladni-cistic-bazenu-1l/":3,"/zakladni-cistic-bazenu-2l/":3,"/zakladni-cistic-bazenu-3l/":3,"/zakladni-cistic-bazenu-5l/":3,"/vonne-esence-pro-virivky-pws-vanilka-20-ml/":4,"/vonne-esence-pro-virivky-pws-vanilka-250-ml/":4,"/vonne-esence-pro-virivky-pws-vanilka-0-5-l/":4,"/vonne-esence-pro-virivky-pws-vanilka-1000-ml/":4,"/vonne-esence-pro-virivky-pws-vanilka-3-l/":4,"/vonne-esence-pro-virivky-pws-vanilka-5-l/":4,"/vonne-esence-pro-virivky-pws-sweet-california-20-ml/":5,"/vonne-esence-pro-virivky-pws-sweet-california-250-ml/":5,"/vonne-esence-pro-virivky-pws-sweet-california-0-5l/":5,"/vonne-esence-pro-virivky-pws-sweet-california-1000-ml/":5,"/vonne-esence-pro-virivky-pws-sweet-california-3l/":5,"/vonne-esence-pro-virivky-pws-sweet-california-5l/":5,"/vonne-esence-pro-virivky-pws-spirit-of-australia-20-ml/":6,"/vonne-esence-pro-virivky-pws-spirit-of-australia-250-ml/":6,"/vonne-esence-pro-virivky-pws-spirit-of-australia-0-5-l/":6,"/vonne-esence-pro-virivky-pws-spirit-of-australia-1000-ml/":6,"/vonne-esence-pro-virivky-pws-spirit-of-australia-3-l/":6,"/vonne-esence-pro-virivky-pws-spirit-of-australia-5-l/":6,"/vonne-esence-pro-virivky-pws-rozkvetla-louka-20-ml/":7,"/vonne-esence-pro-virivky-pws-rozkvetla-louka-250-ml/":7,"/vonne-esence-pro-virivky-pws-rozkvetla-louka-0-5-l/":7,"/vonne-esence-pro-virivky-pws-rozkvetla-louka-1000-ml/":7,"/vonne-esence-pro-virivky-pws-rozkvetla-louka-3-l/":7,"/vonne-esence-pro-virivky-pws-rozkvetla-louka-5l/":7,"/vonne-esence-pro-virivky-pws-pomeranc-20-ml/":8,"/vonne-esence-pro-virivky-pws-pomeranc-250-ml/":8,"/vonne-esence-pro-virivky-pws-pomeranc-0-5-l/":8,"/vonne-esence-pro-virivky-pws-pomeranc-1000-ml/":8,"/vonne-esence-pro-virivky-pws-pomeranc-3-l/":8,"/vonne-esence-pro-virivky-pws-pomeranc-5l/":8,"/vonne-esence-pro-virivky-pws-new-zealand-20-ml/":9,"/vonne-esence-pro-virivky-pws-new-zealand-250-ml/":9,"/vonne-esence-pro-virivky-pws-new-zealand-0-5-l/":9,"/vonne-esence-pro-virivky-pws-new-zealand-1000-ml/":9,"/vonne-esence-pro-virivky-pws-new-zealand-3l/":9,"/vonne-esence-pro-virivky-pws-new-zealand-5l/":9,"/vonne-esence-pro-virivky-pws-morusove-kvety-20-ml/":10,"/vonne-esence-pro-virivky-pws-morusove-kvety-250-ml/":10,"/vonne-esence-pro-virivky-pws-morusove-kvety-0-5-l/":10,"/vonne-esence-pro-virivky-pws-morusove-kvety-1000-ml/":10,"/vonne-esence-pro-virivky-pws-morusove-kvety-3-l/":10,"/vonne-esence-pro-virivky-pws-morusove-kvety-5-l/":10,"/vonne-esence-pro-virivky-pws-more-20-ml/":11,"/vonne-esence-pro-virivky-pws-more-250-ml/":11,"/vonne-esence-pro-virivky-pws-more-0-5-l/":11,"/vonne-esence-pro-virivky-pws-more-1000-ml/":11,"/vonne-esence-pro-virivky-pws-more-3-l/":11,"/vonne-esence-pro-virivky-pws-more-5-l/":11,"/vonne-esence-pro-virivky-pws-mata-20-ml/":12,"/vonne-esence-pro-virivky-pws-mata-250-ml/":12,"/vonne-esence-pro-virivky-pws-mata-0-5-l/":12,"/vonne-esence-pro-virivky-pws-mata-1000-ml/":12,"/vonne-esence-pro-virivky-pws-mata-3-l/":12,"/vonne-esence-pro-virivky-pws-mata-5-l/":12,"/vonne-esence-pro-virivky-pws-mandarinka-20-ml/":13,"/vonne-esence-pro-virivky-pws-mandarinka-250-ml/":13,"/vonne-esence-pro-virivky-pws-mandarinka-0-5-l/":13,"/vonne-esence-pro-virivky-pws-mandarinka-1000-ml/":13,"/vonne-esence-pro-virivky-pws-mandarinka-3-l/":13,"/vonne-esence-pro-virivky-pws-mandarinka-5-l/":13,"/vonne-esence-pro-virivky-pws-levandule-20-ml/":14,"/vonne-esence-pro-virivky-pws-levandule-250-ml/":14,"/vonne-esence-pro-virivky-pws-levandule-0-5-l/":14,"/vonne-esence-pro-virivky-pws-levandule-1000-ml/":14,"/vonne-esence-pro-virivky-pws-levandule-3-l/":14,"/vonne-esence-pro-virivky-pws-levandule-5-l/":14,"/vonne-esence-pro-virivky-pws-jahoda-20-ml/":15,"/vonne-esence-pro-virivky-pws-jahoda-250-ml/":15,"/vonne-esence-pro-virivky-pws-jahoda-0-5-l/":15,"/vonne-esence-pro-virivky-pws-jahoda-1000-ml/":15,"/vonne-esence-pro-virivky-pws-jahoda-3-l/":15,"/vonne-esence-pro-virivky-pws-jahoda-5-l/":15,"/vonne-esence-pro-virivky-pws-havaj-20-ml/":16,"/vonne-esence-pro-virivky-pws-havaj-250-ml/":16,"/vonne-esence-pro-virivky-pws-havaj-0-5-l/":16,"/vonne-esence-pro-virivky-pws-havaj-1000-ml/":16,"/vonne-esence-pro-virivky-pws-havaj-3-l/":16,"/vonne-esence-pro-virivky-pws-havaj-5-l/":16,"/vonne-esence-pro-virivky-pws-frosty-australia-20-ml/":17,"/vonne-esence-pro-virivky-pws-frosty-australia-250-ml/":17,"/vonne-esence-pro-virivky-pws-frosty-australia-0-5-l/":17,"/vonne-esence-pro-virivky-pws-frosty-australia-1000-ml/":17,"/vonne-esence-pro-virivky-pws-frosty-australia-3-l/":17,"/vonne-esence-pro-virivky-pws-frosty-australia-5-l/":17,"/vonne-esence-pro-virivky-pws-eukalyptus-20-ml/":18,"/vonne-esence-pro-virivky-pws-eukalyptus-250-ml/":18,"/vonne-esence-pro-virivky-pws-eukalyptus-0-5-l/":18,"/vonne-esence-pro-virivky-pws-eukalyptus-1000-ml/":18,"/vonne-esence-pro-virivky-pws-eukalyptus-3-l/":18,"/vonne-esence-pro-virivky-pws-eukalyptus-5-l/":18,"/vonne-esence-pro-virivky-pws-citrusove-drevo-20-ml/":19,"/vonne-esence-pro-virivky-pws-citrusove-drevo-250-ml/":19,"/vonne-esence-pro-virivky-pws-citrusove-drevo-0-5-l/":19,"/vonne-esence-pro-virivky-pws-citrusove-drevo-1000-ml/":19,"/vonne-esence-pro-virivky-pws-citrusove-drevo-3-l/":19,"/vonne-esence-pro-virivky-pws-citrusove-drevo-5-l/":19,"/vonne-esence-pro-virivky-pws-citronela-20-ml/":20,"/vonne-esence-pro-virivky-pws-citronela-250-ml/":20,"/vonne-esence-pro-virivky-pws-citronela-0-5-l/":20,"/vonne-esence-pro-virivky-pws-citronela-1000-ml/":20,"/vonne-esence-pro-virivky-pws-citronela-3-l/":20,"/vonne-esence-pro-virivky-pws-citronela-5-l/":20,"/vonne-esence-pro-virivky-pws-borovice-pinie-20-ml/":21,"/vonne-esence-pro-virivky-pws-borovice-pinie-250-ml/":21,"/vonne-esence-pro-virivky-pws-borovice-pinie-0-5-l/":21,"/vonne-esence-pro-virivky-pws-borovice-pinie-1000-ml/":21,"/vonne-esence-pro-virivky-pws-borovice-pinie-3-l/":21,"/vonne-esence-pro-virivky-pws-borovice-pinie-5-l/":21,"/vonne-esence-pro-virivky-pws-australie-20-ml/":22,"/vonne-esence-pro-virivky-pws-australie-250-ml/":22,"/vonne-esence-pro-virivky-pws-australie-0-5-l/":22,"/vonne-esence-pro-virivky-pws-australie-1000ml/":22,"/vonne-esence-pro-virivky-pws-australie-3-l/":22,"/vonne-esence-pro-virivky-pws-australie-5-l/":22,"/vlockovac-super-flock-poly-1l/":23,"/vlockovac-super-flock-poly-2l/":23,"/vlockovac-super-flock-poly-3l/":23,"/vlockovac-super-flock-poly-5l/":23,"/vlockovac-super-flock-poly-10l/":23,"/vlockovac-super-flock-poly-20l/":23,"/vlockovac-super-flock-poly-30l/":23,"/vlockovac-super-flock-poly-50l/":23,"/vlockovac-granulovany-1kg--doplneni/":24,"/vlockovac-granulovany-3kg--doplneni/":24,"/vlockovac-granulovany-5kg--doplneni/":24,"/vlockovac-granulovany-10kg--doplneni/":24,"/vlockovac-granulovany-1kg/":25,"/vlockovac-granulovany-2kg/":25,"/vlockovac-granulovany-3kg/":25,"/vlockovac-granulovany-5kg/":25,"/vlockovac-granulovany-10kg/":25,"/vlockovac-granulovany-20kg/":25,"/vlockovac-granulovany-30kg/":25,"/vlockovac-1l/":26,"/vlockovac-2l/":26,"/vlockovac-3l/":26,"/vlockovac-5l/":26,"/vlockovac-10l/":26,"/vlockovac-20l/":26,"/vlockovac-50l/":26,"/trio-tablety-do-bazenu-3v1-20g-1kg/":27,"/trio-tablety-do-bazenu-3v1-20g-2kg/":27,"/trio-tablety-do-bazenu-3v1-20g-3kg/":27,"/trio-tablety-do-bazenu-3v1-20g-5kg/":27,"/trio-tablety-do-bazenu-3v1-200g-1kg/":28,"/trio-tablety-do-bazenu-3v1-200g-2kg/":28,"/trio-tablety-do-bazenu-3v1-200g-3kg/":28,"/trio-tablety-do-bazenu-3v1-200g-5kg/":28,"/trio-tablety-do-bazenu-3v1-200g-10kg/":28,"/tangit-pvc-u-lepidlo-125ml/":29,"/tangit-pvc-u-lepidlo-250ml/":29,"/tangit-pvc-u-lepidlo-500ml/":29,"/tangit-pvc-u-lepidlo-1000ml/":29,"/tangit-pvc-u-cistic-125ml/":30,"/tangit-pvc-u-cistic-1000ml/":30,"/snizeni-tvrdosti-bazenove-vody-1l/":31,"/snizeni-tvrdosti-bazenove-vody-2l/":31,"/snizeni-tvrdosti-bazenove-vody-3l/":31,"/snizeni-tvrdosti-bazenove-vody-5l/":31,"/snizeni-tvrdosti-bazenove-vody-10l/":31,"/snizeni-tvrdosti-bazenove-vody-20l/":31,"/sklenena-pipeta-pro-50-ml-lahev-din18/":32,"/sklenena-pipeta-pro-100-ml-lahev-din18/":32,"/shlukovac-1l/":33,"/shlukovac-2l/":33,"/shlukovac-3l/":33,"/shlukovac-5l/":33,"/saunovy-kbelik-4-l-s-plastovou-vlozkou/":34,"/saunovy-kbelik-7-l-s-plastovou-vlozkou/":34,"/rychlorozpustne-tablety-do-bazenu-20g-1kg/":35,"/rychlorozpustne-tablety-do-bazenu-20g-2kg/":35,"/rychlorozpustne-tablety-do-bazenu-20g-3kg/":35,"/rychlorozpustne-tablety-do-bazenu-20g-5kg/":35,"/rychlorozpustne-tablety-do-bazenu-20g-10kg/":35,"/rento-telovy-krem-50ml-arkticka-borovice/":36,"/rento-telovy-krem-400ml-arkticka-borovice/":36,"/rento-sprchovy-gel-50ml-svatojanska-briza/":37,"/rento-sprchovy-gel-400ml-svatojanska-briza/":37,"/rento-sprchovy-gel-50ml-boruvka/":38,"/rento-sprchovy-gel-400ml-boruvka/":38,"/rento-sprchovy-gel-50ml-arkticka-borovice/":39,"/rento-sprchovy-gel-400ml-arkticka-borovice/":39,"/rento-esence-10-ml-forest/":40,"/rento-saunova-vune-scent-forest--400-ml/":40,"/rento-saunova-vune-zimni-koreni--10ml/":41,"/rento-saunova-vune-pernik--400ml/":41,"/rento-saunova-vune-arctic-berry--10ml/":42,"/rento-esence-400-ml-arctic-berry/":42,"/rento-kondicioner-na-vlasy-50ml-boruvka/":43,"/rento-kondicioner-na-vlasy-400ml-boruvka/":43,"/rento-kondicioner-na-vlasy-50ml-arkticka-borovice/":44,"/rento-kondicioner-na-vlasy-400ml-arkticka-borovice/":44,"/rento-esence-10-ml-vyuzena-brezova-kura/":45,"/rento-esence-400-ml-vyuzena-brezova-kura/":45,"/rento-esence-10-ml-svatojanska-briza/":46,"/rento-esence-400-ml-svatojanska-briza/":46,"/rento-esence-10-ml-eucalyptus/":47,"/rento-esence-400-ml-eucalyptus/":47,"/rento-esence-10-ml-citrus/":48,"/rento-esence-400-ml-citrus/":48,"/pws-stabilizator-tvrdosti-1l/":49,"/pws-stabilizator-tvrdosti-2l/":49,"/pws-stabilizator-tvrdosti-3l/":49,"/pws-stabilizator-tvrdosti-5l/":49,"/pws-stabilizator-tvrdosti-10l/":49,"/pws-stabilizator-tvrdosti-20l/":49,"/pws-stabilizator-tvrdosti-30l/":49,"/pws-stabilizator-tvrdosti-50l/":49,"/pws-filtracni-kulicky-500g/":50,"/pws-filtracni-kulicky-700g/":50,"/pws-filtracni-kulicky-1400g/":50,"/pws-cistic-filtracnich-kulicek-1l/":51,"/pws-cistic-filtracnich-kulicek-2l/":51,"/pws-cistic-filtracnich-kulicek-3l/":51,"/projasnovac-bazenove-vody-1l/":52,"/projasnovac-bazenove-vody-2l/":52,"/projasnovac-bazenove-vody-3l/":52,"/projasnovac-bazenove-vody-5l/":52,"/projasnovac-bazenove-vody-10l/":52,"/projasnovac-bazenove-vody-20l/":52,"/projasnovac-bazenove-vody-50l/":52,"/ph-plus-1l-kapalny/":53,"/ph-plus-2l-kapalny/":53,"/ph-plus-3l-kapalny/":53,"/ph-plus-5l-kapalny/":53,"/ph-plus-10l-kapalny/":53,"/ph-plus-20l-kapalny/":53,"/ph-plus-50l-kapalny/":53,"/ph-plus-1-kg-pro-upravu-ph-vody--doplneni/":54,"/ph-plus-3-kg-pro-upravu-ph-vody--doplneni/":54,"/ph-plus-5-kg-pro-upravu-ph-vody--doplneni/":54,"/ph-plus-10-kg-pro-upravu-ph-vody--doplneni/":54,"/ph-plus-1kg-pro-upravu-ph-vody/":55,"/ph-plus-2kg-pro-upravu-ph-vody/":55,"/ph-plus-3kg-pro-upravu-ph-vody/":55,"/ph-plus-5-kg-pro-upravu-ph-vody/":55,"/ph-plus-10kg-pro-upravu-ph-vody/":55,"/ph-plus-20kg-pro-upravu-ph-vody/":55,"/ph-plus-30-kg-pro-upravu-ph-vody/":55,"/ph-plus-40-kg-pro-upravu-ph-vody/":55,"/ph-minus-1-5kg-pro-upravu-ph-vody/":56,"/ph-minus-2-5kg-pro-upravu-ph-vody/":56,"/ph-minus-4-5kg-pro-upravu-ph-vody/":56,"/ph-minus-7-5kg-pro-upravu-ph-vody/":56,"/ph-minus-14-kg-pro-upravu-ph-vody/":56,"/ph-minus-25-kg-pro-upravu-ph-vody/":56,"/ph-minus-40-kg-pro-upravu-ph-vody/":56,"/ph-minus-1l-kapalny/":57,"/ph-minus-2l-kapalny/":57,"/ph-minus-3l-kapalny/":57,"/ph-minus-5l-kapalny/":57,"/ph-minus-10l-kapalny/":57,"/ph-minus-20l-kapalny-doprava-zdarma-po-cele-cr/":57,"/ph-minus-20l-kapalny/":57,"/ph-minus-50l-kapalny/":57,"/ph-minus-1-kg-pro-upravu-ph-vody--doplneni/":58,"/ph-minus-3-kg-pro-upravu-ph-vody--doplneni/":58,"/ph-minus-5-kg-pro-upravu-ph-vody--doplneni/":58,"/ph-minus-10-kg-pro-upravu-ph-vody--doplneni/":58,"/oxi-kyslikove-tablety-do-bazenu-200g-1kg/":59,"/oxi-kyslikove-tablety-do-bazenu-200g-2kg/":59,"/oxi-kyslikove-tablety-do-bazenu-200g-3kg/":59,"/oxi-kyslikove-tablety-do-bazenu-200g-5kg/":59,"/oxi-kyslikove-tablety-do-bazenu-200g-10kg/":59,"/odpenovac-1l/":60,"/odpenovac-2l/":60,"/odpenovac-3l/":60,"/odpenovac-5l/":60,"/multi-tablety-6v1-do-bazenu-20g-1-kg/":61,"/multi-tablety-6v1-do-bazenu-20g-2-kg/":61,"/multi-tablety-6v1-do-bazenu-20g-3-kg/":61,"/multi-tablety-6v1-do-bazenu-20g-5-kg/":61,"/multi-tablety-6v1-do-bazenu-20g-10-kg/":61,"/multi-tablety-6v1-do-bazenu-20g-20-kg/":61,"/multi-tablety-6v1-do-bazenu-20g-30-kg/":61,"/multi-tablety-6v1-do-bazenu-200g-1-kg/":62,"/multi-tablety-6v1-do-bazenu-200g-2kg/":62,"/multi-tablety-6v1-do-bazenu-200g-3kg/":62,"/multi-tablety-6v1-do-bazenu-200g-5kg/":62,"/multi-tablety-6v1-do-bazenu-200g-10kg/":62,"/multi-tablety-6v1-do-bazenu-200g-20kg/":62,"/multi-tablety-6v1-do-bazenu-200g-30kg/":62,"/multi-tablety-6v1-do-bazenu-200g-50kg/":62,"/multi-tablety-5v1-do-bazenu-blok-500g-0-5-kg/":63,"/multi-tablety-5v1-do-bazenu-blok-500g-1-5-kg/":63,"/multi-tablety-5v1-do-bazenu-blok-500g-3-kg/":63,"/multi-tablety-5v1-do-bazenu-blok-500g-5-kg/":63,"/multi-tablety-5v1-do-bazenu-20g-1kg/":64,"/multi-tablety-5v1-do-bazenu-20g-2-kg/":64,"/multi-tablety-5v1-do-bazenu-20g-3-kg/":64,"/multi-tablety-5v1-do-bazenu-20g-5-kg/":64,"/multi-tablety-5v1-do-bazenu-20g-10-kg/":64,"/multi-tablety-5v1-do-bazenu-20g-20-kg/":64,"/multi-tablety-5v1-do-bazenu-20g-30-kg/":64,"/multi-tablety-5v1-do-bazenu-200g-1-kg/":65,"/multi-tablety-5v1-do-bazenu-200g-2-kg/":65,"/multi-tablety-5v1-do-bazenu-200g-3-kg/":65,"/multi-tablety-5v1-do-bazenu-200g-5-kg/":65,"/multi-tablety-5v1-do-bazenu-200g-10-kg/":65,"/multi-tablety-5v1-do-bazenu-200g-20-kg/":65,"/multi-tablety-5v1-do-bazenu-200g-30-kg/":65,"/multi-tablety-5v1-do-bazenu-200g-50-kg/":65,"/lepidlo-pvc-griffon-wdf-05-rychloschnouci-250-ml/":66,"/lepidlo-pvc-griffon-wdf-05-rychloschnouci-500-ml/":66,"/lepidlo-pvc-griffon-uni-100-se-stetcem-250-ml/":67,"/lepidlo-pvc-griffon-uni-100-se-stetcem-500-ml/":67,"/lepidlo-griffon-wdf-05-250-ml/":68,"/lepidlo-griffon-wdf-05-500ml/":68,"/kyslikovy-granulat-oxi-1kg/":69,"/kyslikovy-granulat-oxi-2kg/":69,"/kyslikovy-granulat-oxi-3kg/":69,"/kyslikovy-granulat-oxi-5kg/":69,"/kyslikovy-granulat-oxi-10kg/":69,"/kyslikovy-granulat-oxi-20kg/":69,"/kyslikovy-granulat-oxi-30kg/":69,"/kyslikovy-aktivator-nepenivy-1l/":70,"/kyslikovy-aktivator-nepenivy-2l/":70,"/kyslikovy-aktivator-nepenivy-3l/":70,"/kyslikovy-aktivator-nepenivy-5l/":70,"/kyslikovy-aktivator-1l/":71,"/kyslikovy-aktivator-2l/":71,"/kyslikovy-aktivator-3l/":71,"/kyslikovy-aktivator-5l/":71,"/kyslikovy-aktivator-10l/":71,"/kyslikovy-aktivator-20l/":71,"/kyslikovy-aktivator-50l/":71,"/chlor-stop-1kg/":72,"/chlor-stop-2kg/":72,"/chlor-stop-3kg/":72,"/chlor-stop-7kg/":72,"/chlor-stop-14kg/":72,"/chlor-stop-28kg/":72,"/chlor-stop-45kg/":72,"/chlor-stabil-pro-stabilizaci-chloru-v-bazenu-1-kg/":73,"/chlor-stabil-pro-stabilizaci-chloru-v-bazenu-2-kg/":73,"/chlor-stabil-pro-stabilizaci-chloru-v-bazenu-3-kg/":73,"/chlor-stabil-pro-stabilizaci-chloru-v-bazenu-5-kg/":73,"/chlor-sok-organicky-granulat-1kg--doplneni/":74,"/chlor-sok-organicky-granulat-3kg--doplneni/":74,"/chlor-sok-organicky-granulat-5kg--doplneni/":74,"/chlor-sok-organicky-granulat-10kg--doplneni/":74,"/chlor-sok-organicky-granulat-1kg/":75,"/chlor-sok-organicky-granulat-2kg/":75,"/chlor-sok-organicky-granulat-3kg/":75,"/chlor-sok-organicky-granulat-5kg/":75,"/chlor-sok-organicky-granulat-10kg/":75,"/chlor-sok-organicky-granulat-20kg/":75,"/chlor-sok-organicky-granulat-30kg/":75,"/chlor-sok-organicky-granulat-50kg/":75,"/chlorovy-granulat-rychlorozpustny-1kg/":76,"/chlorovy-granulat-rychlorozpustny-2kg/":76,"/chlorovy-granulat-rychlorozpustny-3kg/":76,"/chlorovy-granulat-rychlorozpustny-5kg/":76,"/chlorovy-granulat-rychlorozpustny-10kg/":76,"/chlorovy-granulat-rychlorozpustny-20kg/":76,"/chlorovy-granulat-rychlorozpustny-30kg/":76,"/chlorove-tablety-pomalurozpustne-20g-1kg/":77,"/chlorove-tablety-pomalurozpustne-20g-2kg/":77,"/chlorove-tablety-pomalurozpustne-20g-3kg/":77,"/chlorove-tablety-pomalurozpustne-20g-5kg/":77,"/chlorove-tablety-pomalurozpustne-20g-10kg/":77,"/chlorove-tablety-pomalurozpustne-20g-20kg/":77,"/chlorove-tablety-pomalurozpustne-20g-30kg/":77,"/chlorove-tablety-pomalurozpustne-200g-1kg/":78,"/chlorove-tablety-pomalurozpustne-200g-2kg/":78,"/chlorove-tablety-pomalurozpustne-200g-3kg/":78,"/chlorove-tablety-pomalurozpustne-200g-5kg/":78,"/chlorove-tablety-pomalurozpustne-200g-10kg/":78,"/chlorove-tablety-pomalurozpustne-200g-20kg/":78,"/chlorove-tablety-pomalurozpustne-200g-30kg/":78,"/chlornan-sodny-stabilizovany-3l/":79,"/chlornan-sodny-stabilizovany-5l/":79,"/chlornan-sodny-stabilizovany-10l/":79,"/chlornan-sodny-stabilizovany-20l-doprava-zdarma-po-cele-cr/":79,"/chlornan-sodny-stabilizovany-20l/":79,"/chlornan-sodny-stabilizovany-50l/":79,"/hanscraft-bazen-zazimovani-bazenu-1-l-2/":80,"/hanscraft-bazen-zazimovani-bazenu-5-l-2/":80,"/hanscraft-bazen-shock-chlor-1-kg-2/":81,"/hanscraft-bazen-shock-chlor-2-5-kg-2/":81,"/hanscraft-bazen-ph-plus-0-9-kg-2/":82,"/hanscraft-bazen-ph-plus-3-kg-2/":82,"/hanscraft-bazen-ph-minus-1-5-kg-2/":83,"/hanscraft-bazen-ph-minus-4-5-kg-2/":83,"/hanscraft-bazen-multi-tablety-4v1-1-kg-2/":84,"/hanscraft-bazen-multi-tablety-4v1-2-4-kg-2/":84,"/geotextilni-podlozka-pod-bazen-4-6-m-200-g-m2/":85,"/geotextilni-podlozka-pod-bazen-4-6-m-300-g-m2/":85,"/geotextilni-podlozka-pod-bazen-3-6-m-200-g-m2/":86,"/geotextilni-podlozka-pod-bazen-3-6-m-300-g-m2/":86,"/gelovy-cistic-super-ca-1l/":87,"/gelovy-cistic-super-ca-2l/":87,"/gelovy-cistic-super-ca-3l/":87,"/gelovy-cistic-super-ca-5l/":87,"/filtracni-napln-zeolit-1-2-5-mm-15-kg/":88,"/filtracni-napln-zeolit-1-2-5-mm-20-kg/":88,"/duo-tablety-do-bazenu-1kg/":89,"/duo-tablety-do-bazenu-2kg/":89,"/duo-tablety-do-bazenu-3kg/":89,"/duo-tablety-do-bazenu-5kg/":89,"/duo-tablety-do-bazenu-10kg/":89,"/dezinfekcni-gel-aloe-vera--virocid--0-25-l/":90,"/dezinfekcni-gel-aloe-vera--virocid--0-5-l/":90,"/dezinfekcni-gel-aloe-vera--virocid--1-l/":90,"/dezinfekcni-gel-aloe-vera--virocid--3-l/":90,"/dezinfekce-etl--virocid--0-25-l/":91,"/dezinfekce-etl--virocid--0-5-l/":91,"/dezinfekce-etl--virocid--1-l/":91,"/dezinfekce-etl--virocid--3-l/":91,"/dezinfekce-etl--virocid--5-l/":91,"/dezinfekce-etl--virocid--10-l/":91,"/dezinfekce-etl--virocid--30-l/":91,"/cistic-super-a-1l/":92,"/cistic-super-a-2l/":92,"/cistic-super-a-3l/":92,"/cistic-super-a-5l-2/":92,"/cistic-potrubi-1l/":93,"/cistic-potrubi-2l/":93,"/cistic-potrubi-3l/":93,"/cistic-potrubi-5l/":93,"/cistic-plus-1l/":94,"/cistic-plus-2l/":94,"/cistic-plus-3l/":94,"/cistic-plus-5l/":94,"/cistic-griffon-pvc--pvc-c-abs-125-ml/":95,"/cistic-griffon-pvc--pvc-c-abs-250-ml/":95,"/cistic-griffon-pvc--pvc-c-abs-500-ml/":95,"/cistic-filtru-1l/":96,"/cistic-filtru-2l/":96,"/cistic-filtru-3l/":96,"/cistic-filtru-5l/":96,"/cistic-blue-1l/":97,"/cistic-blue-2l/":97,"/cistic-blue-3l/":97,"/cistic-blue-5l/":97,"/bromove-tablety-do-bazenu-0-8-kg/":98,"/bromove-tablety-do-bazenu-1-kg/":98,"/bromove-tablety-do-bazenu-2-kg/":98,"/bromove-tablety-do-bazenu-3-kg/":98,"/bromove-tablety-do-bazenu-5-kg/":98,"/automaticky-davkovac-chemie-2-5-kg--on-line-/":99,"/automaticky-davkovac-chemie-4-5-kg--on-line-/":99,"/automaticky-davkovac-chemie-2-5-kg--off-line-/":100,"/automaticky-davkovac-chemie-4-5-kg--off-line-/":100,"/alkalita-plus-1kg/":101,"/alkalita-plus-1-5kg/":101,"/alkalita-plus-2kg/":101,"/alkalita-plus-4-5kg/":101,"/alkalita-plus-9kg/":101,"/alkalita-plus-18kg/":101,"/alkalita-plus-28kg/":101,"/alkalita-plus-1kg--doplneni/":102,"/alkalita-plus-5kg--doplneni/":102,"/alkalita-plus-10kg--doplneni/":102,"/alkalicky-cistic-3l/":103,"/alkalicky-cistic-5l/":103,"/algicid-1l-na-rasy-v-bazenu-2/":104,"/algicid-2l-na-rasy-v-bazenu-2/":104,"/algicid-3l-na-rasy-v-bazenu-2/":104,"/algicid-5l-na-rasy-v-bazenu-2/":104,"/algicid-10l-na-rasy-v-bazenu-2/":104,"/algicid-20l-na-rasy-v-bazenu-2/":104,"/algicid-30l-na-rasy-v-bazenu-2/":104,"/algicid-50l-na-rasy-v-bazenu-2/":104,"/pws-multi-tablety-11v1-maxi-eko-1kg/":105,"/pws-multi-tablety-11v1-maxi-eko-3kg/":105,"/pws-multi-tablety-11v1-maxi-eko-10kg/":105,"/pws-multi-tablety-11v1-maxi-eko-20kg/":105,"/pws-multi-tablety-11v1-maxi-eko-30kg/":105,"/pws-multi-tablety-11v1-maxi-eko-40kg/":105,"/pws-multi-tablety-11v1-maxi-eko-50kg/":105,"/pws-oxy-roztok-1l/":106,"/pws-oxy-roztok-2l/":106,"/pws-oxy-roztok-3l/":106,"/pws-oxy-roztok-5l/":106,"/pws-oxy-roztok-10l/":106,"/pws-oxy-roztok-20l/":106,"/pws-oxy-roztok-30l/":106,"/pws-oxy-roztok-50l/":106,"/vlockovac-blue-1l/":107,"/vlockovac-blue-2l/":107,"/vlockovac-blue-3l/":107,"/vlockovac-blue-5l/":107,"/koloidni-stribro-20ppm-250-ml/":108,"/koloidni-stribro-20ppm-500-ml/":108,"/koloidni-stribro-20ppm-1000-ml/":108,"/pufr---75-ml-tlumici-roztok-4-01---pro-kalibraci-merici-sondy-pro-stanoveni-hodnoty-ph/":109,"/pufr---250-ml-tlumici-roztok-4-01---pro-kalibraci-merici-sondy-pro-stanoveni-hodnoty-ph/":109,"/pufr---75-ml-tlumici-roztok-7-00---pro-kalibraci-merici-sondy-pro-stanoveni-hodnoty-ph/":110,"/pufr---250-ml-tlumici-roztok-7-00---pro-kalibraci-merici-sondy-pro-stanoveni-hodnoty-ph/":110,"/oxi-kyslikove-tablety-do-bazenu-20g-1kg/":111,"/oxi-kyslikove-tablety-do-bazenu-20g-2kg/":111,"/oxi-kyslikove-tablety-do-bazenu-20g-3kg/":111,"/oxi-kyslikove-tablety-do-bazenu-20g-5kg/":111,"/oxi-kyslikove-tablety-do-bazenu-20g-10kg/":111,"/peroxid-vodiku-35-roztok--20l/":112,"/peroxid-vodiku-35-roztok--30l/":112,"/peroxid-vodiku-35-roztok--50l/":112,"/sul-do-mycky-lavava-1kg/":113,"/sul-do-mycky-lavava-eco-2-kg/":113,"/sul-do-mycky-lavava-eco-4-kg/":113,"/modra-skalice-azurito--siran-mednaty--0-5-kg/":114,"/modra-skalice-azurito-siran-mednaty/":114,"/fosfat-minus-allalgas-1l/":115,"/fosfat-minus-allalgas-2l/":115,"/fosfat-minus-allalgas-3l/":115,"/fosfat-minus-allalgas-5l/":115,"/peroxid-vodiku-4-9-technito/":116,"/peroxid-vodiku-4-9-technito-5l/":116,"/peroxid-vodiku-4-9-technito-10l/":116}};
  function log() {}
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); }
  function pick(root, list) { for (var i = 0; i < list.length; i++) { var el = (root || document).querySelector(list[i]); if (el) return el; } return null; }
  function txt(el) { return el ? (el.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
  function esc(s) { return ('' + (s == null ? '' : s)).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function num(s) { var m = ('' + (s || '')).replace(/\s|&nbsp;| /g, '').match(/(\d+(?:[.,]\d+)?)/); return m ? parseFloat(m[1].replace(',', '.')) : 0; }
  function kc(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' Kč'; }
  function toPath(href) { try { var p = new URL(href, location.origin).pathname.toLowerCase(); return p.slice(-1) === '/' ? p : p + '/'; } catch (e) { return ''; } }
  function imgUrl(img) {
    if (!img) return '';
    var s = (img.getAttribute('src') || '').trim();
    if (!/^(https?:)?\/\//.test(s)) s = (img.getAttribute('data-src') || img.getAttribute('data-micro-image') || '').trim();
    return s;
  }
  function isCart() { return /^\/kosik\/?$/.test(location.pathname); }
  function isKrok2() { return /^\/objednavka\/krok-1\/?$/.test(location.pathname); }
  function sizeLabel(g, base) {
    if (base === 'objem') return g >= 1000 ? (g / 1000).toString().replace('.', ',') + ' l' : g + ' ml';
    return g >= 1000 ? (g / 1000).toString().replace('.', ',') + ' kg' : g + ' g';
  }

  /* ------------------------------------------------------- data z karty produktu */
  function cacheGet(k) { try { var o = JSON.parse(sessionStorage.getItem(k) || 'null'); if (o && Date.now() - o.t < CFG.CACHE_MIN * 60000) return o.v; } catch (e) {} return null; }
  function cacheSet(k, v) { try { sessionStorage.setItem(k, JSON.stringify({ t: Date.now(), v: v })); } catch (e) {} }

  function parseTile(t) {
    var a = pick(t, ['a.name', 'a.image', 'a[href^="/"]']);
    var url = a ? toPath(a.getAttribute('href')) : '';
    var form = $('form', t);
    var av = txt(pick(t, ['.availability'])), avAttr = (pick(t, ['[data-micro-availability]']) || { getAttribute: function () { return ''; } }).getAttribute('data-micro-availability') || '';
    return {
      url: url,
      name: txt(pick(t, ['.name span', 'a.name', '.name'])),
      img: imgUrl($('img', t)),
      price: num(txt(pick(t, ['.price-final strong', '.price-final']))),
      action: !!pick(t, ['.flag-action', '.flag-discount']),
      flags: $$('.flags-default .flag', t).map(function (f) { var m = (f.className.match(/flag-([a-z0-9-]+)/) || [])[1]; return { k: m || '', t: txt(f) }; }).filter(function (f) { return f.k && f.t; }),
      avail: av,
      ok: !/OutOfStock|SoldOut|Discontinued/i.test(avAttr) && !/vyprodán|není\s*sklad|nedostupn|na\s*dotaz/i.test(av),
      priceId: form && form.querySelector('input[name="priceId"]') ? form.querySelector('input[name="priceId"]').value : '',
      productId: form && form.querySelector('input[name="productId"]') ? form.querySelector('input[name="productId"]').value : ''
    };
  }

  function parseDetail(doc, path) {
    var form = pick(doc, ['.p-detail form[action*="addCartItem"]', 'form[action*="addCartItem"]']);
    var og = $('meta[property="og:image"]', doc);
    var priceEl = pick(doc, ['.p-final-price-wrapper .price-final-holder', '.p-final-price-wrapper .price-final', '[data-testid="productCardPrice"]', '.price-final-holder', '.price-final']);
    var rel = [];
    var block = pick(doc, ['[data-testid="relatedProducts"]', '.products-related']);
    if (block) $$('.product', block).forEach(function (t) { var p = parseTile(t); if (p.url && p.name && p.ok) rel.push(p); });
    return {
      url: path,
      name: txt(pick(doc, ['h1'])),
      img: og ? og.getAttribute('content') : '',
      price: num(txt(priceEl)),
      ok: !!(form && $('button[type="submit"]', form)),
      priceId: form && form.querySelector('input[name="priceId"]') ? form.querySelector('input[name="priceId"]').value : '',
      productId: form && form.querySelector('input[name="productId"]') ? form.querySelector('input[name="productId"]').value : '',
      related: rel
    };
  }

  function fetchDetail(path) {
    var k = 'chl7:' + CFG.CACHE_VER + ':' + path, c = cacheGet(k);
    if (c) return Promise.resolve(c);
    return fetch(path, { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (h) {
      if (!h) return null;
      var d = parseDetail(new DOMParser().parseFromString(h, 'text/html'), path);
      cacheSet(k, d); return d;
    }).catch(function () { return null; });
  }

  /* --------------------------------------------------------- větší balení */
  function biggerPack(path, curPrice, amount) { amount = amount || 1;
    var fi = RODINY.p[path];
    if (fi == null) return Promise.resolve(null);
    var fam = RODINY.f[fi].x, base = RODINY.f[fi].b, cur = null;
    fam.forEach(function (x) { if (x[1] === path) cur = x; });
    if (!cur) return Promise.resolve(null);
    var cands = fam.filter(function (x) { return x[0] > cur[0] && x[0] >= cur[0] * amount && x[0] <= cur[0] * amount * CFG.UPSELL_MAX_RATIO; });
    var curUnit = curPrice / cur[0];
    // zkoušej od nejbližšího většího, vezmi první, které je skladem a za jednotku levnější
    var i = 0;
    function next() {
      if (i >= cands.length) return Promise.resolve(null);
      var c = cands[i++];
      return fetchDetail(c[1]).then(function (d) {
        if (!d || !d.ok || !d.price || !d.priceId) return next();
        var unit = d.price / c[0];
        if (unit > curUnit * (1 - CFG.UPSELL_MIN_SAVE)) return next();
        d.size = c[0]; d.curSize = cur[0]; d.unit = unit; d.curUnit = curUnit; d.base = base;
        return d;
      });
    }
    return next();
  }
  function perUnit(p, base) { return base === 'objem' ? kc(p * 1000) + '/l' : kc(p * 1000) + '/kg'; }
  function addForm(p, label, cls, list) {
    if (!p.priceId || !p.productId) return '<a class="' + (cls || '') + '" href="' + esc(p.url) + '">' + esc(label) + '</a>';
    return '<form class="pr-action csrf-enabled chl7-form" action="/action/Cart/addCartItem/" method="post" data-micro-form="addToCart"' + (list ? ' data-chl7-list="' + list + '"' : '') + '>' +
      '<input type="hidden" name="language" value="cs"><input type="hidden" name="priceId" value="' + esc(p.priceId) + '">' +
      '<input type="hidden" name="productId" value="' + esc(p.productId) + '"><input type="hidden" name="amount" value="1">' +
      '<button type="submit" class="' + (cls || '') + '">' + esc(label) + '</button></form>';
  }
  function relatedFor(paths, exclude) {
    return Promise.all(paths.map(fetchDetail)).then(function (ds) {
      var seen = {}, out = [];
      (exclude || []).forEach(function (p) { seen[p] = 1; });
      ds.forEach(function (d) { (d && d.related || []).forEach(function (p) { if (!seen[p.url]) { seen[p.url] = 1; out.push(p); } }); });
      return out;
    });
  }
  function cartRows() {
    return $$('.cart-table tr.removeable').map(function (r) {
      var a = $('.p-name a', r);
      var amt = r.querySelector('input[name="amount"][type="number"], input.amount');
      var del = $$('form', r).filter(function (f) { return /deleteCartItem/i.test(f.getAttribute('action') || ''); })[0];
      var pid = r.querySelector('input[name="priceId"]');
      return { el: r, priceId: pid ? pid.value : '', path: a ? toPath(a.getAttribute('href')) : '', name: txt(a), amount: amt ? num(amt.value) : 1,
               unit: num(txt($('.p-price', r)).replace(/^[^\d]*/, '')), total: num(txt($('.p-total', r)).replace(/^[^\d]*/, '')), del: del };
    }).filter(function (x) { return x.path; });
  }
  function cartTotal(rows) { return rows.reduce(function (s, r) { return s + (r.total || 0); }, 0); }
  function swap(btn, row, b) {
    btn.disabled = true; btn.textContent = 'Měním…';
    var f = document.createElement('div');
    f.style.display = 'none';
    f.innerHTML = addForm(b, 'x');
    document.body.appendChild(f);
    var form = f.querySelector('form');
    var done = false;
    function after() {
      if (done) return; done = true;
      document.removeEventListener('ShoptetCartUpdated', after);
      // Shoptet košík po přidání překreslí, původní řádek hledáme znovu podle priceId
      setTimeout(function () {
        var tr = $$('.cart-table tr.removeable').filter(function (x) { var i = x.querySelector('input[name="priceId"]'); return i && i.value === row.priceId; })[0];
        var btn = tr && (tr.querySelector('form.delete-cart-item button') || tr.querySelector('button.remove-item'));
        
        if (btn) btn.click(); else location.reload();
      }, 400);
    }
    document.addEventListener('ShoptetCartUpdated', after);
    setTimeout(function () { if (!done) location.reload(); }, 6000);
    form.requestSubmit ? form.requestSubmit() : form.submit();
  }
  /* ------------------------------------------------------------ měření GA4 */
  function ga(n, p) { try { p = p || {}; p.send_to = 'G-Y2XT91J533'; if (typeof window.gtag === 'function') window.gtag('event', n, p); } catch (e) {} }

  /* ------------------------------------------------------------- styl (grafika 3) */
  function injectStyle() {
    if ($('#chl7-style')) return;
    var css = '' +
      '#xsell-block{display:none!important}' +
      '.chl7,.chl7 *{box-sizing:border-box;font-family:Poppins,sans-serif}' +
      '.chl7{order:2;margin:18px 0 8px;color:#1A1937}' +
      '.chl7-h{font:700 17px/1.25 Poppins,sans-serif;margin:0 0 10px;color:#1A1937}' +
      '.chl7 img{display:block;max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;margin:0 auto}' +
      '.chl7-f{display:inline-block;font:700 10.5px/1 Outfit,Poppins,sans-serif;padding:4px 7px 5px;transform:rotate(-3deg);white-space:nowrap;background:#8CD2F4;color:#1A1937}' +
      '.chl7-f-action{background:#DB2420;color:#fff}.chl7-f-custom1{background:#FFC702;color:#1A1937}.chl7-f-tip{background:#F79836;color:#fff}.chl7-f-vyrobeno-v-eu{background:#263B96;color:#fff}' +
      '.chl7-f-big{font-size:13px;padding:6px 10px 7px;background:#DB2420;color:#fff}' +
      '.chl7-box{position:relative;background:#EAF6FD;border:1px solid #CDE9F8;border-radius:10px;padding:22px 12px 12px;margin-bottom:16px}' +
      '.chl7-box>.chl7-f-big{position:absolute;top:-10px;left:-4px}' +
      '.chl7-up{display:flex;gap:12px;align-items:center}' +
      '.chl7-up+.chl7-up{margin-top:14px;padding-top:14px;border-top:1px solid #CDE9F8}' +
      '.chl7-upimg{flex:0 0 76px;height:76px;background:#fff;border-radius:8px;display:flex;align-items:center;justify-content:center;padding:4px}' +
      '.chl7-upt{flex:1 1 auto;min-width:0}' +
      '.chl7-n{font-size:13.5px;line-height:1.35;color:#1A1937}.chl7-n b{font-weight:700}' +
      '.chl7-srov{display:flex;flex-wrap:wrap;gap:2px 10px;margin-top:4px;font-size:13px}.chl7-srov b{color:#1E7A3A;font-size:15px}.chl7-ted{color:#6B7385}' +
      '.chl7-upt>.chl7-dopl{text-align:center}' +
      '.chl7-btn{display:flex;align-items:center;justify-content:center;width:100%;min-height:40px;border:0;border-radius:999px;background:#24B24E;color:#fff!important;font:700 13px/1.2 Poppins,sans-serif;margin-top:8px;cursor:pointer;padding:6px 12px;text-decoration:none!important;text-align:center}' +
      '.chl7-btn:active{background:#1E9A43}.chl7-btn[disabled]{background:#E6F4EA;color:#1E7A3A!important;cursor:default}' +
      '.chl7-dva{display:grid;grid-template-columns:1fr 1fr;gap:8px}' +
      '.chl7-pas{display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -14px;padding:0 14px 6px;scrollbar-width:none}.chl7-pas::-webkit-scrollbar{display:none}.chl7-pas .chl7-k{flex:0 0 44%;scroll-snap-align:start}' +
      '.chl7-k{position:relative;display:flex;flex-direction:column;border:1px solid #DFE6EE;border-radius:8px;padding:10px 8px;background:#fff;text-align:center}' +
      '.chl7-k .chl7-f{position:absolute;top:4px;left:-3px;z-index:1}' +
      '.chl7-img{height:110px;display:flex;align-items:center;justify-content:center}' +
      '.chl7-k .chl7-n{font-size:13px;margin-top:8px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;min-height:4.05em;text-decoration:none}' +
      '.chl7-sk{color:#2E8B2E;font-size:12px;margin-top:4px}' +
      '.chl7-c{font:700 17px/1.25 Poppins,sans-serif;margin-top:auto;padding-top:6px;color:#1A1937}' +
      '.chl7-k form{margin:0}.chl7-k .chl7-btn{min-height:44px;font-size:14px}' +
      '.chl7-lista{margin:12px 0 0;padding:10px 12px;background:#F1F7FC;border-radius:8px}' +
      '.chl7-lt{font-size:13px;line-height:1.35}' +
      '.chl7-bar{height:6px;background:#DCE8F3;border-radius:99px;margin-top:7px;overflow:hidden}.chl7-bar i{display:block;height:100%;background:#24B24E;border-radius:99px}' +
      /* okno po vložení do košíku: spodní panel */
      'body.chl7-okno #colorbox,body.chl7-okno #cboxOverlay{display:none!important}' +
      '.chl7-bg{position:fixed;inset:0;background:rgba(26,25,55,.45);z-index:2147483000}' +
      '.chl7-sheet{position:fixed;left:0;right:0;bottom:0;z-index:2147483001;background:#fff;border-radius:16px 16px 0 0;padding:16px 14px calc(16px + env(safe-area-inset-bottom));max-height:88vh;overflow-y:auto;color:#1A1937;box-shadow:0 -10px 40px rgba(0,0,0,.2);margin:0}' +
      '.chl7-top{display:flex;align-items:center;gap:10px;margin-bottom:12px}' +
      '.chl7-ok{flex:0 0 28px;height:28px;border-radius:50%;background:#24B24E;position:relative}' +
      '.chl7-ok:after{content:"";position:absolute;left:10px;top:6px;width:6px;height:12px;border:solid #fff;border-width:0 3px 3px 0;transform:rotate(45deg)}' +
      '.chl7-tit{font:700 17px/1.2 Poppins,sans-serif}' +
      '.chl7-x{margin-left:auto;border:0;background:none;font-size:26px;line-height:1;color:#1A1937;cursor:pointer;padding:4px 8px}' +
      '.chl7-p{display:flex;gap:10px;align-items:center;border:1px solid #DFE6EE;border-radius:8px;padding:8px 10px;margin-bottom:6px}' +
      '.chl7-pimg{flex:0 0 48px;height:48px}.chl7-pn{font-size:13px;line-height:1.3;flex:1 1 auto}' +
      '.chl7-sheet .chl7-box{margin:18px 0 14px}' +
      '.chl7-akce{display:flex;gap:8px;margin-top:14px}' +
      '.chl7-akce>*{flex:1 1 0;height:44px;border-radius:999px;font:700 14px/1 Poppins,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;text-decoration:none!important}' +
      '.chl7-dal{background:#fff;border:1px solid #DFE6EE;color:#1A1937!important}.chl7-kos{background:#24B24E;border:0;color:#fff!important}' +
      '.chl7-dal-txt{display:block;width:100%;height:40px;margin:2px 0 0;padding:0;background:none!important;border:0!important;color:#5A6478!important;font:500 14px/1 Poppins,sans-serif;text-decoration:underline;text-underline-offset:3px;cursor:pointer}' +
      '.chl7-lista-ok .chl7-lt b{color:#1E7A3A}' +
      /* mobil: Související produkty u položky košíku (šablona odkaz na mobilu skrývá) */
      'body.mobile .cart-table .show-related{display:inline-block!important;font-size:13px;line-height:1.35;margin:4px 0 2px;color:#263B96;text-decoration:underline}' +
      'body.mobile tr.related td{display:block!important;width:100%!important;padding:0 0 10px!important;border:0!important}' +
      'body.mobile .cart-related-product{display:flex!important;flex-wrap:nowrap!important;align-items:center;gap:10px;padding:8px 0!important;margin:0!important;border:0!important;border-top:1px solid #EEF2F6!important;width:100%!important}' +
      'body.mobile .cart-related-info{display:flex!important;align-items:center;gap:10px;flex:1 1 auto!important;min-width:0;width:auto!important;max-width:none!important;padding:0!important}' +
      'body.mobile .cart-related-img{flex:0 0 44px!important;width:44px!important;height:44px!important;margin:0!important}body.mobile .cart-related-img img{width:44px!important;height:44px!important;object-fit:contain}' +
      'body.mobile .cart-related-name{font-size:13px!important;line-height:1.3!important;color:#1A1937;font-weight:500}body.mobile .cart-related-availability{display:none!important}' +
      'body.mobile .cart-related-button{display:flex!important;flex-direction:column;align-items:flex-end;gap:4px;flex:0 0 auto!important;width:auto!important;padding:0!important;margin:0!important}' +
      'body.mobile .cart-related-button .price{font-size:14px!important;line-height:1.2}body.mobile .cart-related-button form{margin:0}' +
      'body.mobile .cart-related-button .btn{min-height:34px!important;height:auto!important;padding:6px 14px!important;font-size:13px!important;line-height:1.2!important;border-radius:999px!important;background:#24B24E!important;border:0!important;color:#fff!important;white-space:nowrap}' +
      /* košík na počítači */
      'body.desktop .chl7{margin:26px 0 10px}' +
      'tr.chl7-bal-tr td{padding:4px 0 18px!important;border:0!important}' +
      '.chl7-bal{position:relative;display:flex;align-items:center;gap:14px;max-width:600px;margin-left:88px;background:#fff;border:1px solid #DFE6EE;border-radius:8px;padding:18px 14px 12px;font-family:Poppins,sans-serif;color:#1A1937}' +
      '.chl7-bal>.chl7-f-big{position:absolute;top:-12px;left:-4px;font-size:12px;padding:6px 10px 7px}' +
      '.chl7-balimg{flex:0 0 52px;height:52px;display:flex;align-items:center;justify-content:center}.chl7-bal img{display:block;max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain}' +
      '.chl7-balt{flex:1 1 auto;font-size:14px;line-height:1.45}.chl7-balt b{font-weight:700}.chl7-balt .z{color:#1E7A3A;font-weight:700}.chl7-balt .t{color:#6B7385}' +
      '.chl7-vym{flex:0 0 auto;display:flex;flex-direction:column;align-items:center}' +
      '.chl7-bal .chl7-btn{width:auto;min-width:120px;margin:0;min-height:42px;font-size:14px;padding:6px 22px}' +
      '.chl7-dopl{font-size:11.5px;line-height:1.2;color:#6B7385;margin-top:4px;text-align:center;white-space:nowrap}' +
      /* bublina po vložení do košíku (počítač) */
      'body.chl7-okno #colorbox,body.chl7-okno #cboxOverlay,body.chl7-okno>.messages .msg-success{display:none!important}' +
      '.chl7-bub{position:fixed;z-index:2147483001;width:380px;background:#fff;border-radius:14px;padding:16px;box-shadow:0 14px 44px rgba(26,25,55,.22);border:1px solid #DFE6EE;color:#1A1937;animation:chl7Dolu .18s ease-out}' +
      '.chl7-bub:before{content:"";position:absolute;top:-8px;right:var(--sip,28px);width:14px;height:14px;background:#fff;border-left:1px solid #DFE6EE;border-top:1px solid #DFE6EE;transform:rotate(45deg)}' +
      '.chl7-bub>*+*{margin-top:12px}.chl7-bub .chl7-top{margin:0}.chl7-bub .chl7-tit{font-size:15px}' +
      '.chl7-bub .chl7-p{border:0;padding:0;margin:0}.chl7-bub .chl7-pn{font-size:13px}.chl7-bub .chl7-pc{font-weight:700;white-space:nowrap;font-size:14px}' +
      '.chl7-bub #chl7-blista:empty{display:none}.chl7-bub .chl7-lista{margin:0;padding:7px 10px}.chl7-bub .chl7-lt{font-size:12.5px}.chl7-bub .chl7-bar{height:5px;margin-top:5px}' +
      '.chl7-bub .chl7-akce>.chl7-kos{flex:1 1 100%}' +
      /* měřič nad položkami košíku: kratší, jeden řádek na počítači */
      '#chl7-ltop{font-family:Poppins,sans-serif;color:#1A1937}#chl7-ltop:empty{display:none}' +
      '.chl7-lista-top{margin:0 0 14px;padding:8px 12px}' +
      'body.desktop .chl7-lista-top{display:flex;align-items:center;gap:14px;max-width:520px;margin:4px auto 16px}' +
      /* košík: bez systémových oznámení Shoptetu přes celou šířku nahoře (úspěch, info); chyby zůstávají */
      'body.in-kosik>.messages .msg-success,body.in-kosik>.messages .msg-info{display:none!important}body.desktop .chl7-lista-top .chl7-lt{flex:0 0 auto;white-space:nowrap}body.desktop .chl7-lista-top .chl7-bar{flex:1 1 auto;margin:0}' +
      '.chl7-bub .chl7-bal{margin:24px 0 0;max-width:none;padding:18px 10px 10px;gap:10px}.chl7-bub .chl7-balimg{flex-basis:44px;height:44px}.chl7-bub .chl7-balt{font-size:12.5px}' +
      '.chl7-bub .chl7-bal .chl7-btn{min-width:96px;min-height:38px;font-size:13px;padding:6px 14px}' +
      '.chl7-bub .chl7-akce{margin-top:14px}.chl7-bub .chl7-akce>*{height:42px;font-size:13.5px}' +
      '.chl7-cas{height:3px;background:#EEF2F6;border-radius:99px;overflow:hidden;margin-top:12px}.chl7-cas i{display:block;height:100%;background:#8CD2F4;transform-origin:left;animation:chl7Cas 8s linear forwards}' +
      '.chl7-bub:hover .chl7-cas i{animation-play-state:paused}' +
      '@keyframes chl7Dolu{from{transform:translateY(-8px);opacity:0}to{transform:none;opacity:1}}@keyframes chl7Cas{from{transform:scaleX(1)}to{transform:scaleX(0)}}' +
      '.chl7-btn:hover{background:#1E9A43}.chl7-btn[disabled],.chl7-btn[disabled]:hover{background:#E6F4EA!important;color:#1E7A3A!important}' +
      '.chl7-hrow{display:flex;align-items:center;gap:20px;margin-bottom:14px;flex-wrap:wrap}.chl7-hrow .chl7-h{margin:0;font-size:20px}.chl7-hrow .chl7-lista{flex:1 1 320px;margin:0}' +
      '.chl7-ctyri{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}' +
      '.chl7-ctyri .chl7-k{padding:14px}.chl7-ctyri .chl7-img{height:150px}.chl7-ctyri .chl7-n{font-size:15px;line-height:22px;font-weight:600;min-height:44px}.chl7-ctyri .chl7-c{font-size:20px}' +
      /* okno košíku z hlavičky (mobil): stránka pod oknem stojí, okno sahá až dolů, tlačítko připnuté dole, nad ním jeden tip */
      'html:has(body.mobile.cart-window-visible),body.mobile.cart-window-visible{overflow:hidden!important}' +
      'body.mobile.cart-window-visible #cart-widget{bottom:0!important;height:auto!important;display:flex!important;flex-direction:column}' +
      'body.mobile.cart-window-visible #cart-widget:after{content:"";position:absolute;left:0;right:0;top:100%;height:160px;background:#fff}' +
      'body.mobile.cart-window-visible #cart-widget .cart-widget-inner{display:flex!important;flex-direction:column;flex:1 1 auto;min-height:0;height:auto!important;max-height:none!important;padding:0!important}' +
      'body.mobile.cart-window-visible #cart-widget .cart-widget-products{flex:1 1 auto;min-height:0;height:auto!important;max-height:none!important;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}' +
      'body.mobile.cart-window-visible #cart-widget .cart-widget-bottom{flex:0 0 auto;background:#fff;box-shadow:0 -6px 18px rgba(26,25,55,.10);padding:10px 14px calc(12px + env(safe-area-inset-bottom))!important;margin:0!important;position:relative;z-index:2}' +
      'body.mobile.cart-window-visible #cart-widget .cart-widget-button{margin:0!important;padding:0!important;text-align:center}' +
      'body.mobile.cart-window-visible #cart-widget .cart-widget-button .btn{display:flex!important;width:100%;height:48px;align-items:center;justify-content:center;border-radius:999px;font-size:16px;margin:0!important}' +
      '#chl7-tip{display:flex;align-items:center;gap:10px;border:1px solid #DFE6EE;border-radius:8px;padding:6px 8px;margin:0 0 10px;background:#fff;font-family:Poppins,sans-serif;color:#1A1937;text-align:left}' +
      '#chl7-tip .chl7-timg{flex:0 0 44px;height:44px;display:flex;align-items:center;justify-content:center}#chl7-tip img{display:block;max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain}' +
      '#chl7-tip .chl7-tt{flex:1 1 auto;min-width:0}#chl7-tip .chl7-tn{display:block;font-size:12.5px;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#1A1937;text-decoration:none}' +
      '#chl7-tip .chl7-tc{margin-top:2px;font-size:14px}#chl7-tip .chl7-tc span{color:#2E8B2E;font-size:12px;margin-left:4px}' +
      '#chl7-tip .chl7-plus{flex:0 0 38px;width:38px;height:38px;border-radius:50%;border:0;background:#24B24E;color:#fff;font:600 22px/1 Poppins,sans-serif;display:flex;align-items:center;justify-content:center;padding:0 0 3px;cursor:pointer}' +
      '#chl7-tip .chl7-plus[disabled]{font-size:11px;width:auto;flex:0 0 auto;padding:0 10px;border-radius:999px;height:28px;background:#E6F4EA;color:#1E7A3A}';
    var s = document.createElement('style'); s.id = 'chl7-style'; s.textContent = css; document.head.appendChild(s);
  }

  /* ------------------------------------------------------------- stavební kousky */
  var PORADI = ['action', 'custom1', 'tip', 'vyrobeno-v-eu', 'new'];
  function flagHTML(p) {
    var f = (p.flags || []).slice().sort(function (a, b) { var x = PORADI.indexOf(a.k), y = PORADI.indexOf(b.k); return (x < 0 ? 9 : x) - (y < 0 ? 9 : y); })[0];
    return f ? '<span class="chl7-f chl7-f-' + esc(f.k) + '">' + esc(f.t) + '</span>' : '';
  }
  function karta(p, list) {
    return '<div class="chl7-k">' + flagHTML(p) +
      '<a class="chl7-img" href="' + esc(p.url) + '">' + (p.img ? '<img src="' + esc(p.img) + '" alt="' + esc(p.name) + '" loading="lazy">' : '') + '</a>' +
      '<a class="chl7-n" href="' + esc(p.url) + '">' + esc(p.name) + '</a>' +
      '<div class="chl7-sk">' + esc(p.avail || 'Skladem') + '</div>' +
      '<div class="chl7-c">' + kc(p.price) + '</div>' +
      addForm(p, 'Do košíku', 'chl7-btn', list) + '</div>';
  }
  function unitWord(b) { return b.base === 'objem' ? 'l' : 'kg'; }
  function rozdil(d) { return d >= 0 ? 'doplatíte ' + kc(d) : 'ušetříte ' + kc(-d); }
  function upHTML(b, doplatek, i, from) {
    return '<div class="chl7-up"><div class="chl7-upimg">' + (b.img ? '<img src="' + esc(b.img) + '" alt="">' : '') + '</div><div class="chl7-upt">' +
      '<div class="chl7-n"><b>' + esc(b.name) + '</b>' + (from ? ' místo ' + esc(from) : '') + '</div>' +
      '<div class="chl7-srov"><span><b>' + kc(b.unit * 1000) + '/' + unitWord(b) + '</b></span><span class="chl7-ted">teď ' + kc(b.curUnit * 1000) + '/' + unitWord(b) + '</span></div>' +
      '<button type="button" class="chl7-btn" data-chl7-swap="' + i + '">Vyměnit</button><div class="chl7-dopl">' + rozdil(doplatek) + '</div></div></div>';
  }
  /* měřič dopravy zdarma (od 2 500 Kč, nebo hned, když je v košíku produkt s dopravou zdarma) */
  var DOPRAVA_ZDARMA = 2500;
  function lista() {
    var p = $('[data-testid=recapFullPrice]'), total = p ? num(txt(p).replace(/\s/g, '')) : cartTotal(cartRows());
    // cartInfo.freeShipping je u Chlorita vždy true (osobní odběr zdarma), proto jen hranice a produkty s dopravou zdarma v názvu
    var zdarma = total >= DOPRAVA_ZDARMA || cartRows().some(function (r) { return /doprava zdarma/i.test(r.name); }), left = DOPRAVA_ZDARMA - total;
    var pct = zdarma ? 100 : Math.max(4, Math.min(100, total / DOPRAVA_ZDARMA * 100));
    return '<div class="chl7-lista' + (zdarma ? ' chl7-lista-ok' : '') + '"><div class="chl7-lt">' + (zdarma ? 'Máte <b>dopravu zdarma</b>' : 'Do <b>dopravy zdarma</b> zbývá <b>' + kc(left) + '</b>') + '</div><div class="chl7-bar"><i style="width:' + pct.toFixed(0) + '%"></i></div></div>';
  }

  /* měřič nad položkami košíku, kratší, se zbývající částkou */
  function listaTop(tbl) {
    var l = $('#chl7-ltop');
    if (!l) { l = document.createElement('div'); l.id = 'chl7-ltop'; tbl.parentNode.insertBefore(l, tbl); }
    else if (l.nextElementSibling !== tbl) tbl.parentNode.insertBefore(l, tbl);
    var h = lista().replace('class="chl7-lista', 'class="chl7-lista chl7-lista-top');
    if (l.innerHTML !== h) l.innerHTML = h;
  }

  /* Výměny balení v košíku (v7g): na jeden nákup nejvýš 2 nabídky. Co se jednou nabídlo, drží místo,
     i když se vymění; vyměněné ani nově vložené větší balení už další nabídku nedostane. Stav 24 h v localStorage. */
  var VYM_KEY = 'chl7:vym';
  function vymStav() {
    try { var s = JSON.parse(localStorage.getItem(VYM_KEY) || 'null'); if (s && s.n && Date.now() - s.t < 864e5) return s; } catch (e) {}
    return { t: Date.now(), n: [], u: [], v: [] };
  }
  function vymUloz(s) { try { localStorage.setItem(VYM_KEY, JSON.stringify(s)); } catch (e) {} }
  function vymPouzito(o) { var s = vymStav(); if (s.u.indexOf(o.r.path) < 0) s.u.push(o.r.path); if (o.b.url && s.v.indexOf(o.b.url) < 0) s.v.push(o.b.url); vymUloz(s); }
  function zarizeni() { return document.body.classList.contains('desktop') ? 'pc' : 'mobil'; }
  function vymGA(n, o, misto, poradi) {
    var d = Math.round(o.b.price - o.r.unit * o.r.amount);
    ga(n, { item_list_id: misto, zarizeni: zarizeni(), item_name: o.b.name, z_produktu: o.r.name || o.r.path, nabidka: (o.r.name || o.r.path) + ' -> ' + o.b.name, doplatek: d, poradi: poradi, value: Math.max(0, d), currency: 'CZK' });
  }

  /* ================================================================ KOŠÍK */
  var offers = [];
  function renderCart() {
    var tbl = $('#content .cart-table');
    if (!tbl) return;
    var rows = cartRows();
    if (!rows.length) return;
    injectStyle();
    listaTop(tbl);
    var stamp = rows.map(function (r) { return r.priceId + 'x' + r.amount; }).join(',');
    var old = $('#chl7-cart');
    if (old && old.getAttribute('data-s') === stamp) return;
    if (old) old.remove();
    var sec = document.createElement('section'); sec.id = 'chl7-cart'; sec.className = 'chl7'; sec.setAttribute('data-s', stamp);
    tbl.parentNode.insertBefore(sec, tbl.nextSibling);
    var paths = rows.map(function (r) { return r.path; });
    Promise.all(rows.map(function (r) { return biggerPack(r.path, r.unit, r.amount).then(function (b) { return b ? { r: r, b: b, save: 1 - b.unit / b.curUnit } : null; }); })).then(function (list) {
      var videno = {}, s = vymStav();
      var cand = list.filter(Boolean).sort(function (a, c) { return c.save - a.save; })
        .filter(function (o) { if (videno[o.b.url]) return false; videno[o.b.url] = 1; return true; })
        .filter(function (o) { return s.u.indexOf(o.r.path) < 0 && (s.v.indexOf(o.r.path) < 0 || s.n.indexOf(o.r.path) >= 0); });
      offers = cand.filter(function (o) { return s.n.indexOf(o.r.path) >= 0; });
      cand.forEach(function (o) {
        if (s.n.indexOf(o.r.path) >= 0 || s.n.length >= CFG.MAX_UPSELL) return;
        s.n.push(o.r.path); offers.push(o);
        vymGA('upsell_baleni_view', o, 'upsell_kosik', s.n.length);
      });
      offers = offers.slice(0, CFG.MAX_UPSELL);
      vymUloz(s);
      return relatedFor(paths, paths).then(function (rel) {
        rel = rel.filter(function (p) { return p.price && p.priceId; }).slice(0, CFG.POPUP_TILES);
        if (!offers.length && !rel.length) { sec.style.display = 'none'; return; }
        if (document.body.classList.contains('desktop')) { renderDesktop(sec, rel); return; }
        rel = rel.slice(0, 2);
        sec.innerHTML = (offers.length ? '<div class="chl7-box"><span class="chl7-f chl7-f-big">Výhodnější balení</span>' +
          offers.map(function (o, i) { return upHTML(o.b, o.b.price - o.r.unit * o.r.amount, i, (o.r.amount > 1 ? o.r.amount + '× ' : '') + sizeLabel(o.b.curSize, o.b.base)); }).join('') + '</div>' : '') +
          (rel.length ? '<h3 class="chl7-h">Ještě se hodí</h3><div class="chl7-dva">' + rel.map(function (p) { return karta(p, 'upsell_kosik'); }).join('') + '</div>' : '');
        ga('upsell_view', { item_list_id: 'upsell_kosik', baleni: offers.length, doplnky: rel.length });
      });
    });
  }

  /* košík na počítači (varianta 1): balení jako bílá karta pod položkou, pod košíkem lišta a 4 karty */
  function renderDesktop(sec, rel) {
    $$('tr.chl7-bal-tr').forEach(function (x) { x.remove(); });
    offers.forEach(function (o, i) {
      var b = o.b, d = b.price - o.r.unit * o.r.amount, from = (o.r.amount > 1 ? o.r.amount + '× ' : '') + sizeLabel(b.curSize, b.base);
      var tr = document.createElement('tr'); tr.className = 'chl7-bal-tr';
      tr.innerHTML = '<td colspan="6"><div class="chl7-bal"><span class="chl7-f chl7-f-big">Výhodnější balení</span><div class="chl7-balimg">' + (b.img ? '<img src="' + esc(b.img) + '" alt="">' : '') + '</div>' +
        '<div class="chl7-balt"><b>' + sizeLabel(b.size, b.base) + ' za ' + kc(b.price) + '</b> místo ' + esc(from) + '<br><span class="z">' + kc(b.unit * 1000) + '/' + unitWord(b) + '</span> <span class="t">místo ' + kc(b.curUnit * 1000) + '/' + unitWord(b) + '</span></div>' +
        '<div class="chl7-vym"><button type="button" class="chl7-btn" data-chl7-swap="' + i + '">Vyměnit</button><div class="chl7-dopl">' + rozdil(d) + '</div></div></div></td>';
      o.r.el.parentNode.insertBefore(tr, o.r.el.nextSibling);
    });
    sec.innerHTML = rel.length ? '<div class="chl7-hrow"><h3 class="chl7-h">Ještě se hodí</h3></div><div class="chl7-ctyri">' + rel.map(function (p) { return karta(p, 'upsell_kosik'); }).join('') + '</div>' : '';
    if (!rel.length) sec.style.display = 'none';
    ga('upsell_view', { item_list_id: 'upsell_kosik', baleni: offers.length, doplnky: rel.length, zarizeni: 'pc' });
  }

  /* ============================================ OKNO PO VLOŽENÍ DO KOŠÍKU */
  var pending = null, insideSheet = false, sheetBtn = null;
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f || !/addCartItem/i.test(f.getAttribute('action') || '')) return;
    var li = f.getAttribute('data-chl7-list');
    if (li) { var n = f.closest('.chl7-k'); ga('xsell_add', { item_list_id: li, item_name: n ? txt($('.chl7-n', n)) : '', value: n ? num(txt($('.chl7-c', n))) : 0, currency: 'CZK' }); }
    if (isCart()) return;
    if (f.closest('.chl7')) {
      insideSheet = true;
      // karty v okně po vložení: tlačítko ukáže, že se přidává a že je hotovo (zelený pruh Shoptetu je při okně skrytý)
      var b = f.querySelector('button[type="submit"], button');
      if (b) {
        if (b.disabled) { e.preventDefault(); e.stopImmediatePropagation(); return; }
        b.disabled = true; b.textContent = 'Přidávám…'; sheetBtn = b;
        setTimeout(function () { if (sheetBtn === b && b.textContent === 'Přidávám…') { b.textContent = 'V košíku'; sheetBtn = null; obnovKosik(); } }, 5000);
      }
      return;
    }
    var tile = f.closest('.product, .p-detail, #product-detail-form, .p-detail-inner');
    var path = location.pathname, name = txt($('h1')), img = ($('meta[property="og:image"]') || { getAttribute: function () { return ''; } }).getAttribute('content');
    if (tile && tile.classList.contains('product')) { var t = parseTile(tile); path = t.url; name = t.name; img = t.img; }
    var amt = f.querySelector('input[name="amount"]'), pid = f.querySelector('input[name="priceId"]');
    pending = { path: toPath(path), name: name, img: img, amount: amt ? num(amt.value) || 1 : 1, priceId: pid ? pid.value : '', t: Date.now() };
  }, true);
  document.addEventListener('ShoptetCartUpdated', function () {
    if (isCart()) { setTimeout(renderCart, 400); return; }
    if (insideSheet) { insideSheet = false; if (sheetBtn) { sheetBtn.textContent = 'V košíku'; sheetBtn = null; } return; }
    if (!pending || Date.now() - pending.t > 8000) return;
    var p = pending; pending = null; openSheet(p);
  });

  function closeSheet() { $$('.chl7-bg, .chl7-sheet').forEach(function (x) { x.remove(); }); document.body.classList.remove('chl7-okno'); }
  /* --------------------------- počítač: bublina pod košíkem v hlavičce, nabídka většího balení */
  function cartSummary() {
    return fetch('/action/Cart/GetCartContent/?simple_ajax_cart=1', { credentials: 'same-origin', headers: { 'X-Requested-With': 'XMLHttpRequest' } })
      .then(function (r) { return r.json(); }).then(function (j) {
        var doc = new DOMParser().parseFromString((j && j.payload && j.payload.content) || '', 'text/html'), total = 0, ks = 0, zdarma = false;
        $$('.cart-widget-product', doc).forEach(function (p) {
          total += num(txt($('.cart-widget-product-price', p)).replace(/\s/g, ''));
          var a = $('input.amount', p) || $('input[name="amount"]', p); if (a) ks += num(a.value) || 0;
          if (/doprava zdarma/i.test(txt($('.cart-widget-product-name', p)))) zdarma = true;
        });
        return { total: total, ks: ks, zdarma: zdarma };
      }).catch(function () { return null; });
  }
  /* košík v hlavičce po změně mimo Shoptet (výměna, tip s +): Shoptet ho sám neobnoví, updateCartButton chce počet kusů a cenu */
  function hlavickaKosik(s) {
    try { if (s && s.ks && window.shoptet && shoptet.cart && shoptet.cart.updateCartButton) shoptet.cart.updateCartButton(s.ks, kc(s.total)); } catch (e) {}
  }
  function obnovKosik() {
    try { if (window.shoptet && shoptet.cart && shoptet.cart.getCartContent) shoptet.cart.getCartContent(); } catch (e) {}
    return cartSummary().then(function (s) { hlavickaKosik(s); return s; });
  }
  function listaBub(s) {
    if (!s) return '';
    var z = s.zdarma || s.total >= DOPRAVA_ZDARMA, pct = z ? 100 : Math.max(4, Math.min(100, s.total / DOPRAVA_ZDARMA * 100));
    return '<div class="chl7-lista' + (z ? ' chl7-lista-ok' : '') + '"><div class="chl7-lt">' + (z ? 'Máte <b>dopravu zdarma</b>' : 'Do <b>dopravy zdarma</b> zbývá <b>' + kc(DOPRAVA_ZDARMA - s.total) + '</b>') + '</div><div class="chl7-bar"><i style="width:' + pct.toFixed(0) + '%"></i></div></div>';
  }
  var bubTimer = null;
  function closeBub() { clearTimeout(bubTimer); $$('.chl7-bub').forEach(function (x) { x.remove(); }); document.body.classList.remove('chl7-okno'); }
  function planBub(u, ms) { clearTimeout(bubTimer); bubTimer = setTimeout(function () { if (u.matches(':hover')) planBub(u, 1500); else closeBub(); }, ms); }
  function openBubble(p) {
    injectStyle(); closeBub(); closeSheet();
    document.body.classList.add('chl7-okno');
    try { if (window.jQuery && jQuery.colorbox) jQuery.colorbox.close(); } catch (e) {}
    var k = $('#header [data-target=cart]') || $('#header .cart-count'), r = k ? k.getBoundingClientRect() : { bottom: 0, right: innerWidth - 20, width: 40 };
    var u = document.createElement('div'); u.className = 'chl7 chl7-bub'; u.setAttribute('role', 'status');
    u.style.top = Math.max(16, r.bottom + 12) + 'px'; u.style.right = Math.max(12, innerWidth - r.right - 8) + 'px';
    if (r.bottom > 0) u.style.setProperty('--sip', Math.max(18, Math.min(340, r.width / 2 + 2)) + 'px'); else u.style.setProperty('--sip', '-100px');
    u.innerHTML = '<div class="chl7-top"><span class="chl7-ok"></span><span class="chl7-tit">Přidáno do košíku</span><button type="button" class="chl7-x" aria-label="Zavřít">×</button></div>' +
      '<div id="chl7-blista"></div>' +
      '<div class="chl7-p"><div class="chl7-pimg">' + (p.img ? '<img src="' + esc(p.img) + '" alt="">' : '') + '</div><div class="chl7-pn">' + esc(p.name) + (p.amount > 1 ? ' (' + p.amount + ' ks)' : '') + '</div></div>' +
      '<div id="chl7-bup"></div>' +
      '<div class="chl7-akce"><a class="chl7-kos" href="/kosik/">Do košíku</a></div>';
    document.body.appendChild(u);
    setTimeout(function () {
      document.addEventListener('mousedown', function venku(e) { if (!u.isConnected) { document.removeEventListener('mousedown', venku); return; } if (!u.contains(e.target)) { document.removeEventListener('mousedown', venku); closeBub(); } });
    }, 0);
    u.addEventListener('click', function (e) { if (e.target.closest('.chl7-x, .chl7-dal')) { e.preventDefault(); closeBub(); } });
    u.addEventListener('mouseenter', function () { clearTimeout(bubTimer); });
    u.addEventListener('mouseleave', function () { planBub(u, 2500); });
    planBub(u, 8000);
    cartSummary().then(function (s) { var l = $('#chl7-blista', u); if (l) l.innerHTML = listaBub(s); });
    fetchDetail(p.path).then(function (d) {
      if (!d || !u.isConnected) return;
      return biggerPack(p.path, d.price, p.amount).then(function (b) {
        if (!b || !u.isConnected) return;
        offers = [{ b: b, r: { priceId: p.priceId || d.priceId, amount: p.amount, unit: d.price, path: p.path, name: p.name }, okno: true, bub: true }];
        var dd = b.price - d.price * p.amount, from = (p.amount > 1 ? p.amount + '× ' : '') + sizeLabel(b.curSize, b.base);
        $('#chl7-bup', u).innerHTML = '<div class="chl7-bal"><span class="chl7-f chl7-f-big">Výhodnější balení</span><div class="chl7-balimg">' + (b.img ? '<img src="' + esc(b.img) + '" alt="">' : '') + '</div>' +
          '<div class="chl7-balt"><b>' + sizeLabel(b.size, b.base) + ' za ' + kc(b.price) + '</b> místo ' + esc(from) + '<br><span class="z">' + kc(b.unit * 1000) + '/' + unitWord(b) + '</span> <span class="t">místo ' + kc(b.curUnit * 1000) + '/' + unitWord(b) + '</span></div>' +
          '<div class="chl7-vym"><button type="button" class="chl7-btn" data-chl7-swap="0">Vyměnit</button><div class="chl7-dopl">' + rozdil(dd) + '</div></div></div>';
        ga('upsell_view', { item_list_id: 'upsell_bublina', baleni: 1 });
        vymGA('upsell_baleni_view', offers[0], 'upsell_bublina', 1);
        planBub(u, 10000);
      });
    });
  }
  function openSheet(p) {
    if (document.body.classList.contains('desktop')) { openBubble(p); return; }
    injectStyle(); closeSheet();
    document.body.classList.add('chl7-okno');
    try { if (window.jQuery && jQuery.colorbox) jQuery.colorbox.close(); } catch (e) {}
    var bg = document.createElement('div'); bg.className = 'chl7-bg';
    var s = document.createElement('div'); s.className = 'chl7 chl7-sheet'; s.setAttribute('role', 'dialog'); s.setAttribute('aria-label', 'Přidáno do košíku');
    s.innerHTML = '<div class="chl7-top"><span class="chl7-ok"></span><span class="chl7-tit">Přidáno do košíku</span><button type="button" class="chl7-x" aria-label="Zavřít">×</button></div>' +
      '<div class="chl7-p"><div class="chl7-pimg">' + (p.img ? '<img src="' + esc(p.img) + '" alt="">' : '') + '</div><div class="chl7-pn">' + esc(p.name) + (p.amount > 1 ? ' (' + p.amount + ' ks)' : '') + '</div></div>' +
      '<div id="chl7-sup"></div><div id="chl7-srel"></div>' +
      '<div class="chl7-akce"><a class="chl7-kos" href="/kosik/">Do košíku</a></div>' +
      '<button type="button" class="chl7-dal chl7-dal-txt">Pokračovat v nákupu</button>';
    document.body.appendChild(bg); document.body.appendChild(s);
    bg.addEventListener('click', closeSheet);
    s.addEventListener('click', function (e) { if (e.target.closest('.chl7-dal-txt')) ga('okno_pokracovat', { item_list_id: 'upsell_okno' }); if (e.target.closest('.chl7-x, .chl7-dal')) { e.preventDefault(); closeSheet(); } });
    ga('upsell_view', { item_list_id: 'upsell_okno' });
    fetchDetail(p.path).then(function (d) {
      if (!d || !$('.chl7-sheet')) return;
      biggerPack(p.path, d.price, p.amount).then(function (b) {
        if (!b || !$('#chl7-sup')) return;
        offers = [{ b: b, r: { priceId: p.priceId || d.priceId, amount: p.amount, unit: d.price, path: p.path, name: p.name }, okno: true }];
        vymGA('upsell_baleni_view', offers[0], 'upsell_okno', 1);
        $('#chl7-sup').innerHTML = '<div class="chl7-box"><span class="chl7-f chl7-f-big">Výhodnější balení</span>' + upHTML(b, b.price - d.price * p.amount, 0, p.amount > 1 ? p.amount + '× ' + sizeLabel(b.curSize, b.base) : '') + '</div>';
      });
      var rel = (d.related || []).filter(function (x) { return x.url !== p.path && x.price && x.priceId; }).slice(0, CFG.POPUP_TILES);
      if (rel.length && $('#chl7-srel')) $('#chl7-srel').innerHTML = '<h3 class="chl7-h">Často kupují s tímto produktem</h3><div class="chl7-pas">' + rel.map(function (x) { return karta(x, 'upsell_okno'); }).join('') + '</div>';
    });
  }

  /* ------------------------------------------------------------- výměna balení */
  function post(url, data) {
    var fd = new URLSearchParams(); Object.keys(data).forEach(function (k) { fd.append(k, data[k]); });
    return fetch(url, { method: 'POST', credentials: 'same-origin', headers: { 'X-Requested-With': 'XMLHttpRequest', 'Content-Type': 'application/x-www-form-urlencoded' }, body: fd.toString() }).then(function (r) { return r.json(); });
  }
  function swapAjax(btn, o) {
    // mimo košík: přidat větší balení, pak v košíku najít původní položku a odebrat ji
    btn.disabled = true; btn.textContent = 'Měním…';
    var b = o.b, r = o.r;
    post('/action/Cart/addCartItem/', { productId: b.productId, priceId: b.priceId, language: 'cs', amount: 1 }).then(function () {
      return fetch('/kosik/', { credentials: 'same-origin' }).then(function (x) { return x.text(); });
    }).then(function (h) {
      var doc = new DOMParser().parseFromString(h, 'text/html');
      var f = $$('form', doc).filter(function (x) { return /deleteCartItem/.test(x.getAttribute('action') || '') && x.querySelector('input[name="priceId"][value="' + r.priceId + '"]'); })[0];
      if (!f) throw new Error('polozka nenalezena');
      var data = {}; $$('input', f).forEach(function (i) { data[i.name] = i.value; });
      return post('/action/Cart/deleteCartItem/', data);
    }).then(function () {
      btn.textContent = 'Vyměněno';
      vymGA('upsell_swap', o, o.bub ? 'upsell_bublina' : 'upsell_okno', 1);
      if (o.bub) {
        var u = btn.closest('.chl7-bub');
        if (u) {
          var pn = $('.chl7-pn', u); if (pn) pn.textContent = b.name;
          var pi = $('.chl7-pimg', u); if (pi && b.img) pi.innerHTML = '<img src="' + esc(b.img) + '" alt="">';
          var bal = btn.closest('.chl7-bal'); if (bal) bal.remove();
          planBub(u, 5000);
        }
        obnovKosik().then(function (s) { var l = u && $('#chl7-blista', u); if (l) l.innerHTML = listaBub(s); });
        return;
      }
      try { document.dispatchEvent(new Event('ShoptetCartUpdated')); } catch (e) {}
      setTimeout(function () { location.href = '/kosik/'; }, 900);
    }).catch(function () { location.href = '/kosik/'; });
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-chl7-swap]');
    if (!t) return;
    e.preventDefault();
    var o = offers[+t.getAttribute('data-chl7-swap')];
    if (!o) return;
    vymPouzito(o);
    if (o.okno) { swapAjax(t, o); return; }
    vymGA('upsell_swap', o, 'upsell_kosik', +t.getAttribute('data-chl7-swap') + 1);
    swap(t, o.r, o.b);
  });

  /* ================================= OKNO KOŠÍKU Z HLAVIČKY (mobil): jeden tip */
  var tipProd = null;
  function renderTip() {
    if (!document.body.classList.contains('mobile')) return;
    var bottom = $('#cart-widget .cart-widget-bottom'), btnBox = bottom && $('.cart-widget-button', bottom);
    if (!btnBox || $('#chl7-tip', bottom) || bottom.getAttribute('data-chl7')) return;
    var paths = $$('#cart-widget .cart-widget-product-name a').map(function (a) { return toPath(a.getAttribute('href')); }).filter(Boolean);
    if (!paths.length) return;
    bottom.setAttribute('data-chl7', '1');
    relatedFor(paths, paths).then(function (rel) {
      var p = rel.filter(function (x) { return x.price && x.priceId && x.productId; })[0];
      if (!p || !bottom.isConnected || $('#chl7-tip', bottom)) return;
      tipProd = p;
      var d = document.createElement('div'); d.id = 'chl7-tip';
      d.innerHTML = '<a class="chl7-timg" href="' + esc(p.url) + '">' + (p.img ? '<img src="' + esc(p.img) + '" alt="">' : '') + '</a>' +
        '<div class="chl7-tt"><a class="chl7-tn" href="' + esc(p.url) + '">' + esc(p.name) + '</a><div class="chl7-tc"><b>' + kc(p.price) + '</b><span>Hodí se k nákupu</span></div></div>' +
        '<button type="button" class="chl7-plus" aria-label="Přidat do košíku: ' + esc(p.name) + '">+</button>';
      bottom.insertBefore(d, btnBox);
      ga('upsell_view', { item_list_id: 'upsell_okno_kosiku', doplnky: 1 });
    });
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('#chl7-tip .chl7-plus');
    if (!t || !tipProd) return;
    e.preventDefault(); e.stopPropagation();
    if (t.disabled) return;
    var p = tipProd; t.disabled = true; t.textContent = '…';
    ga('xsell_add', { item_list_id: 'upsell_okno_kosiku', item_name: p.name, value: p.price, currency: 'CZK' });
    post('/action/Cart/addCartItem/', { productId: p.productId, priceId: p.priceId, language: 'cs', amount: 1 }).then(function () {
      t.textContent = 'V košíku';
      setTimeout(obnovKosik, 400);
    }).catch(function () { location.href = p.url; });
  }, true);

  /* -------------------------------------------------------------- start */
  function init() {
    injectStyle();
    var cw = $('#cart-widget');
    if (cw && window.MutationObserver) {
      var tt = null;
      new MutationObserver(function () { clearTimeout(tt); tt = setTimeout(renderTip, 150); }).observe(cw, { childList: true, subtree: true });
      renderTip();
    }
    if (isCart()) {
      renderCart();
      if (window.MutationObserver) {
        var tm = null;
        new MutationObserver(function () { clearTimeout(tm); tm = setTimeout(function () { if (!$('#chl7-cart') && $('#content .cart-table')) renderCart(); }, 500); })
          .observe($('#content') || document.body, { childList: true, subtree: true });
      }
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
