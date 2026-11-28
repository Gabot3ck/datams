// Equipo de la página Nosotros (/nosotros ↔ /en/about).
// Fotos generadas con scripts/build-team-photos.mjs desde la carpeta del cliente.
// [PLACEHOLDER: nombres y cargos reales de los asesores 3–5 — pregunta 28 de DECISIONES-NEGOCIO.md].
// Mientras los nombres sean provisorios NO se emite JSON-LD Person.
import asesor1 from '../assets/images/team/datamultiservices-asesor-1.webp';
import asesor2 from '../assets/images/team/datamultiservices-asesor-2.webp';
import asesor3 from '../assets/images/team/datamultiservices-asesor-3.webp';
import asesor4 from '../assets/images/team/datamultiservices-asesor-4.webp';
import asesor5 from '../assets/images/team/datamultiservices-asesor-5.webp';
import groupPhoto from '../assets/images/team/datamultiservices-equipo-las-vegas.webp';

export interface TeamMember {
  id: string;
  name: { es: string; en: string };
  /** Igual en ES y EN, como en sus placas. Nunca "certified". */
  role: string;
  photo: ImageMetadata;
}

// Orden en pantalla. Nombres confirmados por el cliente (2026-11-28): retrato 1 = David Takamura,
// retrato 3 = Karol Bello (va en 2º lugar). El resto sigue provisorio y se numera por posición.
const people: { photo: ImageMetadata; name?: string }[] = [
  { photo: asesor1, name: 'David Takamura' },
  { photo: asesor3, name: 'Karol Bello' },
  { photo: asesor2 },
  { photo: asesor4 },
  { photo: asesor5 },
];

export const TEAM: TeamMember[] = people.map(({ photo, name }, i) => ({
  id: name ? name.toLowerCase().replace(/\s+/g, '-') : `asesor-${i + 1}`,
  name: name ? { es: name, en: name } : { es: `Asesor ${i + 1}`, en: `Advisor ${i + 1}` },
  role: 'Tax Preparer',
  photo,
}));

/** 1024×728 (WhatsApp): no mostrar más ancha que su tamaño real. */
export const TEAM_GROUP_PHOTO: ImageMetadata = groupPhoto;

