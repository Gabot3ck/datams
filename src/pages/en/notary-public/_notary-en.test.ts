import { describeEnServicePages } from '../../../test/service-page-en';
import { NO_CUBRE_NOTARY_EN } from '../../../test/service-page';

import Pillar from './index.astro';
import PowerOfAttorney from './power-of-attorney.astro';
import LetterOfAttorney from './letter-of-attorney.astro';
import MinorTravelPermit from './minor-travel-permit.astro';
import VehicleReleaseAuthorization from './vehicle-release-authorization.astro';
import MobileHomeTitles from './mobile-home-titles.astro';
import Affidavit from './affidavit.astro';
import RentalAgreement from './rental-agreement.astro';
import PaymentAgreement from './payment-agreement.astro';
import Wills from './wills.astro';
import QuitClaimDeed from './quit-claim-deed.astro';
import NameCorrection from './name-correction.astro';
import ApostilleBirthCertificate from './apostille-birth-certificate.astro';
import ApostilleLetterOfAttorney from './apostille-letter-of-attorney.astro';
import ApostilleMinorTravelPermit from './apostille-minor-travel-permit.astro';
import ApostilleDocuments from './apostille-documents.astro';

import EsPillar from '../../notary-public/index.astro';
import EsPowerOfAttorney from '../../notary-public/power-of-attorney.astro';
import EsLetterOfAttorney from '../../notary-public/carta-poder.astro';
import EsMinorTravelPermit from '../../notary-public/permiso-salida-menores.astro';
import EsVehicleReleaseAuthorization from '../../notary-public/autorizacion-vehiculo-corralon.astro';
import EsMobileHomeTitles from '../../notary-public/titulos-casas-moviles.astro';
import EsAffidavit from '../../notary-public/affidavit.astro';
import EsRentalAgreement from '../../notary-public/contrato-renta.astro';
import EsPaymentAgreement from '../../notary-public/contrato-pago.astro';
import EsWills from '../../notary-public/testamentos.astro';
import EsQuitClaimDeed from '../../notary-public/quit-claim-deed.astro';
import EsNameCorrection from '../../notary-public/correccion-nombre.astro';
import EsApostilleBirthCertificate from '../../notary-public/apostillas-actas.astro';
import EsApostilleLetterOfAttorney from '../../notary-public/apostilla-carta-poder.astro';
import EsApostilleMinorTravelPermit from '../../notary-public/apostilla-permiso-viaje-menores.astro';
import EsApostilleDocuments from '../../notary-public/apostillas-documentos.astro';

import { content as cPillar } from '../../../data/notary-public/index';
import { content as cPowerOfAttorney } from '../../../data/notary-public/power-of-attorney';
import { content as cLetterOfAttorney } from '../../../data/notary-public/carta-poder';
import { content as cMinorTravelPermit } from '../../../data/notary-public/permiso-salida-menores';
import { content as cVehicleReleaseAuthorization } from '../../../data/notary-public/autorizacion-vehiculo-corralon';
import { content as cMobileHomeTitles } from '../../../data/notary-public/titulos-casas-moviles';
import { content as cAffidavit } from '../../../data/notary-public/affidavit';
import { content as cRentalAgreement } from '../../../data/notary-public/contrato-renta';
import { content as cPaymentAgreement } from '../../../data/notary-public/contrato-pago';
import { content as cWills } from '../../../data/notary-public/testamentos';
import { content as cQuitClaimDeed } from '../../../data/notary-public/quit-claim-deed';
import { content as cNameCorrection } from '../../../data/notary-public/correccion-nombre';
import { content as cApostilleBirthCertificate } from '../../../data/notary-public/apostillas-actas';
import { content as cApostilleLetterOfAttorney } from '../../../data/notary-public/apostilla-carta-poder';
import { content as cApostilleMinorTravelPermit } from '../../../data/notary-public/apostilla-permiso-viaje-menores';
import { content as cApostilleDocuments } from '../../../data/notary-public/apostillas-documentos';

// En inglés "notary" y "notarized" son el término correcto (NRS 240.085 rige la traducción en otro idioma; duda E13).
describeEnServicePages([
  { es: '/notary-public/', en: '/en/notary-public/', page: Pillar, esPage: EsPillar, content: cPillar, pillar: true },
  { es: '/notary-public/power-of-attorney', en: '/en/notary-public/power-of-attorney', page: PowerOfAttorney, esPage: EsPowerOfAttorney, content: cPowerOfAttorney },
  { es: '/notary-public/carta-poder', en: '/en/notary-public/letter-of-attorney', page: LetterOfAttorney, esPage: EsLetterOfAttorney, content: cLetterOfAttorney },
  { es: '/notary-public/permiso-salida-menores', en: '/en/notary-public/minor-travel-permit', page: MinorTravelPermit, esPage: EsMinorTravelPermit, content: cMinorTravelPermit },
  { es: '/notary-public/autorizacion-vehiculo-corralon', en: '/en/notary-public/vehicle-release-authorization', page: VehicleReleaseAuthorization, esPage: EsVehicleReleaseAuthorization, content: cVehicleReleaseAuthorization },
  { es: '/notary-public/titulos-casas-moviles', en: '/en/notary-public/mobile-home-titles', page: MobileHomeTitles, esPage: EsMobileHomeTitles, content: cMobileHomeTitles },
  { es: '/notary-public/affidavit', en: '/en/notary-public/affidavit', page: Affidavit, esPage: EsAffidavit, content: cAffidavit },
  { es: '/notary-public/contrato-renta', en: '/en/notary-public/rental-agreement', page: RentalAgreement, esPage: EsRentalAgreement, content: cRentalAgreement },
  { es: '/notary-public/contrato-pago', en: '/en/notary-public/payment-agreement', page: PaymentAgreement, esPage: EsPaymentAgreement, content: cPaymentAgreement },
  { es: '/notary-public/testamentos', en: '/en/notary-public/wills', page: Wills, esPage: EsWills, content: cWills },
  { es: '/notary-public/quit-claim-deed', en: '/en/notary-public/quit-claim-deed', page: QuitClaimDeed, esPage: EsQuitClaimDeed, content: cQuitClaimDeed },
  { es: '/notary-public/correccion-nombre', en: '/en/notary-public/name-correction', page: NameCorrection, esPage: EsNameCorrection, content: cNameCorrection },
  { es: '/notary-public/apostillas-actas', en: '/en/notary-public/apostille-birth-certificate', page: ApostilleBirthCertificate, esPage: EsApostilleBirthCertificate, content: cApostilleBirthCertificate },
  { es: '/notary-public/apostilla-carta-poder', en: '/en/notary-public/apostille-letter-of-attorney', page: ApostilleLetterOfAttorney, esPage: EsApostilleLetterOfAttorney, content: cApostilleLetterOfAttorney },
  { es: '/notary-public/apostilla-permiso-viaje-menores', en: '/en/notary-public/apostille-minor-travel-permit', page: ApostilleMinorTravelPermit, esPage: EsApostilleMinorTravelPermit, content: cApostilleMinorTravelPermit },
  { es: '/notary-public/apostillas-documentos', en: '/en/notary-public/apostille-documents', page: ApostilleDocuments, esPage: EsApostilleDocuments, content: cApostilleDocuments },
], '/en/notary-public/', { noCubreTexts: NO_CUBRE_NOTARY_EN, allowNotary: true });
