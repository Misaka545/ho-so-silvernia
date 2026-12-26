// Carousel tem thư ở trang chủ, cuộn ngang bằng scroll-snap. Tem ở giữa là tem đang chọn, bấm vào thì mở hồ sơ.

import { boardShot, loadShot, loadDone, idleLoad } from './img.js';
import { setMotion } from './motion.js';

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function stampHTML(cs, i) {
  return `<a class="stp" href="#${cs.id}" data-i="${i}" draggable="false"
      style="--cloth:${cs.cloth};--foil:${cs.foil};--c:${cs.accent}" aria-label="${esc(cs.col.vn)} ${esc(cs.sub || cs.label)}. ${esc(cs.title)}">
    <span class="stp-paper">
      <span class="stp-face">
        <span class="stp-top"><b>${esc(cs.col.en)}</b><span>${esc(cs.chain)}</span></span>
        <span class="stp-img">${boardShot(cs, { defer: true })}</span>
        <span class="stp-bot"><span class="stp-title">${esc(cs.title)}</span><b class="stp-val">${cs.label}</b></span>
      </span>
    </span>
  </a>`;
}

export function createDeck(track, cases, { onSelect, onPeek, onOpen }) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Có CSS scroll-driven animation thì tem co mờ bằng CSS (.stamps.sdt), không thì paint() tính từng khung hình.
  const sdt = !reduce && CSS.supports?.('animation-timeline: view()');
  if (sdt) track.classList.add('sdt');
  track.innerHTML = cases.map(stampHTML).join('');
  const cards = [...track.children];
  // sel: tem gần giữa nhất, đổi ngay khi cuộn.
  // shown: tem đang hiện thông tin, chỉ đổi khi carousel đã dừng.
  let sel = -1, shown = -1, frame = 0, rest = 0;

  // Đo sẵn vị trí tem để không đọc layout trong lúc cuộn.
  let centers = [], cw = 1, half = 0;
  function measure() {
    half = track.clientWidth / 2;
    cw = cards[0]?.offsetWidth || 1;
    centers = cards.map(c => c.offsetLeft + c.offsetWidth / 2);
  }
  // Tải ảnh của tem đang xem và vài tem kế bên.
  function near(i) {
    if (!track.clientWidth) return;
    for (const d of [0, 1, -1, 2, -2, 3]) loadShot(cards[i + d], d ? 'low' : 'high');
  }
  // Tải nốt các tem còn lại lúc rảnh, gần trước xa sau.
  function loadRest() {
    const order = cards.map((_, i) => i).sort((a, b) => Math.abs(a - sel) - Math.abs(b - sel));
    idleLoad(order.map(i => () => { loadShot(cards[i], 'low'); return loadDone(cards[i]); }));
  }
  function paint() {
    frame = 0;
    const mid = track.scrollLeft + half;
    let best = 0, bestD = Infinity;
    cards.forEach((c, i) => {
      const d = (centers[i] - mid) / cw;
      if (Math.abs(d) < bestD) { bestD = Math.abs(d); best = i; }
      if (sdt) return;
      const k = Math.min(Math.abs(d), 1.4), dir = Math.sign(d) || 0;
      c.style.transform = `translate3d(0, ${(k * 18).toFixed(2)}px, 0) rotate(${(dir * k * 2.2).toFixed(3)}deg) scale(${(1 - k * 0.16).toFixed(4)})`;
      c.style.opacity = (1 - k * 0.45).toFixed(3);
    });
    if (best !== sel) {
      sel = best;
      near(sel);
      onPeek?.(cases[sel], sel);
    }
  }
  function settle() {
    clearTimeout(rest);
    if (frame) { cancelAnimationFrame(frame); paint(); }
    if (sel === shown || drag) return;
    shown = sel;
    cards.forEach((c, i) => {
      c.classList.toggle('on', i === sel);
      setMotion(c.querySelector('.shot'), i === sel);
    });
    onSelect(cases[sel], sel);
  }
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(paint);
    // Dự phòng cho trình duyệt chưa có sự kiện scrollend.
    clearTimeout(rest);
    rest = setTimeout(settle, 160);
  };
  track.addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', () => { measure(); schedule(); });

  // target: tem đang được cuộn tới, để bấm ←/→ liên tục vẫn đi tiếp từng tem.
  let target = null, targetTimer = 0;
  const clamp = i => Math.max(0, Math.min(cards.length - 1, i));
  function center(i, smooth = true) {
    i = clamp(i);
    target = i;
    near(i);
    const c = cards[i];
    const left = centers[i] - half;
    track.scrollTo({ left, behavior: smooth && !reduce ? 'smooth' : 'auto' });
    clearTimeout(targetTimer);
    targetTimer = setTimeout(() => { target = null; }, smooth && !reduce ? 700 : 0);
  }
  // Bật lại scroll-snap khi tem đã trượt tới nơi: bật sớm hơn thì trình duyệt nhảy về điểm snap gần nhất.
  let snapOff = 0;
  const snapBack = () => { clearTimeout(snapOff); track.classList.remove('free'); };
  track.addEventListener('scrollend', () => {
    if (drag) return;
    // scrollend của lượt kéo có thể tới muộn: chưa tới tem đích thì chờ tiếp.
    if (target != null && Math.abs(track.scrollLeft - (centers[target] - half)) > 2) return;
    target = null; snapBack(); settle();
  });

  // Kéo bằng chuột. Pointer capture để thả chuột ngoài khung vẫn kết thúc lượt kéo.
  let drag = null, dragged = false;
  const endDrag = () => {
    if (!drag) return;
    const { v, start } = drag;
    drag = null;
    track.classList.remove('dragging');
    clearTimeout(snapOff);
    snapOff = setTimeout(snapBack, 900);
    if (!dragged) return;
    paint();
    // v: px/ms, dương khi kéo sang phải (lùi về tem trước).
    let to = sel;
    if (Math.abs(v) > 0.3) {
      const dir = -Math.sign(v), moved = sel - start;
      const n = Math.max(1, Math.min(2, Math.round(Math.abs(v) * 1.2)));
      if (moved === 0 || Math.sign(moved) === dir) to = start + dir * Math.max(Math.abs(moved), n);
    }
    center(to);
    schedule();
  };
  track.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    // Bỏ vùng chọn văn bản, nếu không trình duyệt sẽ kéo-thả đoạn chữ thay vì cuộn tem.
    getSelection()?.removeAllRanges();
    drag = { x: e.clientX, left: track.scrollLeft, t: e.timeStamp, lx: e.clientX, v: 0, id: e.pointerId, start: sel };
    dragged = false;
  });
  track.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    if (!dragged && Math.abs(dx) > 6) {
      dragged = true;
      track.classList.add('dragging', 'free');
      track.setPointerCapture?.(e.pointerId);
    }
    if (!dragged) return;
    track.scrollLeft = drag.left - dx;
    const dt = Math.max(1, e.timeStamp - drag.t);
    drag.v = drag.v * 0.6 + ((e.clientX - drag.lx) / dt) * 0.4;
    drag.t = e.timeStamp; drag.lx = e.clientX;
  });
  track.addEventListener('pointerup', endDrag);
  track.addEventListener('pointercancel', endDrag);
  track.addEventListener('lostpointercapture', endDrag);
  // Vuốt ngang bằng touchpad: chặn không cho Lenis nhận sự kiện, để trình duyệt tự cuộn khung tem.
  track.addEventListener('wheel', e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) e.stopPropagation(); }, { passive: true });
  track.addEventListener('dragstart', e => e.preventDefault());

  track.addEventListener('click', e => {
    const c = e.target.closest('.stp');
    if (!c) return;
    e.preventDefault();
    if (dragged) { dragged = false; return; }
    const i = +c.dataset.i;
    if (i !== sel) center(i); else open();
  });

  // Giao ảnh trên tem cho main.js để bay sang trang đọc.
  function open() {
    const cs = cases[sel];
    if (!cs) return;
    onOpen(cs, cards[sel].querySelector('.shot'));
  }

  measure();
  requestAnimationFrame(() => { measure(); center(0, false); paint(); settle(); });
  return {
    select: i => center(i),
    step: d => center((target ?? sel) + d),
    open,
    loadRest,
    get sel() { return sel; },
    img: i => cards[i]?.querySelector('.shot'),
    jump(i) { measure(); center(i, false); paint(); settle(); }
  };
}
