import type { ToolMeta } from "@/lib/tool-types";

export const meta: ToolMeta = {
  slug: "currency-converter",
  name: "Quy đổi ngoại tệ theo tỷ giá tham khảo",
  shortDesc:
    "Quy đổi USD, EUR, yên Nhật, won Hàn Quốc và các ngoại tệ phổ biến sang VND. Dùng tỷ giá tham khảo hoặc nhập tỷ giá riêng.",
  category: "finance",
  keywords: [
    "quy đổi ngoại tệ",
    "đổi tiền usd sang vnd",
    "tỷ giá ngoại tệ hôm nay",
    "chuyển đổi tiền tệ",
    "đổi yên nhật sang tiền việt",
    "đổi usd sang vnd online", "1 đô bằng bao nhiêu tiền việt", "đổi tiền won sang vnd", "tỷ giá usd vnd", "công cụ đổi ngoại tệ Vextor", "vextor",
  ],
  badge: "Phổ biến",
  clientOnly: true,
  howTo: [
    "Nhập số tiền cần quy đổi hoặc chọn nhanh các mốc gợi ý.",
    "Chọn loại tiền nguồn và tiền đích (nhấn nút đảo chiều để đổi nhanh 2 chiều).",
    "Nếu muốn tính sát theo ngân hàng hoặc tiệm vàng, bật mục Tự nhập tỷ giá.",
  ],
  formulaNote: "Số tiền quy đổi = số tiền nguồn × tỷ giá tiền nguồn sang tiền đích. Tỷ giá quốc tế chỉ mang tính tham khảo, có thể khác giá mua/bán và phí của ngân hàng hoặc điểm đổi tiền; bạn có thể nhập tỷ giá riêng. Phép tính diễn ra trên trình duyệt, riêng việc lấy tỷ giá tham khảo cần kết nối mạng tới nguồn dữ liệu.",
  seoSections: [
    { heading: "Đổi ngoại tệ nhanh và dễ kiểm tra", content: "Khi chuẩn bị du lịch, mua hàng quốc tế, nhận lương ngoại tệ hoặc theo dõi khoản thanh toán, việc quy đổi sang đồng Việt Nam giúp bạn hình dung ngân sách nhanh hơn. Công cụ Vextor hỗ trợ các cặp tiền phổ biến như USD/VND, EUR/VND, JPY/VND, KRW/VND và CNY/VND. Nhập số tiền, chọn đồng tiền nguồn và đồng tiền muốn nhận để xem kết quả ngay; nút đảo chiều giúp kiểm tra phép tính theo hướng ngược lại. Bạn cũng có thể so sánh các khoản tiền ở nhiều mốc khác nhau mà không phải tự nhân chia trên máy tính. Tỷ giá hiển thị là tỷ giá tham khảo, không phải cam kết giao dịch. Giá thực tế tại ngân hàng thường có giá mua và giá bán riêng, thay đổi theo thời điểm, phương thức thanh toán và loại giao dịch. Vì vậy, hãy dùng kết quả để dự trù trước, sau đó xác nhận tỷ giá cuối cùng với nơi bạn đổi tiền hoặc đơn vị chuyển khoản." },
    { heading: "Cách dùng tỷ giá tự nhập", content: "Nếu bạn đã có tỷ giá từ ngân hàng, ví điện tử, hợp đồng hoặc quầy đổi tiền, hãy bật phần tự nhập tỷ giá và điền đúng giá trị đang áp dụng. Cách này hữu ích khi tính số tiền thực nhận sau một giao dịch cụ thể hoặc so sánh nhiều lựa chọn. Công thức cơ bản là lấy số tiền nguồn nhân với tỷ giá một đơn vị tiền nguồn đổi sang tiền đích; khi đảo chiều, tỷ giá tương ứng được tính nghịch đảo. Hãy kiểm tra chiều yết giá trước khi nhập, bởi 1 USD đổi được bao nhiêu VND khác với 1 VND đổi được bao nhiêu USD. Phí chuyển tiền, phí thẻ, chênh lệch mua bán và làm tròn của ngân hàng có thể ảnh hưởng số tiền cuối cùng mà công cụ không biết. Vextor giúp bạn tính nhanh phần quy đổi để tiện đối chiếu, còn chứng từ của tổ chức cung cấp dịch vụ là căn cứ chính thức cho giao dịch." },
    { heading: "Quyền riêng tư và giới hạn tham khảo", content: "Số tiền bạn nhập được dùng ngay trong trình duyệt để thực hiện phép tính; không cần tải ứng dụng hay tạo tài khoản. Khi cần tỷ giá mới, trang có thể gọi nguồn dữ liệu tỷ giá qua Internet, còn bạn vẫn có thể tự nhập tỷ giá nếu muốn tính độc lập với con số tham khảo. Trước khi đổi khoản lớn, nên xem thời điểm cập nhật, kiểm tra tỷ giá mua hay bán và hỏi rõ tổng phí. Với giao dịch quốc tế, tỷ giá của ngân hàng phát hành thẻ có thể khác tỷ giá trên thị trường. Bộ chuyển đổi ngoại tệ Vextor phù hợp cho ước lượng, học tập và đối chiếu nhanh nhiều loại tiền, nhưng không thay thế báo giá trực tiếp. Ghi lại tỷ giá cùng ngày giao dịch sẽ giúp bạn kiểm tra hóa đơn hoặc so sánh chi phí giữa các phương án chính xác hơn." },
  ],
  faq: [
    {
      q: "Tỷ giá được lấy từ đâu?",
      a: "Công cụ tự tải tỷ giá quốc tế tham khảo theo thời gian thực khi mở trang, kèm tỷ giá dự phòng nếu mất mạng. Bạn có thể tự sửa tỷ giá theo ngân hàng đang giao dịch.",
    },
    {
      q: "Dữ liệu nhập có bị lưu lại không?",
      a: "Không. Toàn bộ phép tính chạy ngay trên trình duyệt của bạn.",
    },
    { q: "Tỷ giá trên công cụ có phải giá ngân hàng sẽ áp dụng không?", a: "Không nhất thiết. Đây là tỷ giá tham khảo; ngân hàng có thể dùng giá mua/bán riêng và thu thêm phí. Bạn có thể nhập tỷ giá được báo để ước tính sát hơn." },
  ],
};
