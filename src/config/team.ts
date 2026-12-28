// Equipo de la página Nosotros (/nosotros ↔ /en/about).
// Fotos generadas con scripts/build-team-photos.mjs desde la carpeta del cliente.
// Nombres y cargos: pedido del 2026-12-28 (DECISIONES-NEGOCIO.md, preguntas 28 y 124).
// Aún no se emite JSON-LD Person (falta confirmar la grilla, pregunta 124).
import asesor1 from '../assets/images/team/datamultiservices-asesor-1.webp';
import asesor2 from '../assets/images/team/datamultiservices-asesor-2.webp';
import asesor3 from '../assets/images/team/datamultiservices-asesor-3.webp';
import asesor5 from '../assets/images/team/datamultiservices-asesor-5.webp';
import asesor6 from '../assets/images/team/datamultiservices-asesor-6.webp';
import groupPhoto from '../assets/images/team/datamultiservices-equipo-las-vegas.webp';

export interface TeamMember {
  id: string;
  name: { es: string; en: string };
  /** Igual en ES y EN. Nunca "certified"/"certificado" ni "notario" (usar "Notary Public"). */
  role: string;
  photo: ImageMetadata;
}

// Orden en pantalla (asesorN = retrato N del cliente). Cargos: 2026-12-28; ese día
// Sulymar Ramírez (retrato 6) reemplazó a Anarella Montero (retrato 4). Las placas de las fotos originales no coinciden con estos nombres
// (se prestan): manda lo que dijo el cliente. Comisiones de Notary Public: pregunta 128 (2026-12-24). "Realtor" es riesgo asumido por el cliente (DECISIONES 3.15).
const people: { photo: ImageMetadata; name: string; role: string }[] = [
  { photo: asesor1, name: 'David Takamura', role: 'Owner' },
  { photo: asesor3, name: 'Karol Bello', role: 'Manager & Realtor' },
  { photo: asesor2, name: 'Giaccomo Takamura', role: 'Tax Preparer' },
  { photo: asesor6, name: 'Sulymar Ramírez', role: 'Tax Preparer · Notary Public' },
  { photo: asesor5, name: 'Sara Luna', role: 'Tax Preparer · Notary Public' },
];

export const TEAM: TeamMember[] = people.map(({ photo, name, role }) => ({
  id: name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, '-'),
  name: { es: name, en: name },
  role,
  photo,
}));

/** 1024×728 (WhatsApp): no mostrar más ancha que su tamaño real. */
export const TEAM_GROUP_PHOTO: ImageMetadata = groupPhoto;

