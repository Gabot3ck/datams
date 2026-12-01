// Genera las imágenes del megamenú (una por subcategoría) desde una carpeta fuente.
// Uso: node scripts/build-megamenu-images.mjs <dirFuente>
// Cada archivo fuente se llama como su clave (p. ej. taxes-personales.png).
// Claves y prompts: docs/megamenu-images/PROMPTS.md. Las salidas se commitean.
import sharp from 'sharp';
import { mkdirSync, readdirSync, statSync } from 'node:fs';
import { join, parse } from 'node:path';

export const KEYS = [
  'taxes-personales', 'taxes-negocio', 'ayuda-irs',
  'itin-ein',
  'notary-poderes', 'notary-documentos', 'notary-apostillas',
  'inmigracion-tramites', 'inmigracion-documentos',
  'bienes-raices',
  'negocio', 'dmv', 'corte', 'otros',
];

// Recorte previo (fracciones de la imagen fuente) cuando el sujeto sale chico a 320px.
// Se mantiene 4:5: el alto se calcula desde el ancho. `bottom` = margen inferior.
const CROPS = {
  'bienes-raices': { left: 0.12, width: 0.7, bottom: 0.05 }, // familia más grande, menos cielo
  negocio: { left: 0.08, width: 0.9, bottom: 0 }, // quita la nariz del cliente y el mentón de la dueña (borde superior)
};

async function cropped(file, key) {
  const c = CROPS[key];
  if (!c) return file;
  const { width: W, height: H } = await sharp(file).metadata();
  const width = Math.round(W * c.width);
  const height = Math.round(width * 1.25);
  const top = H - height - Math.round(H * c.bottom);
  return sharp(file).extract({ left: Math.round(W * c.left), top, width, height }).toBuffer();
}

const src = process.argv[2];
if (!src) {
  console.error('Falta la carpeta fuente: node scripts/build-megamenu-images.mjs ../datams/megamenu');
  process.exit(1);
}
const out = 'src/assets/images/megamenu';
mkdirSync(out, { recursive: true });

const files = readdirSync(src).filter((f) => /\.(png|jpe?g|webp)$/i.test(f));
const found = new Set();

for (const f of files) {
  const key = parse(f).name.toLowerCase();
  if (!KEYS.includes(key)) {
    console.warn(`Ignorado (clave desconocida): ${f}`);
    continue;
  }
  found.add(key);
  const dest = join(out, `datamultiservices-${key}.webp`);
  // 4:5 a 2x del ancho máximo en pantalla (320px) con margen para pantallas 3x.
  await sharp(await cropped(join(src, f), key))
    .resize(960, 1200, { fit: 'cover', position: 'centre' })
    .webp({ quality: 80 })
    .toFile(dest);
  console.log(`${dest}  ${Math.round(statSync(dest).size / 1024)} KB`);
}

const missing = KEYS.filter((k) => !found.has(k));
if (missing.length) console.log(`\nFaltan (${missing.length}): ${missing.join(', ')}`);
