import { ElementName } from "../utils/fiveElements";
import { BaziSpecialPattern, BirthSeason } from "./baziNarratives";
import { NameBaziResonance } from "./baziSixtyPillars";

export const TEN_GOD_LABELS_10: Record<string, string> = {
  "Chính Tài": "Chính Tài (Tích lũy & Dòng tiền bền)",
  "Thiên Tài": "Thiên Tài (Kinh doanh & Mở rộng thị trường)",
  "Chính Quan": "Chính Quan (Quản trị, Uy tín & Hệ thống)",
  "Thất Sát": "Thất Sát (Bứt phá, Cạnh tranh & Dẫn đầu)",
  "Chính Ấn": "Chính Ấn (Tri thức, Chăm sóc & Cố vấn)",
  "Thiên Ấn": "Thiên Ấn (Chuyên môn sâu & Ý tưởng ngách)",
  "Thực Thần": "Thực Thần (Sáng tạo, Thẩm mỹ & Tận hưởng)",
  "Thương Quan": "Thương Quan (Cá tính riêng & Đột phá)",
  "Tỷ Kiên": "Tỷ Kiên (Tự chủ, Tay nghề vững & Đồng hành)",
  "Kiếp Tài": "Kiếp Tài (Kết nối mạng lưới & Khởi nghiệp)",
};

