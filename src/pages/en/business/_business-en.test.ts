import { describe, expect, it } from 'vitest';
import { describeEnServicePages } from '../../../test/service-page-en';
import { NO_CUBRE_NEGOCIO_EN, mainOf, renderPage } from '../../../test/service-page';

import Pillar from './index.astro';
import EsPillar from '../../negocio/index.astro';
import { content as cPillar } from '../../../data/negocio/index';

import Llc from './llc-formation.astro';
import EsLlc from '../../negocio/creacion-licencia.astro';
import { content as cLlc } from '../../../data/negocio/creacion-licencia';

import Renewal from './business-license-renewal.astro';
import EsRenewal from '../../negocio/renovacion-licencia.astro';
import { content as cRenewal } from '../../../data/negocio/renovacion-licencia';

import Permits from './business-permits.astro';
import EsPermits from '../../negocio/permisos-ciudad-condado.astro';
import { content as cPermits } from '../../../data/negocio/permisos-ciudad-condado';

import BusinessAdvice from './business-tax-advice.astro';
import EsBusinessAdvice from '../../negocio/asesoria-impuestos-negocio.astro';
import { content as cAdvice } from '../../../data/negocio/asesoria-impuestos-negocio';

describeEnServicePages([
  { es: '/negocio/creacion-licencia', en: '/en/business/llc-formation', page: Llc, esPage: EsLlc, content: cLlc },
  { es: '/negocio/renovacion-licencia', en: '/en/business/business-license-renewal', page: Renewal, esPage: EsRenewal, content: cRenewal },
  { es: '/negocio/permisos-ciudad-condado', en: '/en/business/business-permits', page: Permits, esPage: EsPermits, content: cPermits },
], '/en/business/', { noCubreTexts: NO_CUBRE_NEGOCIO_EN });

describeEnServicePages([
  { es: '/negocio/asesoria-impuestos-negocio', en: '/en/business/business-tax-advice', page: BusinessAdvice, esPage: EsBusinessAdvice, content: cAdvice },
], '/en/business/');

describeEnServicePages([
  { es: '/negocio/', en: '/en/business/', page: Pillar, esPage: EsPillar, content: cPillar, pillar: true },
], '/en/business/', {
  noCubreTexts: NO_CUBRE_NEGOCIO_EN,
});

describe('/en/business/business-tax-advice', () => {
  it('no promete ahorro ni se presenta como enrolled agent', async () => {
    const main = mainOf(await renderPage(BusinessAdvice, '/en/business/business-tax-advice'));
    expect(main).not.toMatch(/maximiz|enrolled agent|save (you )?(money|on taxes)|pay less|lower (your )?tax|reduce (your )?tax|tax savings/i);
  });
  it("enlaza al plan de pagos del IRS desde What's included", async () => {
    expect(mainOf(await renderPage(BusinessAdvice, '/en/business/business-tax-advice'))).toContain('href="/en/irs/payment-plans"');
  });
});
