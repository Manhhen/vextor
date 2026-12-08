# Hướng dẫn dành cho AI Agent (Codex & Antigravity) trong Orca

Dự án này được thiết kế theo kiến trúc **mỗi công cụ là 1 thư mục độc lập** để nhiều agent có thể làm việc song song trên các Git worktree của Orca mà **không gây xung đột Git**.

## Quy tắc bắt buộc khi tạo công cụ mới

1. **Chỉ tạo/sửa file trong thư mục công cụ được giao**:
   `src/tools/<category>/<slug>/`
   (với `<category>` thuộc: `office | finance | seller | image | pdf | text-data | dev | calendar | life`).
2. **Không sửa các file dùng chung** khi chạy song song trên worktree:
   - Không sửa `src/app/**`, `src/components/**`, `src/lib/tool-types.ts`.
   - Không sửa tay `src/lib/registry.generated.ts` (file này tự sinh bởi script).
   - Các thư viện đã được cài sẵn dùng chung (không cần cài lại): `lucide-react`, `pdf-lib`, `jszip`, `qrcode`, `xlsx` (SheetJS). Ưu tiên Web API hoặc các thư viện sẵn có này để chạy 100% client-side.
3. **Cấu trúc bắt buộc của mỗi công cụ**:
   - `meta.ts`: Export `meta: ToolMeta` (xem mẫu ở `src/tools/finance/currency-converter/meta.ts`).
     - `slug` phải trùng tên thư mục `<slug>` và là duy nhất toàn repo.
     - Có `howTo` (3 bước ngắn tiếng Việt dễ hiểu), khuyến khích bổ sung `formulaNote`, `seoSections` (2–3 đoạn giải thích chi tiết chuẩn SEO ~300–500 chữ) và `faq` (2–3 câu hỏi thường gặp).
   - `Tool.tsx`: Export `default function ...({ onStart, onComplete }: ToolProps)`.
     - Đánh dấu `"use client";` ở dòng đầu tiên.
     - Gọi `onStart()` khi người dùng bắt đầu tương tác/nhập dữ liệu.
     - Gọi `onComplete()` khi tạo ra kết quả hoặc bấm sao chép/tải xuống thành công.
     - Giao diện tiếng Việt tự nhiên, sạch sẽ, dễ sử dụng trên cả điện thoại và máy tính (Tailwind CSS giống các tool mẫu).
     - Luôn có nút **Dữ liệu mẫu** hoặc giá trị mặc định hợp lý để người dùng thử được ngay trong 1 giây.
4. **Kiểm tra trước khi hoàn tất task (trong Orca worktree)**:
   - Nếu worktree chưa có `node_modules`, tạo junction nhanh: `cmd /c mklink /J node_modules C:\Users\Admin\viettools-hub\node_modules`
   - Chạy `npm run gen:registry` và `npm run lint`
   - Chạy `npm run build:worktree` (dùng Webpack để không vướng giới hạn symlink của Turbopack trên worktree)
   - Trước khi commit, chạy `git checkout -- src/lib/registry.generated.ts` để giữ nguyên file registry chung và tránh conflict khi merge về `main`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
