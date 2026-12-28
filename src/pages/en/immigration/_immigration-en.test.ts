import { describe, expect, it } from 'vitest';
import { describeEnServicePages } from '../../../test/service-page-en';
import { NO_CUBRE_INMIGRACION_EN, mainOf, renderPage } from '../../../test/service-page';

import Pillar from './index.astro';
import FamilyPetitions from './family-petitions.astro';
import UsCitizenship from './us-citizenship.astro';
import DacaRenewal from './daca-renewal.astro';
import PermanentResidency from './permanent-residency.astro';
import ResidencyRenewal from './residency-renewal.astro';
import WorkPermit from './work-permit.astro';
import WorkPermitRenewal from './work-permit-renewal.astro';
import Asylum from './asylum.astro';
import UsPassport from './us-passport.astro';
import ForeignPassport from './foreign-passport.astro';
import SocialSecurityCard from './social-security-card.astro';
import AffidavitOfSupport from './affidavit-of-support.astro';
import GoodMoralLetter from './good-moral-letter.astro';
import CertifiedTranslations from './certified-translations.astro';
import ImmigrationForms from './immigration-forms.astro';

import EsPillar from '../../inmigracion/index.astro';
import EsFamilyPetitions from '../../inmigracion/peticiones-familiares.astro';
import EsUsCitizenship from '../../inmigracion/ciudadania-americana.astro';
import EsDacaRenewal from '../../inmigracion/renovacion-daca.astro';
import EsPermanentResidency from '../../inmigracion/residencia-permanente.astro';
import EsResidencyRenewal from '../../inmigracion/renovacion-residencia.astro';
import EsWorkPermit from '../../inmigracion/permiso-trabajo.astro';
import EsWorkPermitRenewal from '../../inmigracion/renovacion-permiso-trabajo.astro';
import EsAsylum from '../../inmigracion/asilo.astro';
import EsUsPassport from '../../inmigracion/pasaporte-americano.astro';
import EsForeignPassport from '../../inmigracion/pasaporte-otros-paises.astro';
import EsSocialSecurityCard from '../../inmigracion/tarjeta-social-security.astro';
import EsAffidavitOfSupport from '../../inmigracion/affidavit-of-support.astro';
import EsGoodMoralLetter from '../../inmigracion/cartas-buena-moral.astro';
import EsCertifiedTranslations from '../../inmigracion/traducciones-certificadas.astro';
import EsImmigrationForms from '../../inmigracion/formularios-inmigracion.astro';

import { content as cPillar } from '../../../data/inmigracion/index';
import { content as cFamilyPetitions } from '../../../data/inmigracion/peticiones-familiares';
import { content as cUsCitizenship } from '../../../data/inmigracion/ciudadania-americana';
import { content as cDacaRenewal } from '../../../data/inmigracion/renovacion-daca';
import { content as cPermanentResidency } from '../../../data/inmigracion/residencia-permanente';
import { content as cResidencyRenewal } from '../../../data/inmigracion/renovacion-residencia';
import { content as cWorkPermit } from '../../../data/inmigracion/permiso-trabajo';
import { content as cWorkPermitRenewal } from '../../../data/inmigracion/renovacion-permiso-trabajo';
import { content as cAsylum } from '../../../data/inmigracion/asilo';
import { content as cUsPassport } from '../../../data/inmigracion/pasaporte-americano';
import { content as cForeignPassport } from '../../../data/inmigracion/pasaporte-otros-paises';
import { content as cSocialSecurityCard } from '../../../data/inmigracion/tarjeta-social-security';
import { content as cAffidavitOfSupport } from '../../../data/inmigracion/affidavit-of-support';
import { content as cGoodMoralLetter } from '../../../data/inmigracion/cartas-buena-moral';
import { content as cCertifiedTranslations } from '../../../data/inmigracion/traducciones-certificadas';
import { content as cImmigrationForms } from '../../../data/inmigracion/formularios-inmigracion';

