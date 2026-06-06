/* =====================================================================
   COMPUGATTI — UI compartida (header, footer, carrito, animaciones)
   Inyecta los componentes comunes en cada página para mantener una sola
   fuente de verdad. El contenido principal de cada página queda en HTML
   (SEO); el cromado se monta acá.
   ===================================================================== */

var COMPANY = {
  name: "Compugatti Informática",
  slogan: "Más de diez años acompañándote",
  phoneRaw: "5491137852009",
  phonePretty: "+54 11 3785-2009",
  address: "Gral. Mansilla 798, B1714 Gran Buenos Aires, Buenos Aires",
  instagram: "https://www.instagram.com/compugatti/",
  mapsQuery: "Gral.+Mansilla+798,+B1714+Gran+Buenos+Aires,+Buenos+Aires"
};

var ICON = {
  whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.738-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.71.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><line x1="17.5" y1="6.5" x2="17.5" y2="6.5"/></svg>'
};

/* ---------- Render header ---------- */
function renderHeader() {
  var current = document.body.getAttribute("data-page") || "";
  var links = [
    ["index.html", "Inicio", "inicio"],
    ["catalogo.html", "Catálogo", "catalogo"],
    ["servicio-tecnico.html", "Servicio Técnico", "servicio"],
    ["nosotros.html", "Nosotros", "nosotros"],
    ["contacto.html", "Contacto", "contacto"]
  ];
  var nav = links.map(function (l) {
    return '<a href="' + l[0] + '"' + (l[2] === current ? ' class="active"' : '') + '>' + l[1] + '</a>';
  }).join("");

  var html =
    '<div class="container"><nav class="nav">' +
      '<a href="index.html" class="brand">' +
        '<img src="assets/img/brand/logo.jpg" alt="Compugatti Informática logo" width="46" height="46">' +
        '<span class="brand-name"><b>Compugatti</b><span>Informática</span></span>' +
      '</a>' +
      '<div class="nav-links" id="navLinks">' + nav + '</div>' +
      '<div class="nav-actions">' +
        '<button class="cart-btn" id="openCart" aria-label="Abrir carrito">' + ICON.cart +
          '<span class="cart-count">0</span>' +
        '</button>' +
        '<button class="burger" id="burger" aria-label="Abrir menú">' + ICON.menu + '</button>' +
      '</div>' +
    '</nav></div>';
  var header = document.getElementById("header");
  if (header) header.innerHTML = html;
}

/* ---------- Render footer ---------- */
function renderFooter() {
  var cats = [
    ["catalogo.html?cat=notebooks", "Notebooks"],
    ["catalogo.html?cat=hardware", "Hardware"],
    ["catalogo.html?cat=perifericos", "Periféricos"],
    ["catalogo.html?cat=audio", "Audio"],
    ["catalogo.html?cat=redes", "Redes"]
  ].map(function (c) { return '<a href="' + c[0] + '">' + c[1] + '</a>'; }).join("");

  var html =
    '<div class="container">' +
      '<div class="footer-grid">' +
        '<div>' +
          '<a href="index.html" class="brand">' +
            '<img src="assets/img/brand/logo.jpg" alt="Compugatti" width="46" height="46">' +
            '<span class="brand-name"><b style="color:#fff">Compugatti</b><span>Informática</span></span>' +
          '</a>' +
          '<p class="desc">Tecnología, equipos y servicio técnico con más de diez años de experiencia acompañando a nuestros clientes del Gran Buenos Aires.</p>' +
          '<div class="footer-social">' +
            '<a href="' + COMPANY.instagram + '" target="_blank" rel="noopener" aria-label="Instagram">' + ICON.instagram + '</a>' +
            '<a href="https://wa.me/' + COMPANY.phoneRaw + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + ICON.whatsapp + '</a>' +
          '</div>' +
        '</div>' +
        '<div><h4>Navegación</h4><div class="footer-links">' +
          '<a href="index.html">Inicio</a><a href="catalogo.html">Catálogo</a>' +
          '<a href="servicio-tecnico.html">Servicio Técnico</a><a href="nosotros.html">Nosotros</a>' +
          '<a href="contacto.html">Contacto</a></div></div>' +
        '<div><h4>Categorías</h4><div class="footer-links">' + cats + '</div></div>' +
        '<div><h4>Contacto</h4><div class="footer-contact">' +
          '<div class="row">' + ICON.pin + '<span>' + COMPANY.address + '</span></div>' +
          '<div class="row">' + ICON.phone + '<a href="https://wa.me/' + COMPANY.phoneRaw + '" target="_blank" rel="noopener">' + COMPANY.phonePretty + '</a></div>' +
          '<div class="row">' + ICON.clock + '<span>Lun a Vie 9 a 18 hs · Sáb 9 a 13 hs</span></div>' +
        '</div></div>' +
      '</div>' +
      '<div class="footer-bottom">' +
        '<span>© ' + new Date().getFullYear() + ' Compugatti Informática. Todos los derechos reservados.</span>' +
        '<span>Sitio desarrollado por <a href="https://www.instagram.com/compugatti/" target="_blank" rel="noopener">TNR</a></span>' +
      '</div>' +
    '</div>';
  var footer = document.getElementById("footer");
  if (footer) footer.innerHTML = html;
}

