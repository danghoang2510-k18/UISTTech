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

// URL không khớp trang nào thì trả về 404.html (dùng cho npm run dev và npm run preview).
function serve404(dir, server, transform) {
  server.middlewares.use(async (req, res, next) => {
    try {
      const wantsHtml = (req.headers.accept || '').includes('text/html');
      const url = decodeURIComponent((req.url || '/').split('?')[0]);
      const file = path.join(dir, url.endsWith('/') ? `${url}index.html` : url);
      if (!wantsHtml || url.startsWith('/@') || fs.existsSync(file)) return next();
      const html = fs.readFileSync(path.join(dir, '404.html'), 'utf8');
      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.end(transform ? await transform(html) : html);
    } catch (error) {
      next(error);
    }
  });
}

export default defineConfig({
  appType: 'mpa',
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
      name: 'serve-404-page',
      configureServer(server) {
        return () => serve404(root, server, (html) => server.transformIndexHtml('/404.html', html));
      },
      configurePreviewServer(server) {
        return () => serve404(path.resolve(root, 'dist'), server);
      },
    },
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
