import { describe, expect, it } from 'vitest';
import { describeEnServicePages } from '../../../test/service-page-en';
import { NO_CUBRE_OTROS_EN, expectProcessSteps, mainOf, renderPage } from '../../../test/service-page';

import Pillar from './index.astro';
import Tickets from './traffic-tickets.astro';
import Jobs from './job-applications.astro';
import EsJobs from '../../otros/aplicacion-empleo.astro';
import { content as cJobs } from '../../../data/otros/aplicacion-empleo';
import Unemp from './unemployment.astro';
import EsUnemp from '../../otros/desempleo.astro';
import { content as cUnemp } from '../../../data/otros/desempleo';
import Birth from './birth-certificate-copy.astro';
import EsBirth from '../../otros/duplicado-actas.astro';
import { content as cBirth } from '../../../data/otros/duplicado-actas';
import Citas from './appointment-help.astro';
import EsCitas from '../../otros/ayuda-citas.astro';
import { content as cCitas } from '../../../data/otros/ayuda-citas';
import EsTickets from '../../otros/tickets-transito.astro';
import { content as cTickets } from '../../../data/otros/tickets-transito';
import Copies from './copies-printing-fax.astro';
import EsCopies from '../../otros/copias-impresiones-fax.astro';
import { content as cCopies } from '../../../data/otros/copias-impresiones-fax';
import EsPillar from '../../otros/index.astro';
import { content as cPillar } from '../../../data/otros/index';

// Hijas aún sin construir (hrefs EN); cada hija quita la suya al crearse.
const PENDING: string[] = [];

describeEnServicePages([
  { es: '/otros/', en: '/en/other/', page: Pillar, esPage: EsPillar, content: cPillar, pillar: true },
  { es: '/otros/tickets-transito', en: '/en/other/traffic-tickets', page: Tickets, esPage: EsTickets, content: cTickets },
  { es: '/otros/aplicacion-empleo', en: '/en/other/job-applications', page: Jobs, esPage: EsJobs, content: cJobs },
  { es: '/otros/desempleo', en: '/en/other/unemployment', page: Unemp, esPage: EsUnemp, content: cUnemp },
  { es: '/otros/duplicado-actas', en: '/en/other/birth-certificate-copy', page: Birth, esPage: EsBirth, content: cBirth },
  { es: '/otros/ayuda-citas', en: '/en/other/appointment-help', page: Citas, esPage: EsCitas, content: cCitas },
  { es: '/otros/copias-impresiones-fax', en: '/en/other/copies-printing-fax', page: Copies, esPage: EsCopies, content: cCopies },
], '/en/other/', { noCubreTexts: NO_CUBRE_OTROS_EN, pillarNoCubreTitle: "What's not covered", pendingEnHrefs: PENDING });

const HIJAS_EN = [
  '/en/other/traffic-tickets',
  '/en/other/job-applications',
  '/en/other/unemployment',
  '/en/other/birth-certificate-copy',
  '/en/other/appointment-help',
  '/en/other/copies-printing-fax',
];

describe('/en/other/ (pilar)', () => {
  const render = () => renderPage(Pillar, '/en/other/');

  it('muestra los 3 pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Visit our office', 'Tell us what you need', 'We prepare it with you']);
  });
  it('es indexable', async () => {
    expect(await render()).not.toMatch(/noindex/);
  });
  it('emite ItemList y enlaza a las 6 hijas EN dentro de <main>', async () => {
    const html = await render();
    expect(html).toContain('"@type":"ItemList"');
    const main = mainOf(html);
    for (const p of HIJAS_EN) expect(main).toContain(`href="${p}"`);
  });
});

describe('/en/other/traffic-tickets', () => {
  const render = () => renderPage(Tickets, '/en/other/traffic-tickets');

  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Visit our office', 'We check your tickets', 'You see what you owe and where', 'You pay the court with our help']);
  });
  it('es indexable', async () => {
    expect(await render()).not.toMatch(/noindex/);
  });
  it('no promete anular ni bajar la multa', async () => {
    expect(mainOf(await render())).not.toMatch(/\bfight|dismiss|reduce (the|your) fine/i);
  });
  it('enlaza a copias, desempleo y empleo dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/en/other/copies-printing-fax', '/en/other/unemployment', '/en/other/job-applications']) expect(main).toContain(`href="${p}"`);
  });
});

