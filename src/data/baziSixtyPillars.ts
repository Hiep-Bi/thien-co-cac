import { ElementName } from "../utils/fiveElements";

export interface SixtyDayPillarProfile {
  canChi: string;
  title: string;
  essence: string;
  spouse: string;
}

// ALL 60 Classical Day Pillars (Lục Thập Hoa Giáp Nhật Trụ — index 0 = Giáp Tý .. 59 = Quý Hợi)
export const SIXTY_DAY_PILLARS: SixtyDayPillarProfile[] = [
  // 0-9: Giáp Tý -> Quý Dậu
  {
    canChi: "Giáp Tý",
    title: "Cây Lớn Đón Nước Đêm",
    essence: "Tâm sáng, học rộng hiểu sâu, có quý nhân âm thầm nâng đỡ từ gốc nhưng đôi khi hay suy nghĩ nhiều cho người khác.",
    spouse: "Bạn đời thường tinh tế, biết quan tâm bằng hành động nhẹ nhàng và là chỗ dựa tinh thần rất êm.",
  },
  {
    canChi: "Ất Sửu",
    title: "Cỏ Non Trên Đất Ẩm",
    essence: "Bề ngoài dịu dàng nhưng ý chí cực lì, càng làm việc cần sự kiên nhẫn và tích lũy tài sản thực tế càng thắng đậm.",
    spouse: "Chuộng sự chung thủy, thực tế; tình cảm không phô trương nhưng bền chặt qua năm tháng.",
  },
  {
    canChi: "Bính Dần",
    title: "Mặt Trời Mọc Rừng Xuân",
    essence: "Nhiệt huyết sáng rực, hào phóng và có tài truyền cảm hứng; càng ở môi trường năng động càng bật nhanh.",
    spouse: "Cặp đôi sôi nổi, giàu trải nghiệm; biết chia sẻ lý tưởng chung sẽ càng ở bên nhau càng vượng.",
  },
  {
    canChi: "Đinh Mão",
    title: "Ánh Đèn Sưởi Vườn Hoa",
    essence: "Sắc sảo, giàu cảm xúc nghệ thuật và trực giác chuẩn; dễ gặp người lớn tuổi hoặc quý nhân chỉ lối mát tay.",
    spouse: "Tình cảm ấm áp, lãng mạn và tinh tế; hợp người nhẹ nhàng, biết lắng nghe và trân trọng giá trị gia đình.",
  },
  {
    canChi: "Mậu Thìn",
    title: "Núi Cao Chứa Kho Rồng",
    essence: "Khí chất vững chãi, trọng chữ tín và có duyên giữ tài sản lớn; thích tự quyết định nhịp sống của mình.",
    spouse: "Bạn đời có năng lực thực tế hoặc cá tính rõ ràng; tôn trọng vai trò của nhau sẽ dựng cơ nghiệp lớn.",
  },
  {
    canChi: "Kỷ Tỵ",
    title: "Đất Ấm Nắng Đầu Hè",
    essence: "Thông minh, tháo vát và khéo xoay xở tài chính; vừa có đầu óc tính toán vừa có sự chu đáo hiếm thấy.",
    spouse: "Tình cảm nồng hậu, luôn muốn lo lắng chu toàn cho tổ ấm; cần dành thêm thời gian thư giãn cùng nhau.",
  },
  {
    canChi: "Canh Ngọ",
    title: "Kiếm Rèn Trong Lửa Sáng",
    essence: "Thẳng tính, hành động nhanh và giàu tinh thần trách nhiệm; càng qua thử thách lớn càng tỏa uy tín mạnh.",
    spouse: "Bạn đời thường nhanh nhẹn, có ngoại hình hoặc khí chất nổi bật; nhường lời khi tranh luận sẽ cực kỳ hạnh phúc.",
  },
  {
    canChi: "Tân Mùi",
    title: "Ngọc Quý Trong Vườn Ấm",
    essence: "Có gu thẩm mỹ tinh tế, tiêu chuẩn cao và khả năng nhìn ra giá trị thật; thích sự gọn gàng, chuẩn mực.",
    spouse: "Coi trọng sự ân cần và tinh tế trong từng chi tiết đời thường; gia đạo thiên về bình yên, ấm cúng.",
  },
  {
    canChi: "Nhâm Thân",
    title: "Sông Dài Chảy Từ Nguồn Vàng",
    essence: "Đầu óc lanh lợi, học một hiểu mười và cực nhạy với xu hướng mới; đi xa hoặc giao thương rộng càng dễ phát.",
    spouse: "Bạn đời thông minh, giỏi trò chuyện và hay mang lại góc nhìn mới mẻ cho cuộc sống chung.",
  },
  {
    canChi: "Quý Dậu",
    title: "Suối Trong Rửa Ngọc Thu",
    essence: "Tư duy sắc nét, trực giác nhạy và có nét duyên thanh lịch; làm chuyên môn sâu hoặc dịch vụ cao cấp rất nổi bật.",
    spouse: "Yêu bằng sự tinh tế và cầu toàn nhẹ; khi học cách tin tưởng thoải mái, tình cảm ngọt ngào lâu bền.",
  },

  // 10-19: Giáp Tuất -> Quý Mùi
  {
    canChi: "Giáp Tuất",
    title: "Cây Quý Trên Đồi Kho Báu",
    essence: "Sống nghĩa khí, trọng gia đình và có năng khiếu xây dựng tài sản bền vững từ tuổi 30 trở đi.",
    spouse: "Bạn đời thực tế, biết vun vén hậu phương và cùng bạn giữ nhịp tài chính gia đình rất chắc.",
  },
  {
    canChi: "Ất Hợi",
    title: "Hoa Nở Bên Dòng Nước Lành",
    essence: "Mềm dẻo, nhân hậu và giàu trí tưởng tượng; hay gặp may mắn bất ngờ nhờ thiện cảm và cách sống tử tế.",
    spouse: "Tình cảm nhẹ nhàng, thấu hiểu sâu; dễ tìm thấy cảm giác bình yên ngay trong những điều giản dị.",
  },
  {
    canChi: "Bính Tý",
    title: "Ánh Nắng Soi Mặt Hồ Đêm",
    essence: "Bên ngoài rạng rỡ nhưng bên trong rất sâu sắc và biết giữ chừng mực; có duyên với vị thế quản lý hoặc danh tiếng.",
    spouse: "Bạn đời chững chạc, khéo giữ phép tắc; sự tôn trọng lẫn nhau giúp cả hai cùng tiến rất xa.",
  },
  {
    canChi: "Đinh Sửu",
    title: "Lửa Nhỏ Trong Kho Vàng",
    essence: "Kín đáo, bền bỉ và giỏi tích lũy âm thầm; không thích ồn ào nhưng một khi đã ra tay thường rất chắc thắng.",
    spouse: "Chân thành, thực tế và biết chăm lo dài lâu; tình cảm càng về trung niên càng đậm sâu.",
  },
  {
    canChi: "Mậu Dần",
    title: "Núi Hùng Giữa Rừng Xanh",
    essence: "Bản lĩnh mạnh, thích chinh phục mục tiêu lớn và có tố chất lãnh đạo tự nhiên; không chịu sống mờ nhạt.",
    spouse: "Bạn đời có cá tính độc lập và khí chất rõ; cần thống nhất nguyên tắc chung để cùng song hành đẹp.",
  },
  {
    canChi: "Kỷ Mão",
    title: "Đất Vườn Ươm Chồi Xuân",
    essence: "Khéo léo, nhanh ý và có năng lực giải quyết vấn đề mềm mỏng; dễ tạo thiện cảm với cả cấp trên lẫn khách hàng.",
    spouse: "Duyên tình tinh tế, nhiều cảm xúc; đôi lúc hơi nhạy cảm nên sự thẳng thắn dịu dàng là liều thuốc tốt nhất.",
  },
  {
    canChi: "Canh Thìn",
    title: "Bảo Kiếm Hội Rồng (Khôi Canh)",
    essence: "Khí chất cương trực, tư duy sắc bén và quyết đoán hiếm có; càng gánh trọng trách lớn càng bộc lộ tài năng.",
    spouse: "Hợp người hiểu chuyện, rộng lượng và tôn trọng hoài bão của nhau; cùng nhau gây dựng sự nghiệp rất mạnh.",
  },
  {
    canChi: "Tân Tỵ",
    title: "Vàng Tinh Luyện Qua Lửa Hồng",
    essence: "Sắc sảo, tham vọng ngầm và biết nắm bắt thời cơ; càng ở môi trường chuyên nghiệp cạnh tranh càng nổi trội.",
    spouse: "Bạn đời có năng lực hoặc địa vị tốt; đôi bên cùng nâng tầm nhau cả về tư duy lẫn cuộc sống.",
  },
  {
    canChi: "Nhâm Ngọ",
    title: "Dòng Nước Giao Ánh Mặt Trời",
    essence: "Năng động, nhạy cơ hội kiếm tiền và có óc kinh doanh tự nhiên; vừa linh hoạt vừa giàu năng lượng tích cực.",
    spouse: "Tình cảm nồng ấm, sôi nổi và hay cùng nhau tạo nên nhiều kỷ niệm đẹp về tài chính lẫn trải nghiệm.",
  },
  {
    canChi: "Quý Mùi",
    title: "Mưa Dịu Thấm Đất Mùa Hè",
    essence: "Nhẹ nhàng bên ngoài nhưng nguyên tắc vững bên trong; giỏi quan sát tâm lý người khác và kiên trì đường dài.",
    spouse: "Coi trọng sự chân thành, ổn định và biết chia sẻ gánh nặng đời thường; gia đạo ấm áp theo năm tháng.",
  },

  // 20-29: Giáp Thân -> Quý Tỵ
  {
    canChi: "Giáp Thân",
    title: "Gỗ Tốt Qua Tay Thợ Rèn",
    essence: "Thông minh, năng động và thích đổi mới; càng dám bước ra khỏi vùng an toàn sớm thì thành tựu càng rực rỡ.",
    spouse: "Bạn đời quyết đoán, sắc sảo và hay thúc đẩy bạn tiến bộ; giữ lời nói mềm mại sẽ cực kỳ bền chặt.",
  },
  {
    canChi: "Ất Dậu",
    title: "Cành Hoa Đứng Vững Trong Gió",
    essence: "Nhạy bén, phản xạ nhanh và có gu thẩm mỹ sắc nét; bề ngoài mềm mỏng nhưng quyết định rất dứt khoát.",
    spouse: "Có duyên với người gọn gàng, có năng lực rõ; tránh để áp lực công việc ảnh hưởng đến sự dịu dàng ở nhà.",
  },
  {
    canChi: "Bính Tuất",
    title: "Hoàng Hôn Rực Sáng Triền Đồi",
    essence: "Chân thành, rộng lượng và có duyên tích lũy hậu phúc; càng sống tử tế và giữ uy tín càng được nhiều người giúp.",
    spouse: "Bạn đời thật thà, ấm áp và giàu trách nhiệm; mái ấm là nguồn năng lượng lớn nhất của bạn.",
  },
  {
    canChi: "Đinh Hợi",
    title: "Ánh Sao Phản Chiếu Biển Đêm",
    essence: "Trí tuệ sâu sắc, giàu lòng trắc ẩn và có quý nhân tự nhiên che chở; hợp công việc đòi hỏi sự tinh tường.",
    spouse: "Tình cảm sâu lắng, chung thủy và rất tôn trọng cảm xúc của nhau; dễ tìm được tri kỷ đúng nghĩa.",
  },
  {
    canChi: "Mậu Tý",
    title: "Núi Đá Ôm Suối Tài Lộc",
    essence: "Đầu óc thực tế, cực nhạy với bài toán tiền bạc và hiệu quả; làm việc có kế hoạch rõ ràng và biết giữ của.",
    spouse: "Bạn đời khéo léo, nhanh nhẹn và hỗ trợ đắc lực cho tài chính lẫn nhịp sống gia đình.",
  },
  {
    canChi: "Kỷ Sửu",
    title: "Đất Dày Tụ Phúc Bền Lâu",
    essence: "Điềm tĩnh, kiên định và làm đâu chắc đó; không cần ồn ào phô trương nhưng tích lũy cực kỳ đáng nể.",
    spouse: "Đời sống vợ chồng đầm ấm, thực tế; thêm những buổi hẹn nhỏ đổi gió sẽ giữ lửa tình luôn tươi.",
  },
  {
    canChi: "Canh Dần",
    title: "Búa Vàng Khai Mở Rừng Xuân",
    essence: "Chủ động, gan dạ và giỏi nhìn ra cơ hội kinh doanh mới; hợp môi trường cần sự xông pha và quyết đoán.",
    spouse: "Bạn đời năng động, có chí tiến thủ; khi cùng chung mục tiêu tài chính sẽ phối hợp cực kỳ ăn ý.",
  },
  {
    canChi: "Tân Mão",
    title: "Ngọc Bích Giữa Vườn Xuân",
    essence: "Duyên dáng, tinh ý và cực có lộc giao tiếp, buôn bán hoặc thẩm mỹ; biết biến cái đẹp thành giá trị thật.",
    spouse: "Tình cảm lãng mạn, nhẹ nhàng và biết chiều chuộng cảm xúc của nhau.",
  },
  {
    canChi: "Nhâm Thìn",
    title: "Biển Lớn Gặp Rồng (Khôi Canh)",
    essence: "Tầm nhìn xa, khí phách mạnh mẽ và dám nghĩ việc lớn; càng trải qua sóng gió càng tỏa bản lĩnh thủ lĩnh.",
    spouse: "Cần sự tôn trọng tự do và bình đẳng tuyệt đối; gặp người cùng tần số sẽ tạo nên cặp đôi rất mạnh.",
  },
  {
    canChi: "Quý Tỵ",
    title: "Mưa Ấm Dưới Nắng Sáng",
    essence: "Thông minh, linh hoạt và cực có duyên gặp thời cơ tài chính; biết mềm dẻo đúng lúc để đạt mục tiêu lớn.",
    spouse: "Bạn đời sôi nổi, mang lại năng lượng ấm áp và thường giúp cuộc sống của bạn rực rỡ hơn.",
  },

  // 30-39: Giáp Ngọ -> Quý Mão
  {
    canChi: "Giáp Ngọ",
    title: "Cây Xanh Đón Nắng Chính Ngọ",
    essence: "Sáng tạo dồi dào, thẳng thắn và tràn đầy nhiệt huyết; tỏa sáng khi được tự do thể hiện cá tính và tài năng.",
    spouse: "Tình cảm chân thành, sôi nổi; học cách lắng nghe chậm lại một nhịp sẽ làm cả hai gắn bó sâu hơn.",
  },
  {
    canChi: "Ất Mùi",
    title: "Cây Thảo Bám Rễ Đất Ấm",
    essence: "Điềm đạm, bền bỉ và khéo vun vén nguồn lực; có khả năng gây dựng cuộc sống sung túc bằng sự tỉ mỉ.",
    spouse: "Bạn đời hiền hòa, chu đáo và biết chăm chút cho mái ấm; càng sống lâu càng thương nhau nhiều.",
  },
  {
    canChi: "Bính Thân",
    title: "Nắng Chiều Chiếu Dòng Sông",
    essence: "Lanh lợi, thích dịch chuyển và giỏi nắm bắt xu hướng; càng mở rộng kết nối bên ngoài tài lộc càng mở.",
    spouse: "Bạn đời hoạt bát, nhanh trí và thích cùng bạn khám phá những chân trời mới.",
  },
  {
    canChi: "Đinh Dậu",
    title: "Ngọn Đèn Soi Châu Ngọc",
    essence: "Tinh tế, có gu thẩm mỹ sắc sảo và cực có duyên với quý nhân lẫn lộc kinh doanh từ những sản phẩm tinh xảo.",
    spouse: "Duyên tình đẹp, dễ gặp người thanh lịch và biết trân trọng sự chân thành của bạn.",
  },
  {
    canChi: "Mậu Tuất",
    title: "Thành Lũy Vững Chắc (Khôi Canh)",
    essence: "Trung thực, kiên cường và giữ nguyên tắc cực vững; một khi đã nhận trách nhiệm sẽ làm tới cùng.",
    spouse: "Bạn đời trọng nghĩa tình và bền lòng; giữ sự mềm mỏng trong sinh hoạt hằng ngày sẽ rất ấm êm.",
  },
  {
    canChi: "Kỷ Hợi",
    title: "Đất Phù Sa Gặp Nguồn Nước",
    essence: "Ôn hòa, rộng lượng và có duyên tài lộc tự nhiên; sống chân thành nên hay nhận được phúc báo bất ngờ.",
    spouse: "Gia đạo hòa thuận, ấm cúng; bạn đời thường thiện lành và biết cùng bạn vun đắp tương lai.",
  },
  {
    canChi: "Canh Tý",
    title: "Kim Sáng Tắm Suối Trong",
    essence: "Tư duy sắc bén, ăn nói gãy gọn và giàu óc sáng tạo thực tế; thích làm chủ chuyên môn và không ngại cải tiến.",
    spouse: "Bạn đời tinh ý, sống tình cảm; khi bạn chia sẻ tâm tư cởi mở hơn, hai người sẽ cực kỳ đồng điệu.",
  },
  {
    canChi: "Tân Sửu",
    title: "Châu Báu Ẩn Trong Kho Đất",
    essence: "Trầm tĩnh, kiên trì và có chiều sâu nội lực; càng ngoài 30 tuổi càng bộc lộ bản lĩnh và tích sản vững.",
    spouse: "Tình cảm bền bỉ, đáng tin cậy và ít sóng gió; chú trọng hành động chăm sóc hơn lời nói hoa mỹ.",
  },
  {
    canChi: "Nhâm Dần",
    title: "Dòng Sông Nuôi Rừng Xuân",
    essence: "Phóng khoáng, hào sảng và giàu năng lượng sáng tạo; hợp đi mở thị trường, kinh doanh hoặc dẫn dắt ý tưởng mới.",
    spouse: "Bạn đời rộng rãi, hài hước và ủng hộ những bước đi táo bạo của bạn.",
  },
  {
    canChi: "Quý Mão",
    title: "Mưa Xuân Tưới Vườn Hoa",
    essence: "Khéo léo, giàu cảm xúc nghệ thuật và có thiên phú giao tiếp ấm áp; dễ được người xung quanh yêu quý.",
    spouse: "Tình yêu dịu dàng, lãng mạn và đầy sự thấu cảm; gia đạo nhiều niềm vui tinh thần.",
  },

  // 40-49: Giáp Thìn -> Quý Sửu
  {
    canChi: "Giáp Thìn",
    title: "Đại Thụ Vươn Trên Đất Rồng",
    essence: "Tư duy thực tế, giàu ý chí vươn lên và có duyên tạo dựng cơ nghiệp vững chắc; giỏi cân bằng ước mơ và tài chính.",
    spouse: "Bạn đời có thực lực và biết nhìn xa; cùng nhau hoạch định tài sản dài hạn rất thuận lợi.",
  },
  {
    canChi: "Ất Tỵ",
    title: "Hoa Nở Dưới Ánh Nắng Hè",
    essence: "Sáng tạo nhanh nhạy, hoạt ngôn và rất có duyên với công chúng, thương hiệu hoặc kinh doanh dịch vụ.",
    spouse: "Tình cảm tươi mới, nhiều năng lượng; giữ sự kiên nhẫn khi bận rộn sẽ giữ lửa tình bền lâu.",
  },
  {
    canChi: "Bính Ngọ",
    title: "Mặt Trời Rực Rỡ Giữa Trưa",
    essence: "Khí thế mạnh mẽ, sống thẳng thắn hết mình và có sức hút bẩm sinh; tiết chế nóng vội một nhịp sẽ thắng rất lớn.",
    spouse: "Tình cảm nồng nhiệt, rõ ràng; hợp người điềm đạm biết cân bằng nhịp độ cho bạn.",
  },
  {
    canChi: "Đinh Mùi",
    title: "Lửa Ấm Trong Lò Đất Mộc",
    essence: "Chăm chỉ, tinh tế và biết nuôi dưỡng thành quả bền bỉ; có duyên với ẩm thực, thủ công, giáo dục hoặc tài chính.",
    spouse: "Mái ấm ấm áp, coi trọng bữa cơm gia đình và sự gắn kết chân thành giữa các thành viên.",
  },
  {
    canChi: "Mậu Thân",
    title: "Núi Đá Ẩn Mỏ Kim Quý",
    essence: "Thông minh thực chiến, có tài sáng tạo ra giá trị kinh tế rõ ràng và thích tự do phát triển chuyên môn.",
    spouse: "Bạn đời linh hoạt, vui tính và hay giúp bạn mở rộng góc nhìn mới trong cuộc sống.",
  },
  {
    canChi: "Kỷ Dậu",
    title: "Đất Vàng Sinh Ngọc Sáng",
    essence: "Chuẩn mực, khéo tay, có gu thẩm mỹ đẹp và giỏi kiếm tiền từ tay nghề hoặc chuyên môn tinh gọn.",
    spouse: "Tình cảm tinh tế, hài hòa; đôi bên cùng coi trọng chất lượng sống và sự văn minh.",
  },
  {
    canChi: "Canh Tuất",
    title: "Kiếm Vàng Trấn Ải (Khôi Canh)",
    essence: "Chính trực, bản lĩnh cao và có tinh thần bảo vệ người thân mạnh mẽ; càng trưởng thành càng có uy tín lớn.",
    spouse: "Bạn đời trung hậu, vững vàng; giảm bớt sự cứng nhắc trong lời nói sẽ làm tổ ấm cực kỳ êm đẹp.",
  },
  {
    canChi: "Tân Hợi",
    title: "Ngọc Sáng Giữa Dòng Suối Trong",
    essence: "Thanh cao, thông minh và có sức sáng tạo tinh tế; không thích xô bồ nhưng luôn nổi bật nhờ chất lượng riêng.",
    spouse: "Tình cảm dịu nhẹ, văn minh và giàu sự thấu hiểu; hợp người có chiều sâu tâm hồn.",
  },
  {
    canChi: "Nhâm Tý",
    title: "Sóng Lớn Biển Sâu",
    essence: "Nội lực cực mạnh, tư duy độc lập và hoài bão lớn; biết đặt kỷ luật và mục tiêu rõ sẽ tạo bước ngoặt lớn.",
    spouse: "Tình cảm sâu sắc và bảo vệ người thương hết mực; cần chia sẻ quyền quyết định bình đẳng để cùng vui.",
  },
  {
    canChi: "Quý Sửu",
    title: "Suối Ngầm Chảy Qua Đất Dày",
    essence: "Trầm ổn, kín đáo và cực kỳ kiên nhẫn; có khả năng giải quyết việc khó âm thầm mà chắc chắn.",
    spouse: "Bạn đời thực tế, trách nhiệm và chung thủy; càng đi cùng nhau lâu càng thấy giá trị của sự bình yên.",
  },

  // 50-59: Giáp Dần -> Quý Hợi
  {
    canChi: "Giáp Dần",
    title: "Cổ Thụ Đắc Lộc Mùa Xuân",
    essence: "Tự chủ mạnh mẽ, chính trực và giàu sức bật; thích tự xây dựng sự nghiệp theo cách của riêng mình.",
    spouse: "Bạn đời có cá tính và chính kiến rõ; khi tôn trọng không gian riêng của nhau sẽ rất bền.",
  },
  {
    canChi: "Ất Mão",
    title: "Rừng Hoa Đắc Lộc Thanh Xuân",
    essence: "Nhạy cảm thẩm mỹ, khéo giao tiếp và có sức sống dẻo dai đáng nể; dễ xây dựng cộng đồng yêu mến xung quanh.",
    spouse: "Tình cảm nhẹ nhàng, tinh tế và giàu sự đồng hành như đôi bạn tri kỷ.",
  },
  {
    canChi: "Bính Thìn",
    title: "Nắng Sáng Trên Rồng Lớn",
    essence: "Quang minh, tầm nhìn rộng và biết cân bằng giữa đam mê với thực tế; hậu vận thường rất vững và sáng.",
    spouse: "Bạn đời đĩnh đạc, đáng tin cậy và cùng bạn tạo dựng nền tảng gia đình khang trang.",
  },
  {
    canChi: "Đinh Tỵ",
    title: "Ngọn Lửa Bền Giữa Mùa Hạ",
    essence: "Nhạy bén, nhiệt thành và có trực giác kinh doanh tốt; càng biết quản lý cảm xúc lúc căng thẳng càng dễ thành công.",
    spouse: "Tình cảm sâu đậm, sôi nổi; giữ sự dịu dàng trong giao tiếp hằng ngày sẽ giúp tình yêu luôn mới.",
  },
  {
    canChi: "Mậu Ngọ",
    title: "Núi Cao Đón Ánh Thái Dương",
    essence: "Khí chất mạnh, trọng danh dự và giàu nhiệt huyết bảo vệ gia đình; càng rèn sự điềm tĩnh càng dễ nắm quyền lớn.",
    spouse: "Bạn đời ấm áp, nhiệt tình và có sức ảnh hưởng tích cực đến tinh thần của bạn.",
  },
  {
    canChi: "Kỷ Mùi",
    title: "Đất Vượng Giữa Mùa Hè",
    essence: "Kiên trì, tự lực và sống rất có tình có nghĩa; làm việc chắc chắn, càng về sau uy tín càng cao.",
    spouse: "Coi trọng sự gắn kết gia đình và nếp sống ổn định; cần tránh ôm hết lo toan vào một mình.",
  },
  {
    canChi: "Canh Thân",
    title: "Kiếm Báu Đắc Lộc Thu Sang",
    essence: "Sắc bén, hành động dứt khoát và có năng lực giải quyết khủng hoảng cực nhanh; không ngại cạnh tranh sòng phẳng.",
    spouse: "Bạn đời lanh lợi, độc lập; nhường nhịn nhau một bước khi tranh luận sẽ giúp tình cảm cực kỳ vững.",
  },
  {
    canChi: "Tân Dậu",
    title: "Châu Ngọc Thuần Khiết",
    essence: "Chuẩn xác, tự trọng cao và có gu thẩm mỹ sắc nét; thích sự hoàn hảo tinh gọn và dễ đứng đầu chuyên môn.",
    spouse: "Tình cảm đòi hỏi sự tinh tế và tôn trọng; cởi mở đón nhận nét dễ thương tự nhiên của đối phương sẽ rất hạnh phúc.",
  },
  {
    canChi: "Nhâm Tuất",
    title: "Biển Rộng Gặp Đê Vững",
    essence: "Tư duy chiến lược, biết giữ chừng mực và có duyên quản lý tài sản hoặc dự án quy mô lớn.",
    spouse: "Bạn đời chững chạc, thực tế và mang lại cảm giác an tâm lâu dài cho tổ ấm.",
  },
  {
    canChi: "Quý Hợi",
    title: "Suối Lớn Hòa Vào Biển Khơi",
    essence: "Thông minh sâu sắc, trí tưởng tượng phong phú và trái tim rộng mở; càng có mục tiêu rõ ràng càng đi xa.",
    spouse: "Tình cảm chân thành, giàu cảm xúc và dễ kết nối sâu về mặt tinh thần.",
  },
];

