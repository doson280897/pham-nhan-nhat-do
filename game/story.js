// Cốt truyện kể lại phần hạ giới của Phàm Nhân Tu Tiên bằng lời riêng của game, theo góc nhìn Hàn Lập dù người chơi chọn ai.
// at[map][đợt]: cảnh kể khi bước vào đợt đó lần đầu. Mỗi dòng: [người nói, lời]; '' là lời dẫn. {H} {h}: Hàn Lập, Lập; {U} {u}: Nam Cung Uyển, Uyển.
// who: khóa -> [tên, chân dung]. Phần sau (Linh Giới) chỉ cần thêm map, cảnh và người nói.
window.Truyen = {
  who: {
    han: ['{H}', 'kiem'], uyen: ['{U}', 'van'], mac: ['Mặc Đại Phu', 'khue'], vu: ['Lệ Phi Vũ', 'le'], gia: ['Giả Thiên Long', 'loi'], thien: ['Trần Xảo Thiến', 'yen'], ly: ['Lý Hóa Nguyên', 'lyhn'],
    vuong: ['Vương Thiền', 'mth'], dao: ['Nguyên Dao', 'nguyet'], tu: ['Tử Linh', 'linh'], cuc: ['Cực Âm Tổ Sư', 'chu'], nguyet: ['Ngân Nguyệt', 'ngan'], trong: ['Trọng Thần Sư', 'dtt'], nam: ['Nam Lũng Hầu', 'ttg'], huyet: ['Cổ Ma', 'ma'], xoa: ['Ngân Sí Dạ Xoa', 'tst'], huong: ['Hướng Chi Lễ', 'huong'], phong: ['Phòng Tông Chủ', 'su'], bach: ['Bạch Dao Di', 'bach'], phuong: ['Băng Phượng', 'bp'], ly2: ['Hàn Ly Thượng Nhân', 'hanly'],
  },
  at: {
    tn: { 1: ['101c'], 2: ['102c'], 3: ['103c'], 4: ['104c'], 5: ['105c'], 6: ['106c'], 7: ['107c'], 8: ['108c'], 10: ['110c'] },
    hs: { 1: ['201c'], 2: ['202c'], 3: ['203c'], 4: ['204c'], 5: ['205c'], 6: ['206c'], 7: ['207c'], 9: ['209c'] },
    lt: { 1: ['301c'], 2: ['302c'], 3: ['303c'], 4: ['304c'], 5: ['305c'], 6: ['306c'], 7: ['307c'], 9: ['309c'] },
    ml: { 1: ['401c'], 2: ['402c'], 3: ['403c'], 4: ['404c'], 6: ['406c'], 8: ['408c'] },
    tm: { 1: ['501c'], 2: ['502c'], 3: ['503c'], 4: ['504c'], 6: ['506c'], 8: ['508c'] },
    dt: { 1: ['701c'], 2: ['702c'], 3: ['703c'], 5: ['705c'], 7: ['707c'] },
    cn: { 1: ['601c'], 2: ['602c'], 3: ['603c'], 4: ['604c'], 6: ['606c'] },
    tc: { 1: ['801c'], 2: ['802c'], 3: ['803c'], 5: ['805c'], 7: ['608c'], 9: ['610c'] },
  },
  nu: { '101c': 'Nhiều năm sau, bên bờ biển mây, {U} kể lại chuyện của người đã cùng nàng đi hết con đường tu tiên. Nàng bảo, phải kể từ ngày {H} còn chưa biết tu tiên là gì.' },
  scenes: {
    // Thiên Nam: Thất Huyền Môn
    '101c': [['', 'Một thôn nghèo ở Thiên Nam. {H} mười tuổi, da ngăm, ít nói, được Tam thúc dẫn đi thi vào Thất Huyền Môn. Trong người không có chút tu vi nào, chỉ là một phàm nhân.'], ['han', 'Có cơm no, có tiền gửi về nhà. Vậy là đủ rồi.']],
    '102c': [['', 'Leo núi không kịp giờ, {H} vẫn được Mặc Đại Phu giữ lại Thần Thủ Cốc làm đệ tử, học một bộ khẩu quyết không tên.'], ['mac', 'Mỗi ngày ngồi luyện, đừng hỏi. Luyện không ra gì thì cuốn gói về quê.'], ['', 'Trong bụi cỏ sau núi, cậu nhặt được một chiếc bình nhỏ màu lục, cạy cách nào cũng không mở.']],
    '103c': [['', 'Đêm trăng, chiếc bình tự hút ánh sáng, đọng thành một giọt lục dịch. Nhỏ vào gốc thảo dược, sáng ra cây đã già thêm cả trăm năm.'], ['han', 'Chuyện này, tới chết cũng không được nói với ai.']],
    '104c': [['vu', 'Ta uống Trừu Tủy Hoàn để mạnh lên, cùng lắm sống thêm vài năm. Ngươi đừng nhìn ta kiểu đó.'], ['han', 'Ta có thuốc giảm đau. Không lấy tiền.'], ['', 'Lệ Phi Vũ là người bạn đầu tiên của {H} ở Thất Huyền Môn.']],
    '105c': [['mac', 'Trường Xuân Công của con luyện tới đâu rồi? Lại đây, để sư phụ xem cho kỹ.'], ['', 'Hóa ra bộ khẩu quyết là công pháp tu tiên, và Mặc Đại Phu nuôi cậu chỉ để đoạt lấy thân xác trẻ này.'], ['han', 'Sư phụ dạy con cẩn thận. Con học được rồi.']],
    '106c': [['', 'Trong căn nhà đá, Mặc Đại Phu thua chính đứa trẻ mình nuôi. {H} đọc được di thư, và biết trên đời có tu tiên giả.'], ['', 'Người bạn cùng vào cốc năm xưa đã bị luyện thành một thân xác không hồn. {H} đặt tên là Khúc Hồn, và dẫn theo bên mình.']],
    '107c': [['gia', 'Thất Huyền Môn hôm nay xóa tên! Dã Lang Bang ta có cả tiên sư trợ trận!'], ['', 'Vị tiên sư đó là Kim Quang Thượng Nhân, một tán tu tham vàng. Một đạo hỏa cầu của {H}, trận chiến đổi chiều.']],
    '108c': [['', '{H} từ biệt Lệ Phi Vũ, tới Gia Nguyên thành lo xong chuyện nhà họ Mặc, rồi một mình đi Thái Nam Cốc. Ở đó, tu tiên giả cũng mặc cả từng viên linh thạch.'], ['han', 'Tiên cũng phải ăn cơm.']],
    '110c': [['', 'Một tấm Thăng Tiên Lệnh nhặt được từ người đã chết đưa {H} vào Hoàng Phong Cốc. Tư chất ngụy linh căn, bốn hệ lẫn lộn, cậu bị phân đi trông vườn thuốc.'], ['han', 'Vườn thuốc à? Vậy thì tốt quá.'], ['', 'Muốn Trúc Cơ phải có Trúc Cơ Đan. Muốn có Trúc Cơ Đan, phải vào Huyết Sắc Cấm Địa.']],
    // Huyết Sắc Cấm Địa
    '201c': [['', 'Huyết Sắc Thí Luyện. Bảy phái thả đệ tử vào cấm địa hái linh dược, vào thì đông, ra chẳng còn mấy người.'], ['han', 'Không tranh, không cứu, không nổi bật. Hái xong thì trốn.']],
    '202c': [['thien', 'Ngươi là người đã cứu ta khỏi tay Lục sư huynh? Sao lại đi mà không để lại tên?'], ['han', 'Sư tỷ nhìn lầm người rồi.']],
    '203c': [['', 'Bên đầm nước giữa cấm địa, một nữ đệ tử Yểm Nguyệt Tông đối mặt với Mặc Giao. Nhìn thì trẻ, mà uy áp không giống Luyện Khí chút nào.'], ['uyen', 'Tiểu tử kia, muốn sống thì đứng sau lưng ta.']],
    '204c': [['', 'Mặc Giao chết, hai người mắc kẹt dưới đầm, trúng phải giao độc. Tỉnh lại, không ai dám nhìn ai.'], ['uyen', 'Ta là {U}. Chuyện hôm nay ngươi dám kể ra nửa chữ, ta giết ngươi.'], ['han', 'Tại hạ chưa thấy gì hết.']],
    '205c': [['ly', 'Hái được nhiều linh dược như vậy, vận khí không tệ. Từ nay ngươi là đệ tử của ta.'], ['', 'Nhờ Trúc Cơ Đan và chiếc bình nhỏ, kẻ ngụy linh căn không ai coi trọng đã Trúc Cơ thành công. Sư phụ mới tên Lý Hóa Nguyên.']],
    '206c': [['', 'Yến Linh Bảo mở hội đoạt bảo. Giữa tiệc, Quỷ Linh Môn bày huyết trận, muốn lấy mạng tất cả người có mặt.'], ['vuong', 'Đã nhận thiệp mời thì để máu lại rồi hẵng về.'], ['han', 'Vương Thiền, thiếu chủ Quỷ Linh Môn. Tên này ta nhớ.']],
    '207c': [['', 'Ma đạo sáu tông tràn sang nước Việt. {H} giữ mỏ linh thạch, rồi đánh ở Kim Cổ Nguyên, rồi diệt Hắc Sát Giáo trong hoàng thành. Khi quay về, Hoàng Phong Cốc đã rút đi, bỏ lại những người như cậu.']],
    '209c': [['uyen', 'Gặp lại rồi. Lần này ta không giết ngươi, ngươi cũng đừng tìm ta. Đi đi, càng xa càng tốt.'], ['', 'Dưới mỏ cũ có một truyền tống trận thượng cổ. {H} cầm Đại Na Di Lệnh bước vào, không biết đầu kia là nơi nào.']],
    // Loạn Tinh Hải
    '301c': [['', 'Đầu kia là biển, đảo nhiều như sao. Loạn Tinh Hải, nơi săn yêu thú lấy yêu đan là một nghề.'], ['han', 'Không ai biết ta là ai. Tốt.']],
    '302c': [['dao', 'Ta tên Nguyên Dao. Săn được con thú dưới nước kia thì chia theo công sức, được không?'], ['', 'Chuyến săn hóa ra là cái bẫy của mấy lão già trong đảo. {H} thoát được, còn nhặt thêm một ổ trùng nhỏ biết ăn vàng: Phệ Kim Trùng.']],
    '303c': [['', 'Nhiều năm săn yêu thú, uống yêu đan, bế quan. Trời giáng dị tượng trên một hòn đảo vắng: {H} kết đan.'], ['han', 'Một tảng đá lăn mãi, rồi cũng lên tới lưng núi.']],
    '304c': [['tu', 'Diệu Âm Môn chúng ta trả công bằng một đoạn trúc. Nhìn nhỏ vậy thôi, là Thiên Lôi Trúc đó.'], ['', 'Nhỏ lục dịch qua vạn năm tuổi, thân trúc hóa vàng, sấm chạy trong đốt: Kim Lôi Trúc. {H} luyện nó thành bảy mươi hai thanh Thanh Trúc Phong Vân Kiếm.']],
    '305c': [['', 'Hư Thiên Điện, ba trăm năm mở một lần. Chính ma hai đạo cùng vào, ai cũng nhắm tới Hư Thiên Đỉnh.'], ['cuc', 'Tiểu tử, làm đệ tử của bản tổ sư đi. Hoặc làm khôi lỗi cũng được.']],
    '306c': [['', 'Người lớn đánh nhau, chiếc đỉnh lại rơi vào tay kẻ yếu nhất. {H} ôm Hư Thiên Đỉnh chạy, sau lưng là cả Loạn Tinh Hải.'], ['nguyet', 'Chủ nhân chạy nhanh thật. Ta là Ngân Nguyệt, khí linh thôi, đừng để ý ta.']],
    '307c': [['', 'Giao long Phong Hy ép {H} luyện Phong Lôi Sí cho hắn. Đôi cánh vừa thành, người luyện cũng vừa bay mất.'], ['han', 'Tiền công ta tự lấy rồi.']],
    '309c': [['', 'Quỷ vụ nuốt cả con thuyền, kéo {H} cùng Tử Linh xuống Âm Minh Chi Địa, nơi không dùng được linh lực. Khi tìm được đường ra, trước mặt đã là trời Thiên Nam.'], ['han', 'Gần hai trăm năm rồi. Về nhà thôi.']],
    // Mộ Lan Thảo Nguyên
    '401c': [['', '{H} vào Lạc Vân Tông, tìm một động phủ yên tĩnh. Lôi kiếp qua đi, kẻ trông vườn thuốc năm nào đã là Nguyên Anh lão tổ.'], ['', 'Cùng lúc, trên Mộ Lan Thảo Nguyên, pháp sĩ các bộ lạc kéo quân về phía Thiên Nam.']],
    '402c': [['uyen', 'Ngươi kết anh rồi? Ta còn tưởng ngươi chết ở xó nào.'], ['han', 'Ta tới để không phải nghe tin ngươi gả cho người khác.']],
    '403c': [['trong', 'Thảo nguyên sắp hết linh khí. Thiên Nam rộng như vậy, nhường một nửa thì đã sao?'], ['han', 'Ngươi mang quân tới rồi mới hỏi mượn đất?']],
    '404c': [['', 'Trận Hoàng Long Sơn. Tu sĩ Thiên Nam và pháp sĩ Mộ Lan đánh tới trời đổi màu. Bảy mươi hai đạo kiếm quang xanh làm quân thảo nguyên phải nhớ một cái tên.']],
    '406c': [['', 'Trong chiến loạn, {U} trúng Phong Hồn Chú, ngủ mãi không tỉnh. {H} đặt nàng vào quan tài băng, ngồi bên cạnh suốt một đêm.'], ['han', 'Thuốc giải ở đâu, ta tới đó lấy.']],
    '408c': [['', 'Mộ Lan lui quân, nhưng phía sau họ còn Đột Ngột nhân đuổi tới. {H} không ở lại nghe chuyện chiến công. Có người mời hắn tới Trụy Ma Cốc.']],
    // Trụy Ma Cốc
    '501c': [['nam', 'Trụy Ma Cốc, nơi cổ tu và cổ ma cùng chết. Ta có bản đồ, ngươi có bản lĩnh. Đồ trong đó chia đôi.'], ['han', 'Nam Lũng Hầu đã nói vậy, ta mang theo đường lui của mình.']],
    '502c': [['', 'Trong cốc, vết nứt không gian vô hình như lưỡi dao, bước nhầm một bước là mất nửa người. Hỏa thiềm canh bên dòng nham thạch.'], ['nguyet', 'Chủ nhân, trước mặt ba thước, đừng thở mạnh.']],
    '503c': [['vuong', 'Lại là ngươi! Yến Linh Bảo năm đó để ngươi chạy thoát.'], ['han', 'Năm đó ta chạy. Hôm nay thì chưa chắc ai chạy.']],
    '504c': [['', 'Linh Chúc Quả, thứ quả giúp Nguyên Anh tiến thêm một bước, mọc ngay bên chỗ phong ấn. Ai hái, phong ấn cũng lung lay.'], ['tu', 'Hàn huynh, ta nghe thấy có thứ gì đang cười.']],
    '506c': [['huyet', 'Vạn năm! Cuối cùng cũng có thân xác tự tìm tới cửa!'], ['', 'Cổ ma thoát ra, nuốt Nguyên Anh của từng lão quái một. Đồng đội vừa chia bảo vật giờ chỉ còn là vỏ rỗng.']],
    '508c': [['', '{H} thoát khỏi cốc cùng Linh Chúc Quả và bí thuật luyện Đệ Nhị Nguyên Anh: thân này ngã xuống, còn một mạng khác đứng lên.'], ['han', 'Thêm một mạng thì vẫn nên sợ chết như cũ.']],
    // Đại Tấn
    '701c': [['', '{H} băng qua Thiên Lan thảo nguyên, tới Đại Tấn, đất rộng gấp trăm lần Thiên Nam. Hắn đi tìm cách đánh thức {U}, không tìm phiền phức.'], ['han', 'Phiền phức thì luôn biết đường tìm ta.']],
    '702c': [['', 'Âm La Tông, một trong những tông phái ma đạo lớn của Đại Tấn, nuôi oan hồn trong phướn. Cây Quỷ La Phiên họ lùng khắp nơi lại đang nằm trong túi {H}.'], ['nguyet', 'Chủ nhân nhặt đồ mà không bao giờ hỏi của ai nhỉ.']],
    '703c': [['phong', 'Trả phướn lại, bản tông chủ cho ngươi chết toàn thây.'], ['han', 'Trả rồi vẫn chết, vậy ta giữ lại.']],
    '705c': [['', 'Trốn trong chợ phường thị, {H} đổi tên, đổi mặt, đổi cả giọng nói. Tin tức ở Đại Tấn bán theo cân, tin về Phong Hồn Chú thì đắt hơn linh thạch.'], ['bach', 'Đạo hữu dùng hỏa diễm lạ thật. Có dịp mời tới Tiểu Cực Cung ở phương bắc.']],
    '707c': [['', 'Người của Âm La Tông đuổi theo tới chân trời, rồi bỗng quay đầu. Phía xa, mặt đất nứt ra, một ngọn núi đang từ từ trồi lên.']],
    // Côn Ngô Sơn
    '601c': [['', 'Cả Đại Tấn đang tranh nhau một ngọn núi vừa hiện ra từ lòng đất: Côn Ngô Sơn. {H} vốn không thích chỗ đông người, nhưng chỗ đông người thường có đồ tốt.']],
    '602c': [['nguyet', 'Chủ nhân, ngọn núi này… hình như ta từng ở đây.'], ['', 'Từng bậc đá đều khắc phù trấn. Người xưa dời cả ngọn núi tới không phải để cất bảo vật, mà để nhốt một thứ.']],
    '603c': [['xoa', 'Lão phu tu ba ngàn năm trong thi khí, không ngại thêm vài cái xác tu sĩ.'], ['han', 'Cánh của ngươi bạc thật. Đáng tiền.']],
    '604c': [['', 'Trên đỉnh Trấn Ma Tháp, phân thân của Nguyên Sát Thánh Tổ phá phong ấn. Chính, tà, yêu, lần đầu đứng chung một phía, chỉ để sống.']],
    '606c': [['nguyet', 'Ta nhớ ra mình là ai rồi. Nhớ ra thì phải đi. Chủ nhân đừng để dành giường cho ta.'], ['han', 'Đường dài, giữ mình.'], ['', 'Từ hôm đó, trong tay áo {H} vắng hẳn một giọng nói hay trêu chọc.']],
    // Tiểu Cực Cung
    '801c': [['', 'Phương bắc, băng nguyên không có ngày đêm. {H} nhận lời mời tới Tiểu Cực Cung, đổi công sức lấy mấy loại hàn diễm quý nhất trong cung.'], ['bach', 'Đạo hữu tới đúng lúc. Hoặc rất không đúng lúc.']],
    '802c': [['', 'Vạn Yêu Cốc kéo quân tới. Xa Lão Yêu, một đứa trẻ tết tóc mắt đỏ, thọ nguyên sắp cạn, muốn chiếm Hư Linh Điện vì trong đó có không gian tiết điểm thông lên Linh Giới.'], ['han', 'Trẻ con mà uy áp Hóa Thần. Phải chọn sẵn đường chạy.']],
    '803c': [['phuong', 'Ngọn lửa lạnh trong tay ngươi, giao ra đây.'], ['han', 'Ai gặp ta cũng nói câu này.'], ['', 'Băng Phượng xòe cánh, không gian quanh điện rách ra như giấy.']],
    '805c': [['ly2', 'Tiểu Cực Cung mất điện thì còn xây lại được. Để yêu tộc lấy tiết điểm thì không.'], ['', 'Cung chủ tự hủy Hư Linh Điện. Tiết điểm vỡ tan, Xa Lão Yêu lao mình vào khe nứt không gian, không ai biết sống chết. {H} thoát ra với mấy đóa hàn diễm trong tay áo.']],
    '608c': [['', 'Nhiều năm sau, trong động phủ cũ, quan tài băng tan. {U} mở mắt.'], ['uyen', 'Ngươi già đi rồi.'], ['han', 'Nàng ngủ lâu quá.'], ['', 'Ngoài động, mây tụ, sấm rền. {H} bước qua cửa Hóa Thần.']],
    '610c': [['huong', 'Linh khí hạ giới cạn rồi, Hóa Thần là hết đường. Muốn đi tiếp phải tìm không gian tiết điểm mà sang Linh Giới. Mười người đi, chín người không tới.'], ['han', 'Từ thôn nghèo tới đây, lần nào chẳng là đường một phần mười.'], ['', '{H} mài lại bảy mươi hai thanh kiếm, tưới vườn thuốc lần cuối, rồi ngẩng nhìn trời. Hạ giới tới đây là hết. Chuyện phi thăng, để lần sau kể.']],
  },
};
/* tranh */ window.Truyen.pic = {'101c': 'tr_101c', '101d': 'tr_101d', '102c': 'tr_102c', '102d': 'tr_102d', '103c': 'tr_103c', '103d': 'tr_103d', '104c': 'tr_104c', '104d': 'tr_104d', '105c': 'tr_105c', '105d': 'tr_105d', '106c': 'tr_106c', '106d': 'tr_106d', '107c': 'tr_107c', '107d': 'tr_107d', '108c': 'tr_108c', '108d': 'tr_108d', '110c': 'tr_110c', '110d': 'tr_110d', '201c': 'tr_201c', '201d': 'tr_201d', '202c': 'tr_202c', '202d': 'tr_202d', '203c': 'tr_203c', '203d': 'tr_203d', '204c': 'tr_204c', '204d': 'tr_204d', '205c': 'tr_205c', '205d': 'tr_205d', '206c': 'tr_206c', '206d': 'tr_206d', '207c': 'tr_207c', '207d': 'tr_207d', '209c': 'tr_209c', '209d': 'tr_209d', '301c': 'tr_301c', '301d': 'tr_301d', '302c': 'tr_302c', '302d': 'tr_302d', '303c': 'tr_303c', '303d': 'tr_303d', '304c': 'tr_304c', '304d': 'tr_304d', '305c': 'tr_305c', '306c': 'tr_306c', '306d': 'tr_306d', '307c': 'tr_307c', '307d': 'tr_307d', '309c': 'tr_309c', '309d': 'tr_309d', '401c': 'tr_401c', '401d': 'tr_401d', '402c': 'tr_402c', '402d': 'tr_402d', '403c': 'tr_403c', '403d': 'tr_403d', '404c': 'tr_404c', '404d': 'tr_404d', '406c': 'tr_406c', '406d': 'tr_406d', '408c': 'tr_408c', '408d': 'tr_408d', '501c': 'tr_501c', '501d': 'tr_501d', '502c': 'tr_502c', '503c': 'tr_503c', '504c': 'tr_504c', '504d': 'tr_504d', '506c': 'tr_506c', '508c': 'tr_508c', '508d': 'tr_508d', '601c': 'tr_601c', '601d': 'tr_601d', '602c': 'tr_602c', '603c': 'tr_603c', '603d': 'tr_603d', '604c': 'tr_604c', '606c': 'tr_606c', '606d': 'tr_606d', '608c': 'tr_608c', '608d': 'tr_608d', '610c': 'tr_610c', '610d': 'tr_610d', '701c': 'tr_701c', '701d': 'tr_701d', '702c': 'tr_702c', '702d': 'tr_702d', '703c': 'tr_703c', '703d': 'tr_703d', '705c': 'tr_705c', '705d': 'tr_705d', '707c': 'tr_707c', '801c': 'tr_801c', '801d': 'tr_801d', '802c': 'tr_802c', '803c': 'tr_803c', '803d': 'tr_803d', '805c': 'tr_805c', '805d': 'tr_805d'}; // ve/that/tranh.py ghi
