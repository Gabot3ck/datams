// Genera las imágenes hero de las páginas de servicio desde una carpeta fuente.
// Uso: node scripts/build-service-images.mjs <grupo> <dirFuente>
//   p. ej. node scripts/build-service-images.mjs taxes ../datams/servicios/taxes
// Cada archivo fuente se llama como su clave (p. ej. extension.png).
// Claves y prompts: docs/service-images/PROMPTS.md. Las salidas se commitean.
import sharp from 'sharp';
import { mkdirSync, readdirSync, statSync } from 'node:fs';
import { join, parse } from 'node:path';

// Un grupo por clúster. La clave es el slug de la página.
// Salida: src/assets/images/<grupo>/datamultiservices-<grupo>-<clave>-las-vegas.webp
export const GROUPS = {
  taxes: ['todos-los-estados', 'extension', 'enmiendas', 'seguimiento-reembolso', 'formularios-1099'],
  irs: ['auditorias', 'verificacion-identidad', 'acuerdos-pago', 'solucion-deudas', 'transcripciones'],
  'itin-ein': ['renovar-itin', 'solicitar-ein'],
  // El pilar /negocio/ se queda con la imagen `negocio` del megamenú.
  negocio: ['asesoria-impuestos-negocio', 'creacion-licencia', 'renovacion-licencia', 'permisos-ciudad-condado'],
  // El pilar /bienes-raices/ se queda con la imagen `bienes-raices` del megamenú.
  'bienes-raices': ['comprar-casa', 'comprar-terreno'],
  // `servicios-dmv` = pilar /dmv/ (la imagen `dmv` del megamenú queda solo en el megamenú).
  dmv: [
    'servicios-dmv', 'citas-dmv', 'formularios-dmv', 'registracion-vehiculo',
    'duplicado-titulo', 'permiso-conducir', 'traducciones-dmv',
  ],
  // Pilares: `formularios-corte` = /corte/ y `otros-servicios` = /otros/.
  corte: ['formularios-corte', 'divorcios', 'custodia-ninos', 'ordenes-proteccion', 'small-claims', 'traducciones-corte'],
  otros: [
    'otros-servicios', 'tickets-transito', 'aplicacion-empleo', 'desempleo',
    'duplicado-actas', 'ayuda-citas', 'copias-impresiones-fax',
  ],
  'notary-public': [
    'carta-poder', 'permiso-salida-menores', 'autorizacion-vehiculo-corralon', 'titulos-casas-moviles',
    'contrato-renta', 'contrato-pago', 'testamentos', 'quit-claim-deed', 'correccion-nombre',
    'apostillas-actas', 'apostilla-carta-poder', 'apostilla-permiso-viaje-menores',
  ],
  // `tramites-en-espanol` = pilar /inmigracion/. peticiones-familiares y
  // traducciones-certificadas se quedan con la imagen del megamenú.
  inmigracion: [
    'tramites-en-espanol', 'ciudadania-americana', 'renovacion-daca', 'residencia-permanente',
    'renovacion-residencia', 'permiso-trabajo', 'renovacion-permiso-trabajo', 'asilo',
    'pasaporte-americano', 'pasaporte-otros-paises', 'tarjeta-social-security',
    'affidavit-of-support', 'cartas-buena-moral', 'formularios-inmigracion',
  ],
};

