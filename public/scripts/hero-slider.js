(() => {
  const STATE = new WeakMap();

  // <990px (breakpoint lg del proyecto): los slides son una fila con scroll-snap
  // que se desliza con el dedo. >=990px: slides apilados con fundido.
  const SCROLL_MQ = "(max-width: 989.98px)";
  // Tras tocar el carrusel, el autoplay espera esto antes de seguir
  const RESUME_AFTER_TOUCH_MS = 8000;

  function setupHero(root) {
    const track = root.querySelector("[data-hero-track]");
    const slides = Array.from(root.querySelectorAll("[data-hero-slide]"));
    const panels = Array.from(root.querySelectorAll("[data-hero-panel]"));
    const dots = Array.from(root.querySelectorAll("[data-hero-dot]"));
    const prevBtn = root.querySelector("[data-hero-prev]");
    const nextBtn = root.querySelector("[data-hero-next]");

    if (!slides.length) return;

    // Limpieza de init previa (timers + listeners)
    const prevState = STATE.get(root);
    if (prevState) {
      if (prevState.timer) clearInterval(prevState.timer);
      if (prevState.resumeTimer) clearTimeout(prevState.resumeTimer);
      if (prevState.abort) prevState.abort.abort();
    }

    const reduceMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scrollMq = window.matchMedia(SCROLL_MQ);
    const isScrollMode = () => Boolean(track) && scrollMq.matches;

    const autoplay = root.getAttribute("data-autoplay") !== "false";
    const interval = Number(root.getAttribute("data-interval") || "6500");

    const abort = new AbortController();
    const signal = abort.signal;
    const state = {
      timer: null,
      resumeTimer: null,
      // Slide al que va un scroll programático (autoplay, puntos, teclado). Mientras
      // dura, el scroll no cambia el slide activo (evita saltos 3→2→1 al volver al 1).
      scrollTarget: null,
      index: 0,
      abort,
    };
    STATE.set(root, state);

    // Rebind seguro: clonar botones y dots para borrar listeners previos
    const safeRebind = (el) => {
      if (!el) return null;
      const clone = el.cloneNode(true);
      el.replaceWith(clone);
      return clone;
    };

    const prevSafe = safeRebind(prevBtn);
    const nextSafe = safeRebind(nextBtn);
    dots.forEach((d) => safeRebind(d));
    const dotsRef = Array.from(root.querySelectorAll("[data-hero-dot]"));

    // Clases de fundido (>=990px). En <990px las pisan max-lg:opacity-100! y
    // max-lg:pointer-events-auto!, así que se pueden mantener al día siempre.
    const paint = () => {
      slides.forEach((el, i) => {
        el.classList.toggle("opacity-100", i === state.index);
        el.classList.toggle("opacity-0", i !== state.index);
      });

      panels.forEach((el, i) => {
        el.classList.toggle("opacity-100", i === state.index);
        el.classList.toggle("opacity-0", i !== state.index);
        el.classList.toggle("pointer-events-none", i !== state.index);
      });

      dotsRef.forEach((el, i) => {
        el.setAttribute("aria-selected", i === state.index ? "true" : "false");
      });
    };

    const scrollToIndex = (i, smooth) => {
      if (!isScrollMode()) return;
      state.scrollTarget = smooth && !reduceMotion ? i : null;
      track.scrollTo({
        left: i * track.clientWidth,
        behavior: smooth && !reduceMotion ? "smooth" : "auto",
      });
    };

    // scroll=false cuando el cambio viene del propio dedo (el track ya está ahí)
    const setActive = (next, { scroll = true } = {}) => {
      state.index = (next + slides.length) % slides.length;
      paint();
      if (scroll) scrollToIndex(state.index, true);
    };

    const stop = () => {
      if (state.timer) clearInterval(state.timer);
      state.timer = null;
    };

    const start = () => {
      if (!autoplay || reduceMotion || slides.length <= 1) return;
      stop();
      // Sin loop al deslizar: el autoplay del último slide vuelve al primero
      state.timer = setInterval(() => {
        setActive(state.index + 1);
      }, Math.max(2000, interval));
    };

    const pauseForTouch = () => {
      stop();
      state.scrollTarget = null; // el dedo manda
      if (state.resumeTimer) clearTimeout(state.resumeTimer);
      state.resumeTimer = null;
    };

    const resumeAfterTouch = () => {
      if (state.resumeTimer) clearTimeout(state.resumeTimer);
      state.resumeTimer = setTimeout(() => {
        state.resumeTimer = null;
        start();
      }, RESUME_AFTER_TOUCH_MS);
    };

    // Reset visual fuerte (evita estados inconsistentes al volver con ClientRouter)
    paint();

    prevSafe?.addEventListener(
      "click",
      () => {
        setActive(state.index - 1);
        start();
      },
      { signal }
    );

    nextSafe?.addEventListener(
      "click",
      () => {
        setActive(state.index + 1);
        start();
      },
      { signal }
    );

    dotsRef.forEach((btn) => {
      btn.addEventListener(
        "click",
        () => {
          setActive(Number(btn.getAttribute("data-index") || "0"));
          start();
        },
        { signal }
      );
    });

    // Pausa al pasar el mouse (solo mouse: en touch, mouseenter queda pegado)
    root.addEventListener(
      "pointerenter",
      (e) => {
        if (e.pointerType === "mouse") stop();
      },
      { signal }
    );
    root.addEventListener(
      "pointerleave",
      (e) => {
        if (e.pointerType === "mouse") start();
      },
      { signal }
    );

    root.addEventListener(
      "keydown",
      (e) => {
        if (e.key === "ArrowLeft") {
          setActive(state.index - 1);
          start();
        }
        if (e.key === "ArrowRight") {
          setActive(state.index + 1);
          start();
        }
      },
      { signal }
    );

    if (track) {
      // El slide activo sigue al scroll (dedo, autoplay o foco de teclado en un CTA)
      const syncFromScroll = () => {
        const width = track.clientWidth || 1;
        const i = Math.min(slides.length - 1, Math.max(0, Math.round(track.scrollLeft / width)));
        if (i !== state.index) setActive(i, { scroll: false });
      };
      let frame = 0;
      track.addEventListener(
        "scroll",
        () => {
          if (!isScrollMode()) return;
          cancelAnimationFrame(frame);
          frame = requestAnimationFrame(() => {
            if (state.scrollTarget !== null) {
              const width = track.clientWidth || 1;
              if (Math.abs(track.scrollLeft - state.scrollTarget * width) < 2) state.scrollTarget = null;
              return;
            }
            syncFromScroll();
          });
        },
        { passive: true, signal }
      );
      // Respaldo: si un scroll programático se interrumpe, no queda bloqueado
      track.addEventListener(
        "scrollend",
        () => {
          if (!isScrollMode()) return;
          state.scrollTarget = null;
          syncFromScroll();
        },
        { signal }
      );

      track.addEventListener("touchstart", pauseForTouch, { passive: true, signal });
      track.addEventListener("touchend", resumeAfterTouch, { passive: true, signal });
      track.addEventListener("touchcancel", resumeAfterTouch, { passive: true, signal });

      // Al cruzar 990px: en mobile/tablet alinear el track al slide activo; en desktop, volver a 0
      scrollMq.addEventListener(
        "change",
        () => {
          if (isScrollMode()) scrollToIndex(state.index, false);
          else track.scrollLeft = 0;
        },
        { signal }
      );
    }

    // Importante: defer 1 frame para asegurar DOM ya pintado tras ClientRouter swap
    requestAnimationFrame(() => {
      setActive(0, { scroll: false });
      if (isScrollMode()) track.scrollLeft = 0;
      start();
    });
  }

  function initAllHeros() {
    document.querySelectorAll("[data-hero]").forEach((root) => setupHero(root));
  }

  //Con ClientRouter, usa solo page-load para evitar doble init
  document.addEventListener("astro:page-load", initAllHeros);

  // Fallback carga inicial sin ClientRouter
  if (document.readyState !== "loading") initAllHeros();
  else document.addEventListener("DOMContentLoaded", initAllHeros);
})();
