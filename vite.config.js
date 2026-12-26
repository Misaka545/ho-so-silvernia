import { defineConfig } from 'vite';
import { cases, legacyIds } from './src/data/cases.js';
import { VERSION } from './src/data/images.js';

// Tải sẵn main.js và intro.js (boot.js gọi bằng import động), intro chỉ khi lượt vào có đoạn mở đầu.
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

// Tải sẵn ảnh lớn đầu tiên: tem đầu ở trang chủ, hoặc ảnh của hồ sơ được mở thẳng.
const preloadCover = {
  name: 'preload-cover',
  transformIndexHtml(html, { bundle }) {
    if (!bundle) return;
    const code = Object.fromEntries(cases.map(c => [c.id, c.code]));
    for (const [old, id] of Object.entries(legacyIds)) code[old] = code[id];
    return [{ tag: 'script', injectTo: 'head-prepend', children: `{const l=document.createElement('link');l.rel='preload';l.as='image';l.fetchPriority='high';l.href='./assets/boards/board-'+(${JSON.stringify(code)}[location.hash.slice(1)]||${cases[0].code})+'.webp?v=${VERSION}';document.head.append(l)}` }];
  }
};

export default defineConfig({
  base: './',
  plugins: [preloadChunks, preloadCover],
  build: { target: 'es2020', chunkSizeWarningLimit: 900 }
});
