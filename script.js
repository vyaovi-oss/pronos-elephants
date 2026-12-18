/* ===== RÉGLAGES DU SITE : modifie seulement ce bloc ===== */
var CONFIG = {
  code: "FAPRONO",              // ton code promo (à remplacer par CI225 quand il sera créé)
  lien1xbet: "https://reffpa.com/L?tag=d_6508639m_97c_&site=6508639&ad=97",
  ga: "GTM-T5ZXBLX5",           // ID Google (G-XXXXXXX ou GTM-XXXXXXX), laisse vide sinon
  banniereOrdi: "/img/banniere-ordi.gif",     // bannière horizontale (ordinateur)
  banniereMobile: "/img/banniere-mobile.gif", // bannière pour téléphone
  whatsapp: "https://whatsapp.com/channel/0029Vb8ndj9GufIrQJ6QW42e" // lien de ta chaîne WhatsApp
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

// Bouton chaîne WhatsApp (flottant + bloc avant le pied de page)
if (CONFIG.whatsapp){
  var wa = document.createElement("a");
  wa.className = "wa-float"; wa.href = CONFIG.whatsapp; wa.target = "_blank"; wa.rel = "noopener";
  wa.setAttribute("aria-label","Rejoindre la chaîne WhatsApp");
  wa.innerHTML = '<svg viewBox="0 0 32 32" width="30" height="30" fill="#fff"><path d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.5.7 4.8 2 6.8L3 29l6.8-2.2c1.9 1 4 1.6 6.2 1.6 7 0 12.7-5.7 12.7-12.7S23 3 16 3zm0 23.1c-2 0-3.9-.6-5.5-1.6l-.4-.2-4 1.3 1.3-3.9-.3-.4c-1.1-1.7-1.7-3.6-1.7-5.7C5.4 9.8 10.2 5 16 5s10.6 4.8 10.6 10.6S21.8 26.1 16 26.1zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.6-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.4c.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg><span>Chaîne WhatsApp</span>';
  wa.addEventListener("click", function(){ if (window.gtag) gtag("event","clic_whatsapp",{page: location.pathname}); });
  document.body.appendChild(wa);
  var bloc = document.createElement("section");
  bloc.className = "wrap wa-bloc";
  bloc.innerHTML = '<div><b>📲 Rejoins notre chaîne WhatsApp</b><p>Les pronos du jour et l\'actu des Éléphants, directement sur ton téléphone.</p></div>'+
    '<a class="btn wa-btn" href="'+CONFIG.whatsapp+'" target="_blank" rel="noopener">Rejoindre la chaîne</a>';
  var foot = document.querySelector("footer");
  if (foot) foot.parentNode.insertBefore(bloc, foot);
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