// ALL 12 Birth Hours (12 Canh Giờ — 24 hours coverage)
export interface HourBranchProfile {
  branchIdx: number;
  periodTitle: string;
  energyPeak: string;
  hiddenTalent: string;
  lateLifeSignature: string;
}

export const TWELVE_HOUR_PROFILES: HourBranchProfile[] = [
  {
    branchIdx: 0,
    periodTitle: "Giờ Tý (23:00–00:59 · Khởi Dương Nửa Đêm)",
    energyPeak: "Tư duy bén nhạy nhất về đêm hoặc lúc yên tĩnh một mình",
    hiddenTalent: "Nhạy với cơ hội ngầm, trực giác sâu và khả năng tự học, nhìn ra hướng đi ít người thấy.",
    lateLifeSignature: "Hậu vận linh hoạt, đầu óc giữ được sự minh mẫn lâu dài; con cháu hoặc lớp kế cận thường thông minh, nhanh ý.",
  },
  {
    branchIdx: 1,
    periodTitle: "Giờ Sửu (01:00–02:59 · Tàng Khố Canh Khuya)",
    energyPeak: "Sức bền âm thầm, càng về sau càng tăng tốc chắc chắn",
    hiddenTalent: "Khả năng tích lũy tài sản bền bỉ, quản lý chi tiết chặt chẽ và kiên trì tới khi gặt quả ngọt.",
    lateLifeSignature: "Tuổi xế chiều nổi bật ở sự đủ đầy, có tài sản tích lũy ổn định và mái ấm kín đáo, bình yên.",
  },
  {
    branchIdx: 2,
    periodTitle: "Giờ Dần (03:00–04:59 · Hừng Đông Khai Mở)",
    energyPeak: "Năng lượng buổi sáng mạnh, thích khởi đầu việc mới sớm",
    hiddenTalent: "Tinh thần tiên phong, dám nghĩ lớn và có sức ảnh hưởng tích cực mỗi khi đứng ra dẫn dắt.",
    lateLifeSignature: "Hậu vận vẫn giữ khí thế năng động, không chịu ngồi yên; hay truyền cảm hứng hoặc cố vấn cho thế hệ sau.",
  },
  {
    branchIdx: 3,
    periodTitle: "Giờ Mão (05:00–06:59 · Bình Minh Rạng Rỡ)",
    energyPeak: "Sáng sớm tinh khôi là lúc đầu óc sáng tạo và duyên giao tiếp lên cao nhất",
    hiddenTalent: "Gu thẩm mỹ tinh tế, lời nói dễ đi vào lòng người và khả năng xây mạng lưới quan hệ bền.",
    lateLifeSignature: "Tuổi về sau nhẹ nhàng, nhiều niềm vui tinh thần, thích chăm hoa cỏ, nghệ thuật hoặc sum vầy bên người thân.",
  },
  {
    branchIdx: 4,
    periodTitle: "Giờ Thìn (07:00–08:59 · Rồng Vươn Nắng Sớm)",
    energyPeak: "Khung giờ sáng sớm đến trưa — làm việc có tầm nhìn và khí thế cao",
    hiddenTalent: "Khả năng gom nguồn lực, tổ chức công việc quy mô và tích trữ tài lộc bền lâu.",
    lateLifeSignature: "Hậu vận khang trang, có tiếng nói trong gia đình lẫn cộng đồng và dễ để lại nền tảng vững cho con cháu.",
  },
  {
    branchIdx: 5,
    periodTitle: "Giờ Tỵ (09:00–10:59 · Nắng Sáng Sắc Bén)",
    energyPeak: "Phản xạ nhanh nhạy giữa buổi sáng, cực giỏi chốt giao dịch và kết nối",
    hiddenTalent: "Đầu óc chiến lược linh hoạt, nhạy với kinh doanh, truyền thông và biết xoay chuyển tình thế khéo.",
    lateLifeSignature: "Tuổi 56+ sống chủ động, hay đi du lịch trải nghiệm hoặc duy trì nguồn thu thông minh mà không vất vả.",
  },
  {
    branchIdx: 6,
    periodTitle: "Giờ Ngọ (11:00–12:59 · Chính Dương Rực Sáng)",
    energyPeak: "Nhiệt huyết và sức hút cá nhân tỏa sáng mạnh mẽ giữa ban ngày",
    hiddenTalent: "Khả năng đứng trước công chúng, tạo uy tín nhanh và lan tỏa năng lượng tích cực cho tập thể.",
    lateLifeSignature: "Hậu vận rạng rỡ danh tiếng, được nhiều người nhớ tới và kính trọng; càng sống cởi mở phúc khí càng dày.",
  },
  {
    branchIdx: 7,
    periodTitle: "Giờ Mùi (13:00–14:59 · Nắng Chiều Dịu Ấm)",
    energyPeak: "Bền bỉ, chu toàn và đặc biệt có duyên với những việc cần sự tỉ mỉ",
    hiddenTalent: "Khéo chăm lo hậu phương, tinh tế trong ẩm thực – thẩm mỹ – dịch vụ và giữ tiền chắc tay.",
    lateLifeSignature: "Tuổi hậu vận ấm êm gia đạo, có duyên hưởng những niềm vui đời thường trọn vẹn và con cháu hiếu thảo.",
  },
  {
    branchIdx: 8,
    periodTitle: "Giờ Thân (15:00–16:59 · Chiều Vàng Chuyển Động)",
    energyPeak: "Buổi chiều nhạy bén, giỏi xử lý tình huống bất ngờ và tối ưu hiệu quả",
    hiddenTalent: "Linh hoạt thích nghi, giỏi đàm phán và có duyên với công việc liên kết nhiều vùng miền hoặc công nghệ.",
    lateLifeSignature: "Tuổi xế chiều phóng khoáng, hay đổi mới trải nghiệm sống và không bị gò bó bởi những khuôn mẫu cũ.",
  },
  {
    branchIdx: 9,
    periodTitle: "Giờ Dậu (17:00–18:59 · Hoàng Hôn Thu Lợi)",
    energyPeak: "Cuối ngày sắc nét, thích tổng kết gọn gàng và đánh giá chuẩn xác",
    hiddenTalent: "Thẩm mỹ tinh gọn, tư duy tài chính rõ ràng và khả năng hoàn thiện sản phẩm đạt độ chỉn chu cao.",
    lateLifeSignature: "Hậu vận thanh lịch, tài chính rạch ròi tự chủ và tận hưởng chất lượng sống tinh tế.",
  },
  {
    branchIdx: 10,
    periodTitle: "Giờ Tuất (19:00–20:59 · Lên Đèn Thủ Thành)",
    energyPeak: "Buổi tối tập trung sâu, suy nghĩ thấu đáo và trung thành với mục tiêu dài hạn",
    hiddenTalent: "Trọng chữ tín, quản trị rủi ro tốt và có khả năng bảo vệ thành quả cũng như người thân rất vững.",
    lateLifeSignature: "Tuổi 56+ vững chãi như trụ cột tinh thần trong nhà, ít sóng gió và giữ được tài sản bền vững.",
  },
  {
    branchIdx: 11,
    periodTitle: "Giờ Hợi (21:00–22:59 · Đêm Lành Tụ Phúc)",
    energyPeak: "Buổi tối muộn dễ nảy sinh trực giác tinh tường và cảm hứng sâu lắng",
    hiddenTalent: "Giàu lòng nhân ái, có duyên với tri thức, nghệ thuật, chữa lành hoặc các mối quan hệ quốc tế.",
    lateLifeSignature: "Hậu vận rộng mở và an nhàn, hay gặp phúc báo từ những điều tử tế đã gieo suốt thời trẻ và trung vận.",
  },
];