// Recorte previo (fracciones de la imagen fuente) si el sujeto sale chico o si
// Higgsfield entregó una foto apaisada rellenada con franjas arriba y abajo.
// Se mantiene 4:5: el alto se calcula desde el ancho. `top` = borde superior;
// sin `top`, se usa `bottom` = margen inferior.
const CROPS = {
  // Franjas de relleno: beige arriba y otra imagen abajo (foto real entre 20% y 79% del alto)
  'taxes/enmiendas': { left: 0.325, top: 0.204, width: 0.577 },
  // Franjas desenfocadas arriba y abajo (foto real entre 23% y 78%); quita también la cara de perfil
  'taxes/formularios-1099': { left: 0.35, top: 0.236, width: 0.536 },
  // Notary Public: franjas de relleno (foto real entre los % indicados del alto)
  'notary-public/carta-poder': { left: 0.15, top: 0.21, width: 0.585 }, // 20–80%; quita la mejilla de la mujer
  'notary-public/titulos-casas-moviles': { left: 0.25, top: 0.22, width: 0.56 }, // 21–79%
  'notary-public/contrato-pago': { left: 0.2, top: 0.23, width: 0.54 }, // 22–78%
  'notary-public/apostilla-carta-poder': { left: 0.14, top: 0.16, width: 0.62 }, // 15–79%
  'notary-public/apostilla-permiso-viaje-menores': { left: 0.22, top: 0.24, width: 0.52 }, // 23–77%
  // Inmigración: franjas de relleno (foto real entre los % indicados del alto)
  'inmigracion/ciudadania-americana': { left: 0.32, top: 0.237, width: 0.53 }, // 23–77%
  'inmigracion/renovacion-daca': { left: 0.14, top: 0.237, width: 0.52 }, // 24–76%
  'inmigracion/renovacion-permiso-trabajo': { left: 0.2, top: 0.2, width: 0.555 }, // 20–76%; quita el mentón del borde
  'inmigracion/asilo': { left: 0.38, top: 0.25, width: 0.48 }, // 25–74%
  'inmigracion/tarjeta-social-security': { left: 0.25, top: 0.208, width: 0.57 }, // 21–78%
  'inmigracion/formularios-inmigracion': { left: 0.3, top: 0.236, width: 0.535 }, // 23–78%
  // Negocio: franjas de relleno (foto real entre los % indicados del alto)
  'negocio/creacion-licencia': { left: 0.25, top: 0.202, width: 0.575 }, // 20–78%
  'negocio/renovacion-licencia': { left: 0.15, top: 0.198, width: 0.6 }, // 19–81%
  // DMV: franjas de relleno (foto real entre los % indicados del alto)
  'dmv/formularios-dmv': { left: 0.36, top: 0.256, width: 0.5 }, // 25–77%
  'dmv/registracion-vehiculo': { left: 0.2, top: 0.204, width: 0.59 }, // 20–80%
  // DMV: caras que no se pidieron
  'dmv/citas-dmv': { left: 0, bottom: 0, width: 0.8 }, // perfil de la trabajadora a la derecha
  'dmv/servicios-dmv': { left: 0.18, top: 0.25, width: 0.74 }, // cabeza del hombre dentro del carro
  // Otros: franjas de relleno (foto real entre 20% y 80% del alto)
  'otros/otros-servicios': { left: 0.22, top: 0.205, width: 0.57 },
  // Otros: caras que no se pidieron
  'otros/tickets-transito': { left: 0.17, bottom: 0, width: 0.83 }, // perfil del conductor a la izquierda
  'otros/desempleo': { left: 0.05, bottom: 0, width: 0.9 }, // mentón en el borde superior
  // Inmigración: caras parciales en el borde (el usuario pidió recortarlas, 2026-12-03)
  'inmigracion/tramites-en-espanol': { left: 0.13, bottom: 0, width: 0.87 }, // perfil a la izquierda
  'inmigracion/renovacion-residencia': { left: 0, bottom: 0, width: 0.9 }, // nariz y boca arriba a la derecha
  'inmigracion/pasaporte-otros-paises': { left: 0, bottom: 0, width: 0.88 }, // mejilla a la derecha
};

// Zonas a desenfocar (fracciones de la imagen fuente) cuando la imagen muestra
// una cara reconocible que no se pidió: pantallas y portarretratos.
// (testamentos y carta-poder: el usuario aprobó las caras tal cual, 2026-12-02)
const BLURS = {
  // Fotos con caras en el corcho, arriba a la izquierda (2026-12-04)
  'dmv/permiso-conducir': [{ left: 0, top: 0, width: 0.45, height: 0.24 }],
  // Foto de la credencial sobre la mesa (2026-12-04)
  'otros/duplicado-actas': [{ left: 0.39, top: 0.65, width: 0.12, height: 0.08, feather: 0.3 }],
  // Frente del conductor en el retrovisor (2026-12-04)
  'otros/tickets-transito': [{ left: 0.84, top: 0.13, width: 0.16, height: 0.14, feather: 0.15 }],
  // Logo de una app de PDF en la pantalla del celular (2026-12-04)
  'otros/copias-impresiones-fax': [{ left: 0.27, top: 0.745, width: 0.21, height: 0.115, feather: 0.25, sigma: 90 }],
};

