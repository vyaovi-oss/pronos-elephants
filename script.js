/* ===== RÉGLAGES DU SITE : modifie seulement ce bloc ===== */
var CONFIG = {
  code: "FAPRONO",              // ton code promo (à remplacer par CI225 quand il sera créé)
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
  var nb = main.children.length;
  main.insertBefore(banniere(), main.firstElementChild.nextSibling);
  if (nb > 1) main.appendChild(banniere());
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

// ===== Données (remplies depuis le panneau /admin) =====
var DATA = null;
function charger(cle, cb){
  if (DATA){ cb(DATA[cle] || null); return; }
  fetch("/data/site.json?t="+Date.now()).then(function(r){return r.json();})
    .then(function(d){ DATA=d; cb(d[cle] || null); }).catch(function(){ cb(null); });
}
function esc(x){ return String(x||"").replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];}); }
function remplir(id, lignes, cols){
  var tb=document.getElementById(id);
  if(!tb||!lignes||!lignes.length) return;
  tb.innerHTML=lignes.map(function(l){
    return "<tr>"+cols.map(function(c){ return "<td>"+esc(l[c])+"</td>"; }).join("")+"</tr>";
  }).join("");
}

// Pronos
function carte(p){
  return '<div class="card prono"><div class="meta">'+esc(p.date)+' · '+esc(p.ligue)+'</div>'+
    '<div class="match">'+esc(p.match)+'</div>'+
    '<span class="pick">'+esc(p.prono)+'</span>'+(p.cote ? '<span class="cote">@ '+esc(p.cote)+'</span>' : '')+
    '<p>'+esc(p.analyse)+'</p></div>';
}
var VIDE = '<div class="card"><p>Les pronos du jour arrivent bientôt. Reviens plus tard !</p></div>';
function afficherPronos(liste){
  var last = document.getElementById("last-pronos");
  if (last) last.innerHTML = liste.length ? liste.slice(0,3).map(carte).join("") : VIDE;
  var all = document.getElementById("all-pronos");
  if (!all) return;
  var show = function(l){
    var f = l==="all" ? liste : liste.filter(function(p){ return p.ligue===l; });
    all.innerHTML = f.length ? f.map(carte).join("") : VIDE;
  };
  show("all");
  document.querySelectorAll(".f").forEach(function(b){
    b.onclick = function(){
      document.querySelectorAll(".f").forEach(function(x){ x.classList.remove("on"); });
      b.classList.add("on"); show(b.dataset.l);
    };
  });
}
if (document.getElementById("last-pronos") || document.getElementById("all-pronos")){
  afficherPronos(window.PRONOS || []);
  charger("pronos", function(d){ if(d) afficherPronos(d); });
}

// Éléphants (score vide = prochain match)
if (document.getElementById("t-prochains")){
  charger("elephants", function(d){
    if(!d) return;
    remplir("t-prochains", d.filter(function(m){return !m.score;}), ["date","match","competition","lieu"]);
    remplir("t-resultats", d.filter(function(m){return m.score;}), ["date","match","score","competition"]);
  });
}
// Ivoiriens en Europe
if (document.getElementById("t-ivoiriens")){
  charger("ivoiriens", function(d){ remplir("t-ivoiriens", d, ["joueur","club","championnat","dernier_match"]); });
}
// Ligue 1 ivoirienne
if (document.getElementById("t-ligue1")){
  charger("ligue1", function(d){ remplir("t-ligue1", d, ["journee","match","score"]); });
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
