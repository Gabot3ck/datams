# Menú mobile estilo Auna — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reemplazar el menú mobile (<990px) del Navbar por un panel de pantalla completa con scroll propio y acordeón de 3 niveles como auna.org/pe.

**Architecture:** Todo en `src/components/Navbar.astro`: markup con `<details name>` nativos (acordeón exclusivo sin JS) + el `<script>` existente ampliado (bloqueo de scroll, Esc, cierre al tocar enlace, `top` del panel desde el header). Tests de texto sobre el fuente, como el resto de `Navbar.test.ts`, más verificación visual con Playwright.

**Tech Stack:** Astro 6, Tailwind 4 (breakpoint `lg` = 990px), Vitest.

**Spec:** `docs/superpowers/specs/2026-11-30-menu-mobile-design.md`

## Global Constraints

- No tocar el megamenú desktop (`MegaMenu.tsx`, `MegaMenuPanel.tsx`) ni la barra superior (idioma + "Llámanos").
- Touch targets ≥ 44px; WCAG 2.1 AA; tokens existentes (`text-brand`, `text-brand-light`, `bg-background-light`, `text-fluid-*`); no hardcodear hex.
- Bilingüe ES/EN con los datos actuales de `data[lang]`; `aria-*` en ambos idiomas.
- No commitear sin que el usuario lo pida.

## Review Focus

- Menú abierto + rotar a horizontal / pasar a ≥990px: el panel no debe quedar visible ni la página bloqueada → cerrar al cruzar `(min-width: 990px)`.
- Contenido más alto que la pantalla (categoría con 3 subcategorías abiertas a 320×568): el final ("Cómo llegar") debe alcanzarse con scroll dentro del panel.
- Tocar un enlace a la misma página (`/#…`) o con target `_blank`: el menú se cierra y el scroll de la página vuelve.
- Esc con el foco dentro del panel: cierra y el foco vuelve a la hamburguesa.
- Sin JS: los acordeones `<details>` siguen abriendo (el panel ya depende de JS para mostrarse; aceptado).

---

### Task 1: Panel de pantalla completa + acordeón de 3 niveles

**Files:**
- Modify: `src/components/Navbar.astro:666-790` (bloque `#mobile-menu`) y `:801-812` (script de la hamburguesa)
- Test: `src/components/Navbar.test.ts` (nuevo `describe('Navbar — menú mobile estilo Auna')`)

**Interfaces:**
- Produces: `#mobile-menu` (panel), `#mobile-menu-btn` (sin cambio de id), CSS var `--mobile-menu-top` en `#mobile-menu`.

- [ ] **Step 1: Tests que fallan** (texto sobre `src`):
  - `#mobile-menu` es fijo con scroll propio: `toMatch(/id="mobile-menu"[^>]*class="[^"]*fixed[^"]*overflow-y-auto/)` y usa `top-(--mobile-menu-top)`.
  - Acordeón exclusivo: `toContain('name="mobile-cat"')` y `toMatch(/name=\{`mobile-sub-\$\{/)`.
  - Muestra descripciones: dentro del bloque mobile aparece `{subItem.description}`.
  - Script: `toContain("document.documentElement.classList.toggle(\"overflow-hidden\"")`, `toContain('"Escape"')`, `toContain('matchMedia("(min-width: 990px)")')`.
  - Filas ≥44px: categorías con `min-h-16`, subcategorías y links con `min-h-11`.
- [ ] **Step 2:** `npx vitest run src/components/Navbar.test.ts` → FAIL en los nuevos.
- [ ] **Step 3: Markup.** `#mobile-menu`: `fixed inset-x-0 bottom-0 top-(--mobile-menu-top) z-40 overflow-y-auto overscroll-contain bg-white lg:hidden` (+ `hidden` inicial). Nivel 1 `<details name="mobile-cat">`: fila `min-h-16`, `text-fluid-md` semibold `text-neutral-dark`, chevron que rota y se pone `text-brand` al abrir, separador `border-b`. Nivel 2 dentro de `bg-background-light`: `<details name={`mobile-sub-${i}`}>` fila `min-h-11` `text-fluid-card`, ícono + que pasa a − (dos `<path>`, el vertical se oculta con `group-open/sub:hidden`). Nivel 3: cada servicio `<a>` con título `font-semibold text-neutral-dark` + `<span>` descripción `text-fluid-card text-neutral-grey`. Se conservan `allLink`, pilar y mini-links; links simples con `min-h-16`; CTA "Cómo llegar" al final.
- [ ] **Step 4: Script.** `openMenu()/closeMenu()`: al abrir fija `--mobile-menu-top` = `header.getBoundingClientRect().bottom` px, quita `hidden`, `overflow-hidden` en `<html>`, cambia íconos y `aria-expanded`. Cierra con: botón, `keydown` Escape (foco a `#mobile-menu-btn`), `click` en cualquier `a` del panel, y `change` de `matchMedia("(min-width: 990px)")` a true.
- [ ] **Step 5:** `npx vitest run` → todo verde; `npx astro check` → 0 errores.
- [ ] **Step 6: Verificación visual** (Playwright, `npm run dev`): 390×844 y 320×568 ES, abrir Taxes → Taxes Personales: se ve título + descripción, abrir ITIN cierra Taxes, scroll del panel llega a "Cómo llegar", la página de atrás no se mueve, Esc cierra. 768×1024: igual. 1280: menú mobile no visible. Revisar `/en/` también.
