import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "diff-text-checker",
  name: "So sánh văn bản online",
  shortDesc:
    "So sánh hai đoạn văn bản hoặc mã nguồn theo từng dòng. Xem phần thêm, xóa và giữ nguyên trực tiếp trên trình duyệt.",
  category: "dev",
  relatedSlugs: ["remove-vn-accents", "csv-json-markdown-converter"],
  keywords: [
    "so sánh văn bản",
    "diff checker",
    "so sánh code online",
    "tìm dòng khác nhau",
    "đối chiếu nội dung",
  ],
  badge: "Mới",
  clientOnly: true,
  howTo: [
    "Dán phiên bản cũ vào Văn bản A và phiên bản mới vào Văn bản B.",
    "Chọn bỏ qua khoảng trắng đầu/cuối dòng hoặc không phân biệt hoa thường nếu cần.",
    "Xem các dòng thêm, xóa, giữ nguyên cùng số dòng và thống kê bên dưới.",
  ],
  formulaNote:
    "Công cụ dùng thuật toán dãy con chung dài nhất (LCS) để ghép các dòng giống nhau theo thứ tự. Những dòng chỉ có ở B được đánh dấu thêm, dòng chỉ có ở A được đánh dấu xóa.",
  seoSections: [
    {
      heading: "Đối chiếu nhanh hai phiên bản văn bản",
      content:
        "Diff Checker giúp bạn nhận ra chính xác điểm khác nhau giữa hai đoạn văn bản mà không phải đọc lại từng dòng bằng mắt. Dán bản cũ vào ô Văn bản A, bản mới vào ô Văn bản B, công cụ sẽ ghép những dòng giống nhau và trình bày phần thay đổi theo thứ tự. Dòng màu xanh có dấu cộng là nội dung được thêm vào phiên bản mới; dòng màu đỏ có dấu trừ là nội dung đã bị xóa; dòng giữ nguyên được hiển thị trung tính để bạn có mốc so sánh. Số dòng đi kèm giúp quay lại kiểm tra đúng vị trí trong tài liệu hoặc tệp mã nguồn. Thống kê tổng số dòng thêm, xóa và giữ nguyên cung cấp cái nhìn nhanh về quy mô thay đổi. Bạn có thể dùng dữ liệu mẫu để xem cách hiển thị trước khi đưa nội dung của mình vào. Công cụ chạy trực tiếp trong trình duyệt, phù hợp cho thao tác nhanh với ghi chú, nội dung biên tập, cấu hình và đoạn code ngắn.",
    },
    {
      heading: "Tùy chọn so sánh linh hoạt cho code và tài liệu",
      content:
        "Trong nhiều trường hợp, khác biệt về định dạng không quan trọng bằng thay đổi nội dung. Hãy bật tùy chọn bỏ qua khoảng trắng đầu và cuối dòng để tránh đánh dấu khác biệt chỉ do thụt lề hoặc khoảng trắng thừa ở mép dòng. Tùy chọn không phân biệt chữ hoa và chữ thường hữu ích khi bạn chỉ muốn rà soát nội dung từ ngữ, chẳng hạn khi đối chiếu danh sách hoặc văn bản đã chuẩn hóa. Mỗi tùy chọn chỉ thay đổi cách nhận diện dòng tương đương; nội dung được hiển thị vẫn giữ nguyên như bản gốc để bạn kiểm tra. Bộ so sánh sử dụng LCS (Longest Common Subsequence), tức dãy con chung dài nhất, nhằm giữ đúng thứ tự các dòng chung và đặt thay đổi vào vị trí dễ hiểu. Cách trình bày này hữu ích khi xem lại phiên bản tài liệu, kiểm tra thay đổi trong mã, rà soát bản dịch hoặc xác minh nội dung trước khi cập nhật. Không cần tải phần mềm hay gửi dữ liệu lên máy chủ, nên bạn có thể bắt đầu ngay trên thiết bị của mình.",
    },
    {
      heading: "Cách đọc kết quả và thống kê dòng",
      content:
        "Kết quả được sắp theo trình tự xuất hiện trong hai đầu vào. Số dòng của A và B được ghi riêng, vì một dòng có thể chuyển vị trí sau khi chèn hoặc xóa nội dung. Dòng thêm chỉ có số thứ tự phía B, còn dòng xóa chỉ có số thứ tự phía A; dòng giữ nguyên có số của cả hai phiên bản. Hãy đọc các dấu cộng và trừ cùng màu nền để phân biệt nhanh những thay đổi, sau đó kiểm tra các dòng giữ nguyên ở gần đó để hiểu ngữ cảnh. Tổng số dòng giữ nguyên phản ánh phần nội dung được ghép giữa hai bản, trong khi số dòng thêm và xóa cho biết lượng thay đổi được phát hiện. Khi hai phiên bản có nhiều dòng giống hệt lặp lại, thuật toán chọn cách ghép theo thứ tự để tạo một luồng kết quả ổn định. Với văn bản dài, bạn có thể thu hẹp nội dung cần kiểm tra hoặc tắt tùy chọn không cần thiết để việc rà soát tập trung hơn. Công cụ hỗ trợ đối chiếu, còn quyết định thay đổi nào là đúng vẫn nên dựa trên yêu cầu và ngữ cảnh của tài liệu hoặc dự án.",
    },
  ],
  faq: [
    {
      q: "Dữ liệu của tôi có được tải lên máy chủ không?",
      a: "Không. Việc so sánh được thực hiện ngay trong trình duyệt trên thiết bị của bạn.",
    },
    {
      q: "Tùy chọn bỏ qua khoảng trắng thay đổi nội dung hiển thị chứ?",
      a: "Không. Tùy chọn chỉ ảnh hưởng cách ghép dòng tương đương; kết quả vẫn hiển thị nguyên văn bản gốc.",
    },
    {
      q: "Công cụ có so sánh theo ký tự không?",
      a: "Công cụ này so sánh theo từng dòng. Những thay đổi bên trong một dòng sẽ được thể hiện bằng cách dòng đó bị xóa và dòng mới được thêm.",
    },
  ],
};
