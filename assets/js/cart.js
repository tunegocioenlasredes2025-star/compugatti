/* =====================================================================
   COMPUGATTI — Carrito de presupuesto (request-for-quote)
   El carrito junta productos y arma un mensaje de WhatsApp pidiendo
   presupuesto. Persistente en localStorage. Sin precios fijos: los
   precios de tecnología varían a diario, por eso el modelo es consulta.
   ===================================================================== */

const WHATSAPP_NUMBER = "5491137852009"; // +54 9 11 3785-2009
const CART_KEY = "compugatti_cart_v1";

const Cart = {
  items: [],

  load: function () {
    try {
      this.items = JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch (e) { this.items = []; }
  },

  save: function () {
    localStorage.setItem(CART_KEY, JSON.stringify(this.items));
    this.updateCount();
  },

  count: function () {
    return this.items.reduce(function (s, i) { return s + i.qty; }, 0);
  },

  add: function (id, qty) {
    qty = qty || 1;
    var existing = this.items.find(function (i) { return i.id === id; });
    if (existing) { existing.qty += qty; }
    else { this.items.push({ id: id, qty: qty }); }
    this.save();
    this.render();
  },

  setQty: function (id, qty) {
    var item = this.items.find(function (i) { return i.id === id; });
    if (!item) return;
    item.qty = qty;
    if (item.qty <= 0) { this.remove(id); return; }
    this.save();
    this.render();
  },

  remove: function (id) {
    this.items = this.items.filter(function (i) { return i.id !== id; });
    this.save();
    this.render();
  },

  clear: function () {
    this.items = [];
    this.save();
    this.render();
  },

  updateCount: function () {
    var n = this.count();
    document.querySelectorAll(".cart-count").forEach(function (el) {
      el.textContent = n;
      el.classList.toggle("show", n > 0);
    });
  },

  /* Construye el mensaje de WhatsApp pidiendo presupuesto */
  whatsappLink: function () {
    var lines = ["Hola Compugatti! 👋 Quisiera un presupuesto por los siguientes productos:", ""];
    this.items.forEach(function (i) {
      var p = getProductById(i.id);
      if (p) { lines.push("• " + p.name + " (x" + i.qty + ")"); }
    });
    lines.push("");
    lines.push("¿Me pasan precio y disponibilidad? ¡Gracias!");
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
  },

  /* Dibuja el contenido del drawer */
  render: function () {
    var body = document.getElementById("cartBody");
    var foot = document.getElementById("cartFoot");
    if (!body) return;

    if (this.items.length === 0) {
      body.innerHTML =
        '<div class="cart-empty">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>' +
        '<h3>Tu carrito está vacío</h3>' +
        '<p>Agregá productos para pedir tu presupuesto por WhatsApp.</p>' +
        '<a href="catalogo.html" class="btn btn-blue" style="margin-top:18px;">Ver catálogo</a>' +
        '</div>';
      if (foot) foot.style.display = "none";
      return;
    }

    var html = "";
    this.items.forEach(function (i) {
      var p = getProductById(i.id);
      if (!p) return;
      html +=
        '<div class="cart-item">' +
          '<img src="' + p.image + '" alt="' + p.name + '" loading="lazy">' +
          '<div class="cart-item-info">' +
            '<b>' + p.name + '</b>' +
            '<span class="cat">' + getCategoryName(p.category) + '</span>' +
            '<div class="qty">' +
              '<button aria-label="Restar" onclick="Cart.setQty(\'' + p.id + '\',' + (i.qty - 1) + ')">−</button>' +
              '<span>' + i.qty + '</span>' +
              '<button aria-label="Sumar" onclick="Cart.setQty(\'' + p.id + '\',' + (i.qty + 1) + ')">+</button>' +
            '</div>' +
          '</div>' +
          '<button class="cart-item-remove" aria-label="Eliminar" onclick="Cart.remove(\'' + p.id + '\')">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>' +
          '</button>' +
        '</div>';
    });
    body.innerHTML = html;

    if (foot) {
      foot.style.display = "block";
      var totalUnits = this.count();
      foot.innerHTML =
        '<div class="cart-summary"><span>' + this.items.length + ' producto' + (this.items.length > 1 ? 's' : '') +
        ' · ' + totalUnits + ' unidad' + (totalUnits > 1 ? 'es' : '') + '</span><b>A presupuestar</b></div>' +
        '<a href="' + this.whatsappLink() + '" target="_blank" rel="noopener" class="btn btn-wa btn-block btn-lg">' +
          '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.738-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.71.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>' +
          'Pedir presupuesto por WhatsApp' +
        '</a>' +
        '<a href="contacto.html" class="btn btn-outline btn-block">Enviar consulta por formulario</a>' +
        '<button class="cart-clear" onclick="Cart.clear()">Vaciar carrito</button>';
    }
  }
};