describeEnServicePages(
  [
    { es: '/inmigracion/', en: '/en/immigration/', page: Pillar, esPage: EsPillar, content: cPillar, pillar: true },
    { es: '/inmigracion/peticiones-familiares', en: '/en/immigration/family-petitions', page: FamilyPetitions, esPage: EsFamilyPetitions, content: cFamilyPetitions },
    { es: '/inmigracion/ciudadania-americana', en: '/en/immigration/us-citizenship', page: UsCitizenship, esPage: EsUsCitizenship, content: cUsCitizenship },
    { es: '/inmigracion/renovacion-daca', en: '/en/immigration/daca-renewal', page: DacaRenewal, esPage: EsDacaRenewal, content: cDacaRenewal },
    { es: '/inmigracion/residencia-permanente', en: '/en/immigration/permanent-residency', page: PermanentResidency, esPage: EsPermanentResidency, content: cPermanentResidency },
    { es: '/inmigracion/renovacion-residencia', en: '/en/immigration/residency-renewal', page: ResidencyRenewal, esPage: EsResidencyRenewal, content: cResidencyRenewal },
    { es: '/inmigracion/permiso-trabajo', en: '/en/immigration/work-permit', page: WorkPermit, esPage: EsWorkPermit, content: cWorkPermit },
    { es: '/inmigracion/renovacion-permiso-trabajo', en: '/en/immigration/work-permit-renewal', page: WorkPermitRenewal, esPage: EsWorkPermitRenewal, content: cWorkPermitRenewal },
    { es: '/inmigracion/asilo', en: '/en/immigration/asylum', page: Asylum, esPage: EsAsylum, content: cAsylum },
    { es: '/inmigracion/pasaporte-americano', en: '/en/immigration/us-passport', page: UsPassport, esPage: EsUsPassport, content: cUsPassport },
    { es: '/inmigracion/pasaporte-otros-paises', en: '/en/immigration/foreign-passport', page: ForeignPassport, esPage: EsForeignPassport, content: cForeignPassport },
    { es: '/inmigracion/tarjeta-social-security', en: '/en/immigration/social-security-card', page: SocialSecurityCard, esPage: EsSocialSecurityCard, content: cSocialSecurityCard },
    { es: '/inmigracion/affidavit-of-support', en: '/en/immigration/affidavit-of-support', page: AffidavitOfSupport, esPage: EsAffidavitOfSupport, content: cAffidavitOfSupport },
    { es: '/inmigracion/cartas-buena-moral', en: '/en/immigration/good-moral-letter', page: GoodMoralLetter, esPage: EsGoodMoralLetter, content: cGoodMoralLetter },
    { es: '/inmigracion/traducciones-certificadas', en: '/en/immigration/certified-translations', page: CertifiedTranslations, esPage: EsCertifiedTranslations, content: cCertifiedTranslations, allowCertified: true },
    { es: '/inmigracion/formularios-inmigracion', en: '/en/immigration/immigration-forms', page: ImmigrationForms, esPage: EsImmigrationForms, content: cImmigrationForms },
  ],
  '/en/immigration/',
  { noCubreTexts: NO_CUBRE_INMIGRACION_EN },
);

describe('/en/immigration: reglas propias', () => {
  it('asylum lleva noindex,follow, igual que la versión ES', async () => {
    expect(await renderPage(Asylum, '/en/immigration/asylum')).toContain('<meta name="robots" content="noindex,follow">');
  });

  it('el pilar EN es indexable', async () => {
    expect(await renderPage(Pillar, '/en/immigration/')).not.toMatch(/noindex/);
  });

  it('Social Security: aviso de gratuidad (Sección 1140) en un recuadro destacado del hero', async () => {
    const notice = 'This service is free at Social Security. If you prefer, we help you fill out Form SS-5.';
    expect(cSocialSecurityCard.en.hero.notice).toBe(notice);
    const main = mainOf(await renderPage(SocialSecurityCard, '/en/immigration/social-security-card'));
    expect(main).toMatch(/<p[^>]*role="note"[^>]*>\s*This service is free at Social Security\. If you prefer, we help you fill out Form SS-5\./);
    expect(JSON.stringify(cSocialSecurityCard.en)).not.toMatch(/we charge/i);
  });

  it('el hero de cada página EN dice "Service in English and Spanish"', () => {
    for (const c of [cPillar, cFamilyPetitions, cAsylum, cSocialSecurityCard, cImmigrationForms]) {
      expect(JSON.stringify(c.en)).toMatch(/Service in English and Spanish/);
    }
  });
});
