# Hướng dẫn Đưa VietTools Lên Mạng (Deploy Production)

Dự án đã được cấu hình sẵn cho tên miền **`https://viettools.vn`** (có thể đổi sang bất kỳ tên miền/subdomain nào qua biến môi trường `NEXT_PUBLIC_SITE_URL`).

---

## 1. Đẩy mã nguồn lên GitHub

```powershell
cd C:\Users\Admin\viettools-hub
git remote add origin https://github.com/<ten-tai-khoan>/viettools-hub.git
git push -u origin main
```

---

## 2. Deploy miễn phí lên Vercel (Khuyên dùng)

1. Đăng nhập [vercel.com](https://vercel.com) bằng GitHub → **Add New Project** → chọn repo `viettools-hub`.
2. Thêm biến môi trường (**Environment Variables**):
   - `NEXT_PUBLIC_SITE_URL` = `https://viettools.vn` (hoặc tên miền bạn trỏ).
   - *(Tùy chọn để giữ số liệu Dashboard & Xếp hạng công cụ dùng nhiều vĩnh viễn trên Serverless)*:
     - Tạo 1 database Redis miễn phí trên [upstash.com](https://upstash.com)
     - Thêm 2 biến:
       - `UPSTASH_REDIS_REST_URL`
       - `UPSTASH_REDIS_REST_TOKEN`
3. Bấm **Deploy**. Vercel tự động cấp chứng chỉ **HTTPS SSL** và chạy `npm run build`.
4. Vào **Settings → Domains** trên Vercel để gắn tên miền `viettools.vn` (trỏ bản ghi DNS A / CNAME theo hướng dẫn của Vercel).

---

## 3. Kiểm tra sau khi lên mạng (SEO & AdSense)

1. Kiểm tra toàn bộ URL trong Sitemap trả về HTTP 200 qua HTTPS:
   ```powershell
   npm run check:sitemap https://viettools.vn
   ```
2. Mở [Google Search Console](https://search.google.com/search-console) → xác minh domain `viettools.vn` → gửi đường dẫn **`https://viettools.vn/sitemap.xml`**.
3. Mở **`https://viettools.vn/dashboard`** để theo dõi nhóm công cụ nào có lượt mở & tỷ lệ hoàn thành cao nhất, sau đó mở rộng thêm tool ở nhóm đó bằng Orca + Codex (`.\scripts\orca-batch.ps1`).
4. Khi đã có lượng truy cập ổn định, gắn mã Google AdSense vào `src/app/layout.tsx` và các vị trí không che khuất nút thao tác của người dùng.
