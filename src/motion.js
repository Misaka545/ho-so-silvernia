// Ảnh động của mục Vụ án chính: ảnh tĩnh hiện trước như mọi vụ khác, đoạn phim lặp chỉ tải khi ảnh nằm trong tầm nhìn,
// rồi phủ lên ảnh tĩnh. Phim dừng khi cuộn khỏi hoặc khi tem không còn được chọn.
const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;

// Bản AV1 nhẹ hơn H.264 khoảng một nửa; máy không đọc được AV1 (vd. iPhone đời cũ) thì dùng bản H.264.
let av1 = !!document.createElement('video').canPlayType('video/mp4; codecs="av01.0.05M.10"');
const pick = src => av1 ? src.replace('.mp4', '.av1.mp4') : src;

// Tải trọn đoạn phim rồi phát từ bộ nhớ: Cloudflare Pages không trả file theo từng đoạn (Range),
// mà Safari chỉ chịu phát video từ máy chủ có hỗ trợ kiểu đó. Mỗi đoạn chỉ tải một lần, tem và trang đọc dùng chung.
const clips = new Map();
function load(src) {
  if (!clips.has(src)) {
    const clip = fetch(src).then(r => {
      if (!r.ok) throw new Error(r.status);
      return r.blob();
    }).then(b => URL.createObjectURL(b));
    clip.catch(() => clips.delete(src));
    clips.set(src, clip);
  }
  return clips.get(src);
}

const states = new WeakMap();
function makeVideo(shot, s) {
  const v = document.createElement('video');
  Object.assign(v, { muted: true, loop: true, playsInline: true, disablePictureInPicture: true });
  v.setAttribute('aria-hidden', 'true');
  v.addEventListener('playing', () => v.classList.add('on'), { once: true });
  // Không tải được thì ảnh tĩnh vẫn nằm đó; lần sau ảnh vào tầm nhìn sẽ thử lại.
  const open = () => load(pick(shot.dataset.motion)).then(url => { v.src = url; update(shot); }, () => { v.remove(); s.video = null; });
  v.addEventListener('error', () => {
    if (av1) { av1 = false; open(); }
  });
  open();
  return v;
}
function update(shot) {
  const s = states.get(shot);
  if (!s) return;
  if (s.seen && s.want) {
    if (!s.video) shot.append(s.video = makeVideo(shot, s));
    if (s.video.src) s.video.play().catch(() => {});
  } else s.video?.pause();
}
const seen = quiet ? null : new IntersectionObserver(es => es.forEach(e => {
  const s = states.get(e.target);
  if (!s) return;
  s.seen = e.isIntersecting;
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
// Trang đọc dựng lại khi chuyển vụ: thôi theo dõi các ảnh cũ và dừng phim.
export const dropMotion = root => root.querySelectorAll('.shot[data-motion]').forEach(s => {
  if (!states.has(s)) return;
  seen.unobserve(s);
  states.get(s).video?.pause();
  states.delete(s);
});
