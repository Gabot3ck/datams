import type { ImageMetadata } from 'astro';
import type { IncludesGroup } from '@components/service/IncludesNav.astro';
import type { IconName } from '@components/service/icons';
import type { AreaServed } from '@config/site';

/**
 * Contenido de una página de servicio (pilar o hija) en un idioma.
 * Cada página tiene su archivo en src/data/<categoría>/<slug-es>.ts con
 * `content = { es, en }`: los dos idiomas uno al lado del otro, para que
 * un cambio de copy se haga en ambos a la vez. El diseño vive en
 * components/service/ServicePage.astro.
 */
export type Lang = 'es' | 'en';

export interface Img {
  src: ImageMetadata;
  alt: string;
}

interface SectionHeading {
  eyebrow: string;
  heading: string;
  headingAccent: string;
}

export interface ServicePageContent {
  title: string;
  description: string;
  /** H1 exacto (heading + headingAccent del hero). */
  breadcrumbLabel: string;
  /** `provider: false` omite el LocalBusiness del JSON-LD Service (Real Estate: el proveedor es el brokerage). */
  service: { name: string; serviceType: string; provider?: false; areaServed?: AreaServed };
  hero: SectionHeading & {
    image: Img;
    imagePosition?: string;
    /** Aviso legal que debe verse destacado (recuadro) antes de los párrafos. Ej.: gratuidad del Social Security (DECISIONES §1.9). */
    notice?: string;
    paragraphs: string[];
  };
  features: SectionHeading & {
    intro: string;
    image: Img;
    items: { icon: IconName; title: string; body: string }[];
  };
  includes: SectionHeading & { groups: IncludesGroup[] };
  process: SectionHeading & { steps: { title: string; body: string }[]; ctaLabel: string };
  related: SectionHeading & {
    cards: { title: string; body: string; href: string; image: Img }[];
  };
  faq: {
    kicker: string;
    image: Img;
    items: { q: string; a: string; list?: { label: string; text: string }[] }[];
  };
}

export type ServicePageI18n = Record<Lang, ServicePageContent>;
