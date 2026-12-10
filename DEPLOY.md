# Hướng dẫn Đưa Vextor Lên Mạng (Deploy Production)

Dự án đã được cấu hình sẵn cho tên miền **`https://vextor.site`** (có thể đổi sang bất kỳ tên miền/subdomain nào qua biến môi trường `NEXT_PUBLIC_SITE_URL`).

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
   - **Deploy command**: `npm run deploy:cf` để OpenNext nạp cache các trang dựng sẵn trước khi triển khai Worker.
2. Trong **Settings → Variables and Secrets**, thêm:
   - `NEXT_PUBLIC_SITE_URL` = `https://vextor.site` *(hoặc tên miền bạn gắn)*
   - `DASHBOARD_KEY` = `mat-khau-quan-tri-cua-ban` *(để khóa trang `/dashboard` nội bộ bằng mật khẩu)*
   - *(Tùy chọn lưu số liệu Dashboard vĩnh viễn)*: thêm `UPSTASH_REDIS_REST_URL` và `UPSTASH_REDIS_REST_TOKEN` từ [upstash.com](https://upstash.com).
3. Bấm **Deploy**. Sau khi xong, vào **Settings → Domains & Routes** trên Worker để gắn tên miền `vextor.site`.

*(Hoặc nếu bạn muốn deploy trên Vercel, chỉ cần import `Manhhen/vextor` ở [vercel.com/new](https://vercel.com/new) và bấm Deploy.)*

---

## 3. Kiểm tra sau khi lên mạng (SEO & AdSense)

Nếu website trả HTTP 503 kèm thông báo `Worker exceeded resource limits`, xem CPU và bộ nhớ trong Workers Logs. Dùng [hướng dẫn lỗi 1102 của Cloudflare](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1102/) để phân biệt hai giới hạn.

**Chuẩn hóa tên miền trên Cloudflare.** Bật [Always Use HTTPS](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/always-use-https/) cho vùng `vextor.site`. Nếu dùng tên miền `www.vextor.site`, tạo bản ghi DNS bật proxy và cấu hình [chuyển hướng 301 về tên miền gốc](https://developers.cloudflare.com/rules/url-forwarding/examples/redirect-www-to-root/). Giữ nguyên đường dẫn và tham số khi chuyển hướng.

1. Kiểm tra toàn bộ URL trong Sitemap trả về HTTP 200 qua HTTPS:
   ```powershell
   npm run check:sitemap https://vextor.site
   ```
2. Mở [Google Search Console](https://search.google.com/search-console) → xác minh thuộc tính Miền qua DNS TXT cho `vextor.site` → gửi đường dẫn **`https://vextor.site/sitemap.xml`**. Dùng tính năng Kiểm tra URL cho trang chủ và các công cụ ưu tiên như tính ROAS TikTok Shop, tạo VietQR và so sánh văn bản.
3. Mở **`https://vextor.site/dashboard`** để theo dõi nhóm công cụ nào có lượt mở & tỷ lệ hoàn thành cao nhất, sau đó mở rộng thêm tool ở nhóm đó bằng Orca + Codex (`.\scripts\orca-batch.ps1`).
4. Khi đã có lượng truy cập ổn định, gắn mã Google AdSense vào `src/app/layout.tsx` và các vị trí không che khuất nút thao tác của người dùng.
