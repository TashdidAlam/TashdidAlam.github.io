// One-off helper: node scripts/prepare-images.mjs <folder with badge pngs> <photo.jpg>
// Shrinks the certification badges and crops the portrait.
import sharp from 'sharp';
const [dir, photo] = process.argv.slice(2);
for (const n of ['aws', 'terraform', 'google', 'github'])
  await sharp(`${dir}/${n}.png`).resize(240, 240, { fit: 'contain', background: '#0000' }).webp({ quality: 88 }).toFile(`src/assets/certs/${n}.webp`);
await sharp(photo).extract({ left: 780, top: 760, width: 1760, height: 2100 }).resize(880).jpeg({ quality: 88, mozjpeg: true }).toFile('src/assets/tashdid.jpg');
