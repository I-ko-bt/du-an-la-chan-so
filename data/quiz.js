/* Lá Chắn Số · Ngân hàng câu hỏi Quiz (F05)
   120 câu bổ sung (20 câu cho mỗi chủ đề, "lessonId" là mã bài). Trang Luyện quiz gộp thêm 120 câu của
   Học 1 phút (data/lessons.js) thành 240 câu, rồi lấy ngẫu nhiên 10 hoặc 20 câu mỗi lượt.
   "correct" là vị trí đáp án đúng trong "options" (đếm từ 0); trang tự xáo thứ tự đáp án khi hiển thị. */
window.LCS_DATA=window.LCS_DATA||{};
window.LCS_DATA.quiz=[
 {
  "id": "quiz-authority-01",
  "lessonId": "authority",
  "text": "Nhân viên \"bảo hiểm xã hội\" gọi báo bạn được hoàn tiền, cần đăng nhập vào đường link để nhận. Bạn nên làm gì?",
  "options": [
   "Gửi mật khẩu ứng dụng ngân hàng cho họ chuyển hộ.",
   "Không bấm link, tự liên hệ cơ quan bảo hiểm xã hội qua kênh chính thức.",
   "Đăng nhập để nhận tiền nhanh."
  ],
  "correct": 1,
  "explanation": "Các khoản hoàn trả không yêu cầu đăng nhập qua link lạ hay cung cấp mật khẩu."
 },
 {
  "id": "quiz-authority-02",
  "lessonId": "authority",
  "text": "Kẻ gian yêu cầu bạn mở camera, để điện thoại nơi không có ai và \"làm việc\" suốt nhiều giờ. Mục đích là gì?",
  "options": [
   "Ghi hình làm bằng chứng cho bạn.",
   "Đảm bảo quy trình lấy lời khai.",
   "Giam lỏng bạn qua mạng để bạn không hỏi được ai và làm theo yêu cầu."
  ],
  "correct": 2,
  "explanation": "\"Bắt cóc online\" là thủ đoạn cô lập nạn nhân, nhất là học sinh, sinh viên. Hãy cúp máy và tìm người tin cậy."
 },
 {
  "id": "quiz-authority-03",
  "lessonId": "authority",
  "text": "Con bạn đang du học nhận cuộc gọi bị dọa liên quan vụ án, phải tự quay video \"bị bắt cóc\" gửi về nhà. Gia đình nên làm gì?",
  "options": [
   "Chờ thêm tin nhắn của kẻ gian.",
   "Gọi trực tiếp cho con và nhà trường, báo công an, không chuyển tiền.",
   "Chuyển tiền chuộc ngay."
  ],
  "correct": 1,
  "explanation": "Đây là kịch bản \"bắt cóc online\". Liên lạc trực tiếp với con thường làm lộ ngay mánh khóe."
 },
 {
  "id": "quiz-authority-04",
  "lessonId": "authority",
  "text": "Ngân hàng thật thường liên hệ khách hàng qua kênh nào để thông báo bảo mật?",
  "options": [
   "Ứng dụng chính thức, tổng đài in trên thẻ, hoặc tại quầy giao dịch.",
   "Tin nhắn Zalo kèm link đăng nhập.",
   "Tài khoản Facebook cá nhân của nhân viên."
  ],
  "correct": 0,
  "explanation": "Luôn đối chiếu qua ứng dụng chính thức hoặc tổng đài, không tin link hay tài khoản cá nhân."
 },
 {
  "id": "quiz-authority-05",
  "lessonId": "authority",
  "text": "Người gọi nói bạn có khoản vay quá hạn mà bạn chưa từng vay, yêu cầu chuyển tiền tất toán ngay. Cách xử lý?",
  "options": [
   "Không chuyển tiền, tự kiểm tra với ngân hàng hoặc công ty tài chính qua kênh chính thức.",
   "Cung cấp số căn cước để họ tra cứu.",
   "Chuyển tiền để khỏi bị nợ xấu."
  ],
  "correct": 0,
  "explanation": "Đòi nợ khoản vay \"ma\" là chiêu phổ biến. Hãy xác minh độc lập trước."
 },
 {
  "id": "quiz-authority-06",
  "lessonId": "authority",
  "text": "Khi kẻ gian đọc đúng số dư tài khoản của bạn, điều này có thể do đâu?",
  "options": [
   "Bạn từng nhập thông tin vào trang giả hoặc dữ liệu bị lộ, không phải do họ là ngân hàng.",
   "Do ngân hàng chia sẻ cho công an.",
   "Chắc chắn họ là nhân viên ngân hàng."
  ],
  "correct": 0,
  "explanation": "Thông tin có thể bị đánh cắp qua trang giả hay ứng dụng độc hại. Hãy đổi mật khẩu và báo ngân hàng."
 },
 {
  "id": "quiz-authority-07",
  "lessonId": "authority",
  "text": "Kẻ gian xưng tòa án gửi tin nhắn có link \"tra cứu hồ sơ vụ án\" của bạn. Bạn làm gì?",
  "options": [
   "Trả lời tin nhắn để hỏi thêm.",
   "Bấm vào xem mình có vụ án gì.",
   "Không bấm link, xóa tin nhắn và báo cho người thân biết."
  ],
  "correct": 2,
  "explanation": "Tòa án không thông báo vụ án qua tin nhắn kèm link."
 },
 {
  "id": "quiz-authority-08",
  "lessonId": "authority",
  "text": "Đâu là câu nói gần như chắc chắn chỉ kẻ lừa đảo mới dùng?",
  "options": [
   "\"Anh/chị có thể gọi tổng đài in trên thẻ để kiểm tra.\"",
   "\"Anh/chị phải chuyển tiền để chúng tôi xác minh, xong sẽ hoàn lại.\"",
   "\"Mời anh/chị đến trụ sở làm việc theo giấy mời.\""
  ],
  "correct": 1,
  "explanation": "Yêu cầu chuyển tiền để \"xác minh\" là dấu hiệu lừa đảo rõ ràng nhất."
 },
 {
  "id": "quiz-authority-09",
  "lessonId": "authority",
  "text": "Người gọi yêu cầu bạn đọc mã gồm 6 số vừa nhận để \"hủy đăng ký dịch vụ\". Mã đó thường là gì?",
  "options": [
   "Mã OTP xác nhận giao dịch hoặc đăng nhập tài khoản của bạn.",
   "Mã hủy dịch vụ vô hại.",
   "Mã khuyến mãi của nhà mạng."
  ],
  "correct": 0,
  "explanation": "Không đọc bất kỳ mã nào nhận qua SMS cho người khác, kể cả người xưng nhân viên."
 },
 {
  "id": "quiz-authority-10",
  "lessonId": "authority",
  "text": "Bạn thấy cuộc gọi quá thật, vẫn còn nghi ngờ. Cách nào giúp bạn kiểm chứng nhanh và an toàn?",
  "options": [
   "Tiếp tục nghe để tìm sơ hở.",
   "Đồng ý trước rồi kiểm tra sau.",
   "Hẹn gọi lại, cúp máy, rồi hỏi người thân hoặc gọi số chính thức."
  ],
  "correct": 2,
  "explanation": "Ngắt cuộc gọi giúp bạn thoát khỏi áp lực tâm lý mà kẻ gian tạo ra."
 },
 {
  "id": "quiz-authority-11",
  "lessonId": "authority",
  "text": "Kẻ gian giả danh nhân viên nhà mạng báo sim sắp bị khóa vì chưa chuẩn hóa thông tin, yêu cầu bấm phím hoặc nhắn tin theo cú pháp lạ. Rủi ro là gì?",
  "options": [
   "Chỉ tốn vài nghìn đồng tiền tin nhắn.",
   "Có thể bị chiếm sim để nhận OTP ngân hàng của bạn.",
   "Không có rủi ro vì là nhà mạng."
  ],
  "correct": 1,
  "explanation": "Chuẩn hóa thông tin thuê bao làm qua ứng dụng hoặc cửa hàng chính thức của nhà mạng."
 },
 {
  "id": "quiz-authority-12",
  "lessonId": "authority",
  "text": "Người lạ xưng cán bộ ngân hàng đến nhà, đề nghị \"nâng hạn mức thẻ\" và mượn điện thoại để thao tác. Bạn nên?",
  "options": [
   "Đưa mật khẩu nhưng tự cầm máy.",
   "Từ chối, không đưa điện thoại và tự đến chi nhánh ngân hàng nếu cần.",
   "Đưa điện thoại cho họ thao tác nhanh."
  ],
  "correct": 1,
  "explanation": "Không giao điện thoại đang mở ứng dụng ngân hàng cho người khác."
 },
 {
  "id": "quiz-authority-13",
  "lessonId": "authority",
  "text": "Kẻ gian nói bạn trúng \"chương trình tri ân\" của ngân hàng, phải nộp phí hồ sơ trước khi nhận quà. Đây là?",
  "options": [
   "Ưu đãi dành cho khách VIP.",
   "Thủ tục bình thường.",
   "Lừa đảo, ngân hàng không thu phí để trao quà."
  ],
  "correct": 2,
  "explanation": "Quà tặng thật không đòi bạn chuyển tiền trước."
 },
 {
  "id": "quiz-authority-14",
  "lessonId": "authority",
  "text": "Đâu là thói quen giúp gia đình chống lừa đảo giả danh hiệu quả nhất?",
  "options": [
   "Chia sẻ số tài khoản chung lên mạng.",
   "Để ông bà tự xử lý cho quen.",
   "Thống nhất \"có ai gọi đòi chuyển tiền thì hỏi nhau trước\"."
  ],
  "correct": 2,
  "explanation": "Một quy tắc gia đình đơn giản chặn được phần lớn cuộc gọi lừa đảo."
 },
 {
  "id": "quiz-authority-15",
  "lessonId": "authority",
  "text": "Người gọi hỏi bạn đang ở đâu, có ai bên cạnh không, trước khi nói chuyện vụ án. Họ muốn gì?",
  "options": [
   "Bảo đảm bí mật cho bạn.",
   "Đây là thủ tục bắt buộc.",
   "Biết bạn có đang một mình để dễ thao túng."
  ],
  "correct": 2,
  "explanation": "Kẻ gian ưu tiên nạn nhân đang một mình. Hãy cúp máy và tìm người tin cậy."
 },
 {
  "id": "quiz-authority-16",
  "lessonId": "authority",
  "text": "Ai được phép yêu cầu bạn chuyển tiền phạt vi phạm giao thông qua tài khoản cá nhân?",
  "options": [
   "Không ai cả, tiền phạt nộp qua kênh công khai của Nhà nước.",
   "Cảnh sát giao thông gọi điện.",
   "Người tự xưng cán bộ có ảnh thẻ ngành."
  ],
  "correct": 0,
  "explanation": "Tiền phạt nộp qua Kho bạc, cổng dịch vụ công hoặc ngân hàng theo quyết định xử phạt, không qua tài khoản cá nhân."
 },
 {
  "id": "quiz-authority-17",
  "lessonId": "authority",
  "text": "Bạn nhận email \"từ ngân hàng\" báo tài khoản bị tạm khóa, có nút \"Mở khóa ngay\". Cách an toàn?",
  "options": [
   "Bấm nút vì email có logo ngân hàng.",
   "Không bấm nút, tự mở ứng dụng ngân hàng để kiểm tra.",
   "Trả lời email gửi thông tin thẻ."
  ],
  "correct": 1,
  "explanation": "Email giả mạo rất giống thật. Luôn kiểm tra trực tiếp trên ứng dụng chính thức."
 },
 {
  "id": "quiz-authority-18",
  "lessonId": "authority",
  "text": "Khi phát hiện cuộc gọi lừa đảo giả danh, bạn có thể làm gì để giúp người khác?",
  "options": [
   "Giữ im lặng cho đỡ phiền.",
   "Gọi lại mắng kẻ gian.",
   "Báo cáo số điện thoại đó trên Lá Chắn Số và nhắc người thân cảnh giác."
  ],
  "correct": 2,
  "explanation": "Báo cáo giúp cán bộ xác minh và cảnh báo sớm cho cộng đồng."
 },
 {
  "id": "quiz-authority-19",
  "lessonId": "authority",
  "text": "Kẻ gian dọa \"nếu cúp máy sẽ bị khởi tố vì chống người thi hành công vụ\". Bạn có bị như vậy không?",
  "options": [
   "Có, nếu người gọi mặc sắc phục.",
   "Có, phải nghe đến hết.",
   "Không, cúp máy cuộc gọi lạ là quyền của bạn và hoàn toàn hợp pháp."
  ],
  "correct": 2,
  "explanation": "Đây là lời đe dọa để giữ bạn trên máy. Hãy cúp máy ngay."
 },
 {
  "id": "quiz-authority-20",
  "lessonId": "authority",
  "text": "Người xưng nhân viên bảo hiểm xã hội gọi báo bạn được hoàn tiền bảo hiểm, yêu cầu cài ứng dụng qua link để nhận. Bạn làm gì?",
  "options": [
   "Cài ứng dụng để nhận tiền.",
   "Không cài, tự liên hệ cơ quan bảo hiểm xã hội nơi cư trú hoặc ứng dụng chính thức.",
   "Gửi ảnh căn cước cho họ."
  ],
  "correct": 1,
  "explanation": "Cơ quan bảo hiểm xã hội không gọi điện yêu cầu cài ứng dụng qua link."
 },
 {
  "id": "quiz-job-01",
  "lessonId": "job",
  "text": "Nhà tuyển dụng hối thúc \"chỉ còn 2 suất, nạp trong 10 phút\". Đây là chiêu gì?",
  "options": [
   "Tạo áp lực thời gian để bạn không kịp suy nghĩ.",
   "Ưu tiên cho người nhanh nhẹn.",
   "Quy trình tuyển dụng gấp."
  ],
  "correct": 0,
  "explanation": "Hối thúc là dấu hiệu chung của mọi kiểu lừa đảo."
 },
 {
  "id": "quiz-job-02",
  "lessonId": "job",
  "text": "Bạn được mời làm \"chụp ảnh quảng cáo online\", phải nộp phí chụp hồ sơ và gửi ảnh riêng tư. Bạn nên?",
  "options": [
   "Từ chối, không gửi ảnh riêng tư và không nộp phí.",
   "Gửi ảnh vì họ hứa bảo mật.",
   "Nộp phí để được nhận việc."
  ],
  "correct": 0,
  "explanation": "Ảnh riêng tư có thể bị dùng để tống tiền."
 },
 {
  "id": "quiz-job-03",
  "lessonId": "job",
  "text": "Ứng dụng \"đánh giá khách sạn kiếm tiền\" hiển thị số dư 8 triệu nhưng không rút được. Số dư đó là gì?",
  "options": [
   "Chỉ là con số trên màn hình do kẻ gian điều khiển.",
   "Tiền được bảo hiểm.",
   "Tiền thật đang chờ duyệt."
  ],
  "correct": 0,
  "explanation": "Số dư ảo dùng để dụ bạn nạp thêm."
 },
 {
  "id": "quiz-job-04",
  "lessonId": "job",
  "text": "Người lạ nhắn: \"Shop cần người thả tim TikTok, 50 nghìn/nhiệm vụ, kết bạn Zalo để nhận việc\". Bạn làm gì?",
  "options": [
   "Kết bạn thử vì không mất gì.",
   "Chia sẻ cho bạn bè cùng làm.",
   "Không kết bạn, chặn và báo cáo tài khoản."
  ],
  "correct": 2,
  "explanation": "Kết bạn là bước đầu để kéo bạn vào nhóm lừa đảo."
 },
 {
  "id": "quiz-job-05",
  "lessonId": "job",
  "text": "Bạn được hứa \"hoàn tiền 100% nếu không hài lòng\" khi nạp tiền làm nhiệm vụ. Lời hứa đó có giá trị?",
  "options": [
   "Có, nếu có con dấu công ty.",
   "Không, kẻ gian sẵn sàng hứa mọi thứ để bạn nạp tiền.",
   "Có, vì họ cam kết bằng văn bản."
  ],
  "correct": 1,
  "explanation": "Cam kết, con dấu trong ảnh đều có thể làm giả."
 },
 {
  "id": "quiz-job-06",
  "lessonId": "job",
  "text": "Đâu là dấu hiệu của một tin tuyển dụng nghiêm túc?",
  "options": [
   "Có tên doanh nghiệp, địa chỉ, mô tả công việc rõ, phỏng vấn trực tiếp hoặc có hợp đồng.",
   "Lương cao, chỉ cần nạp tiền kích hoạt.",
   "Chỉ liên hệ qua tài khoản ẩn danh."
  ],
  "correct": 0,
  "explanation": "Thông tin minh bạch và hợp đồng là dấu hiệu của nhà tuyển dụng thật."
 },
 {
  "id": "quiz-job-07",
  "lessonId": "job",
  "text": "Kẻ gian nói \"tài khoản của bạn đã lên cấp, cần nạp tiền để mở khóa cấp tiếp theo\". Bạn nên?",
  "options": [
   "Dừng lại, không nạp.",
   "Nạp vì đã lên cấp là có lợi.",
   "Nạp rồi xin rút ngay."
  ],
  "correct": 0,
  "explanation": "Hệ thống \"cấp độ\" là cách kéo dài việc moi tiền."
 },
 {
  "id": "quiz-job-08",
  "lessonId": "job",
  "text": "Tại sao kẻ gian hay chuyển nạn nhân sang Telegram hoặc ứng dụng nhắn tin ẩn danh?",
  "options": [
   "Vì ứng dụng đó nhanh hơn.",
   "Vì công ty thật đều dùng Telegram.",
   "Để khó truy vết và dễ xóa dấu vết sau khi chiếm đoạt tiền."
  ],
  "correct": 2,
  "explanation": "Kênh ẩn danh giúp kẻ gian xóa nhóm, xóa tài khoản dễ dàng."
 },
 {
  "id": "quiz-job-09",
  "lessonId": "job",
  "text": "Bạn bè rủ \"tham gia nhóm kiếm tiền, giới thiệu thêm người sẽ được hoa hồng\". Mô hình này giống gì?",
  "options": [
   "Kinh doanh hợp pháp.",
   "Mô hình đa cấp biến tướng, người vào sau mất tiền.",
   "Quỹ tiết kiệm nhóm."
  ],
  "correct": 1,
  "explanation": "Thu nhập dựa vào kéo người mới là dấu hiệu đa cấp lừa đảo."
 },
 {
  "id": "quiz-job-10",
  "lessonId": "job",
  "text": "Kẻ gian gửi \"hợp đồng cộng tác viên\" có dấu đỏ qua ảnh. Bạn đánh giá thế nào?",
  "options": [
   "Có giá trị như bản giấy.",
   "Hoàn toàn hợp pháp.",
   "Không đủ tin, ảnh hợp đồng và con dấu dễ làm giả."
  ],
  "correct": 2,
  "explanation": "Hãy xác minh doanh nghiệp qua kênh độc lập thay vì tin vào giấy tờ chụp."
 },
 {
  "id": "quiz-job-11",
  "lessonId": "job",
  "text": "Bạn nhận cuộc gọi mời làm việc từ \"phòng nhân sự\" nhưng họ hỏi số tài khoản và mã OTP để \"trả lương thử\". Bạn làm gì?",
  "options": [
   "Cung cấp để nhận lương.",
   "Chỉ cung cấp OTP, không đưa mật khẩu.",
   "Không cung cấp OTP, cúp máy."
  ],
  "correct": 2,
  "explanation": "Nhận tiền chỉ cần số tài khoản, không bao giờ cần OTP."
 },
 {
  "id": "quiz-job-12",
  "lessonId": "job",
  "text": "Người thân lớn tuổi muốn làm \"việc dán tem tại nhà\" phải đặt cọc nguyên liệu. Bạn khuyên gì?",
  "options": [
   "Đặt cọc vì việc đơn giản.",
   "Không đặt cọc, kiểm tra kỹ đơn vị giao việc trước.",
   "Vay tiền để đặt cọc nhiều hơn."
  ],
  "correct": 1,
  "explanation": "Đặt cọc nguyên liệu rồi không được nhận hàng là kiểu lừa đảo quen thuộc."
 },
 {
  "id": "quiz-job-13",
  "lessonId": "job",
  "text": "Kẻ gian nói bạn \"làm sai nhiệm vụ nên bị phạt\", phải nộp tiền phạt mới rút được. Đây là?",
  "options": [
   "Phí bảo hiểm nhiệm vụ.",
   "Cái cớ để chiếm thêm tiền.",
   "Quy định của công ty."
  ],
  "correct": 1,
  "explanation": "Công việc thật không có kiểu phạt buộc nạp tiền."
 },
 {
  "id": "quiz-job-14",
  "lessonId": "job",
  "text": "Cách tốt nhất để không bị lừa \"việc nhẹ lương cao\" là gì?",
  "options": [
   "Ghi nhớ: việc nào bắt nạp tiền trước đều là lừa đảo.",
   "Chỉ làm với nhóm đông người.",
   "Chỉ nạp số tiền nhỏ."
  ],
  "correct": 0,
  "explanation": "Một quy tắc đơn giản giúp bạn tránh gần như mọi biến thể."
 },
 {
  "id": "quiz-job-15",
  "lessonId": "job",
  "text": "Bạn được trả lương \"làm nhiệm vụ\" bằng tiền từ một tài khoản cá nhân lạ. Rủi ro là gì?",
  "options": [
   "Ngân hàng sẽ tự xử lý.",
   "Không sao vì là tiền lương.",
   "Đó có thể là tiền của nạn nhân khác, tài khoản bạn có thể bị phong tỏa."
  ],
  "correct": 2,
  "explanation": "Kẻ gian dùng tiền của nạn nhân này trả cho nạn nhân khác để rửa tiền."
 },
 {
  "id": "quiz-job-16",
  "lessonId": "job",
  "text": "Lời mời làm \"đại lý bán vé máy bay online\" yêu cầu nạp quỹ 10 triệu để kích hoạt. Bạn nên?",
  "options": [
   "Nạp trước rồi tìm hiểu sau.",
   "Không nạp, kiểm tra đơn vị và hỏi ý kiến người có kinh nghiệm.",
   "Nạp vì ngành vé máy bay lãi cao."
  ],
  "correct": 1,
  "explanation": "Đại lý thật có hợp đồng, giấy phép, không bắt nạp quỹ qua tài khoản cá nhân."
 },
 {
  "id": "quiz-job-17",
  "lessonId": "job",
  "text": "Khi thấy tin tuyển dụng lừa đảo trên mạng xã hội, bạn nên làm gì?",
  "options": [
   "Bình luận hỏi lương.",
   "Báo cáo bài viết với nền tảng và báo cáo trên Lá Chắn Số.",
   "Chia sẻ cho người cần việc."
  ],
  "correct": 1,
  "explanation": "Báo cáo giúp gỡ bài và cảnh báo người khác."
 },
 {
  "id": "quiz-job-18",
  "lessonId": "job",
  "text": "Kẻ gian dụ \"đầu tư làm nhiệm vụ theo nhóm, cả nhóm cùng nạp mới hoàn thành\". Họ muốn gì?",
  "options": [
   "Chia đều rủi ro.",
   "Tăng tinh thần đồng đội.",
   "Gây áp lực tập thể để bạn nạp tiền."
  ],
  "correct": 2,
  "explanation": "Áp lực nhóm khiến nạn nhân ngại dừng lại."
 },
 {
  "id": "quiz-job-19",
  "lessonId": "job",
  "text": "Sinh viên mới ra trường thấy tin \"thực tập sinh có lương 15 triệu, đóng phí đào tạo 3 triệu\". Bạn khuyên gì?",
  "options": [
   "Đóng phí qua tài khoản cá nhân cho nhanh.",
   "Cẩn trọng, tìm hiểu kỹ và không đóng phí trước khi có hợp đồng rõ ràng.",
   "Đóng ngay vì lương cao."
  ],
  "correct": 1,
  "explanation": "Phí đào tạo trước khi làm là cách moi tiền người mới đi làm."
 },
 {
  "id": "quiz-job-20",
  "lessonId": "job",
  "text": "Kẻ gian nói \"công việc chỉ cần copy-paste bình luận, nhưng phải mua gói tài khoản 990 nghìn\". Đây là?",
  "options": [
   "Ưu đãi giảm giá.",
   "Chi phí công cụ làm việc.",
   "Lừa bán gói dịch vụ vô giá trị."
  ],
  "correct": 2,
  "explanation": "Mọi việc yêu cầu mua gói trước đều cần nghi ngờ."
 },
 {
  "id": "quiz-finance-01",
  "lessonId": "finance",
  "text": "Người lạ tự giới thiệu là bác sĩ quân y Mỹ, muốn gửi thùng tiền về Việt Nam nhờ bạn giữ hộ. Đây là?",
  "options": [
   "Cơ hội nhận quà lớn.",
   "Người tốt muốn giúp đỡ.",
   "Kịch bản lừa đảo tình cảm, sẽ đòi bạn nộp phí nhận hàng."
  ],
  "correct": 2,
  "explanation": "Câu chuyện quân nhân, bác sĩ nước ngoài là kịch bản lừa tình cảm quen thuộc."
 },
 {
  "id": "quiz-finance-02",
  "lessonId": "finance",
  "text": "Ai đó trên mạng gửi đường link \"sàn đầu tư\" và hướng dẫn nạp qua tài khoản cá nhân. Bạn nên làm gì?",
  "options": [
   "Nạp ít để thử.",
   "Hỏi họ có lừa không.",
   "Không nạp, không bấm link, chặn và báo cáo."
  ],
  "correct": 2,
  "explanation": "Hướng dẫn nạp vào tài khoản cá nhân là dấu hiệu sàn giả."
 },
 {
  "id": "quiz-finance-03",
  "lessonId": "finance",
  "text": "\"Lãi kép 1%/ngày\" nghĩa là sau một năm tiền tăng khoảng 37 lần. Điều này cho thấy gì?",
  "options": [
   "Mức lãi phi thực tế, gần như chắc chắn là lừa đảo.",
   "Là mức lãi bình thường.",
   "Chỉ có ở sàn uy tín."
  ],
  "correct": 0,
  "explanation": "Không kênh đầu tư hợp pháp nào có lợi nhuận đều đặn như vậy."
 },
 {
  "id": "quiz-finance-04",
  "lessonId": "finance",
  "text": "Kẻ gian gửi ảnh chụp \"giấy phép kinh doanh\" của sàn. Điều đó có đủ tin?",
  "options": [
   "Có, nếu ảnh rõ nét.",
   "Không, giấy phép phải tra cứu được trên trang cơ quan quản lý.",
   "Có, vì có con dấu."
  ],
  "correct": 1,
  "explanation": "Giấy tờ dạng ảnh rất dễ làm giả."
 },
 {
  "id": "quiz-finance-05",
  "lessonId": "finance",
  "text": "Người yêu qua mạng xin tiền mua vé máy bay về gặp bạn, nhưng lần nào cũng gặp sự cố. Bạn nên nghĩ gì?",
  "options": [
   "Nên gửi thêm để họ về.",
   "Họ thật sự xui xẻo.",
   "Đây là cách kéo dài việc xin tiền, nhiều khả năng là lừa đảo."
  ],
  "correct": 2,
  "explanation": "\"Sự cố\" lặp lại là dấu hiệu rõ của lừa đảo tình cảm."
 },
 {
  "id": "quiz-finance-06",
  "lessonId": "finance",
  "text": "Đâu là lời khuyên đúng khi tham gia đầu tư tiền ảo?",
  "options": [
   "Tin theo người dẫn lệnh trong nhóm.",
   "Vay tiền để đầu tư cho nhanh giàu.",
   "Chỉ dùng tiền nhàn rỗi, hiểu rõ rủi ro và tránh các sàn, nhóm không rõ nguồn gốc."
  ],
  "correct": 2,
  "explanation": "Tiền ảo biến động mạnh và có rất nhiều dự án lừa đảo."
 },
 {
  "id": "quiz-finance-07",
  "lessonId": "finance",
  "text": "Người lạ đề nghị \"cùng góp vốn, tôi chịu lỗ, bạn hưởng lãi\". Đây là?",
  "options": [
   "Đối tác hào phóng.",
   "Hợp đồng bảo hiểm đầu tư.",
   "Lời hứa phi lý để dụ bạn chuyển tiền."
  ],
  "correct": 2,
  "explanation": "Không ai chịu lỗ thay bạn mà không có mục đích."
 },
 {
  "id": "quiz-finance-08",
  "lessonId": "finance",
  "text": "Ứng dụng vay tiền \"không thẩm định, duyệt trong 5 phút\" đòi quyền truy cập danh bạ. Rủi ro?",
  "options": [
   "Bị đòi lãi cắt cổ và bị nhắn tin bôi nhọ tới người trong danh bạ.",
   "Không có rủi ro.",
   "Chỉ để xác minh danh tính."
  ],
  "correct": 0,
  "explanation": "Ứng dụng vay nặng lãi thường dùng danh bạ để khủng bố đòi nợ."
 },
 {
  "id": "quiz-finance-09",
  "lessonId": "finance",
  "text": "Người lạ gửi bạn 200 nghìn \"tiền lãi thử\" rồi rủ nạp 10 triệu. Bạn nên?",
  "options": [
   "Nạp vì đã thấy tiền về.",
   "Không nạp, đây là mồi nhử.",
   "Nạp một nửa."
  ],
  "correct": 1,
  "explanation": "Trả lãi nhỏ ban đầu là để bạn tin và nạp nhiều hơn."
 },
 {
  "id": "quiz-finance-10",
  "lessonId": "finance",
  "text": "Bạn có thể nhận biết lừa đảo tình cảm qua dấu hiệu nào?",
  "options": [
   "Người đó ở xa.",
   "Tiến triển rất nhanh, xưng hô thân mật sớm, rồi xuất hiện chuyện tiền bạc.",
   "Người đó hỏi thăm sức khỏe."
  ],
  "correct": 1,
  "explanation": "Tình cảm nhanh kèm yêu cầu tiền là tín hiệu cảnh báo."
 },
 {
  "id": "quiz-finance-11",
  "lessonId": "finance",
  "text": "Kẻ gian nói \"tài khoản của bạn bị nghi rửa tiền, cần nạp tiền chứng minh tài chính để rút\". Bạn làm gì?",
  "options": [
   "Nạp để chứng minh.",
   "Vay mượn để nạp.",
   "Không nạp, dừng lại và trình báo."
  ],
  "correct": 2,
  "explanation": "Đây là lý do bịa đặt để moi thêm tiền."
 },
 {
  "id": "quiz-finance-12",
  "lessonId": "finance",
  "text": "Họ hàng rủ tham gia \"hụi online\" qua nhóm Facebook với người không quen. Rủi ro là gì?",
  "options": [
   "Nhà nước bảo đảm.",
   "Không có rủi ro vì có nhiều người.",
   "Chủ hụi có thể ôm tiền bỏ trốn, khó đòi lại."
  ],
  "correct": 2,
  "explanation": "Hụi, họ qua mạng với người lạ rất dễ bị vỡ."
 },
 {
  "id": "quiz-finance-13",
  "lessonId": "finance",
  "text": "Người lạ hứa \"dạy đầu tư miễn phí\" rồi bán khóa học 15 triệu kèm \"tín hiệu chắc thắng\". Bạn nghĩ gì?",
  "options": [
   "Không có tín hiệu chắc thắng; đây là cách kiếm tiền từ người học.",
   "Khóa học đáng tiền.",
   "Nên mua để có lãi."
  ],
  "correct": 0,
  "explanation": "Không ai đoán chắc được thị trường."
 },
 {
  "id": "quiz-finance-14",
  "lessonId": "finance",
  "text": "Bạn thấy livestream \"người nổi tiếng\" kêu gọi đầu tư dự án lãi cao. Cách kiểm tra?",
  "options": [
   "Tin vì là người nổi tiếng.",
   "Xem trên kênh chính thức của người đó; video có thể bị cắt ghép hoặc deepfake.",
   "Đầu tư nhanh trước khi hết suất."
  ],
  "correct": 1,
  "explanation": "Hình ảnh người nổi tiếng thường bị mạo danh để quảng cáo lừa đảo."
 },
 {
  "id": "quiz-finance-15",
  "lessonId": "finance",
  "text": "Khi người quen qua mạng nổi giận vì bạn không chuyển tiền, đó là gì?",
  "options": [
   "Biểu hiện của tình yêu thật.",
   "Lỗi của bạn.",
   "Chiêu thao túng cảm xúc để ép bạn chuyển tiền."
  ],
  "correct": 2,
  "explanation": "Đừng để cảm giác áy náy khiến bạn chuyển tiền."
 },
 {
  "id": "quiz-finance-16",
  "lessonId": "finance",
  "text": "\"Sàn đầu tư\" yêu cầu bạn tải ứng dụng điều khiển từ xa để \"hỗ trợ nạp tiền\". Bạn nên?",
  "options": [
   "Từ chối, ứng dụng này giúp kẻ gian điều khiển điện thoại và ngân hàng của bạn.",
   "Cài rồi tắt sau.",
   "Cài để được hỗ trợ."
  ],
  "correct": 0,
  "explanation": "Không cho người lạ điều khiển điện thoại của bạn."
 },
 {
  "id": "quiz-finance-17",
  "lessonId": "finance",
  "text": "Người lạ xin số tài khoản để \"chuyển nhầm tiền\" rồi đòi bạn chuyển trả sang tài khoản khác. Bạn làm gì?",
  "options": [
   "Rút tiền mặt đưa họ.",
   "Chuyển trả ngay theo yêu cầu.",
   "Không tự chuyển sang tài khoản khác; liên hệ ngân hàng để hoàn trả đúng quy trình."
  ],
  "correct": 2,
  "explanation": "Đây có thể là bẫy rửa tiền hoặc bẫy vay nặng lãi."
 },
 {
  "id": "quiz-finance-18",
  "lessonId": "finance",
  "text": "Đầu tư vào \"dự án đất nền\" chỉ có hợp đồng góp vốn viết tay và ảnh chụp sơ đồ. Rủi ro là gì?",
  "options": [
   "Không sao vì đất luôn tăng giá.",
   "Có thể là dự án ma, khó đòi tiền khi có tranh chấp.",
   "An toàn nếu có người làm chứng."
  ],
  "correct": 1,
  "explanation": "Hãy kiểm tra pháp lý dự án tại cơ quan có thẩm quyền."
 },
 {
  "id": "quiz-finance-19",
  "lessonId": "finance",
  "text": "Kẻ gian dùng tên một ngân hàng lớn để quảng cáo \"gửi tiết kiệm lãi 15%/năm qua ứng dụng\". Bạn nên?",
  "options": [
   "Kiểm tra lãi suất trên website, ứng dụng chính thức của ngân hàng.",
   "Chuyển tiền qua tài khoản họ gửi.",
   "Gửi ngay vì lãi cao."
  ],
  "correct": 0,
  "explanation": "Lãi suất cao bất thường so với thị trường là dấu hiệu lừa đảo."
 },
 {
  "id": "quiz-finance-20",
  "lessonId": "finance",
  "text": "Bạn nên làm gì khi một người thân đang say mê một khoản đầu tư đáng ngờ?",
  "options": [
   "Mặc kệ vì đó là tiền của họ.",
   "Cùng góp tiền cho vui.",
   "Bình tĩnh trò chuyện, cùng kiểm tra thông tin và đưa ví dụ lừa đảo tương tự."
  ],
  "correct": 2,
  "explanation": "Người trong cuộc thường khó nhận ra; sự đồng hành giúp họ tỉnh táo."
 },
 {
  "id": "quiz-account-01",
  "lessonId": "account",
  "text": "Con bạn gọi video từ số lạ, nói bị bắt cóc và cần tiền chuộc ngay. Bạn nên làm gì trước?",
  "options": [
   "Giữ bình tĩnh, gọi vào số quen của con, nhà trường hoặc báo công an 113.",
   "Chuyển tiền ngay theo yêu cầu.",
   "Giữ bí mật như người gọi dặn."
  ],
  "correct": 0,
  "explanation": "Kịch bản bắt cóc giả thường dùng hình, giọng ghép. Hầu hết trường hợp con vẫn an toàn."
 },
 {
  "id": "quiz-account-02",
  "lessonId": "account",
  "text": "Trên Zalo, người thân đổi ảnh đại diện mới và nhắn bằng giọng văn khác hẳn ngày thường, xin số tài khoản. Bạn làm gì?",
  "options": [
   "Chặn luôn người thân.",
   "Nghi ngờ và gọi điện xác nhận trước khi trả lời.",
   "Gửi số tài khoản vì không mất gì."
  ],
  "correct": 1,
  "explanation": "Cách xưng hô, giọng văn lạ là dấu hiệu tài khoản đang bị người khác dùng."
 },
 {
  "id": "quiz-account-03",
  "lessonId": "account",
  "text": "Ứng dụng nào nên dùng để lưu mã xác thực hai lớp?",
  "options": [
   "Ứng dụng xác thực chính thống hoặc tin nhắn SMS trên điện thoại của chính mình.",
   "Nhờ bạn bè giữ hộ.",
   "Ghi mã ra giấy dán ở màn hình."
  ],
  "correct": 0,
  "explanation": "Mã xác thực phải nằm trên thiết bị chỉ mình bạn kiểm soát."
 },
 {
  "id": "quiz-account-04",
  "lessonId": "account",
  "text": "Kẻ gian giả làm nhân viên hỗ trợ Facebook nhắn tin xin \"mã khôi phục\" để giúp bạn. Bạn làm gì?",
  "options": [
   "Gửi một nửa mã để thử.",
   "Không gửi, nhân viên thật không bao giờ xin mã khôi phục.",
   "Gửi để được hỗ trợ nhanh."
  ],
  "correct": 1,
  "explanation": "Mã khôi phục giúp vào thẳng tài khoản, chỉ bạn được giữ."
 },
 {
  "id": "quiz-account-05",
  "lessonId": "account",
  "text": "Có người gửi lời mời kết bạn bằng tài khoản giống hệt tên và ảnh của bạn thân bạn. Bạn nên làm gì?",
  "options": [
   "Chấp nhận ngay vì là bạn thân.",
   "Cho họ số điện thoại khi được hỏi.",
   "Hỏi lại bạn thân qua tài khoản cũ hoặc điện thoại, rồi báo cáo tài khoản giả."
  ],
  "correct": 2,
  "explanation": "Kẻ gian sao chép tên, ảnh để lập tài khoản giả rồi lừa bạn bè của người đó."
 },
 {
  "id": "quiz-account-06",
  "lessonId": "account",
  "text": "Bạn được mời cài ứng dụng \"đổi khuôn mặt vui\" yêu cầu quyền truy cập toàn bộ ảnh, danh bạ và tin nhắn. Bạn làm gì?",
  "options": [
   "Cài vì bạn bè đều dùng.",
   "Cấp hết quyền cho tiện.",
   "Không cài, hoặc chỉ cấp quyền tối thiểu cần thiết."
  ],
  "correct": 2,
  "explanation": "Ứng dụng xin quyền quá mức có thể đánh cắp dữ liệu để giả mạo bạn."
 },
 {
  "id": "quiz-account-07",
  "lessonId": "account",
  "text": "Một video \"cán bộ lãnh đạo\" kêu gọi ủng hộ quỹ qua số tài khoản cá nhân. Bạn nên làm gì?",
  "options": [
   "Chuyển ngay để ủng hộ.",
   "Chia sẻ cho nhiều người cùng góp.",
   "Kiểm tra trên trang chính thức của cơ quan, không chuyển vào tài khoản cá nhân."
  ],
  "correct": 2,
  "explanation": "Lời kêu gọi chính thức luôn dùng tài khoản đơn vị, được đăng trên kênh chính thức."
 },
 {
  "id": "quiz-account-08",
  "lessonId": "account",
  "text": "Tại sao nên đặt câu hỏi bí mật hoặc \"mật khẩu gia đình\" với người thân?",
  "options": [
   "Để đặt tên Wi-Fi.",
   "Để đăng nhập ngân hàng.",
   "Để nhận ra kẻ giả mạo khi có cuộc gọi xin tiền khẩn cấp."
  ],
  "correct": 2,
  "explanation": "Một từ khóa chỉ gia đình biết giúp phân biệt người thật với giọng, hình giả."
 },
 {
  "id": "quiz-account-09",
  "lessonId": "account",
  "text": "Bạn lỡ bấm link lạ và nhập mật khẩu Facebook. Việc cần làm ngay là gì?",
  "options": [
   "Đổi mật khẩu ngay, bật xác thực hai lớp và kiểm tra thiết bị đăng nhập.",
   "Chờ xem có chuyện gì xảy ra không.",
   "Xóa lịch sử trình duyệt là đủ."
  ],
  "correct": 0,
  "explanation": "Đổi mật khẩu càng sớm càng giảm khả năng kẻ gian chiếm được tài khoản."
 },
 {
  "id": "quiz-account-10",
  "lessonId": "account",
  "text": "Cuộc gọi video từ \"sếp\" yêu cầu kế toán chuyển tiền gấp cho đối tác, dặn không cần gọi lại. Kế toán nên làm gì?",
  "options": [
   "Chuyển ngay vì sếp yêu cầu.",
   "Chuyển rồi báo cáo sau.",
   "Xác nhận lại bằng số điện thoại quen hoặc gặp trực tiếp, theo đúng quy trình duyệt chi."
  ],
  "correct": 2,
  "explanation": "Giả sếp bằng deepfake để lừa chuyển tiền doanh nghiệp đã xảy ra nhiều nơi."
 },
 {
  "id": "quiz-account-11",
  "lessonId": "account",
  "text": "Tài khoản Zalo bị chiếm thường do nguyên nhân nào phổ biến nhất?",
  "options": [
   "Điện thoại bị rơi xuống nước.",
   "Người dùng đọc hoặc chuyển mã xác thực cho người khác.",
   "Đổi ảnh đại diện quá nhiều."
  ],
  "correct": 1,
  "explanation": "Phần lớn tài khoản bị chiếm vì chủ tài khoản bị lừa đưa mã."
 },
 {
  "id": "quiz-account-12",
  "lessonId": "account",
  "text": "Bạn nhận tin \"Tài khoản của bạn sẽ bị khóa vì đăng nội dung vi phạm, xác minh tại link\". Tin này thường đến từ đâu?",
  "options": [
   "Từ bộ phận an ninh của nền tảng.",
   "Từ kẻ lừa đảo giả danh nền tảng mạng xã hội.",
   "Từ cơ quan công an."
  ],
  "correct": 1,
  "explanation": "Nền tảng thật gửi cảnh báo trong ứng dụng, không qua tin nhắn kèm link lạ."
 },
 {
  "id": "quiz-account-13",
  "lessonId": "account",
  "text": "Khi người thân lớn tuổi nhận cuộc gọi video của \"cháu\" xin tiền, cách hỗ trợ tốt nhất là gì?",
  "options": [
   "Để ông bà tự quyết.",
   "Dặn trước ông bà luôn gọi lại cho bố mẹ cháu trước khi chuyển tiền.",
   "Cấm ông bà dùng điện thoại."
  ],
  "correct": 1,
  "explanation": "Một thói quen đơn giản là gọi lại xác nhận giúp người lớn tuổi tránh bị lừa."
 },
 {
  "id": "quiz-account-14",
  "lessonId": "account",
  "text": "Kẻ gian lấy ảnh, video của bạn từ đâu để tạo deepfake?",
  "options": [
   "Chỉ từ camera nhà bạn.",
   "Từ các bài đăng công khai trên mạng xã hội.",
   "Từ hồ sơ bệnh viện."
  ],
  "correct": 1,
  "explanation": "Ảnh, video công khai là nguồn dễ lấy nhất. Hãy chỉnh quyền riêng tư."
 },
 {
  "id": "quiz-account-15",
  "lessonId": "account",
  "text": "Một người hẹn \"gọi video để xác minh danh tính\" trước khi giao dịch, sau đó dùng hình bạn để làm gì?",
  "options": [
   "Có thể dùng hình, giọng của bạn để lập tài khoản hoặc lừa người khác.",
   "Để gửi quà cho bạn.",
   "Chỉ để lưu làm kỷ niệm."
  ],
  "correct": 0,
  "explanation": "Hình và giọng thu được trong cuộc gọi có thể dùng vượt xác thực khuôn mặt hoặc làm deepfake."
 },
 {
  "id": "quiz-account-16",
  "lessonId": "account",
  "text": "Mã OTP ngân hàng và mã đăng nhập mạng xã hội giống nhau ở điểm nào?",
  "options": [
   "Đều có thể chia sẻ với người thân quen.",
   "Đều không quan trọng.",
   "Đều chỉ dành cho chính chủ, không đọc cho bất kỳ ai."
  ],
  "correct": 2,
  "explanation": "Bất kỳ mã xác thực nào bị lộ đều có thể mất tiền hoặc mất tài khoản."
 },
 {
  "id": "quiz-account-17",
  "lessonId": "account",
  "text": "Bạn nên làm gì với tài khoản cũ không còn dùng?",
  "options": [
   "Để nguyên, không sao.",
   "Xóa hoặc khóa tài khoản, gỡ số điện thoại và thẻ ngân hàng liên kết.",
   "Cho người khác dùng tiếp."
  ],
  "correct": 1,
  "explanation": "Tài khoản bỏ quên dễ bị chiếm và dùng để giả danh bạn."
 },
 {
  "id": "quiz-account-18",
  "lessonId": "account",
  "text": "Khi báo cáo tài khoản giả mạo mình, bạn nên làm gì thêm?",
  "options": [
   "Đăng thông báo cho bạn bè biết và nhờ họ cùng báo cáo.",
   "Gửi tiền để họ xóa tài khoản.",
   "Nhắn tin chửi kẻ giả mạo."
  ],
  "correct": 0,
  "explanation": "Càng nhiều báo cáo, tài khoản giả càng nhanh bị khóa."
 },
 {
  "id": "quiz-account-19",
  "lessonId": "account",
  "text": "Kẻ gian xưng là bạn học cũ, nhắn nhờ nhận giúp mã gửi về số bạn để \"kích hoạt ví\". Bạn làm gì?",
  "options": [
   "Cho số điện thoại người khác để họ nhận.",
   "Từ chối, vì mã đó dùng để mở ví hoặc tài khoản đứng tên bạn.",
   "Nhận và đọc lại giúp."
  ],
  "correct": 1,
  "explanation": "Mã gửi về số của bạn luôn gắn với danh tính của bạn."
 },
 {
  "id": "quiz-account-20",
  "lessonId": "account",
  "text": "Điều quan trọng nhất cần nhớ về cuộc gọi video xin tiền là gì?",
  "options": [
   "Chỉ cần người đó gọi đúng tên mình.",
   "Thấy mặt, nghe giọng chưa đủ, luôn xác nhận qua kênh khác trước khi chuyển tiền.",
   "Thấy mặt là tin được."
  ],
  "correct": 1,
  "explanation": "Deepfake khiến hình và giọng không còn là bằng chứng chắc chắn."
 },
 {
  "id": "quiz-link-01",
  "lessonId": "link",
  "text": "Trong địa chỉ \"https://dichvucong.gov.vn.xacminh-vn.com/login\", tên miền thật là gì?",
  "options": [
   "xacminh-vn.com",
   "dichvucong.gov.vn",
   "gov.vn"
  ],
  "correct": 0,
  "explanation": "Đọc từ dấu gạch chéo đầu tiên ngược về trái: phần cuối cùng trước đường dẫn mới là tên miền thật."
 },
 {
  "id": "quiz-link-02",
  "lessonId": "link",
  "text": "Trang web của cơ quan nhà nước Việt Nam thường có đuôi gì?",
  "options": [
   ".com.vn-gov.top",
   ".gov.vn",
   ".gov-vn.net"
  ],
  "correct": 1,
  "explanation": "Hãy cảnh giác với tên miền có chữ \"gov\" nằm ở giữa nhưng đuôi lại khác."
 },
 {
  "id": "quiz-link-03",
  "lessonId": "link",
  "text": "Tin nhắn \"Ví điện tử của bạn có giao dịch 4.900.000đ, nếu không phải bạn bấm hủy tại link\". Bạn làm gì?",
  "options": [
   "Mở ứng dụng ví để kiểm tra lịch sử giao dịch, không bấm link.",
   "Bấm hủy giao dịch ngay.",
   "Gọi số điện thoại trong tin nhắn."
  ],
  "correct": 0,
  "explanation": "Kẻ gian tạo cảm giác hoảng loạn để bạn hành động vội vàng."
 },
 {
  "id": "quiz-link-04",
  "lessonId": "link",
  "text": "Số điện thoại tổng đài ghi trong tin nhắn lạ có đáng tin không?",
  "options": [
   "Có, nếu là đầu số 1900.",
   "Có, vì có ghi rõ ràng.",
   "Không, hãy dùng số in trên thẻ hoặc trên trang chính thức."
  ],
  "correct": 2,
  "explanation": "Kẻ gian có thể ghi số của chúng và tự xưng là tổng đài."
 },
 {
  "id": "quiz-link-05",
  "lessonId": "link",
  "text": "Trang web lạ bật thông báo \"Điện thoại của bạn bị nhiễm virus, tải ứng dụng diệt virus ngay\". Bạn làm gì?",
  "options": [
   "Đóng trang, không tải ứng dụng.",
   "Gọi số hỗ trợ hiện trên màn hình.",
   "Tải về để diệt virus."
  ],
  "correct": 0,
  "explanation": "Cảnh báo virus giả nhằm dụ cài ứng dụng độc hại."
 },
 {
  "id": "quiz-link-06",
  "lessonId": "link",
  "text": "Mã OTP ngân hàng gửi về kèm nội dung \"Không cung cấp mã cho bất kỳ ai\". Ai được biết mã này?",
  "options": [
   "Người bán hàng để xác nhận đơn.",
   "Chỉ chính bạn, nhập trực tiếp trong ứng dụng.",
   "Nhân viên ngân hàng gọi đến."
  ],
  "correct": 1,
  "explanation": "Không nhân viên nào cần mã OTP của bạn."
 },
 {
  "id": "quiz-link-07",
  "lessonId": "link",
  "text": "Tin nhắn mời \"cập nhật sinh trắc học\" kèm link tải ứng dụng ngân hàng. Bạn làm gì?",
  "options": [
   "Tải ứng dụng qua link.",
   "Gửi ảnh khuôn mặt qua Zalo.",
   "Chỉ cập nhật trong ứng dụng ngân hàng tải từ cửa hàng chính thức hoặc tại quầy."
  ],
  "correct": 2,
  "explanation": "Ứng dụng giả mạo ngân hàng có thể quay mặt bạn để vượt xác thực."
 },
 {
  "id": "quiz-link-08",
  "lessonId": "link",
  "text": "Tin nhắn có nhiều lỗi chính tả, viết không dấu hoặc chữ lạ. Điều này gợi ý gì?",
  "options": [
   "Lỗi kỹ thuật bình thường.",
   "Tin chính thức của ngân hàng.",
   "Có thể là tin giả cố lách bộ lọc tin rác."
  ],
  "correct": 2,
  "explanation": "Kẻ gian cố viết sai, chèn ký tự để tránh bị lọc."
 },
 {
  "id": "quiz-link-09",
  "lessonId": "link",
  "text": "Khi nghi ngờ một tin nhắn mạo danh thương hiệu, bạn nên làm gì để giúp người khác?",
  "options": [
   "Báo cáo tin rác tới nhà mạng và báo trên Lá Chắn Số.",
   "Chuyển tiếp cho mọi người thử.",
   "Trả lời để tranh luận với kẻ gian."
  ],
  "correct": 0,
  "explanation": "Báo cáo giúp chặn số, chặn link và cảnh báo cộng đồng."
 },
 {
  "id": "quiz-link-10",
  "lessonId": "link",
  "text": "Đâu là cách kiểm tra một đường link trước khi mở?",
  "options": [
   "Xem link có màu xanh không.",
   "Nhấn giữ để xem địa chỉ đầy đủ, đối chiếu với tên miền chính thức.",
   "Mở thử rồi tính."
  ],
  "correct": 1,
  "explanation": "Xem trước địa chỉ đầy đủ giúp phát hiện tên miền nhái."
 },
 {
  "id": "quiz-link-11",
  "lessonId": "link",
  "text": "Email \"ngân hàng\" gửi từ địa chỉ \"hotro.nganhang247@gmail.com\". Bạn nghĩ gì?",
  "options": [
   "Đáng ngờ, ngân hàng dùng email tên miền riêng, không dùng Gmail cá nhân.",
   "Bình thường, ngân hàng nào cũng dùng Gmail.",
   "Chắc chắn là thật vì có chữ ngân hàng."
  ],
  "correct": 0,
  "explanation": "Địa chỉ người gửi là manh mối quan trọng."
 },
 {
  "id": "quiz-link-12",
  "lessonId": "link",
  "text": "Kẻ gian thường gửi tin nhắn mạo danh vào thời điểm nào để dễ lừa?",
  "options": [
   "Cuối tuần, đêm khuya, dịp lễ hoặc mùa nộp thuế, khi khó gọi kiểm tra.",
   "Chỉ sáng thứ Hai.",
   "Chỉ giờ hành chính."
  ],
  "correct": 0,
  "explanation": "Khi khó liên hệ tổng đài, nạn nhân dễ làm theo tin nhắn hơn."
 },
 {
  "id": "quiz-link-13",
  "lessonId": "link",
  "text": "Trang giả mạo thường đòi bạn nhập những gì?",
  "options": [
   "Tên đăng nhập, mật khẩu, OTP, số thẻ, ngày hết hạn và mã CVV.",
   "Chỉ địa chỉ email để nhận tin.",
   "Không đòi gì cả."
  ],
  "correct": 0,
  "explanation": "Đủ bộ thông tin này, kẻ gian có thể rút tiền ngay."
 },
 {
  "id": "quiz-link-14",
  "lessonId": "link",
  "text": "Tin nhắn \"Bạn đã đăng ký gói cước 500.000đ/tháng, soạn HUY gửi đến 0xxx hoặc bấm link\". Bạn làm gì?",
  "options": [
   "Bấm link để hủy.",
   "Kiểm tra gói cước trong ứng dụng nhà mạng hoặc gọi tổng đài.",
   "Gọi lại số lạ trong tin nhắn."
  ],
  "correct": 1,
  "explanation": "Kẻ gian dọa trừ tiền để bạn bấm link hoặc gọi đầu số tính phí cao."
 },
 {
  "id": "quiz-link-15",
  "lessonId": "link",
  "text": "Trình duyệt cảnh báo \"Trang web lừa đảo\" khi bạn mở một link. Bạn nên làm gì?",
  "options": [
   "Tắt cảnh báo của trình duyệt.",
   "Bỏ qua cảnh báo vì có thể sai.",
   "Quay lại, không tiếp tục vào trang."
  ],
  "correct": 2,
  "explanation": "Cảnh báo này dựa trên danh sách trang lừa đảo đã bị báo cáo."
 },
 {
  "id": "quiz-link-16",
  "lessonId": "link",
  "text": "Một trang web bán hàng có tên miền vừa tạo vài ngày, giá rẻ bất thường. Bạn nên làm gì?",
  "options": [
   "Chuyển khoản trước để giữ hàng.",
   "Cẩn trọng, kiểm tra đánh giá và chỉ thanh toán khi nhận hàng.",
   "Mua ngay vì giá rẻ."
  ],
  "correct": 1,
  "explanation": "Trang lừa đảo thường mới lập, sống ngắn và bỏ trốn sau khi thu tiền."
 },
 {
  "id": "quiz-link-17",
  "lessonId": "link",
  "text": "Có nên dùng Wi-Fi công cộng không mật khẩu để đăng nhập ngân hàng không?",
  "options": [
   "Nên vì miễn phí.",
   "Không nên, hãy dùng dữ liệu di động khi giao dịch.",
   "Không sao nếu trang có ổ khóa."
  ],
  "correct": 1,
  "explanation": "Wi-Fi công cộng có thể bị kẻ gian dựng giả để dẫn bạn tới trang giả."
 },
 {
  "id": "quiz-link-18",
  "lessonId": "link",
  "text": "Tin nhắn đến từ đầu số nước ngoài (như +63, +855) mời nhận thưởng. Bạn làm gì?",
  "options": [
   "Không trả lời, không bấm link và chặn số.",
   "Trả lời để nhận thưởng.",
   "Gọi lại để hỏi."
  ],
  "correct": 0,
  "explanation": "Số lạ từ nước ngoài thường gắn với lừa đảo và có thể tính cước cao."
 },
 {
  "id": "quiz-link-19",
  "lessonId": "link",
  "text": "Nhắc nhở quan trọng nhất về link trong tin nhắn là gì?",
  "options": [
   "Chỉ cần có ổ khóa là an toàn.",
   "Bấm link nào có tên thương hiệu là được.",
   "Không bấm link lạ, tự mở ứng dụng hoặc trang chính thức để kiểm tra."
  ],
  "correct": 2,
  "explanation": "Một thói quen đơn giản chặn được phần lớn chiêu lừa qua link."
 },
 {
  "id": "quiz-link-20",
  "lessonId": "link",
  "text": "Tin nhắn báo bạn còn điểm thưởng sắp hết hạn, bấm link để đổi quà. Bạn làm gì?",
  "options": [
   "Kiểm tra điểm thưởng trong ứng dụng chính thức, không bấm link.",
   "Nhập số thẻ để nhận quà.",
   "Bấm link đổi quà ngay."
  ],
  "correct": 0,
  "explanation": "Điểm thưởng sắp hết hạn là cái cớ tạo sự gấp gáp để dụ bấm link."
 },
 {
  "id": "quiz-shopping-01",
  "lessonId": "shopping",
  "text": "Người lạ báo bạn trúng thưởng gameshow truyền hình, yêu cầu gửi ảnh căn cước và số tài khoản. Bạn làm gì?",
  "options": [
   "Không gửi, kiểm tra thông tin trên trang chính thức của chương trình.",
   "Gửi ảnh căn cước nhưng che bớt.",
   "Gửi ngay để nhận thưởng."
  ],
  "correct": 0,
  "explanation": "Ảnh căn cước có thể bị dùng để mở tài khoản, vay tiền đứng tên bạn."
 },
 {
  "id": "quiz-shopping-02",
  "lessonId": "shopping",
  "text": "Shop yêu cầu bạn nộp \"phí bảo hiểm đơn hàng\" trước khi giao. Bạn nghĩ gì?",
  "options": [
   "Trả cho yên tâm.",
   "Phí bắt buộc theo quy định.",
   "Đây là khoản phí bịa đặt, không nên trả."
  ],
  "correct": 2,
  "explanation": "Kẻ gian bịa ra nhiều loại phí để rút thêm tiền."
 },
 {
  "id": "quiz-shopping-03",
  "lessonId": "shopping",
  "text": "Trang vé máy bay giả thường có dấu hiệu nào?",
  "options": [
   "Có thanh toán thẻ qua cổng chính thức.",
   "Tên miền lạ, chỉ nhận chuyển khoản cá nhân, hối thúc thanh toán trong vài phút.",
   "Tên miền đúng của hãng bay."
  ],
  "correct": 1,
  "explanation": "Hãng bay và đại lý chính thức đều có kênh thanh toán rõ ràng."
 },
 {
  "id": "quiz-shopping-04",
  "lessonId": "shopping",
  "text": "Bạn được mời \"săn vé 0 đồng\" qua group Zalo, cần chuyển phí dịch vụ trước. Bạn làm gì?",
  "options": [
   "Không chuyển, vé khuyến mãi thật chỉ bán trên kênh chính thức.",
   "Chuyển phí vì vé 0 đồng rất hời.",
   "Mời thêm bạn vào group."
  ],
  "correct": 0,
  "explanation": "Group săn vé giả thường thu phí rồi giải tán."
 },
 {
  "id": "quiz-shopping-05",
  "lessonId": "shopping",
  "text": "Người bán đồ cũ trên chợ mạng gửi link \"thanh toán đảm bảo\" để bạn nhập thẻ nhận tiền. Bạn làm gì?",
  "options": [
   "Không nhập, nhận tiền chỉ cần số tài khoản, không cần thông tin thẻ.",
   "Nhập thông tin thẻ để nhận tiền.",
   "Nhập OTP để xác nhận giao dịch."
  ],
  "correct": 0,
  "explanation": "Chiêu này nhắm vào người bán hàng, dụ nhập thẻ để rút tiền."
 },
 {
  "id": "quiz-shopping-06",
  "lessonId": "shopping",
  "text": "Khi đi du lịch, bạn nhận tin \"đặt phòng bị hủy, chuyển lại tiền để giữ phòng\". Bạn làm gì?",
  "options": [
   "Gọi lại số trong tin nhắn.",
   "Chuyển tiền ngay kẻo mất phòng.",
   "Liên hệ trực tiếp khách sạn hoặc ứng dụng đặt phòng để kiểm tra."
  ],
  "correct": 2,
  "explanation": "Kẻ gian có thể biết lịch đặt phòng của bạn qua thông tin bị lộ."
 },
 {
  "id": "quiz-shopping-07",
  "lessonId": "shopping",
  "text": "Livestream bán hàng cam kết \"mua 1 tặng 3\", yêu cầu chuyển khoản trước qua tài khoản cá nhân. Bạn nên làm gì?",
  "options": [
   "Chuyển cho người đang bình luận.",
   "Chuyển ngay vì đang livestream.",
   "Cẩn trọng, chỉ mua khi được thanh toán khi nhận hàng hoặc qua sàn."
  ],
  "correct": 2,
  "explanation": "Không khí livestream dễ khiến người mua vội vàng."
 },
 {
  "id": "quiz-shopping-08",
  "lessonId": "shopping",
  "text": "Bạn nhận quà \"trúng thưởng\" và bị yêu cầu mua thêm sản phẩm mới được nhận. Đây là gì?",
  "options": [
   "Cách nhận quà nhanh.",
   "Khuyến mãi bình thường.",
   "Bán hàng ép buộc hoặc lừa đảo, quà thật không kèm điều kiện mua thêm."
  ],
  "correct": 2,
  "explanation": "Chiêu này hay nhắm người lớn tuổi với sản phẩm giá cao."
 },
 {
  "id": "quiz-shopping-09",
  "lessonId": "shopping",
  "text": "Bạn nên lưu giữ gì khi mua hàng online?",
  "options": [
   "Không cần lưu gì.",
   "Ảnh trang sản phẩm, tin nhắn trao đổi và biên lai thanh toán.",
   "Chỉ lưu tên shop."
  ],
  "correct": 1,
  "explanation": "Bằng chứng giúp bạn khiếu nại và báo cáo khi bị lừa."
 },
 {
  "id": "quiz-shopping-10",
  "lessonId": "shopping",
  "text": "Tài khoản nhận tiền đứng tên cá nhân khác với tên shop. Bạn nên làm gì?",
  "options": [
   "Chuyển vào cả hai tài khoản.",
   "Hỏi rõ lý do và cân nhắc dừng giao dịch.",
   "Không sao, chuyển luôn."
  ],
  "correct": 1,
  "explanation": "Tài khoản thuê, mượn thường được dùng để nhận tiền lừa đảo."
 },
 {
  "id": "quiz-shopping-11",
  "lessonId": "shopping",
  "text": "Trước khi chuyển tiền cho shop lạ, bạn có thể làm gì để kiểm tra?",
  "options": [
   "Tra số tài khoản, số điện thoại trên Lá Chắn Số và các nhóm cảnh báo.",
   "Hỏi chính shop đó có uy tín không.",
   "Không cần kiểm tra."
  ],
  "correct": 0,
  "explanation": "Tài khoản đã bị nhiều người báo cáo là dấu hiệu nên dừng."
 },
 {
  "id": "quiz-shopping-12",
  "lessonId": "shopping",
  "text": "Bạn nhận cuộc gọi \"tổng đài khuyến mãi\" mời tham gia chương trình tri ân, bắt chuyển phí vận chuyển quà. Bạn làm gì?",
  "options": [
   "Cúp máy, không chuyển phí.",
   "Chuyển phí vì quà giá trị.",
   "Cho địa chỉ và số căn cước."
  ],
  "correct": 0,
  "explanation": "Quà thật nếu có thì doanh nghiệp tự chịu phí giao."
 },
 {
  "id": "quiz-shopping-13",
  "lessonId": "shopping",
  "text": "Visa du lịch được rao \"bao đậu, không cần chứng minh tài chính\", yêu cầu đặt cọc lớn. Bạn nghĩ gì?",
  "options": [
   "Đặt cọc ngay kẻo lỡ.",
   "Đáng ngờ, không ai có thể cam kết bao đậu visa.",
   "Dịch vụ uy tín vì cam kết chắc chắn."
  ],
  "correct": 1,
  "explanation": "Lời hứa chắc chắn trong thủ tục do cơ quan nước ngoài quyết định là dấu hiệu lừa đảo."
 },
 {
  "id": "quiz-shopping-14",
  "lessonId": "shopping",
  "text": "Đã chuyển tiền cho shop lừa đảo, bạn nên làm gì?",
  "options": [
   "Gọi ngân hàng yêu cầu hỗ trợ tra soát, lưu bằng chứng và trình báo công an.",
   "Chuyển thêm tiền để họ giao hàng.",
   "Im lặng vì xấu hổ."
  ],
  "correct": 0,
  "explanation": "Báo sớm giúp tăng khả năng phong tỏa tiền và cảnh báo người khác."
 },
 {
  "id": "quiz-shopping-15",
  "lessonId": "shopping",
  "text": "Người lạ mời bạn mua \"voucher du lịch\" giá rẻ để bán lại kiếm lời. Bạn nghĩ gì?",
  "options": [
   "Kiếm lời dễ dàng.",
   "Mua càng nhiều càng tốt.",
   "Có thể là lừa đảo, voucher giả hoặc mô hình đa cấp."
  ],
  "correct": 2,
  "explanation": "Lời hứa mua đi bán lại có lãi nhanh thường là bẫy."
 },
 {
  "id": "quiz-shopping-16",
  "lessonId": "shopping",
  "text": "Bạn thấy bình luận khen shop rất nhiều nhưng tài khoản bình luận đều mới lập, không có ảnh. Điều này cho thấy gì?",
  "options": [
   "Shop rất uy tín.",
   "Shop mới mở nên ít khách.",
   "Có thể là bình luận ảo, không đáng tin."
  ],
  "correct": 2,
  "explanation": "Kẻ gian dùng tài khoản ảo để tạo lòng tin giả."
 },
 {
  "id": "quiz-shopping-17",
  "lessonId": "shopping",
  "text": "Ở điểm du lịch, người lạ bán vé tham quan giá rẻ hơn quầy. Bạn làm gì?",
  "options": [
   "Chỉ mua vé tại quầy chính thức hoặc ứng dụng của khu du lịch.",
   "Mua nhiều vé để bán lại.",
   "Mua ngay cho rẻ."
  ],
  "correct": 0,
  "explanation": "Vé bán ngoài có thể là vé giả hoặc vé đã dùng."
 },
 {
  "id": "quiz-shopping-18",
  "lessonId": "shopping",
  "text": "Khi chọn mua hàng online, điều gì giúp bạn an toàn nhất?",
  "options": [
   "Chọn shop rẻ nhất.",
   "Mua trên sàn hoặc trang chính thức, thanh toán khi nhận hàng và kiểm tra trước khi trả tiền.",
   "Chuyển khoản trước để được ưu tiên giao."
  ],
  "correct": 1,
  "explanation": "Kênh chính thức có cơ chế bảo vệ người mua."
 },
 {
  "id": "quiz-shopping-19",
  "lessonId": "shopping",
  "text": "Điều quan trọng nhất cần nhớ về trúng thưởng là gì?",
  "options": [
   "Quà thật không bao giờ bắt bạn nộp tiền trước hay cung cấp OTP.",
   "Cứ cung cấp thông tin là được quà.",
   "Trúng thưởng thì nên nộp phí cho nhanh."
  ],
  "correct": 0,
  "explanation": "Chỉ cần nhớ một nguyên tắc: phải nộp tiền để nhận quà thì đó là lừa đảo."
 },
 {
  "id": "quiz-shopping-20",
  "lessonId": "shopping",
  "text": "Một người lạ nhắn mời nhận \"hoàn tiền mua hàng\" và hướng dẫn bạn bấm chuyển khoản theo từng bước. Bạn nghĩ gì?",
  "options": [
   "Đang bị dụ chuyển tiền, hoàn tiền thật không cần bạn thao tác chuyển khoản.",
   "Gửi OTP để họ làm giúp.",
   "Làm theo để nhận hoàn tiền."
  ],
  "correct": 0,
  "explanation": "Kẻ gian hướng dẫn từng bước để nạn nhân tự chuyển tiền mà không nhận ra."
 }
];