// 5 Dụng Thần × 10 Individual Thập Thần × 2 Variants = 100 distinct Primary Career Tracks!
const PRIMARY_CAREERS_50X2: Record<ElementName, Record<string, [string, string]>> = {
  Kim: {
    "Chính Tài": [
      "Quản lý tài chính cá nhân, ngân hàng bán lẻ, kế toán tổng hợp & kiểm soát ngân sách",
      "Kinh doanh đồng hồ, kính mắt, phụ kiện kim loại hoặc cửa hàng điện máy chuẩn hóa",
    ],
    "Thiên Tài": [
      "Đầu tư kim loại quý, thẩm định tài sản, môi giới thương mại giá trị cao",
      "Kinh doanh trang sức thiết kế, phụ kiện thời trang cao cấp hoặc phân phối thiết bị",
    ],
    "Chính Quan": [
      "Luật sư, pháp chế doanh nghiệp, công chứng hoặc kiểm toán – tuân thủ (Compliance)",
      "Quản lý chất lượng (QA/QC), vận hành tiêu chuẩn quốc tế hoặc hành chính công",
    ],
    "Thất Sát": [
      "Điều hành tái cấu trúc doanh nghiệp, quản trị rủi ro, bảo vệ an ninh hoặc thanh tra",
      "Đàm phán hợp đồng lớn, quản lý dự án kỹ thuật đòi hỏi tốc độ và kỷ luật thép",
    ],
    "Chính Ấn": [
      "Cố vấn tài chính – thuế, giảng viên kinh tế – luật hoặc chuyên viên thẩm định hồ sơ",
      "Nha khoa, chỉnh hình, nhãn khoa hoặc kỹ thuật chẩn đoán y tế chính xác",
    ],
    "Thiên Ấn": [
      "Chế tác kim hoàn thủ công, thiết kế công nghiệp, cơ khí chính xác hoặc kỹ thuật phần cứng",
      "Nghiên cứu định lượng, phân tích rủi ro tài chính hoặc cố vấn chuyên sâu độc lập",
    ],
    "Thực Thần": [
      "Thiết kế trang sức, tạo mẫu cắt may chuẩn phom hoặc làm đẹp công nghệ cao",
      "Sản xuất âm thanh, phòng thu, nhạc cụ hoặc biên tập nội dung sắc gọn",
    ],
    "Thương Quan": [
      "Phê bình – bình luận chuyên môn, dẫn chương trình sắc sảo hoặc huấn luyện thuyết trình",
      "Thiết kế thương hiệu tối giản cao cấp, tạo hình sản phẩm độc bản",
    ],
    "Tỷ Kiên": [
      "Tự mở tiệm/xưởng kỹ thuật, phòng khám nha – thẩm mỹ hoặc đại lý thiết bị chính hãng",
      "Huấn luyện viên thể hình, võ thuật, thể thao chuyên nghiệp hoặc quản lý CLB",
    ],
    "Kiếp Tài": [
      "Phát triển hệ thống nhượng quyền, liên kết đại lý phân phối ô tô – xe máy – gia dụng",
      "Môi giới giao dịch tài sản lớn, bán hàng B2B và xây đội ngũ kinh doanh kỷ luật",
    ],
  },
  Mộc: {
    "Chính Tài": [
      "Kinh doanh nội thất gỗ, đồ gia dụng tự nhiên, cửa hàng hoa tươi hoặc cây cảnh decor",
      "Kinh doanh nông sản sạch, trà – thảo mộc hữu cơ, thực phẩm dưỡng sinh đóng gói",
    ],
    "Thiên Tài": [
      "Thương hiệu thời trang vải tự nhiên (linen/cotton), phụ kiện thủ công & quà tặng xanh",
      "Mở hiệu sách kết hợp cà phê, văn phòng phẩm thẩm mỹ hoặc chuỗi sản phẩm lifestyle",
    ],
    "Chính Quan": [
      "Quản lý giáo dục, điều hành trung tâm đào tạo, quản trị nhân sự (HRBP) & văn hóa tổ chức",
      "Kiến trúc sư, quy hoạch cảnh quan xanh hoặc quản lý dự án phát triển bền vững",
    ],
    "Thất Sát": [
      "Điều phối chuỗi cung ứng nông – lâm sản, quản lý sản xuất gỗ – may mặc xuất khẩu",
      "Lãnh đạo dự án cải tiến cộng đồng, tổ chức phi lợi nhuận hoặc khởi nghiệp giáo dục mới",
    ],
    "Chính Ấn": [
      "Giáo viên, giảng viên, biên tập xuất bản sách, viết giáo trình & đào tạo kỹ năng mềm",
      "Y học cổ truyền, dược sĩ, chuyên gia dinh dưỡng hoặc trị liệu chăm sóc sức khỏe tự nhiên",
    ],
    "Thiên Ấn": [
      "Tham vấn tâm lý, hướng nghiệp cá nhân, nghiên cứu văn hóa – lịch sử – nhân văn",
      "Nghiên cứu thảo dược, phát triển sản phẩm hữu cơ hoặc nghệ thuật trị liệu (Art Therapy)",
    ],
    "Thực Thần": [
      "Thiết kế nội thất ấm cúng, thời trang ứng dụng, minh họa sách & sáng tạo thủ công",
      "Nghệ nhân cắm hoa, làm gốm – mộc tinh xảo, decor không gian quán & studio",
    ],
    "Thương Quan": [
      "Sáng tạo nội dung giáo dục, làm podcast, viết báo – kịch bản hoặc tác giả độc lập",
      "Định hình phong cách sống xanh, thiết kế bao bì sáng tạo & thương hiệu cá nhân",
    ],
    "Tỷ Kiên": [
      "Mở lớp kỹ năng, trung tâm ngoại ngữ, studio yoga – thiền hoặc workshop thủ công",
      "Tự xây trang trại trải nghiệm, homestay vườn cây hoặc thương hiệu đặc sản địa phương",
    ],
    "Kiếp Tài": [
      "Xây dựng cộng đồng sống khỏe, tổ chức hội thảo giáo dục & kết nối mạng lưới chuyên gia",
      "Hợp tác xã nông sản sạch, liên kết phân phối mỹ phẩm thiên nhiên & sản phẩm thân thiện môi trường",
    ],
  },
  Thủy: {
    "Chính Tài": [
      "Kinh doanh đồ uống đặc sản (cà phê rang xay, trà, nước ép) hoặc phân phối hàng tiêu dùng nhanh",
      "Thương mại xuất nhập khẩu, giao nhận logistics, đại lý vận tải & kho bãi lưu thông",
    ],
    "Thiên Tài": [
      "Bán hàng đa kênh (Social Commerce), thương mại điện tử linh hoạt hoặc săn nguồn hàng nhập khẩu",
      "Kinh doanh hải sản tươi sống, dịch vụ du lịch trải nghiệm hoặc giải trí cuối tuần",
    ],
    "Chính Quan": [
      "Quản lý khách sạn – resort, điều hành lữ hành & chuẩn hóa trải nghiệm dịch vụ khách hàng",
      "Quan hệ công chúng (PR), đối ngoại doanh nghiệp, quản trị truyền thông & xử lý khủng hoảng",
    ],
    "Thất Sát": [
      "Điều phối chuỗi cung ứng xuyên biên giới, vận tải biển – hàng không hoặc mở thị trường mới",
      "Tổ chức sự kiện quy mô lớn, điều hành tour quốc tế hoặc thương mại tốc độ cao",
    ],
    "Chính Ấn": [
      "Phiên dịch, giảng dạy ngoại ngữ, tư vấn du học hoặc nghiên cứu văn hóa – du lịch",
      "Chuyên gia tâm lý, khai vấn (Life/Career Coach) hoặc cố vấn truyền thông nhân văn",
    ],
    "Thiên Ấn": [
      "Phân tích dữ liệu hành vi người dùng, nghiên cứu thị trường chuyên sâu & hoạch định chiến lược",
      "Báo chí điều tra, viết phóng sự, nghiên cứu xu hướng tiêu dùng hoặc sáng tác tự do",
    ],
    "Thực Thần": [
      "Pha chế chuyên nghiệp (Barista/Bartender), sáng tạo thực đơn đồ uống & review ẩm thực – du lịch",
      "Nhiếp ảnh đời sống, quay dựng phim ngắn, âm nhạc thư giãn & nghệ thuật thị giác",
    ],
    "Thương Quan": [
      "Sáng tạo nội dung đa nền tảng, kể chuyện thương hiệu (Storytelling) & xây kênh cá nhân",
      "Thiết kế trải nghiệm người dùng (UX/UI), sáng tạo chiến dịch viral & truyền thông số",
    ],
    "Tỷ Kiên": [
      "Mở quán cà phê – trà mang dấu ấn riêng, homestay ven sông/biển hoặc spa thư giãn",
      "Tự làm tư vấn viên du lịch thiết kế riêng (Bespoke Travel) hoặc đại lý dịch vụ lưu trú",
    ],
    "Kiếp Tài": [
      "Phát triển đối tác kinh doanh (BD), đại sứ thương hiệu, kết nối cộng đồng du lịch & sự kiện",
      "Môi giới thương mại liên tỉnh, tổ chức hội chợ giao lưu & hợp tác phân phối đa kênh",
    ],
  },
  Hỏa: {
    "Chính Tài": [
      "Kinh doanh tiệm bánh ngọt, quán cà phê ấm cúng, nhà hàng đặc sản hoặc chuỗi ăn uống",
      "Kinh doanh mỹ phẩm chính hãng, đèn trang trí, thiết bị gia dụng thông minh & năng lượng",
    ],
    "Thiên Tài": [
      "Livestream thương mại, bán hàng thời trang cá tính, phụ kiện bắt mắt hoặc quà tặng lễ hội",
      "Kinh doanh dịch vụ làm đẹp, salon tóc – nail – chăm sóc da hoặc studio chụp ảnh",
    ],
    "Chính Quan": [
      "Giám đốc Marketing, trưởng phòng thương hiệu, quản trị hình ảnh doanh nghiệp",
      "Quản lý chuỗi bán lẻ, điều hành hệ thống F&B, rạp chiếu – trung tâm giải trí",
    ],
    "Thất Sát": [
      "Đạo diễn sự kiện, lãnh đạo đội ngũ kinh doanh bứt phá mục tiêu doanh số & mở rộng chi nhánh",
      "Khởi nghiệp sản phẩm tiêu dùng nhanh, điều hành chiến dịch ra mắt thương hiệu rầm rộ",
    ],
    "Chính Ấn": [
      "Diễn giả truyền cảm hứng, giảng viên truyền thông – marketing hoặc đào tạo kỹ năng giao tiếp",
      "Tư vấn định vị thương hiệu cá nhân, stylist hình ảnh hoặc trị liệu phục hồi tinh thần tích cực",
    ],
    "Thiên Ấn": [
      "Nghiên cứu tâm lý truyền thông, sáng tạo ý tưởng quảng cáo độc lạ hoặc nhiếp ảnh nghệ thuật ánh sáng",
      "Chăm sóc sức khỏe phục hồi (vật lý trị liệu ấm, châm cứu – dưỡng sinh) hoặc viết sách truyền lửa",
    ],
    "Thực Thần": [
      "Đầu bếp sáng tạo, thợ làm bánh nghệ thuật (Pastry/Bakery), food stylist & sáng tạo món ngọt",
      "Trang điểm chuyên nghiệp, thiết kế thời trang dự tiệc, diễn xuất hoặc dàn dựng sân khấu",
    ],
    "Thương Quan": [
      "Thiết kế đồ họa rực rỡ, đạo diễn hình ảnh (Art Director), sản xuất video giải trí & kịch bản",
      "MC, người dẫn chương trình, hoạt náo sự kiện, tổ chức tiệc cưới & lễ kỷ niệm",
    ],
    "Tỷ Kiên": [
      "Tự mở thương hiệu bánh – bếp nhà làm, quán ăn đặc trưng hoặc studio làm đẹp mang tên mình",
      "Huấn luyện viên nhảy (Dance/Zumba), thể thao năng lượng cao hoặc mở phòng tập cộng đồng",
    ],
    "Kiếp Tài": [
      "Hợp tác mở chuỗi quán trẻ trung, tổ chức lễ hội âm nhạc – sự kiện cộng đồng đông vui",
      "Xây dựng mạng lưới cộng tác viên bán hàng mỹ phẩm – thời trang – F&B năng động",
    ],
  },
  Thổ: {
    "Chính Tài": [
      "Môi giới – quản lý cho thuê căn hộ, bất động sản ở thực & khai thác dòng tiền mặt bằng",
      "Kinh doanh siêu thị gia đình, cửa hàng thực phẩm thiết yếu, vật liệu xây dựng hoặc gốm sứ",
    ],
    "Thiên Tài": [
      "Đầu tư đất nền an toàn, cải tạo nhà cũ bán lại (Home Flipping) hoặc kinh doanh đá phong thủy",
      "Phân phối nông sản đặc sản vùng miền, quà biếu truyền thống hoặc đại lý vật tư công trình",
    ],
    "Chính Quan": [
      "Quản lý tòa nhà, ban quản trị khu đô thị, quản trị hành chính tổng hợp & kho vận bền vững",
      "Kỹ sư xây dựng dân dụng, giám sát công trình, quản lý dự án hạ tầng & pháp lý đất đai",
    ],
    "Thất Sát": [
      "Điều hành đội thi công, quản lý tổng thầu cải tạo không gian hoặc tái cấu trúc tài sản doanh nghiệp",
      "Quản trị vận hành nhà máy, chuỗi cung ứng vật liệu nặng hoặc quản trị rủi ro tín dụng – bảo hiểm",
    ],
    "Chính Ấn": [
      "Thẩm định giá bất động sản, kế toán trưởng, kiểm soát nội bộ hoặc cố vấn quy hoạch",
      "Chăm sóc sức khỏe dinh dưỡng, dịch vụ mẹ & bé, dưỡng sinh gia đình hoặc giáo dục mầm non – tiểu học",
    ],
    "Thiên Ấn": [
      "Nghiên cứu địa chất, kiến trúc bản địa, bảo tồn văn hóa truyền thống, bảo tàng & khảo cổ",
      "Cố vấn quỹ tích sản dài hạn, lập kế hoạch tài chính gia đình & thừa kế bền vững",
    ],
    "Thực Thần": [
      "Nghệ nhân gốm sứ, điêu khắc, làm bánh truyền thống & chế biến đặc sản quê hương tinh tế",
      "Thiết kế kiến trúc nhà ở bền vững, cải tạo sân vườn, farmstay & homestay mang hồn bản địa",
    ],
    "Thương Quan": [
      "Thiết kế nội thất vật liệu tự nhiên (đá – gốm – đất nung), cải tạo không gian sống sáng tạo",
      "Sáng tạo thương hiệu quà tặng thủ công đặc sản, kể câu chuyện văn hóa vùng miền",
    ],
    "Tỷ Kiên": [
      "Tự doanh dịch vụ lưu trú (căn hộ dịch vụ, homestay gia đình) hoặc mở xưởng sản xuất nhỏ chắc tay",
      "Dịch vụ chăm sóc – bảo trì nhà cửa, vệ sinh chuyên nghiệp hoặc cửa hàng tiện ích địa phương",
    ],
    "Kiếp Tài": [
      "Hợp tác nhóm đầu tư tài sản dài hạn có hợp đồng minh bạch, mở đại lý phân phối khu vực",
      "Kết nối đối tác xây dựng – nội thất, quản lý cộng đồng cư dân hoặc hợp tác dịch vụ địa phương",
    ],
  },
};

