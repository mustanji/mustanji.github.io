// Maquette Mustanji : en-tête, pied de page et interactions (galerie, offres, liste d'attente)
const IMG = "images/";
const PRODUCT_IMAGES = [
  ["produit/01-douchette-portable-electrique-une-main.jpg", "Douchette portable électrique utilisée d'une seule main"],
  ["produit/02-douchette-portable-electrique-rechargeable.jpg", "Douchette portable électrique rechargeable lavande"],
  ["produit/03-comparatif-bouteille-eau-vs-douchette-portable.jpg", "Comparatif bouteille d'eau et douchette portable électrique"],
  ["produit/04-bidet-portable-electrique-etui-voyage.jpg", "Bidet portable électrique dans son étui de voyage"],
  ["produit/05-douchette-portable-voyage-trousse.jpg", "Douchette portable de voyage dans une trousse de toilette"],
  ["produit/06-contenu-douchette-portable-etui-cable-guide.jpg", "Contenu : douchette, étui, câble USB-C et guide offert"],
  ["produit/07-douchette-portable-remplissage-lavabo.jpg", "Remplissage de la douchette portable par l’embouchure latérale"],
  ["produit/08-bidet-portable-jet-reglable.jpg", "Jet d'eau réglable du bidet portable électrique"],
  ["produit/09-douchette-portable-recharge-usb-c.jpg", "Douchette portable électrique et son chargeur USB-C"],
  ["produit/10-video-douchette-portable-istinja.mp4", "Vidéo : la douchette portable pour l'istinja"],
];

document.body.insertAdjacentHTML("afterbegin", `
  <a class="visually-hidden" href="#attente">Aller à l'inscription</a>
  <div class="announce">Bientôt disponible. <a href="produit.html#attente">Inscris-toi pour recevoir -15 % ›</a></div>
  <header class="site"><div class="page">
    <button class="icon-btn burger" aria-label="Menu" aria-expanded="false" onclick="const n=document.querySelector('nav.main');n.classList.toggle('open');this.setAttribute('aria-expanded',n.classList.contains('open'))"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 7h14M3 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
    <a class="logo" href="index.html" aria-label="Mustanji, accueil"><img src="images/mustanji-texte.png" alt="Mustanji" width="135" height="30"></a>
    <nav class="main" aria-label="Navigation principale">
      <a href="index.html">Accueil</a><a href="produit.html">La douchette</a>
      <a href="index.html#faq">FAQ</a><a href="#">Conseils</a><a href="#">Contact</a>
    </nav>
    <div class="icons"><button class="icon-btn" aria-label="Rechercher"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M13 13l5 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button><button class="icon-btn" aria-label="Panier"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 6.5h12l-1 11H5z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M7 8V5.5a3 3 0 016 0V8" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button></div>
  </div></header>`);

document.body.insertAdjacentHTML("beforeend", `
  <footer class="site"><div class="page">
    <div class="grid">
      <div><img src="images/mustanji-texte.png" alt="Mustanji" width="135" height="30" style="display:block;margin-bottom:8px"><p style="margin-top:8px;max-width:340px">La douchette portable électrique qui te suit partout : au travail, à la fac, en voyage et pour la Omra.</p></div>
      <div><strong>Infos</strong><ul><li><a href="#">Livraison et retours</a></li><li><a href="#">Notre histoire</a></li><li><a href="index.html#faq">FAQ</a></li><li><a href="#">Contact</a></li></ul></div>
      <div><strong>Légal</strong><ul><li><a href="#">CGV</a></li><li><a href="#">Confidentialité</a></li><li><a href="#">Remboursement</a></li><li><a href="#">Mentions légales</a></li></ul></div>
    </div>
    <p class="legal">© 2026 Mustanji. Paiement sécurisé. Livraison suivie en France.</p>
  </div></footer>
  <div class="buybar" aria-hidden="true"><div class="page">
    <div><div class="buybar__name">Mustanji · Douchette portable</div><div class="buybar__sub">Bientôt disponible, -15 % pour les inscrits</div></div>
    <a class="btn" href="#attente" tabindex="-1">M'alerter</a>
  </div></div>
  `);

