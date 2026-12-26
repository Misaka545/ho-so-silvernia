// Ảnh động của mục Vụ án chính: đoạn phim lặp phủ lên ảnh tĩnh, chỉ tải và chạy khi nằm trong tầm nhìn.
const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;

// AV1 nhẹ hơn, nhưng máy phải giải mã bằng CPU thì dùng H.264.
let av1 = !!document.createElement('video').canPlayType('video/mp4; codecs="av01.0.05M.10"');
const info = codecs => navigator.mediaCapabilities.decodingInfo({
  type: 'file', video: { contentType: `video/mp4; codecs="${codecs}"`, width: 1280, height: 686, bitrate: 2e6, framerate: 30 }
});
const chosen = !av1 || !navigator.mediaCapabilities ? Promise.resolve()
  : Promise.all([info('av01.0.05M.10'), info('avc1.64002A')]).then(([a, h]) => {
    av1 = a.supported && (a.powerEfficient || !h.powerEfficient);
  }).catch(() => {});
const pick = src => av1 ? src.replace('.mp4', '.av1.mp4') : src;

// Tải trọn đoạn phim rồi phát từ bộ nhớ, vì Cloudflare Pages không hỗ trợ Range mà Safari cần. Mỗi lúc tải một đoạn.
const clips = new Map();
let busy = false, waiting = null;
function load(src) {
  if (!clips.has(src)) {
    const clip = fetch(src, { priority: 'low' }).then(r => {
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
  // Lần sau ảnh vào tầm nhìn sẽ thử lại.
  const open = () => {
    busy = true;
    chosen.then(() => load(pick(shot.dataset.motion)))
      .then(url => { v.src = url; update(shot); }, () => { v.remove(); s.video = null; })
      .finally(() => {
        busy = false;
        const nextShot = waiting;
        waiting = null;
        if (nextShot) update(nextShot);
      });
  };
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
    if (!s.video) {
      // Đang tải đoạn khác: ghi lại tem được chọn sau cùng.
      if (busy) { waiting = shot; return; }
      shot.append(s.video = makeVideo(shot, s));
    }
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
// Thôi theo dõi các ảnh cũ và dừng phim.
export const dropMotion = root => root.querySelectorAll('.shot[data-motion]').forEach(s => {
  if (!states.has(s)) return;
  seen.unobserve(s);
  states.get(s).video?.pause();
  states.delete(s);
});