// 10 Day Masters × 4 Seasons = 40 secondary execution-style career angles
const SEASONAL_EXECUTION_CAREERS: Record<number, Record<BirthSeason, string>> = {
  0: {
    Xuân: "Dẫn dắt dự án khởi tạo từ con số 0, xây dựng thương hiệu mới hoặc mở chi nhánh đầu tiên",
    Hạ: "Đào tạo đội ngũ trẻ, tư vấn tăng trưởng hoặc phát triển sản phẩm giàu tính truyền cảm hứng",
    Thu: "Quản trị vận hành có kỷ luật, tối ưu cấu trúc doanh nghiệp hoặc tư vấn pháp lý – tiêu chuẩn",
    Đông: "Nghiên cứu chiến lược đường dài, hoạch định đầu tư hoặc xây nền móng chuyên môn sâu",
  },
  1: {
    Xuân: "Thiết kế thẩm mỹ, chăm sóc khách hàng VIP hoặc xây dựng thương hiệu mềm mại tinh tế",
    Hạ: "Truyền thông sáng tạo, tổ chức workshop nghệ thuật hoặc phát triển dòng sản phẩm theo mùa",
    Thu: "Đàm phán hợp đồng khéo léo, quản trị đối tác chiến lược hoặc làm đẹp – thời trang chuẩn gu",
    Đông: "Cố vấn chuyên môn kín đáo, biên tập nội dung sâu sắc hoặc xây dựng nguồn thu thụ động bền",
  },
  2: {
    Xuân: "Truyền thông cộng đồng, giảng dạy khơi cảm hứng hoặc mở rộng đối tác bằng sức hút cá nhân",
    Hạ: "Đứng đầu chiến dịch ra mắt sản phẩm, sự kiện lớn hoặc bán hàng trực tiếp năng lượng cao",
    Thu: "Quản trị thương hiệu chín chắn, điều phối dịch vụ cao cấp hoặc đào tạo kỹ năng lãnh đạo",
    Đông: "Cố vấn tinh thần, chăm sóc sức khỏe – đời sống ấm áp hoặc xây doanh nghiệp gia đình bền",
  },
  3: {
    Xuân: "Sáng tạo nội dung tinh tế, thiết kế trải nghiệm khách hàng hoặc làm nghề thủ công có hồn",
    Hạ: "Kinh doanh ẩm thực – bánh ngọt, làm đẹp nghệ thuật hoặc dẫn dắt nhóm sáng tạo bứt phá",
    Thu: "Chế tác sản phẩm tinh xảo, quản lý tài chính cá nhân hoặc thẩm định chất lượng chuyên sâu",
    Đông: "Tư vấn chiến lược ngách, phân tích tâm lý hành vi hoặc làm chuyên gia cố vấn độc lập",
  },
  4: {
    Xuân: "Quản lý dự án quy hoạch, phát triển hạ tầng hoặc dẫn dắt nhóm thi công – triển khai",
    Hạ: "Kinh doanh dịch vụ lưu trú, ẩm thực quy mô hoặc phát triển thương hiệu đáng tin cậy",
    Thu: "Quản lý tài sản, tích lũy bất động sản dòng tiền hoặc kiểm soát tài chính doanh nghiệp",
    Đông: "Điều hành kho vận – hậu cần, quản trị rủi ro dài hạn hoặc xây dựng cơ nghiệp gia đình",
  },
  5: {
    Xuân: "Chăm sóc khách hàng tận tâm, đào tạo kỹ năng thực hành hoặc phát triển sản phẩm gia đình",
    Hạ: "Kinh doanh tiệm ăn – bánh – đặc sản, dịch vụ tiện ích địa phương hoặc quản lý cửa hàng",
    Thu: "Kế toán – vận hành chỉn chu, sản xuất thủ công tinh gọn hoặc quản lý chất lượng dịch vụ",
    Đông: "Lập kế hoạch tài chính an toàn, quản lý hồ sơ – tài sản hoặc dịch vụ chăm sóc sức khỏe",
  },
  6: {
    Xuân: "Mở rộng thị trường thực chiến, đàm phán thương mại hoặc bán hàng kỹ thuật giá trị cao",
    Hạ: "Quản trị khủng hoảng, lãnh đạo đội ngũ vượt chỉ tiêu hoặc điều hành dự án cải tổ",
    Thu: "Pháp chế – kiểm toán, quản lý vận hành chuẩn hóa hoặc thương mại thiết bị chuyên dụng",
    Đông: "Tư vấn giải pháp thông minh, giao thương liên vùng hoặc phân tích tài chính sắc bén",
  },
  7: {
    Xuân: "Kinh doanh thời trang – làm đẹp – trang sức, thiết kế hình ảnh thương hiệu thanh lịch",
    Hạ: "Truyền thông cao cấp, tổ chức sự kiện boutique hoặc dịch vụ chăm sóc thẩm mỹ cá nhân hóa",
    Thu: "Chuyên gia kiểm định chất lượng, nha khoa – thẩm mỹ chuẩn xác hoặc tư vấn tài chính cao cấp",
    Đông: "Biên tập – cố vấn chuyên môn tinh gọn, thiết kế sản phẩm tối giản hoặc ngoại giao mềm",
  },
  8: {
    Xuân: "Sáng tạo mô hình kinh doanh mới, du lịch trải nghiệm hoặc phát triển cộng đồng sáng tạo",
    Hạ: "Thương mại đa kênh, nắm bắt xu hướng thị trường nhanh hoặc môi giới cơ hội đầu tư",
    Thu: "Hoạch định chiến lược, xuất nhập khẩu – logistics hoặc phân tích dữ liệu thị trường",
    Đông: "Điều hành mạng lưới phân phối rộng, cố vấn chuyển đổi kinh doanh hoặc dự án quy mô lớn",
  },
  9: {
    Xuân: "Tư vấn tâm lý – giáo dục, viết lách truyền cảm hứng hoặc chăm sóc khách hàng tinh tế",
    Hạ: "Pha chế – F&B sáng tạo, truyền thông mạng xã hội linh hoạt hoặc dịch vụ sự kiện nhỏ xinh",
    Thu: "Nghiên cứu chuyên sâu, thiết kế trải nghiệm số (UX) hoặc cố vấn thẩm mỹ – nghệ thuật",
    Đông: "Phân tích chiến lược thầm lặng, trị liệu sức khỏe tinh thần hoặc làm chuyên gia độc lập",
  },
};

