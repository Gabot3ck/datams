import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { mainOf, renderPage } from '../../test/service-page';
import { NO_CUBRE_DMV, NO_CUBRE_DMV_EN } from '../../data/dmv/shared';
import { content as permiso } from '../../data/dmv/permiso-conducir';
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
  it('88 y 93: el cliente presenta el trámite y, si quiere, lo acompañamos al DMV', async () => {
    for (const [page, path] of [[Registracion, '/dmv/registracion-vehiculo'], [Duplicado, '/dmv/duplicado-titulo'], [Formularios, '/dmv/formularios-dmv'], [Permiso, '/dmv/permiso-conducir']] as const) {
      expect(mainOf(await renderPage(page, path)), path).toMatch(/te acompañamos( al DMV)?/);
    }
    expect(mainOf(await renderPage(Registracion, '/dmv/registracion-vehiculo'))).toContain('Tú presentas la registración en el DMV');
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
