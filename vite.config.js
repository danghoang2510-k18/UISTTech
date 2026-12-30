import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const root = path.dirname(fileURLToPath(import.meta.url));

const htmlPages = [
  'index.html',
  'san-pham.html',
  'hoat-dong.html',
  'bai-viet.html',
  'lien-he.html',
  'chinh-sach.html',
  '404.html',
];

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        htmlPages.map((file) => [path.basename(file, '.html'), path.resolve(root, file)]),
      ),
    },
  },
  plugins: [
    {
      // Các file JS là script thường (không phải module) nên Vite không tự gom, phải chép sang dist.
      name: 'copy-static-assets',
      apply: 'build',
      closeBundle(error) {
        if (error) return;
        for (const dir of ['js', 'assets']) {
          const from = path.resolve(root, dir);
          if (fs.existsSync(from)) {
            fs.cpSync(from, path.resolve(root, 'dist', dir), { recursive: true, force: true });
          }
        }
      },
    },
  ],
});
