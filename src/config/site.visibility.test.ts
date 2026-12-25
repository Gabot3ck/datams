import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { SHOW_TEAM_AND_OFFICE } from './site';
import { renderPage } from '../test/service-page';
import HomeEs from '../pages/index.astro';
import HomeEn from '../pages/en/index.astro';

const redirects = readFileSync(new URL('../../public/_redirects', import.meta.url), 'utf8');

// Nosotros y el bloque de la oficina se muestran o se ocultan juntos. Sirve con el interruptor en los dos estados.
describe(`Nosotros y oficina del Home (SHOW_TEAM_AND_OFFICE = ${SHOW_TEAM_AND_OFFICE})`, () => {
  it.each([
    [HomeEs, '/', '/nosotros'],
    [HomeEn, '/en/', '/en/about'],
  ] as const)('menú y video coinciden con el interruptor (%#)', async (page, path, about) => {
    const html = await renderPage(page, path);
    expect(html.includes(`href="${about}"`)).toBe(SHOW_TEAM_AND_OFFICE);
    expect(html.includes('<video')).toBe(SHOW_TEAM_AND_OFFICE);
  });
  it('las URLs redirigen a la home (302) solo mientras está oculto', () => {
    for (const line of [/^\/nosotros \/ +302$/m, /^\/nosotros\/ \/ +302$/m, /^\/en\/about \/en\/ +302$/m, /^\/en\/about\/ \/en\/ +302$/m]) {
      expect(line.test(redirects), String(line)).toBe(!SHOW_TEAM_AND_OFFICE);
    }
  });
});
