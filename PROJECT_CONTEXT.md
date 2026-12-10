# Ngữ cảnh dự án — ứng dụng sắp xếp bài tập về nhà

> Tài liệu chung cho nhóm Vinh, giáo viên hướng dẫn và các công cụ AI hỗ trợ làm dự án. Cập nhật tài liệu này khi nhóm thống nhất quyết định mới.

## 1. Cuộc thi và nhóm

- **Cuộc thi:** STEMPetition – FSC Bắc Ninh, chủ đề “Vibe Coding for Real-World Impact”.
- **Challenge đã chọn:** Challenge 3 – Smart Education (Giáo dục thông minh).
- **Trưởng/đại diện trao đổi:** Vinh, học sinh lớp 4.
- **Quy mô nhóm:** 4 học sinh; tên và nhiệm vụ của 3 thành viên còn lại sẽ bổ sung sau.
- **Giáo viên hướng dẫn:** Chưa bổ sung.
- **Sản phẩm dự định:** Một ứng dụng web giúp học sinh tự biết tối nay cần làm bài gì, làm theo thứ tự nào và kiểm tra đã đủ bài trước giờ ngủ.

## 2. Vấn đề cần giải quyết

Một phụ huynh chia sẻ: con thường bắt đầu học lúc **19:30** nhưng có hôm đến **22:30–23:00** vẫn chưa xong. Bài tập đến từ nhiều nơi nên con có thể báo đã xong nhưng khi mẹ kiểm tra lại vẫn còn thiếu; đôi khi đến giờ ngủ con mới nhớ ra bài chưa làm. Có hôm con phải dậy sớm hôm sau để làm bù, hoặc bỏ dở bài. Trong lúc học, con dễ mất tập trung, bố mẹ phải nhắc nhiều lần; con buồn, mẹ bực và cả nhà không còn thời gian trò chuyện, đọc truyện hay giải trí trước khi ngủ.

**Vấn đề cốt lõi:** Con chưa có một nơi đáng tin cậy để gom đủ bài tập, chọn việc cần làm trước và tự kiểm tra khi kết thúc buổi học. Vì vậy, việc nhớ bài và kiểm tra bài thường chuyển sang bố mẹ.

**Mong muốn của gia đình:** Con chủ động học đủ bài và tập trung hơn; bố mẹ bớt phải hỏi, nhắc hoặc quát; cả nhà có cơ hội đi ngủ sớm hơn và có thời gian trò chuyện, đọc truyện hoặc nghỉ ngơi. Ứng dụng chỉ là công cụ hỗ trợ, không tự bảo đảm thời gian học sẽ ngắn lại.

**Câu hỏi thiết kế:** Làm thế nào để một học sinh lớp 4, trước khi học lúc 19:30, biết **đủ bài cần làm tối nay, thứ tự làm và đồ cần chuẩn bị**, rồi tự kiểm tra đã xong hết trước khi đi ngủ?

**Kết quả gia đình mong muốn:** Ít bài phát hiện thiếu vào tối muộn, ít buổi học kéo dài đến 22:30–23:00, ít lần phải dậy sớm làm bù, ít lần mẹ phải hỏi/nhắc lặp lại, và có thêm thời gian cả nhà ở bên nhau. Nếu một tối có quá nhiều việc để làm kịp, con và mẹ cần biết sớm để cùng quyết định cách xử lý; ứng dụng không được giả vờ mọi việc đều ổn.

**Ba vấn đề nhóm ưu tiên giải quyết trước (09/12/2026):** (1) Chưa biết đã ghi đủ bài từ các nguồn hay chưa; (2) con và mẹ chưa nhìn rõ bài nào đã làm, bài nào chưa; (3) con đang làm mới đứng dậy tìm đồ đặc biệt như giấy A3, bút màu. Nghỉ 5 phút kéo dài, dễ chơi game, mẹ phải nhắc nhiều lần và luật thưởng chưa rõ là các khó khăn liên quan cần hỗ trợ sau khi ba phần chính dùng được. Uống nước, đi vệ sinh hay cần nghỉ thêm là nhu cầu bình thường, không phải hành vi để ứng dụng phạt.

### Phát hiện của nhóm: nguồn giao việc và hạn hoàn thành

Thông tin học tập không nằm ở một chỗ. Nhóm đã kể ra: Google Sheets; bài tập về nhà và hoạt động về nhà do cô giao; nhóm Zalo lớp 4A2; bài đăng trên Facebook; nhóm Zalo của lớp học thêm; bản tin tiếng Anh; và lời cô dặn miệng. Một lời dặn như “chuẩn bị bài”, “ôn bài” hoặc “học thuộc từ mới để buổi sau kiểm tra” cũng là **việc cần làm**, dù không có bài để nộp.

