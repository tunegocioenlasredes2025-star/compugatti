/* =====================================================================
   COMPUGATTI — Ficha de producto (PDP). Lee ?id= y renderiza.
   Una sola plantilla sirve para todo el catálogo (escalable).
   ===================================================================== */
(function () {
  function getId() {
    return new URLSearchParams(window.location.search).get("id");
  }

  function injectJsonLd(p) {
    var data = {
      "@context": "https://schema.org/",
      "@type": "Product",
      "name": p.name,
      "image": [window.location.origin + "/" + p.image],
      "description": p.short,
      "brand": { "@type": "Brand", "name": p.brand || "Compugatti" },
      "category": getCategoryName(p.category),
      "offers": {
        "@type": "Offer",
        "availability": "https://schema.org/InStock",
        "priceCurrency": "ARS",
        "url": window.location.href,
        "seller": { "@type": "Organization", "name": "Compugatti Informática" }
      }
    };
    var s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(data);
    document.head.appendChild(s);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var id = getId();
    var p = id ? getProductById(id) : null;
    var root = document.getElementById("pdpRoot");
    var bc = document.getElementById("breadcrumb");

    if (!p) {
      document.title = "Producto no encontrado — Compugatti Informática";
      root.innerHTML =
        '<div class="empty-state" style="grid-column:1/-1">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>' +
        '<h3>No encontramos ese producto</h3>' +
        '<p>Puede que ya no esté disponible. Mirá todo nuestro catálogo.</p>' +
        '<a href="catalogo.html" class="btn btn-blue" style="margin-top:18px">Ir al catálogo</a>' +
        '</div>';
      return;
    }

    // SEO dinámico
    document.title = p.name + " — Compugatti Informática";
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", p.short);
    var ogt = document.querySelector('meta[property="og:title"]');
    if (ogt) ogt.setAttribute("content", p.name + " — Compugatti Informática");
    var ogd = document.querySelector('meta[property="og:image"]');
    if (ogd) ogd.setAttribute("content", p.image);
    injectJsonLd(p);

    // Breadcrumb
    if (bc) {
      var arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>';
      bc.innerHTML =
        '<a href="index.html">Inicio</a>' + arrow +
        '<a href="catalogo.html">Catálogo</a>' + arrow +
        '<a href="catalogo.html?cat=' + p.category + '">' + getCategoryName(p.category) + '</a>' + arrow +
        '<span>' + p.name + '</span>';
    }

    // Specs rows
    var specRows = (p.specs || []).map(function (s) {
      return '<tr><td>' + s[0] + '</td><td>' + s[1] + '</td></tr>';
    }).join("");

    var waMsg = encodeURIComponent("Hola Compugatti! 👋 Quiero consultar por: " + p.name + ". ¿Precio y disponibilidad?");

    root.innerHTML =
      '<div class="pdp-gallery reveal">' +
        '<img src="' + p.image + '" alt="' + p.name + '">' +
      '</div>' +
      '<div class="pdp-info reveal" data-delay="1">' +
        '<div class="product-brand">' + (p.brand || "") + '</div>' +
        '<h1>' + p.name + '</h1>' +
        '<div class="pdp-meta">' +
          '<span class="tag">' + getCategoryName(p.category) + '</span>' +
          (p.featured ? '<span class="tag" style="background:rgba(166,200,79,.18);color:#8fb23a">★ Destacado</span>' : '') +
        '</div>' +
        '<p class="pdp-desc">' + p.description + '</p>' +
        '<div class="pdp-price-box">' +
          '<div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div>' +
          '<div><b>Consultá precio y disponibilidad</b><span>Te respondemos al instante por WhatsApp con el mejor precio.</span></div>' +
        '</div>' +
        '<div class="pdp-actions">' +
          '<button class="btn btn-add btn-lg" id="pdpAdd"><span>+ Agregar al presupuesto</span></button>' +
          '<a class="btn btn-wa btn-lg" href="https://wa.me/' + COMPANY.phoneRaw + '?text=' + waMsg + '" target="_blank" rel="noopener">' +
            ICON.whatsapp + 'Consultar por WhatsApp</a>' +
        '</div>' +
        (specRows ? '<div class="specs"><h3>Especificaciones técnicas</h3><table><tbody>' + specRows + '</tbody></table></div>' : '') +
      '</div>';

    document.getElementById("pdpAdd").addEventListener("click", function () {
      addToCart(p.id, 1, true);
    });

    // Relacionados
    var related = PRODUCTS.filter(function (x) {
      return x.category === p.category && x.id !== p.id;
    });
    if (related.length < 4) {
      PRODUCTS.forEach(function (x) {
        if (x.id !== p.id && related.indexOf(x) === -1 && related.length < 4) related.push(x);
      });
    }
    related = related.slice(0, 4);
    var relSection = document.getElementById("relatedSection");
    if (relSection && related.length) {
      renderProductGrid("relatedGrid", related);
    } else if (relSection) {
      relSection.style.display = "none";
    }

    initReveal();
  });
})();
