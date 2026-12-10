# Porodomo — bản thử nghiệm STEMPetition

Ứng dụng web giúp học sinh lớp 4 trả lời ba câu hỏi mỗi tối: **đã kiểm tra đủ nguồn bài chưa, bài nào đã/chưa làm, và đồ đã chuẩn bị đủ chưa**. Tên ứng dụng do nhóm chọn là **Porodomo**, với logo quả cà chua trong `logo.svg`.

## Chạy ứng dụng

Không cần cài thư viện hay tạo tài khoản. Có thể thử nhanh bằng cách nhấp đúp `index.html`. Để việc lưu dữ liệu ổn định hơn, nên chạy theo các bước dưới đây:

1. Mở Terminal tại thư mục này.
2. Chạy `python3 -m http.server 8000` (trên Windows có thể dùng `py -m http.server 8000`).
3. Mở [http://localhost:8000](http://localhost:8000) bằng trình duyệt.
4. Bấm **Tạo dữ liệu mẫu** ở cuối trang để xem một buổi học minh họa.

Muốn dừng máy chủ, quay lại Terminal và nhấn `Ctrl+C`.

## Luồng demo ngắn

1. Khi mở app, cà chua nhảy từ trên trời xuống chào **“Hi, cùng học nào!”**. Lời chào ở lại đến khi con bấm **Vào học**; dòng chữ cũng luôn hiện dưới tên Porodomo ở đầu app.
2. Trên điện thoại hoặc iPad, dùng các nút lớn ở cạnh dưới: **1. Bài tập**, **2. Thứ tự**, **3. Đồ dùng**, **4. Học 25/5**. Nút **Thêm** mở Tất cả việc, Thư viện, Tủ đồ và Mẹ xem nhanh. Mỗi mục mở một màn riêng; phần nhiều thông tin có thể cuộn bên trong màn đó.
3. Ở **1. Bài tập**, màn **Nguồn cần nạp bài tập** có hai khung: **Bài tập trên lớp** (worksheet bài tập về nhà, Zalo 4A2, Facebook, cô dặn miệng) và **Bài tập học thêm** (Toán, Văn, tiếng Anh). Mỗi nguồn có biểu tượng riêng và tên rõ ràng. Chạm một nguồn rồi chọn **Có bài**, **Đã xem · không có bài**, hoặc với lớp học thêm chọn **Hôm nay nghỉ / không học**. Nếu chọn Có bài, phải ghi ít nhất một bài từ nguồn đó trước khi mở **Bước tiếp theo**.
4. Nút **Nhập bài** mở màn nhập riêng. Con có thể dán chữ từ tin nhắn, thêm ảnh từ máy hoặc dán ảnh, hoặc bấm micro để nói bài. Sau đó app mở danh sách bài tìm được. Con sửa tên bài, điền môn học, chọn ngày cần xong, bỏ dòng sai hoặc thêm dòng thiếu rồi lưu cả danh sách vào nguồn. Nếu có mạng, cà chua thử đọc chữ từ ảnh để con kiểm tra và sửa. Con xem lại danh sách rồi bấm Lưu các bài vào nguồn. Ảnh được lưu kèm bài trên thiết bị; sau khi lưu, app mở lại nguồn để con thấy bài vừa ghi. Nếu không đọc được chữ, con có thể thêm từng bài trong màn xem lại. Micro phụ thuộc trình duyệt, nên vẫn có ô gõ và có thể dùng micro của bàn phím.
5. Ở **2. Thứ tự**, bài bắt buộc tối nay được đặt trước bài bắt buộc sắp tới và bài khuyến khích. Bài gần hạn đứng đầu nhóm. Ở **3. Đồ dùng**, xem đồ cần chuẩn bị theo môn, theo bài và đánh dấu bút, thước, tẩy, nước uống.
6. Ở **4. Học 25/5**, cà chua chạy cùng con trong 25 phút học rồi nghỉ ở quán nước 5 phút. Nếu làm xong sớm, bấm **Hoàn thành bài này**. Khi hết giờ nghỉ, app nhắc quay lại và hiện thời gian nghỉ quá. App không thể tự dừng trò chơi ở trang khác.
7. Khi đánh dấu xong một bài (kể cả trong đồng hồ Porodomo), con chọn **⭐ Nhận sao trong app** hoặc **💌 Nhờ mẹ thưởng**. Mỗi bài chỉ chọn một cách. Lời nhắn xin thưởng hiện trong **Thêm → Mẹ xem nhanh** trên cùng thiết bị để mẹ xem và bấm **Mẹ đã thưởng** sau khi quyết định. Nếu con chuyển bài về chưa xong, lựa chọn thưởng của bài đó được xóa. Trong **Thêm → Tủ đồ và thưởng**, con còn có thử thách riêng: hoàn thành buổi học trong 90 phút được 1 xu; đủ 5 ngày đạt mục tiêu được chọn vương miện trong app hoặc báo Gmail bố mẹ.
8. Trong **Thêm → Thư viện**, con đọc năm truyện ngắn về trung thực, tử tế, kiên trì, trách nhiệm và suy nghĩ tích cực.

## Cài Gmail cho bố mẹ

Phần tủ đồ, xu và mốc 5 ngày chạy ngay trên thiết bị. Để gửi email thật, bố mẹ hoặc giáo viên cần cấu hình Google một lần:

1. Tạo dự án trên Google Cloud, bật **Gmail API**, tạo màn hình đồng ý OAuth và **OAuth Client ID** loại **Web application**.
2. Thêm địa chỉ gốc của website đã đăng vào **Authorized JavaScript origins**. Để thử trên máy, thêm `http://localhost:8000`. Trang `file://` mở bằng nhấp đúp không dùng được đăng nhập Google.
3. Thêm Gmail của bố mẹ làm **test user** nếu ứng dụng còn ở chế độ thử nghiệm. Cấp hai quyền `gmail.send` và `userinfo.email` trên màn hình đồng ý. Quyền gửi Gmail có thể cần Google xét duyệt nếu phát hành rộng rãi.
4. Mở `config.js`, điền Client ID vào `googleClientId`, ví dụ `googleClientId: '123456-abc.apps.googleusercontent.com'`. **Không** đặt client secret, mật khẩu hay mã đăng nhập vào file.
5. Đăng lại cả thư mục ứng dụng. Bố mẹ vào **Mẹ xem nhanh → Kết nối Gmail của bố mẹ**, tự chọn tài khoản và chấp thuận. Mã truy cập chỉ giữ trong bộ nhớ của tab; tải lại trang thì kết nối lại.

Email được gửi **từ Gmail bố mẹ đến chính Gmail bố mẹ**, kèm tin con đạt mốc. App không lưu địa chỉ Gmail trong `localStorage`. Nếu chưa cài Google, mốc thưởng vẫn có thể nhận vương miện trong app.

## Dữ liệu và giới hạn

- Dữ liệu lưu trong `localStorage` của trình duyệt trên thiết bị đang dùng. Xóa dữ liệu trang web hoặc đổi trình duyệt có thể làm mất dữ liệu. Bản này chưa đồng bộ giữa các thiết bị.
- Giờ đạt mục tiêu được tính theo thời gian thực từ lần bấm bắt đầu học đầu tiên trong ngày đến lúc bấm xác nhận; cả giờ nghỉ cũng nằm trong 90 phút. App dựa vào bài người dùng đã nhập và tự đánh dấu, nên bố mẹ vẫn có thể cùng con đối chiếu bài thật.
- Bài chưa hoàn thành vẫn được giữ và hiện trong **Làm bù từ hôm trước** vào ngày sau. Porodomo không tự dời hạn nộp; nếu bài quá hạn, cảnh báo vẫn còn.
- Nhóm tự nhập bài và kiểm tra nguồn. Ứng dụng chưa tự đọc Zalo, Facebook, Google Sheets hay lời cô dặn miệng; không thể bảo đảm phát hiện bài chưa được nhập.
- Ảnh đính kèm được nén và lưu trên trình duyệt, nên nhiều ảnh có thể làm đầy dung lượng lưu. Tính năng đọc chữ trong ảnh dùng Tesseract.js, cần tải thư viện và dữ liệu tiếng Việt từ mạng; việc đọc chữ diễn ra trên thiết bị. Kết quả nhận dạng có thể sai và gợi ý tách bài theo từng dòng hoặc số thứ tự; con cần kiểm tra, sửa lại vì có thể tách sai. Nếu lưu thất bại, app giữ màn nhập để con chọn ảnh nhỏ hơn. Micro có thể không có trên một số trình duyệt; tùy trình duyệt, lời nói có thể được xử lý bởi dịch vụ nhận dạng giọng nói của họ.
- Nhạc và chuông chỉ phát nếu trình duyệt cho phép âm thanh; con có thể tắt nhạc. Ứng dụng không theo dõi hay chặn các tab khác.
- Giọng chào có thể bị trình duyệt chặn khi trang vừa mở. Bong bóng lời chào vẫn hiện, và nút **Nghe cà chua nói** cho con thử phát lại bằng một lần bấm.
- Chỉ dùng dữ liệu giả khi quay video demo; không đưa tin nhắn riêng, thông tin đăng nhập hoặc dữ liệu cá nhân của bạn học vào sản phẩm dự thi.

Đọc [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) để biết vấn đề, cách nhóm đánh giá sản phẩm và các quyết định còn mở.

## Lời khuyên sau khi xong bài

Khi con học bằng đồng hồ Porodomo và hoàn thành một bài, app ghi số phút thật sự ở pha học; giờ nghỉ và lúc tạm dừng không được tính. Cà chua hiện lời nhắn ở hộp thưởng và dưới bài đã xong. Nếu một bài cùng môn hôm nay nhanh hơn bài gần nhất đã hoàn thành hôm qua ít nhất 5 phút, cà chua khen sự tiến bộ và nhắc con xem lại đáp án. Bài được tích xong nhưng không học bằng đồng hồ vẫn có lời động viên, không có phép so thời gian. Môn học cần được ghi đúng để so sánh.

## Âm lượng nhạc học

Ở màn Học 25 phút · Nghỉ 5 phút, kéo thanh **Âm lượng nhạc** và bấm **Nghe thử**. Mức mặc định là 70%; lựa chọn của con được lưu trên thiết bị. Nút Nhạc Porodomo bật/tắt nhạc, còn tiếng chuông báo hết giờ dùng âm lượng riêng.