// Barre d'achat : visible une fois le formulaire principal sorti de l'écran
(() => {
  const bar = document.querySelector(".buybar"), target = document.querySelector("#attente");
  if (!bar || !target) return;
  const update = () => {
    const r = target.getBoundingClientRect();
    const show = window.scrollY > 500 && (r.bottom < 0 || r.top > window.innerHeight);
    bar.classList.toggle("show", show); bar.setAttribute("aria-hidden", String(!show));
    bar.querySelector("a").tabIndex = show ? 0 : -1;
  };
  window.addEventListener("scroll", update, { passive: true }); update();
})();

// Réessaie une image qui n'a pas chargé (le petit serveur local en rate parfois une)
function retry(img, tries = 3) {
  if (!img) return;
  img.addEventListener("error", function again() {
    if (tries-- <= 0) return;
    const base = img.src.split("?")[0];
    setTimeout(() => { img.src = base + "?r=" + tries; }, 300);
  });
  // déjà en échec avant qu'on écoute : on relance tout de suite
  if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) img.src = img.src.split("?")[0] + "?r=x";
}

// Galerie produit
document.querySelectorAll("[data-gallery]").forEach((g) => {
  const box = g.querySelector(".gallery__main");
  const thumbs = g.querySelector(".thumbs");
  const show = (src, alt) => {
    box.innerHTML = src.endsWith(".mp4")
      ? `<video src="${IMG + src}" controls autoplay muted playsinline loop aria-label="${alt}"></video>`
      : `<img src="${IMG + src}" alt="${alt}" fetchpriority="high">`;
    retry(box.querySelector("img"));
  };
  PRODUCT_IMAGES.forEach(([src, alt], i) => {
    const b = document.createElement("button");
    b.innerHTML = src.endsWith(".mp4")
      ? `<span class="thumb-video" aria-label="${alt}">▶</span>`
      : `<img src="${IMG + src}" alt="${alt}">`;
    retry(b.querySelector("img"));
    if (i === 0) b.classList.add("active");
    b.onclick = () => {
      show(src, alt);
      thumbs.querySelectorAll("button").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
    };
    thumbs.appendChild(b);
  });
  show(...PRODUCT_IMAGES[0]);
});

document.querySelectorAll("main img, section img").forEach((im) => retry(im));

// Choix de l'offre -> change le prix
document.querySelectorAll("[data-offers]").forEach((box) => {
  const price = box.querySelector(".price .amount");
  box.querySelectorAll(".pill").forEach((p) => p.addEventListener("click", () => {
    box.querySelectorAll(".pill").forEach((x) => { x.classList.remove("active"); x.setAttribute("aria-checked", "false"); });
    p.classList.add("active"); p.setAttribute("aria-checked", "true");
    price.textContent = p.dataset.price;
  }));
});

// Liste d'attente : chaque e-mail part dans le Google Form relié au Google Sheet « Mustanji - Inscrits liste d'attente »
const FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLScoZ6q5Q2aFAtRWnPXUDYmFqSGTnEnihx1nzfwn11F--OrvcA/formResponse";
const FORM_FIELD = "entry.1897467424";
document.querySelectorAll(".waitlist form").forEach((f) => f.addEventListener("submit", async (e) => {
  e.preventDefault();
  const input = f.querySelector('input[type="email"]');
  const btn = f.querySelector("button");
  const data = new FormData();
  data.append(FORM_FIELD, input.value.trim());
  btn.disabled = true;
  try {
    await fetch(FORM_URL, { method: "POST", mode: "no-cors", body: data });
  } catch (err) { /* réseau coupé : on affiche quand même le message */ }
  const box = f.closest(".waitlist");
  if (box) box.classList.add("done"); else f.innerHTML = "<p>C'est noté, tu seras prévenu(e) en premier.</p>";
}));
