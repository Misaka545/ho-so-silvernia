// Trang đọc kiểu neo-swiss cho một vụ án.
// Mọi section dùng chung một kiểu đầu mục: số thứ tự, đường kẻ, tổng số section.
import { cases } from './data/cases.js';
import { boards } from './data/boards.js';
import { boardShot, clueShot, lqip } from './img.js';
import { boardHTML, wireBoard } from './board.js';
import { watchMotion, dropMotion } from './motion.js';

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Đoạn mở bằng gạch ngang là một lời thoại.
const paras = a => a.map(p => `<p${p.startsWith('– ') ? ' class="say"' : ''}>${p}</p>`).join('');
const pad = n => String(n).padStart(2, '0');
const names = o => o.orig ? `<p class="names"><span lang="en">${esc(o.orig)}</span></p>` : '';
// Kết khác: một object, hoặc một mảng khi vụ có nhiều hơn hai kết.
const altsOf = cs => [].concat(cs.alt || []);
const altId = i => i ? `khac-${i + 1}` : 'khac';

function sections(cs) {
  return [
    ...cs.story.map((s, i) => ({ id: 's' + i, label: s.h })),
    { id: 'bang', label: 'Bảng bằng chứng' },
    { id: 'ket', label: cs.ending.h },
    ...altsOf(cs).map((a, i) => ({ id: altId(i), label: a.h })),
    ...(cs.after || []).map((s, i) => ({ id: 't' + i, label: s.h })),
    { id: 'manh-moi', label: 'Manh mối' }
  ];
}

// Con dấu cao su: vòng chữ, dải giữa, mực loang không đều (nhiễu SVG cắt bớt mực và làm nhòe mép).
function stamp(kind, key = kind) {
  const alt = kind === 'alt';
  const id = 'ink-' + key;
  const banner = alt ? 'NOT PROVEN' : 'CASE CLOSED';
  const bottom = alt ? 'ALTERNATE ENDING' : 'TRUE ENDING';
  return `<svg class="stamp${alt ? ' is-alt' : ''}" viewBox="0 0 200 200" role="img" aria-label="${alt ? 'Kết khác' : 'Kết thật'}">
    <defs>
      <filter id="${id}" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="${alt ? 4 : 9}" result="grain"/>
        <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.5 1.55" result="speck"/>
        <feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="${alt ? 2 : 7}" result="press"/>
        <feColorMatrix in="press" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1.1 .35" result="pressA"/>
        <feComposite in="speck" in2="pressA" operator="arithmetic" k1="1" k2="0" k3="0" k4="0" result="mask"/>
        <feTurbulence type="turbulence" baseFrequency=".09" numOctaves="2" seed="3" result="warp"/>
        <feDisplacementMap in="SourceGraphic" in2="warp" scale="3.2" result="rough"/>
        <feComposite in="rough" in2="mask" operator="in"/>
      </filter>
      <mask id="${id}-m"><rect width="200" height="200" fill="#fff"/><rect x="0" y="78" width="200" height="44" fill="#000"/></mask>
      <path id="${id}-top" d="M 34 100 A 66 66 0 0 1 166 100"/>
      <path id="${id}-bot" d="M 25 100 A 75 75 0 0 0 175 100"/>
    </defs>
    <g filter="url(#${id})" fill="currentColor" stroke="currentColor">
      <g mask="url(#${id}-m)" fill="none">
        <circle cx="100" cy="100" r="93" stroke-width="5"/>
        <circle cx="100" cy="100" r="85" stroke-width="1.6"/>
        <circle cx="100" cy="100" r="58" stroke-width="1.6"/>
      </g>
      <g stroke="none" font-family="Archivo, Arial Narrow, sans-serif" font-weight="800" font-size="13.5" letter-spacing="2.2">
        <text><textPath href="#${id}-top" startOffset="50%" text-anchor="middle">SILVERNIA · EVIDENCE BOARD</textPath></text>
        <text><textPath href="#${id}-bot" startOffset="50%" text-anchor="middle">${bottom}</textPath></text>
        <text x="22" y="104" font-size="10" text-anchor="middle">★</text>
        <text x="178" y="104" font-size="10" text-anchor="middle">★</text>
      </g>
      <rect x="6" y="81" width="188" height="38" fill="none" stroke-width="3"/>
      <rect x="11" y="86" width="178" height="28" fill="none" stroke-width="1.2"/>
      <text x="100" y="108.5" stroke="none" text-anchor="middle" font-family="Archivo, Arial Narrow, sans-serif" font-weight="900" font-size="${alt ? 20 : 21}" letter-spacing="1.6" style="font-stretch:75%">${banner}</text>
    </g>
  </svg>`;
}