async function blurred(file, id) {
  const zones = BLURS[id];
  if (!zones) return file;
  const { width: W, height: H } = await sharp(file).metadata();
  const patches = await Promise.all(zones.map(async (z) => {
    const r = { left: Math.round(W * z.left), top: Math.round(H * z.top), width: Math.round(W * z.width), height: Math.round(H * z.height) };
    const patch = sharp(file).extract(r).blur(z.sigma ?? 40).removeAlpha();
    if (!z.feather) return { input: await patch.toBuffer(), left: r.left, top: r.top };
    // Borde suave: máscara blanca al centro que se desvanece hacia los bordes
    // (`feather` = fracción del lado menor de la zona; `sigma` = fuerza del desenfoque, 40 por defecto).
    const f = Math.round(Math.min(r.width, r.height) * z.feather);
    const inner = await sharp({ create: { width: r.width - 2 * f, height: r.height - 2 * f, channels: 3, background: '#fff' } }).png().toBuffer();
    // sharp aplica composite al final: primero se arma la máscara y después se desenfoca
    const hard = await sharp({ create: { width: r.width, height: r.height, channels: 3, background: '#000' } })
      .composite([{ input: inner, left: f, top: f }]).png().toBuffer();
    const mask = await sharp(hard).blur(Math.max(0.3, f / 3)).extractChannel(0).png().toBuffer();
    // joinChannel en un paso aparte: en el mismo pipeline, removeAlpha borraría la máscara
    const input = await sharp(await patch.png().toBuffer()).joinChannel(mask).png().toBuffer();
    return { input, left: r.left, top: r.top };
  }));
  return sharp(file).composite(patches).png().toBuffer();
}

async function cropped(file, id) {
  const c = CROPS[id];
  if (!c) return file;
  const { width: W, height: H } = await sharp(file).metadata();
  const width = Math.round(W * c.width);
  const height = Math.round(width * 1.25);
  const top = c.top !== undefined ? Math.round(H * c.top) : H - height - Math.round(H * c.bottom);
  return sharp(file).extract({ left: Math.round(W * c.left), top, width, height }).toBuffer();
}

const [group, src] = process.argv.slice(2);
const keys = GROUPS[group];
if (!keys || !src) {
  console.error(`Uso: node scripts/build-service-images.mjs <grupo> <dirFuente>\nGrupos: ${Object.keys(GROUPS).join(', ')}`);
  process.exit(1);
}
const out = join('src/assets/images', group);
mkdirSync(out, { recursive: true });

const files = readdirSync(src).filter((f) => /\.(png|jpe?g|webp)$/i.test(f) && !/-refe\./i.test(f));
const found = new Set();

for (const f of files) {
  const key = parse(f).name.toLowerCase();
  if (!keys.includes(key)) {
    console.warn(`Ignorado (clave desconocida): ${f}`);
    continue;
  }
  found.add(key);
  const dest = join(out, `datamultiservices-${group}-${key}-las-vegas.webp`);
  // 4:5 al ancho máximo que pide ServiceHero (widths hasta 1080).
  await sharp(await cropped(await blurred(join(src, f), `${group}/${key}`), `${group}/${key}`))
    .resize(1080, 1350, { fit: 'cover', position: 'centre' })
    .webp({ quality: 80 })
    .toFile(dest);
  console.log(`${dest}  ${Math.round(statSync(dest).size / 1024)} KB`);
}

const missing = keys.filter((k) => !found.has(k));
if (missing.length) console.log(`\nFaltan (${missing.length}): ${missing.join(', ')}`);
