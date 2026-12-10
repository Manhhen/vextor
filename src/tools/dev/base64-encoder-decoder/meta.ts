import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "base64-encoder-decoder",
  name: "Mã hóa và giải mã Base64 cho văn bản",
  shortDesc: "Chuyển văn bản UTF-8, kể cả tiếng Việt, sang Base64 hoặc giải mã về văn bản. Hỗ trợ Base64 chuẩn và Base64URL.",
  category: "dev",
  keywords: [
    "base64 encode decode",
    "mã hóa base64",
    "giải mã base64",
    "base64url",
    "base64 tiếng việt"
  ],
  badge: "Mới",
  clientOnly: true,
  relatedSlugs: [
    "json-formatter",
    "csv-json-markdown-converter"
  ],
  howTo: [
    "Chọn mã hóa hoặc giải mã và chọn định dạng Base64.",
    "Nhập văn bản UTF-8 hoặc chuỗi Base64 cần xử lý.",
    "Bấm Chuyển đổi rồi sao chép kết quả hoặc dùng kết quả làm đầu vào."
  ],
  formulaNote: "Mã hóa chuyển văn bản thành byte UTF-8 trước khi biểu diễn bằng Base64. Base64URL dùng ký tự gạch ngang và gạch dưới thay cho dấu cộng và gạch chéo, đồng thời có thể bỏ dấu đệm.",
  seoSections: [
    {
      heading: "Khi nào nên dùng Base64?",
      content: "Base64 biểu diễn dữ liệu byte bằng một tập ký tự ASCII. Định dạng này thường xuất hiện trong ví dụ API, tệp cấu hình và dữ liệu cần đi qua một trường văn bản. Công cụ chuyển đổi trực tiếp giữa văn bản UTF-8 và Base64, hỗ trợ dấu tiếng Việt và emoji."
    },
    {
      heading: "Phân biệt Base64 chuẩn và Base64URL",
      content: "Base64 chuẩn có thể chứa dấu cộng, gạch chéo và dấu bằng ở cuối. Base64URL dùng một bảng ký tự phù hợp hơn cho giá trị trong URL. Chọn cùng định dạng với hệ thống gửi hoặc nhận chuỗi để tránh lỗi khi chuyển dữ liệu."
    }
  ],
  faq: [
    {
      q: "Base64 có giúp giữ bí mật nội dung không?",
      a: "Bất kỳ ai có chuỗi Base64 đều có thể giải mã. Đây là cách biểu diễn dữ liệu, không cung cấp mã hóa bảo mật."
    },
    {
      q: "Vì sao chuỗi hợp lệ vẫn báo không phải văn bản UTF-8?",
      a: "Nội dung bên trong Base64 có thể là ảnh hoặc dữ liệu nhị phân. Công cụ này giải mã kết quả dạng văn bản UTF-8."
    }
  ]
};
