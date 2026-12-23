// Ảnh động của mục Vụ án chính: ảnh tĩnh hiện trước như mọi vụ khác, đoạn phim lặp chỉ tải khi ảnh nằm trong tầm nhìn,
// rồi phủ lên ảnh tĩnh. Phim dừng khi cuộn khỏi, khi tem không còn được chọn hoặc khi chuyển sang tab khác.
const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;

export function makeVideo(src, loop) {
  const v = document.createElement('video');
  Object.assign(v, { muted: true, loop, playsInline: true, disablePictureInPicture: true, src });
  v.setAttribute('aria-hidden', 'true');
  v.addEventListener('playing', () => v.classList.add('on'), { once: true });
  return v;
}

const states = new WeakMap();
function update(shot) {
  const s = states.get(shot);
  if (s.seen && s.want) {
    if (!s.video) shot.append(s.video = makeVideo(shot.dataset.motion, true));
    s.video.play().catch(() => {});
  } else s.video?.pause();
}
const seen = quiet ? null : new IntersectionObserver(es => es.forEach(e => {
  states.get(e.target).seen = e.isIntersecting;
  update(e.target);
}), { threshold: .3 });

// want: có được phép chạy hay không. Trên carousel chỉ tem đang chọn được chạy.
export function setMotion(shot, want) {
  if (quiet || !shot?.dataset.motion) return;
  if (!states.has(shot)) {
    if (!want) return;
    states.set(shot, { seen: false, want });
    seen.observe(shot);
    return;
  }
  const s = states.get(shot);
  if (s.want !== want) { s.want = want; update(shot); }
}
export const watchMotion = root => root.querySelectorAll('.shot[data-motion]').forEach(s => setMotion(s, true));
// Trang đọc dựng lại khi chuyển vụ: thôi theo dõi các ảnh cũ và nhả phim đang tải.
export const dropMotion = root => root.querySelectorAll('.shot[data-motion]').forEach(s => {
  if (!states.has(s)) return;
  seen.unobserve(s);
  states.get(s).video?.removeAttribute('src');
  states.get(s).video?.load();
  states.delete(s);
});
