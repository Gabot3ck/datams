// Equipo de la página Nosotros (/nosotros ↔ /en/about).
// Fotos generadas con scripts/build-team-photos.mjs desde la carpeta del cliente.
// Nombres y cargos confirmados por el cliente (pregunta 28 de DECISIONES-NEGOCIO.md, 2026-12-14).
// Aún no se emite JSON-LD Person (falta el retrato de la 6ª persona, pregunta 28).
import asesor1 from '../assets/images/team/datamultiservices-asesor-1.webp';
import asesor2 from '../assets/images/team/datamultiservices-asesor-2.webp';
import asesor3 from '../assets/images/team/datamultiservices-asesor-3.webp';
import asesor4 from '../assets/images/team/datamultiservices-asesor-4.webp';
import asesor5 from '../assets/images/team/datamultiservices-asesor-5.webp';
import groupPhoto from '../assets/images/team/datamultiservices-equipo-las-vegas.webp';

export interface TeamMember {
  id: string;
  name: { es: string; en: string };
  /** Igual en ES y EN. Nunca "certified"/"certificado" ni "notario" (usar "Notary Public"). */
  role: string;
  photo: ImageMetadata;
}

// Orden en pantalla (asesorN = retrato N del cliente). Retratos 1 y 3: 2026-11-28; el resto y
// los cargos: 2026-12-14. Las placas de las fotos originales no coinciden con estos nombres
// (se prestan): manda lo que dijo el cliente. Comisiones de Notary Public: pregunta 128 (2026-12-24). "Realtor" es riesgo asumido por el cliente (DECISIONES 3.15).
const people: { photo: ImageMetadata; name: string; role: string }[] = [
  { photo: asesor1, name: 'David Takamura', role: 'Manager · Notary Public' },
  { photo: asesor3, name: 'Karol Bello', role: 'Realtor · Notary Public' },
  { photo: asesor2, name: 'Toshiro Takamura', role: 'Tax Preparer' },
  { photo: asesor4, name: 'Anarella Montero', role: 'Tax Preparer' },
  { photo: asesor5, name: 'Sara Luna', role: 'Notary Public' },
];

export const TEAM: TeamMember[] = people.map(({ photo, name, role }) => ({
  id: name.toLowerCase().replace(/\s+/g, '-'),
  name: { es: name, en: name },
  role,
  photo,
}));

/** 1024×728 (WhatsApp): no mostrar más ancha que su tamaño real. */
export const TEAM_GROUP_PHOTO: ImageMetadata = groupPhoto;

