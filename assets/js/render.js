/* =====================================================================
   COMPUGATTI — Render de tarjetas de producto (reutilizable)
   ===================================================================== */
function productCardHTML(p, delay) {
  var url = "producto.html?id=" + encodeURIComponent(p.id);
  return '' +
    '<article class="product-card reveal"' + (delay ? ' data-delay="' + delay + '"' : '') + '>' +
      '<div class="product-media">' +
        (p.featured ? '<span class="product-badge">Destacado</span>' : '') +
        '<span class="product-cat">' + getCategoryName(p.category) + '</span>' +
        '<a href="' + url + '" aria-label="' + p.name + '">' +
          '<img src="' + p.image + '" alt="' + p.name + '" loading="lazy">' +
        '</a>' +
      '</div>' +
      '<div class="product-body">' +
        '<div class="product-brand">' + (p.brand || "") + '</div>' +
        '<h3 class="product-name"><a href="' + url + '">' + p.name + '</a></h3>' +
        '<p class="product-short">' + p.short + '</p>' +
        '<div class="product-foot">' +
          '<div class="product-price">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>' +
            'Consultá precio y stock' +
          '</div>' +
          '<div class="product-actions">' +
            '<button class="btn btn-add" onclick="addToCart(\'' + p.id + '\',1,false);this.classList.add(\'added\');this.firstChild.textContent=\' Agregado\';" >' +
              '<span>+ Presupuesto</span>' +
            '</button>' +
            '<a class="btn btn-view" href="' + url + '" aria-label="Ver detalle">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>' +
            '</a>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</article>';
}

function renderProductGrid(targetId, list, max) {
  var el = document.getElementById(targetId);
  if (!el) return;
  var items = max ? list.slice(0, max) : list;
  el.innerHTML = items.map(function (p, i) { return productCardHTML(p, (i % 4) + 1); }).join("");
}
