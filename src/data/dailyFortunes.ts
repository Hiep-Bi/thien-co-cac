export interface WeekdayFortune {
  dayIndex: number; // 0 = Sunday, 1 = Monday ... 6 = Saturday (JS Date.getDay())
  dayLabel: string;
  vibeTitle: string;
  featuredQuote: string;
  bonusQuotes: string[];
  cookieStamp: string;
  luckyAction: string;
  sweetPairing: string;
  luckyHours: string;
}

export type LuckGroupId = "tai-loc" | "quy-nhan" | "binh-an" | "tinh-duyen" | "bat-ngo";

export interface LuckGroupFortune {
  id: LuckGroupId;
  label: string;
  shortLabel: string;
  accentColor: string;
  featuredQuote: string;
  extraQuotes: string[];
  cookieStamp: string;
  luckyAction: string;
  sweetPairing: string;
}

export interface CookieStampPhrase {
  id: string;
  text: string;
  tagline: string;
  isFeatured: boolean;
}

// 1. Theo thứ trong tuần (lịch xoay vòng 7 ngày — giữ nguyên 7 câu gốc làm câu nổi bật đầu tiên)
export const WEEKDAY_FORTUNES: WeekdayFortune[] = [
  {
    dayIndex: 1,
    dayLabel: "Thứ 2",
    vibeTitle: "Khởi vận",
    featuredQuote: "Đầu tuần mở bánh, mở luôn vía suôn sẻ – cả tuần chạy mượt.",
    bonusQuotes: [
      "Mỉm cười phát đầu tuần, deadline thấy cũng tự động né đường.",
      "Nhâm nhi chút ngọt sáng thứ 2, năng lượng lên vèo vèo tới cuối tuần.",
      "Đầu tuần lòng vui, đi đường gặp đèn xanh, mở máy gặp tin lành.",
      "Bánh thơm đầu sáng, việc khó hóa nhẹ tênh ngay từ bước mở màn.",
      "Thứ 2 không áp lực — cứ nhẩn nha làm tốt từng việc là vía đẹp cả tuần.",
    ],
    cookieStamp: "Mở vận hôm nay",
    luckyAction: "Gửi một lời chúc dễ thương cho người bạn quý trước 10h sáng.",
    sweetPairing: "Bánh quy bơ vàng + trà sữa nhài / cà phê sữa đá ít ngọt",
    luckyHours: "09:00 – 11:00",
  },
  {
    dayIndex: 2,
    dayLabel: "Thứ 3",
    vibeTitle: "Hút lộc",
    featuredQuote: "Bánh ngọt vừa miệng, deal chốt vừa tay, lộc về vừa đủ.",
    bonusQuotes: [
      "Cứ tự tin bấm nút gửi đề xuất hôm nay — vía gật đầu đang rất cao.",
      "Tiền nhỏ tích thành lộc lớn, việc khó tự nhiên có lối tháo gỡ nhẹ tênh.",
      "Thứ 3 mát tay: báo giá gọn, khách cười vui, tài khoản chuẩn bị ting-ting.",
      "Cắn miếng bánh thơm, chốt luôn đơn đẹp — vía bán hàng hôm nay cực sáng.",
      "Chủ động mở lời trước một nhịp, lộc rơi trúng tay lúc nào không hay.",
    ],
    cookieStamp: "Lộc tới liền tay",
    luckyAction: "Sắp lại góc làm việc 2 phút và chốt dứt điểm 1 đầu việc quan trọng nhất.",
    sweetPairing: "Bánh dorayaki đậu đỏ / bánh su kem vani",
    luckyHours: "10:00 – 12:00 & 15:00 – 16:30",
  },
  {
    dayIndex: 3,
    dayLabel: "Thứ 4",
    vibeTitle: "Giữ nhịp",
    featuredQuote: "Giữa tuần không vội, tâm sáng, việc trôi, ví dày lên một chút.",
    bonusQuotes: [
      "Uống một ngụm nước mát, thở sâu 3 nhịp — ý tưởng xịn tự tìm tới cửa.",
      "Nhịp vừa phải nhưng cực chắc tay, hôm nay làm đâu gọn đó.",
      "Giữa tuần êm ru như lớp kem mịn, không cần gấp mà việc vẫn xong sớm.",
      "Tâm an một chút, ăn miếng bánh ngon — quý nhân đang ở ngay quanh đây.",
      "Bình tĩnh giữa tuần, chọn việc đáng làm, bớt lo chuyện nhỏ là tự thấy hên.",
    ],
    cookieStamp: "An yên từng lát",
    luckyAction: "Nghỉ mắt 5 phút giữa buổi chiều và tự thưởng một món ăn nhẹ bạn thích.",
    sweetPairing: "Bánh bông lan trứng muối / trà ô long đào",
    luckyHours: "13:30 – 15:30",
  },
  {
    dayIndex: 4,
    dayLabel: "Thứ 5",
    vibeTitle: "Bứt phá",
    featuredQuote: "Cắn một miếng lấy đà, chiều nay có tin vui gõ cửa.",
    bonusQuotes: [
      "Vía bứt tốc bật sáng: một cuộc gọi hoặc tin nhắn bất ngờ làm bạn cười tít mắt.",
      "Đừng ngại thử cách làm mới hôm nay — kết quả ngon hơn tưởng tượng nhiều.",
      "Thứ 5 bẻ khóa thế bí: chuyện tưởng kẹt bỗng thông thoáng bất ngờ.",
      "Thêm chút ngọt chiều thứ 5, bứt nhẹ một nhịp là chạm đích sớm hơn dự kiến.",
      "Cứ mạnh dạn tiến thêm một bước, hôm nay vũ trụ bật đèn xanh cho bạn.",
    ],
    cookieStamp: "Cắn là đỏ",
    luckyAction: "Chủ động bắt chuyện hoặc đề xuất ý tưởng bạn đã ấp ủ từ đầu tuần.",
    sweetPairing: "Cookie socola chip giòn rụm / bánh croissant bơ",
    luckyHours: "15:00 – 18:00",
  },
  {
    dayIndex: 5,
    dayLabel: "Thứ 6",
    vibeTitle: "Chốt đẹp",
    featuredQuote: "Cuối tuần gõ cửa, công xong, tiền về, lòng nhẹ tênh.",
    bonusQuotes: [
      "Mọi đầu việc khó tự xếp hàng ngay ngắn, tối nay tha hồ ăn ngon ngủ kỹ.",
      "Chốt tuần đẹp như ý, ví rủng rỉnh và tâm trạng phơi phới.",
      "Thứ 6 chốt sổ mượt mà — phần thưởng xứng đáng đang chờ bạn cuối ngày.",
      "Xong việc sớm, rủ bạn đi ăn bánh uống trà, cười vang cả buổi tối!",
      "Mọi nỗ lực cả tuần nay kết trái ngọt — nhẹ lòng đón cuối tuần rực rỡ.",
    ],
    cookieStamp: "Đủ ngọt – đủ hên",
    luckyAction: "Ghi lại 3 điều bạn làm tốt tuần này và lên kế hoạch tự thưởng cuối tuần.",
    sweetPairing: "Bánh tart trứng ấm nóng / matcha latte",
    luckyHours: "16:00 – 19:00",
  },
  {
    dayIndex: 6,
    dayLabel: "Thứ 7",
    vibeTitle: "Xả hơi",
    featuredQuote: "Hôm nay chỉ cần vui – bánh lo ngọt, đời lo chill.",
    bonusQuotes: [
      "Tạm tắt chế độ lo âu, bật chế độ tận hưởng — niềm vui nhỏ hôm nay kéo vía lành cả tuần sau.",
      "Đi đâu cũng gặp người dễ thương, ăn gì cũng thấy vừa miệng.",
      "Thứ 7 thảnh thơi, cười nhiều hơn một chút để vận may tự tìm đến gõ cửa.",
      "Hôm nay hợp hẹn hò, đi dạo, ăn món mình mê và chụp một tấm hình thật tươi.",
      "Đời nhẹ tênh khi bạn cho phép mình vui trọn vẹn không cần lý do.",
    ],
    cookieStamp: "Đủ ngọt – đủ hên",
    luckyAction: "Đi dạo một vòng, chụp bức ảnh bầu trời hoặc tụ tập ăn bánh cùng bạn thân.",
    sweetPairing: "Bánh tiramisu / bánh bao sữa nóng hổi",
    luckyHours: "10:00 – 20:00",
  },
  {
    dayIndex: 0,
    dayLabel: "Chủ nhật",
    vibeTitle: "Nạp lại",
    featuredQuote: "Sạc đầy pin lành, cất hết mệt mỏi, mai lại đón vận mới.",
    bonusQuotes: [
      "Tâm an một chút, ngủ ngon một giấc — thứ 2 tới tự dưng thấy đời nhẹ như mây.",
      "Hôm nay hợp dọn nhẹ góc nhỏ, uống trà ấm và ấp ủ điều hay cho tuần mới.",
      "Chủ nhật dịu dàng: ăn ngon, nghỉ kỹ, giữ nụ cười hiền là tự hút may mắn.",
      "Mọi lo toan tuần cũ gửi lại phía sau — tuần mới mở ra với toàn điều dễ chịu.",
      "Một tách trà ấm, một chiếc bánh thơm và giấc ngủ sâu là lá bùa bình an nhất.",
    ],
    cookieStamp: "An yên từng lát",
    luckyAction: "Tắt bớt thông báo 1 tiếng, nghe bản nhạc chill và ngủ sớm hơn 30 phút.",
    sweetPairing: "Bánh quy trà xanh / trà hoa cúc mật ong",
    luckyHours: "19:00 – 21:30",
  },
];

