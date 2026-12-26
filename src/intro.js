// Đoạn mở đầu: tiêu đề nhấp nháy, từng chữ cái đổi kiểu chữ rồi khóa lại, sau đó mờ đi.
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import './intro.css';

gsap.registerPlugin(SplitText);

const TITLE = 'Hồ sơ Silvernia';
// f-*: chữ phát sáng, c-*: chữ cắt từ báo. Tham số text giúp chỉ tải các chữ cái của tiêu đề.
const FACES = ['f-a', 'f-b', 'f-c', 'f-d', 'f-e', 'f-f', 'f-g', 'f-h', 'f-i', 'f-j', 'c-1', 'c-2', 'c-3', 'c-4', 'c-5', 'c-6', 'c-1', 'c-2', 'c-4', 'c-6'];

function loadTitleFonts() {
  if (document.getElementById('intro-fonts')) return;
  const text = encodeURIComponent([...new Set(TITLE.toUpperCase().replace(/\s/g, ''))].join(''));
  const fam = ['Playfair+Display:ital,wght@1,900', 'Alfa+Slab+One', 'Grenze+Gotisch:wght@700', 'Big+Shoulders+Display:wght@900', 'Bungee', 'IBM+Plex+Mono:wght@500', 'VT323'];
  const l = document.createElement('link');
  l.id = 'intro-fonts'; l.rel = 'stylesheet';
  l.href = `https://fonts.googleapis.com/css2?${fam.map(f => 'family=' + f).join('&')}&text=${text}&display=block`;
  document.head.append(l);
}

const wait = ms => new Promise(r => setTimeout(r, ms));

// ready: xong khi trang phía sau đã dựng. Trả về promise xong khi màn che đã mờ hẳn.
export async function playIntro(root, ready) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.style.animation = 'none'; // tắt hẹn giờ tự gỡ màn che
  loadTitleFonts();
  // Đo bề rộng chữ sau khi có font, nhưng không chờ quá lâu.
  await Promise.race([document.fonts.load('800 1em Archivo', 'HỒSƠILVERNA'), wait(1200)]).catch(() => {});
  root.innerHTML = `<h2 class="op-name"><span class="op-line">HỒ SƠ</span><span class="op-line">SILVERNIA</span></h2><div class="op-fx"></div>`;
  // Trang tải chậm thì giữ tiêu đề thêm, tối đa 4 giây.
  const leave = async () => {
    await Promise.race([Promise.resolve(ready).catch(() => {}), wait(4000)]);
    root.style.pointerEvents = 'none';
    await gsap.to(root, { autoAlpha: 0, duration: reduce ? 0.3 : 1, ease: 'power2.inOut' });
  };
  // Giảm chuyển động: tiêu đề đứng yên.
  if (reduce) { await wait(1400); return leave(); }

  const split = new SplitText(root.querySelectorAll('.op-line'), { type: 'words,chars', wordsClass: 'op-word', charsClass: 'op-ch' });
  const chars = split.chars;
  // Giữ độ rộng của kiểu chữ cuối cùng để dòng tiêu đề không bị xô.
  chars.forEach(ch => { ch.style.width = ch.getBoundingClientRect().width + 'px'; });

  const tl = gsap.timeline();
  // Các chữ khóa lần lượt từ trái sang phải.
  const STEP = 0.12;
  let last = 0;
  chars.forEach((ch, i) => {
    const flips = 5 + i + gsap.utils.random(0, 2, 1);
    const lockAt = 0.3 + (flips + 1) * STEP;
    last = Math.max(last, lockAt);
    tl.set(ch, { opacity: 0 }, 0)
      .to(ch, {
        duration: STEP, repeat: flips, ease: 'none',
        onRepeat() {
          ch.className = 'op-ch ' + gsap.utils.random(FACES);
          ch.style.setProperty('--rot', gsap.utils.random(-9, 9, 1) + 'deg');
          gsap.set(ch, { opacity: gsap.utils.random(0.45, 1) });
        }
      }, 0.3)
      .set(ch, { className: 'op-ch lock', opacity: 1 }, lockAt);
  });
  tl.set({}, {}, last + 1.4);
  await tl;
  return leave();
}
