import { describe, expect, it } from 'vitest';
import { describeEnServicePages } from '../../../test/service-page-en';
import { DMV_NOTICE_EN, NO_CUBRE_DMV_EN, expectProcessSteps, mainOf, renderPage } from '../../../test/service-page';

import Pillar from './index.astro';
import EsPillar from '../../dmv/index.astro';
import { content as cPillar } from '../../../data/dmv/index';

import Appointments from './dmv-appointments.astro';
import EsAppointments from '../../dmv/citas-dmv.astro';
import { content as cAppointments } from '../../../data/dmv/citas-dmv';

import Forms from './dmv-forms.astro';
import EsForms from '../../dmv/formularios-dmv.astro';
import { content as cForms } from '../../../data/dmv/formularios-dmv';

import Registration from './vehicle-registration.astro';
import EsRegistration from '../../dmv/registracion-vehiculo.astro';
import { content as cRegistration } from '../../../data/dmv/registracion-vehiculo';

import Duplicate from './title-duplicate.astro';
import EsDuplicate from '../../dmv/duplicado-titulo.astro';
import { content as cDuplicate } from '../../../data/dmv/duplicado-titulo';

import Permit from './drivers-permit.astro';
import EsPermit from '../../dmv/permiso-conducir.astro';
import { content as cPermit } from '../../../data/dmv/permiso-conducir';

import Translations from './dmv-translations.astro';
import EsTranslations from '../../dmv/traducciones-dmv.astro';
import { content as cTranslations } from '../../../data/dmv/traducciones-dmv';

// Hijas aún sin construir: ya no queda ninguna.
const PENDING: string[] = [];

describeEnServicePages([
  { es: '/dmv/', en: '/en/dmv/', page: Pillar, esPage: EsPillar, content: cPillar, pillar: true },
  { es: '/dmv/citas-dmv', en: '/en/dmv/dmv-appointments', page: Appointments, esPage: EsAppointments, content: cAppointments },
  { es: '/dmv/formularios-dmv', en: '/en/dmv/dmv-forms', page: Forms, esPage: EsForms, content: cForms },
  { es: '/dmv/registracion-vehiculo', en: '/en/dmv/vehicle-registration', page: Registration, esPage: EsRegistration, content: cRegistration },
  { es: '/dmv/duplicado-titulo', en: '/en/dmv/title-duplicate', page: Duplicate, esPage: EsDuplicate, content: cDuplicate },
  { es: '/dmv/permiso-conducir', en: '/en/dmv/drivers-permit', page: Permit, esPage: EsPermit, content: cPermit },
  { es: '/dmv/traducciones-dmv', en: '/en/dmv/dmv-translations', page: Translations, esPage: EsTranslations, content: cTranslations },
], '/en/dmv/', { noCubreTexts: NO_CUBRE_DMV_EN, pillarNoCubreTitle: "What's not covered", pendingEnHrefs: PENDING });

const HIJAS_EN = [
  '/en/dmv/dmv-appointments',
  '/en/dmv/dmv-forms',
  '/en/dmv/vehicle-registration',
  '/en/dmv/title-duplicate',
  '/en/dmv/drivers-permit',
  '/en/dmv/dmv-translations',
];

describe('/en/dmv/ (pilar)', () => {
  const render = () => renderPage(Pillar, '/en/dmv/');

  it('muestra los 3 pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Visit our office', 'We confirm your transaction and your documents', 'We prepare with you and you go to the DMV ready']);
  });
  it('lleva el aviso NRS 482.160 y noindex', async () => {
    const html = await render();
    expect(html).toContain(DMV_NOTICE_EN);
    expect(html).toContain('<meta name="robots" content="noindex,follow">');
  });
  it('no sugiere acceso especial al DMV', async () => {
    expect(mainOf(await render())).not.toMatch(/we book|\bpriority\b|special access|partner(ed)? with the DMV/i);
  });
  it('emite ItemList y enlaza a las 6 hijas EN dentro de <main>', async () => {
    const html = await render();
    expect(html).toContain('"@type":"ItemList"');
    const main = mainOf(html);
    for (const p of HIJAS_EN) expect(main).toContain(`href="${p}"`);
  });
});

describe('/en/dmv/dmv-appointments', () => {
  const render = () => renderPage(Appointments, '/en/dmv/dmv-appointments');

  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Visit our office', 'We review your transaction and your documents', 'You get your appointment on the DMV site', 'You go to your appointment ready']);
  });
  it('lleva el aviso NRS 482.160 y noindex', async () => {
    const html = await render();
    expect(html).toContain(DMV_NOTICE_EN);
    expect(html).toContain('<meta name="robots" content="noindex,follow">');
  });
  it('no sugiere acceso especial al DMV', async () => {
    expect(mainOf(await render())).not.toMatch(/we book|\bpriority\b|special access|partner(ed)? with the DMV/i);
  });
  it('dice que la cita es free y que we charge for la ayuda', async () => {
    const main = mainOf(await render());
    expect(main).toContain('free');
    expect(main).toContain('charge for');
  });
  it('enlaza a formularios, traducciones, permisos y registración dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/en/dmv/dmv-forms', '/en/dmv/dmv-translations', '/en/dmv/drivers-permit', '/en/dmv/vehicle-registration']) expect(main).toContain('href="' + p + '"');
  });
});

