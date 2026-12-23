import { defineConfig } from 'vite';

// boot.js gọi main.js và intro.js bằng import động. Báo trước cho trình duyệt để tải song song với boot.js,
// không phải chờ boot.js về rồi mới biết; intro chỉ báo khi lượt vào này có đoạn mở đầu.
const preloadChunks = {
  name: 'preload-chunks',
  transformIndexHtml: {
    order: 'post',
    handler(html, { bundle }) {
      if (!bundle) return;
      const file = name => './' + Object.values(bundle).find(c => c.type === 'chunk' && c.name === name).fileName;
      return [
        { tag: 'script', injectTo: 'head', children: `if(document.documentElement.classList.contains('op-on')){const l=document.createElement('link');l.rel='modulepreload';l.href='${file('intro')}';document.head.append(l)}` },
        { tag: 'link', attrs: { rel: 'modulepreload', href: file('main') }, injectTo: 'head' }
      ];
    }
  }
};

// base './' để bản build chạy được từ bất kỳ thư mục nào.
export default defineConfig({
  base: './',
  plugins: [preloadChunks],
  build: { target: 'es2020', chunkSizeWarningLimit: 900 }
});