Hạn hoàn thành có thể là **ngày mai**, **cuối tuần**, **trước buổi học thêm**, hoặc **trước kỳ kiểm tra giữa kỳ**. Có việc chưa được nói rõ hạn. Vì vậy ứng dụng cần ghi cả **nguồn giao việc**, **loại việc** và **mốc cần xong**; không được mặc định mọi việc đều phải làm tối nay.

| Loại việc | Ví dụ | Điều cần ghi rõ |
| --- | --- | --- |
| Bài cần nộp | Làm bài tập Toán | Nộp khi nào, ở đâu |
| Chuẩn bị | Chuẩn bị bài hoặc đồ dùng cho buổi học sau | Buổi học nào, cần mang gì |
| Học thuộc/ôn tập | Học từ mới, ôn kiểm tra giữa kỳ | Ngày kiểm tra hoặc ngày cần thuộc |
| Hoạt động | Hoạt động về nhà do cô giao | Cần làm gì, hoàn thành trước lúc nào |

### Phát hiện của nhóm: con đã làm được gì, còn dễ sót ở đâu

Nhóm nhận thấy con **đã cố gắng và làm được nhiều việc mỗi tối**. Khi tìm bài, con biết mở link cô gửi, chọn đúng ngày, xem cột “Hoạt động về nhà” và xem thêm tin trong Zalo. Vấn đề không phải con không biết tìm bài; một số nguồn chưa có bước kiểm tra hoặc chỗ ghi lại rõ ràng.

| Việc con đang làm | Điều con đã làm được | Chỗ còn dễ sót | Cơ hội cho ứng dụng |
| --- | --- | --- | --- |
| Xem link cô gửi | Mở link, chọn đúng ngày, xem cột “Hoạt động về nhà” | Có thể cần chuyển việc tìm được sang danh sách chung | Cho nhập nhanh việc sau khi xem link |
| Xem Zalo | Biết tìm thêm bài trong nhóm | Việc nằm lẫn giữa các tin nhắn | Có ô ghi nguồn để dễ đối chiếu |
| Xem Facebook | Chưa thành thói quen kiểm tra mỗi tối | Dễ quên nhiệm vụ được đăng ở đây | Đưa Facebook vào danh sách nguồn cần xem |
| Nhớ lời cô dặn ở lớp học thêm | Có nghe cô dặn | Lời dặn miệng như chuẩn bị bài hoặc ôn bài chưa được ghi ở đâu, nên dễ quên | Ghi tạm vào vở khi ở lớp; dùng nút “Ghi nhanh lời cô dặn” khi có thiết bị; bổ sung hạn sau nếu chưa rõ |
| Ghi danh sách bài ra giấy | Con đã biết lập danh sách để làm bài | Danh sách vẫn có thể thiếu việc; báo đã xong rồi mẹ mới tìm ra bài chưa làm, đôi khi vào tối muộn | Kiểm tra danh sách với từng nguồn trước khi học và trước khi xác nhận hoàn tất |
| Chọn bài làm trước | Con biết ưu tiên bài bắt buộc | Có lúc chọn bài mình thích trước và chưa để ý hạn; bài tiếng Anh cho buổi học thêm thứ Năm đáng lẽ làm từ thứ Tư nhưng có thể bị quên, đến thứ Sáu mới làm | Hiện rõ hạn và ngày định làm; gợi ý việc gần hạn trước, giải thích lý do |
| Chuẩn bị đồ học | Đã để sẵn bút, thước, tẩy trên bàn | Bài đặc biệt cần thêm giấy A3, bút màu, băng dính; bài quay video cần điện thoại đã sạc. Đang làm mới đi tìm nên buổi học bị ngắt quãng | Ghi đồ cần dùng theo từng việc và có một danh sách chuẩn bị trước khi bắt đầu |
| Giữ nhịp học và nghỉ | Đã quen học 25 phút, nghỉ 5 phút với nhạc và chuông; có hôm tự quay lại bàn sớm một phút | Có hôm nghỉ lâu hơn dự định; nếu chơi game trong giờ nghỉ thì khó quay lại và khó tập trung | Khi hết giờ nghỉ, nhắc nhẹ và hiện ngay bài tiếp theo cùng nút “Bắt đầu học tiếp” |
| Làm bài trên máy tính | Con tự mở được link quiz, video và trò chơi học tập cô giao | Dễ mở thêm trang hoặc xem video không liên quan, rồi làm việc riêng | Gắn link học với từng bài; ở chế độ học chỉ hiện việc hiện tại, link cần dùng và cách quay lại bài |
| Giữ động lực | Con muốn được khen vì đã cố gắng, kể cả khi chưa làm mọi việc thật tốt | Bị nhắc nhiều khiến con không muốn nghe; chưa có luật thưởng rõ nên con có lúc thấy mình xứng đáng mà không được thưởng, rồi buồn | Ghi nhận điều con đã cố gắng và hiển thị thỏa thuận khen thưởng mà con cùng bố mẹ hiểu từ trước |

