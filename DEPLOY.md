# Hướng dẫn Đưa Vextor Lên Mạng (Deploy Production)

Dự án đã được cấu hình sẵn cho tên miền **`https://vextor.vn`** (có thể đổi sang bất kỳ tên miền/subdomain nào — ví dụ `https://vextor.<tai-khoan>.workers.dev` hoặc `https://vextor.com` — qua biến môi trường `NEXT_PUBLIC_SITE_URL`).

---

## 1. Đẩy mã nguồn lên GitHub

```powershell
cd C:\Users\Admin\viettools-hub
git remote add origin https://github.com/<ten-tai-khoan>/viettools-hub.git
git push -u origin main
```

---

## 2. Deploy miễn phí lên Cloudflare Workers (Khuyên dùng với repo `Manhhen/vextor`)

Dự án đã cấu hình sẵn `wrangler.jsonc` (`name: "vextor"`) và `open-next.config.ts` cho Cloudflare Workers:

1. Ở màn hình **Cloudflare Workers → Import Git Repository (`Manhhen/vextor`)**:
   - **Project name**: `vextor`
   - **Build command**: `npx opennextjs-cloudflare build` *(hoặc `npm run build:cf`)*
   - **Deploy command**: `npx wrangler deploy`
2. Trong **Settings → Variables and Secrets**, thêm:
   - `NEXT_PUBLIC_SITE_URL` = `https://viettools.vn` *(hoặc tên miền bạn gắn)*
   - `DASHBOARD_KEY` = `mat-khau-quan-tri-cua-ban` *(để khóa trang `/dashboard` nội bộ bằng mật khẩu)*
   - *(Tùy chọn lưu số liệu Dashboard vĩnh viễn)*: thêm `UPSTASH_REDIS_REST_URL` và `UPSTASH_REDIS_REST_TOKEN` từ [upstash.com](https://upstash.com).
3. Bấm **Deploy**. Sau khi xong, vào **Settings → Domains & Routes** trên Worker để gắn tên miền `viettools.vn`.

*(Hoặc nếu bạn muốn deploy trên Vercel, chỉ cần import `Manhhen/vextor` ở [vercel.com/new](https://vercel.com/new) và bấm Deploy.)*

---

## 3. Kiểm tra sau khi lên mạng (SEO & AdSense)

1. Kiểm tra toàn bộ URL trong Sitemap trả về HTTP 200 qua HTTPS:
   ```powershell
   npm run check:sitemap https://viettools.vn
   ```
2. Mở [Google Search Console](https://search.google.com/search-console) → xác minh domain `viettools.vn` → gửi đường dẫn **`https://viettools.vn/sitemap.xml`**.
3. Mở **`https://viettools.vn/dashboard`** để theo dõi nhóm công cụ nào có lượt mở & tỷ lệ hoàn thành cao nhất, sau đó mở rộng thêm tool ở nhóm đó bằng Orca + Codex (`.\scripts\orca-batch.ps1`).
4. Khi đã có lượng truy cập ổn định, gắn mã Google AdSense vào `src/app/layout.tsx` và các vị trí không che khuất nút thao tác của người dùng.
