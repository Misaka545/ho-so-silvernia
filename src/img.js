// Ảnh vụ án và manh mối: khung giữ chỗ có hiệu ứng chờ, ảnh gốc được cắt bằng CSS theo ô ghi trong data/images.js.
import { VERSION, BOARD_CROP, CLUE_CROP, CLUE_CROP_ODD, LQIP, MOTION } from './data/images.js';

const loaded = new Set();
const BOARD = [888, 476], CLUE = [374, 211];
const media = path => `./assets/${path}?v=${VERSION}`;
export const lqip = code => `data:image/webp;base64,${LQIP[code]}`;

// Đặt ảnh sao cho ô cắt nằm gọn giữa khung (như object-fit: contain, nhưng tính trên ô cắt).
function fit([w, h, x, y, cw, ch], [bw, bh]) {
  const k = Math.min(bw / cw, bh / ch), pc = (v, of) => +(v / of * 100).toFixed(3) + '%';
  return `width:${pc(w * k, bw)};left:${pc((bw - cw * k) / 2 - x * k, bw)};top:${pc((bh - ch * k) / 2 - y * k, bh)}`;
}
function shot(src, crop, box, { cls = '', alt = '', attrs = '', bg = '', defer = false, motion = '' } = {}) {
  const ok = loaded.has(src);
  return `<span class="shot ${cls}${ok ? ' ok' : ''}"${bg ? ` style="--lq:url(${bg})"` : ''}${motion ? ` data-motion="${motion}"` : ''}><img ${defer && !ok ? 'data-src' : 'src'}="${src}" alt="${alt}" width="${crop[0]}" height="${crop[1]}" style="${fit(crop, box)}" decoding="async" draggable="false" ${attrs}></span>`;
}
export const boardShot = (cs, o) => shot(`./assets/boards/board-${cs.code}.webp?v=${VERSION}`, BOARD_CROP[cs.code], BOARD, { bg: lqip(cs.code), motion: MOTION.includes(cs.code) ? media(`motion/cover-${cs.code}.mp4`) : '', ...o });
export const boardBg = cs => media(`boards/bg-${cs.code}.webp`);
export const filmSrc = (cs, i) => media(`motion/film-${cs.code}-${i}.mp4`);
export const clueShot = (cs, k) => shot(`./assets/clues/clue-${cs.code}-${k}.webp?v=${VERSION}`, CLUE_CROP_ODD[`${cs.code}-${k}`] || CLUE_CROP, CLUE, { cls: 'clue-img', attrs: 'loading="lazy"' });

// Ảnh hoãn tải (data-src) chỉ bắt đầu tải khi được gọi tới.
export function loadShot(el, priority = 'auto') {
  const img = el?.querySelector('img[data-src]');
  if (!img) return;
  img.fetchPriority = priority;
  if (loaded.has(img.dataset.src)) el.querySelector('.shot').classList.add('ok');
  img.src = img.dataset.src;
  img.removeAttribute('data-src');
}
// load và error không nổi bọt nên nghe ở pha capture, một lần cho cả trang.
const settle = e => {
  const box = e.target.closest?.('.shot');
  if (!box) return;
  if (e.type === 'load') loaded.add(e.target.getAttribute('src'));
  box.classList.add('ok');
};
document.addEventListener('load', settle, true);
document.addEventListener('error', settle, true);