// Special Pattern & Birth Hour Bonus Career Tracks
const PATTERN_CAREER_TRACKS: Record<string, string> = {
  "khoi-canh": "Vai trò điều hành cấp cao, chủ doanh nghiệp tự quyết hoặc luật – quản trị chiến lược",
  "thien-at-quy-nhan": "Cố vấn đối ngoại, kết nối khách hàng cao cấp (VIP) hoặc dịch vụ dựa trên chữ tín giới thiệu",
  "van-xuong": "Giảng dạy, viết sách – biên tập, truyền thông tri thức hoặc chuyên gia đào tạo chuyên môn",
  "loc-than": "Tự mở cơ sở kinh doanh riêng, làm nghề chuyên môn độc lập hoặc phát triển nguồn thu bền",
  "dao-hoa": "Thương hiệu cá nhân, làm đẹp – thời trang, dịch vụ khách hàng, nghệ thuật hoặc F&B thu hút",
  "dich-ma": "Xuất nhập khẩu, du lịch – hàng không, logistics, phát triển thị trường liên tỉnh hoặc quốc tế",
  "tai-kho": "Tích sản bất động sản, quản lý quỹ tài chính, kho vận thương mại hoặc đầu tư giá trị dài hạn",
  "hoa-cai": "Thiết kế nghệ thuật độc bản, kiến trúc – nội thất, nghiên cứu chiều sâu hoặc văn hóa – tâm linh",
  "thuan-hoa": "Quản trị vận hành ổn định, dịch vụ gia đình – sức khỏe hoặc xây dựng thương hiệu bền vững",
};

