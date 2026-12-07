// Convierte una foto retocada del FAQ al formato del sitio: WebP 1080×1440 (4:5).
// Uso: node scripts/build-faq-images.mjs <archivoFuente> [clave]
//   clave = asesor (por defecto) → src/assets/images/faq/datamultiservices-preguntas-frecuentes-asesor-las-vegas.webp
// Qué foto va en cada categoría: src/lib/faq-images.ts. Prompts: docs/faq-images/PROMPTS.md.
import sharp from 'sharp';

const OUTPUTS = {
  asesor: 'src/assets/images/faq/datamultiservices-preguntas-frecuentes-asesor-las-vegas.webp',
};

const [src, key = 'asesor'] = process.argv.slice(2);
if (!src || !OUTPUTS[key]) {
  console.error(`Uso: node scripts/build-faq-images.mjs <archivoFuente> [${Object.keys(OUTPUTS).join('|')}]`);
  process.exit(1);
}

const { width, height } = await sharp(src).metadata();
if (width < 1080 || height < 1440) {
  console.warn(`Aviso: la fuente mide ${width}×${height}; se ampliará y puede verse blanda (ideal ≥ 1080×1440).`);
}

// Recorte 4:5 centrado en horizontal y pegado arriba (como el FAQ: object-top), para no cortar la cabeza.
await sharp(src)
  .resize(1080, 1440, { fit: 'cover', position: 'north' })
  .webp({ quality: 82 })
  .toFile(OUTPUTS[key]);
console.log(`Listo: ${OUTPUTS[key]}`);
