/* ===== RÉGLAGES DU SITE : modifie seulement ce bloc ===== */
var CONFIG = {
  code: "FACI",                 // ton code promo (FACI1 si FACI est pris)
  lien1xbet: "https://reffpa.com/L?tag=d_6508639m_97c_&site=6508639&ad=97",
  ga: "GTM-T5ZXBLX5",           // ID Google (G-XXXXXXX ou GTM-XXXXXXX), laisse vide sinon
  banniereOrdi: "/img/banniere-ordi.gif",     // bannière horizontale (ordinateur)
  banniereMobile: "/img/banniere-mobile.gif"  // bannière pour téléphone
};
/* ======================================================== */

// Code promo partout
document.querySelectorAll(".code-promo").forEach(function(e){ e.textContent = CONFIG.code; });

// Liens affiliés
document.querySelectorAll("a.aff").forEach(function(a){
  a.href = CONFIG.lien1xbet;
  a.addEventListener("click", function(){
    if (window.gtag) gtag("event","clic_affilie",{page: location.pathname});
  });
});

// Bannières (en haut du contenu et avant le pied de page)
function banniere(){
  var a = document.createElement("a");
  a.className = "banniere"; a.href = CONFIG.lien1xbet;
  a.target = "_blank"; a.rel = "sponsored nofollow noopener";
  a.innerHTML = '<picture><source media="(max-width:700px)" srcset="'+CONFIG.banniereMobile+'">'+
    '<img src="'+CONFIG.banniereOrdi+'" alt="Inscription 1xBet avec le code promo '+CONFIG.code+'" loading="lazy"></picture>'+
    '<span>Publicité · 18+</span>';
  a.querySelector("img").onerror = function(){ a.remove(); };
  a.addEventListener("click", function(){
    if (window.gtag) gtag("event","clic_banniere",{page: location.pathname});
  });
  return a;
}
var main = document.querySelector("main");
if (main && main.firstElementChild){
  main.insertBefore(banniere(), main.firstElementChild.nextSibling);
  main.appendChild(banniere());
}

// Bouton copier
document.querySelectorAll(".copy").forEach(function(b){
  b.addEventListener("click", function(){
    navigator.clipboard.writeText(CONFIG.code).then(function(){
      b.textContent = "Copié ✓"; setTimeout(function(){ b.textContent = "Copier"; }, 2000);
    });
  });
});

// Année
var y = document.getElementById("y"); if (y) y.textContent = new Date().getFullYear();

// Pronos
function carte(p){
  return '<div class="card prono"><div class="meta">'+p.date+' · '+p.ligue+'</div>'+
    '<div class="match">'+p.match+'</div>'+
    '<span class="pick">'+p.prono+'</span>'+(p.cote ? '<span class="cote">@ '+p.cote+'</span>' : '')+
    '<p>'+p.analyse+'</p></div>';
}
var VIDE = '<div class="card"><p>Les pronos du jour arrivent bientôt. Reviens plus tard !</p></div>';
var liste = (window.PRONOS || []);
var last = document.getElementById("last-pronos");
if (last) last.innerHTML = liste.length ? liste.slice(0,3).map(carte).join("") : VIDE;
var all = document.getElementById("all-pronos");
if (all){
  var show = function(l){
    var f = l==="all" ? liste : liste.filter(function(p){ return p.ligue===l; });
    all.innerHTML = f.length ? f.map(carte).join("") : VIDE;
  };
  show("all");
  document.querySelectorAll(".f").forEach(function(b){
    b.addEventListener("click", function(){
      document.querySelectorAll(".f").forEach(function(x){ x.classList.remove("on"); });
      b.classList.add("on"); show(b.dataset.l);
    });
  });
}

// Google Analytics (si ID rempli)
if (CONFIG.ga){
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/" + (CONFIG.ga.indexOf("GTM-")===0 ? "gtm.js" : "gtag/js") + "?id=" + CONFIG.ga;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){ dataLayer.push(arguments); };
  gtag("js", new Date());
  if (CONFIG.ga.indexOf("G-")===0) gtag("config", CONFIG.ga);
}