**Quan sát ban đầu do gia đình cung cấp:** Khoảng **2 trong 6 ngày** có bài bị quên. Đây là mốc ghi nhận của gia đình, chưa phải kết quả đo sau khi dùng ứng dụng. Có ngày chỉ đến tối muộn mới phát hiện thiếu việc.

**Nguyên tắc thiết kế rút ra:** Giữ những cách con đã biết làm. Thêm một bước ghi nhanh lời dặn khi có thể và một lượt kiểm tra nguồn trước giờ học; không yêu cầu dùng điện thoại trong lớp hoặc nhập nhiều ô khi cô đang dạy. Cần phân biệt **“đã làm xong các việc có trong danh sách”** với **“đã kiểm tra đủ nguồn để biết danh sách không sót việc”**.

**Bài học về thứ tự làm bài:** Cần phân biệt **hạn phải xong** (ví dụ: trước buổi học thêm thứ Năm) với **ngày dự định làm** (ví dụ: tối thứ Tư). Nếu đến hạn mà bài vẫn chưa xong, ứng dụng cần báo rõ “đã quá hạn/chưa xong”, không tự chuyển sang thứ Sáu như thể chưa có vấn đề. Con vẫn được đổi thứ tự, nhưng nên nhìn thấy việc nào đang gấp và vì sao.

**Bài học về chuẩn bị:** Đồ dùng cơ bản đã được chuẩn bị tốt. Khó khăn là đồ riêng của từng bài chỉ được phát hiện khi bắt đầu làm. Trước buổi học, con nên nhìn một danh sách gộp từ các việc tối nay, ví dụ giấy A3, bút màu, băng dính và điện thoại đủ pin. Có thể nhắc con uống nước hoặc đi vệ sinh trước một khoảng học tập trung nếu con muốn; ứng dụng không được biến các nhu cầu này thành lỗi hay cấm con nghỉ.

**Bài học về tập trung:** Gia đình đã áp dụng Pomodoro 25 phút học, 5 phút nghỉ và có nhạc/chuông. Không cần coi việc con nghỉ là sai. Khó khăn cần hỗ trợ là **chuyển từ nghỉ trở lại bài đang làm**. Có thể gợi ý hoạt động nghỉ ngắn như uống nước, đi lại hoặc duỗi người; tránh gợi ý chơi game trong khoảng nghỉ 5 phút vì gia đình quan sát thấy con khó quay lại. Ứng dụng không thể tự ngăn con mở game và không nên hứa sẽ làm được điều đó.

**Bài học về học trên máy:** Quiz, video và trò chơi học tập do cô giao là một phần của bài học; các video hoặc trang khác mới là yếu tố dễ làm con lạc việc. Khi làm một bài, giao diện nên hiện tên bài, mục tiêu nhỏ và đúng link được giao; sau khi mở link, con có đường quay lại bài đang làm. Một trang web thông thường không thể biết chắc con đang xem gì ở các tab khác hoặc chặn con mở chúng. Bản đầu tiên hỗ trợ con tự quay lại, không theo dõi lịch sử duyệt web.

**Bài học về động lực:** Nhắc lại nhiều lần có thể khiến con khó tiếp nhận, trong khi con muốn người lớn nhìn thấy phần mình đã cố gắng. Ứng dụng nên phản hồi cụ thể điều đã xảy ra (ví dụ: “Con đã tự kiểm tra đủ các nguồn bài hôm nay”) và cho con ghi một điều mình thấy đã cố gắng. Nếu gia đình dùng phần thưởng, bố mẹ và con cùng thống nhất trước **việc cần làm, cách xác nhận và phần thưởng**; không đổi luật sau khi con đã thực hiện. Ứng dụng chỉ hiển thị thỏa thuận và tiến độ, không tự quyết định con có “xứng đáng” hay thay lời khen của bố mẹ. Tránh điểm phạt, mất chuỗi ngày hoặc lời khen không dựa trên việc thật.

### Góc nhìn của mẹ: kiểm tra và nhắc bài mỗi tối

Mẹ biết bài thường đến từ sách, Zalo, Facebook, lớp học thêm và lời cô dặn. Mỗi tối mẹ phải hỏi con đã xem danh sách chưa, đã làm hết chưa, từng bài đã làm chưa; câu hỏi của mẹ đôi khi mới khiến con nhớ ra việc bị sót. Cuối ngày mẹ lại đối chiếu nhiều nguồn và phát hiện bài còn thiếu. Mẹ thường nhắc nhẹ lúc đầu, nhưng khi phải nhắc đến lần thứ ba có thể bực và to tiếng. Mẹ và con cũng có lúc không cùng hiểu thế nào là đã đủ điều kiện nhận thưởng.

**Cơ hội cho sản phẩm:** Chuyển kiến thức của mẹ về các nguồn giao bài thành danh sách kiểm tra để con tự làm trước. Cho mẹ một màn hình xem nhanh việc chưa xong, nguồn chưa kiểm tra, bài gần hạn và phần con đã cố gắng; mẹ có thể cùng con kiểm tra một lần có căn cứ thay vì hỏi lặp lại. Không biến màn hình này thành công cụ giám sát con từng phút. Các dấu “đã xem/đã xong” do con tự ghi, nên mẹ vẫn có thể kiểm tra thực tế khi cần.

