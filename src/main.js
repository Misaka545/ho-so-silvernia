import Lenis from 'lenis';
import { cases, collections, legacyIds } from './data/cases.js';

// Trang source.md trên GitHub: toàn bộ nguồn của dự án nằm ở đó, footer chỉ để một link.
const SOURCE_URL = 'https://github.com/Misaka545/ho-so-silvernia/blob/main/source.md';
import { renderReader } from './reader.js';
import { splitWords, observeReveals } from './fx.js';
import { createDeck } from './deck.js';
import { dropMotion } from './motion.js';

// settled: ảnh vụ án đầu tiên trên màn hình đã tải (hoặc đã chờ đủ lâu); đoạn mở đầu dựa vào đây để mờ đi.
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

  // Danh mục: theo từng mục lớn trong game, mỗi mục đánh số riêng từ 01;
  // vụ thuộc một chuỗi thì ghi tên chuỗi cạnh tên gốc. Dùng cho cả trang chủ và lớp Mục lục.
  // Mục có chapters thì chia tiếp theo Chương, dưới mỗi Chương là các Hồi.
  function rowsHTML(ids) {
    return `<ol class="cat-rows cat-list">${ids.map(id => {
      const c = byId[id];
      const tag = c.acts || (c.chain !== 'Vụ lẻ' ? c.chain : '');
      const inner = `<b class="cat-no">${c.label}</b>
            <span class="cat-title">${esc(c.title)}</span>
            <span class="cat-names"><span lang="en">${esc(c.orig)}</span>${tag ? `<span class="cat-chain-tag">${esc(tag)}</span>` : ''}</span>
            <span class="cat-state">${c.locked ? 'Đang viết' : '→'}</span>`;
      return `<li data-reveal="rise">${c.locked
        ? `<span class="cat-row is-locked">${inner}</span>`
        : `<a class="cat-row" href="#${c.id}" style="--c:${c.accent}">${inner}</a>`}</li>`;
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
          // Mỗi bộ sưu tập một dòng, dẫn tới vụ đầu tiên của bộ; danh sách đầy đủ nằm trong Mục lục.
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

  // Cuộn mượt.
  const lenis = new Lenis({ lerp: reduce ? 1 : 0.1, smoothWheel: !reduce });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  holdScroll = on => on ? lenis.stop() : lenis.start();
  $('to-top').addEventListener('click', () => lenis.scrollTo(0, { duration: reduce ? 0 : 1.4 }));

  // Mục lục. Ở trang chủ, danh mục đầy đủ đã nằm ngay dưới carousel, nên nút chỉ cuộn xuống đó
  // thay vì mở một lớp phủ lặp lại cùng nội dung. Lớp phủ chỉ dùng trong trang đọc, để chuyển vụ
  // mà không phải về trang chủ; vụ đang đọc được đánh dấu và cuộn vào giữa.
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
  const toCatalog = () => lenis.scrollTo('#catalog', { offset: -64, duration: reduce ? 0 : 1.2 });
  const indexAction = () => {
    const isOpen = indexBtn.getAttribute('aria-expanded') === 'true';
    if (!isOpen && !homeEl.hidden) toCatalog(); else setIndex(!isOpen);
  };
  indexBtn.addEventListener('click', indexAction);
  $('foot-index').addEventListener('click', () => { if (!homeEl.hidden) toCatalog(); else setIndex(true); });
  indexEl.addEventListener('click', e => { if (e.target.closest('a')) setIndex(false); });
  indexEl.setAttribute('data-lenis-prevent', '');
  addEventListener('keydown', e => { if (e.key === 'Escape' && !indexEl.hidden) { setIndex(false); indexBtn.focus(); } });

  // Carousel tem thư.
  function showShelfInfo(cs) {
    $('shelf-no').textContent = cs.label;
    $('shelf-col').textContent = cs.sub ? `${cs.col.vn} · ${cs.sub}` : cs.col.vn;
    $('shelf-title').textContent = cs.title;
    $('shelf-orig').innerHTML = `<span lang="en">${esc(cs.orig)}</span>`;
    $('shelf-deck').textContent = cs.deck;
    const open = $('open');
    open.textContent = cs.locked ? 'Đang viết' : 'Mở hồ sơ';
    open.href = cs.locked ? '#' : '#' + cs.id;
    open.classList.toggle('is-locked', !!cs.locked);
    open.setAttribute('aria-disabled', cs.locked ? 'true' : 'false');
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
    if (!cs || cs.locked) return;
    if (deck) deck.open(); else location.hash = cs.id;
  });
  addEventListener('keydown', e => {
    // Chỉ điều khiển carousel khi nó còn trong tầm nhìn; cuộn xuống danh mục thì phím mũi tên để yên.
    if (homeEl.hidden || !deck || !indexEl.hidden || e.target.closest('input,textarea')) return;
    if ($('deck').getBoundingClientRect().bottom < innerHeight * 0.5) return;
    if (e.key === 'ArrowRight') deck.step(1);
    if (e.key === 'ArrowLeft') deck.step(-1);
  });

  $('deck-dots').innerHTML = cases.map(() => '<i></i>').join('');
  deck = createDeck($('stamps'), cases, {
    onSelect: cs => showShelfInfo(cs),
    // Trong lúc cuộn chỉ đổi chấm chỉ vị trí; chữ bên trái đổi khi carousel dừng.
    onPeek: cs => markDot(cs),
    // Ảnh trên tem bay thẳng thành ảnh lớn ở đầu trang đọc.
    onOpen: (cs, img) => { morph = img; location.hash = cs.id; }
  });

  // Mục lục trong trang đọc: thanh tiến độ theo vị trí cuộn.
  function trackToc() {
    if (readerEl.hidden || !secIds.length) return;
    const vh = innerHeight;
    let on = secIds[0];
    for (const id of secIds) {
      const el = document.getElementById(id);
      const btn = readerEl.querySelector(`[data-go="${id}"]`);
      if (!el || !btn) continue;
      const r = el.getBoundingClientRect();
      btn.style.setProperty('--p', Math.min(1, Math.max(0, (vh * 0.35 - r.top) / Math.max(r.height, 1))).toFixed(3));
      if (r.top < vh * 0.35) on = id;
    }
    readerEl.querySelectorAll('[data-go]').forEach(b => b.classList.toggle('on', b.dataset.go === on));
    // Trên màn hẹp, Mục lục của trang đọc là một dải ngang: kéo mục đang đọc vào tầm nhìn.
    if (on !== tocOn) {
      tocOn = on;
      const btn = readerEl.querySelector(`[data-go="${on}"]`), ol = btn?.closest('ol');
      if (ol && ol.scrollWidth > ol.clientWidth) ol.scrollTo({ left: btn.parentElement.offsetLeft - ol.offsetLeft - 8, behavior: reduce ? 'auto' : 'smooth' });
    }
  }
  let tocOn = null;
  // Khoảng chừa khi nhảy tới một phần: thanh trên cùng, cộng dải Mục lục khi nó dính ngang ở màn hẹp
  // (ở đó dải dính suốt trang, xem .r-body trong style.css).
  const jumpOffset = () => {
    const toc = readerEl.querySelector('.r-toc');
    const sticky = toc && getComputedStyle(toc).position === 'sticky' && toc.getBoundingClientRect().width > innerWidth * 0.8;
    return -(document.querySelector('.bar').offsetHeight + (sticky ? toc.offsetHeight : 0) + 16);
  };
  const bar = document.querySelector('.bar');
  lenis.on('scroll', () => { trackToc(); bar.classList.toggle('scrolled', scrollY > 40); });
  readerEl.addEventListener('click', e => {
    const go = e.target.closest('[data-go]');
    if (go) lenis.scrollTo('#' + go.dataset.go, { offset: jumpOffset(), duration: reduce ? 0 : 1.2 });
  });

  function apply() {
    let id = location.hash.slice(1);
    // Link cũ dạng #vu-N vẫn mở đúng vụ.
    if (legacyIds[id]) { id = legacyIds[id]; history.replaceState(null, '', '#' + id); }
    const cs = byId[id] && !byId[id].locked ? byId[id] : null;
    const current0 = current;
    current = cs;
    if (cs) {
      homeEl.hidden = true;
      readerEl.hidden = false;
      secIds = renderReader(readerEl, cs);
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
    lenis.scrollTo(0, { immediate: true });
    lenis.resize();
    const root = cs ? readerEl : document;
    splitWords(root);
    observeReveals(root);
    requestAnimationFrame(trackToc);
  }

  // Chuyển trang bằng View Transitions: trang cũ lùi xuống mờ đi, trang mới trồi lên.
  // Khi mở hoặc đóng một hồ sơ, ảnh vụ án bay giữa con tem và ảnh lớn ở đầu trang đọc.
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
      if (!src) return;
      const to = current ? printImg() : deck.img(cases.indexOf(from));
      if (to) {
        to.style.viewTransitionName = NAME;
        to.closest('[data-reveal]')?.classList.add('in');
      }
    });
    vt.ready.catch(() => {});
    vt.finished.catch(() => {}).finally(() => document.querySelectorAll('.shot').forEach(i => { if (i.style.viewTransitionName) i.style.viewTransitionName = ''; }));
  }
  addEventListener('hashchange', route);

  showShelfInfo(cases[0]);
  splitWords(document.getElementById('foot'));
  route();

  // Trang đã dựng: gỡ khung chờ. Từ đây từng ảnh có khung chờ riêng (xem img.js).
  document.documentElement.classList.remove('boot');
  setTimeout(() => document.querySelector('.skel').remove(), 500);
  settled = new Promise(done => {
    setTimeout(done, 2500);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const box = current ? printImg() : deck.img(deck.sel);
      if (!box || box.classList.contains('ok')) return done();
      box.querySelector('img').addEventListener('load', done, { once: true });
    }));
  });
}