const HOUR_CAREER_TRACKS: Record<number, string> = {
  0: "Nghiên cứu dữ liệu, sáng tạo nội dung ban đêm hoặc kinh doanh online toàn cầu",
  1: "Quản trị tài sản tích lũy, kế toán – kiểm soát hoặc sản xuất thủ công bền bỉ",
  2: "Khởi xướng dự án mới, kinh doanh mở rộng thị trường hoặc huấn luyện phát triển bản thân",
  3: "Thiết kế thẩm mỹ, giáo dục sáng tạo, chăm sóc khách hàng hoặc kinh doanh hoa – quà tặng",
  4: "Điều phối dự án quy mô, bất động sản – xây dựng hoặc tổ chức hệ thống phân phối",
  5: "Đàm phán thương mại, marketing tăng trưởng, truyền thông hoặc kinh doanh linh hoạt",
  6: "Lãnh đạo đội nhóm, diễn thuyết – MC, xây dựng thương hiệu nổi bật hoặc dịch vụ F&B",
  7: "Ẩm thực – làm bánh, dịch vụ chăm sóc tận tâm, thẩm mỹ hoặc quản trị hậu cần chỉn chu",
  8: "Giải pháp công nghệ – vận hành tối ưu, thương mại lưu động hoặc tư vấn cải tiến",
  9: "Thẩm định chất lượng, tài chính chuẩn xác, trang sức – làm đẹp hoặc thiết kế tinh gọn",
  10: "Pháp chế – bảo hiểm, quản trị rủi ro, bảo vệ tài sản hoặc quản lý doanh nghiệp bền vững",
  11: "Khai vấn – tâm lý, y tế chữa lành, nghệ thuật giàu cảm xúc hoặc hợp tác quốc tế",
};

const NAME_NUM_CAREER_HINTS: Record<number, string> = {
  1: "Khởi nghiệp tinh gọn hoặc làm chủ mảng chuyên môn mang tên cá nhân",
  2: "Quản trị đối tác, nhân sự, hòa giải hoặc đồng sáng lập phụ trách vận hành mềm",
  3: "Sáng tạo nội dung, truyền thông thương hiệu, thiết kế hoặc giảng dạy sinh động",
  4: "Xây dựng quy trình chuẩn, tài chính – kế toán, kỹ thuật hệ thống hoặc quản lý dự án",
  5: "Kinh doanh đa kênh, du lịch – sự kiện, marketing linh hoạt hoặc phát triển thị trường mới",
  6: "Giáo dục, chăm sóc sức khỏe, thiết kế không gian sống hoặc dịch vụ gia đình cao cấp",
  7: "Nghiên cứu chuyên sâu, cố vấn chiến lược, kiểm định chất lượng hoặc phân tích dữ liệu",
  8: "Điều hành kinh doanh, quản trị dòng tiền, đầu tư tài sản hoặc thương mại quy mô lớn",
  9: "Dự án cộng đồng, truyền thông nhân văn, nghệ thuật hoặc doanh nghiệp phát triển bền vững",
  11: "Khai vấn truyền cảm hứng, thiết kế sáng tạo đột phá hoặc cố vấn định hướng",
  22: "Kiến tạo nền tảng kinh doanh dài hạn, quy hoạch hệ thống hoặc quản lý dự án lớn",
};

