// Hiệu ứng: hiện dần các section khi cuộn tới, tách chữ tiêu đề.
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Tách tiêu đề thành từng chữ để chữ trồi lên từ sau một đường cắt.
export function splitWords(root) {
  root.querySelectorAll('[data-split]').forEach(h => {
    if (h.dataset.splitDone) return;
    h.dataset.splitDone = '1';
    const words = h.textContent.trim().split(/\s+/);
    h.setAttribute('aria-label', h.textContent.trim());
    if (!h.hasAttribute('data-reveal')) h.setAttribute('data-reveal', 'words');
    h.innerHTML = words.map((w, i) => `<span class="w" aria-hidden="true"><span class="wi" style="--i:${i}">${w}</span></span>`).join(' ');
  });
}

let io;
export function observeReveals(root) {
  const els = root.querySelectorAll('[data-reveal]');
  if (reduce() || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  io?.disconnect();
  io = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
  els.forEach(e => io.observe(e));
}
