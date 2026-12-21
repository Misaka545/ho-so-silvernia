// Cắt khung và nén ảnh Bảng bằng chứng từ assets-src/ vào public/assets/.
// Không phóng to ảnh: giữ kích thước gốc lớn nhất có được (bảng 888×476 sau khi cắt khung, manh mối 374×211).
import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const src = 'assets-src/evidence';
const out = 'public/assets';
await mkdir(join(out, 'boards'), { recursive: true });
await mkdir(join(out, 'clues'), { recursive: true });

const frame = { left: 56, top: 46, width: 888, height: 476 };
// Một số bảng (vụ phụ kiểu "Side") có khung 1204×676: cắt phần tranh rồi thu về 888×476 cho đồng bộ.
const frameWide = { left: 70, top: 52, width: 1064, height: 570 };
const cut = async p => {
  const { width } = await sharp(p).metadata();
  // Bảng của mục Curious Deduction (1008×540) không có khung: chỉ thu nhỏ.
  if (width === 1008) return sharp(p).resize(888, 476);
  // Bảng của mục Old Tales (1148×608) có viền tối mờ quanh mép: cắt bớt viền rồi thu nhỏ.
  // Ảnh vụ của mục Main Cases trên SilverPalace.life (1280×720) không có khung: cắt giữa cho đúng tỉ lệ rồi thu nhỏ.
  if (width === 1280) return sharp(p).resize(888, 476, { fit: 'cover' });
  if (width === 1148) return sharp(p).extract({ left: 26, top: 10, width: 1096, height: 587 }).resize(888, 476);
  return width > 1100 ? sharp(p).extract(frameWide).resize(888, 476) : sharp(p).extract(frame);
};
for (const f of await readdir(src)) {
  const inPath = join(src, f);
  if (f.startsWith('board-')) {
    await (await cut(inPath)).webp({ quality: 94, effort: 6, smartSubsample: true }).toFile(join(out, 'boards', f));
    await (await cut(inPath)).resize(48).blur(1).webp({ quality: 50 }).toFile(join(out, 'boards', f.replace('.webp', '-lqip.webp')));
  } else if (f.startsWith('clue-')) {
    await sharp(inPath).trim({ threshold: 1 }).webp({ quality: 94, alphaQuality: 100, effort: 6, smartSubsample: true }).toFile(join(out, 'clues', f));
  }
}
console.log('done');
