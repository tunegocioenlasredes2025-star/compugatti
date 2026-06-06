/* =====================================================================
   COMPUGATTI — Lógica del catálogo: filtros, buscador, orden
   Escala a cientos/miles de productos sin tocar la arquitectura.
   ===================================================================== */
(function () {
  var state = { cat: "all", q: "", sort: "featured" };

  function getParam(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  function buildFilters() {
    var host = document.getElementById("filterCats");
    if (!host) return;
    var total = PRODUCTS.length;
    var html =
      '<button class="filter-chip" data-cat="all">' +
        '<span>Todos los productos</span><span class="n">' + total + '</span></button>';
    CATEGORIES.forEach(function (c) {
      var n = countByCategory(c.id);
      html +=
        '<button class="filter-chip" data-cat="' + c.id + '">' +
          '<span>' + c.name + '</span><span class="n">' + n + '</span></button>';
    });
    host.innerHTML = html;
    host.querySelectorAll(".filter-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        state.cat = chip.getAttribute("data-cat");
        syncURL();
        render();
        closeMobileFilters();
      });
    });
  }

  function syncURL() {
    var url = new URL(window.location);
    if (state.cat && state.cat !== "all") url.searchParams.set("cat", state.cat);
    else url.searchParams.delete("cat");
    history.replaceState(null, "", url);
  }

  function matches(p) {
    if (state.cat !== "all" && p.category !== state.cat) return false;
    if (state.q) {
      var hay = (p.name + " " + p.brand + " " + p.short + " " + (p.tags || []).join(" ") + " " + getCategoryName(p.category)).toLowerCase();
      var terms = state.q.toLowerCase().split(/\s+/).filter(Boolean);
      return terms.every(function (t) { return hay.indexOf(t) !== -1; });
    }
    return true;
  }

  function sortList(list) {
    var l = list.slice();
    if (state.sort === "featured") {
      l.sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0); });
    } else if (state.sort === "az") {
      l.sort(function (a, b) { return a.name.localeCompare(b.name, "es"); });
    } else if (state.sort === "za") {
      l.sort(function (a, b) { return b.name.localeCompare(a.name, "es"); });
    } else if (state.sort === "cat") {
      l.sort(function (a, b) { return getCategoryName(a.category).localeCompare(getCategoryName(b.category), "es"); });
    }
    return l;
  }

  function render() {
    // active chip
    document.querySelectorAll(".filter-chip").forEach(function (c) {
      c.classList.toggle("active", c.getAttribute("data-cat") === state.cat);
    });

    var list = sortList(PRODUCTS.filter(matches));
    var grid = document.getElementById("catalogGrid");
    var count = document.getElementById("resultsCount");
    var title = document.getElementById("catTitle");

    if (title) {
      title.textContent = state.cat === "all" ? "Todos los productos" : getCategoryName(state.cat);
    }
    if (count) {
      count.innerHTML = "<b>" + list.length + "</b> producto" + (list.length === 1 ? "" : "s") +
        (state.q ? ' para “' + state.q + '”' : "");
    }

    if (list.length === 0) {
      grid.className = "";
      grid.innerHTML =
        '<div class="empty-state">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>' +
        '<h3>No encontramos productos</h3>' +
        '<p>Probá con otra categoría o término. ¿Buscás algo puntual? Escribinos por WhatsApp y lo conseguimos.</p>' +
        '<a href="https://wa.me/' + COMPANY.phoneRaw + '" target="_blank" rel="noopener" class="btn btn-wa" style="margin-top:18px">Consultar por WhatsApp</a>' +
        '</div>';
      return;
    }
    grid.className = "products-grid";
    grid.innerHTML = list.map(function (p, i) { return productCardHTML(p, (i % 4) + 1); }).join("");
    initReveal();
  }

  function closeMobileFilters() {
    var f = document.getElementById("filters");
    if (f) f.classList.remove("open");
    var ov = document.getElementById("overlay");
    if (ov && !document.getElementById("cartDrawer").classList.contains("open")) ov.classList.remove("open");
  }

  document.addEventListener("DOMContentLoaded", function () {
    var initCat = getParam("cat");
    if (initCat && getCategoryById(initCat)) state.cat = initCat;
    var initQ = getParam("q");
    if (initQ) state.q = initQ;

    buildFilters();

    var search = document.getElementById("searchInput");
    if (search) {
      if (state.q) search.value = state.q;
      search.addEventListener("input", function () { state.q = search.value.trim(); render(); });
    }
    var sort = document.getElementById("sortSelect");
    if (sort) sort.addEventListener("change", function () { state.sort = sort.value; render(); });

    // Mobile filter toggle
    var toggle = document.getElementById("filterToggle");
    var filters = document.getElementById("filters");
    if (toggle && filters) {
      toggle.addEventListener("click", function () {
        filters.classList.add("open");
        document.getElementById("overlay").classList.add("open");
      });
    }

    render();
  });
})();
