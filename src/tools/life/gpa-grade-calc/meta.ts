import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "gpa-grade-calc",
  name: "Tính GPA học kỳ và GPA tích lũy",
  shortDesc:
    "Tính GPA hệ 4, điểm trung bình hệ 10 và xếp loại học lực theo điểm và số tín chỉ. Ước tính điểm cần đạt cho mục tiêu GPA.",
  category: "life",
  keywords: [
    "tính GPA đại học",
    "tính điểm trung bình tích lũy",
    "tính GPA hệ 4",
    "điểm trung bình hệ 10",
    "GPA mục tiêu",
    "cách tính điểm đại học",
  ],
  badge: "Mới",
  clientOnly: true,
  howTo: [
    "Nhập tên môn, số tín chỉ và điểm hệ 10 hoặc chọn nhanh điểm chữ tương ứng.",
    "Thêm các môn trong học kỳ để xem GPA hệ 4, trung bình hệ 10 và xếp loại cập nhật tự động.",
    "Dùng khung GPA mục tiêu để ước tính điểm kỳ tới; lưu dữ liệu vào trình duyệt hoặc tải tệp để dùng lại.",
  ],
  formulaNote:
    "Điểm trung bình có trọng số = tổng (điểm môn × số tín chỉ) / tổng số tín chỉ. Điểm chữ được quy đổi tham khảo: A+/A = 4.0, B+ = 3.5, B = 3.0, C+ = 2.5, C = 2.0, D+ = 1.5, D = 1.0, F = 0.0. Khi chọn điểm chữ, công cụ dùng mức điểm hệ 10 đại diện để tính trung bình hệ 10. Quy định quy đổi có thể khác nhau giữa các trường.",
  seoSections: [
    {
      heading: "Cách tính GPA hệ 4 và điểm trung bình hệ 10",
      content:
        "GPA là điểm trung bình có trọng số theo số tín chỉ của từng học phần. Vì vậy, môn học nhiều tín chỉ ảnh hưởng đến kết quả chung nhiều hơn môn ít tín chỉ. Công cụ tính tổng điểm từng môn nhân với số tín chỉ, sau đó chia cho tổng tín chỉ đã nhập. Kết quả được trình bày song song theo thang 4 và thang 10 để bạn dễ theo dõi học kỳ. Bạn có thể nhập điểm số hệ 10 hoặc chọn nhanh điểm chữ A+, A, B+, B, C+, C, D+, D, F. Khi chọn điểm chữ, một mức điểm số đại diện sẽ được dùng để ước tính điểm hệ 10; đây là quy ước tham khảo chứ không thay thế bảng quy đổi của trường. Hãy kiểm tra đề cương hoặc cổng đào tạo nếu trường áp dụng khoảng điểm khác. Những môn không tính vào GPA như giáo dục thể chất, quốc phòng hoặc học phần đạt/không đạt nên được loại khỏi danh sách nếu quy chế trường yêu cầu.",
    },
    {
      heading: "Ước tính GPA cần đạt trong kỳ tới",
      content:
        "Khung GPA mục tiêu giúp bạn lập kế hoạch dựa trên số tín chỉ đã tích lũy, GPA hiện tại, GPA mong muốn và số tín chỉ dự kiến đăng ký ở kỳ kế tiếp. Công thức lấy GPA mục tiêu nhân tổng tín chỉ sau kỳ tới, trừ đi tổng điểm quy đổi hiện có, rồi chia cho số tín chỉ mới. Kết quả cho biết mức GPA trung bình cần đạt trong kỳ để chạm mục tiêu tích lũy. Nếu kết quả lớn hơn 4.0, mục tiêu không thể đạt chỉ trong một kỳ theo thang 4; nếu nhỏ hơn 0, bạn đã vượt mục tiêu theo dữ liệu nhập. Đây là phép ước tính toán học, nên hãy cân nhắc số tín chỉ thực tế được tính GPA và quy chế cải thiện điểm của trường. Bạn có thể thử nhiều mục tiêu như 3.20 hoặc 3.60 để so sánh kế hoạch học tập.",
    },
    {
      heading: "Lưu bảng điểm để tiếp tục tính sau",
      content:
        "Danh sách môn học được lưu ngay trong trình duyệt trên thiết bị của bạn khi chọn lưu nhanh. Tệp tải xuống ở định dạng JSON có thể dùng làm bản sao lưu hoặc chuyển sang thiết bị khác bằng chức năng tải dữ liệu. Nút dữ liệu mẫu sinh viên điền sẵn một số học phần và tín chỉ để bạn thấy cách kết quả thay đổi mà không cần nhập từng dòng. Hãy thay dữ liệu mẫu bằng điểm chính thức trước khi dùng kết quả để lập kế hoạch. Xếp loại học lực được ước tính từ GPA hệ 4 theo các ngưỡng phổ biến: Xuất sắc từ 3.60, Giỏi từ 3.20, Khá từ 2.50 và Trung bình từ 2.00; dưới ngưỡng đó được ghi nhận là chưa đạt mức Trung bình. Một số trường có thể sử dụng ngưỡng hoặc điều kiện phụ riêng, chẳng hạn điểm rèn luyện hay số học phần bị điểm F. Vì vậy, kết quả phù hợp để tham khảo và tự theo dõi, còn quyết định chính thức thuộc về quy chế đào tạo của cơ sở giáo dục.",
    },
  ],
  faq: [
    {
      q: "Điểm chữ được quy đổi sang hệ 4 như thế nào?",
      a: "Công cụ dùng bảng tham khảo A+/A = 4.0, B+ = 3.5, B = 3.0, C+ = 2.5, C = 2.0, D+ = 1.5, D = 1.0 và F = 0.0. Bảng quy đổi thực tế có thể khác theo trường.",
    },
    {
      q: "Vì sao điểm hệ 10 khi chọn điểm chữ chỉ là ước tính?",
      a: "Mỗi trường có thể quy định khoảng điểm hệ 10 riêng cho từng điểm chữ. Công cụ dùng một mức đại diện để tính nhanh; hãy dùng điểm số chính thức nếu cần kết quả chính xác theo trường.",
    },
    {
      q: "Dữ liệu môn học được lưu ở đâu?",
      a: "Chức năng lưu nhanh lưu bảng điểm trong bộ nhớ cục bộ của trình duyệt trên thiết bị hiện tại. Bạn cũng có thể tải tệp JSON để tự sao lưu hoặc chuyển dữ liệu.",
    },
  ],
};
