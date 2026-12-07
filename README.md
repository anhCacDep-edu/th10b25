# Mở khóa để tìm ra sự thật

Website tiếng Việt dùng HTML, CSS và JavaScript thuần, không cần cài thư viện hay chạy bước build.

## Chạy dự án

Tại thư mục dự án, chạy:

```sh
python3 -m http.server 8000
```

Truy cập **http://localhost:8000**. Dùng localhost hoặc HTTPS để trình duyệt hỗ trợ Web Crypto. Không nên chạy trực tiếp bằng `file://`.

## Cấu trúc

- `index.html`: HTML ngữ nghĩa, ổ khóa và hộp thoại gợi ý.
- `styles.css`: toàn bộ giao diện, responsive và hiệu ứng.
- `app.js`: thao tác nhập, giải mã, quản lý trạng thái và điều hướng.
- `ref/`: ảnh tham khảo gốc, không được tải bởi ứng dụng.

Home và TheTruthPage là hai màn hình trong cùng tài liệu. Cách tổ chức này tránh tạo một file HTML riêng chứa sẵn nội dung đơn mà người dùng có thể truy cập trực tiếp.

## Luồng sử dụng

1. Bấm A/B để đọc gợi ý; đóng bằng nút Đóng hoặc phím Escape. Hộp thoại giữ focus bên trong và trả focus về nút mở.
2. Nhập từng chữ số; focus tự chuyển ô. Có thể dùng phím trái/phải, Backspace, Enter hoặc dán cả bốn chữ số.
3. Khi đủ bốn chữ số, ứng dụng tự kiểm tra. Mật khẩu sai sẽ xóa các ô và thông báo để thử lại.
4. Khi giải mã thành công, quai khóa nâng lên, A/B biến mất. Sau 3 giây, ứng dụng hiển thị đơn ở `#TheTruthPage`.
5. Đọc đơn xin nghỉ học. Ngày bắt đầu nghỉ và ngày làm đơn được cố định là **12/12/2026**; không có phần thao tác cuối đơn. Tải lại trang để trở về Home đang khóa.
6. Tải lại, mở URL trang đơn trong tab khác hoặc điều hướng lịch sử đều trở về Home đang khóa. Không lưu trạng thái mở khóa hoặc thông tin cá nhân trong localStorage, sessionStorage hay cookie.

## Phạm vi bảo vệ

Mật khẩu không xuất hiện dạng rõ trong mã nguồn chạy của ứng dụng. Nội dung đơn được mã hóa bằng AES-GCM 256-bit, với khóa dẫn xuất từ mật khẩu bằng PBKDF2 SHA-256, 600.000 vòng lặp, salt ngẫu nhiên 16 byte và IV ngẫu nhiên 12 byte. AES-GCM đồng thời xác thực dữ liệu; ứng dụng không cần lưu một chuỗi mật khẩu để so sánh.

Đây là bảo vệ dành cho trò chơi giải đố, **không phải cơ chế bảo mật tuyệt đối**. Mật khẩu bốn chữ số chỉ có 10.000 khả năng nên vẫn có thể bị dò ngoại tuyến. Người dùng kiểm soát trình duyệt và có thể sửa logic bằng DevTools. Nội dung sau khi giải mã cũng đọc được qua Inspect. Muốn bảo đảm quyền truy cập thực sự cần backend kiểm tra mật khẩu, quản lý phiên và chỉ trả nội dung sau khi xác thực; yêu cầu đó vượt phạm vi website thuần tĩnh.

Ảnh trong `ref/` có đáp án trực quan. Nếu công khai website, đưa `index.html`, `styles.css`, `app.js` và thư mục minh họa `assets/` lên hosting, tránh công khai cả thư mục tài liệu này. Đây cũng không thay thế cho xác thực phía server.

## Nội dung gợi ý và đơn

- Gợi ý A được giữ theo ảnh. “Tờ thông điệp mật mã” không có trong tài liệu đã cung cấp; cần đưa tờ này riêng cho người chơi để họ suy ra hai chữ số đầu. Không tự tạo dữ kiện thay thế.
- Gợi ý B chỉ cộng những phần tử gồm toàn chữ số, phân cách bằng khoảng trắng. Phần tử có chữ hoặc dấu câu không được tính; số có số 0 ở đầu vẫn tính theo hệ thập phân.
- Đơn xin nghỉ học ngắn gọn của Phạm Hữu Lộc, học sinh lớp 10, gửi Ban Giám hiệu và giáo viên chủ nhiệm để xin nghỉ 3 ngày đi Đà Lạt cùng gia đình. Nội dung gồm thời gian nghỉ, lý do, lời hứa bổ sung bài vở và tên người làm đơn. Ngày bắt đầu nghỉ và ngày làm đơn là 12/12/2026. Đơn không có ô chỉnh sửa, nút khóa lại, ghi chú cuối trang hay chức năng in hoặc xuất file.
- Nội dung đơn nằm trong payload mã hóa của `app.js`. Muốn sửa mẫu gốc hoặc đổi mật khẩu cần mã hóa lại payload với cùng cấu trúc `salt`, `iv`, `iterations`, `ciphertext` (ciphertext kèm authentication tag theo Web Crypto).

## Kiểm tra thủ công

- Xem giao diện ở desktop và màn hình hẹp; không có cuộn ngang.
- Mở A/B bằng chuột và bàn phím; thử Tab, Shift+Tab, Escape.
- Thử chữ cái, nhập thiếu, mật khẩu sai, dán mật khẩu và Backspace.
- Dùng đáp án trong ảnh tham khảo để xác nhận hiệu ứng, ẩn A/B và thời gian chờ 3 giây.
- Mở thẳng `/#TheTruthPage`, refresh sau khi mở khóa và thử Back/Forward: phải quay về Home đang khóa.
- Kiểm tra chế độ giảm chuyển động và ngày cố định 12/12/2026 trong đơn.