// 2. Theo nhóm "mở vận" (bốc thăm ngẫu nhiên — giữ nguyên 5 câu gốc đầu tiên)
export const LUCK_GROUP_FORTUNES: LuckGroupFortune[] = [
  {
    id: "tai-loc",
    label: "Vận tài lộc",
    shortLabel: "Tài Lộc",
    accentColor: "#E5B95C",
    featuredQuote: "Vía tiền vào như nước, ra nhỏ giọt như kem.",
    extraQuotes: [
      "Hôm nay chốt đơn mượt tay, khách dễ thương, lộc rơi trúng túi.",
      "Tài khoản sắp ting-ting hoặc có kèo ngon bất ngờ gõ cửa.",
      "Tiền tiêu cho niềm vui nhỏ hôm nay, mai quay về gấp đôi.",
      "Lộc nhỏ tới trước, lộc lớn theo sau — cứ vui vẻ mở ví đúng chỗ là giàu.",
      "Đúng người, đúng giá, đúng lúc — hôm nay cực mát tay trong chuyện tiền bạc.",
      "Một cơ hội kiếm thêm thu nhập thú vị đang nấp sau cuộc trò chuyện hôm nay.",
      "Ví gọn gàng, tâm hào sảng — dòng tiền tự nhiên lưu thông suôn sẻ.",
    ],
    cookieStamp: "Lộc tới liền tay",
    luckyAction: "Cất gọn hóa đơn cũ trong ví và tự nhủ một mục tiêu tài chính vui vẻ cho tháng này.",
    sweetPairing: "Bánh quy bơ vàng / bánh dứa tài lộc",
  },
  {
    id: "quy-nhan",
    label: "Vận quý nhân",
    shortLabel: "Quý Nhân",
    accentColor: "#8CC5A2",
    featuredQuote: "Hôm nay gặp đúng người, nói đúng câu, việc tự hanh thông.",
    extraQuotes: [
      "Người giúp bạn hôm nay có thể đang ở rất gần — cứ mở lời thật chân thành nhé.",
      "Một lời khen nhỏ bạn trao đi hôm nay sẽ mở ra cánh cửa bất ngờ.",
      "Vía duyên ăn nói cực sáng: trình bày gì cũng dễ được ủng hộ.",
      "Quý nhân không ở đâu xa — đôi khi là người vừa mỉm cười chào bạn sáng nay.",
      "Hôm nay hợp hỏi ý kiến người đi trước: chỉ 1 câu gợi ý giúp tiết kiệm cả tuần loay hoay.",
      "Gặp đối tác đồng điệu, nói nửa câu đã hiểu cả ý.",
      "Sự tử tế bạn gieo từ trước nay bất ngờ quay lại thành một bàn tay nâng đỡ.",
    ],
    cookieStamp: "Mở vận hôm nay",
    luckyAction: "Khen thật lòng một đồng nghiệp hoặc người thân ngay hôm nay.",
    sweetPairing: "Bánh dorayaki / trà sen vàng",
  },
  {
    id: "binh-an",
    label: "Vận bình an",
    shortLabel: "Bình An",
    accentColor: "#7AB8D9",
    featuredQuote: "Chậm một nhịp vẫn tới, nhẹ một lòng vẫn đủ.",
    extraQuotes: [
      "Mọi chuyện rồi sẽ êm ru như lớp kem mịn — hít sâu một cái là thấy nhẹ lòng.",
      "Hôm nay tâm sáng, đi đường gặp đèn xanh, việc gấp hóa êm xuôi.",
      "Không cần cố làm siêu nhân, chỉ cần bình an và mỉm cười là đã thắng lớn.",
      "Nắng đẹp, trà ấm, lòng không vội — đó đã là một ngày cực kỳ may mắn rồi.",
      "Chuyện gì chưa xong hôm nay thì mai làm tiếp, giữ sức khỏe và giấc ngủ mới là nhất.",
      "Bớt nghĩ chuyện đã qua, tận hưởng miếng bánh ngon trước mặt — tâm lập tức sáng bừng.",
      "Sóng gió ngoài kia tự lùi lại khi bên trong bạn giữ được sự êm dịu.",
    ],
    cookieStamp: "An yên từng lát",
    luckyAction: "Uống một cốc nước ấm, thả lỏng vai và cười mỉm 10 giây — tâm sáng vận tự tới!",
    sweetPairing: "Bánh bông lan mềm / trà hoa cúc",
  },
  {
    id: "tinh-duyen",
    label: "Vận tình duyên",
    shortLabel: "Tình Duyên",
    accentColor: "#E898A8",
    featuredQuote: "Ngọt từ đầu lưỡi, ấm tới cuối ngày – biết đâu có người nhắn.",
    extraQuotes: [
      "Hôm nay ánh mắt bạn rất có duyên — dễ nhận được tín hiệu dễ thương từ ai đó.",
      "Chia đôi một chiếc bánh ngọt, nhân đôi độ ấm áp trong tim.",
      "Tình cảm nảy nở từ những câu hỏi thăm nhỏ xíu — đừng ngại thả một icon dễ thương.",
      "Vía duyên mở sáng: đi đâu cũng dễ gặp người hợp tần số nói chuyện cực cuốn.",
      "Một buổi hẹn cà phê hay đi ăn vặt bất chợt hôm nay mang lại cảm giác ấm áp bất ngờ.",
      "Cứ là chính mình thật tự nhiên — sự vui vẻ của bạn là thỏi nam châm hút người thương.",
      "Nếu đang giận hờn nhỏ xíu, một chiếc bánh ngọt sẽ hóa giải trong 3 giây!",
    ],
    cookieStamp: "Đủ ngọt – đủ hên",
    luckyAction: "Nhắn hỏi thăm một người làm bạn thấy ấm lòng hoặc mời họ một món ngọt nhỏ.",
    sweetPairing: "Cookie dâu tây / bánh macaron hồng",
  },
  {
    id: "bat-ngo",
    label: "Vận may bất ngờ",
    shortLabel: "May Bất Ngờ",
    accentColor: "#C59BE8",
    featuredQuote: "Quẻ lành báo: hôm nay có chuyện vui không cần đoán trước.",
    extraQuotes: [
      "Vũ trụ vừa gửi một gói 'hên bất thình lình' — nhớ mở lòng để nhận nhé!",
      "Càng cười nhiều hôm nay, xác suất gặp chuyện trùng hợp vui vẻ càng tăng vọt.",
      "Đi một lối quen nhưng lại bắt gặp niềm vui mới toanh.",
      "Có thể là một món quà nhỏ, một lời khen xịn hay một tin nhắn bạn chờ bấy lâu.",
      "Hôm nay dễ gặp kiểu may mắn dễ thương: hết hàng bỗng còn đúng 1 suất cho bạn!",
      "Đừng lên kịch bản quá chặt — bất ngờ đẹp nhất hôm nay nằm ngoài kế hoạch.",
      "Bóc bánh thấy vui là tín hiệu đầu tiên, phần quà thứ hai đang trên đường tới!",
    ],
    cookieStamp: "Cắn là đỏ",
    luckyAction: "Thử một món uống mới hoặc đi một khung giờ khác thường để đón bất ngờ dễ thương.",
    sweetPairing: "Bánh quy may mắn (Fortune Cookie) / bánh tart phô mai",
  },
];

