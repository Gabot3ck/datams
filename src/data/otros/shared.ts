import type { ImageMetadata } from 'astro';
import pilar from '../../assets/images/otros/datamultiservices-otros-otros-servicios-las-vegas.webp';
import tickets from '../../assets/images/otros/datamultiservices-otros-tickets-transito-las-vegas.webp';
import empleo from '../../assets/images/otros/datamultiservices-otros-aplicacion-empleo-las-vegas.webp';
import desempleo from '../../assets/images/otros/datamultiservices-otros-desempleo-las-vegas.webp';
import actas from '../../assets/images/otros/datamultiservices-otros-duplicado-actas-las-vegas.webp';
import citas from '../../assets/images/otros/datamultiservices-otros-ayuda-citas-las-vegas.webp';
import copias from '../../assets/images/otros/datamultiservices-otros-copias-impresiones-fax-las-vegas.webp';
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

export const IMGS: Record<'pilar' | 'tickets' | 'empleo' | 'desempleo' | 'actas' | 'citas' | 'copias' | 'asesora' | 'faq', ImageMetadata> = {
  pilar, tickets, empleo, desempleo, actas, citas, copias, asesora, faq,
};

export const ALT: Record<keyof typeof IMGS, { es: string; en: string }> = {
  pilar: { es: 'Hombre pegando una nota con su lista de pendientes en un organizador de pared con sobres', en: 'Man pinning a to-do note on a wall organizer full of envelopes' },
  tickets: { es: 'Conductor revisando un ticket de tránsito y pagándolo en su celular dentro del carro', en: 'Driver checking a traffic ticket and paying it on his phone inside his car' },
  empleo: { es: 'Joven llenando una aplicación de empleo en su laptop, con su currículum impreso al lado y una camisa colgada al fondo', en: 'Young woman filling out a job application on her laptop, next to her printed résumé, with a shirt hanging in the background' },
  desempleo: { es: 'Hombre tomando notas en un cuaderno, sentado en el sillón de su sala con su celular al lado', en: 'Man taking notes in a notebook, sitting in his living room armchair with his phone beside him' },
  actas: { es: 'Padre llenando una solicitud junto a la lonchera y la carpeta escolar de su hija', en: "Father filling out a request form next to his daughter's lunchbox and school folder" },
  citas: { es: 'Nieta ayudando a su abuelo a sacar una cita en la laptop, junto a una carpeta y su pasaporte', en: 'Granddaughter helping her grandfather request his own appointment on a laptop, next to a folder and his passport' },
  copias: { es: 'Manos colocando un documento sobre el vidrio de una fotocopiadora con la luz de escaneo encendida', en: "Hands placing a document on a copier's glass with the scanning light on" },
  asesora: { es: 'Asesora de Data\'s & Multiservices sonriendo en su escritorio de la oficina', en: 'Data\'s & Multiservices advisor smiling at her desk in the office' },
  faq: { es: 'Asesora de Data\'s & Multiservices con una tableta, hablando sobre fondo vino', en: 'Data\'s & Multiservices advisor with a tablet, talking against a burgundy background' },
};
