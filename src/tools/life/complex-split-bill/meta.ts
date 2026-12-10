import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "complex-split-bill",
  name: "Chia tiền nhóm online",
  shortDesc:
    "Chia tiền ăn uống, du lịch hoặc sinh hoạt theo người trả và người tham gia từng khoản. Xem ai cần chuyển cho ai và tạo liên kết chia sẻ.",
  category: "life",
  keywords: [
    "chia tiền nhóm",
    "chia tiền đi du lịch",
    "tính tiền ai trả ai",
    "chia bill nhiều khoản",
    "chia tiền đi ăn",
    "cân đối công nợ bạn bè",
  ],
  badge: "Mới",
  clientOnly: true,
  howTo: [
    "Thêm tên thành viên và nhập từng khoản chi, người đã ứng tiền cùng những người có tham gia.",
    "Xem tổng chi, phần thực trả của mỗi người và danh sách chuyển khoản được cân đối tự động.",
    "Sao chép nội dung gửi nhóm hoặc tạo link để mọi người mở lại cùng một bảng chia tiền.",
  ],
  formulaNote:
    "Mỗi khoản được chia đều cho những người được chọn tham gia; phần dư theo đồng được phân lần lượt theo thứ tự thành viên. Chi phí thực của một người là tổng phần họ được chia, còn số đã ứng được trừ để ra số dư công nợ. Các khoản chuyển được ghép lần lượt giữa người còn thiếu nhiều nhất và người cần nhận nhiều nhất.",
  seoSections: [
    {
      heading: "Chia nhiều khoản chi theo đúng người tham gia",
      content:
        "Một chuyến đi thường có nhiều khoản không phải ai cũng dùng như tiền ăn, nước uống, bia, vé tham quan, phòng nghỉ hay taxi. Nếu chia toàn bộ tổng hóa đơn cho cả nhóm, người không uống bia hoặc không đi một chặng xe vẫn phải chịu phần không dùng. Công cụ chia tiền nhóm cho phép ghi riêng từng khoản, chọn người đã trả trước và đánh dấu chính xác những thành viên cùng hưởng khoản đó. Mỗi khoản được chia đều trong phạm vi những người được chọn, nên chi phí thực của từng thành viên phản ánh phần họ đã sử dụng thay vì một mức bình quân thiếu công bằng. Bạn có thể thêm hoặc bớt người, sửa số tiền và cập nhật danh sách tham gia ngay trên cùng một bảng.",
    },
    {
      heading: "Cân đối công nợ và giảm số lần chuyển khoản",
      content:
        "Sau khi cộng phần chi phí từng người và số tiền mọi người đã ứng, công cụ tính ra ai còn thiếu và ai cần nhận lại. Những khoản ứng trước được tính cho đúng người thanh toán; người trả hộ cả nhóm sẽ được hoàn lại phần tương ứng sau khi đã trừ chi phí cá nhân của họ. Danh sách gợi ý ghép người cần trả với người cần nhận theo số dư còn lại, nhờ đó tránh việc mọi thành viên lần lượt hoàn tiền cho từng người đã ứng. Đây là phương án thanh toán gọn để nhóm tham khảo và thực hiện; thành viên vẫn có thể thống nhất cách chuyển tiện hơn nếu thực tế cần gộp các khoản.",
    },
    {
      heading: "Chia sẻ bảng tính nhanh với bạn bè",
      content:
        "Khi kết quả đã sẵn sàng, bạn có thể sao chép phần tổng kết để gửi qua Zalo hoặc Messenger. Tùy chọn tạo link mã hóa danh sách thành viên và các khoản chi vào phần hash của địa chỉ trang, vì vậy người nhận mở link sẽ thấy bảng chia tiền tương ứng mà không cần nhập lại. Dữ liệu được xử lý ngay trong trình duyệt và link có thể được tạo lại sau khi chỉnh sửa. Hãy kiểm tra tên thành viên, số tiền và người tham gia trước khi chia sẻ để hạn chế nhầm lẫn. Link chứa toàn bộ dữ liệu chi tiêu trong phần mã hóa của địa chỉ, nên chỉ gửi cho những người bạn muốn cùng xem thông tin chuyến đi.",
    },
  ],
  faq: [
    {
      q: "Có thể chia một khoản cho một số người trong nhóm không?",
      a: "Có. Ở từng khoản chi, chỉ cần đánh dấu những người thực sự tham gia; khoản đó sẽ không được tính cho các thành viên còn lại.",
    },
    {
      q: "Link chia sẻ có lưu dữ liệu lên máy chủ không?",
      a: "Không. Dữ liệu được mã hóa trực tiếp vào phần #data của link và xử lý trong trình duyệt. Ai có link có thể xem nội dung được chia sẻ.",
    },
    {
      q: "Gợi ý chuyển khoản có luôn là phương án tối ưu tuyệt đối không?",
      a: "Công cụ ghép lần lượt số dư lớn nhất để tạo danh sách chuyển gọn. Với nhóm đặc biệt, bạn có thể thống nhất một phương án thuận tiện khác miễn tổng tiền nhận và trả vẫn cân bằng.",
    },
  ],
};
