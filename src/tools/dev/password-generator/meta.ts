import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "password-generator",
  name: "Tạo mật khẩu mạnh ngẫu nhiên",
  shortDesc: "Tạo mật khẩu ngẫu nhiên từ 8 đến 64 ký tự. Tùy chọn chữ hoa, chữ thường, số, ký hiệu và loại ký tự dễ nhầm.",
  category: "dev",
  keywords: [
    "tạo mật khẩu mạnh",
    "trình tạo mật khẩu",
    "random password generator",
    "tạo mật khẩu ngẫu nhiên"
  ],
  badge: "Mới",
  clientOnly: true,
  relatedSlugs: [
    "base64-encoder-decoder",
    "json-formatter"
  ],
  howTo: [
    "Chọn độ dài mật khẩu.",
    "Bật những nhóm ký tự trang web chấp nhận.",
    "Bấm Tạo mật khẩu, sau đó sao chép kết quả nếu cần."
  ],
  formulaNote: "Công cụ lấy số ngẫu nhiên bằng Web Crypto ngay trên trình duyệt. Mật khẩu kết quả có ít nhất một ký tự thuộc mỗi nhóm đã chọn.",
  seoSections: [
    {
      heading: "Tạo mật khẩu theo yêu cầu từng dịch vụ",
      content: "Bạn có thể bật chữ hoa, chữ thường, số và ký hiệu. Nếu một dịch vụ không chấp nhận ký hiệu, bỏ chọn nhóm đó và tăng độ dài trong giới hạn cho phép. Độ dài mặc định 20 ký tự là điểm khởi đầu khi dịch vụ chấp nhận."
    },
    {
      heading: "Bỏ ký tự dễ nhầm khi cần nhập lại",
      content: "Tuỳ chọn loại ký tự dễ nhầm loại bỏ các cặp như 0 với O và 1 với l. Tùy chọn này phù hợp khi phải đọc hoặc nhập chuỗi bằng tay. Mật khẩu được sinh theo cấu hình mới sau mỗi lần bấm tạo."
    }
  ],
  faq: [
    {
      q: "Mật khẩu tạo ra có được lưu lại không?",
      a: "Kết quả chỉ tồn tại trong trang đang mở, trừ khi bạn chủ động sao chép hoặc lưu vào nơi khác."
    },
    {
      q: "Có thể tạo mật khẩu chỉ gồm chữ và số không?",
      a: "Có. Hãy tắt nhóm Ký hiệu và chọn các nhóm chữ hoặc số cần dùng."
    }
  ]
};