// ALL 12 Year Branches (12 Con Giáp Năm Sinh -> Early Childhood / Roots texture)
export const TWELVE_YEAR_ROOTS: Record<number, string> = {
  0: "Gốc tuổi Tý lanh lợi, sớm nhạy với hoàn cảnh xung quanh và biết cách tự tìm lối xoay xở thông minh.",
  1: "Gốc tuổi Sửu chịu thương chịu khó, tuổi trẻ rèn tính kiên định và ít khi bỏ cuộc giữa chừng.",
  2: "Gốc tuổi Dần có khí chất tự chủ từ nhỏ, không thích bị ép khuôn và luôn muốn chứng tỏ năng lực riêng.",
  3: "Gốc tuổi Mão tinh tế, giàu cảm xúc và dễ tạo thiện cảm với thầy cô, bạn bè ngay từ thời đi học.",
  4: "Gốc tuổi Thìn mang hoài bão lớn từ sớm, hay được gia đình hoặc tập thể đặt nhiều kỳ vọng.",
  5: "Gốc tuổi Tỵ quan sát sắc bén, kín đáo và sớm biết phân tích đúng sai trước khi hành động.",
  6: "Gốc tuổi Ngọ ưa tự do, giàu năng lượng và trưởng thành nhanh nhất qua những chuyến đi hay trải nghiệm thực tế.",
  7: "Gốc tuổi Mùi sống tình cảm, có gu thẩm mỹ riêng và biết cân bằng giữa sự mềm mại với ý chí bền bỉ.",
  8: "Gốc tuổi Thân hoạt bát, học nhanh các kỹ năng mới và dễ thích nghi khi thay đổi môi trường.",
  9: "Gốc tuổi Dậu chỉn chu, tự trọng cao và có tiêu chuẩn rõ ràng cho bản thân từ tuổi đôi mươi.",
  10: "Gốc tuổi Tuất thẳng thắn, trọng chữ tín và sống rất có trách nhiệm với gia đình, bạn bè.",
  11: "Gốc tuổi Hợi nhân hậu, cởi mở và thường có duyên gặp môi trường hiền hòa hoặc bạn bè tốt bụng.",
};