## 3. Người dùng và nguyên tắc thiết kế

- **Người dùng chính:** Học sinh tiểu học, trước mắt là học sinh lớp 4.
- **Người dùng hỗ trợ:** Phụ huynh cần nhìn nhanh tình trạng bài tập và những điều con đã cố gắng để cùng con trao đổi một lần rõ ràng, bớt phải hỏi nhiều lần. Giáo viên có thể góp ý cho bản demo. Chưa mặc định có tài khoản hay quyền truy cập riêng.
- Giao diện tiếng Việt, chữ dễ đọc, nút rõ ràng, thao tác ít bước và dùng được trên điện thoại lẫn máy tính.
- Khuyến khích học tập tích cực; tránh tạo áp lực bằng điểm phạt, xếp hạng hoặc thông báo dồn dập.
- Chỉ thu thập dữ liệu thật sự cần cho việc quản lý bài tập. Không đưa tên đầy đủ, số điện thoại, địa chỉ, ảnh học sinh hoặc thông tin đăng nhập thật vào bản demo hay prompt AI.

## 4. Phạm vi sản phẩm đề xuất

Các mục dưới đây là **giải pháp đề xuất cho vấn đề gia đình nêu ra**. Nhóm cần thử với học sinh và phụ huynh rồi điều chỉnh.

### Bản đầu tiên cần hoàn thành (MVP)

