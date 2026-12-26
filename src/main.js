import Lenis from 'lenis';
import { cases, collections, legacyIds } from './data/cases.js';
import { renderReader } from './reader.js';
import { splitWords, observeReveals } from './fx.js';
import { createDeck } from './deck.js';
import { dropMotion } from './motion.js';
import { loadDone } from './img.js';

const SOURCE_URL = 'https://github.com/Misaka545/ho-so-silvernia/blob/main/source.md';

// settled: ảnh đầu tiên trên màn hình đã tải hoặc đã chờ đủ lâu, đoạn mở đầu dựa vào đây để mờ đi.
export let settled = null;
export let holdScroll = () => {};

{
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = n => String(n).padStart(2, '0');
  const homeEl = $('home'), readerEl = $('reader'), indexEl = $('index'), indexBtn = $('index-btn');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const byId = Object.fromEntries(cases.map(c => [c.id, c]));
  let deck = null, secIds = [], current = null, morph = null;

  // Danh mục, dùng cho trang chủ và lớp Mục lục. Mục có chapters thì chia tiếp theo Chương.
  function rowsHTML(ids) {
    return `<ol class="cat-rows cat-list">${ids.map(id => {
      const c = byId[id];
      const tag = c.acts || (c.chain !== 'Vụ lẻ' ? c.chain : '');
      const inner = `<b class="cat-no">${c.label}</b>
            <span class="cat-title">${esc(c.title)}</span>
            <span class="cat-names"><span lang="en">${esc(c.orig)}</span>${tag ? `<span class="cat-chain-tag">${esc(tag)}</span>` : ''}</span>
            <span class="cat-state">→</span>`;
      return `<li data-reveal="rise"><a class="cat-row" href="#${c.id}" style="--c:${c.accent}">${inner}</a></li>`;
    }).join('')}</ol>`;
  }
  function catalogHTML(compact) {
    return collections.map((col, ci) => `
      <div class="cat">
        <div class="cat-head">
          <div class="mark" data-reveal><b>${pad(ci + 1)}</b><i></i><span>${pad(collections.length)}</span></div>
          <h2 ${compact ? '' : 'data-split'}>${esc(col.vn)}</h2>
          <p class="names"><span lang="en">${esc(col.en)}</span></p>
        </div>
        ${col.chapters ? col.chapters.map(ch => `<div class="cat-chap">
          <h3>${esc(ch.vn)}</h3>
          <p class="names"><span lang="en">${esc(ch.en)}</span></p>
        </div>
        ${rowsHTML(ch.cases)}`).join('') : rowsHTML(col.cases)}
      </div>`).join('');
  }

  $('catalog').innerHTML = `<div class="grid">${catalogHTML(false)}</div>`;
  $('index-list').innerHTML = catalogHTML(true);

  $('foot').innerHTML = `
    <div class="grid foot-in">
      <div class="foot-about">
        <p class="foot-brand">Hồ sơ Silvernia</p>
        <p>Truyện trinh thám ngắn kể lại các vụ án trên Bảng bằng chứng của <i>Silver Palace</i>. Mỗi hồ sơ là một vụ: hiện trường, manh mối, chuỗi suy luận và những cái kết.</p>
      </div>
      <nav class="foot-col" aria-label="Các hồ sơ">
        <h2>Hồ sơ</h2>
        <ul>${collections.map(col =>
          `<li class="foot-chain"><span>${col.cases.length} vụ</span><a href="#${col.cases[0]}">${esc(col.vn)}</a></li>`).join('')}
          <li class="foot-chain"><span></span><button class="foot-link" id="foot-index" type="button">Mục lục đầy đủ</button></li>
        </ul>
      </nav>
      <div class="foot-col">
        <h2>Nguồn</h2>
        <ul>
          <li><a href="${SOURCE_URL}" target="_blank" rel="noopener">Danh sách nguồn ↗</a></li>
        </ul>
      </div>
      <div class="foot-col">
        <h2>Ấn bản</h2>
        <ul>
          <li>Dữ kiện theo game phiên bản 1.0</li>
          <li>Cập nhật 23.12.2026</li>
        </ul>
      </div>
    </div>
    <div class="grid foot-legal">
      <p>Dự án fan phi thương mại, không liên kết với Elementa hay Silver Studio. <i>Silver Palace</i>, tên nhân vật, địa danh, vụ án và hình ảnh trong game © Elementa / Silver Studio, được dùng theo <a href="https://silverpalace.elementagames.com/en-us/newsDetail?id=86" target="_blank" rel="noopener">hướng dẫn nội dung fan</a>.</p>
      <button class="foot-top" id="to-top">Lên đầu trang ↑</button>
    </div>`;

  // Cuộn mượt
  const lenis = new Lenis({ lerp: reduce ? 1 : 0.1, smoothWheel: !reduce });
  // Vòng lặp chỉ chạy khi đang cuộn.
  let looping = false, lastWake = 0;
  const raf = t => {
    lenis.raf(t);
    looping = !!lenis.isScrolling || t - lastWake < 400;
    if (looping) requestAnimationFrame(raf);
  };
  function wake() {
    lastWake = performance.now();
    if (looping) return;
    looping = true;
    lenis.time = 0; // bỏ qua quãng nghỉ
    requestAnimationFrame(raf);
  }
  lenis.on('virtual-scroll', wake);
  const glide = (...a) => { wake(); lenis.scrollTo(...a); };
  holdScroll = on => on ? lenis.stop() : lenis.start();
  $('to-top').addEventListener('click', () => glide(0, { duration: reduce ? 0 : 1.4 }));

  // Nút Mục lục: ở trang chủ thì cuộn xuống danh mục, trong trang đọc thì mở lớp phủ.
  function setIndex(open) {
    indexBtn.setAttribute('aria-expanded', String(open));
    indexBtn.querySelector('.index-label').textContent = open ? 'Đóng' : 'Mục lục';
    document.body.classList.toggle('index-open', open);
    if (open) {
      indexEl.hidden = false;
      indexEl.querySelectorAll('.cat-row').forEach(a => {
        if (current && a.getAttribute('href') === '#' + current.id) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
      });
      const here = indexEl.querySelector('[aria-current]');
      indexEl.scrollTop = here ? here.offsetTop - indexEl.clientHeight / 2 : 0;
      requestAnimationFrame(() => indexEl.classList.add('on'));
      lenis.stop();
      (here || indexEl.querySelector('a'))?.focus({ preventScroll: true });
    } else {
      indexEl.classList.remove('on');
      setTimeout(() => { if (!indexEl.classList.contains('on')) indexEl.hidden = true; }, reduce ? 0 : 500);
      lenis.start();
    }
  }
  const toCatalog = () => glide('#catalog', { offset: -64, duration: reduce ? 0 : 1.2 });
  const indexAction = () => {
    const isOpen = indexBtn.getAttribute('aria-expanded') === 'true';
    if (!isOpen && !homeEl.hidden) toCatalog(); else setIndex(!isOpen);
  };
  indexBtn.addEventListener('click', indexAction);
  $('foot-index').addEventListener('click', () => { if (!homeEl.hidden) toCatalog(); else setIndex(true); });
  indexEl.addEventListener('click', e => { if (e.target.closest('a')) setIndex(false); });
  indexEl.setAttribute('data-lenis-prevent', '');
  addEventListener('keydown', e => { if (e.key === 'Escape' && !indexEl.hidden) { setIndex(false); indexBtn.focus(); } });

  // Carousel tem thư
  function showShelfInfo(cs) {
    $('shelf-no').textContent = cs.label;
    $('shelf-col').textContent = cs.sub ? `${cs.col.vn} · ${cs.sub}` : cs.col.vn;
    $('shelf-title').textContent = cs.title;
    $('shelf-orig').innerHTML = `<span lang="en">${esc(cs.orig)}</span>`;
    $('shelf-deck').textContent = cs.deck;
    $('open').href = '#' + cs.id;
    const ui = document.querySelector('#deck .deck-ui');
    ui.classList.remove('swap'); void ui.offsetWidth; ui.classList.add('swap');
    markDot(cs);
  }
  function markDot(cs) {
    $('deck-dots').querySelectorAll('i').forEach((d, i) => d.classList.toggle('on', cases[i] === cs));
  }
  $('prev').addEventListener('click', () => deck && deck.step(-1));
  $('next').addEventListener('click', () => deck && deck.step(1));
  $('open').addEventListener('click', e => {
    e.preventDefault();
    const cs = cases.find(c => '#' + c.id === $('open').getAttribute('href'));
    if (!cs) return;
    if (deck) deck.open(); else location.hash = cs.id;
  });
  addEventListener('keydown', e => {
    // Phím mũi tên chỉ điều khiển carousel khi nó còn trong tầm nhìn.
    if (homeEl.hidden || !deck || !indexEl.hidden || e.target.closest('input,textarea')) return;
    if ($('deck').getBoundingClientRect().bottom < innerHeight * 0.5) return;
    if (e.key === 'ArrowRight') deck.step(1);
    if (e.key === 'ArrowLeft') deck.step(-1);
  });

  $('deck-dots').innerHTML = cases.map(() => '<i></i>').join('');
  deck = createDeck($('stamps'), cases, {
    onSelect: cs => showShelfInfo(cs),
    onPeek: cs => markDot(cs),
    onOpen: (cs, img) => { morph = img; location.hash = cs.id; }
  });

  // Mục lục trong trang đọc. Vị trí các phần đo sẵn, chỉ đo lại khi trang đổi chiều cao.
  let toc = [], tocOn = null;
  function measureToc() {
    if (readerEl.hidden) return;
    const y = scrollY;
    toc = secIds.map(id => {
      const r = document.getElementById(id).getBoundingClientRect(), btn = readerEl.querySelector(`[data-go="${id}"]`);
      return { id, btn, fill: btn.querySelector('.prog i'), top: r.top + y, h: Math.max(r.height, 1), p: '' };
    });
    trackToc(y);
  }
  function trackToc(y) {
    if (readerEl.hidden || !toc.length) return;
    const line = y + innerHeight * 0.35;
    let on = toc[0];
    for (const s of toc) {
      const p = Math.min(1, Math.max(0, (line - s.top) / s.h)).toFixed(3);
      if (p !== s.p) { s.p = p; s.fill.style.transform = `scaleX(${p})`; }
      if (s.top < line) on = s;
    }
    if (on.id === tocOn) return;
    tocOn = on.id;
    toc.forEach(s => s.btn.classList.toggle('on', s === on));
    // Màn hẹp: Mục lục là dải ngang, kéo mục đang đọc vào tầm nhìn.
    const ol = on.btn.closest('ol');
    if (ol.scrollWidth > ol.clientWidth) ol.scrollTo({ left: on.btn.parentElement.offsetLeft - ol.offsetLeft - 8, behavior: reduce ? 'auto' : 'smooth' });
  }
  new ResizeObserver(measureToc).observe(readerEl);
  // Các phần ngoài khung nhìn (lớp lz) dựng dần lúc rảnh.
  const later = window.requestIdleCallback ? f => requestIdleCallback(f, { timeout: 500 }) : f => setTimeout(f, 50);
  const pending = () => readerEl.querySelectorAll('.lz');
  let filling = 0;
  function fillReader() {
    const run = ++filling;
    const step = () => {
      const s = run === filling && readerEl.querySelector('.lz');
      if (s) { s.classList.remove('lz'); later(step); }
    };
    setTimeout(() => later(step), 900);
  }
  // Khoảng chừa khi nhảy tới một phần: thanh trên cùng, cộng dải Mục lục ở màn hẹp.
  const jumpOffset = () => {
    const box = readerEl.querySelector('.r-toc');
    const sticky = box && getComputedStyle(box).position === 'sticky' && box.getBoundingClientRect().width > innerWidth * 0.8;
    return -(bar.offsetHeight + (sticky ? box.offsetHeight : 0) + 16);
  };
  const bar = document.querySelector('.bar');
  lenis.on('scroll', ({ animatedScroll: y }) => { trackToc(y); bar.classList.toggle('scrolled', y > 40); });
  readerEl.addEventListener('click', e => {
    const go = e.target.closest('[data-go]');
    if (!go) return;
    // Dựng đủ các phần rồi mới nhảy, để điểm tới không lệch.
    if (pending().length) { pending().forEach(s => s.classList.remove('lz')); measureToc(); lenis.resize(); }
    glide('#' + go.dataset.go, { offset: jumpOffset(), duration: reduce ? 0 : 1.2 });
  });

  function apply() {
    let id = location.hash.slice(1);
    if (legacyIds[id]) { id = legacyIds[id]; history.replaceState(null, '', '#' + id); }
    const cs = byId[id] || null;
    const current0 = current;
    current = cs;
    toc = []; tocOn = null;
    if (cs) {
      homeEl.hidden = true;
      readerEl.hidden = false;
      secIds = renderReader(readerEl, cs);
      secIds.forEach(s => document.getElementById(s).classList.add('lz'));
      fillReader();
      document.title = cs.title + ' · Hồ sơ Silvernia';
    } else {
      readerEl.hidden = true;
      dropMotion(readerEl);
      readerEl.innerHTML = '';
      secIds = [];
      homeEl.hidden = false;
      document.title = 'Hồ sơ Silvernia';
      if (current0) deck.jump(cases.indexOf(current0));
    }
    glide(0, { immediate: true });
    lenis.resize();
    const root = cs ? readerEl : document;
    splitWords(root);
    observeReveals(root);
    requestAnimationFrame(measureToc);
  }

  // Chuyển trang bằng View Transitions, ảnh vụ án bay giữa con tem và đầu trang đọc.
  const NAME = 'case-print';
  const printImg = () => readerEl.querySelector('.r-print .shot');
  let first = true;
  function route() {
    if (first) { first = false; apply(); return; }
    const from = current;
    if (!document.startViewTransition || reduce) {
      document.body.classList.add('fading');
      setTimeout(() => { apply(); document.body.classList.remove('fading'); }, reduce ? 0 : 260);
      return;
    }
    let src = morph;
    morph = null;
    if (!src && from) src = printImg();
    if (src) src.style.viewTransitionName = NAME;
    const vt = document.startViewTransition(() => {
      if (src) src.style.viewTransitionName = '';
      apply();
      const to = current ? printImg() : deck.img(cases.indexOf(from));
      if (!to) return;
      if (src) {
        to.style.viewTransitionName = NAME;
        to.closest('[data-reveal]')?.classList.add('in');
      }
      // Chờ ảnh giải nén xong để trang mới không chớp ô trống.
      if (to.classList.contains('ok')) return Promise.race([to.querySelector('img').decode().catch(() => {}), new Promise(r => setTimeout(r, 200))]);
    });
    vt.ready.catch(() => {});
    vt.finished.catch(() => {}).finally(() => document.querySelectorAll('.shot').forEach(i => { if (i.style.viewTransitionName) i.style.viewTransitionName = ''; }));
  }
  addEventListener('hashchange', route);

  showShelfInfo(cases[0]);
  splitWords(document.getElementById('foot'));
  route();

  // Gỡ khung chờ.
  document.documentElement.classList.remove('boot');
  setTimeout(() => document.querySelector('.skel').remove(), 500);
  settled = new Promise(done => {
    setTimeout(done, 2500);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const box = current ? printImg() : deck.img(deck.sel);
      if (!box) return done();
      loadDone(box).then(done);
    }));
  });
  settled.then(() => deck.loadRest());
}
