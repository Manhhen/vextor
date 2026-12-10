import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "rotate-delete-pdf",
  name: "Xoay và xóa trang PDF online",
  shortDesc: "Xoay trang PDF bị nghiêng hoặc ngược, bỏ các trang thừa rồi tải một bản PDF mới ngay trên trình duyệt.",
  category: "pdf",
  keywords: [
    "xoay trang pdf",
    "xóa trang pdf",
    "bỏ trang pdf",
    "xoay file pdf"
  ],
  badge: "Mới",
  clientOnly: true,
  relatedSlugs: [
    "images-to-pdf",
    "split-pdf",
    "merge-pdf"
  ],
  howTo: [
    "Chọn một file PDF hoặc bấm Dữ liệu mẫu.",
    "Xoay các trang lệch hướng và bỏ chọn những trang muốn xóa.",
    "Bấm Tải PDF để lưu bản đã chỉnh."
  ],
  formulaNote: "Công cụ thay đổi góc xoay của trang theo bước 90° và loại các trang đã bỏ chọn. Những trang được giữ lại vẫn theo thứ tự ban đầu.",
  seoSections: [
    {
      heading: "Sửa trang scan bị ngược hoặc nằm ngang",
      content: "Khi một trang bị nghiêng, xoay riêng trang đó để giữ nguyên các trang còn lại. Một lần bấm xoay thêm 90 độ theo chiều kim đồng hồ, hai lần sẽ lật 180 độ. Nếu cả tài liệu bị sai hướng, dùng nút xoay tất cả."
    },
    {
      heading: "Loại trang thừa trước khi chia sẻ PDF",
      content: "Bỏ chọn trang trắng, trang scan lỗi hoặc những trang không thuộc tài liệu cần gửi. Công cụ hiển thị số trang còn lại trước khi tải. Khi bỏ chọn nhầm, chọn lại trang đó để đưa trở lại bản xuất."
    }
  ],
  faq: [
    {
      q: "Công cụ có sửa file gốc không?",
      a: "Bạn nhận một bản PDF mới. File gốc trên thiết bị vẫn là bản đầu vào."
    },
    {
      q: "Khi xóa trang, dấu trang và biểu mẫu có được giữ lại không?",
      a: "Công cụ tạo tài liệu mới từ các trang được giữ. Bản xuất có thể mất dấu trang hoặc trường biểu mẫu cấp tài liệu."
    },
    {
      q: "PDF có mật khẩu có dùng được không?",
      a: "Bạn cần mở khóa bằng mật khẩu hợp lệ và lưu một bản PDF có thể chỉnh sửa trước khi dùng công cụ."
    }
  ]
};