1. **Gom việc về một nơi:** Có nút “Ghi nhanh” để nhập tên việc và nguồn khi có thiết bị, nhất là lời cô dặn miệng; ở lớp có thể ghi tạm vào vở trước. Sau đó con bổ sung môn, loại việc, **hạn phải xong**, **ngày dự định làm**, **các món cần chuẩn bị riêng cho việc đó** và link học nếu có. Giờ cụ thể là tùy chọn; nếu chưa biết hạn thì ghi “Chưa rõ hạn” để hỏi lại.
2. **Chốt danh sách trước khi học:** Hiện các nguồn thường dùng để con lần lượt kiểm tra và đánh dấu “đã xem”, gồm cả Facebook và mục “Lời cô dặn”. Sau khi xem một nguồn, con đối chiếu các việc từ nguồn đó với danh sách và thêm việc còn thiếu. Nếu vẫn còn nguồn chưa xem, giao diện ghi rõ “Chưa kiểm tra đủ nguồn”. Ứng dụng không thể tự biết một bài bị quên nếu con chưa nhập hoặc chưa đối chiếu nguồn.
3. **Kế hoạch tối nay và sắp tới:** Hiện các việc có ngày dự định làm là hôm nay và các việc sắp/đã đến hạn, tách khỏi việc cuối tuần hoặc ôn thi dài ngày. Hiện rõ hạn và nguồn giao. Gợi ý việc bắt buộc gần hạn trước với lý do dễ hiểu (ví dụ: “Cần xong trước buổi học thêm thứ Năm”); con có thể đổi thứ tự nhưng không làm mất cảnh báo hạn. Gộp đồ cần dùng của các việc tối nay thành một danh sách “Chuẩn bị trước khi học” để con đánh dấu đã sẵn sàng.
4. **Làm và tự kiểm tra:** Đánh dấu từng việc đã xong. Trước khi kết thúc, ứng dụng hiện riêng **số việc chưa xong** và **số nguồn chưa kiểm tra**. Chỉ hiện thông báo “Đã xong các việc đã ghi và đã kiểm tra các nguồn” khi cả hai số đều bằng 0; vẫn nhắc con đối chiếu lần cuối với nguồn thực tế.
5. **Sửa sai dễ dàng:** Sửa hoặc xóa bài nhập nhầm; lưu lại danh sách khi đóng rồi mở lại trang.
6. **Quay lại sau giờ nghỉ:** Có đồng hồ 25 phút học, 5 phút nghỉ phù hợp thói quen hiện tại của gia đình. Khi học, cà chua Porodomo chạy trên màn hình và có nhạc tự tạo, có thể bật/tắt. Khi nghỉ, cà chua dừng tại quán nước. Hết giờ nghỉ, cà chua chạy trở lại, phát tín hiệu nếu thiết bị cho phép, hiện thời gian nghỉ quá và nút “Quay lại học ngay”; lượt học tiếp theo bắt đầu khi con bấm nút. Con vẫn có thể tạm dừng khi cần, không bị phạt.
7. **Một bài đang làm trên máy:** Khi chọn bài có quiz/video/trò chơi học tập, hiện rõ tên bài và link cô giao. Có nút “Quay lại bài đang làm” trên trang ứng dụng. Không nhận một video bất kỳ là đã hoàn thành bài; con tự đánh dấu sau khi làm xong yêu cầu của cô.
8. **Ghi nhận cố gắng:** Cuối buổi hiện những việc con đã tự làm được (như kiểm tra nguồn, chuẩn bị đồ, hoàn thành việc) và cho con viết một câu “Hôm nay con đã cố gắng ở...”. Có chỗ hiển thị thỏa thuận thưởng do gia đình nhập trước, nếu gia đình muốn dùng; việc trao thưởng do bố mẹ và con cùng xác nhận.
9. **Mẹ xem nhanh:** Một trang tóm tắt số việc còn lại, nguồn chưa xem, việc gần/quá hạn, đồ chưa chuẩn bị và điều con ghi nhận đã cố gắng. Nếu còn việc chưa xong vào cuối buổi, hiện rõ để con và mẹ bàn cách xử lý sớm; không tự đánh dấu hoàn thành hoặc lặng lẽ dời hạn.
10. **Bài làm bù sang ngày sau:** Việc chưa xong vẫn nằm trong ứng dụng. Khi ngày dự định làm đã qua, hôm sau việc tự xuất hiện ở nhóm “Làm bù từ hôm trước”, ghi rõ ngày cũ; việc ghi nhanh chưa rõ hạn cũng không bị mất. Hạn nộp thật được giữ nguyên để không che giấu bài đã quá hạn.
11. **Lời chào Porodomo:** Khi mới mở app và không có phiên học/nghỉ đang chạy, cà chua nhảy từ trên trời xuống, hiện bong bóng “Hi, cùng học nào!” và có nút nghe giọng chào nếu trình duyệt hỗ trợ. Lời chào chỉ ẩn khi con bấm “Vào học” hoặc Escape. Chữ “Hi, cùng học nào!” cũng hiện cố định ở đầu trang Hôm nay.
12. **Xu và tủ đồ:** Khi con bắt đầu học bằng đồng hồ, Porodomo ghi giờ bắt đầu. Con kiểm tra đủ nguồn, đánh dấu xong mọi việc trong kế hoạch và tự xác nhận hoàn tất trong 90 phút thì được 1 xu, tối đa 1 xu/ngày. Ngày đạt đầu tiên mở tủ đồ cà chua. Cứ 5 ngày đạt mục tiêu cộng dồn, con chọn vương miện trong app hoặc gửi một email từ Gmail bố mẹ đến chính Gmail đó để bố mẹ tự quyết định phần thưởng. Gmail cần bố mẹ hoặc giáo viên cấu hình OAuth và bố mẹ tự cho phép; app không lưu mật khẩu hoặc mã truy cập.
13. **Thư viện:** Có năm truyện ngắn gốc, phù hợp học sinh lớp 4, về trung thực, tử tế, kiên trì, trách nhiệm và suy nghĩ tích cực. Mỗi truyện có ba trang và câu hỏi để trò chuyện với bố mẹ. Trạng thái đã đọc chỉ lưu trên trình duyệt, không cộng xu hoặc thay thế việc học chính.
14. **Hoàn thành bài trước chuông:** Trong khu vực đồng hồ, cạnh nút nhạc có nút “Hoàn thành bài này” khi con đang học một bài đã chọn. Bấm nút sẽ đánh dấu bài đã xong và dừng đồng hồ của bài ngay, kể cả chưa đủ 25 phút. Giờ bắt đầu buổi học dùng cho mục tiêu 90 phút vẫn được giữ.
15. **Màn hình Nguồn cần nạp bài tập:** Chia hai phần rõ ràng: bài trên lớp gồm worksheet bài tập về nhà, Zalo 4A2, Facebook, lời cô dặn miệng; bài học thêm gồm Toán, Văn, tiếng Anh. Mỗi nguồn có biểu tượng phù hợp và tên rõ để học sinh nhận ra nhanh. Mỗi nguồn có trạng thái “Có bài”, “Đã xem · không có bài”; lớp học thêm còn có “Hôm nay nghỉ / không học”. Nếu chọn Có bài, cần ghi ít nhất một bài từ nguồn đó để hoàn thành bước 1. Nút Nhập bài mở màn riêng có ô dán tin nhắn, ảnh đính kèm và micro nếu trình duyệt hỗ trợ; sau đó con kiểm tra tên, hạn, đồ dùng trước khi lưu. Ảnh được lưu trên thiết bị; nếu có mạng, app thử đọc chữ trong ảnh bằng Tesseract.js và đưa vào ô nội dung để con kiểm tra. App đưa ra danh sách bài theo dòng/số thứ tự để con sửa, bỏ dòng sai, thêm dòng thiếu, chọn hạn rồi lưu cả danh sách vào nguồn. Nếu không đọc được, con nhập từng bài thủ công trong màn xem lại. Bước 2 chỉ mở sau khi cả bảy nguồn đã được xử lý.
16. **Màn hình Thứ tự bài tập:** Xếp riêng bài bắt buộc tối nay, bài bắt buộc sắp tới và bài khuyến khích. Trong nhóm, ưu tiên bài quá hạn hoặc gần hạn. Khi con chọn học bài khuyến khích mà vẫn còn bài bắt buộc tối nay, app nhắc để con cân nhắc. Hạn bài học thêm cần được nhập là ngày phải hoàn thành thật sự.
17. **Màn hình Chuẩn bị đồ:** Có danh sách bút, thước, tẩy, nước uống, việc đi vệ sinh; đồ riêng được gom theo môn và bài từ trường “Đồ cần chuẩn bị riêng”. Trạng thái chuẩn bị được đồng bộ với màn Hôm nay. Khi chọn học một bài còn đồ chưa kiểm tra, app gợi ý mở màn chuẩn bị trước.

