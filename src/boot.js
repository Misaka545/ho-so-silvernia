// Điểm vào: đoạn mở đầu hiện trước, trang dựng phía sau. Màn che có sẵn trong index.html nên trang không lộ ra sớm.
const html = document.documentElement;
const cover = document.getElementById('op');
const withIntro = html.classList.contains('op-on');

const intro = withIntro ? import('./intro.js') : null;
const app = import('./main.js');
// Không tải được thì báo lỗi thay cho khung chờ.
app.catch(() => {
  const el = document.querySelector('.skel');
  el.removeAttribute('aria-hidden');
  el.classList.add('is-fail');
  el.innerHTML = '<p>Không tải được trang.</p><button class="open" type="button">Tải lại</button>';
  el.querySelector('button').addEventListener('click', () => location.reload());
});

if (withIntro) {
  let over = false;
  const finish = () => {
    if (over) return;
    over = true;
    cover.remove();
    html.classList.remove('op-on');
    try { sessionStorage.setItem('hs-intro', '1'); } catch {}
    app.then(m => m.holdScroll(false), () => {});
  };
  app.then(m => { if (!over) m.holdScroll(true); }, () => {});
  intro.then(m => m.playIntro(cover, app.then(m => m.settled))).then(finish, finish);
} else cover.remove();