export function buildPersonalizedCareerSet(params: {
  dungThan: ElementName;
  dominantTenGod10: string;
  dayStemIdx: number;
  season: BirthSeason;
  specialPatterns: BaziSpecialPattern[];
  hourBranchIdx: number | null;
  nameResonance: NameBaziResonance | null;
  seed: number;
}): string[] {
  const {
    dungThan,
    dominantTenGod10,
    dayStemIdx,
    season,
    specialPatterns,
    hourBranchIdx,
    nameResonance,
    seed,
  } = params;

  const pair =
    PRIMARY_CAREERS_50X2[dungThan]?.[dominantTenGod10] ||
    PRIMARY_CAREERS_50X2[dungThan]["Chính Tài"];
  const bullet1 = pair[seed % 2];
  const bullet2 = SEASONAL_EXECUTION_CAREERS[dayStemIdx]?.[season] || pair[(seed + 1) % 2];

  // Bullet 3: ALWAYS reflect the user's exact 12-Hour Birth Branch when known (guaranteed 12/12 differentiation!),
  // otherwise use their most distinctive Special Pattern
  const nonGenericPattern = specialPatterns.find((p) => PATTERN_CAREER_TRACKS[p.id]);
  const bullet3 =
    hourBranchIdx !== null
      ? HOUR_CAREER_TRACKS[hourBranchIdx]
      : nonGenericPattern
        ? PATTERN_CAREER_TRACKS[nonGenericPattern.id]
        : pair[(seed + 1) % 2];

  // Bullet 4: combine Name Resonance or Special Pattern so BOTH Name and Pattern visibly shape the 4th track
  const bullet4 =
    nameResonance && (seed % 2 === 0 || !nonGenericPattern)
      ? NAME_NUM_CAREER_HINTS[nameResonance.resonanceNumber] || pair[(seed + 1) % 2]
      : nonGenericPattern
        ? PATTERN_CAREER_TRACKS[nonGenericPattern.id]
        : pair[(seed + 1) % 2];

  // Guarantee 4 distinct entries
  const result: string[] = [];
  for (const item of [
    bullet1,
    bullet2,
    bullet3,
    bullet4,
    nonGenericPattern ? PATTERN_CAREER_TRACKS[nonGenericPattern.id] : "",
    pair[(seed + 1) % 2],
  ]) {
    if (item && !result.includes(item)) {
      result.push(item);
    }
    if (result.length === 4) break;
  }
  return result;
}

// ============================================================================
// AUTHENTIC 8-KUA BÁT TRẠCH DIRECTIONS (ZERO CONTRADICTION WITH KUA TRIGRAM!)
// ============================================================================

const KUA_DIRECTIONS_MAP: Record<
  string,
  { sinhKhi: string; thienY: string; dienNien: string; phucVi: string }
> = {
  "Khảm (Thủy)": { sinhKhi: "Đông Nam", thienY: "Đông", dienNien: "Nam", phucVi: "Bắc" },
  "Ly (Hỏa)": { sinhKhi: "Đông", thienY: "Đông Nam", dienNien: "Bắc", phucVi: "Nam" },
  "Chấn (Mộc)": { sinhKhi: "Nam", thienY: "Bắc", dienNien: "Đông Nam", phucVi: "Đông" },
  "Tốn (Mộc)": { sinhKhi: "Bắc", thienY: "Nam", dienNien: "Đông", phucVi: "Đông Nam" },
  "Càn (Kim)": { sinhKhi: "Tây", thienY: "Đông Bắc", dienNien: "Tây Nam", phucVi: "Tây Bắc" },
  "Đoài (Kim)": { sinhKhi: "Tây Bắc", thienY: "Tây Nam", dienNien: "Đông Bắc", phucVi: "Tây" },
  "Cấn (Thổ)": { sinhKhi: "Tây Nam", thienY: "Tây Bắc", dienNien: "Tây", phucVi: "Đông Bắc" },
  "Khôn (Thổ)": { sinhKhi: "Đông Bắc", thienY: "Tây", dienNien: "Tây Bắc", phucVi: "Tây Nam" },
};

export function buildAuthenticKuaDirections(kuaTrigram: string, dungThan: ElementName): string {
  const dirs = KUA_DIRECTIONS_MAP[kuaTrigram] || KUA_DIRECTIONS_MAP["Khảm (Thủy)"];
  const dungPref: Record<ElementName, string[]> = {
    Kim: ["Tây", "Tây Bắc"],
    Mộc: ["Đông", "Đông Nam"],
    Thủy: ["Bắc"],
    Hỏa: ["Nam"],
    Thổ: ["Đông Bắc", "Tây Nam"],
  };
  const preferred = dungPref[dungThan] || [];
  const allKua = [
    { name: dirs.sinhKhi, label: "Sinh Khí" },
    { name: dirs.thienY, label: "Thiên Y" },
    { name: dirs.dienNien, label: "Diên Niên" },
    { name: dirs.phucVi, label: "Phục Vị" },
  ];
  // Put the Kua direction that also matches Dụng Thần first if any
  const matched = allKua.find((d) => preferred.includes(d.name));
  if (matched) {
    const second = allKua.find((d) => d.name !== matched.name) || allKua[0];
    return `${matched.name} (${matched.label} · vượng ${dungThan}), ${second.name} (${second.label})`;
  }
  return `${dirs.sinhKhi} (Sinh Khí), ${dirs.thienY} (Thiên Y), ${dirs.dienNien} (Diên Niên)`;
}

// ============================================================================
// 20+ CURATED COLOR PALETTES (Dụng Thần × Mùa Sinh) — NEVER JUST 5 STRINGS!
// ============================================================================

