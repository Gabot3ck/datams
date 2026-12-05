import { describe, expect, it } from 'vitest';
import { describeEnServicePages } from '../../../test/service-page-en';
import { NO_CUBRE_CORTE_EN, expectProcessSteps, mainOf, renderPage } from '../../../test/service-page';

import Pillar from './index.astro';
import Divorce from './divorce.astro';
import Custody from './child-custody.astro';
import EsDivorce from '../../corte/divorcios.astro';
import { content as cDivorce } from '../../../data/corte/divorcios';
import EsCustody from '../../corte/custodia-ninos.astro';
import { content as cCustody } from '../../../data/corte/custodia-ninos';
import Orders from './restraining-orders.astro';
import EsOrders from '../../corte/ordenes-proteccion.astro';
import { content as cOrders } from '../../../data/corte/ordenes-proteccion';
import Claims from './small-claims.astro';
import EsClaims from '../../corte/small-claims.astro';
import { content as cClaims } from '../../../data/corte/small-claims';
import Translations from './court-translations.astro';
import EsTranslations from '../../corte/traducciones-corte.astro';
import { content as cTranslations } from '../../../data/corte/traducciones-corte';
import EsPillar from '../../corte/index.astro';
import { content as cPillar } from '../../../data/corte/index';

// Hijas aún sin construir (hrefs EN); cada hija quita la suya al crearse.
const PENDING: string[] = [];

describeEnServicePages([
  { es: '/corte/', en: '/en/court/', page: Pillar, esPage: EsPillar, content: cPillar, pillar: true },
  { es: '/corte/divorcios', en: '/en/court/divorce', page: Divorce, esPage: EsDivorce, content: cDivorce },
  { es: '/corte/custodia-ninos', en: '/en/court/child-custody', page: Custody, esPage: EsCustody, content: cCustody },
  { es: '/corte/ordenes-proteccion', en: '/en/court/restraining-orders', page: Orders, esPage: EsOrders, content: cOrders },
  { es: '/corte/small-claims', en: '/en/court/small-claims', page: Claims, esPage: EsClaims, content: cClaims },
  { es: '/corte/traducciones-corte', en: '/en/court/court-translations', page: Translations, esPage: EsTranslations, content: cTranslations, allowCertified: true },
], '/en/court/', { noCubreTexts: NO_CUBRE_CORTE_EN, pillarNoCubreTitle: "What's not covered", pendingEnHrefs: PENDING });

const HIJAS_EN = ['/en/court/divorce', '/en/court/child-custody', '/en/court/restraining-orders', '/en/court/small-claims', '/en/court/court-translations'];

describe('/en/court/ (pilar)', () => {
  const render = () => renderPage(Pillar, '/en/court/');

  it('muestra los 3 pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Visit our office', 'We go over the form you are filing with you', 'We fill it out with you and you file']);
  });
  it('es indexable', async () => {
    expect(await render()).not.toMatch(/noindex/);
  });
  it('no promete representación ni resultado', async () => {
    expect(mainOf(await render())).not.toMatch(/no attorney needed|we represent you|win your case/i);
  });
  it('emite ItemList y enlaza a las 5 hijas EN dentro de <main>', async () => {
    const html = await render();
    expect(html).toContain('"@type":"ItemList"');
    const main = mainOf(html);
    for (const p of HIJAS_EN) expect(main).toContain(`href="${p}"`);
  });
});

describe('/en/court/divorce', () => {
  const render = () => renderPage(Divorce, '/en/court/divorce');

  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Visit our office', 'We go over what each form asks for', 'We fill out the forms with you', 'You sign and file']);
  });
  it('es indexable', async () => {
    expect(await render()).not.toMatch(/noindex/);
  });
  it('no promete representación ni resultado', async () => {
    expect(mainOf(await render())).not.toMatch(/no attorney needed|we represent you|win your case/i);
  });
  it('enlaza a custodia, órdenes, small claims y traducciones dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/en/court/child-custody', '/en/court/restraining-orders', '/en/court/small-claims', '/en/court/court-translations']) expect(main).toContain(`href="${p}"`);
  });
});

describe('/en/court/child-custody', () => {
  const render = () => renderPage(Custody, '/en/court/child-custody');

  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Visit our office', 'We go over what each form asks for', 'We fill out the petition with you', 'You sign and file']);
  });
  it('es indexable', async () => {
    expect(await render()).not.toMatch(/noindex/);
  });
  it('no promete representación ni resultado', async () => {
    expect(mainOf(await render())).not.toMatch(/no attorney needed|we represent you|win your case/i);
  });
  it('enlaza a divorcio, órdenes, small claims y traducciones dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/en/court/divorce', '/en/court/restraining-orders', '/en/court/small-claims', '/en/court/court-translations']) expect(main).toContain(`href="${p}"`);
  });
});


describe('/en/court/restraining-orders', () => {
  const render = () => renderPage(Orders, '/en/court/restraining-orders');

  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['First, your safety', 'Come in if you want help filling out forms', 'We fill out the forms with you', 'You sign and file, for free']);
  });
  it('lleva noindex', async () => {
    expect(await render()).toContain('<meta name="robots" content="noindex,follow">');
  });
  it('dice que la solicitud es free y menciona el 911', async () => {
    const main = mainOf(await render());
    expect(main).toContain('free');
    expect(main).toContain('911');
  });
  it('no promete representación ni resultado', async () => {
    expect(mainOf(await render())).not.toMatch(/no attorney needed|we represent you|win your case/i);
  });
  it('enlaza a custodia, divorcio, small claims y traducciones dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/en/court/child-custody', '/en/court/divorce', '/en/court/small-claims', '/en/court/court-translations']) expect(main).toContain(`href="${p}"`);
  });
});

describe('/en/court/small-claims', () => {
  const render = () => renderPage(Claims, '/en/court/small-claims');

  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Visit our office', 'We review your claim and your papers', 'We fill out the forms with you', 'You sign and file']);
  });
  it('es indexable', async () => {
    expect(await render()).not.toMatch(/noindex/);
  });
  it('no promete representación ni resultado', async () => {
    expect(mainOf(await render())).not.toMatch(/no attorney needed|we represent you|win your case/i);
  });
  it('enlaza a traducciones, divorcio y custodia dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/en/court/court-translations', '/en/court/divorce', '/en/court/child-custody']) expect(main).toContain(`href="${p}"`);
  });
});

describe('/en/court/court-translations', () => {
  const render = () => renderPage(Translations, '/en/court/court-translations');

  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Visit our office', 'We review your documents', 'We translate your documents', 'You receive the translation']);
  });
  it('lleva noindex', async () => {
    expect(await render()).toContain('<meta name="robots" content="noindex,follow">');
  });
  it('no dice certified translation ni official translation', async () => {
    expect(mainOf(await render())).not.toMatch(/certified translation|official translation/i);
  });
  it('no ofrece intérpretes (solo lo niega)', async () => {
    expect(mainOf(await render())).toMatch(/We do not offer interpreters for hearings/);
  });
  it('no promete representación ni resultado', async () => {
    expect(mainOf(await render())).not.toMatch(/no attorney needed|we represent you|win your case/i);
  });
  it('enlaza a small claims, divorcio y custodia dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/en/court/small-claims', '/en/court/divorce', '/en/court/child-custody']) expect(main).toContain(`href="${p}"`);
  });
});