**Đang thiết kế cùng nhóm:** Màn tiến độ và vòng quay thưởng cho vấn đề số 5, cùng cách cà chua nhắc việc nhẹ nhàng thay mẹ cho vấn đề số 6. Cần nhóm chốt quy tắc thưởng, cách xác nhận và tần suất nhắc trước khi triển khai.

**Ưu tiên giao diện điện thoại/iPad:** Mỗi chức năng là một màn riêng, nội dung ngắn gọn. Bốn bước hiện có ở điều hướng dưới màn hình: Bài tập, Thứ tự, Đồ dùng, Học 25/5; các mục bổ sung trong “Thêm”. Màn Bài tập chỉ hiện hai khung nguồn gọn, chạm nguồn để mở chi tiết và nút Nhập bài. Bước 2–4 chưa mở nếu bước 1 còn nguồn chưa xử lý hoặc một nguồn chọn Có bài nhưng chưa ghi bài.

### Có thể làm sau khi MVP hoạt động tốt

- Cho phép đổi thời lượng học/nghỉ và chọn âm báo nếu thử nghiệm cho thấy cần thiết; bản đầu tiên dùng mốc 25/5 gia đình đã quen.
- Chia bài lớn thành các bước nhỏ hoặc ước lượng thời gian làm bài.
- Nhắc bài sắp đến hạn nếu nhóm tìm được cách làm phù hợp và được người dùng đồng ý.

**Quyết định cho bản thử nghiệm ngày 08/12/2026:** Nhóm chọn tên **Porodomo** và logo quả cà chua (`logo.svg`). Ứng dụng dùng HTML, CSS, JavaScript thuần và lưu dữ liệu trong trình duyệt của thiết bị; chưa có tài khoản, đồng bộ hay AI trực tiếp trong sản phẩm. Ưu tiên một bản demo ổn định, phù hợp thời gian cuộc thi.

**Giới hạn bản đầu tiên:** Nhập việc bằng tay và tự đối chiếu các nguồn. Việc tự đọc Google Sheets, Zalo hoặc Facebook cần quyền truy cập và xử lý dữ liệu riêng tư; nhóm chưa chọn làm tính năng đó. Bản demo dùng dữ liệu giả, không sao chép tin nhắn riêng của lớp.

## 5. Luồng sử dụng chính

1. **Khi nhận việc:** Con nhập cả bài cần nộp lẫn lời dặn chuẩn bị hoặc ôn tập, kèm nguồn và hạn. Lời dặn miệng cần được ghi ngay khi còn nhớ.
2. **Trước 19:30:** Con lần lượt đối chiếu các nguồn thường dùng, xem việc nào gần hạn, chọn việc cần làm tối nay và đánh dấu danh sách đồ cần chuẩn bị. Ví dụ, bài tiếng Anh cần cho buổi học thêm thứ Năm được lên kế hoạch tối thứ Tư; việc cuối tuần hoặc ôn thi vẫn nằm ở mục “Sắp tới”.
3. **Trong buổi học:** Con làm từng bài theo danh sách; nếu học trên máy, mở đúng link gắn với bài và quay lại trang ứng dụng để đánh dấu khi thật sự xong. Sau 25 phút học có 5 phút nghỉ; khi hết giờ nghỉ, con được nhắc quay lại đúng bài đang làm.
4. **Trước giờ ngủ:** Con kiểm tra cả việc còn lại và nguồn chưa xem; đối chiếu lại với nguồn bài tập. Phụ huynh mở trang “Mẹ xem nhanh” để nhìn cùng con trong một lần kiểm tra ngắn, ghi nhận một điều con đã cố gắng và xem thỏa thuận thưởng nếu có. Nếu còn nhiều việc, hai người bàn cách xử lý thay vì chờ đến quá muộn mới phát hiện.

## 6. Cách đánh giá sản phẩm