describe('/en/dmv/dmv-forms', () => {
  const render = () => renderPage(Forms, '/en/dmv/dmv-forms');

  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Come in with your documents', 'We find your form', 'We fill it out with your information', 'You review, sign and go to the DMV']);
  });
  it('lleva el aviso NRS 482.160 y noindex', async () => {
    const html = await render();
    expect(html).toContain(DMV_NOTICE_EN);
    expect(html).toContain('<meta name="robots" content="noindex,follow">');
  });
  it('no sugiere acceso especial al DMV', async () => {
    expect(mainOf(await render())).not.toMatch(/we book|\bpriority\b|special access|partner(ed)? with the DMV/i);
  });
  it('enlaza a citas, registración y duplicado dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/en/dmv/dmv-appointments', '/en/dmv/vehicle-registration', '/en/dmv/title-duplicate']) expect(main).toContain('href="' + p + '"');
  });
});

describe('/en/dmv/vehicle-registration', () => {
  const render = () => renderPage(Registration, '/en/dmv/vehicle-registration');

  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Come in with your documents', 'We check what is missing', 'We prepare your registration', 'You review, sign and go to the DMV']);
  });
  it('lleva el aviso NRS 482.160 y noindex', async () => {
    const html = await render();
    expect(html).toContain(DMV_NOTICE_EN);
    expect(html).toContain('<meta name="robots" content="noindex,follow">');
  });
  it('no sugiere acceso especial al DMV', async () => {
    expect(mainOf(await render())).not.toMatch(/we book|\bpriority\b|special access|partner(ed)? with the DMV/i);
  });
  it('no promete que we register your vehicle', async () => {
    expect(mainOf(await render())).not.toMatch(/we register your vehicle/i);
  });
  it('enlaza a formularios, duplicado y citas dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/en/dmv/dmv-forms', '/en/dmv/title-duplicate', '/en/dmv/dmv-appointments']) expect(main).toContain('href="' + p + '"');
  });
});

describe('/en/dmv/title-duplicate', () => {
  const render = () => renderPage(Duplicate, '/en/dmv/title-duplicate');

  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Come in with your details', 'We confirm who signs', 'We prepare the application', 'You sign and file']);
  });
  it('lleva el aviso NRS 482.160 y noindex', async () => {
    const html = await render();
    expect(html).toContain(DMV_NOTICE_EN);
    expect(html).toContain('<meta name="robots" content="noindex,follow">');
  });
  it('no sugiere acceso especial al DMV', async () => {
    expect(mainOf(await render())).not.toMatch(/we book|\bpriority\b|special access|partner(ed)? with the DMV/i);
  });
  it('no compite con mobile home y el H1 dice vehicle y trailer', async () => {
    const html = await render();
    expect(mainOf(html)).not.toMatch(/mobile home/i);
    const h1 = /<h1[^>]*>([\s\S]*?)<\/h1>/.exec(html)![1];
    expect(h1).toMatch(/vehicle/i);
    expect(h1).toMatch(/trailer/i);
  });
  it('enlaza a registración, formularios y citas dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/en/dmv/vehicle-registration', '/en/dmv/dmv-forms', '/en/dmv/dmv-appointments']) expect(main).toContain('href="' + p + '"');
  });
});

describe('/en/dmv/drivers-permit', () => {
  const render = () => renderPage(Permit, '/en/dmv/drivers-permit');

  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Come in early', 'We review your case and your documents', 'We prepare your application and your appointment', 'You go to the DMV ready']);
  });
  it('lleva el aviso NRS 482.160 y noindex', async () => {
    const html = await render();
    expect(html).toContain(DMV_NOTICE_EN);
    expect(html).toContain('<meta name="robots" content="noindex,follow">');
  });
  it('no sugiere acceso especial al DMV', async () => {
    expect(mainOf(await render())).not.toMatch(/we book|\bpriority\b|special access|partner(ed)? with the DMV/i);
  });
  it('dice 60 days y no dice renew 3 months', async () => {
    const main = mainOf(await render());
    expect(main).toContain('60 days');
    expect(main).not.toMatch(/renew 3 months/i);
  });
  it('enlaza a formularios, citas y traducciones dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/en/dmv/dmv-forms', '/en/dmv/dmv-appointments', '/en/dmv/dmv-translations']) expect(main).toContain('href="' + p + '"');
  });
});

describe('/en/dmv/dmv-translations', () => {
  const render = () => renderPage(Translations, '/en/dmv/dmv-translations');

  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Come in with a copy of your document', 'We confirm what the DMV asks for', 'We tell you who translates', 'You review the translation and go to the DMV']);
  });
  it('lleva el aviso NRS 482.160 y noindex', async () => {
    const html = await render();
    expect(html).toContain(DMV_NOTICE_EN);
    expect(html).toContain('<meta name="robots" content="noindex,follow">');
  });
  it('no sugiere acceso especial al DMV', async () => {
    expect(mainOf(await render())).not.toMatch(/we book|\bpriority\b|special access|partner(ed)? with the DMV/i);
  });
  it('no promete certified/official translation ni DMV-approved', async () => {
    expect(mainOf(await render())).not.toMatch(/certified translation|official translation|DMV-approved/i);
  });
  it('enlaza a formularios y citas dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/en/dmv/dmv-forms', '/en/dmv/dmv-appointments']) expect(main).toContain('href="' + p + '"');
  });
});
