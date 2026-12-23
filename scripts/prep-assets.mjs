// Chép ảnh Bảng bằng chứng từ assets-src/ vào public/assets/ và ghi src/data/images.js.
// Ảnh giữ nguyên từng byte của file gốc: file gốc đã nén một lần, nén lại vừa giảm chất lượng vừa nặng hơn.
// Phần khung hay viền trong suốt cần bỏ được ghi thành ô cắt [rộng, cao, x, y, rộng ô, cao ô] và cắt bằng CSS (xem src/img.js).
import sharp from 'sharp';
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile, rm, mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const src = 'assets-src/evidence';
const out = 'public/assets';

// Ô tranh của bảng theo cỡ file gốc, lấn vào 1px để mép khung không lem vào tranh.
const boardCrop = (w, h) => ({
  640: [w, h, 0, 0, w, 343],                           // Main Cases: khung hình đầu của ảnh động ghi từ game
  1000: [w, h, 57, 47, 886, 474],                      // khung thường
  1008: [w, h, 0, 0, w, h],                            // Curious Deduction: không khung
  1148: [w, h, 27, 11, 1094, 585],                     // Old Tales: viền tối mờ quanh mép
  1204: [w, h, 71, 53, 1062, 568]                      // vụ phụ kiểu "Side"
})[w];

for (const d of ['boards', 'clues']) {
  await rm(join(out, d), { recursive: true, force: true });
  await mkdir(join(out, d), { recursive: true });
}
const files = (await readdir(src)).filter(f => /^(board|bg|clue)-.+\.webp$/.test(f)).sort();
const boards = {}, clues = {}, lqip = {}, hash = createHash('sha256');
for (const f of files) {
  const buf = await readFile(join(src, f));
  hash.update(f).update(buf);
  // bg-: hoạ tiết nền của Bảng bằng chứng (Vụ án chính), dùng nguyên ảnh.
  if (f.startsWith('bg-')) { await writeFile(join(out, 'boards', f), buf); continue; }
  const { width: w, height: h } = await sharp(buf).metadata();
  const key = f.replace(/^(board|clue)-|\.webp$/g, '');
  if (f.startsWith('board-')) {
    const c = boardCrop(w, h);
    if (!c) throw new Error(`${f}: chưa có ô cắt cho cỡ ${w}×${h}`);
    boards[key] = c;
    const tiny = await sharp(buf).extract({ left: c[2], top: c[3], width: c[4], height: c[5] }).resize(48, 26, { fit: 'fill' }).blur(1).webp({ quality: 50 }).toBuffer();
    lqip[key] = tiny.toString('base64');
    await writeFile(join(out, 'boards', f), buf);
  } else {
    const { info: i } = await sharp(buf).trim({ threshold: 1 }).toBuffer({ resolveWithObject: true });
    clues[key] = [w, h, -i.trimOffsetLeft || 0, -i.trimOffsetTop || 0, i.width, i.height];
    await writeFile(join(out, 'clues', f), buf);
  }
}
// Ảnh động và phim phát lại (cover-<mã vụ>.mp4, film-<mã vụ>-<số>.mp4) để thẳng trong public/assets/motion, không có bản gốc riêng.
const motion = [];
for (const f of (await readdir(join(out, 'motion'))).sort()) {
  hash.update(f).update(await readFile(join(out, 'motion', f)));
  if (f.startsWith('cover-')) motion.push(+f.slice(6, 10));
}
// Phần lớn manh mối chung một ô cắt: chỉ ghi những ảnh khác ô đó.
const count = {};
for (const c of Object.values(clues)) count[c] = (count[c] || 0) + 1;
const common = Object.entries(count).sort((a, b) => b[1] - a[1])[0][0];
const odd = Object.fromEntries(Object.entries(clues).filter(([, c]) => String(c) !== common));
await writeFile('src/data/images.js', `// File do scripts/prep-assets.mjs sinh ra, không sửa tay.
// VERSION: mã theo nội dung ảnh, gắn vào địa chỉ để trình duyệt giữ ảnh lâu dài mà vẫn nhận ảnh mới khi ảnh đổi.
export const VERSION = '${hash.digest('hex').slice(0, 8)}';
export const BOARD_CROP = ${JSON.stringify(boards)};
export const CLUE_CROP = [${common}];
export const CLUE_CROP_ODD = ${JSON.stringify(odd)};
// Các vụ có ảnh động.
export const MOTION = ${JSON.stringify(motion)};
// Bản thu nhỏ 48px của ảnh vụ án, hiện mờ trong lúc chờ ảnh thật.
export const LQIP = ${JSON.stringify(lqip)};
`);
console.log('done', files.length);