- **Dễ dùng:** Học sinh lớp 4 tự ghi bài, chốt danh sách và kiểm tra cuối buổi mà không cần người lớn thao tác hộ.
- **Đủ việc:** Khi dùng thử, so sánh danh sách trong ứng dụng với từng nguồn giao việc để đếm số việc bị sót, kể cả lời dặn miệng, việc chuẩn bị và ôn tập. Ghi rõ nguồn nào chưa được kiểm tra.
- **So sánh trước và sau:** Ghi số ngày có bài bị quên trong một số ngày dùng thử và so với quan sát ban đầu khoảng 2/6 ngày; ghi cả thời điểm phát hiện thiếu bài. Mẫu nhỏ nên chỉ dùng để xem xu hướng, không khẳng định ứng dụng đã giải quyết hoàn toàn vấn đề.
- **Bớt quên nguồn:** Quan sát xem con có nhớ xem Facebook và ghi lời cô dặn ở lớp học thêm sau khi dùng danh sách kiểm tra và nút “Ghi nhanh” không.
- **Đúng hạn:** Thử các trường hợp hạn ngày mai, cuối tuần, trước buổi học thêm, kỳ kiểm tra và chưa rõ hạn; xem việc có xuất hiện ở đúng mục không.
- **Đúng thứ tự:** Tạo bài tiếng Anh cần xong trước buổi học thêm thứ Năm, dự định làm thứ Tư; kiểm tra tối thứ Tư bài xuất hiện nổi bật và nếu chưa xong khi qua hạn thì vẫn có cảnh báo. Thử chọn một bài yêu thích ít gấp hơn trước để xem ứng dụng có nhắc việc gần hạn mà vẫn cho con quyết định không.
- **Đủ đồ trước khi học:** Tạo bài cần giấy A3, bút màu, băng dính và bài quay video cần điện thoại đủ pin; kiểm tra tất cả hiện trong danh sách chuẩn bị tối nay. Quan sát xem con có còn phải dừng giữa bài để tìm đồ không.
- **Quay lại sau giờ nghỉ:** Thử một phiên 25/5; kiểm tra tín hiệu hết giờ và xem con có nhận ra ngay việc cần tiếp tục. Quan sát số lần giờ nghỉ kéo dài quá dự định, không dùng số liệu để trách con.
- **Giữ đúng bài trên máy:** Tạo một bài có link quiz/video học tập; xem con có mở đúng link, nhận ra bài đang làm và quay lại để hoàn thành không. Quan sát cùng con xem có lạc sang trang không liên quan; không thu thập lịch sử duyệt web.
- **Cảm nhận được ghi nhận:** Hỏi con liệu con có thấy những việc mình đã cố gắng được nhìn thấy và luật thưởng có dễ hiểu, công bằng không; hỏi phụ huynh liệu có bớt phải nhắc lặp lại không. Không suy ra cảm xúc của con chỉ từ số bài đã hoàn thành.
- **Bớt gánh nặng cho mẹ:** Ghi số lần mẹ phải hỏi/nhắc và thời gian mẹ cần để kiểm tra trong vài buổi dùng thử; hỏi mẹ và con xem cuộc trò chuyện cuối buổi có dễ chịu hơn không. Đây là phản hồi tự nguyện, không dùng để trách ai.
- **Thời gian cho gia đình:** Ghi giờ bắt đầu/kết thúc học, có phải dậy sớm làm bù hay bỏ dở bài không, và còn thời gian trò chuyện/đọc truyện/nghỉ ngơi trước ngủ không. So sánh nhiều buổi; nếu bài quá nhiều, ghi rõ giới hạn này thay vì quy hết cho ứng dụng.
- **Đúng chức năng:** Bài mới hiện đúng hạn; sửa, xóa, đánh dấu hoàn thành và mở lại trang đều hoạt động đúng.
- **Có ích:** Hỏi học sinh và phụ huynh xem buổi tối có bớt lần nhắc bài, bớt bài phát hiện muộn và dễ nhìn việc còn lại hơn không. Nếu muốn đo thời gian học, ghi giờ bắt đầu/kết thúc của vài buổi trước và sau khi dùng thử; không kết luận chỉ từ một buổi.
- **Minh chứng:** Lưu phản hồi dùng thử, ảnh/video demo và các lỗi đã sửa. Không công bố thông tin cá nhân của bạn dùng thử.

## 7. Cách nhóm dùng Vibe Coding và lưu minh chứng

- Nhóm học sinh nêu vấn đề, chọn tính năng, thử sản phẩm và giải thích được cách nó hoạt động. AI hỗ trợ gợi ý, viết mã, giải thích và tìm lỗi dưới sự hướng dẫn của giáo viên.
- Lưu các prompt quan trọng, câu trả lời hữu ích, thay đổi đã áp dụng, ảnh chụp các phiên bản và kết quả thử nghiệm.
- Khi AI tạo mã hoặc nội dung, nhóm kiểm tra lại trên sản phẩm thật. Ghi cả điều chưa làm được và cách nhóm đã sửa.
- Không nhập mật khẩu, khóa API hay thông tin cá nhân của học sinh vào prompt hoặc kho mã.

## 8. Mốc thời gian cuộc thi

Theo thông tin Vinh cung cấp:

