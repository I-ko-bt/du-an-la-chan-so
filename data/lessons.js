/* Lá Chắn Số · Dữ liệu Học 1 phút (F04)
   6 bài theo 6 chủ đề, mỗi bài 20 câu hỏi. Mỗi lần học, trang lấy ngẫu nhiên 10 câu của bài đó
   và xáo cả thứ tự câu lẫn thứ tự đáp án. Trang Luyện quiz dùng chung 120 câu này cùng 120 câu trong data/quiz.js.
   "video": đường dẫn video 1 phút của bài (đặt file vào thư mục video/ đúng tên này), hoặc dán link YouTube.
   "poster": ảnh bìa video (không bắt buộc). "captions": phụ đề .vtt (không bắt buộc). "ai": true nếu video do AI tạo (hiện dòng ghi chú dưới video). "correct" là vị trí đáp án đúng trong "options" (đếm từ 0). */
window.LCS_DATA = window.LCS_DATA || {};
window.LCS_DATA.lessons = [
   {
      "id": "authority",
      "title": "Giả danh cơ quan, ngân hàng",
      "topic": "Cơ quan & ngân hàng",
      "icon": "shield",
      "category": "fake_authority",
      "estimated_seconds": 60,
      "video": "assets/video/bai-1-co-quan-ngan-hang.mp4",
      "poster": "",
      "ai": true,
      "situation": "Kẻ gian gọi điện, nhắn tin hoặc gọi video xưng là công an, viện kiểm sát, cơ quan thuế, điện lực hay nhân viên ngân hàng. Họ đọc đúng họ tên, số căn cước của bạn, dọa bạn liên quan vụ án hoặc tài khoản sắp bị khóa, rồi yêu cầu chuyển tiền, cài ứng dụng lạ hoặc đọc mã OTP.",
      "signals": [
         "Gây sợ hãi bằng vụ án, lệnh bắt, khóa tài khoản, cắt điện.",
         "Yêu cầu giữ bí mật, không được kể với người nhà.",
         "Đòi chuyển tiền vào \"tài khoản tạm giữ\", cài ứng dụng qua link hoặc đọc OTP."
      ],
      "action": "Cúp máy. Công an, tòa án không làm việc qua điện thoại hay yêu cầu chuyển tiền. Tự gọi số tổng đài in trên thẻ ngân hàng hoặc đến trực tiếp trụ sở để hỏi, và kể cho người thân.",
      "questions": [
         {
            "id": "authority-01",
            "lessonId": "authority",
            "text": "Người gọi xưng là công an, nói bạn liên quan đường dây rửa tiền và yêu cầu chuyển tiền vào tài khoản để \"chứng minh trong sạch\". Bạn nên làm gì?",
            "options": [
               "Cúp máy, không chuyển tiền và báo người thân hoặc công an nơi cư trú.",
               "Chuyển một ít tiền trước để thể hiện thiện chí.",
               "Làm theo vì họ đọc đúng số căn cước của mình."
            ],
            "correct": 0,
            "explanation": "Cơ quan công an không bao giờ yêu cầu người dân chuyển tiền để xác minh. Kẻ gian có thể mua được thông tin cá nhân bị lộ."
         },
         {
            "id": "authority-02",
            "lessonId": "authority",
            "text": "\"Tài khoản tạm giữ\" mà người tự xưng là cán bộ điều tra yêu cầu bạn chuyển tiền vào là gì?",
            "options": [
               "Là tài khoản an toàn do ngân hàng bảo lãnh.",
               "Là tài khoản của kẻ lừa đảo, không có quy định nào như vậy.",
               "Là tài khoản của Kho bạc Nhà nước."
            ],
            "correct": 1,
            "explanation": "Không có thủ tục nào bắt người dân gửi tiền vào \"tài khoản tạm giữ\" theo yêu cầu qua điện thoại."
         },
         {
            "id": "authority-03",
            "lessonId": "authority",
            "text": "Người gọi video mặc sắc phục công an, cho xem \"lệnh bắt\" có dấu đỏ. Điều này chứng tỏ gì?",
            "options": [
               "Phải làm theo ngay để tránh bị bắt.",
               "Chắc chắn là công an thật vì có giấy tờ.",
               "Chưa chứng tỏ gì, hình ảnh và giấy tờ có thể làm giả dễ dàng."
            ],
            "correct": 2,
            "explanation": "Trang phục, phòng làm việc và giấy tờ trong cuộc gọi video đều có thể dàn dựng. Công an không gửi lệnh bắt qua mạng."
         },
         {
            "id": "authority-04",
            "lessonId": "authority",
            "text": "Nhân viên \"ngân hàng\" gọi báo thẻ của bạn bị trừ tiền bất thường và hỏi mã OTP vừa gửi để hủy giao dịch. Bạn làm gì?",
            "options": [
               "Không đọc OTP, cúp máy và gọi số tổng đài in trên thẻ để kiểm tra.",
               "Đọc OTP vì họ biết 4 số cuối của thẻ.",
               "Đọc một nửa mã OTP cho an toàn."
            ],
            "correct": 0,
            "explanation": "Mã OTP dùng để xác nhận giao dịch của chính bạn. Ngân hàng không bao giờ hỏi OTP qua điện thoại."
         },
         {
            "id": "authority-05",
            "lessonId": "authority",
            "text": "Người xưng nhân viên điện lực gọi báo nợ tiền điện, sẽ cắt điện trong 2 giờ, yêu cầu kết bạn Zalo để \"xử lý\". Cách đúng là gì?",
            "options": [
               "Chuyển khoản ngay vào số tài khoản họ gửi.",
               "Tự kiểm tra hóa đơn trên ứng dụng hoặc tổng đài chính thức của điện lực.",
               "Kết bạn Zalo để được hướng dẫn nhanh."
            ],
            "correct": 1,
            "explanation": "Điện lực thông báo qua kênh chính thức, không yêu cầu kết bạn Zalo hay cài ứng dụng lạ để thanh toán."
         },
         {
            "id": "authority-06",
            "lessonId": "authority",
            "text": "Kẻ gian dặn \"đây là bí mật điều tra, không được kể cho ai kể cả vợ con\". Vì sao họ làm vậy?",
            "options": [
               "Vì quy định điều tra bắt buộc như vậy.",
               "Để bạn không có ai can ngăn và dễ bị thao túng.",
               "Để bảo vệ an toàn cho gia đình bạn."
            ],
            "correct": 1,
            "explanation": "Cô lập nạn nhân là chiêu quen thuộc. Hãy luôn hỏi người thân trước khi làm theo yêu cầu chuyển tiền."
         },
         {
            "id": "authority-07",
            "lessonId": "authority",
            "text": "Bạn nhận cuộc gọi báo \"cơ quan thuế\" cần cập nhật mã số thuế, yêu cầu cài ứng dụng qua đường link gửi trong tin nhắn. Rủi ro lớn nhất là gì?",
            "options": [
               "Ứng dụng lạ có thể chiếm quyền điều khiển điện thoại và lấy tiền trong tài khoản.",
               "Điện thoại sẽ chạy chậm hơn một chút.",
               "Không có rủi ro nếu ứng dụng có logo cơ quan thuế."
            ],
            "correct": 0,
            "explanation": "Ứng dụng cài ngoài kho chính thức có thể đọc tin nhắn OTP và điều khiển máy từ xa."
         },
         {
            "id": "authority-08",
            "lessonId": "authority",
            "text": "Ứng dụng ngân hàng chính thức nên được cài từ đâu?",
            "options": [
               "Từ App Store hoặc Google Play, tìm đúng tên nhà phát hành của ngân hàng.",
               "Từ file .apk do người quen chia sẻ.",
               "Từ đường link nhân viên gửi qua Zalo."
            ],
            "correct": 0,
            "explanation": "Chỉ cài ứng dụng ngân hàng từ kho ứng dụng chính thức, không cài theo link hay file gửi qua tin nhắn."
         },
         {
            "id": "authority-09",
            "lessonId": "authority",
            "text": "Người gọi nói bạn có bưu phẩm chứa giấy tờ giả bị hải quan giữ, rồi \"chuyển máy\" sang người xưng công an. Đây là dấu hiệu gì?",
            "options": [
               "Kịch bản lừa đảo nối máy để tạo cảm giác thật.",
               "Quy trình phối hợp bình thường giữa các cơ quan.",
               "Bưu điện đang hỗ trợ bạn giải quyết."
            ],
            "correct": 0,
            "explanation": "Kẻ gian thường đóng nhiều vai và \"chuyển máy\" để tăng độ tin cậy. Hãy cúp máy và tự liên hệ cơ quan liên quan."
         },
         {
            "id": "authority-10",
            "lessonId": "authority",
            "text": "Bạn được yêu cầu ra ngân hàng mở tài khoản mới và đưa thông tin đăng nhập cho \"cán bộ\" để \"phong tỏa tạm thời\". Bạn nên làm gì?",
            "options": [
               "Từ chối và báo ngay cho nhân viên ngân hàng tại quầy hoặc công an.",
               "Làm theo vì đó là tài khoản mới, không có tiền.",
               "Chỉ đưa mật khẩu, không đưa OTP."
            ],
            "correct": 0,
            "explanation": "Ai có thông tin đăng nhập là có thể dùng tài khoản đó để nhận và rút tiền lừa đảo, kéo bạn vào rắc rối pháp lý."
         },
         {
            "id": "authority-11",
            "lessonId": "authority",
            "text": "Tin nhắn hiển thị tên ngân hàng (brandname) nằm chung luồng với tin nhắn thật nhưng chứa link lạ. Có tin được không?",
            "options": [
               "Không, tên người gửi có thể bị giả mạo bằng trạm phát sóng giả.",
               "Có, nếu link có chữ tên ngân hàng.",
               "Có, vì nằm chung luồng tin với ngân hàng."
            ],
            "correct": 0,
            "explanation": "Kẻ gian có thể phát tin nhắn giả tên ngân hàng. Ngân hàng không gửi link yêu cầu đăng nhập hay nhập OTP."
         },
         {
            "id": "authority-12",
            "lessonId": "authority",
            "text": "Người xưng viện kiểm sát gửi \"giấy triệu tập\" qua Zalo và yêu cầu làm việc online ngay. Phản ứng đúng là gì?",
            "options": [
               "Mở camera làm việc ngay để khỏi bị bắt.",
               "Gửi ảnh căn cước hai mặt để xác minh.",
               "Không làm việc online, đến trực tiếp trụ sở cơ quan đó nếu thật sự có giấy mời."
            ],
            "correct": 2,
            "explanation": "Giấy mời, triệu tập thật được gửi theo đường công văn và làm việc trực tiếp tại trụ sở."
         },
         {
            "id": "authority-13",
            "lessonId": "authority",
            "text": "Kẻ gian biết tên, ngày sinh, địa chỉ của bạn. Điều đó có nghĩa họ là người của cơ quan nhà nước?",
            "options": [
               "Không, thông tin cá nhân bị lộ có thể mua bán trên mạng.",
               "Có, chỉ cơ quan nhà nước mới có thông tin đó.",
               "Có, nếu họ biết cả số điện thoại người thân."
            ],
            "correct": 0,
            "explanation": "Dữ liệu cá nhân bị rò rỉ khá phổ biến. Biết thông tin của bạn không chứng minh được danh tính người gọi."
         },
         {
            "id": "authority-14",
            "lessonId": "authority",
            "text": "Người gọi tự xưng công an phường yêu cầu bạn cài lại VNeID qua đường link họ gửi để \"định danh mức 2\". Cách xử lý?",
            "options": [
               "Gửi mã OTP để họ cài hộ.",
               "Bấm link vì công an phường gọi.",
               "Không bấm link; VNeID chỉ cài từ kho ứng dụng và làm định danh tại công an phường."
            ],
            "correct": 2,
            "explanation": "Ứng dụng VNeID chính thức chỉ có trên App Store, Google Play. Công an không gửi link cài đặt qua tin nhắn."
         },
         {
            "id": "authority-15",
            "lessonId": "authority",
            "text": "Mẹ bạn đang nghe điện thoại, run rẩy nói \"công an bảo mẹ phải chuyển tiền\". Bạn nên làm gì trước tiên?",
            "options": [
               "Để mẹ tiếp tục nghe cho xong.",
               "Bảo mẹ cúp máy, ngồi cùng mẹ bình tĩnh và giải thích đây là lừa đảo.",
               "Giúp mẹ chuyển tiền cho nhanh."
            ],
            "correct": 1,
            "explanation": "Người lớn tuổi dễ bị dọa. Cắt cuộc gọi và trấn an là bước quan trọng nhất."
         },
         {
            "id": "authority-16",
            "lessonId": "authority",
            "text": "Từ năm 2024, giao dịch chuyển tiền lớn qua ứng dụng ngân hàng thường phải xác thực khuôn mặt. Kẻ gian có thể làm gì để vượt qua?",
            "options": [
               "Chỉ cần biết số tài khoản của bạn.",
               "Không làm gì được nên bạn hoàn toàn an toàn.",
               "Lừa bạn tự quét khuôn mặt hoặc gửi video khuôn mặt cho họ."
            ],
            "correct": 2,
            "explanation": "Đừng quay video khuôn mặt hay xác thực sinh trắc học theo yêu cầu của người lạ."
         },
         {
            "id": "authority-17",
            "lessonId": "authority",
            "text": "Số máy gọi đến hiển thị đầu +84 hoặc số cố định giống trụ sở công an. Điều này chứng minh gì?",
            "options": [
               "Là số khẩn cấp nên phải làm theo.",
               "Không chứng minh được gì, số hiển thị có thể bị giả.",
               "Chắc chắn là cuộc gọi chính thức."
            ],
            "correct": 1,
            "explanation": "Kẻ gian dùng dịch vụ giả số hiển thị. Hãy tự gọi lại số chính thức bạn tìm được."
         },
         {
            "id": "authority-18",
            "lessonId": "authority",
            "text": "Bạn lỡ cung cấp OTP cho người xưng nhân viên ngân hàng. Việc cần làm ngay là gì?",
            "options": [
               "Gọi lại người đó nhờ hủy giao dịch.",
               "Chờ xem có bị trừ tiền không rồi mới báo.",
               "Gọi ngay tổng đài ngân hàng để khóa tài khoản, thẻ và đổi mật khẩu."
            ],
            "correct": 2,
            "explanation": "Báo ngân hàng càng sớm thì càng có cơ hội chặn giao dịch."
         },
         {
            "id": "authority-19",
            "lessonId": "authority",
            "text": "\"Cán bộ\" nói tài khoản của bạn bị dùng trong vụ án, cần gửi toàn bộ số dư để \"kiểm tra nguồn tiền\" rồi sẽ hoàn lại. Đây là gì?",
            "options": [
               "Biện pháp bảo vệ tài khoản.",
               "Thủ tục kiểm tra thông thường.",
               "Lừa đảo chiếm đoạt tài sản."
            ],
            "correct": 2,
            "explanation": "Không cơ quan nào yêu cầu người dân chuyển hết tiền để kiểm tra rồi hoàn lại."
         },
         {
            "id": "authority-20",
            "lessonId": "authority",
            "text": "Cách tốt nhất để xác minh một cuộc gọi tự xưng là cơ quan chức năng là gì?",
            "options": [
               "Hỏi lại tên và cấp bậc của người gọi.",
               "Yêu cầu họ gửi ảnh thẻ ngành.",
               "Cúp máy rồi tự gọi số trực đường dây nóng chính thức hoặc đến trụ sở."
            ],
            "correct": 2,
            "explanation": "Tên, cấp bậc, ảnh thẻ ngành đều có thể bịa. Hãy chủ động liên hệ qua kênh bạn tự tìm."
         }
      ]
   },
   {
      "id": "job",
      "title": "Việc nhẹ, CTV online",
      "topic": "Việc làm online",
      "icon": "briefcase",
      "category": "fake_job",
      "estimated_seconds": 60,
      "video": "assets/video/bai-2-viec-nhe-ctv.mp4",
      "poster": "",
      "ai": true,
      "situation": "Bạn được mời làm cộng tác viên online: thả tim, đánh giá sản phẩm, chốt đơn, làm nhiệm vụ trên nhóm Telegram. Vài nhiệm vụ đầu được trả tiền thật, sau đó bị yêu cầu nạp tiền ngày càng lớn để \"hoàn thành chuỗi\" mới được rút.",
      "signals": [
         "Lương cao, việc đơn giản, không cần kinh nghiệm.",
         "Phải nạp tiền, đóng phí hoặc mua hàng trước mới được làm.",
         "Báo \"sai thao tác\", \"chưa đủ nhiệm vụ\" để giữ tiền và đòi nạp thêm."
      ],
      "action": "Không nạp tiền để nhận việc. Dừng lại ngay khi bị đòi nạp thêm, đừng cố \"gỡ\". Lưu bằng chứng và báo cáo cho cơ quan chức năng.",
      "questions": [
         {
            "id": "job-01",
            "lessonId": "job",
            "text": "Tin tuyển dụng: \"Làm tại nhà 300-800 nghìn/ngày, chỉ cần điện thoại, không cần kinh nghiệm\". Dấu hiệu đáng ngờ nhất là gì?",
            "options": [
               "Có ghi rõ mức lương.",
               "Làm việc bằng điện thoại.",
               "Thu nhập cao bất thường cho công việc quá đơn giản."
            ],
            "correct": 2,
            "explanation": "Lời hứa thu nhập cao, việc dễ là mồi nhử phổ biến nhất của lừa đảo việc làm."
         },
         {
            "id": "job-02",
            "lessonId": "job",
            "text": "Bạn làm 3 nhiệm vụ thả tim đầu tiên và được trả 150 nghìn thật. Vì sao kẻ gian lại trả tiền?",
            "options": [
               "Để tạo lòng tin trước khi dụ bạn nạp số tiền lớn hơn.",
               "Vì đây là công việc thật.",
               "Vì họ muốn giữ chân nhân viên giỏi."
            ],
            "correct": 0,
            "explanation": "Trả thưởng nhỏ ban đầu là bước \"mồi\" trong lừa đảo làm nhiệm vụ."
         },
         {
            "id": "job-03",
            "lessonId": "job",
            "text": "Nhóm Telegram yêu cầu nạp 2 triệu để nhận \"nhiệm vụ VIP\" hoa hồng 30%. Bạn nên làm gì?",
            "options": [
               "Nạp thử một lần cho biết.",
               "Rủ thêm bạn bè để được thưởng giới thiệu.",
               "Không nạp, rời nhóm và cảnh báo người quen."
            ],
            "correct": 2,
            "explanation": "Công việc thật không bắt người làm nạp tiền trước."
         },
         {
            "id": "job-04",
            "lessonId": "job",
            "text": "Bạn đã nạp 5 triệu và bị báo \"thao tác sai, phải nạp thêm 10 triệu để rút toàn bộ\". Lựa chọn đúng?",
            "options": [
               "Vay mượn để nạp cho đủ.",
               "Dừng lại, không nạp thêm, lưu bằng chứng và trình báo công an.",
               "Nạp thêm để lấy lại tiền đã mất."
            ],
            "correct": 1,
            "explanation": "Nạp thêm chỉ làm thiệt hại lớn hơn. Kẻ gian sẽ tiếp tục bịa lý do giữ tiền."
         },
         {
            "id": "job-05",
            "lessonId": "job",
            "text": "Công ty tuyển dụng yêu cầu đóng 500 nghìn \"phí đồng phục, tài liệu\" trước khi nhận việc online. Bạn nghĩ sao?",
            "options": [
               "Đáng ngờ, nơi tuyển dụng nghiêm túc không thu phí người xin việc như vậy.",
               "Bình thường, công ty nào cũng thu.",
               "Chấp nhận được nếu số tiền nhỏ."
            ],
            "correct": 0,
            "explanation": "Thu phí trước khi nhận việc là dấu hiệu lừa đảo thường gặp."
         },
         {
            "id": "job-06",
            "lessonId": "job",
            "text": "Người tuyển dụng chỉ liên lạc qua Telegram, không có địa chỉ văn phòng, không có hợp đồng. Bạn nên?",
            "options": [
               "Tin tưởng vì họ trả lời nhanh.",
               "Gửi ảnh căn cước để được duyệt hồ sơ.",
               "Kiểm tra tên doanh nghiệp, địa chỉ, mã số thuế trước; thiếu rõ ràng thì từ chối."
            ],
            "correct": 2,
            "explanation": "Doanh nghiệp thật có thông tin pháp lý tra cứu được."
         },
         {
            "id": "job-07",
            "lessonId": "job",
            "text": "Kẻ gian yêu cầu bạn gửi ảnh căn cước hai mặt và ảnh chân dung để \"đăng ký cộng tác viên\". Rủi ro là gì?",
            "options": [
               "Thông tin có thể bị dùng mở tài khoản, vay tiền đứng tên bạn.",
               "Chỉ để in thẻ nhân viên.",
               "Không có rủi ro gì."
            ],
            "correct": 0,
            "explanation": "Hạn chế gửi giấy tờ tùy thân cho người không xác minh được."
         },
         {
            "id": "job-08",
            "lessonId": "job",
            "text": "Lời mời \"chốt đơn ảo cho sàn thương mại điện tử, mua trước hoàn tiền sau kèm hoa hồng\". Đây là?",
            "options": [
               "Công việc hợp pháp của sàn.",
               "Thủ đoạn lừa nạp tiền mua đơn rồi chiếm đoạt.",
               "Chương trình hoàn tiền chính thức."
            ],
            "correct": 1,
            "explanation": "Sàn thương mại điện tử không thuê người \"chốt đơn ảo\"."
         },
         {
            "id": "job-09",
            "lessonId": "job",
            "text": "Học sinh lớp 11 bị rủ \"làm nhiệm vụ online kiếm tiền tiêu vặt\". Phụ huynh nên dặn con điều gì?",
            "options": [
               "Dùng tài khoản của bố mẹ để nạp.",
               "Thử làm cho biết.",
               "Không nạp tiền, không đưa thông tin tài khoản, có lời mời là hỏi bố mẹ."
            ],
            "correct": 2,
            "explanation": "Học sinh là nhóm dễ bị nhắm tới. Trao đổi thẳng thắn giúp con nhận biết."
         },
         {
            "id": "job-10",
            "lessonId": "job",
            "text": "Kẻ gian thuê bạn cho mượn tài khoản ngân hàng, trả 1 triệu mỗi tháng. Bạn có nên đồng ý?",
            "options": [
               "Có, vì không mất gì.",
               "Không, tài khoản có thể bị dùng nhận tiền lừa đảo và bạn phải chịu trách nhiệm.",
               "Có, nếu chỉ cho mượn một tháng."
            ],
            "correct": 1,
            "explanation": "Cho thuê, mua bán tài khoản ngân hàng là vi phạm pháp luật."
         },
         {
            "id": "job-11",
            "lessonId": "job",
            "text": "Tin nhắn: \"Chúc mừng hồ sơ của bạn đã trúng tuyển, nhấn link để nhận việc\". Bạn chưa từng nộp hồ sơ. Bạn làm gì?",
            "options": [
               "Bỏ qua, không bấm link.",
               "Trả lời để hỏi lương.",
               "Bấm link xem công việc gì."
            ],
            "correct": 0,
            "explanation": "Không có chuyện trúng tuyển khi chưa ứng tuyển."
         },
         {
            "id": "job-12",
            "lessonId": "job",
            "text": "Bạn được yêu cầu cài ứng dụng \"quản lý nhiệm vụ\" qua link tải file .apk. Bạn nên?",
            "options": [
               "Cài rồi gỡ sau khi nhận tiền.",
               "Cài vì công ty yêu cầu.",
               "Không cài vì có thể chứa mã độc chiếm quyền điện thoại."
            ],
            "correct": 2,
            "explanation": "Ứng dụng ngoài kho chính thức có thể đánh cắp OTP và dữ liệu."
         },
         {
            "id": "job-13",
            "lessonId": "job",
            "text": "Trong nhóm làm nhiệm vụ có nhiều người khoe đã rút được tiền. Điều đó có đáng tin?",
            "options": [
               "Có, nhiều người cùng xác nhận.",
               "Có, vì họ gửi ảnh chuyển khoản.",
               "Không, họ thường là tài khoản ảo do kẻ gian dựng lên."
            ],
            "correct": 2,
            "explanation": "\"Chim mồi\" và ảnh chụp chuyển khoản giả được dùng để tạo niềm tin."
         },
         {
            "id": "job-14",
            "lessonId": "job",
            "text": "Lời mời làm \"cộng tác viên dịch tài liệu\", trước tiên phải mua bộ từ điển 1,2 triệu của công ty. Đây là?",
            "options": [
               "Dấu hiệu lừa đảo bán hàng núp bóng tuyển dụng.",
               "Đầu tư hợp lý cho công việc.",
               "Quy định chung của ngành dịch thuật."
            ],
            "correct": 0,
            "explanation": "Việc làm thật không bắt mua sản phẩm của chính nhà tuyển dụng."
         },
         {
            "id": "job-15",
            "lessonId": "job",
            "text": "Đâu là cách kiểm tra một lời mời làm việc online?",
            "options": [
               "Hỏi chính người tuyển dụng có lừa không.",
               "Tìm tên công ty trên trang tra cứu doanh nghiệp và xem có cảnh báo lừa đảo không.",
               "Xem trang Facebook của họ có nhiều lượt thích không."
            ],
            "correct": 1,
            "explanation": "Lượt thích, đánh giá có thể mua được. Hãy tra cứu từ nguồn độc lập."
         },
         {
            "id": "job-16",
            "lessonId": "job",
            "text": "Người \"chăm sóc khách hàng\" nói tiền bạn đã nạp bị \"đóng băng\", cần nộp phí mở khóa 20%. Bạn làm gì?",
            "options": [
               "Thương lượng giảm phí.",
               "Không nộp, dừng liên lạc và trình báo.",
               "Nộp phí để lấy lại tiền."
            ],
            "correct": 1,
            "explanation": "Mọi khoản \"phí mở khóa\", \"thuế rút tiền\" đều là chiêu moi thêm tiền."
         },
         {
            "id": "job-17",
            "lessonId": "job",
            "text": "Lời mời xuất khẩu lao động thu \"phí hồ sơ\" 15 triệu qua tài khoản cá nhân, hẹn bay sau 2 tháng. Bạn nên?",
            "options": [
               "Nộp ngay để giữ suất.",
               "Nộp một nửa trước cho chắc.",
               "Kiểm tra doanh nghiệp có giấy phép đưa người lao động đi làm việc ở nước ngoài không."
            ],
            "correct": 2,
            "explanation": "Chỉ doanh nghiệp được cấp phép mới được tuyển lao động đi nước ngoài, và phí phải có hợp đồng, hóa đơn."
         },
         {
            "id": "job-18",
            "lessonId": "job",
            "text": "Kẻ gian dùng tên một công ty lớn có thật để tuyển cộng tác viên. Bạn kiểm chứng thế nào?",
            "options": [
               "Liên hệ công ty qua website, tổng đài chính thức để hỏi tin tuyển dụng.",
               "Tin vì tên công ty nổi tiếng.",
               "Xem logo trong tin nhắn có đúng không."
            ],
            "correct": 0,
            "explanation": "Tên và logo doanh nghiệp rất dễ bị mạo danh."
         },
         {
            "id": "job-19",
            "lessonId": "job",
            "text": "Bạn bị lừa nạp tiền làm nhiệm vụ. Thông tin nào nên lưu lại để trình báo?",
            "options": [
               "Ảnh chụp tin nhắn, tên tài khoản, số tài khoản nhận tiền, biên lai chuyển khoản.",
               "Không cần lưu gì, cứ xóa đi cho nhẹ đầu.",
               "Chỉ cần nhớ tên nhóm chat."
            ],
            "correct": 0,
            "explanation": "Bằng chứng đầy đủ giúp cơ quan chức năng và ngân hàng xử lý nhanh hơn."
         },
         {
            "id": "job-20",
            "lessonId": "job",
            "text": "Câu nào mô tả đúng nhất lừa đảo \"việc nhẹ lương cao\"?",
            "options": [
               "Chỉ nguy hiểm với người lớn tuổi.",
               "Kẻ gian không cần bạn làm việc, họ cần tiền bạn nạp vào.",
               "Đây là việc thật nhưng trả lương chậm."
            ],
            "correct": 1,
            "explanation": "Mục tiêu của kẻ gian là tiền nạp, \"nhiệm vụ\" chỉ là vỏ bọc."
         }
      ]
   },
   {
      "id": "finance",
      "title": "Lừa tài chính, tình cảm",
      "topic": "Đầu tư & tình cảm",
      "icon": "chart",
      "category": "investment",
      "estimated_seconds": 60,
      "video": "assets/video/bai-3-tai-chinh-tinh-cam.mp4",
      "poster": "",
      "ai": true,
      "situation": "Người lạ làm quen qua mạng, trò chuyện thân mật nhiều tuần, rồi rủ bạn đầu tư vàng, chứng khoán, tiền ảo trên một sàn \"nội bộ\" lãi rất cao. Hoặc họ hứa gửi quà, xin tiền chữa bệnh, vé máy bay. Lãi trên màn hình tăng nhưng khi rút thì bị đòi thuế, phí.",
      "signals": [
         "Cam kết lợi nhuận cao, chắc chắn, \"không thể lỗ\".",
         "Người quen qua mạng chưa từng gặp mặt nhưng nhanh chóng thân mật, xin tiền.",
         "Rút tiền phải nộp thêm thuế, phí, \"phí xác minh\"."
      ],
      "action": "Không chuyển tiền cho người chỉ quen qua mạng. Không đầu tư vào sàn, ứng dụng không được cấp phép. Hỏi người thân và người có chuyên môn trước mọi khoản đầu tư.",
      "questions": [
         {
            "id": "finance-01",
            "lessonId": "finance",
            "text": "\"Chuyên gia chứng khoán\" trên Zalo cam kết lãi 30%/tháng, không thể lỗ. Bạn nghĩ sao?",
            "options": [
               "An toàn nếu chuyên gia có nhiều người theo dõi.",
               "Không có khoản đầu tư hợp pháp nào cam kết lãi cao chắc chắn như vậy.",
               "Nên đầu tư sớm khi còn cơ hội."
            ],
            "correct": 1,
            "explanation": "Lợi nhuận càng cao, rủi ro càng lớn. Cam kết \"không lỗ\" là dấu hiệu lừa đảo."
         },
         {
            "id": "finance-02",
            "lessonId": "finance",
            "text": "Lãi trên ứng dụng đầu tư tăng đều mỗi ngày nhưng khi rút lại bị đòi nộp 20% \"thuế thu nhập\" trước. Bạn nên?",
            "options": [
               "Nộp thuế để rút được tiền.",
               "Không nộp, đây là chiêu moi thêm tiền; dừng lại và trình báo.",
               "Nạp thêm cho đủ hạn mức rút."
            ],
            "correct": 1,
            "explanation": "Thuế thật không thu bằng cách bắt bạn chuyển tiền vào tài khoản cá nhân trước khi rút."
         },
         {
            "id": "finance-03",
            "lessonId": "finance",
            "text": "Người quen trên mạng 3 tuần, chưa gặp mặt, nói yêu bạn và nhờ chuyển 20 triệu đóng phí nhận quà gửi từ nước ngoài. Bạn làm gì?",
            "options": [
               "Chuyển một nửa trước.",
               "Chuyển vì người đó đã gửi ảnh món quà.",
               "Không chuyển, đây là dấu hiệu lừa đảo tình cảm."
            ],
            "correct": 2,
            "explanation": "Quà \"kẹt hải quan\" cần nộp phí là kịch bản lừa đảo tình cảm quen thuộc."
         },
         {
            "id": "finance-04",
            "lessonId": "finance",
            "text": "Làm sao kiểm tra một sàn đầu tư có hợp pháp không?",
            "options": [
               "Tra cứu danh sách tổ chức được cấp phép của Ủy ban Chứng khoán hoặc Ngân hàng Nhà nước.",
               "Hỏi người hướng dẫn trong nhóm.",
               "Xem giao diện có chuyên nghiệp không."
            ],
            "correct": 0,
            "explanation": "Giao diện đẹp và lời người trong nhóm không thay được việc kiểm tra giấy phép."
         },
         {
            "id": "finance-05",
            "lessonId": "finance",
            "text": "Bạn được kéo vào nhóm có hàng trăm thành viên liên tục khoe lãi. Đâu là khả năng cao nhất?",
            "options": [
               "Phần lớn là tài khoản ảo do kẻ gian điều khiển.",
               "Nhóm được ngân hàng bảo trợ.",
               "Mọi người đều thật sự có lãi."
            ],
            "correct": 0,
            "explanation": "Nhóm \"chim mồi\" tạo cảm giác ai cũng đang kiếm được tiền."
         },
         {
            "id": "finance-06",
            "lessonId": "finance",
            "text": "Người yêu qua mạng nói đang làm việc ở nước ngoài, cần tiền gấp vì bị tạm giữ hộ chiếu. Phản ứng đúng?",
            "options": [
               "Không chuyển tiền; đề nghị gọi video trực tiếp và hỏi người thân tư vấn.",
               "Chuyển ngay vì họ đang gặp nạn.",
               "Vay tiền để giúp."
            ],
            "correct": 0,
            "explanation": "Hoàn cảnh khẩn cấp ở nước ngoài là cái cớ phổ biến để xin tiền."
         },
         {
            "id": "finance-07",
            "lessonId": "finance",
            "text": "Ứng dụng đầu tư tiền ảo chỉ cài được qua link, không có trên kho ứng dụng. Điều đó nói lên gì?",
            "options": [
               "Không ảnh hưởng gì.",
               "Ứng dụng độc quyền nên tốt hơn.",
               "Rủi ro rất cao, có thể là ứng dụng giả do kẻ gian kiểm soát."
            ],
            "correct": 2,
            "explanation": "Ứng dụng giả cho phép kẻ gian tùy ý điều chỉnh số dư."
         },
         {
            "id": "finance-08",
            "lessonId": "finance",
            "text": "Một người lạ \"nhắn nhầm\" rồi làm quen, sau đó khoe thu nhập từ đầu tư vàng và rủ bạn tham gia. Đây là?",
            "options": [
               "Kịch bản làm quen để dẫn dắt vào lừa đảo đầu tư.",
               "Cơ hội kết bạn bình thường.",
               "Một sự tình cờ may mắn."
            ],
            "correct": 0,
            "explanation": "\"Nhắn nhầm\" là cách mở đầu quen thuộc của lừa đảo tình cảm - đầu tư."
         },
         {
            "id": "finance-09",
            "lessonId": "finance",
            "text": "Bạn đã mất 50 triệu vào sàn lừa đảo. Có người nhắn \"dịch vụ lấy lại tiền bị lừa, phí 5 triệu\". Bạn nên?",
            "options": [
               "Không tin, đây thường là lừa đảo lần hai; hãy trình báo công an.",
               "Thuê ngay để lấy lại tiền.",
               "Trả trước một nửa phí."
            ],
            "correct": 0,
            "explanation": "Không có dịch vụ thu phí nào lấy lại được tiền bị lừa. Chỉ cơ quan chức năng mới xử lý."
         },
         {
            "id": "finance-10",
            "lessonId": "finance",
            "text": "Mô hình \"góp vốn nhận lãi hằng ngày, giới thiệu người mới được thưởng\" thường là gì?",
            "options": [
               "Quỹ đầu tư an toàn.",
               "Kinh doanh hợp pháp.",
               "Mô hình Ponzi, lấy tiền người sau trả cho người trước rồi sụp đổ."
            ],
            "correct": 2,
            "explanation": "Khi không còn người mới, mô hình sụp và đa số mất tiền."
         },
         {
            "id": "finance-11",
            "lessonId": "finance",
            "text": "Người hướng dẫn đầu tư nói \"cơ hội cuối cùng, nạp trong 30 phút sẽ x2 tài khoản\". Bạn nên?",
            "options": [
               "Không nạp, hối thúc là dấu hiệu lừa đảo.",
               "Nạp nhanh kẻo lỡ.",
               "Nạp số tiền nhỏ cho chắc."
            ],
            "correct": 0,
            "explanation": "Kẻ gian tạo áp lực thời gian để bạn không kịp suy nghĩ."
         },
         {
            "id": "finance-12",
            "lessonId": "finance",
            "text": "Người quen trên mạng gửi ảnh, video rất đẹp nhưng luôn từ chối gọi video. Bạn nên nghĩ gì?",
            "options": [
               "Họ chỉ ngại thôi.",
               "Có thể là tài khoản dùng ảnh người khác để lừa đảo.",
               "Mạng ở nước ngoài yếu nên không gọi được."
            ],
            "correct": 1,
            "explanation": "Từ chối gọi video là dấu hiệu tài khoản giả. Có thể tìm ngược ảnh để kiểm tra."
         },
         {
            "id": "finance-13",
            "lessonId": "finance",
            "text": "Cách nào giúp kiểm tra ảnh đại diện của người lạ có phải ảnh lấy trên mạng?",
            "options": [
               "Dùng công cụ tìm kiếm bằng hình ảnh.",
               "Xem ảnh có đẹp không.",
               "Hỏi họ có phải ảnh thật không."
            ],
            "correct": 0,
            "explanation": "Tìm kiếm ngược ảnh thường phát hiện ảnh bị lấy từ người khác."
         },
         {
            "id": "finance-14",
            "lessonId": "finance",
            "text": "Ông bà được người lạ mời đầu tư \"dự án nhà nước\" lãi 5%/tuần, ký giấy viết tay. Bạn nên?",
            "options": [
               "Khuyên ông bà không góp tiền và cùng kiểm tra dự án qua kênh chính thức.",
               "Góp cùng cho vui.",
               "Để ông bà tự quyết."
            ],
            "correct": 0,
            "explanation": "Người lớn tuổi có tiền tiết kiệm thường bị nhắm đến bằng các \"dự án\" lãi cao."
         },
         {
            "id": "finance-15",
            "lessonId": "finance",
            "text": "Kẻ gian đòi nạp thêm tiền để \"nâng cấp tài khoản VIP\" mới cho rút gốc. Bạn hiểu gì?",
            "options": [
               "VIP được bảo hiểm tiền gốc.",
               "Nâng cấp là cách duy nhất lấy lại tiền.",
               "Tiền gốc gần như không rút được; nạp thêm chỉ mất thêm."
            ],
            "correct": 2,
            "explanation": "Mọi lý do để nạp thêm trước khi rút đều là chiêu lừa."
         },
         {
            "id": "finance-16",
            "lessonId": "finance",
            "text": "Người yêu qua mạng xin bạn đứng tên vay tiền giúp và hứa sẽ trả. Rủi ro là gì?",
            "options": [
               "Không rủi ro vì họ hứa trả.",
               "Bạn phải chịu toàn bộ khoản nợ khi người đó biến mất.",
               "Ngân hàng sẽ đòi họ."
            ],
            "correct": 1,
            "explanation": "Khoản vay đứng tên ai thì người đó chịu trách nhiệm trả."
         },
         {
            "id": "finance-17",
            "lessonId": "finance",
            "text": "Người lạ khuyên bạn \"giấu gia đình vì họ không hiểu đầu tư\". Bạn nên?",
            "options": [
               "Chỉ kể khi đã có lãi.",
               "Làm theo để tránh tranh cãi.",
               "Cảnh giác cao, hãy hỏi ngay người thân."
            ],
            "correct": 2,
            "explanation": "Kẻ gian muốn cô lập bạn khỏi những người có thể can ngăn."
         },
         {
            "id": "finance-18",
            "lessonId": "finance",
            "text": "Quảng cáo \"quỹ đầu tư lãi cố định, nhận tiền qua tài khoản cá nhân của giám đốc\". Điểm đáng ngờ nhất?",
            "options": [
               "Doanh nghiệp thật nhận tiền qua tài khoản công ty, không phải tài khoản cá nhân.",
               "Quảng cáo trên mạng xã hội.",
               "Quỹ có giám đốc."
            ],
            "correct": 0,
            "explanation": "Chuyển tiền vào tài khoản cá nhân rất khó đòi lại khi có tranh chấp."
         },
         {
            "id": "finance-19",
            "lessonId": "finance",
            "text": "Trước một khoản đầu tư lớn, việc nên làm đầu tiên là gì?",
            "options": [
               "Đầu tư toàn bộ để tối đa lợi nhuận.",
               "Tìm hiểu giấy phép, hỏi người có chuyên môn và người thân.",
               "Nghe theo người giới thiệu."
            ],
            "correct": 1,
            "explanation": "Dành thời gian kiểm tra giúp tránh mất tiền oan."
         },
         {
            "id": "finance-20",
            "lessonId": "finance",
            "text": "Bạn nghi mình bị lừa đầu tư. Việc cần làm ngay là gì?",
            "options": [
               "Dừng nạp tiền, lưu bằng chứng, báo ngân hàng và công an.",
               "Nạp thêm để giữ tài khoản.",
               "Im lặng vì xấu hổ."
            ],
            "correct": 0,
            "explanation": "Báo sớm giúp tăng khả năng phong tỏa tài khoản nhận tiền."
         }
      ]
   },
   {
      "id": "account",
      "title": "Chiếm tài khoản, deepfake",
      "topic": "Tài khoản & deepfake",
      "icon": "lock",
      "category": "other",
      "estimated_seconds": 60,
      "video": "assets/video/bai-4-tai-khoan-deepfake.mp4",
      "poster": "",
      "ai": true,
      "situation": "Kẻ gian chiếm tài khoản Facebook, Zalo của người quen rồi nhắn mượn tiền, nhờ chuyển khoản gấp. Chúng còn dùng deepfake: ghép mặt, giả giọng người thân trong cuộc gọi video vài giây để bạn tin là thật. Một số khác lừa bạn đọc mã xác thực để chiếm luôn tài khoản của bạn.",
      "signals": [
         "Người quen nhắn mượn tiền gấp, xưng hô lạ, viện cớ không nghe máy được.",
         "Cuộc gọi video ngắn, hình mờ, mặt cứng, khẩu hình lệch tiếng rồi tự tắt.",
         "Bị xin mã OTP, mã đăng nhập hoặc nhờ \"bình chọn\" qua link đăng nhập lạ."
      ],
      "action": "Gọi lại bằng số điện thoại bạn đã lưu từ trước hoặc hỏi một chi tiết riêng chỉ hai người biết. Không đọc mã xác thực cho ai. Bật xác thực hai lớp và báo ngay cho bạn bè nếu tài khoản bị chiếm.",
      "questions": [
         {
            "id": "account-01",
            "lessonId": "account",
            "text": "Bạn thân nhắn Zalo nhờ chuyển gấp 5 triệu vì đang kẹt ở bệnh viện, nói không nghe máy được. Bạn nên làm gì trước?",
            "options": [
               "Gọi lại số điện thoại đã lưu của bạn ấy để xác nhận trực tiếp.",
               "Chuyển trước một nửa rồi hỏi sau.",
               "Chuyển ngay vì là bạn thân."
            ],
            "correct": 0,
            "explanation": "Tài khoản mạng xã hội có thể đã bị chiếm. Chỉ một cuộc gọi qua số quen là đủ để biết thật hay giả."
         },
         {
            "id": "account-02",
            "lessonId": "account",
            "text": "Người thân gọi video khoảng 5 giây, hình mờ, nói \"chuyển tiền giúp\" rồi tắt máy vì \"sóng yếu\". Đây có thể là gì?",
            "options": [
               "Chắc chắn là người thân vì thấy rõ mặt.",
               "Lỗi mạng bình thường, cứ chuyển tiền.",
               "Cuộc gọi deepfake dùng hình ảnh, giọng nói đã bị ghép."
            ],
            "correct": 2,
            "explanation": "Kẻ gian cố tình gọi rất ngắn, hình kém để bạn không kịp nhận ra khuôn mặt bị ghép."
         },
         {
            "id": "account-03",
            "lessonId": "account",
            "text": "Dấu hiệu nào thường gặp ở video deepfake?",
            "options": [
               "Hình ảnh sắc nét, nói chuyện tự nhiên lâu.",
               "Khuôn mặt cứng, ít chớp mắt, khẩu hình không khớp với tiếng.",
               "Người gọi sẵn sàng tắt camera để gọi thoại."
            ],
            "correct": 1,
            "explanation": "Deepfake thời gian thực thường lộ ra ở mắt, viền mặt và khẩu hình khi người trong hình quay đầu hoặc nói nhanh."
         },
         {
            "id": "account-04",
            "lessonId": "account",
            "text": "Một người lạ nhắn: \"Mình gửi nhầm mã xác thực Zalo vào số bạn, đọc lại giúp mình nhé\". Bạn nên làm gì?",
            "options": [
               "Không đọc mã, vì đó là mã để chiếm tài khoản của chính bạn.",
               "Chụp màn hình tin nhắn gửi cho họ.",
               "Đọc giúp vì đó là mã của họ."
            ],
            "correct": 0,
            "explanation": "Mã gửi về số của bạn là chìa khóa đăng nhập tài khoản của bạn. Ai có mã đó sẽ chiếm được tài khoản."
         },
         {
            "id": "account-05",
            "lessonId": "account",
            "text": "Cách nào giúp bảo vệ tài khoản Facebook, Zalo tốt nhất?",
            "options": [
               "Dùng chung một mật khẩu dễ nhớ cho mọi nơi.",
               "Bật xác thực hai lớp và dùng mật khẩu riêng cho từng tài khoản.",
               "Lưu mật khẩu trong tin nhắn gửi cho chính mình."
            ],
            "correct": 1,
            "explanation": "Xác thực hai lớp khiến kẻ gian dù biết mật khẩu vẫn không đăng nhập được nếu thiếu mã trên máy bạn."
         },
         {
            "id": "account-06",
            "lessonId": "account",
            "text": "Bạn nhận tin nhắn từ bạn bè kèm link \"Bình chọn giúp cháu mình thi ảnh đẹp\", bấm vào thì bắt đăng nhập Facebook. Bạn làm gì?",
            "options": [
               "Gửi link này cho người khác cùng bình chọn.",
               "Đăng nhập để bình chọn giúp bạn.",
               "Thoát ra, không đăng nhập và báo cho người bạn đó qua kênh khác."
            ],
            "correct": 2,
            "explanation": "Đây là trang giả để lấy mật khẩu Facebook. Tài khoản của người bạn kia nhiều khả năng đã bị chiếm."
         },
         {
            "id": "account-07",
            "lessonId": "account",
            "text": "Để kiểm tra người gọi video có đúng là con mình không, cách nào hiệu quả?",
            "options": [
               "Nhìn khuôn mặt là đủ.",
               "Hỏi tên đầy đủ của con.",
               "Hỏi một chuyện riêng chỉ hai người biết hoặc gọi lại bằng số quen."
            ],
            "correct": 2,
            "explanation": "Tên tuổi có thể tra trên mạng, còn chuyện riêng trong nhà thì kẻ gian khó biết."
         },
         {
            "id": "account-08",
            "lessonId": "account",
            "text": "Tài khoản Facebook của bạn vừa bị chiếm. Việc cần làm đầu tiên là gì?",
            "options": [
               "Báo ngay cho bạn bè, người thân đừng chuyển tiền theo tin nhắn từ tài khoản đó.",
               "Chờ vài ngày xem có tự lấy lại được không.",
               "Lập tài khoản mới và im lặng."
            ],
            "correct": 0,
            "explanation": "Kẻ gian sẽ lập tức nhắn mượn tiền danh sách bạn bè. Cảnh báo sớm giúp người khác không bị lừa."
         },
         {
            "id": "account-09",
            "lessonId": "account",
            "text": "Sau khi báo cho bạn bè, bạn nên làm gì để lấy lại tài khoản bị chiếm?",
            "options": [
               "Đăng bài nhờ hacker giúp.",
               "Dùng chức năng khôi phục tài khoản chính thức của nền tảng và đổi mật khẩu email liên kết.",
               "Thuê người lạ trên mạng \"lấy lại nick\" có phí."
            ],
            "correct": 1,
            "explanation": "Dịch vụ \"lấy lại nick\" thường là lừa đảo lần hai. Hãy dùng trang hỗ trợ chính thức."
         },
         {
            "id": "account-10",
            "lessonId": "account",
            "text": "Giọng nói của người thân trong cuộc gọi nghe rất giống nhưng lại xin tiền gấp. Điều cần biết là gì?",
            "options": [
               "Giọng nói có thể bị giả bằng trí tuệ nhân tạo chỉ từ vài đoạn ghi âm ngắn.",
               "Giọng nói không thể làm giả được.",
               "Chỉ người nổi tiếng mới bị giả giọng."
            ],
            "correct": 0,
            "explanation": "Chỉ cần vài video có tiếng nói đăng trên mạng là kẻ gian có thể tạo giọng giả."
         },
         {
            "id": "account-11",
            "lessonId": "account",
            "text": "Ai đó gửi tin \"Có phải bạn trong video này không?\" kèm link lạ. Bạn nên làm gì?",
            "options": [
               "Đăng nhập để xem video.",
               "Bấm xem ngay vì tò mò.",
               "Không bấm vào link, xóa tin nhắn."
            ],
            "correct": 2,
            "explanation": "Đây là chiêu dụ bấm link đánh cắp tài khoản rất phổ biến trên Messenger."
         },
         {
            "id": "account-12",
            "lessonId": "account",
            "text": "Một trang nhận \"mở khóa tài khoản bị vô hiệu hóa\" yêu cầu bạn gửi mật khẩu và mã 2 lớp. Đây là gì?",
            "options": [
               "Dịch vụ hỗ trợ chính thức.",
               "Cách nhanh để lấy lại tài khoản.",
               "Chiêu lừa chiếm tài khoản, không bao giờ đưa mật khẩu và mã cho ai."
            ],
            "correct": 2,
            "explanation": "Nền tảng chính thức không bao giờ hỏi mật khẩu của bạn qua tin nhắn."
         },
         {
            "id": "account-13",
            "lessonId": "account",
            "text": "Bạn nên đăng loại nội dung nào hạn chế trên mạng để tránh bị làm deepfake?",
            "options": [
               "Đăng càng nhiều càng tốt để mọi người nhận ra mình.",
               "Hạn chế đăng công khai nhiều video cận mặt có giọng nói rõ.",
               "Đăng ảnh căn cước để chứng minh tài khoản thật."
            ],
            "correct": 1,
            "explanation": "Video cận mặt, có tiếng là nguyên liệu để tạo hình và giọng giả. Nên để chế độ chỉ bạn bè xem."
         },
         {
            "id": "account-14",
            "lessonId": "account",
            "text": "Người \"quen\" nhắn nhờ mua hộ thẻ cào điện thoại rồi gửi mã thẻ. Bạn nghĩ gì?",
            "options": [
               "Có thể tài khoản người đó đã bị chiếm, cần gọi điện kiểm tra.",
               "Mua giúp vì số tiền nhỏ.",
               "Gửi mã thẻ trước, hỏi sau."
            ],
            "correct": 0,
            "explanation": "Mã thẻ cào dễ bán lại và không truy vết được nên kẻ gian rất hay xin."
         },
         {
            "id": "account-15",
            "lessonId": "account",
            "text": "Tin nhắn \"Facebook\" báo trang của bạn vi phạm bản quyền, sẽ bị xóa trong 24 giờ nếu không bấm link xác minh. Bạn làm gì?",
            "options": [
               "Bấm link xác minh ngay.",
               "Bỏ qua, tự vào ứng dụng Facebook để kiểm tra mục thông báo hỗ trợ.",
               "Gửi mật khẩu để họ kiểm tra."
            ],
            "correct": 1,
            "explanation": "Thông báo thật nằm trong ứng dụng. Tin nhắn dọa xóa trang kèm link là chiêu chiếm trang phổ biến."
         },
         {
            "id": "account-16",
            "lessonId": "account",
            "text": "Khi thấy đăng nhập lạ vào tài khoản của mình, bạn nên làm gì?",
            "options": [
               "Xóa ứng dụng khỏi điện thoại.",
               "Đăng xuất khỏi tất cả thiết bị, đổi mật khẩu và bật xác thực hai lớp.",
               "Không cần làm gì nếu chưa mất tiền."
            ],
            "correct": 1,
            "explanation": "Đăng xuất mọi thiết bị sẽ đẩy kẻ gian ra ngoài trước khi chúng kịp đổi mật khẩu."
         },
         {
            "id": "account-17",
            "lessonId": "account",
            "text": "Kẻ gian dùng tài khoản bị chiếm thường làm gì tiếp theo?",
            "options": [
               "Xóa tài khoản ngay.",
               "Chỉ đọc tin nhắn rồi thoát.",
               "Nhắn mượn tiền, xin mã OTP hoặc gửi link lừa đến bạn bè trong danh sách."
            ],
            "correct": 2,
            "explanation": "Sự tin tưởng giữa bạn bè chính là thứ kẻ gian muốn lợi dụng."
         },
         {
            "id": "account-18",
            "lessonId": "account",
            "text": "Người nổi tiếng xuất hiện trong video quảng cáo mời đầu tư lãi cao, giọng và mặt rất giống. Bạn nên nghĩ gì?",
            "options": [
               "Có thể là video deepfake ghép mặt để lừa đảo.",
               "Đầu tư ngay kẻo hết suất.",
               "Người nổi tiếng giới thiệu thì chắc chắn uy tín."
            ],
            "correct": 0,
            "explanation": "Hình ảnh người nổi tiếng thường bị ghép vào quảng cáo đầu tư, thuốc chữa bệnh giả."
         },
         {
            "id": "account-19",
            "lessonId": "account",
            "text": "Mật khẩu nào an toàn hơn?",
            "options": [
               "123456 cho dễ nhớ.",
               "Một cụm từ dài, khó đoán, không chứa ngày sinh hay số điện thoại.",
               "Ngày sinh của mình."
            ],
            "correct": 1,
            "explanation": "Ngày sinh, số điện thoại là thông tin kẻ gian dễ đoán hoặc tìm thấy."
         },
         {
            "id": "account-20",
            "lessonId": "account",
            "text": "Bạn có nên cho người khác mượn tài khoản ngân hàng hoặc tài khoản mạng xã hội không?",
            "options": [
               "Có, nếu là người quen trên mạng.",
               "Có, nếu được trả tiền.",
               "Không, vì có thể bị dùng để lừa đảo và bạn phải chịu trách nhiệm liên quan."
            ],
            "correct": 2,
            "explanation": "Tài khoản cho mượn, cho thuê thường bị dùng để nhận tiền lừa đảo."
         }
      ]
   },
   {
      "id": "link",
      "title": "Link giả, SMS mạo danh",
      "topic": "Link & tin nhắn",
      "icon": "scan",
      "category": "phishing",
      "estimated_seconds": 60,
      "video": "assets/video/bai-5-link-gia-sms.mp4",
      "poster": "",
      "ai": true,
      "situation": "Tin nhắn mang tên ngân hàng, hãng giao hàng, nhà mạng, điện lực hay cơ quan thuế báo bạn được hoàn tiền, sắp bị khóa tài khoản hoặc có đơn hàng giao thất bại, kèm một đường link. Link dẫn tới trang web giả giống hệt trang thật để lấy mật khẩu, OTP, thông tin thẻ, hoặc tải ứng dụng chứa mã độc.",
      "signals": [
         "Tin nhắn hối thúc: \"khóa sau 24 giờ\", \"hoàn tiền hôm nay\", \"giao thất bại\".",
         "Tên miền lạ, sai chính tả, thêm chữ, đuôi lạ hoặc link rút gọn.",
         "Trang yêu cầu nhập mật khẩu, OTP, số thẻ hoặc tải tệp .apk."
      ],
      "action": "Không bấm link trong tin nhắn. Tự mở ứng dụng chính thức hoặc gõ địa chỉ trang web quen, gọi tổng đài in trên thẻ để hỏi. Nếu lỡ nhập thông tin, gọi ngân hàng khóa tài khoản ngay.",
      "questions": [
         {
            "id": "link-01",
            "lessonId": "link",
            "text": "Tin nhắn tên ngân hàng báo \"Tài khoản của quý khách bị tạm khóa, cập nhật tại link\". Bạn làm gì?",
            "options": [
               "Trả lời tin nhắn để hỏi.",
               "Bấm link để cập nhật ngay.",
               "Không bấm link, tự mở ứng dụng ngân hàng hoặc gọi tổng đài in trên thẻ."
            ],
            "correct": 2,
            "explanation": "Ngân hàng không gửi link yêu cầu đăng nhập qua tin nhắn. Kẻ gian có thể chèn tin giả vào cùng luồng tin nhắn thật."
         },
         {
            "id": "link-02",
            "lessonId": "link",
            "text": "Tin nhắn giả có thể nằm chung luồng với tin nhắn thật của ngân hàng không?",
            "options": [
               "Có, kẻ gian dùng trạm phát sóng giả để gửi tin mang tên thương hiệu.",
               "Chỉ xảy ra ở nước ngoài.",
               "Không thể, chỉ ngân hàng mới gửi được."
            ],
            "correct": 0,
            "explanation": "Tên người gửi giống thật không chứng minh tin nhắn là thật. Hãy nhìn vào link và yêu cầu."
         },
         {
            "id": "link-03",
            "lessonId": "link",
            "text": "Địa chỉ nào sau đây đáng ngờ nhất?",
            "options": [
               "Địa chỉ bạn tự gõ đúng tên miền ngân hàng quen thuộc.",
               "Trang mở từ ứng dụng ngân hàng chính thức.",
               "nganhangviet-xacthuc.com.vn-hotro.top"
            ],
            "correct": 2,
            "explanation": "Tên miền thật là phần ngay trước đuôi cuối. Ở đây tên miền thật là \"hotro.top\", không phải ngân hàng."
         },
         {
            "id": "link-04",
            "lessonId": "link",
            "text": "Biểu tượng ổ khóa (https) trên trình duyệt có nghĩa là gì?",
            "options": [
               "Chỉ là kết nối được mã hóa, trang lừa đảo cũng có thể có ổ khóa.",
               "Trang đã được nhà nước chứng nhận.",
               "Trang web chắc chắn an toàn."
            ],
            "correct": 0,
            "explanation": "Ổ khóa không chứng minh chủ trang là ai. Cần kiểm tra đúng tên miền."
         },
         {
            "id": "link-05",
            "lessonId": "link",
            "text": "Tin nhắn \"Đơn hàng của bạn giao không thành công, cập nhật địa chỉ tại link\" khi bạn không đặt hàng gì. Bạn làm gì?",
            "options": [
               "Bấm vào xem đơn của ai.",
               "Bỏ qua và xóa tin nhắn.",
               "Nhập địa chỉ và thanh toán phí giao lại."
            ],
            "correct": 1,
            "explanation": "Đây là chiêu dụ nhập thông tin thẻ để trả \"phí giao lại\" vài nghìn đồng."
         },
         {
            "id": "link-06",
            "lessonId": "link",
            "text": "Tin nhắn \"điện lực\" báo sẽ cắt điện tối nay nếu không thanh toán qua link. Bạn nên làm gì?",
            "options": [
               "Chuyển khoản cho số tài khoản trong tin nhắn.",
               "Thanh toán ngay qua link.",
               "Kiểm tra hóa đơn trên ứng dụng chính thức hoặc gọi tổng đài điện lực."
            ],
            "correct": 2,
            "explanation": "Điện lực không gửi link thanh toán kèm đe dọa cắt điện trong vài giờ."
         },
         {
            "id": "link-07",
            "lessonId": "link",
            "text": "Link rút gọn (dạng bit.ly, tinyurl...) trong tin nhắn lạ nguy hiểm vì sao?",
            "options": [
               "Link rút gọn luôn an toàn.",
               "Link rút gọn chỉ dùng cho quảng cáo.",
               "Che giấu địa chỉ thật nên không biết sẽ dẫn tới trang nào."
            ],
            "correct": 2,
            "explanation": "Kẻ gian dùng link rút gọn để giấu tên miền giả."
         },
         {
            "id": "link-08",
            "lessonId": "link",
            "text": "Trang web yêu cầu tải tệp \".apk\" để \"nhận hoàn thuế\". Bạn làm gì?",
            "options": [
               "Tải về để nhận tiền.",
               "Tải nhưng không mở.",
               "Không tải, tệp .apk ngoài cửa hàng ứng dụng có thể chứa mã độc chiếm điện thoại."
            ],
            "correct": 2,
            "explanation": "Ứng dụng giả có thể đọc tin nhắn OTP và điều khiển điện thoại từ xa."
         },
         {
            "id": "link-09",
            "lessonId": "link",
            "text": "Ứng dụng lạ xin quyền \"Trợ năng\" (Accessibility) trên Android. Bạn nên làm gì?",
            "options": [
               "Cấp quyền cho ứng dụng chạy mượt.",
               "Cấp quyền rồi tắt sau.",
               "Từ chối và gỡ ứng dụng ngay."
            ],
            "correct": 2,
            "explanation": "Quyền trợ năng cho phép ứng dụng đọc màn hình và bấm thay bạn, kể cả trong ứng dụng ngân hàng."
         },
         {
            "id": "link-10",
            "lessonId": "link",
            "text": "Tin nhắn nhà mạng: \"Thuê bao của bạn sẽ bị khóa 2 chiều do chưa chuẩn hóa, bấm link để cập nhật\". Bạn làm gì?",
            "options": [
               "Gửi ảnh căn cước qua tin nhắn.",
               "Bấm link cập nhật căn cước.",
               "Gọi tổng đài nhà mạng hoặc ra cửa hàng chính thức để hỏi."
            ],
            "correct": 2,
            "explanation": "Cập nhật thông tin thuê bao làm qua ứng dụng chính thức hoặc tại cửa hàng."
         },
         {
            "id": "link-11",
            "lessonId": "link",
            "text": "Cách an toàn nhất để vào trang ngân hàng là gì?",
            "options": [
               "Bấm link trong tin nhắn hoặc email.",
               "Dùng ứng dụng chính thức hoặc tự gõ địa chỉ đã lưu.",
               "Tìm trên mạng rồi bấm kết quả quảng cáo đầu tiên."
            ],
            "correct": 1,
            "explanation": "Kết quả quảng cáo cũng có thể bị kẻ gian mua để dẫn tới trang giả."
         },
         {
            "id": "link-12",
            "lessonId": "link",
            "text": "Tin nhắn \"Bạn được hoàn tiền 2.150.000đ, nhập số thẻ để nhận\". Điều gì sai?",
            "options": [
               "Nhận tiền không bao giờ cần nhập mã OTP hay đủ thông tin thẻ.",
               "Không có gì sai.",
               "Chỉ sai vì số tiền ít."
            ],
            "correct": 0,
            "explanation": "Để nhận tiền, người khác chỉ cần số tài khoản. Ai đòi thêm OTP, mã bảo mật là lừa đảo."
         },
         {
            "id": "link-13",
            "lessonId": "link",
            "text": "Email \"cơ quan thuế\" gửi tệp đính kèm \"ThongBaoThue.exe\". Bạn làm gì?",
            "options": [
               "Không mở, tệp .exe là chương trình có thể cài mã độc.",
               "Chuyển cho đồng nghiệp mở thử.",
               "Mở để xem nợ thuế bao nhiêu."
            ],
            "correct": 0,
            "explanation": "Thông báo thật thường là văn bản, và nên tra cứu trên cổng thông tin chính thức."
         },
         {
            "id": "link-14",
            "lessonId": "link",
            "text": "Trang đăng nhập giống hệt ngân hàng nhưng địa chỉ là \"nganhangs0.net\" thay cho \"nganhangso.net\". Đây là thủ đoạn gì?",
            "options": [
               "Trang phụ của ngân hàng.",
               "Trang dự phòng của ngân hàng.",
               "Tên miền nhái, đổi chữ cho gần giống tên thật (số 0 thay chữ o)."
            ],
            "correct": 2,
            "explanation": "Đổi o thành 0, i thành l, thêm hoặc bớt một chữ là cách làm tên miền nhái phổ biến."
         },
         {
            "id": "link-15",
            "lessonId": "link",
            "text": "Lỡ nhập mật khẩu và OTP vào trang giả, bạn cần làm gì ngay?",
            "options": [
               "Xóa tin nhắn là xong.",
               "Gọi tổng đài ngân hàng yêu cầu khóa tài khoản, đổi mật khẩu và báo công an.",
               "Chờ xem có mất tiền không."
            ],
            "correct": 1,
            "explanation": "Kẻ gian rút tiền rất nhanh, gọi khóa càng sớm càng có cơ hội giữ tiền."
         },
         {
            "id": "link-16",
            "lessonId": "link",
            "text": "Mã QR dán đè lên mã thanh toán ở quán hoặc tờ rơi \"quét nhận quà\" có thể nguy hiểm vì sao?",
            "options": [
               "Mã QR có thể dẫn tới trang giả hoặc tài khoản nhận tiền của kẻ gian.",
               "Mã QR luôn an toàn.",
               "QR chỉ chứa hình ảnh."
            ],
            "correct": 0,
            "explanation": "Trước khi chuyển tiền qua QR, hãy kiểm tra tên người nhận hiện trên ứng dụng."
         },
         {
            "id": "link-17",
            "lessonId": "link",
            "text": "Tin nhắn \"Bạn có 1 bưu phẩm bị giữ tại hải quan, nộp phí để thông quan\" kèm link. Bạn làm gì?",
            "options": [
               "Nộp phí cho nhanh.",
               "Không nộp, liên hệ hãng vận chuyển qua số chính thức nếu thực sự chờ hàng.",
               "Cung cấp số căn cước để nhận."
            ],
            "correct": 1,
            "explanation": "Phí thông quan giả là chiêu quen thuộc với người hay mua hàng quốc tế."
         },
         {
            "id": "link-18",
            "lessonId": "link",
            "text": "Tin nhắn thương hiệu thật thường có đặc điểm gì?",
            "options": [
               "Luôn có link đăng nhập.",
               "Không yêu cầu bạn bấm link để nhập mật khẩu, OTP hay số thẻ.",
               "Luôn đòi bạn trả lời bằng mã OTP."
            ],
            "correct": 1,
            "explanation": "Ngân hàng, nhà mạng đều khuyến cáo không cung cấp OTP qua bất kỳ link nào."
         },
         {
            "id": "link-19",
            "lessonId": "link",
            "text": "Bạn nhận email báo trúng tuyển việc làm, yêu cầu đăng nhập Gmail qua link để \"xem hợp đồng\". Bạn làm gì?",
            "options": [
               "Đăng nhập để xem hợp đồng.",
               "Gửi mật khẩu cho phòng nhân sự.",
               "Không đăng nhập qua link, tự mở hộp thư hoặc liên hệ công ty qua kênh chính thức."
            ],
            "correct": 2,
            "explanation": "Trang đăng nhập giả thu mật khẩu email để chiếm các tài khoản khác."
         },
         {
            "id": "link-20",
            "lessonId": "link",
            "text": "Đâu là thói quen tốt khi nhận tin nhắn có link?",
            "options": [
               "Bấm ngay để không bỏ lỡ.",
               "Dừng lại, đọc kỹ tên miền và tự hỏi tin này có hối thúc bất thường không.",
               "Chuyển tiếp cho bạn bè cùng xem."
            ],
            "correct": 1,
            "explanation": "Vài giây dừng lại thường đủ để nhận ra tin lừa đảo."
         }
      ]
   },
   {
      "id": "shopping",
      "title": "Mua sắm, du lịch, trúng thưởng",
      "topic": "Mua sắm & trúng thưởng",
      "icon": "gift",
      "category": "fake_gift",
      "estimated_seconds": 60,
      "video": "assets/video/bai-6-mua-sam-du-lich-trung-thuong.mp4",
      "poster": "",
      "ai": true,
      "situation": "Shop online bán giá rẻ bất ngờ, đòi chuyển khoản trước rồi chặn liên lạc. Đại lý du lịch giả rao vé máy bay, phòng khách sạn, tour giá hời rồi biến mất. Tin nhắn báo trúng thưởng xe máy, điện thoại nhưng bắt nộp phí, thuế trước khi nhận quà.",
      "signals": [
         "Giá rẻ bất thường, chỉ còn vài suất, phải đặt cọc ngay.",
         "Chỉ nhận chuyển khoản vào tài khoản cá nhân, không cho thanh toán khi nhận hàng.",
         "Trúng thưởng nhưng phải nộp phí, thuế hoặc mua thêm hàng mới được nhận."
      ],
      "action": "Mua qua sàn hoặc website chính thức, ưu tiên thanh toán khi nhận hàng. Đặt vé, phòng trên trang của hãng hoặc khách sạn. Quà thật không bao giờ đòi bạn nộp tiền trước.",
      "questions": [
         {
            "id": "shopping-01",
            "lessonId": "shopping",
            "text": "Bạn nhận tin \"Chúc mừng bạn trúng xe máy, nộp 2 triệu phí trước bạ để nhận\". Bạn làm gì?",
            "options": [
               "Nộp phí để nhận xe.",
               "Vay tiền người thân để nộp phí.",
               "Bỏ qua, quà trúng thưởng thật không bắt nộp phí trước."
            ],
            "correct": 2,
            "explanation": "Đòi tiền trước khi trao thưởng là dấu hiệu lừa đảo rõ nhất."
         },
         {
            "id": "shopping-02",
            "lessonId": "shopping",
            "text": "Một trang Facebook bán điện thoại mới giá bằng một nửa thị trường, yêu cầu chuyển khoản đủ trước. Bạn nên làm gì?",
            "options": [
               "Không chuyển, giá rẻ bất thường kèm đòi trả trước là dấu hiệu lừa đảo.",
               "Chuyển ngay kẻo hết hàng.",
               "Chuyển cọc 50% cho chắc."
            ],
            "correct": 0,
            "explanation": "Shop lừa đảo thường chặn liên lạc ngay sau khi nhận tiền."
         },
         {
            "id": "shopping-03",
            "lessonId": "shopping",
            "text": "Cách thanh toán nào an toàn hơn khi mua hàng của người lạ trên mạng?",
            "options": [
               "Gửi mã thẻ cào điện thoại.",
               "Chuyển khoản trước toàn bộ.",
               "Thanh toán khi nhận hàng, được kiểm tra hàng trước."
            ],
            "correct": 2,
            "explanation": "Thanh toán khi nhận hàng giảm rủi ro mất tiền mà không có hàng."
         },
         {
            "id": "shopping-04",
            "lessonId": "shopping",
            "text": "Đại lý vé máy bay trên mạng rao vé dịp Tết rẻ hơn hãng rất nhiều, gửi \"mã đặt chỗ\" trước khi bạn chuyển tiền. Bạn làm gì?",
            "options": [
               "Tự kiểm tra mã đặt chỗ trên trang của hãng bay trước khi trả tiền.",
               "Chuyển tiền rồi kiểm tra sau.",
               "Tin ngay vì đã có mã."
            ],
            "correct": 0,
            "explanation": "Mã giữ chỗ có thể tự hủy sau vài giờ nếu chưa xuất vé. Kẻ gian lợi dụng điều này."
         },
         {
            "id": "shopping-05",
            "lessonId": "shopping",
            "text": "Fanpage khách sạn có dấu tích xanh, nhưng yêu cầu chuyển cọc vào tài khoản cá nhân. Bạn nên nghĩ gì?",
            "options": [
               "Dấu tích xanh thì chắc chắn uy tín.",
               "Chuyển cọc ngay cho kịp phòng.",
               "Đáng ngờ, nên gọi số khách sạn trên trang chính thức để xác nhận."
            ],
            "correct": 2,
            "explanation": "Trang giả có thể mua lại trang đã có tích xanh rồi đổi tên."
         },
         {
            "id": "shopping-06",
            "lessonId": "shopping",
            "text": "Bạn được gọi báo trúng chuyến du lịch miễn phí, chỉ cần đóng \"phí giữ chỗ\". Bạn làm gì?",
            "options": [
               "Đóng phí vì chuyến đi đáng giá hơn.",
               "Cung cấp thẻ tín dụng để giữ chỗ.",
               "Từ chối, không đóng bất kỳ khoản phí nào cho phần thưởng bạn không đăng ký."
            ],
            "correct": 2,
            "explanation": "Bạn không tham gia thì không thể trúng. Phí giữ chỗ là cái bẫy."
         },
         {
            "id": "shopping-07",
            "lessonId": "shopping",
            "text": "Shop online nói \"đơn của bạn bị lỗi hệ thống, cần chuyển thêm tiền để kích hoạt hoàn tiền\". Đây là gì?",
            "options": [
               "Thủ tục bình thường.",
               "Chiêu lừa lần hai, không chuyển thêm tiền.",
               "Cách để nhận lại tiền nhanh."
            ],
            "correct": 1,
            "explanation": "Hoàn tiền thật không bao giờ cần bạn chuyển thêm tiền."
         },
         {
            "id": "shopping-08",
            "lessonId": "shopping",
            "text": "Bạn mua hàng trên sàn thương mại điện tử, người bán nhắn mời chuyển khoản riêng để được giảm giá. Bạn làm gì?",
            "options": [
               "Đồng ý vì được rẻ hơn.",
               "Từ chối, chỉ thanh toán trong ứng dụng sàn để được bảo vệ.",
               "Chuyển khoản rồi báo sàn sau."
            ],
            "correct": 1,
            "explanation": "Giao dịch ngoài sàn mất quyền khiếu nại và hoàn tiền."
         },
         {
            "id": "shopping-09",
            "lessonId": "shopping",
            "text": "Tin nhắn \"Bạn là khách hàng may mắn thứ 1000, nhận điện thoại đời mới, bấm link nhập thông tin\". Bạn làm gì?",
            "options": [
               "Bấm link để nhận quà.",
               "Không bấm link, xóa tin nhắn.",
               "Gửi cho bạn bè cùng nhận."
            ],
            "correct": 1,
            "explanation": "Chiêu \"khách hàng may mắn\" dùng để lấy thông tin thẻ, tài khoản."
         },
         {
            "id": "shopping-10",
            "lessonId": "shopping",
            "text": "Homestay giá rẻ chỉ có trên Facebook, không có trên các ứng dụng đặt phòng, đòi cọc 100%. Bạn làm gì?",
            "options": [
               "Tin vì ảnh đẹp.",
               "Cọc 100% luôn cho chắc.",
               "Tìm thêm đánh giá, hỏi địa chỉ cụ thể và chỉ cọc phần nhỏ khi đã xác minh."
            ],
            "correct": 2,
            "explanation": "Ảnh đẹp có thể lấy từ nơi khác. Kiểm tra trên bản đồ và nhiều nguồn đánh giá."
         },
         {
            "id": "shopping-11",
            "lessonId": "shopping",
            "text": "Người bán gửi ảnh \"biên lai chuyển tiền hoàn\" để bạn tin, nhưng tài khoản bạn không nhận được tiền. Bạn nghĩ gì?",
            "options": [
               "Chờ thêm vài ngày rồi chuyển hàng.",
               "Tin ảnh biên lai.",
               "Ảnh biên lai có thể làm giả, chỉ tin số dư thật trong tài khoản."
            ],
            "correct": 2,
            "explanation": "Biên lai chuyển khoản giả rất dễ tạo bằng ứng dụng chỉnh ảnh."
         },
         {
            "id": "shopping-12",
            "lessonId": "shopping",
            "text": "Người bán yêu cầu bạn quay video mở hộp khi nhận hàng. Điều này có tác dụng gì với bạn?",
            "options": [
               "Để người bán đăng quảng cáo.",
               "Giúp bạn có bằng chứng nếu hàng sai hoặc thiếu để khiếu nại.",
               "Không có tác dụng gì."
            ],
            "correct": 1,
            "explanation": "Video mở hộp là bằng chứng quan trọng khi tranh chấp."
         },
         {
            "id": "shopping-13",
            "lessonId": "shopping",
            "text": "Đâu là dấu hiệu của shop online lừa đảo?",
            "options": [
               "Cho kiểm tra hàng trước khi trả tiền.",
               "Có địa chỉ cửa hàng và hóa đơn rõ ràng.",
               "Trang mới lập, bình luận bị khóa, chỉ nhận chuyển khoản trước."
            ],
            "correct": 2,
            "explanation": "Khóa bình luận để che phản hồi xấu là chiêu quen thuộc."
         },
         {
            "id": "shopping-14",
            "lessonId": "shopping",
            "text": "Bạn nhận cuộc gọi \"shipper\" báo có đơn hàng thu hộ, bạn không đặt gì nhưng người thân có thể đặt. Bạn nên làm gì?",
            "options": [
               "Trả tiền nhận luôn.",
               "Chuyển khoản trước cho shipper.",
               "Hỏi lại người thân trước khi nhận và trả tiền."
            ],
            "correct": 2,
            "explanation": "Kẻ gian gửi hàng rẻ tiền thu hộ giá cao, nhắm vào người không kiểm tra."
         },
         {
            "id": "shopping-15",
            "lessonId": "shopping",
            "text": "Mã giảm giá \"săn sale\" gửi qua tin nhắn yêu cầu đăng nhập tài khoản sàn qua link. Bạn làm gì?",
            "options": [
               "Gửi mật khẩu để được cộng mã.",
               "Chỉ săn mã trong ứng dụng sàn chính thức.",
               "Đăng nhập qua link để lấy mã."
            ],
            "correct": 1,
            "explanation": "Trang giả sàn thương mại điện tử lấy mật khẩu và thông tin thẻ."
         },
         {
            "id": "shopping-16",
            "lessonId": "shopping",
            "text": "Vòng quay may mắn trên mạng cho bạn \"trúng\" liên tục rồi yêu cầu nạp tiền để rút thưởng. Đây là gì?",
            "options": [
               "Trò chơi may mắn thật.",
               "Cách kiếm tiền nhanh.",
               "Bẫy lừa, kết quả được sắp đặt để dụ bạn nạp tiền."
            ],
            "correct": 2,
            "explanation": "Nạp tiền để rút thưởng là dấu hiệu chắc chắn của lừa đảo."
         },
         {
            "id": "shopping-17",
            "lessonId": "shopping",
            "text": "Tour du lịch giá siêu rẻ, công ty không có giấy phép lữ hành, chỉ có số điện thoại. Bạn làm gì?",
            "options": [
               "Đặt luôn vì rẻ.",
               "Chuyển tiền cho hướng dẫn viên qua tài khoản cá nhân.",
               "Kiểm tra giấy phép kinh doanh lữ hành và chọn công ty có văn phòng rõ ràng."
            ],
            "correct": 2,
            "explanation": "Công ty lữ hành hợp pháp có giấy phép và hợp đồng rõ ràng."
         },
         {
            "id": "shopping-18",
            "lessonId": "shopping",
            "text": "Bạn thấy quảng cáo \"thanh lý hàng tồn kho, đồng giá 99.000đ\" cho đồ hiệu đắt tiền. Bạn nghĩ gì?",
            "options": [
               "Giá phi lý, có thể là hàng giả hoặc lừa đảo.",
               "Món hời không thể bỏ lỡ.",
               "Hàng chính hãng giảm giá thật."
            ],
            "correct": 0,
            "explanation": "Giá quá rẻ so với giá trị thật là dấu hiệu đầu tiên cần cảnh giác."
         },
         {
            "id": "shopping-19",
            "lessonId": "shopping",
            "text": "Bạn nhận được kiện hàng lạ kèm mã QR \"quét để nhận quà tri ân\". Bạn làm gì?",
            "options": [
               "Đưa cho con nhỏ quét.",
               "Không quét, có thể dẫn tới trang lấy thông tin hoặc tải ứng dụng độc.",
               "Quét ngay để nhận quà."
            ],
            "correct": 1,
            "explanation": "Gửi quà kèm QR là cách mới để dụ bấm link."
         },
         {
            "id": "shopping-20",
            "lessonId": "shopping",
            "text": "Khi mua vé xem ca nhạc từ người bán lại trên mạng, cách nào an toàn hơn?",
            "options": [
               "Mua qua kênh bán vé chính thức hoặc gặp trực tiếp kiểm tra vé.",
               "Mua vé chụp ảnh qua Zalo.",
               "Chuyển khoản cho người lạ ngay."
            ],
            "correct": 0,
            "explanation": "Một ảnh vé có thể được bán cho nhiều người."
         }
      ]
   }
];