/* ---------- Render cart drawer + FAB + toast host ---------- */
function renderChrome() {
  var html =
    '<div class="overlay" id="overlay"></div>' +
    '<aside class="cart-drawer" id="cartDrawer" aria-label="Carrito de presupuesto">' +
      '<div class="cart-head">' +
        '<h3>' + ICON.cart + ' Tu presupuesto</h3>' +
        '<button class="cart-close" id="closeCart" aria-label="Cerrar carrito">' + ICON.close + '</button>' +
      '</div>' +
      '<div class="cart-body" id="cartBody"></div>' +
      '<div class="cart-foot" id="cartFoot"></div>' +
    '</aside>' +
    '<a class="fab-wa" href="https://wa.me/' + COMPANY.phoneRaw + '?text=' +
      encodeURIComponent("Hola Compugatti! Tengo una consulta 👋") +
      '" target="_blank" rel="noopener" aria-label="Escribinos por WhatsApp">' + ICON.whatsapp + '</a>' +
    '<div class="toast" id="toast">' + ICON.check + '<span id="toastMsg"></span></div>';
  var host = document.getElementById("chrome");
  if (host) host.innerHTML = html;
}

/* ---------- Toast ---------- */
var _toastTimer;
function showToast(msg) {
  var t = document.getElementById("toast");
  var m = document.getElementById("toastMsg");
  if (!t || !m) return;
  m.textContent = msg;
  t.classList.add("show");
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2600);
}

/* ---------- Cart open/close ---------- */
function openCart() {
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("overlay").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("overlay").classList.remove("open");
  document.body.style.overflow = "";
}

/* ---------- Add-to-cart helper (usado por cards y PDP) ---------- */
function addToCart(id, qty, openDrawer) {
  Cart.add(id, qty || 1);
  var p = getProductById(id);
  showToast((p ? p.name : "Producto") + " agregado al presupuesto");
  if (openDrawer) openCart();
}

/* ---------- Scroll reveal ---------- */
function initReveal() {
  var els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach(function (e) { e.classList.add("in"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  els.forEach(function (e) { io.observe(e); });
}

/* ---------- Wire everything ---------- */
document.addEventListener("DOMContentLoaded", function () {
  Cart.load();
  renderHeader();
  renderFooter();
  renderChrome();
  Cart.render();
  Cart.updateCount();

  // Header shadow on scroll
  var header = document.getElementById("header");
  var onScroll = function () {
    if (header) header.classList.toggle("scrolled", window.scrollY > 10);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Cart triggers
  var openBtn = document.getElementById("openCart");
  var closeBtn = document.getElementById("closeCart");
  var overlay = document.getElementById("overlay");
  if (openBtn) openBtn.addEventListener("click", openCart);
  if (closeBtn) closeBtn.addEventListener("click", closeCart);
  if (overlay) overlay.addEventListener("click", closeCart);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeCart(); });

  // Mobile menu
  var burger = document.getElementById("burger");
  var navLinks = document.getElementById("navLinks");
  if (burger && navLinks) {
    burger.addEventListener("click", function () { navLinks.classList.toggle("open"); });
    navLinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { navLinks.classList.remove("open"); });
    });
  }

  initReveal();
});
