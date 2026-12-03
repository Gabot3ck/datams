import { describe, expect, it } from 'vitest';
import { describeEnServicePages } from '../../../test/service-page-en';
import { mainOf, renderPage } from '../../../test/service-page';

import BusinessAdvice from './business-tax-advice.astro';
import EsBusinessAdvice from '../../negocio/asesoria-impuestos-negocio.astro';
import { content as cAdvice } from '../../../data/negocio/asesoria-impuestos-negocio';

// La miga de /en/business/* pasa por Taxes mientras no exista el pilar /en/business/.
describeEnServicePages([
  { es: '/negocio/asesoria-impuestos-negocio', en: '/en/business/business-tax-advice', page: BusinessAdvice, esPage: EsBusinessAdvice, content: cAdvice },
], '/en/taxes/');

describe('/en/business/business-tax-advice', () => {
  it('no promete ahorro ni usa "certified" o "enrolled agent"', async () => {
    const main = mainOf(await renderPage(BusinessAdvice, '/en/business/business-tax-advice'));
    expect(main).not.toMatch(/maximiz|certified|enrolled agent|save (you )?(money|on taxes)/i);
  });
});
