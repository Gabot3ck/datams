// Genera las fotos de la página Nosotros desde la carpeta del cliente.
// Uso: node scripts/build-team-photos.mjs <dirFuente>   (p. ej. "../datams/team")
// Se corre a mano cuando cambian las fotos; las salidas se commitean.
import sharp from 'sharp';
import { existsSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const src = process.argv[2];
if (!src) {
  console.error('Falta la carpeta fuente: node scripts/build-team-photos.mjs ../datams/team');
  process.exit(1);
}
const out = 'src/assets/images/team';
mkdirSync(out, { recursive: true });

const n = (f) => join(src, 'nosotros', `WhatsApp Image 2026-06-22 at ${f}.jpeg`);

// `retouched`: versión retocada con IA (oficina desenfocada, sin placa; docs/team-photos/PROMPTS.md).
// Las asesor_N van por la posición en la página, no por el id del retrato; desde el retrato 6, por nombre.
// El retrato 4 (Anarella Montero) salió de la página el 2026-12-28.
// Si existe, reemplaza a la original y el parche de la placa ya no hace falta.
// `crop` (fracciones de la retocada) iguala el tamaño de la cara en la grilla:
// top/height = franja vertical, cx = centro horizontal. Sin crop: alto completo, centrado.
const PORTRAITS = [
  { id: 1, file: n('1.20.29 PM'), retouched: 'asesor_1_retocado.png', crop: { top: 0, height: 0.78, cx: 0.5 } },
  { id: 2, file: n('1.19.26 PM (2)'), retouched: 'asesor_3_retocado.png' },
  // Lleva una placa de otra empresa ("Professional Multiservices · David Takamura"):
  // sin retocada, se tapa con un parche del color de la chaqueta (ver DECISIONES-NEGOCIO P19).
  {
    id: 3,
    file: n('1.19.26 PM'),
    patch: { left: 1700, top: 2930, width: 630, height: 380 },
    retouched: 'asesor_2_retocado.png',
    crop: { top: 0.04, height: 0.8, cx: 0.47 },
  },
  { id: 5, file: n('1.20.30 PM (4)'), retouched: 'asesor_5_retocado.png' },
  { id: 6, file: join(src, 'nosotros', 'Sulymar_ramirez.jpeg'), retouched: 'sulymar_ramirez_retocado.png', crop: { top: 0.09, height: 0.86, cx: 0.5 } },
];

async function patched(file, rect) {
  const img = sharp(file);
  // Color de la chaqueta: promedio de una franja justo debajo de la placa.
  // (stats() ignora extract() en la misma cadena: hay que pasar por un buffer.)
  const sample = await sharp(file)
    .extract({ left: rect.left + 150, top: rect.top + rect.height + 90, width: rect.width - 300, height: 120 })
    .toBuffer();
  const [r, g, b] = (await sharp(sample).stats()).channels.map((c) => Math.round(c.mean));
  // Parche con bordes suaves: rectángulo opaco al centro que se desvanece hacia afuera.
  const pad = 40;
  const mask = Buffer.from(
    `<svg width="${rect.width + pad * 2}" height="${rect.height + pad * 2}"><filter id="b"><feGaussianBlur stdDeviation="14"/></filter>` +
      `<rect x="${pad}" y="${pad}" width="${rect.width}" height="${rect.height}" rx="24" fill="rgb(${r},${g},${b})" filter="url(#b)"/></svg>`
  );
  return img.composite([{ input: mask, left: rect.left - pad, top: rect.top - pad }]).toBuffer();
}

function report(path) {
  return sharp(path)
    .metadata()
    .then((m) => console.log(`${path}  ${m.width}x${m.height}  ${Math.round(statSync(path).size / 1024)} KB`));
}

// Recorte 3:4 según `crop`; sin crop, alto completo y centrado.
async function framed(input, crop = { top: 0, height: 1, cx: 0.5 }) {
  const { width: W, height: H } = await sharp(input).metadata();
  const h = Math.min(H, Math.round(H * crop.height));
  const w = Math.min(W, Math.round((h * 3) / 4));
  const left = Math.max(0, Math.min(W - w, Math.round(W * crop.cx - w / 2)));
  const top = Math.max(0, Math.min(H - h, Math.round(H * crop.top)));
  return sharp(input).extract({ left, top, width: w, height: h });
}

for (const p of PORTRAITS) {
  const r = join(src, 'nosotros', p.retouched);
  const dest = join(out, `datamultiservices-asesor-${p.id}.webp`);
  if (existsSync(r)) {
    console.log(`retrato ${p.id}: retocado (${p.retouched})`);
    await (await framed(r, p.crop)).resize(720, 960).webp({ quality: 80 }).toFile(dest);
  } else {
    console.log(`retrato ${p.id}: original`);
    const input = p.patch ? await patched(p.file, p.patch) : p.file;
    await sharp(input).resize(720, 960, { fit: 'cover', position: 'top' }).webp({ quality: 80 }).toFile(dest);
  }
  await report(dest);
}

const group = join(out, 'datamultiservices-equipo-las-vegas.webp');
await sharp(n('1.20.30 PM (3)')).webp({ quality: 82 }).toFile(group);
await report(group);