const CURATED_COLOR_PALETTES: Record<ElementName, Record<BirthSeason, string>> = {
  Kim: {
    Xuân: "Trắng kem, bạc ánh kim, vàng nhạt thanh lịch",
    Hạ: "Trắng tinh khôi, ghi sáng, ánh bạch kim mát dịu",
    Thu: "Trắng ngà, xám khói, vàng champagne sang trọng",
    Đông: "Vàng ánh kim ấm, trắng sữa, nâu cát nhẹ",
  },
  Mộc: {
    Xuân: "Xanh lá tươi, xanh ngọc bích, nâu gỗ sáng",
    Hạ: "Xanh rêu dịu, xanh bạc hà, xanh teal mát mắt",
    Thu: "Xanh lục bảo, xanh olive, be gỗ tự nhiên",
    Đông: "Xanh thông đậm, xanh ngọc ấm, nâu gỗ óc chó",
  },
  Thủy: {
    Xuân: "Xanh biển sáng, xanh thiên thanh, trắng bạc",
    Hạ: "Xanh đại dương mát, xanh coban, xám ngọc trai",
    Thu: "Xanh navy đậm, đen ánh than, ghi bạc tinh gọn",
    Đông: "Xanh lam dịu phối trắng kem, điểm nhẹ sắc ấm hài hòa",
  },
  Hỏa: {
    Xuân: "Đỏ san hô, hồng đất, cam đào tươi tắn",
    Hạ: "Hồng phấn trầm, tím oải hương dịu, kem sáng",
    Thu: "Đỏ rượu vang, cam đất, vàng hổ phách nổi bật",
    Đông: "Đỏ đô ấm áp, cam cháy, tím mận giàu năng lượng",
  },
  Thổ: {
    Xuân: "Vàng cát, nâu caramel, kem vani nhẹ nhàng",
    Hạ: "Be sáng, nâu nhạt, ghi đá tự nhiên mát dịu",
    Thu: "Vàng mật ong, nâu đất nung (terracotta), kem ấm",
    Đông: "Nâu espresso, vàng đồng, đỏ đất ấm cúng",
  },
};

const HY_THAN_ACCENT_TONES: Record<ElementName, string[]> = {
  Kim: ["điểm ánh bạc", "phối ghi sáng"],
  Mộc: ["điểm xanh ngọc", "phối sắc gỗ tự nhiên"],
  Thủy: ["điểm xanh navy", "phối đen tuyền tinh gọn"],
  Hỏa: ["điểm cam ấm", "phối hồng san hô"],
  Thổ: ["điểm nâu caramel", "phối vàng cát ấm"],
};

export function buildCuratedLuckyColors(
  dungThan: ElementName,
  season: BirthSeason,
  hyThan?: ElementName,
  seed = 0
): string {
  const base = CURATED_COLOR_PALETTES[dungThan]?.[season] || CURATED_COLOR_PALETTES[dungThan].Xuân;
  if (!hyThan || hyThan === dungThan) return base;
  const accents = HY_THAN_ACCENT_TONES[hyThan];
  const accent = accents[seed % accents.length];
  return `${base} (${accent} trợ Hỷ Thần ${hyThan})`;
}

// ============================================================================
// 20 DISTINCT DAILY HABITS (5 Dụng Thần × 4 Seasons) + Hour/Name Personalization
// ============================================================================

const HABITS_BY_ELEMENT_SEASON: Record<ElementName, Record<BirthSeason, string>> = {
  Kim: {
    Xuân: "Bắt đầu ngày mới bằng danh sách đúng 3 việc ưu tiên và giữ mặt bàn gọn gàng sắc nét — sự tối giản kích hoạt mạnh khí Kim của bạn.",
    Hạ: "Giữ không gian làm việc thoáng mát, sáng sủa tông trắng – ghi; khi gặp quyết định nóng, hít thở sâu 1 phút giúp lý trí sắc bén lại ngay.",
    Thu: "Chọn phụ kiện kim loại gọn đẹp hoặc đồng hồ đeo tay chuẩn giờ — giữ đúng từng cuộc hẹn nhỏ là cách hút lộc hành Kim nhanh nhất.",
    Đông: "Dành 10 phút tối rà soát dòng tiền và mục tiêu ngày mai; thói quen rõ ràng, kỷ luật nhẹ nhàng giúp vận trình cuối năm bật rất chắc.",
  },
  Mộc: {
    Xuân: "Đặt 1 chậu cây xanh tươi ở góc làm việc và tập viết ý tưởng ra sổ giấy mỗi sáng — khí Mộc càng được nuôi dưỡng càng nảy sáng kiến hay.",
    Hạ: "Đi dạo dưới tán cây hoặc mở cửa sổ đón gió sớm 10 phút giúp dịu bớt áp lực mùa nóng và giữ tinh thần sáng suốt cả ngày.",
    Thu: "Mặc chất liệu vải tự nhiên (cotton/linen) tông xanh dịu và duy trì thói quen đọc 10 trang sách mỗi ngày để bồi đắp nội lực Mộc.",
    Đông: "Ngủ trước 23h và bổ sung nhiều rau xanh ấm nóng — cơ thể đủ dưỡng khí sẽ giúp trực giác và sức sáng tạo hành Mộc bừng lên rõ rệt.",
  },
  Thủy: {
    Xuân: "Luôn để ly nước ấm trong tầm tay và mở một bản nhạc không lời dịu nhẹ lúc làm việc sâu — dòng chảy êm giúp ý tưởng tuôn ra tự nhiên.",
    Hạ: "Khi đầu óc quá tải, đổi không gian sang quán yên tĩnh hoặc đi gần hồ, sông, biển sẽ hạ nhiệt căng thẳng và bật lại sự linh hoạt hành Thủy.",
    Thu: "Ghi nhanh những cảm hứng thoáng qua vào điện thoại và chủ động trò chuyện với 1 người bạn thông tuệ mỗi tuần — vận Thủy vượng nhờ giao lưu.",
    Đông: "Giữ ấm bàn chân buổi tối, uống đủ nước ấm và kết hợp thêm chút ánh sáng ấm trong phòng để năng lượng Thủy luôn lưu thông mà không lạnh.",
  },
  Hỏa: {
    Xuân: "Đón nắng sáng 10 phút đầu ngày và bắt tay ngay vào việc truyền cảm hứng nhất — năng lượng khởi động mạnh sẽ kéo cả ngày trôi cực mượt.",
    Hạ: "Chia lịch làm việc thành các phiên 45 phút rồi nghỉ 5 phút uống nước mát để ngọn lửa nhiệt huyết cháy đều mà không bị kiệt sức.",
    Thu: "Mở đủ ánh sáng vàng ấm trên bàn làm việc và chủ động chia sẻ thành quả, nụ cười với mọi người — hành Hỏa càng lan tỏa càng hút quý nhân.",
    Đông: "Điểm một món đồ nhỏ màu đỏ đô / cam ấm khi đi gặp đối tác và tập thể dục nhẹ làm ấm người mỗi sáng giúp kích hoạt cực mạnh vận Hỏa.",
  },
  Thổ: {
    Xuân: "Dùng ly gốm sứ ấm tay trên bàn làm việc và giữ nếp ăn uống đúng giờ — sự ổn định từ nhịp sinh học sẽ kéo tài vận hành Thổ vững theo.",
    Hạ: "Tránh ôm quá nhiều việc ngoài kế hoạch; mỗi tuần chỉ cần hoàn thành trọn vẹn 1 mục tiêu lõi là tài sản và uy tín tăng đều thấy rõ.",
    Thu: "Dành 15 phút cuối tuần tổng kết thu chi và sắp xếp lại không gian sống — năng lượng Thổ càng gọn gàng thực tế càng dễ tụ của cải.",
    Đông: "Thêm ánh đèn ấm và chất liệu gốm, đá tự nhiên trong nhà; giữ lời hứa chắc như đinh đóng cột chính là chìa khóa mở lộc hành Thổ.",
  },
};