| Thời gian | Việc cần làm |
| --- | --- |
| 28–31/10/2026 | Phát động cuộc thi |
| 01/11–05/12/2026 | Đăng ký, nghiên cứu và phát triển sản phẩm |
| 06–11/12/2026 | Hoàn tất đăng ký; nộp hồ sơ, báo cáo, sản phẩm và video demo |
| 12–18/12/2026 | Đánh giá sơ loại |
| 18/12/2026 | Công bố kết quả sơ loại |
| 19–31/12/2026 | Hoàn thiện sản phẩm và chuẩn bị thuyết trình |
| 09/01/2027 | Chung kết cấp trường |

**Ưu tiên hiện tại (09/12/2026):** Mã nguồn bản demo đầu tiên đã nằm trong `index.html`, `styles.css`, `app.js`; cách chạy ở `README.md`. Nhóm cần tự mở giao diện, thử ba vấn đề ưu tiên bằng dữ liệu giả, sửa các lỗi phát hiện được, quay video, ghi lại quá trình thực hiện và chuẩn bị đủ hồ sơ trước hạn 11/12/2026. Đối chiếu thông báo chính thức của trường về giờ nộp và định dạng hồ sơ.

## 9. Hồ sơ và phần trình bày cần chuẩn bị

- Sản phẩm/prototype web có thể chạy thử.
- Báo cáo nghiên cứu hoặc kỹ thuật: vấn đề, người dùng, giải pháp, cách làm, kết quả thử nghiệm, giới hạn và hướng cải tiến.
- Video demo ngắn cho thấy con gom bài từ nhiều nguồn, chốt danh sách tối nay, làm theo thứ tự và kiểm tra bài còn lại trước giờ ngủ.
- Minh chứng Vibe Coding: log prompt, ảnh/video quá trình xây dựng và đóng góp của từng thành viên.
- Nếu vào chung kết: bài thuyết trình và phần trả lời câu hỏi của giám khảo.

## 10. Các quyết định nhóm cần bổ sung

- Tên ứng dụng và tên của các thành viên.
- Phân công việc cho 4 bạn và giáo viên hướng dẫn.
- Trong các nguồn nhóm đã kể, nguồn nào thật sự dùng hằng ngày và nguồn nào chỉ xuất hiện thỉnh thoảng? Danh sách kiểm tra nguồn nên thay đổi được theo từng học sinh không?
- Khi cô nói “cuối tuần” hoặc “trước buổi học thêm”, nhóm sẽ hỏi lại ngày/giờ cụ thể và nhập thế nào?
- Phụ huynh cần thấy thông tin gì trong lần kiểm tra cuối buổi?
- Dữ liệu bài tập sẽ được lưu như thế nào để dùng thử thuận tiện?
- Nhóm có bao nhiêu thời gian để lập trình, thử nghiệm và quay video trước 11/12?

## 11. Hướng dẫn cho AI hỗ trợ dự án

Khi làm việc trên dự án này, hãy đọc file này trước. Giải thích bằng tiếng Việt đơn giản, phù hợp với học sinh lớp 4. Chỉ xem phần “đã chọn/đã chốt” là yêu cầu chắc chắn; hỏi hoặc nêu giả định khi một quyết định còn mở. Ưu tiên hoàn thành và kiểm tra MVP trước khi thêm tính năng mới. Mọi đề xuất cần giúp nhóm hiểu, tự dùng thử và trình bày được sản phẩm.

## Thưởng sau từng bài

Khi học sinh đánh dấu xong một bài hoặc bấm hoàn thành từ đồng hồ, app hiện hai lựa chọn: nhận một sao trong app hoặc nhờ mẹ thưởng. Mỗi bài chỉ chọn một lựa chọn; sao là phần thưởng riêng với xu hoàn thành buổi học trong 90 phút. Yêu cầu mẹ thưởng hiện ở màn Mẹ xem nhanh trên cùng thiết bị; mẹ xác nhận sau khi quyết định phần thưởng theo thỏa thuận gia đình. Chuyển bài về chưa xong sẽ xóa lựa chọn thưởng của bài đó.

## Lời khuyên theo thời gian học

App lưu thời gian tập trung của từng bài theo ngày, không tính lúc nghỉ hoặc tạm dừng. Khi hoàn thành, cà chua hiển thị lời động viên trong hộp thưởng và trên thẻ bài. Nếu bài cùng môn hôm nay dùng ít thời gian hơn bài gần nhất hôm qua từ 5 phút trở lên, app khen và nhắc kiểm tra đáp án. Không có dữ liệu thời gian thì chỉ động viên chung, không suy đoán tốc độ. Màn xem lại bài đọc từ ảnh có ô môn học để dùng cho so sánh.

## Âm lượng nhạc

Nhạc Pomodoro có mức mặc định 70% trên thanh 0–100%, nút Nghe thử và lưu mức người dùng đã chọn trên thiết bị. Âm lượng chuông báo giờ là riêng.
