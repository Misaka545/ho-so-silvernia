// Bảng bằng chứng của mục Vụ án chính: các tấm giấy và ảnh manh mối nối nhau từ trái sang phải như trong game,
// kéo ngang để xem. Bấm một ô thì tới bước suy luận tương ứng ở dưới.
import { boardShot, clueShot, boardBg, filmSrc } from './img.js';
import { setMotion, makeVideo } from './motion.js';

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const WIRE = '<i class="ev-wire" aria-hidden="true"></i>';
const STAR = '<svg class="ev-star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0l1.9 7.4L20.5 3.5l-3.9 6.6L24 12l-7.4 1.9 3.9 6.6-6.6-3.9L12 24l-1.9-7.4-6.6 3.9 3.9-6.6L0 12l7.4-1.9L3.5 3.5l6.6 3.9z"/></svg>';
const CAM = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm8 1a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM3 11.5h13V20H3zm14 3 4-2.5v7.5l-4-2.5z"/></svg>';

export function boardHTML(cs, map) {
  const byKey = Object.fromEntries(cs.clues.map(c => [c.k, c]));
  const stepOf = k => cs.deduction.steps.findIndex(st => st.uses.includes(k));
  const clue = k => `<button class="ev-clue" type="button" data-go="b${stepOf(k)}">${clueShot(cs, k)}<span>${esc(byKey[k].vn)}</span></button>`;
  const cell = c => {
    if (c.par) return `<div class="ev-col is-par">${c.par.map(f => `<div class="ev-branch">${flow(f)}</div>`).join('')}</div>`;
    if (Array.isArray(c)) return c.length > 1 ? `<div class="ev-col">${c.map(k => `<div class="ev-branch">${clue(k)}</div>`).join('')}</div>` : clue(c[0]);
    return `<button class="ev-note" type="button" data-go="b${c.s}">${STAR}<span>${esc(c.t)}</span></button>`;
  };
  const flow = f => f.map(cell).join(WIRE);
  return `<div class="ev" data-reveal>
    <div class="ev-bg" style="background-image:url('${boardBg(cs)}')" aria-hidden="true"></div>
    <div class="ev-scroll" tabindex="0" role="region" aria-label="Sơ đồ Bảng bằng chứng, cuộn ngang để xem">
      <div class="ev-flow">
        <figure class="ev-pic">
          <div class="ev-frame">${boardShot(cs, { attrs: 'loading="lazy"' })}</div>
          <button class="ev-play" type="button">${CAM}<span>Xem đoạn phim</span></button>
          <figcaption aria-live="polite"></figcaption>
        </figure>
        ${WIRE}${flow(map.flow)}
      </div>
    </div>
  </div>`;
}

export function wireBoard(root, cs, map) {
  const box = root.querySelector('.ev-scroll');
  // Kéo bằng chuột; cảm ứng và touchpad dùng cuộn gốc của trình duyệt.
  let drag = null, moved = false;
  box.addEventListener('pointerdown', e => {
    moved = false;
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag = { x: e.clientX, left: box.scrollLeft, id: e.pointerId };
  });
  box.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!moved && Math.abs(dx) > 6) { moved = true; box.classList.add('dragging'); box.setPointerCapture(drag.id); }
    if (moved) box.scrollLeft = drag.left - dx;
  });
  const end = () => { drag = null; box.classList.remove('dragging'); };
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => box.addEventListener(n, end));
  box.addEventListener('dragstart', e => e.preventDefault());
  // Vừa kéo xong thì không tính là bấm vào ô.
  box.addEventListener('click', e => { if (moved) { moved = false; e.stopPropagation(); e.preventDefault(); } }, true);
  // Vuốt ngang bằng touchpad: không để Lenis chặn mất phần cuộn ngang (giống carousel ở trang chủ).
  box.addEventListener('wheel', e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) e.stopPropagation(); }, { passive: true });

  // Đoạn phim phát lại: chạy lần lượt các đoạn, lời dẫn hiện bên dưới, hết thì trở về ảnh động.
  const shot = box.querySelector('.ev-pic .shot'), btn = box.querySelector('.ev-play'), say = box.querySelector('figcaption');
  let film = null;
  const stop = () => {
    film?.remove(); film = null;
    say.textContent = '';
    btn.querySelector('span').textContent = 'Xem đoạn phim';
    setMotion(shot, true);
  };
  const play = i => {
    if (i >= map.films.length) return stop();
    const old = film;
    film = makeVideo(filmSrc(cs, i + 1), false);
    film.classList.add('film');
    film.addEventListener('playing', () => old?.remove(), { once: true });
    film.addEventListener('ended', () => play(i + 1));
    film.addEventListener('error', stop);
    shot.append(film);
    // Lời dẫn hiện từng câu, mỗi câu giữ lâu hay chóng theo độ dài của nó so với cả đoạn.
    const lines = map.films[i], size = lines.reduce((n, l) => n + l.length, 0);
    const now = film;
    const tell = () => {
      let left = (now.duration ? now.currentTime / now.duration : 0) * size, k = 0;
      while (k < lines.length - 1 && left >= lines[k].length) left -= lines[k++].length;
      if (now === film && say.textContent !== lines[k]) say.textContent = lines[k];
    };
    film.addEventListener('timeupdate', tell);
    tell();
    film.play().catch(() => {});
  };
  btn.addEventListener('click', () => {
    if (film) return stop();
    btn.querySelector('span').textContent = 'Dừng phim';
    setMotion(shot, false);
    play(0);
  });
}
