import { describeEnServicePages } from '../../../test/service-page-en';

import Pillar from './index.astro';
import ItinApplication from './itin-application.astro';
import ItinRenewal from './itin-renewal.astro';
import EinApplication from './ein-application.astro';

import EsPillar from '../../itin-ein/index.astro';
import EsItinApplication from '../../itin-ein/solicitar-itin.astro';
import EsItinRenewal from '../../itin-ein/renovar-itin.astro';
import EsEinApplication from '../../itin-ein/solicitar-ein.astro';

import { content as cPillar } from '../../../data/itin-ein/index';
import { content as cItinApplication } from '../../../data/itin-ein/solicitar-itin';
import { content as cItinRenewal } from '../../../data/itin-ein/renovar-itin';
import { content as cEinApplication } from '../../../data/itin-ein/solicitar-ein';

describeEnServicePages([
  { es: '/itin-ein/', en: '/en/itin-ein/', page: Pillar, esPage: EsPillar, content: cPillar, pillar: true },
  { es: '/itin-ein/solicitar-itin', en: '/en/itin-ein/itin-application', page: ItinApplication, esPage: EsItinApplication, content: cItinApplication },
  { es: '/itin-ein/renovar-itin', en: '/en/itin-ein/itin-renewal', page: ItinRenewal, esPage: EsItinRenewal, content: cItinRenewal },
  { es: '/itin-ein/solicitar-ein', en: '/en/itin-ein/ein-application', page: EinApplication, esPage: EsEinApplication, content: cEinApplication },
], '/en/itin-ein/');
