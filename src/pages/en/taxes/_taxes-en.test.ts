import { describeEnServicePages } from '../../../test/service-page-en';

import Pillar from './index.astro';
import Personal from './personal-tax-return.astro';
import Business from './business-tax-return.astro';
import AllStates from './all-states.astro';
import Extension from './tax-extension.astro';
import Amended from './amended-returns.astro';
import Refund from './refund-tracking.astro';
import Forms1099 from './1099-forms.astro';

import EsPillar from '../../taxes/index.astro';
import EsPersonal from '../../taxes/declaracion-personal.astro';
import EsBusiness from '../../taxes/declaracion-negocio.astro';
import EsAllStates from '../../taxes/todos-los-estados.astro';
import EsExtension from '../../taxes/extension.astro';
import EsAmended from '../../taxes/enmiendas.astro';
import EsRefund from '../../taxes/seguimiento-reembolso.astro';
import EsForms1099 from '../../taxes/formularios-1099.astro';

import { content as cPillar } from '../../../data/taxes/index';
import { content as cPersonal } from '../../../data/taxes/declaracion-personal';
import { content as cBusiness } from '../../../data/taxes/declaracion-negocio';
import { content as cAllStates } from '../../../data/taxes/todos-los-estados';
import { content as cExtension } from '../../../data/taxes/extension';
import { content as cAmended } from '../../../data/taxes/enmiendas';
import { content as cRefund } from '../../../data/taxes/seguimiento-reembolso';
import { content as c1099 } from '../../../data/taxes/formularios-1099';

describeEnServicePages([
  { es: '/taxes/', en: '/en/taxes/', page: Pillar, esPage: EsPillar, content: cPillar, pillar: true },
  { es: '/taxes/declaracion-personal', en: '/en/taxes/personal-tax-return', page: Personal, esPage: EsPersonal, content: cPersonal },
  { es: '/taxes/declaracion-negocio', en: '/en/taxes/business-tax-return', page: Business, esPage: EsBusiness, content: cBusiness },
  { es: '/taxes/todos-los-estados', en: '/en/taxes/all-states', page: AllStates, esPage: EsAllStates, content: cAllStates },
  { es: '/taxes/extension', en: '/en/taxes/tax-extension', page: Extension, esPage: EsExtension, content: cExtension },
  { es: '/taxes/enmiendas', en: '/en/taxes/amended-returns', page: Amended, esPage: EsAmended, content: cAmended },
  { es: '/taxes/seguimiento-reembolso', en: '/en/taxes/refund-tracking', page: Refund, esPage: EsRefund, content: cRefund },
  { es: '/taxes/formularios-1099', en: '/en/taxes/1099-forms', page: Forms1099, esPage: EsForms1099, content: c1099 },
], '/en/taxes/');
