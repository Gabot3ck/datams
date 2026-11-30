# Menú mobile estilo Auna — diseño corto

**Fecha:** 2026-11-30 · **Aprobado por el usuario:** sí ("ok probemos así")

## Por qué
El menú mobile (<990px) no funciona bien: vive dentro del header sticky y, con
una sección abierta, el header mide más que la pantalla (866px en 844px), así
que el final del menú (Contacto, "Cómo llegar") queda inalcanzable. Además usa
texto de 12px y filas por debajo de 44px. El usuario quiere el patrón del menú
mobile de auna.org/pe, inspiración original del sitio.

## Objetivos
- Panel de pantalla completa bajo el header, con scroll propio y la página
  bloqueada detrás (`overflow: hidden` en `<html>` mientras está abierto).
- 3 niveles como Auna: categoría (fila grande ~64px, chevron) → subcategorías
  sobre fondo gris con +/− → servicios con **título en negrita + descripción**
  (las `description` que ya existen en `Navbar.astro`).
- Acordeón exclusivo: abrir una categoría cierra las demás (atributo `name` de
  `<details>`, sin JS); lo mismo dentro de cada categoría para subcategorías.
- Al final: "Ver todos los servicios de X" / mini-links, links simples
  (Nosotros/Blog/Contacto) y botón "Cómo llegar".
- Cierre con la X, con Esc (foco vuelve a la hamburguesa) y al tocar un enlace.
- Touch targets ≥ 44px, tokens de diseño existentes (vino, `text-fluid-*`).

## No objetivos
- No tocar el megamenú desktop (≥990px) ni `MegaMenu.tsx`.
- El selector de idioma y el CTA de llamada se quedan en la barra superior.
- Sin imágenes del megamenú en mobile.

## Enfoques
1. **Astro + `<details>` nativo + script mínimo (elegido):** sigue el patrón
   actual, funciona sin JS para los acordeones, cero JS extra de React.
2. Componente React (`client:load`) con estado: más control de animaciones,
   pero suma JS en mobile y duplica lógica; descartado.
3. Drawer lateral: no es el patrón de Auna; descartado.

## Lo que queda al builder
Alturas exactas, animación del chevron/+−, posición del panel calculada con
la altura real del header (`top` = bottom del header vía CSS var actualizada
en JS al abrir).