export interface NameBaziResonance {
  fullName: string;
  nameElement: ElementName;
  resonanceNumber: number;
  harmonyLabel: string;
  summary: string;
  seedOffset: number;
}

function stripVietnameseTones(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toUpperCase()
    .replace(/[^A-Z\s]/g, "")
    .trim();
}

const LETTER_VALUES: Record<string, number> = {
  A: 1, J: 1, S: 1,
  B: 2, K: 2, T: 2,
  C: 3, L: 3, U: 3,
  D: 4, M: 4, V: 4,
  E: 5, N: 5, W: 5,
  F: 6, O: 6, X: 6,
  G: 7, P: 7, Y: 7,
  H: 8, Q: 8, Z: 8,
  I: 9, R: 9,
};

const ELEMENTS_ORDER: ElementName[] = ["Kim", "Mộc", "Thủy", "Hỏa", "Thổ"];

export function analyzeNameBaziResonance(
  rawName: string | undefined,
  dayMasterEl: ElementName,
  dungThanEl: ElementName
): NameBaziResonance | null {
  const trimmed = (rawName || "").trim();
  if (!trimmed) return null;
  const clean = stripVietnameseTones(trimmed);
  if (!clean) return null;

  let total = 0;
  let hash = 0;
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (ch !== " ") {
      total += LETTER_VALUES[ch] || 0;
      hash = (hash * 31 + ch.charCodeAt(0)) % 9973;
    }
  }

  let reduced = total;
  while (reduced > 9 && reduced !== 11 && reduced !== 22) {
    reduced = String(reduced)
      .split("")
      .reduce((acc, d) => acc + Number(d), 0);
  }

  // Name element from harmonic sound/stroke modulo 5
  const words = clean.split(/\s+/).filter(Boolean);
  const lastWord = words[words.length - 1] || clean;
  const lastWordSum = lastWord.split("").reduce((acc, ch) => acc + (LETTER_VALUES[ch] || 0), 0);
  const nameElement = ELEMENTS_ORDER[(total + lastWordSum) % 5];

  const isDungMatch = nameElement === dungThanEl;
  const isDayMasterMatch = nameElement === dayMasterEl;

  let harmonyLabel = "Bổ Trợ Đa Chiều";
  let summary = "";

  if (isDungMatch) {
    harmonyLabel = `Cộng Hưởng Dụng Thần (${nameElement})`;
    summary = `Danh xưng "${trimmed}" mang âm hưởng hành ${nameElement} (số ${reduced}) — chạm thẳng vào Dụng Thần ${dungThanEl} mà lá số đang cần! Càng dùng tên thật làm thương hiệu cá nhân hoặc chữ ký công việc càng dễ hút quý nhân và vận may.`;
  } else if (isDayMasterMatch) {
    harmonyLabel = `Đồng Khí Bản Mệnh (${nameElement})`;
    summary = `Tên "${trimmed}" mang hành ${nameElement} (số ${reduced}), đồng điệu trực tiếp với Nhật Chủ ${dayMasterEl} — giúp bạn tăng sự tự tin, rõ bản sắc cá nhân và tạo ấn tượng khó quên ngay khi giới thiệu tên.`;
  } else {
    const styleByNum: Record<number, string> = {
      1: "tạo khí chất độc lập, quyết đoán và dễ đứng mũi chịu sào",
      2: "mang âm hưởng mềm mại, tạo thiện cảm nhanh và lợi cho ngoại giao",
      3: "tỏa năng lượng tươi sáng, có duyên ăn nói và sáng tạo nổi bật",
      4: "tạo cảm giác chắc chắn, đáng tin cậy và giữ chữ tín bền lâu",
      5: "gợi sự linh hoạt, cởi mở và dễ đón cơ hội mới từ nhiều hướng",
      6: "toát vẻ ấm áp, chu toàn và dễ xây dựng lòng tin dài hạn",
      7: "tạo chiều sâu trí tuệ, hợp vai trò chuyên gia và cố vấn",
      8: "mang khí lực thực tế, hỗ trợ rất tốt cho kinh doanh và tài chính",
      9: "gợi tầm nhìn rộng mở, dễ lan tỏa giá trị tới nhiều người",
      11: "mang trực giác tinh tế và sức truyền cảm hứng khác biệt",
      22: "gợi tầm vóc kiến tạo vững vàng cho các mục tiêu lớn",
    };
    harmonyLabel = `Âm Hưởng ${nameElement} · Số Tên ${reduced}`;
    summary = `Tên "${trimmed}" mang sắc thái hành ${nameElement} (cộng hưởng số ${reduced}), ${
      styleByNum[reduced] || styleByNum[1]
    } — bổ sung thêm một sắc màu riêng biệt bên cạnh Tứ Trụ ngày giờ sinh của bạn.`;
  }

  return {
    fullName: trimmed,
    nameElement,
    resonanceNumber: reduced,
    harmonyLabel,
    summary,
    seedOffset: hash,
  };
}
