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
};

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
  await sharp(await cropped(join(src, f), `${group}/${key}`))
    .resize(1080, 1350, { fit: 'cover', position: 'centre' })
    .webp({ quality: 80 })
    .toFile(dest);
  console.log(`${dest}  ${Math.round(statSync(dest).size / 1024)} KB`);
}

const missing = keys.filter((k) => !found.has(k));
if (missing.length) console.log(`\nFaltan (${missing.length}): ${missing.join(', ')}`);