describe('/en/other/job-applications', () => {
  const render = () => renderPage(Jobs, '/en/other/job-applications');

  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Visit our office', 'Tell us which job you want', 'We complete the application with you', 'You review and send it']);
  });
  it('es indexable', async () => {
    expect(await render()).not.toMatch(/noindex/);
  });
  it('no promete que te contraten', async () => {
    const main = mainOf(await render());
    expect(main).toContain('We do not promise that you will be hired');
    expect(main).not.toMatch(/guarantee|we will hire you/i);
  });
  it('enlaza a desempleo, copias y citas dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/en/other/unemployment', '/en/other/copies-printing-fax', '/en/other/appointment-help']) expect(main).toContain(`href="${p}"`);
  });
});

describe('/en/other/unemployment', () => {
  const render = () => renderPage(Unemp, '/en/other/unemployment');

  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Visit our office', 'We gather your details', 'We fill out your application on the DETR site', 'You save your confirmation and certify every week']);
  });
  it('es indexable', async () => {
    expect(await render()).not.toMatch(/noindex/);
  });
  it('dice que presentar la solicitud es free y que el DETR decide', async () => {
    const main = mainOf(await render());
    expect(main).toContain('free');
    expect(main).toContain('the DETR decides');
    expect(main).not.toMatch(/guarantee/i);
  });
  it('enlaza a empleo, citas y copias dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/en/other/job-applications', '/en/other/appointment-help', '/en/other/copies-printing-fax']) expect(main).toContain(`href="${p}"`);
  });
});

describe('/en/other/birth-certificate-copy', () => {
  const render = () => renderPage(Birth, '/en/other/birth-certificate-copy');

  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Visit with your ID', 'We confirm where to ask', 'We fill out the request with you', 'You send the request and the office mails the copy']);
  });
  it('es indexable', async () => {
    expect(await render()).not.toMatch(/noindex/);
  });
  it('dice que la copia la emite el gobierno, no nosotros', async () => {
    const main = mainOf(await render());
    expect(main).toContain('issued by the government, not by us');
    expect(main).toContain('We do not issue birth certificates');
  });
  it('enlaza a citas, copias y desempleo dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/en/other/appointment-help', '/en/other/copies-printing-fax', '/en/other/unemployment']) expect(main).toContain(`href="${p}"`);
  });
});

describe('/en/other/appointment-help', () => {
  const render = () => renderPage(Citas, '/en/other/appointment-help');

  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Visit our office', 'We review your office and your documents', 'You get your appointment on the official site', 'You go to your appointment ready']);
  });
  it('lleva noindex', async () => {
    expect(await render()).toContain('<meta name="robots" content="noindex,follow">');
  });
  it('dice que la cita del consulado es free', async () => {
    expect(mainOf(await render())).toContain('free');
  });
  it('no promete sacar la cita por el cliente', async () => {
    expect(mainOf(await render())).not.toMatch(/we book|we reserve your appointment|we get you an appointment/i);
  });
  it('enlaza a birth-certificate-copy, copias y unemployment dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/en/other/birth-certificate-copy', '/en/other/copies-printing-fax', '/en/other/unemployment']) expect(main).toContain(`href="${p}"`);
  });
});

describe('/en/other/copies-printing-fax', () => {
  const render = () => renderPage(Copies, '/en/other/copies-printing-fax');

  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Visit our office', 'Tell us what you need', 'Done at the office']);
  });
  it('es indexable', async () => {
    expect(await render()).not.toMatch(/noindex/);
  });
  it('no muestra precios en dólares', async () => {
    expect(mainOf(await render())).not.toContain('$');
  });
  it('enlaza a appointment-help, traffic-tickets, job-applications y contact dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/en/other/appointment-help', '/en/other/traffic-tickets', '/en/other/job-applications', '/en/contact']) expect(main).toContain(`href="${p}"`);
  });
});
