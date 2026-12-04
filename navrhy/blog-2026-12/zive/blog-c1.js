
/* ===== Blog: vzhled clanku C1 (4. 12. 2026). Zdroj projects/chlorito/blog-vzhled-2026-12/nasazeni/blog-c1.js.
   Jen detail clanku (body.type-post). Zahlavi v modrem pasu (rubrika badge, delfin, perex, autor, datum, cas cteni),
   Rada chemika u citaci chemika, siroke fotky 16:9, na konci autor a Ctete dal se 2 clanky.
   Mereni GA4: blog_ctete_dal_click, blog_konec_clanku (dočteno do konce textu). ===== */
(function(){
 var GA='G-Y2XT91J533';
 function ga(n,p){try{p=p||{};p.send_to=GA;p.article=location.pathname;if(typeof window.gtag==='function')window.gtag('event',n,p);}catch(e){}}
 function run(){try{
  var b=document.body;if(!b||!b.classList.contains('type-post'))return;
  var d=document.querySelector('.news-item-detail'),hd=d&&d.querySelector('article>header'),t=d&&d.querySelector('.text'),h1=hd&&hd.querySelector('h1');
  if(!hd||!t||!h1||hd.querySelector('.chl-c-in'))return;
  var A={jmeno:'Ing. Tomáš Fuka',foto:'/user/documents/upload/chl-autor-tomas-fuka.jpg',bio:'Vystudovaný chemik a zakladatel několika společností v oblasti chemické výroby a bazénové chemie. V Chloritu vyvíjí a vyrábí bazénovou chemii v Běchovicích u Prahy.'};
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
  var ao=el('a','chl-autor-odkaz');ao.href='#chl-autor';var av=el('img','chl-avatar');av.src=A.foto;av.alt='';ao.appendChild(av);ao.appendChild(document.createTextNode(A.jmeno));
  meta.appendChild(ao);if(datum){meta.appendChild(el('i',null,'|'));meta.appendChild(document.createTextNode(datum));}
  meta.appendChild(el('i',null,'|'));meta.appendChild(el('b',null,'Čtení na '+min+' min'));
  inc.appendChild(meta);hd.appendChild(inc);
  document.documentElement.classList.add('chl-c1');
  /* Rada chemika jen u citaci (zacinaji uvozovkami), ne u nabidkovych boxu */
  [].forEach.call(t.querySelectorAll('blockquote'),function(q){if(/^\s*[„"“]/.test(q.textContent))q.classList.add('chl-rada');});
  /* fotky (jpg od 1000 px) 16:9 pres sloupec jako v modelu, mensi obrazky, produkty a schemata (png) cele do 480 px */
  [].forEach.call(t.querySelectorAll('img'),function(im){if(im.closest('.ppcar'))return;
   function k(){var w=im.naturalWidth,h=im.naturalHeight,s=(im.currentSrc||im.src||'').split('?')[0];if(w>=1000&&h&&!/\.(png|gif|svg|webp)$/i.test(s))im.classList.add('chl-foto169');}
   im.addEventListener('load',k);if(im.complete)k();});
  /* konec: autor */
  var konec=el('div','chl-konec');var au=el('div','chl-autor');au.id='chl-autor';
  var fo=el('img','chl-foto');fo.src=A.foto;fo.alt=A.jmeno;fo.loading='lazy';
  var tx=el('div');tx.appendChild(el('small',null,'Autor článku'));tx.appendChild(el('b',null,A.jmeno));tx.appendChild(el('span',null,A.bio));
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
     k.addEventListener('click',function(){ga('blog_ctete_dal_click',{link_url:a.url});});g.appendChild(k);});
    w.appendChild(g);konec.appendChild(w);}).catch(function(){});}
  if('IntersectionObserver' in window){var hot=0,io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!hot){hot=1;dal();}})},{rootMargin:'800px 0px'});io.observe(konec);
   var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io2.disconnect();ga('blog_konec_clanku',{reading_min:min});}})});io2.observe(au);}
  else dal();
 }catch(e){}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