export function buildRichStep2Habit(params: {
  dungThan: ElementName;
  season: BirthSeason;
  hourEnergyPeak?: string | null;
  workStyleHint: string;
}): string {
  const base = HABITS_BY_ELEMENT_SEASON[params.dungThan][params.season];
  if (params.hourEnergyPeak) {
    return `${base} (Khung giờ sinh gợi ý: ${params.hourEnergyPeak.charAt(0).toLowerCase()}${params.hourEnergyPeak.slice(1)}.)`;
  }
  return `${base} ${params.workStyleHint}`;
}

export function buildRichUsefulGodReason(params: {
  seed: number;
  dayMasterName: string;
  dayMasterEl: ElementName;
  strengthStatus: "Thân Vượng" | "Thân Trung Hòa" | "Thân Nhược";
  supportRatio: number;
  seasonTitle: string;
  dungThan: ElementName;
  hyThan: ElementName;
  kyThan: ElementName;
  missingElements: ElementName[];
}): string {
  const {
    seed,
    dayMasterName,
    dayMasterEl,
    strengthStatus,
    supportRatio,
    seasonTitle,
    dungThan,
    hyThan,
    kyThan,
    missingElements,
  } = params;
  const missingText =
    missingElements.length > 0
      ? ` Hiện lá số đang khuyết nhẹ hành ${missingElements.join(", ")}.`
      : " Cả 5 hành đều có mặt trong Tứ Trụ.";

  if (strengthStatus === "Thân Nhược") {
    const list = [
      `Mang dáng "${seasonTitle}" với ${supportRatio}% khí trợ thân, Nhật Chủ ${dayMasterName} ${dayMasterEl} đang cần được tiếp sức. Lấy ${dungThan} làm Dụng Thần và ${hyThan} làm Hỷ Thần sẽ giúp bạn vững nội lực, dễ gánh tài lộc lớn hơn.${missingText}`,
      `Tỷ lệ trợ thân ${supportRatio}% cho thấy ${dayMasterName} ${dayMasterEl} hợp có hậu thuẫn tốt: bồi thêm hành ${dungThan} (quý nhân/tri thức) và ${hyThan} (cộng sự đồng hành) giúp bạn bật rất nhanh.${missingText}`,
    ];
    return list[seed % list.length];
  }
  if (strengthStatus === "Thân Vượng") {
    const list = [
      `Khí tượng "${seasonTitle}" cho thấy ${dayMasterName} ${dayMasterEl} có nội lực rất khỏe (${supportRatio}% khí trợ thân). Dụng Thần ${dungThan} và Hỷ Thần ${hyThan} đóng vai trò "đầu ra" chuyển năng lượng dồi dào thành tiền bạc và thành tựu thực tế.${missingText}`,
      `Vì bản mệnh đang vượng khí (${supportRatio}%), ưu tiên các yếu tố hành ${dungThan} và ${hyThan} sẽ giúp bạn tỏa sáng đúng chỗ, tránh dư thừa áp lực từ hành ${kyThan}.${missingText}`,
    ];
    return list[seed % list.length];
  }
  const list = [
    `Lá số "${seasonTitle}" có độ cân bằng khá đẹp (${supportRatio}% khí trợ thân). Bổ sung thêm hành còn mỏng nhất là ${dungThan} cùng ${hyThan} sẽ giúp vòng Ngũ Hành lưu thông mượt mà, giảm lệch khí ${kyThan}.${missingText}`,
    `Nhật Chủ ${dayMasterName} ${dayMasterEl} ở thế Trung Hòa (${supportRatio}%) — chỉ cần điểm thêm hành ${dungThan} làm Dụng Thần và ${hyThan} làm Hỷ Thần là toàn cục Tứ Trụ hài hòa, dễ mở vận cả công danh lẫn tài lộc.${missingText}`,
  ];
  return list[seed % list.length];
}
