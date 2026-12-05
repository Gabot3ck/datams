import type { ImageMetadata } from 'astro';
import laptop from '../../assets/images/megamenu/datamultiservices-otros.webp';
import facturas from '../../assets/images/irs/datamultiservices-irs-acuerdos-pago-las-vegas.webp';
import celular from '../../assets/images/taxes/datamultiservices-taxes-seguimiento-reembolso-las-vegas.webp';
import calendario from '../../assets/images/negocio/datamultiservices-negocio-renovacion-licencia-las-vegas.webp';
import acta from '../../assets/images/notary-public/datamultiservices-notary-public-apostillas-actas-las-vegas.webp';
import impresora from '../../assets/images/irs/datamultiservices-irs-transcripciones-las-vegas.webp';
import asesora from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faq from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';

/** Otros Servicios (DECISIONES §1.8, §3.10, §3.11): 3 filas fijas del bloque de exclusiones, iguales en las 7 páginas. */
export const NO_CUBRE_OTROS: readonly string[] = [
  'No somos abogados ni damos asesoría legal.',
  'No somos una agencia del gobierno ni estamos afiliados a una: somos un negocio independiente que te ayuda con tu trámite.',
  'No prometemos el resultado de tu trámite ni en cuánto tiempo se resuelve.',
];

/** Versión EN de NO_CUBRE_OTROS: mismos 3 textos, mismo orden. */
export const NO_CUBRE_OTROS_EN: readonly string[] = [
  'We are not attorneys and do not give legal advice.',
  'We are not a government agency and are not affiliated with one: we are an independent business that helps you with your paperwork.',
  'We do not promise the outcome of your application or how long it will take.',
];

export const IMGS: Record<'laptop' | 'facturas' | 'celular' | 'calendario' | 'acta' | 'impresora' | 'asesora' | 'faq', ImageMetadata> = {
  laptop, facturas, celular, calendario, acta, impresora, asesora, faq,
};

export const ALT: Record<keyof typeof IMGS, { es: string; en: string }> = {
  laptop: { es: 'Hombre escribiendo en una laptop con un formulario en línea, junto a un currículum, una pluma, un café helado y un teléfono con un calendario', en: 'Man typing on a laptop with an online form, next to a resume, a pen, an iced coffee and a phone showing a calendar' },
  facturas: { es: 'Hombre que escribe en una libreta de espiral junto a un fajo de cartas y facturas con una calculadora encima, con un vaso de té helado y cactus de jardín al fondo', en: 'Man writing in a spiral notebook next to a stack of letters and bills with a calculator on top, with a glass of iced tea and garden cacti in the background' },
  celular: { es: 'Hombre sentado en un sillón que mira un teléfono con una notificación con una marca verde, junto a una carta y un carrito de juguete', en: 'Man sitting on a couch looking at a phone showing a notification with a green check mark, next to a letter and a toy car' },
  calendario: { es: 'Manos que sostienen un calendario de pared con una fecha marcada en círculo y un teléfono, sobre un escritorio con una carpeta y unos papeles', en: 'Hands holding a wall calendar with a date circled and a phone, over a desk with a folder and some papers' },
  acta: { es: 'Mano de un adulto que toca la mano de un bebé envuelto en una manta, junto a un documento con borde decorativo y sello dorado', en: "An adult's hand touching the hand of a baby wrapped in a blanket, next to a document with a decorative border and a gold seal" },
  impresora: { es: 'Mano que toma unas hojas que salen de una impresora blanca, con una laptop y una taza de café al fondo', en: 'Hand taking sheets of paper from a white printer, with a laptop and a coffee cup in the background' },
  asesora: { es: 'Asesora de Data\'s & Multiservices sonriendo en su escritorio de la oficina', en: 'Data\'s & Multiservices advisor smiling at her desk in the office' },
  faq: { es: 'Asesora de Data\'s & Multiservices con una tableta, hablando sobre fondo vino', en: 'Data\'s & Multiservices advisor with a tablet, talking against a burgundy background' },
};
