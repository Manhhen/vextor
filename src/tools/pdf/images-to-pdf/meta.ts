import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "images-to-pdf",
  name: "Chuyển ảnh JPG, PNG và WebP sang PDF",
  shortDesc: "Gộp nhiều ảnh JPG, PNG hoặc WebP thành một PDF khổ A4. Đổi thứ tự, chọn hướng và lề trang rồi tải file trực tiếp trên trình duyệt.",
  category: "pdf",
  keywords: [
    "ảnh sang pdf",
    "jpg sang pdf",
    "png sang pdf",
    "webp sang pdf",
    "gộp ảnh thành pdf"
  ],
  badge: "Mới",
  clientOnly: true,
  relatedSlugs: [
    "rotate-delete-pdf",
    "merge-pdf",
    "batch-image-compress"
  ],
  howTo: [
    "Chọn hoặc kéo thả ảnh JPG, PNG hay WebP.",
    "Sắp xếp ảnh và chọn hướng giấy, lề trang.",
    "Bấm Tạo và tải PDF để nhận một file chứa tất cả các ảnh."
  ],
  formulaNote: "Trình duyệt đọc ảnh theo hướng hiển thị và thu nhỏ cạnh dài về tối đa 2.400 pixel khi cần. Mỗi ảnh được đặt vừa trong một trang A4, giữ tỉ lệ và dùng nền trắng.",
  seoSections: [
    {
      heading: "Gộp ảnh chụp tài liệu thành một PDF",
      content: "Ảnh bài tập, hóa đơn hoặc tài liệu đã chụp có thể được gom thành một file dễ gửi. Mỗi ảnh trở thành một trang, theo đúng thứ tự danh sách. Dùng nút lên xuống để xếp lại tên file trước khi tạo PDF."
    },
    {
      heading: "Chọn hướng và lề giấy A4",
      content: "Chế độ tự động bố trí từng trang theo ảnh ngang hoặc ảnh dọc. Nếu hồ sơ cần đồng nhất, có thể đặt tất cả trang theo một hướng. Lề 10 mm phù hợp khi muốn chừa khoảng trống để in hoặc ghi chú. Ảnh giữ tỉ lệ và được căn giữa trong vùng còn lại."
    }
  ],
  faq: [
    {
      q: "PDF có tìm kiếm được chữ trong ảnh không?",
      a: "PDF chứa hình ảnh. Việc nhận diện chữ cần một công cụ OCR riêng."
    },
    {
      q: "Có thể chuyển bao nhiêu ảnh một lần?",
      a: "Bạn có thể thêm tối đa 40 ảnh, mỗi ảnh tối đa 25 MB và tổng dung lượng không quá 100 MB."
    }
  ]
};
