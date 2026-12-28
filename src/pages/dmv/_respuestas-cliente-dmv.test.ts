import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { mainOf, renderPage } from '../../test/service-page';
import { NO_CUBRE_DMV, NO_CUBRE_DMV_EN } from '../../data/dmv/shared';
import { content as citas } from '../../data/dmv/citas-dmv';
import { content as duplicado } from '../../data/dmv/duplicado-titulo';
import { content as formularios } from '../../data/dmv/formularios-dmv';
import { content as pilar } from '../../data/dmv/index';
import { content as permiso } from '../../data/dmv/permiso-conducir';
import { content as registracion } from '../../data/dmv/registracion-vehiculo';
import Citas from './citas-dmv.astro';
import Formularios from './formularios-dmv.astro';
import Registracion from './registracion-vehiculo.astro';
import Duplicado from './duplicado-titulo.astro';
import Permiso from './permiso-conducir.astro';

// Respuestas del cliente sobre DMV (2026-12-15, DECISIONES §3.17).
const navbar = readFileSync(new URL('../../components/Navbar.astro', import.meta.url), 'utf8');
const home = readFileSync(new URL('../../components/ServicesSection.astro', import.meta.url), 'utf8');
const redirects = readFileSync(new URL('../../../public/_redirects', import.meta.url), 'utf8');

describe('DMV: respuestas del cliente (2026-12-15)', () => {
  it('87: no vendemos citas; la sacamos contigo, a tu nombre y sin costo (ES y EN)', () => {
    expect(NO_CUBRE_DMV[2]).toContain('No vendemos citas del DMV');
    expect(NO_CUBRE_DMV[2]).toContain('la sacamos contigo en dmv.nv.gov, sin costo');
    expect(NO_CUBRE_DMV_EN[2]).toContain('we get it with you at dmv.nv.gov, at no cost');
  });
  it('87: la página de citas dice que no cobramos por sacar la cita', async () => {
    expect(mainOf(await renderPage(Citas, '/dmv/citas-dmv'))).toContain('no te cobramos por sacarla');
  });
  it('89: Traducciones DMV se borró del menú y redirige al pilar con 301', () => {
    expect(navbar).not.toMatch(/traducciones-dmv|dmv-translations/);
    expect(redirects).toMatch(/^\/dmv\/traducciones-dmv \/dmv\/ +301$/m);
    expect(redirects).toMatch(/^\/en\/dmv\/dmv-translations \/en\/dmv\/ +301$/m);
  });
  it('89: ninguna página del DMV enlaza a la página borrada ni promete traducir', async () => {
    for (const [page, path] of [[Citas, '/dmv/citas-dmv'], [Permiso, '/dmv/permiso-conducir'], [Formularios, '/dmv/formularios-dmv']] as const) {
      const main = mainOf(await renderPage(page, path));
      expect(main, path).not.toContain('traducciones-dmv');
      expect(main, path).not.toMatch(/traducimos|traducciones certificadas/i);
    }
  });
  it('96: menú de registración y tarjeta del Home sin "registramos" ni "traducciones certificadas"', () => {
    expect(navbar).toContain('Te ayudamos a preparar tu registración');
    expect(navbar).toContain('We help you prepare your registration');
    expect(navbar).not.toMatch(/Registramos tu vehículo|We register your vehicle/);
    expect(home).toContain('ayuda con tu cita, formularios, registración de vehículo, licencia de conducir y duplicado de título');
    expect(home).not.toMatch(/traducciones certificadas|certified translations|placas|license plates/i);
  });
  it('142: nadie ofrece acompañar al DMV, en ES y EN (2026-12-24, reemplaza la 93)', async () => {
    for (const c of [citas, duplicado, formularios, pilar, permiso, registracion]) {
      expect(JSON.stringify(c.es)).not.toMatch(/si quieres, te acompañamos/i);
      expect(JSON.stringify(c.en)).not.toMatch(/if you want, we go with you/i);
    }
    for (const c of [permiso, registracion]) {
      expect(c.es.faq.items.find((i) => i.q === '¿Me acompañan al DMV?')?.a).toMatch(/^No\./);
      expect(c.en.faq.items.find((i) => i.q === 'Do you go with me to the DMV?')?.a).toMatch(/^No\./);
    }
    expect(mainOf(await renderPage(Duplicado, '/dmv/duplicado-titulo'))).toContain('Tú presentas la solicitud en el DMV');
    expect(mainOf(await renderPage(Registracion, '/dmv/registracion-vehiculo'))).toContain('Tú presentas la registración en el DMV');
  });
  it('142: registración ayuda con los formularios de la renovación anual (ES y EN)', () => {
    expect(registracion.es.faq.items.find((i) => i.q === '¿Ayudan con la renovación anual?')?.a).toMatch(/^Sí, llenamos los formularios/);
    expect(registracion.en.faq.items.find((i) => i.q === 'Do you help with the annual renewal?')?.a).toMatch(/^Yes, we fill out the forms/);
  });
  it('23: la licencia se renueva desde 60 días antes, sin "3 meses" (ES y EN)', () => {
    expect(JSON.stringify(permiso.es)).toContain('Desde 60 días antes del vencimiento.');
    expect(JSON.stringify(permiso.es)).not.toContain('3 meses');
    expect(JSON.stringify(permiso.en)).not.toContain('3 months');
  });
  it('91: la DAC se puede sacar sin papeles, sin asesoría migratoria (ES y EN)', () => {
    const es = permiso.es.faq.items.find((i) => i.q === '¿Puedo sacar la licencia sin papeles?');
    const en = permiso.en.faq.items.find((i) => i.q === 'Can I get a license without papers?');
    expect(es?.a).toContain('el DMV no pide tu estatus migratorio');
    expect(es?.a).toContain('No damos asesoría migratoria');
    expect(en?.a).toContain('We do not give immigration advice');
  });
  it('94: formularios suma cambio de dirección y aviso de venta', async () => {
    expect(mainOf(await renderPage(Formularios, '/dmv/formularios-dmv'))).toContain('cambio de dirección o el aviso de venta de tu vehículo');
  });
  it('D13: la exención de emisiones no afirma "primeros ciclos" sin fuente del DMV', async () => {
    expect(mainOf(await renderPage(Registracion, '/dmv/registracion-vehiculo'))).not.toMatch(/primeros ciclos/);
  });
});
