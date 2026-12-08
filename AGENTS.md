# Hướng dẫn dành cho AI Agent (Codex & Antigravity) trong Orca

Dự án này được thiết kế theo kiến trúc **mỗi công cụ là 1 thư mục độc lập** để nhiều agent có thể làm việc song song trên các Git worktree của Orca mà **không gây xung đột Git**.

## Quy tắc bắt buộc khi tạo công cụ mới

1. **Chỉ tạo/sửa file trong thư mục công cụ được giao**:
   `src/tools/<category>/<slug>/`
   (với `<category>` thuộc: `finance | calendar | image | pdf | text-data | seller | dev | life`).
2. **Không sửa các file dùng chung** khi chạy song song trên worktree:
   - Không sửa `src/app/**`, `src/components/**`, `src/lib/tool-types.ts`.
   - Không sửa tay `src/lib/registry.generated.ts` (file này tự sinh bởi script).
   - Nếu công cụ cần thư viện npm mới (ví dụ `jszip`, `pdf-lib`, `qrcode`, `papaparse`), hãy ghi chú rõ hoặc chỉ cài nếu task cho phép. Ưu tiên Web API / thư viện nhẹ chạy 100% client-side.
3. **Cấu trúc bắt buộc của mỗi công cụ**:
   - `meta.ts`: Export `meta: ToolMeta` (xem mẫu ở `src/tools/finance/currency-converter/meta.ts`).
     - `slug` phải trùng tên thư mục `<slug>` và là duy nhất toàn repo.
     - Có `howTo` (3 bước ngắn tiếng Việt dễ hiểu).
   - `Tool.tsx`: Export `default function ...({ onStart, onComplete }: ToolProps)`.
     - Đánh dấu `"use client";` ở dòng đầu tiên.
     - Gọi `onStart()` khi người dùng bắt đầu tương tác/nhập dữ liệu.
     - Gọi `onComplete()` khi tạo ra kết quả hoặc bấm sao chép/tải xuống thành công.
     - Giao diện tiếng Việt tự nhiên, sạch sẽ, dễ sử dụng trên cả điện thoại và máy tính (Tailwind CSS giống các tool mẫu).
     - Luôn có nút **Dữ liệu mẫu** hoặc giá trị mặc định hợp lý để người dùng thử được ngay trong 1 giây.
4. **Kiểm tra trước khi hoàn tất task**:
   - Chạy `npm run gen:registry`
   - Chạy `npm run build`
   - Đảm bảo TypeScript & Next.js build thành công không lỗi.
