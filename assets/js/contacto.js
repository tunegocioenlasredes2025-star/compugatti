/* =====================================================================
   COMPUGATTI — Validación de formularios (contacto / presupuesto)
   Sin backend: arma un mensaje y abre WhatsApp. Sanitiza y valida.
   ===================================================================== */
(function () {
  function sanitize(v) {
    return String(v == null ? "" : v).replace(/[<>]/g, "").trim();
  }
  function setError(field, on) {
    field.classList.toggle("invalid", on);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("contactForm");
    if (!form) return;

    // Prefill asunto si viene ?asunto=
    var asunto = new URLSearchParams(window.location.search).get("asunto");
    if (asunto) {
      var sel = form.querySelector('[name="asunto"]');
      if (sel) {
        for (var i = 0; i < sel.options.length; i++) {
          if (sel.options[i].value === asunto) { sel.selectedIndex = i; break; }
        }
      }
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      var fields = form.querySelectorAll(".field");

      var nombre = form.querySelector('[name="nombre"]');
      var tel = form.querySelector('[name="telefono"]');
      var email = form.querySelector('[name="email"]');
      var mensaje = form.querySelector('[name="mensaje"]');

      fields.forEach(function (f) { setError(f, false); });

      if (!sanitize(nombre.value)) { setError(nombre.closest(".field"), true); ok = false; }
      if (!sanitize(tel.value).match(/[0-9]{6,}/)) { setError(tel.closest(".field"), true); ok = false; }
      if (email.value && !sanitize(email.value).match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)) {
        setError(email.closest(".field"), true); ok = false;
      }
      if (!sanitize(mensaje.value)) { setError(mensaje.closest(".field"), true); ok = false; }

      if (!ok) {
        var firstInvalid = form.querySelector(".field.invalid");
        if (firstInvalid) firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      var asuntoVal = sanitize(form.querySelector('[name="asunto"]').value);
      var lines = [
        "Hola Compugatti! 👋 Te escribo desde la web.",
        "",
        "Nombre: " + sanitize(nombre.value),
        "Teléfono: " + sanitize(tel.value),
        email.value ? "Email: " + sanitize(email.value) : null,
        asuntoVal ? "Asunto: " + asuntoVal : null,
        "",
        "Mensaje: " + sanitize(mensaje.value)
      ].filter(Boolean);

      var url = "https://wa.me/" + COMPANY.phoneRaw + "?text=" + encodeURIComponent(lines.join("\n"));

      var success = document.getElementById("formSuccess");
      if (success) {
        success.classList.add("show");
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      window.open(url, "_blank", "noopener");
      form.reset();
    });
  });
})();
