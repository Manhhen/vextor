import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "lucky-wheel-team-picker",
  name: "Vòng quay may mắn & Chia đội ngẫu nhiên",
  shortDesc:
    "Quay số trúng thưởng nhiều màu, tùy chỉnh trọng số và chia thành viên vào các đội ngẫu nhiên ngay trên trình duyệt.",
  category: "life",
  keywords: [
    "vòng quay may mắn",
    "vòng quay random online",
    "chia đội ngẫu nhiên",
    "bốc thăm trúng thưởng",
    "random tên",
    "chia nhóm lớp học",
  ],
  badge: "Nổi bật",
  clientOnly: true,
  howTo: [
    "Chọn tab Vòng quay hoặc Chia đội, rồi nhập danh sách tên hay phần thưởng; mỗi mục nằm trên một dòng.",
    "Ở vòng quay, có thể thêm trọng số sau dấu |; ở tab chia đội, chọn số đội muốn tạo.",
    "Nhấn Quay ngay hoặc Chia đội, sau đó xem lịch sử, sao chép kết quả hoặc điều chỉnh danh sách.",
  ],
  formulaNote:
    "Vòng quay chọn mục theo trọng số: xác suất của một mục bằng trọng số mục đó chia tổng trọng số hợp lệ. Chia đội trộn danh sách bằng Fisher–Yates với nguồn số ngẫu nhiên của trình duyệt, sau đó phân thành viên lần lượt để số lượng giữa các đội chênh nhau nhiều nhất một người.",
  seoSections: [
    {
      heading: "Tổ chức bốc thăm trực quan với vòng quay may mắn",
      content:
        "Vòng quay may mắn giúp người dẫn chương trình chọn người chơi, trao quà hoặc bốc thăm câu hỏi theo cách dễ theo dõi. Bạn nhập mỗi tên hoặc phần thưởng trên một dòng, công cụ sẽ chia bánh xe thành các lát màu riêng và hiển thị kim chỉ kết quả sau một lượt quay giảm tốc. Với cú pháp Tên | trọng số, bạn có thể điều chỉnh cơ hội tương đối cho từng mục, chẳng hạn giải đặc biệt có trọng số nhỏ hơn các phần quà thông thường. Trọng số không phải phần trăm cố định; công cụ quy đổi chúng theo tổng trọng số của danh sách hiện tại. Tùy chọn âm thanh tạo tiếng tick và giai điệu chúc mừng bằng Web Audio API, không cần tải tệp âm thanh. Bạn cũng có thể tự động bỏ mục vừa trúng khỏi vòng quay tiếp theo và xem lịch sử trong phiên hiện tại. Đây là lựa chọn tiện lợi cho livestream, lớp học, sự kiện nội bộ và hoạt động teambuilding cần một kết quả dễ quan sát trên màn hình lớn.",
    },
    {
      heading: "Chia đội cân bằng cho lớp học và hoạt động nhóm",
      content:
        "Khi cần chia nhanh một lớp học, nhóm bạn hoặc đội thi, hãy chuyển sang tab Chia đội, nhập danh sách thành viên và chọn từ 2 đến 12 đội. Công cụ xáo trộn danh sách trước khi phân bổ, đồng thời chia lần lượt để các đội có số người gần bằng nhau; nếu tổng số thành viên không chia hết, một vài đội sẽ nhiều hơn đội còn lại đúng một người. Kết quả được trình bày thành các thẻ riêng, thuận tiện để đọc trên điện thoại hoặc trình chiếu. Nút sao chép gom toàn bộ đội hình thành văn bản gọn để gửi vào nhóm chat. Cả vòng quay và chia đội đều chạy ngay trong trình duyệt, không cần đăng nhập hay gửi danh sách thành viên lên máy chủ. Bạn có thể dùng dữ liệu mẫu để thử cách hoạt động rồi thay bằng danh sách thật khi sẵn sàng. Với các hoạt động cần bốc thăm công khai, người tổ chức nên chiếu màn hình và thống nhất danh sách trước khi bắt đầu để mọi người cùng theo dõi.",
    },
  ],
  faq: [
    {
      q: "Trọng số trong vòng quay được tính như thế nào?",
      a: "Nhập theo dạng Tên | số, ví dụ Giải nhất | 1 và Giải vui | 4. Mục có trọng số 1 có cơ hội bằng một phần tư mục có trọng số 4, nếu chỉ so sánh hai mục này.",
    },
    {
      q: "Danh sách tên có được tải lên máy chủ không?",
      a: "Không. Việc quay, xáo trộn và tạo đội diễn ra ngay trên trình duyệt của bạn.",
    },
    {
      q: "Chia đội có đảm bảo số thành viên bằng nhau không?",
      a: "Có thể chênh tối đa một người. Khi số thành viên không chia hết cho số đội, các đội đầu tiên sẽ nhận thêm một người.",
    },
  ],
};
