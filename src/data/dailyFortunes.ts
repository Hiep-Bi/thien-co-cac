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

// 1. Theo thứ trong tuần (lịch xoay vòng 7 ngày — giữ nguyên từng câu gốc)
export const WEEKDAY_FORTUNES: WeekdayFortune[] = [
  {
    dayIndex: 1,
    dayLabel: "Thứ 2",
    vibeTitle: "Khởi vận",
    featuredQuote: "Đầu tuần mở bánh, mở luôn vía suôn sẻ – cả tuần chạy mượt.",
    bonusQuotes: [
      "Mỉm cười phát đầu tuần, deadline thấy cũng tự động né đường.",
      "Nhâm nhi chút ngọt sáng thứ 2, năng lượng lên vèo vèo tới cuối tuần.",
    ],
    cookieStamp: "Mở vận hôm nay",
    luckyAction: "Gửi một tin nhắn dễ thương hoặc lời chúc sáng cho người bạn quý trước 10h.",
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
    ],
    cookieStamp: "Đủ ngọt – đủ hên",
    luckyAction: "Đi dạo một vòng, chụp một bức ảnh bầu trời hoặc tụ tập ăn bánh cùng bạn thân.",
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
    ],
    cookieStamp: "An yên từng lát",
    luckyAction: "Tắt bớt thông báo 1 tiếng, nghe bản nhạc chill và ngủ sớm hơn bình thường 30 phút.",
    sweetPairing: "Bánh quy trà xanh / trà hoa cúc mật ong",
    luckyHours: "19:00 – 21:30",
  },
];

// 2. Theo nhóm "mở vận" (bốc thăm ngẫu nhiên — giữ nguyên 5 nhóm & câu gốc)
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
    ],
    cookieStamp: "Cắn là đỏ",
    luckyAction: "Thử một món uống mới hoặc đi một khung giờ khác thường để đón bất ngờ dễ thương.",
    sweetPairing: "Bánh quy may mắn (Fortune Cookie) / bánh tart phô mai",
  },
];

// 3. Câu ngắn viết thẳng lên bánh / bánh quy / cookie (giữ nguyên 5 câu gốc + thêm vài câu đồng điệu)
export const COOKIE_STAMP_PHRASES: CookieStampPhrase[] = [
  { id: "mo-van", text: "Mở vận hôm nay", tagline: "Khởi ngày tươi sáng", isFeatured: true },
  { id: "du-ngot", text: "Đủ ngọt – đủ hên", tagline: "Ngọt miệng, hên cả ngày", isFeatured: true },
  { id: "can-la-do", text: "Cắn là đỏ", tagline: "Cắn một miếng là gặp đỏ", isFeatured: true },
  { id: "loc-toi", text: "Lộc tới liền tay", tagline: "Tài lộc gõ cửa", isFeatured: true },
  { id: "an-yen", text: "An yên từng lát", tagline: "Nhẹ lòng từng khoảnh khắc", isFeatured: true },
  { id: "cuoi-la-hen", text: "Cười là hên tới", tagline: "Tâm vui tự hút vận lành", isFeatured: false },
  { id: "via-suon-se", text: "Vía suôn sẻ", tagline: "Mọi việc trơn tru", isFeatured: false },
  { id: "gap-quy-nhan", text: "Gặp đúng người", tagline: "Quý nhân đồng hành", isFeatured: false },
];

export function getTodayWeekdayFortune(date: Date = new Date()): WeekdayFortune {
  const dayIndex = date.getDay(); // 0=Sun, 1=Mon...6=Sat
  return WEEKDAY_FORTUNES.find((item) => item.dayIndex === dayIndex) || WEEKDAY_FORTUNES[0];
}
