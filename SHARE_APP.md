# Cách gửi Porodomo cho người khác dùng thử

Nhờ bố mẹ hoặc giáo viên giúp đăng app và kiểm tra link trước khi gửi cho bạn bè, thầy cô hoặc giám khảo.

1. Mở [Netlify Drop](https://app.netlify.com/drop) trên máy tính.
2. Kéo **thư mục `porodomo-publish`** vào vùng đăng web. Trong thư mục này, `index.html` nằm cùng các tệp cần thiết. Nếu chỉ có `Porodomo-deploy.zip`, hãy giải nén vào một thư mục rồi kéo thư mục đó. Đừng kéo thư mục dự án lớn vì trong đó có tài liệu làm bài của nhóm.
3. Khi trang báo đăng xong, sao chép link có đuôi `netlify.app`.
4. Mở link đó bằng **một điện thoại hoặc máy tính khác**. Kiểm tra logo, bấm “Thử với bài mẫu”, thêm một bài và thử đồng hồ học/nghỉ.
5. Nếu mọi thứ hoạt động, gửi link đó cho người cần trải nghiệm.

**Lưu ý:** Mỗi người dùng Porodomo có danh sách bài riêng trên trình duyệt của họ. Bài ghi trên máy của Vinh không tự xuất hiện trên máy của mẹ hoặc bạn khác. Hãy dùng dữ liệu mẫu khi gửi link công khai; đừng nhập tin nhắn riêng của lớp, tên đầy đủ hay thông tin đăng nhập vào bản thử nghiệm.

Nếu sửa app sau này, cần tạo lại `Porodomo-deploy.zip` từ các tệp mới rồi đăng bản mới. Để giữ một link ổn định và cập nhật dễ hơn, bố mẹ hoặc giáo viên nên quản lý trang đã đăng trong tài khoản của mình.

Muốn dùng nút báo thưởng qua Gmail, bố mẹ hoặc giáo viên cần cấu hình Google Client ID theo [README.md](README.md), điền vào `config.js` trong bản đăng web và thêm địa chỉ gốc của trang đã đăng vào Google Cloud. Nếu chưa cấu hình, xu và tủ đồ vẫn dùng được.
