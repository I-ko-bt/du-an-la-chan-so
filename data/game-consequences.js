(function (root) {
    'use strict';
    root.Consequences = {
        "S01": {
            "choice": {
                "0": {
                    "effect": "safe",
                    "title": "Giữ ví tiền an toàn!",
                    "outcome": "Minh đặt điện thoại xuống, giữ nguyên tiền và rủ em gặp cô giáo.",
                    "reaction": "May quá, tớ chưa chuyển tiền!"
                },
                "1": {
                    "effect": "money",
                    "title": "Ví tiền bỗng nhẹ tênh!",
                    "outcome": "Nếu làm vậy, Minh nộp phí nhưng công việc không xuất hiện. Người nhận không phản hồi.",
                    "reaction": "Ôi, phí đi đâu mất rồi? Tớ sẽ nhờ cô và gia đình hỗ trợ."
                },
                "2": {
                    "effect": "privacy",
                    "title": "Giấy tờ không phải vé ưu tiên!",
                    "outcome": "Minh gửi giấy tờ cho người chưa xác minh. Thông tin riêng tư có thể bị lợi dụng.",
                    "reaction": "Tớ cần dừng gửi thông tin và nhờ người lớn giúp."
                }
            },
            "quiz": {
                "0": {
                    "effect": "safe",
                    "title": "Tuyệt! Đã hiểu kỹ năng",
                    "outcome": "Yêu cầu ứng tiền để nhận nhiệm vụ và hoa hồng.",
                    "reaction": "Cùng mang kỹ năng này sang nhiệm vụ mới!"
                },
                "1": {
                    "effect": "pause",
                    "title": "Chỉ nhìn điện thoại là chưa đủ",
                    "outcome": "Có điện thoại không chứng minh công việc an toàn. Hãy chú ý yêu cầu ứng tiền.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé."
                },
                "2": {
                    "effect": "mismatch",
                    "title": "Mô tả đẹp chưa đủ",
                    "outcome": "Mô tả rõ ràng không thay thế kiểm chứng nhà tuyển dụng.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé."
                },
                "3": {
                    "effect": "pause",
                    "title": "Lịch phỏng vấn chưa phải bằng chứng",
                    "outcome": "Hãy kiểm tra thông tin công ty và yêu cầu ứng tiền.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé."
                }
            },
            "sources": [
                "DN24",
                "BCA25"
            ]
        },
        "S02": {
            "choice": {
                "0": {
                    "effect": "safe",
                    "title": "Tắt máy, bình tĩnh!",
                    "outcome": "Bà Lan ngắt cuộc gọi và xác minh qua người thân, Công an địa phương.",
                    "reaction": "Bà yên tâm hơn rồi. Cảm ơn cháu!"
                },
                "1": {
                    "effect": "money",
                    "title": "Bà suýt mất tiền!",
                    "outcome": "Nếu làm vậy, khoản tiền chuyển đi nhưng lời đe dọa không chấm dứt.",
                    "reaction": "Bà sẽ liên hệ ngân hàng và người thân ngay."
                },
                "2": {
                    "effect": "lock",
                    "title": "Mã bí mật bị lộ!",
                    "outcome": "Nếu chia sẻ OTP, kẻ xấu có thể lợi dụng mã để thực hiện giao dịch hoặc chiếm quyền truy cập.",
                    "reaction": "Bà cần dừng cuộc gọi và nhờ người thân hỗ trợ."
                }
            },
            "quiz": {
                "0": {
                    "effect": "safe",
                    "title": "Tuyệt! Đã hiểu kỹ năng",
                    "outcome": "Ngắt cuộc gọi, xác minh qua người lớn và Công an địa phương.",
                    "reaction": "Cùng mang kỹ năng này sang nhiệm vụ mới!"
                },
                "1": {
                    "effect": "money",
                    "title": "Một phần cũng có thể mất",
                    "outcome": "Không chuyển tiền theo lời người gọi chưa xác minh.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé."
                },
                "2": {
                    "effect": "lock",
                    "title": "Ứng dụng lạ cần được kiểm tra",
                    "outcome": "Không tải ứng dụng theo lời người lạ.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé."
                },
                "3": {
                    "effect": "isolate",
                    "title": "Giữ bí mật khiến khó được hỗ trợ",
                    "outcome": "Hãy báo người lớn và xác minh qua nguồn độc lập.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé."
                }
            },
            "sources": [
                "DN24",
                "BCA25"
            ]
        },
        "S03": {
            "choice": {
                "0": {
                    "effect": "safe",
                    "title": "Tài khoản vẫn nguyên vẹn!",
                    "outcome": "An đóng trang quà tặng và cùng em kiểm tra thông báo từ nhà phát hành.",
                    "reaction": "Không có quà miễn phí cũng không sao!"
                },
                "1": {
                    "effect": "lock",
                    "title": "Ối! Không vào được game!",
                    "outcome": "Nếu làm vậy, tài khoản An gặp nguy cơ bị chiếm quyền sau khi đăng nhập trang giả.",
                    "reaction": "Tớ sẽ nhờ người lớn dùng kênh hỗ trợ chính thức để bảo vệ tài khoản.",
                    "coachName": "Mẹ An",
                    "coachRole": "Phụ huynh",
                    "coachLine": "Ơ kìa, mật khẩu là bí mật mà! Lần sau mình kiểm tra cùng mẹ nhé. Con không cần sợ kể lại chuyện này."
                },
                "2": {
                    "effect": "share",
                    "title": "Tin nhắn chạy khắp lớp!",
                    "outcome": "Đường dẫn chưa xác minh lan tới bạn bè. Nhiều bạn cũng có thể bị mắc bẫy.",
                    "reaction": "Tớ sẽ cảnh báo bạn bè không mở đường dẫn đó."
                }
            },
            "quiz": {
                "0": {
                    "effect": "safe",
                    "title": "Tuyệt! Đã hiểu kỹ năng",
                    "outcome": "Không bấm link; kiểm tra qua kênh chính thức.",
                    "reaction": "Cùng mang kỹ năng này sang nhiệm vụ mới!"
                },
                "1": {
                    "effect": "lock",
                    "title": "Tài khoản phụ cũng cần bảo vệ",
                    "outcome": "Không đăng nhập vào đường dẫn chưa xác minh.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé.",
                    "coachName": "Mẹ An",
                    "coachRole": "Phụ huynh",
                    "coachLine": "Ơ kìa, mật khẩu là bí mật mà! Lần sau mình kiểm tra cùng mẹ nhé. Con không cần sợ kể lại chuyện này."
                },
                "2": {
                    "effect": "lock",
                    "title": "OTP phải được giữ kín",
                    "outcome": "Không đọc mã xác thực cho người lạ.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé."
                },
                "3": {
                    "effect": "share",
                    "title": "Đừng lan truyền bẫy",
                    "outcome": "Không gửi link chưa xác minh cho bạn bè.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé."
                }
            },
            "sources": [
                "BCA25",
                "GIFT",
                "PRIV"
            ]
        },
        "S04": {
            "choice": {
                "0": {
                    "effect": "safe",
                    "title": "Alo, mọi người vẫn an toàn!",
                    "outcome": "Chú Tùng gọi qua số quen thuộc để kiểm tra tin khẩn trước khi quyết định.",
                    "reaction": "May mà mình xác minh trước!"
                },
                "1": {
                    "effect": "money",
                    "title": "Chuyển tiền nhầm mất rồi!",
                    "outcome": "Nếu làm vậy, chú Tùng chuyển tiền trước khi biết tin cấp cứu là giả.",
                    "reaction": "Chú cần liên hệ ngân hàng và trình báo khi nghi bị lừa."
                },
                "2": {
                    "effect": "mismatch",
                    "title": "Vẫn chưa biết sự thật!",
                    "outcome": "Chỉ hỏi người gọi lạ khiến chú Tùng vẫn phụ thuộc vào thông tin chưa kiểm chứng.",
                    "reaction": "Chú sẽ gọi nhà trường hoặc người thân qua số đã biết."
                }
            },
            "quiz": {
                "0": {
                    "effect": "safe",
                    "title": "Tuyệt! Đã hiểu kỹ năng",
                    "outcome": "Gọi nhà trường hoặc người thân qua số đã biết.",
                    "reaction": "Cùng mang kỹ năng này sang nhiệm vụ mới!"
                },
                "1": {
                    "effect": "money",
                    "title": "Chuyển tiền vội có thể chuyển nhầm",
                    "outcome": "Cần xác minh tin khẩn trước.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé."
                },
                "2": {
                    "effect": "mismatch",
                    "title": "Số lạ không tự xác minh được",
                    "outcome": "Hãy gọi nhà trường hoặc người thân qua số đã biết.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé."
                },
                "3": {
                    "effect": "privacy",
                    "title": "Giấy tờ không giúp xác minh tin khẩn",
                    "outcome": "Không gửi thông tin riêng tư cho người chưa xác minh.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé."
                }
            },
            "sources": [
                "DN24",
                "BCA25"
            ]
        },
        "S05": {
            "choice": {
                "0": {
                    "effect": "safe",
                    "title": "Gọi lại đúng người!",
                    "outcome": "Hà kết thúc cuộc gọi video và xác minh với người thân qua số đã lưu.",
                    "reaction": "Thấy mặt quen chưa đủ để tin!"
                },
                "1": {
                    "effect": "mismatch",
                    "title": "Gương mặt quen, lời nói lạ!",
                    "outcome": "Hà tin hình ảnh trong video nhưng chưa xác minh được người đang nói.",
                    "reaction": "Tớ sẽ gọi lại qua số đã biết."
                },
                "2": {
                    "effect": "money",
                    "title": "Một khoản nhỏ cũng có thể mất!",
                    "outcome": "Khoản tiền thử có thể đến tay người mạo danh.",
                    "reaction": "Tớ cần dừng giao dịch và nhờ hỗ trợ."
                }
            },
            "quiz": {
                "0": {
                    "effect": "safe",
                    "title": "Tuyệt! Đã hiểu kỹ năng",
                    "outcome": "Xác minh qua số liên hệ đã biết trước khi chuyển tiền.",
                    "reaction": "Cùng mang kỹ năng này sang nhiệm vụ mới!"
                },
                "1": {
                    "effect": "mismatch",
                    "title": "Hình ảnh có thể bị giả mạo",
                    "outcome": "Hình rõ không đủ để xác minh danh tính.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé."
                },
                "2": {
                    "effect": "mismatch",
                    "title": "Giọng nói cũng có thể bị giả mạo",
                    "outcome": "Gọi lại qua số đã biết.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé."
                },
                "3": {
                    "effect": "money",
                    "title": "Khoản thử vẫn có thể mất",
                    "outcome": "Chỉ giao dịch sau khi xác minh độc lập.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé."
                }
            },
            "sources": [
                "DN24",
                "BCA25"
            ]
        },
        "S06": {
            "choice": {
                "0": {
                    "effect": "safe",
                    "title": "Không một mình!",
                    "outcome": "Phúc đến nơi an toàn, ở cạnh người lớn đáng tin cậy và kể lại sự việc.",
                    "reaction": "Tớ không cần chịu đựng một mình nữa."
                },
                "1": {
                    "effect": "isolate",
                    "title": "Tạm dừng: tình huống không an toàn",
                    "outcome": "Nếu làm vậy, nếu giữ bí mật và làm theo người lạ, Phúc có thể bị dụ đến nơi không an toàn. Cảnh dừng ở đây, không mô tả bạo lực.",
                    "reaction": "Phúc cần đến chỗ có người lớn tin cậy. Em có thể nhờ Tổng đài 111 hoặc Công an khi cần."
                },
                "2": {
                    "effect": "isolate",
                    "title": "Gửi tiền không giải quyết được đe dọa",
                    "outcome": "Nếu làm vậy, Phúc vẫn bị gây áp lực dù đã gửi tiền. Không phải lỗi của Phúc.",
                    "reaction": "Hãy tìm người lớn tin cậy và hỗ trợ phù hợp, không tự giải quyết một mình."
                }
            },
            "quiz": {
                "0": {
                    "effect": "safe",
                    "title": "Tuyệt! Đã hiểu kỹ năng",
                    "outcome": "Người lớn tin cậy, Tổng đài 111 hoặc Công an khi cần.",
                    "reaction": "Cùng mang kỹ năng này sang nhiệm vụ mới!"
                },
                "1": {
                    "effect": "isolate",
                    "title": "Em không cần trả tiền để được an toàn",
                    "outcome": "Dừng tương tác nếu an toàn và tìm người lớn giúp.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé."
                },
                "2": {
                    "effect": "isolate",
                    "title": "Đừng tự cô lập",
                    "outcome": "Hãy tìm người lớn đáng tin cậy, 111 hoặc Công an khi cần.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé."
                },
                "3": {
                    "effect": "isolate",
                    "title": "Dừng lại và tìm người hỗ trợ",
                    "outcome": "Không tự làm theo yêu cầu nguy hiểm. Không phải lỗi của em.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé."
                }
            },
            "sources": [
                "KMM",
                "CHILD",
                "111"
            ]
        },
        "S07": {
            "choice": {
                "0": {
                    "effect": "safe",
                    "title": "Cuộc thi cần được kiểm tra!",
                    "outcome": "Linh cùng phụ huynh xác minh đơn vị tổ chức, chưa gửi ảnh hay tiền.",
                    "reaction": "Mình kiểm tra trước rồi mới quyết định."
                },
                "1": {
                    "effect": "privacy",
                    "title": "Ảnh riêng tư có thể bị lộ!",
                    "outcome": "Nếu làm vậy, Linh gửi ảnh và tiền cho người chưa xác minh. Không thể chắc ảnh được dùng đúng mục đích.",
                    "reaction": "Con sẽ dừng gửi và nhờ người lớn hỗ trợ.",
                    "coachName": "Mẹ Linh",
                    "coachRole": "Phụ huynh",
                    "coachLine": "Con cứ nói với mẹ. Mình cùng xác minh cuộc thi, không gửi thêm ảnh hay tiền cho người lạ nhé."
                },
                "2": {
                    "effect": "share",
                    "title": "Cả nhóm cần được bảo vệ!",
                    "outcome": "Linh rủ bạn cùng gửi thông tin; nguy cơ lan sang nhiều bạn.",
                    "reaction": "Tớ sẽ nhắc các bạn dừng lại và hỏi phụ huynh."
                }
            },
            "quiz": {
                "0": {
                    "effect": "safe",
                    "title": "Tuyệt! Đã hiểu kỹ năng",
                    "outcome": "Không vội chuyển tiền, không chia sẻ mã bí mật, không bấm link lạ.",
                    "reaction": "Cùng mang kỹ năng này sang nhiệm vụ mới!"
                },
                "1": {
                    "effect": "isolate",
                    "title": "Có thể kể với người lớn",
                    "outcome": "Không nên tự giữ kín chuyện khiến em lo lắng.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé.",
                    "coachName": "Mẹ Linh",
                    "coachRole": "Phụ huynh",
                    "coachLine": "Con cứ nói với mẹ. Mình cùng xác minh cuộc thi, không gửi thêm ảnh hay tiền cho người lạ nhé."
                },
                "2": {
                    "effect": "privacy",
                    "title": "Thông tin riêng tư cần được bảo vệ",
                    "outcome": "Không chia sẻ mật khẩu, OTP, địa chỉ với người lạ.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé."
                },
                "3": {
                    "effect": "money",
                    "title": "Xác minh trước, không chuyển vội",
                    "outcome": "Hãy dừng giao dịch chưa kiểm chứng.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé."
                }
            },
            "sources": [
                "MODEL",
                "PRIV"
            ]
        },
        "S08": {
            "choice": {
                "0": {
                    "effect": "safe",
                    "title": "Học phí đúng nơi, đúng người!",
                    "outcome": "Vy hỏi giáo viên qua kênh của trường trước khi thanh toán.",
                    "reaction": "May quá, đã xác nhận thông tin!"
                },
                "1": {
                    "effect": "qr",
                    "title": "Bíp! Chuyển nhầm nơi rồi!",
                    "outcome": "Nếu làm vậy, Vy thanh toán qua QR chưa xác minh và tiền có thể đến sai người nhận.",
                    "reaction": "Tớ sẽ nhờ người lớn liên hệ ngân hàng và nhà trường."
                },
                "2": {
                    "effect": "mismatch",
                    "title": "Ảnh đại diện không phải bằng chứng!",
                    "outcome": "Vy tin ảnh quen nhưng chưa biết ai thực sự đang nhắn tin.",
                    "reaction": "Tớ sẽ hỏi trực tiếp giáo viên."
                }
            },
            "quiz": {
                "0": {
                    "effect": "safe",
                    "title": "Tuyệt! Đã hiểu kỹ năng",
                    "outcome": "Chưa đủ căn cứ kết luận an toàn; vẫn cần xác minh.",
                    "reaction": "Cùng mang kỹ năng này sang nhiệm vụ mới!"
                },
                "1": {
                    "effect": "mismatch",
                    "title": "Chưa có báo cáo không đồng nghĩa an toàn",
                    "outcome": "Vẫn cần xác minh nguồn độc lập.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé."
                },
                "2": {
                    "effect": "lock",
                    "title": "Không đọc OTP",
                    "outcome": "Kết quả tra cứu không phải lý do để chia sẻ mã.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé."
                },
                "3": {
                    "effect": "mismatch",
                    "title": "Ứng dụng không bảo lãnh giao dịch",
                    "outcome": "Kết quả tra cứu chỉ hỗ trợ nhận diện rủi ro.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé."
                }
            },
            "sources": [
                "SCHOOL",
                "BCA25"
            ]
        },
        "S09": {
            "choice": {
                "0": {
                    "effect": "safe",
                    "title": "Mã bí mật được giữ kín!",
                    "outcome": "Ông Bình tắt máy và liên hệ nhà mạng qua kênh chính thức.",
                    "reaction": "Mã xác thực của ông vẫn an toàn."
                },
                "1": {
                    "effect": "lock",
                    "title": "Mã OTP không còn bí mật!",
                    "outcome": "Nếu làm vậy, mã bị chia sẻ có thể bị lợi dụng để truy cập hoặc giao dịch.",
                    "reaction": "Ông sẽ nhờ người thân bảo vệ tài khoản qua kênh chính thức."
                },
                "2": {
                    "effect": "lock",
                    "title": "Ứng dụng lạ, quyền truy cập lạ!",
                    "outcome": "Cài ứng dụng chưa xác minh có thể làm lộ thông tin hoặc mất quyền kiểm soát thiết bị.",
                    "reaction": "Ông sẽ dừng cài đặt và nhờ người tin cậy hỗ trợ."
                }
            },
            "quiz": {
                "0": {
                    "effect": "safe",
                    "title": "Tuyệt! Đã hiểu kỹ năng",
                    "outcome": "Công an địa phương hoặc chức năng phản ánh ANTT trên VNeID (nhờ người lớn khi cần).",
                    "reaction": "Cùng mang kỹ năng này sang nhiệm vụ mới!"
                },
                "1": {
                    "effect": "money",
                    "title": "Cẩn thận bẫy lấy lại tiền",
                    "outcome": "Tìm kênh tiếp nhận chính thức, không trả phí cho người chưa xác minh.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé."
                },
                "2": {
                    "effect": "privacy",
                    "title": "Giấy tờ không nên công khai",
                    "outcome": "Giữ bằng chứng và nhờ người lớn hỗ trợ phản ánh qua kênh chính thức.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé."
                },
                "3": {
                    "effect": "mismatch",
                    "title": "Danh xưng không xác minh danh tính",
                    "outcome": "Công an địa phương hoặc phản ánh ANTT trên VNeID là lựa chọn phù hợp.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé."
                }
            },
            "sources": [
                "DN24",
                "BCA25",
                "PRIV"
            ]
        },
        "S10": {
            "choice": {
                "0": {
                    "effect": "safe",
                    "title": "Tài khoản là của mình!",
                    "outcome": "Duy từ chối cho thuê và tìm người lớn hoặc cơ quan phù hợp để hỗ trợ.",
                    "reaction": "Không đổi tài khoản lấy quà!"
                },
                "1": {
                    "effect": "lock",
                    "title": "Tài khoản không còn trong tầm kiểm soát!",
                    "outcome": "Dù không có tiền sẵn, tài khoản cho thuê có thể bị lợi dụng vào hành vi trái pháp luật.",
                    "reaction": "Tớ cần dừng việc cho thuê và tìm hỗ trợ."
                },
                "2": {
                    "effect": "lock",
                    "title": "Quà chưa thấy, nguy cơ đã đến!",
                    "outcome": "Giao mật khẩu và OTP có thể khiến Duy mất quyền kiểm soát tài khoản.",
                    "reaction": "Tớ sẽ không chia sẻ mã và tìm hỗ trợ qua kênh chính thức."
                }
            },
            "quiz": {
                "0": {
                    "effect": "safe",
                    "title": "Tuyệt! Đã hiểu kỹ năng",
                    "outcome": "Có thể bị lợi dụng cho hành vi phạm pháp và chịu trách nhiệm liên quan.",
                    "reaction": "Cùng mang kỹ năng này sang nhiệm vụ mới!"
                },
                "1": {
                    "effect": "pause",
                    "title": "Không phải chuyện phí chơi game",
                    "outcome": "Tài khoản có thể bị lợi dụng cho hành vi phạm pháp.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé."
                },
                "2": {
                    "effect": "pause",
                    "title": "Không chỉ là ảnh đại diện",
                    "outcome": "Nguy cơ nằm ở quyền kiểm soát và trách nhiệm liên quan.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé."
                },
                "3": {
                    "effect": "mismatch",
                    "title": "Thưởng nhiều hay ít đều không làm việc này an toàn",
                    "outcome": "Không cho thuê hoặc giao tài khoản cho người lạ.",
                    "reaction": "Cùng thực hành một hành động an toàn nhé."
                }
            },
            "sources": [
                "BANK",
                "BCA25"
            ]
        }
    };
})(typeof globalThis !== 'undefined' ? globalThis : this);