// 3. Câu ngắn viết thẳng lên bánh / bánh quy / cookie (giữ nguyên 5 câu gốc đầu tiên + mở rộng đa dạng)
export const COOKIE_STAMP_PHRASES: CookieStampPhrase[] = [
  { id: "mo-van", text: "Mở vận hôm nay", tagline: "Khởi ngày tươi sáng", isFeatured: true },
  { id: "du-ngot", text: "Đủ ngọt – đủ hên", tagline: "Ngọt miệng, hên cả ngày", isFeatured: true },
  { id: "can-la-do", text: "Cắn là đỏ", tagline: "Cắn một miếng là gặp đỏ", isFeatured: true },
  { id: "loc-toi", text: "Lộc tới liền tay", tagline: "Tài lộc gõ cửa", isFeatured: true },
  { id: "an-yen", text: "An yên từng lát", tagline: "Nhẹ lòng từng khoảnh khắc", isFeatured: true },
  { id: "cuoi-la-hen", text: "Cười là hên tới", tagline: "Tâm vui tự hút vận lành", isFeatured: false },
  { id: "via-suon-se", text: "Vía suôn sẻ", tagline: "Mọi việc trơn tru", isFeatured: false },
  { id: "gap-quy-nhan", text: "Gặp đúng người", tagline: "Quý nhân đồng hành", isFeatured: false },
  { id: "ting-ting-ve", text: "Ting ting về ví", tagline: "Chốt đơn gọn gàng", isFeatured: false },
  { id: "ngot-ngao-ca-ngay", text: "Ngọt cả ngày vui", tagline: "Năng lượng tích cực", isFeatured: false },
  { id: "chot-deal-muot", text: "Chốt deal mượt tay", tagline: "Vía bán hàng cực sáng", isFeatured: false },
  { id: "tam-sang-van-hanh", text: "Tâm sáng vận hanh", tagline: "Bình an khai sáng", isFeatured: false },
];

export function getTodayWeekdayFortune(date: Date = new Date()): WeekdayFortune {
  const dayIndex = date.getDay(); // 0=Sun, 1=Mon...6=Sat
  return WEEKDAY_FORTUNES.find((item) => item.dayIndex === dayIndex) || WEEKDAY_FORTUNES[0];
}
