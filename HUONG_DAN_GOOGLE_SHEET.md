# Hướng dẫn: tự động nhận kết quả học sinh về Google Sheet

Không cài phần này, trang vẫn chạy bình thường. Khi đó học sinh bấm **📊 Thống kê → Tạo mã kết quả** rồi gửi mã qua Zalo, thầy cô dán mã vào **Trang giáo viên**.

Cài phần này (khoảng 10 phút, làm một lần) thì kết quả của học sinh **tự gửi về** một Google Sheet của thầy cô. Trang tự gửi khi các em học xong một bài, nộp đúng một bài code, mở trang thống kê, và cứ 5 phút một lần trong lúc học.

## Bước 1. Tạo Google Sheet
1. Vào https://sheets.google.com và tạo một bảng tính mới, ví dụ đặt tên "Kết quả C++".
2. Trên menu chọn **Tiện ích mở rộng → Apps Script**.

## Bước 2. Dán mã
1. Xoá hết nội dung có sẵn trong trình soạn thảo Apps Script.
2. Mở file `google-apps-script.js` (cùng thư mục với file này), chép toàn bộ rồi dán vào.
3. Ở dòng `const MAT_KHAU = 'doi-mat-khau-nay';`, đổi thành mật khẩu riêng của thầy cô.
4. Bấm 💾 **Lưu**.

## Bước 3. Triển khai thành Web App
1. Bấm **Triển khai → Tùy chọn triển khai mới**.
2. Chọn loại **Ứng dụng web**.
3. **Thực thi với tư cách:** *Tôi*. **Người có quyền truy cập:** *Bất kỳ ai*.
4. Bấm **Triển khai** và cấp quyền cho tài khoản Google của thầy cô. Nếu Google cảnh báo "ứng dụng chưa được xác minh", bấm *Nâng cao → Đi tới … (không an toàn)*: đây là mã của chính thầy cô.
5. Sao chép **URL ứng dụng web**. Link có dạng `https://script.google.com/macros/s/..../exec`.

## Bước 4. Gắn link vào trang
Mở `index.html`, tìm dòng:

```js
const SHEET_URL='';
```

Dán link vào giữa hai dấu nháy, rồi đưa bản mới lên GitHub. Thầy cô cũng có thể gửi link cho Claude để Claude gắn và đưa lên giúp.

## Xem kết quả
- Mở Google Sheet, trang tính **KetQua**: mỗi học sinh một dòng, được cập nhật liên tục.
- Hoặc vào trang web → **👩‍🏫 Trang giáo viên** (link cuối trang), nhập mật khẩu, bấm **☁️ Tải từ Google Sheet** để xem bảng, sắp xếp, lọc theo lớp, xem chi tiết từng em và xuất Excel.

## Ghi chú
- **Thời gian học** chỉ được tính khi trang đang mở và học sinh có thao tác trong 90 giây gần nhất. Mở trang rồi bỏ đó thì không được tính.
- **Kết quả** được tính theo tỉ lệ *đúng ngay lần đầu* trên các câu hỏi và bài tập, cần làm ít nhất 15 câu: từ 85% trở lên là **Tốt**, từ 65% là **Đạt**, dưới 65% là **Chưa đạt**.
- Dữ liệu gốc nằm trên trình duyệt của học sinh. Nếu em xoá dữ liệu trình duyệt hoặc đổi máy thì sẽ bắt đầu lại từ đầu, nhưng các lần đã gửi lên Sheet vẫn còn.

## Cập nhật (12/2026): xoá học sinh và kết thúc năm học

Để nút **🗑️ Xoá học sinh này** và **🗑️ Kết thúc năm học** xoá được cả trên Google Sheet:

1. Mở Google Sheet → **Tiện ích mở rộng → Apps Script**.
2. Dán đè toàn bộ nội dung file `google-apps-script.js` mới. **Giữ nguyên dòng `MAT_KHAU`** của thầy cô.
3. Bấm **Triển khai → Quản lý triển khai → ✏️ Chỉnh sửa → Phiên bản: Phiên bản mới → Triển khai**. Đường link giữ nguyên.

Khi bấm "Kết thúc năm học", dữ liệu cũ được **chép sang một trang lưu trữ** (tên `LuuTru ngày-giờ`) rồi mới xoá, nên không bị mất.
