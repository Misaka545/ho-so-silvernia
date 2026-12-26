// Ảnh vụ án và manh mối: khung giữ chỗ, cắt ảnh bằng CSS theo ô ghi trong data/images.js.
import { VERSION, BOARD_CROP, CLUE_CROP, CLUE_CROP_ODD, LQIP, MOTION } from './data/images.js';

const loaded = new Set();
const BOARD = [888, 476], CLUE = [374, 211];
const media = path => `./assets/${path}?v=${VERSION}`;
export const lqip = code => `data:image/webp;base64,${LQIP[code]}`;

// Đặt ô cắt nằm gọn giữa khung, như object-fit: contain.
function fit([w, h, x, y, cw, ch], [bw, bh]) {
  const k = Math.min(bw / cw, bh / ch), pc = (v, of) => +(v / of * 100).toFixed(3) + '%';
  return `width:${pc(w * k, bw)};left:${pc((bw - cw * k) / 2 - x * k, bw)};top:${pc((bh - ch * k) / 2 - y * k, bh)}`;
}
function shot(src, crop, box, { cls = '', alt = '', attrs = '', bg = '', defer = false, motion = '' } = {}) {
  const ok = loaded.has(src);
  return `<span class="shot ${cls}${ok ? ' ok' : defer ? ' idle' : ''}"${bg ? ` style="--lq:url(${bg})"` : ''}${motion ? ` data-motion="${motion}"` : ''}><img ${defer && !ok ? 'data-src' : 'src'}="${src}" alt="${alt}" width="${crop[0]}" height="${crop[1]}" style="${fit(crop, box)}" decoding="async" draggable="false" ${attrs}></span>`;
}
export const boardSrc = code => media(`boards/board-${code}.webp`);
export const boardShot = (cs, o) => shot(boardSrc(cs.code), BOARD_CROP[cs.code], BOARD, { bg: lqip(cs.code), motion: MOTION.includes(cs.code) ? media(`motion/cover-${cs.code}.mp4`) : '', ...o });
export const clueShot = (cs, k) => shot(`./assets/clues/clue-${cs.code}-${k}.webp?v=${VERSION}`, CLUE_CROP_ODD[`${cs.code}-${k}`] || CLUE_CROP, CLUE, { cls: 'clue-img', attrs: 'fetchpriority="low"' });

// Bắt đầu tải ảnh đang hoãn (data-src).
export function loadShot(el, priority = 'auto') {
  const img = el?.querySelector('img[data-src]');
  if (!img) return;
  img.fetchPriority = priority;
  const box = img.closest('.shot');
  box.classList.remove('idle');
  if (loaded.has(img.dataset.src)) box.classList.add('ok');
  img.src = img.dataset.src;
  img.removeAttribute('data-src');
}

// Tải trước lúc rảnh, mỗi lượt ba ảnh, bỏ qua khi máy bật tiết kiệm dữ liệu.
const saveData = navigator.connection?.saveData;
const rest = window.requestIdleCallback ? f => requestIdleCallback(f, { timeout: 800 }) : f => setTimeout(f, 60);
export function idleLoad(jobs) {
  if (saveData) return;
  const next = () => { const job = jobs.shift(); if (job) Promise.resolve(job()).finally(() => rest(next)); };
  for (let i = 0; i < 3; i++) rest(next);
}
export const loadDone = el => new Promise(done => {
  const img = el.querySelector('img');
  if (img.complete && !img.dataset.src) return done();
  for (const t of ['load', 'error']) img.addEventListener(t, done, { once: true });
});
// Tải ảnh của trang chưa mở vào bộ nhớ đệm.
export const warm = src => loaded.has(src) ? null : new Promise(done => {
  const img = new Image();
  img.fetchPriority = 'low';
  img.onload = img.onerror = done;
  img.src = src;
});
// load và error không nổi bọt nên nghe ở pha capture.
const settle = e => {
  const box = e.target.closest?.('.shot');
  if (!box) return;
  if (e.type === 'error') { box.classList.add('ok'); return; }
  loaded.add(e.target.getAttribute('src'));
  // Chờ giải nén xong mới hiện, tránh chớp ô trống.
  const show = () => box.classList.add('ok');
  e.target.decode().then(show, show);
};
document.addEventListener('load', settle, true);
document.addEventListener('error', settle, true);
