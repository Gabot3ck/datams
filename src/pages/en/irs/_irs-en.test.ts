import { describeEnServicePages } from '../../../test/service-page-en';

import Pillar from './index.astro';
import Debt from './tax-debt-resolution.astro';
import Audits from './audits.astro';
import Letters from './irs-letters.astro';
import PaymentPlans from './payment-plans.astro';
import Transcripts from './irs-transcripts.astro';
import Identity from './identity-verification.astro';

import EsPillar from '../../irs/index.astro';
import EsDebt from '../../irs/solucion-deudas.astro';
import EsAudits from '../../irs/auditorias.astro';
import EsLetters from '../../irs/resolucion-cartas.astro';
import EsPaymentPlans from '../../irs/acuerdos-pago.astro';
import EsTranscripts from '../../irs/transcripciones.astro';
import EsIdentity from '../../irs/verificacion-identidad.astro';

import { content as cPillar } from '../../../data/irs/index';
import { content as cDebt } from '../../../data/irs/solucion-deudas';
import { content as cAudits } from '../../../data/irs/auditorias';
import { content as cLetters } from '../../../data/irs/resolucion-cartas';
import { content as cPaymentPlans } from '../../../data/irs/acuerdos-pago';
import { content as cTranscripts } from '../../../data/irs/transcripciones';
import { content as cIdentity } from '../../../data/irs/verificacion-identidad';

describeEnServicePages([
  { es: '/irs/', en: '/en/irs/', page: Pillar, esPage: EsPillar, content: cPillar, pillar: true },
  { es: '/irs/solucion-deudas', en: '/en/irs/tax-debt-resolution', page: Debt, esPage: EsDebt, content: cDebt },
  { es: '/irs/auditorias', en: '/en/irs/audits', page: Audits, esPage: EsAudits, content: cAudits },
  { es: '/irs/resolucion-cartas', en: '/en/irs/irs-letters', page: Letters, esPage: EsLetters, content: cLetters },
  { es: '/irs/acuerdos-pago', en: '/en/irs/payment-plans', page: PaymentPlans, esPage: EsPaymentPlans, content: cPaymentPlans },
  { es: '/irs/transcripciones', en: '/en/irs/irs-transcripts', page: Transcripts, esPage: EsTranscripts, content: cTranscripts },
  { es: '/irs/verificacion-identidad', en: '/en/irs/identity-verification', page: Identity, esPage: EsIdentity, content: cIdentity },
], '/en/irs/');
