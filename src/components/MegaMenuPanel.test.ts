import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const src = readFileSync(new URL('./MegaMenuPanel.tsx', import.meta.url), 'utf8');

describe('MegaMenuPanel — enlace "ver todo" por subcategoría', () => {
  it('renderiza activeSub.allLink en el pie del panel', () => {
    expect(src).toContain('activeSub.allLink &&');
    expect(src).toContain('href={activeSub.allLink.href}');
  });
});

describe('MegaMenuPanel — botón cerrar', () => {
  it('tiene botón X con etiqueta accesible ES/EN que llama a onClose', () => {
    expect(src).toContain('onClick={onClose}');
    expect(src).toContain("'Cerrar menú'");
    expect(src).toContain("'Close menu'");
    expect(src).toMatch(/size-11/); // área táctil 44px
  });
  it('MegaMenu devuelve el foco a la categoría al cerrar con la X', () => {
    const menu = readFileSync(new URL('./MegaMenu.tsx', import.meta.url), 'utf8');
    expect(menu).toMatch(/onClose=\{\(\) => \{\s*closePanel\(\);\s*btnRef\.current\?\.focus\(\);/);
  });
});
