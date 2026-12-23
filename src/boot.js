// Điểm vào của trang: file nhỏ, quyết định thứ tự hiện. Màn che của đoạn mở đầu đã có sẵn trong index.html
// (lớp op-on do script đầu trang đặt), nên trang không bao giờ lộ ra trước đoạn mở đầu dù phần nào tải xong trước.
const html = document.documentElement;
const cover = document.getElementById('op');
const withIntro = html.classList.contains('op-on');

const intro = withIntro ? import('./intro.js') : null;
const app = import('./main.js');
// Mất mạng giữa chừng hoặc trang vừa có bản mới: thay khung chờ bằng lời báo, không để chờ mãi.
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
  // Đoạn mở đầu mờ đi khi trang đã dựng xong và ảnh đầu tiên đã có.
  intro.then(m => m.playIntro(cover, app.then(m => m.settled))).then(finish, finish);
} else cover.remove();
