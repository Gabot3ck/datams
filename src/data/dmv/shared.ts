/** Aviso NRS 482.160 (hero.notice de las 7 páginas DMV). */
export const NOTICE = {
  es: 'Este servicio de preparación de documentos es un negocio independiente, no afiliado al Departamento de Vehículos Motorizados de Nevada (DMV).',
  en: 'This document preparation service is a third-party business not affiliated with the Nevada Department of Motor Vehicles (DMV).',
};

/** DMV (DECISIONES §1.8, §3.9): 4 filas fijas del bloque de exclusiones, iguales en las 7 páginas. */
export const NO_CUBRE_DMV: readonly string[] = [
  'No somos abogados ni damos asesoría legal.',
  'No somos el DMV ni estamos afiliados a él: somos un negocio independiente que te ayuda a preparar tus documentos.',
  'No vendemos citas del DMV. La cita es gratis y queda a tu nombre: si quieres, la sacamos contigo en dmv.nv.gov, sin costo. Venir con nosotros no te pasa antes que a otra persona.',
  'No prometemos que el DMV apruebe tu trámite ni en cuánto tiempo.',
];

/** Versión EN de NO_CUBRE_DMV: mismos 4 textos, mismo orden. */
export const NO_CUBRE_DMV_EN: readonly string[] = [
  'We are not attorneys and do not give legal advice.',
  'We are not the DMV and are not affiliated with it: we are an independent business that helps you prepare your documents.',
  'We do not sell DMV appointments. The appointment is free and in your name: if you want, we get it with you at dmv.nv.gov, at no cost. Coming to us does not move you ahead of anyone else.',
  'We do not promise that the DMV will approve your application, or how long it will take.',
];
