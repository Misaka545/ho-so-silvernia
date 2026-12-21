import { defineConfig } from 'vite';

// base './' để bản build chạy được từ bất kỳ thư mục nào, kể cả trang artifact.
export default defineConfig({
  base: './',
  build: { target: 'es2020', chunkSizeWarningLimit: 900 }
});
