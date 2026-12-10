import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "pomodoro-white-noise",
  name: "Đồng hồ Pomodoro và tiếng ồn trắng",
  shortDesc:
    "Hẹn giờ tập trung và nghỉ theo phương pháp Pomodoro. Theo dõi số phiên đã hoàn thành và trộn tiếng mưa, sóng biển hoặc âm thanh quán cà phê.",
  category: "calendar",
  keywords: [
    "đồng hồ pomodoro",
    "pomodoro tiếng ồn trắng",
    "white noise online",
    "âm thanh tập trung",
    "hẹn giờ học tập",
    "tiếng mưa thư giãn",
  ],
  badge: "Mới",
  clientOnly: true,
  howTo: [
    "Chọn phiên Làm việc, Deep Work, Nghỉ ngắn hoặc Nghỉ dài; bạn cũng có thể nhập số phút riêng.",
    "Nhấn Bắt đầu để chạy đồng hồ, rồi bật một hoặc nhiều âm thanh và chỉnh âm lượng theo ý thích.",
    "Tạm dừng hoặc đặt lại bất cứ lúc nào; phiên làm việc hoàn tất sẽ được tính vào tổng phiên hôm nay.",
  ],
  formulaNote:
    "Thời gian còn lại được tính từ mốc kết thúc để hạn chế sai lệch khi tab chạy nền. Âm thanh được tổng hợp từ nhiễu ngẫu nhiên trong AudioBuffer, qua bộ lọc và điều biến âm lượng bằng Web Audio API; không tải tệp âm thanh bên ngoài.",
  seoSections: [
    {
      heading: "Pomodoro linh hoạt cho học tập và công việc",
      content:
        "Đồng hồ Pomodoro giúp chia ngày làm việc thành những khoảng tập trung có điểm kết thúc rõ ràng. Bạn có thể bắt đầu ngay với phiên 25 phút Làm việc, 50 phút Deep Work, 5 phút Nghỉ ngắn hoặc 15 phút Nghỉ dài, hoặc nhập thời lượng phù hợp với nhiệm vụ. Khi hết giờ, một tiếng chuông nhẹ phát ngay trong trình duyệt để báo hiệu chuyển phiên. Bộ đếm phiên hoàn thành trong ngày giúp bạn nhìn lại nhịp làm việc mà không cần tạo tài khoản. Bộ đếm được lưu cục bộ theo ngày trên thiết bị, không gửi dữ liệu lên máy chủ. Hãy chọn một việc cụ thể trước khi bấm bắt đầu, tắt thông báo gây xao nhãng và dùng quãng nghỉ để rời màn hình, uống nước hoặc vận động nhẹ. Bạn có thể tạm dừng khi cần và đặt lại đồng hồ nếu muốn bắt đầu một chu kỳ mới.",
    },
    {
      heading: "Trộn tiếng mưa, sóng biển và âm nền tập trung",
      content:
        "Bộ trộn tiếng ồn trắng tạo âm thanh trực tiếp bằng Web Audio API thay vì phát tệp MP3. Tiếng mưa dùng nhiễu đã lọc để có sắc thái mềm và sáng; nền quán cà phê ấm dựa trên nhiễu trầm; tiếng sóng biển thay đổi nhịp âm lượng chậm để gợi cảm giác lên xuống; còn kênh gõ nhịp tập trung pha âm trung với nhịp điều biến nhẹ. Bật nhiều kênh cùng lúc để tạo lớp âm thanh riêng, sau đó điều chỉnh từng thanh trượt từ 0 đến 100 phần trăm. Âm thanh chỉ bắt đầu sau thao tác của bạn theo yêu cầu của trình duyệt và có thể dừng bất cứ lúc nào bằng công tắc. Vì mọi thứ được tạo trên thiết bị, công cụ không cần tải bản ghi âm hay kết nối mạng để phát tiếng nền. Dùng âm lượng vừa phải để âm thanh hỗ trợ tập trung mà vẫn thoải mái khi nghe lâu.",
    },
  ],
  faq: [
    {
      q: "Âm thanh có tải lên hoặc tải xuống tệp nào không?",
      a: "Không. Các âm thanh được tổng hợp ngay trong trình duyệt bằng AudioContext và AudioBuffer, không phát tệp MP3 bên ngoài.",
    },
    {
      q: "Tôi có thể phát nhiều âm thanh cùng lúc không?",
      a: "Có. Bật nhiều kênh tùy thích và chỉnh âm lượng riêng cho từng kênh để phối thành nền âm thanh phù hợp.",
    },
    {
      q: "Phiên hoàn thành hôm nay được tính như thế nào?",
      a: "Mỗi khi đồng hồ chạy hết một phiên, bộ đếm tăng một lần. Số phiên được lưu trên thiết bị và tự bắt đầu lại khi sang ngày mới.",
    },
  ],
};
