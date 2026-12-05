// Transición entre páginas (View Transitions nativas, sin router).
// El fundido general lo activa `@view-transition` en global.css; este script
// solo hace que la foto de una tarjeta [data-vt-card] "crezca" hasta el hero
// [data-vt-hero] de la página a la que lleva, y al volver atrás, al revés.
//
// Solo se nombra un par de imágenes por navegación: si todas las tarjetas
// tuvieran nombre fijo, las que existen en las dos páginas cruzarían la pantalla.
// Si el navegador no soporta pageswap/pagereveal, queda el fundido simple.
(function () {
  if (!("onpageswap" in window)) return;
  var NAME = "service-hero";
  var KEY = "vt-card";

  function norm(url) {
    try {
      return new URL(url, location.href).pathname.replace(/\/+$/, "") || "/";
    } catch (e) {
      return "";
    }
  }
  function cardImgFor(path) {
    var cards = document.querySelectorAll("a[data-vt-card]");
    for (var i = 0; i < cards.length; i++) {
      if (norm(cards[i].href) === path) return cards[i].querySelector("img");
    }
    return null;
  }
  function heroImg() {
    return document.querySelector("img[data-vt-hero]");
  }
  function name(el, finished) {
    if (!el) return;
    el.style.viewTransitionName = NAME;
    finished.finally(function () {
      el.style.viewTransitionName = "";
    });
  }

  // Página que se va.
  window.addEventListener("pageswap", function (e) {
    if (!e.viewTransition || !e.activation || !e.activation.entry) return;
    var to = norm(e.activation.entry.url);
    var back = e.activation.navigationType === "traverse";
    var card = back ? null : cardImgFor(to);
    if (card) {
      // Tarjeta → hero de la página nueva.
      sessionStorage.setItem(KEY, JSON.stringify({ dir: "fwd", to: to }));
      name(card, e.viewTransition.finished);
    } else if (back && heroImg()) {
      // Atrás: el hero vuelve a la tarjeta de la página anterior.
      sessionStorage.setItem(KEY, JSON.stringify({ dir: "back", from: norm(location.href) }));
      name(heroImg(), e.viewTransition.finished);
    } else {
      sessionStorage.removeItem(KEY);
    }
  });

  // Página que llega.
  window.addEventListener("pagereveal", function (e) {
    var raw = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    if (!e.viewTransition || !raw) return;
    var data;
    try {
      data = JSON.parse(raw);
    } catch (err) {
      return;
    }
    if (data.dir === "fwd" && data.to === norm(location.href)) {
      name(heroImg(), e.viewTransition.finished);
    } else if (data.dir === "back") {
      name(cardImgFor(data.from), e.viewTransition.finished);
    }
  });
})();
