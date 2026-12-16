/* ===== RÉGLAGES DU SITE : modifie seulement ce bloc ===== */
var CONFIG = {
  code: "FACI",                 // ton code promo (FACI1 si FACI est pris)
  lien1xbet: "https://reffpa.com/L?tag=d_6508639m_97c_&site=6508639&ad=97",               // colle ici ton lien affilié 1xBet pronos-elephants
  ga: ""                        // ID Google Analytics (ex : G-XXXXXXX), laisse vide sinon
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
  s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id="+CONFIG.ga;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){ dataLayer.push(arguments); };
  gtag("js", new Date()); gtag("config", CONFIG.ga);
}