export function renderReader(root, cs) {
  const idx = cases.indexOf(cs);
  const prev = cases[idx - 1], next = cases[idx + 1];
  const secs = sections(cs);
  const total = pad(secs.length);
  const n = id => pad(secs.findIndex(s => s.id === id) + 1);
  // note: tên Cảnh (mục Vụ án chính) nằm chung hàng với số phần, không thành một dòng riêng.
  // after: phần truyện diễn ra sau khi vụ đã khép (mục Vụ án chính, khi Hồi còn tiếp sau phần kết).
  const storySecs = (list, pre) => list.map((s, i) => `<section id="${pre}${i}" class="r-sec">
        ${mark(pre + i, s.scene)}
        <h2 data-split>${esc(s.h)}</h2>
        <div data-reveal="rise">${paras(s.p)}</div>
      </section>`).join('');
  const mark = (id, note) => `<div class="mark" data-reveal><b>${n(id)}</b>${note ? `<span class="mark-note">${esc(note)}</span>` : ''}<i></i><span>${total}</span></div>`;
  const byKey = Object.fromEntries(cs.clues.map(c => [c.k, c]));
  const img = k => clueShot(cs, k);
  const map = boards[cs.code];
  dropMotion(root);

  root.style.setProperty('--accent', cs.accent);
  root.style.setProperty('--cloth', cs.cloth);
  root.innerHTML = `
  <header class="r-hero">
    <div class="r-hero-bg" style="background-image:url('${lqip(cs.code)}')" aria-hidden="true"></div>
    <div class="grid r-hero-in">
      <div class="r-hero-text">
        <p class="r-no" aria-hidden="true">${cs.label}</p>
        <p class="r-col">${esc(cs.col.vn)}${cs.sub ? ` · ${esc(cs.sub)}` : ` · <span lang="en">${esc(cs.col.en)}</span>`}</p>
        <h1 data-split>${esc(cs.title)}</h1>
        ${names(cs)}
        <p class="r-deck">${esc(cs.deck)}</p>
        <p class="r-place">${esc(cs.place)}</p>
      </div>
      <div class="r-print-wrap" data-reveal="wipe"><figure class="r-print">
        ${boardShot(cs, { alt: 'Hình vụ án trên Bảng bằng chứng', attrs: 'fetchpriority="high"' })}
      </figure></div>
    </div>
  </header>

  <div class="grid r-body">
    <aside class="r-toc" aria-label="Mục lục vụ án">
      <ol>${secs.map((s, i) => `<li><button data-go="${s.id}"><b>${pad(i + 1)}</b><span>${esc(s.label)}</span><span class="prog"><i></i></span></button></li>`).join('')}</ol>
    </aside>
    <article class="r-story">
      ${storySecs(cs.story, 's')}
    </article>
  </div>

  <section id="bang" class="r-board-sec${map ? ' has-map' : ''}">
    <div class="grid">
      <div class="r-board-head">
        ${mark('bang')}
        <h2 data-split>Bảng bằng chứng</h2>
        <p data-reveal="rise">${esc(cs.deduction.intro)}</p>
      </div>
    ${map ? `</div>${boardHTML(cs, map)}<div class="grid">` : ''}
      <ol class="r-steps">
        ${cs.deduction.steps.map((st, i) => `<li id="b${i}" class="r-step${st.uses.length ? '' : ' no-pin'}" data-reveal="rise">
          ${st.uses.length ? `<div class="r-pins">${st.uses.map((k, j) => `<figure style="--r:${j % 2 ? 2.5 : -2}deg">${img(k)}<figcaption>${esc(byKey[k].vn)}</figcaption></figure>`).join('')}</div>` : ''}
          <div class="r-step-text">
            <p class="r-step-n">${pad(i + 1)}</p>
            <h3>${esc(st.q)}</h3>
            ${paras(st.p)}
          </div>
        </li>`).join('')}
      </ol>
    </div>
  </section>

  <section id="ket" class="r-end">
    <div class="grid">
      <div class="r-end-side">
        ${mark('ket')}
        <div data-reveal="wipe"><figure class="r-proof">${img(cs.ending.img)}${cs.ending.open ? '' : stamp('true')}</figure></div>
      </div>
      <div class="r-end-text">
        <h2 data-split>${esc(cs.ending.h)}</h2>
        ${names(cs.ending)}
        ${cs.ending.line ? `<blockquote class="r-line" data-reveal="rise">${esc(cs.ending.line)}</blockquote>` : ''}
        <div data-reveal="rise">${paras(cs.ending.p)}</div>
      </div>
    </div>
  </section>

  ${altsOf(cs).map((a, i) => `<section id="${altId(i)}" class="r-alt">
    <div class="grid">
      <div class="r-end-side">
        ${mark(altId(i))}
        <div data-reveal="wipe"><figure class="r-proof is-alt">${img(a.img)}${stamp('alt', altId(i))}</figure></div>
      </div>
      <div class="r-end-text">
        <h2 data-split>${esc(a.h)}</h2>
        ${names(a)}
        <div data-reveal="rise">${paras(a.p)}</div>
      </div>
    </div>
  </section>`).join('')}

  ${cs.after ? `<div class="grid r-body r-after">
    <article class="r-story is-after">
      ${storySecs(cs.after, 't')}
    </article>
  </div>` : ''}

  <section id="manh-moi" class="r-file">
    <div class="grid">
      <div class="r-file-head">
        ${mark('manh-moi')}
        <h2 data-split>Manh mối</h2>
        <p class="r-count" aria-hidden="true">${pad(cs.clues.length)}</p>
      </div>
      <div class="r-clues">${cs.clues.map((c, i) => `<figure class="clue-card" data-reveal="rise" style="--d:${i % 3}">
        <div class="clue-frame" style="--r:${((i * 37) % 7 - 3) * 0.5}deg">${img(c.k)}</div>
        <figcaption><b>${esc(c.vn)}</b><span lang="en">${esc(c.en)}</span><p>${esc(c.d)}</p></figcaption>
      </figure>`).join('')}</div>
    </div>
  </section>


  <nav class="r-pager" aria-label="Chuyển vụ">
    ${prev ? `<a href="#${prev.id}" class="r-pg"><b>${prev.label}</b><span>${esc(prev.title)}</span><i aria-hidden="true">←</i></a>` : '<span class="r-pg is-empty"></span>'}
    ${next ? (next.locked
      ? `<span class="r-pg is-next is-locked"><b>${next.label}</b><span>${esc(next.title)}</span><i>Đang viết</i></span>`
      : `<a href="#${next.id}" class="r-pg is-next"><b>${next.label}</b><span>${esc(next.title)}</span><i aria-hidden="true">→</i></a>`) : '<span class="r-pg is-empty"></span>'}
  </nav>`;

  if (map) wireBoard(root, cs, map);
  watchMotion(root);

  // Tên manh mối trong truyện: bấm để xem ảnh và mô tả.
  root.querySelectorAll('.r-story .clue[data-clue]').forEach(el => {
    const c = byKey[el.dataset.clue];
    if (!c) return;
    el.tabIndex = 0;
    el.setAttribute('role', 'button');
    el.setAttribute('aria-expanded', 'false');
    const tip = document.createElement('span');
    tip.className = 'clue-tip';
    tip.innerHTML = `${img(c.k)}<b>${esc(c.vn)}</b><i lang="en">${esc(c.en)}</i><span>${esc(c.d)}</span>`;
    // Thẻ mở ở cuối đoạn để không cắt ngang câu văn.
    (el.closest('p') || el.parentElement).append(tip);
    const toggle = () => {
      const on = el.getAttribute('aria-expanded') !== 'true';
      root.querySelectorAll('.clue[aria-expanded="true"]').forEach(o => o.setAttribute('aria-expanded', 'false'));
      root.querySelectorAll('.clue-tip.on').forEach(o => o.classList.remove('on'));
      el.setAttribute('aria-expanded', String(on));
      tip.classList.toggle('on', on);
    };
    el.addEventListener('click', toggle);
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  });

  return secs.map(s => s.id);
}
