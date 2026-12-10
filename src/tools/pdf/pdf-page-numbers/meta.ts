import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "pdf-page-numbers",
  name: "Đánh số trang PDF online",
  shortDesc:
    "Thêm số trang vào đầu hoặc chân trang PDF. Chọn vị trí, số bắt đầu và bỏ qua bìa trước khi tải bản đã đánh số.",
  category: "pdf",
  keywords: ["đánh số trang pdf", "thêm số trang pdf", "chèn số trang pdf", "đánh số trang pdf bỏ bìa"],
  badge: "Mới",
  clientOnly: true,
  relatedSlugs: ["merge-pdf", "split-pdf", "rotate-delete-pdf"],
  howTo: [
    "Chọn file PDF hoặc thử với dữ liệu mẫu.",
    "Chọn trang bắt đầu, số đầu tiên và vị trí đặt số.",
    "Bấm Đánh số và tải PDF để nhận bản mới.",
  ],
  formulaNote:
    "Mỗi trang từ mốc đã chọn nhận một số tăng dần. Công cụ xác định vị trí theo phần trang nhìn thấy và góc xoay hiện có của trang.",
  seoSections: [
    {
      heading: "Đánh số sau khi sắp xếp tài liệu",
      content:
        "Bạn có thể ghép hoặc tách các tài liệu trước, xóa các trang dư rồi đánh số cho bản gần hoàn chỉnh. Số in trên trang giúp người nhận đối chiếu nhanh khi xem bản in hoặc đọc cùng một tài liệu trên nhiều thiết bị.",
    },
    {
      heading: "Bỏ qua bìa hoặc tiếp tục dãy số",
      content:
        "Để bìa trống và phần nội dung bắt đầu từ 1, đặt trang bắt đầu là 2 và số đầu tiên là 1. Nếu PDF là phần tiếp theo của tài liệu đã đánh đến 20, bạn có thể nhập 21 làm số đầu tiên.",
    },
  ],
  faq: [
    {
      q: "Có đánh số PDF gồm cả trang ngang và trang dọc được không?",
      a: "Có. Vị trí đặt số được tính riêng theo khung nhìn và góc xoay của từng trang.",
    },
    {
      q: "Có thay số trang đã in sẵn trong tài liệu không?",
      a: "Công cụ thêm số mới lên trên nội dung hiện có. Hãy chọn một vị trí còn trống nếu PDF đã có số trang hoặc chữ ở lề.",
    },
  ],
};
