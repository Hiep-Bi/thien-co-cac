import {
  DrawnTarotCard,
  IChingHexagram,
  NumerologyCalculation,
  ZodiacSign,
} from "../types/divination";
import { BirthYearDestiny, ElementName, FIVE_ELEMENTS_DATA } from "../utils/fiveElements";
import { FaceOcrResult, PalmOcrResult } from "../ai/visionOcr";

// ============================================================================
// 1. REAL CALENDAR-DRIVEN ZODIAC (Daily / Weekly / Monthly + 144 Aspect Pairs)
// ============================================================================

const ZODIAC_ORDER = [
  "aries",
  "taurus",
  "gemini",
  "cancer",
  "leo",
  "virgo",
  "libra",
  "scorpio",
  "sagittarius",
  "capricorn",
  "aquarius",
  "pisces",
];

function getCalendarPeriodKey(period: "daily" | "weekly" | "monthly"): {
  seed: number;
  dateLabel: string;
} {
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth() + 1;
  const d = now.getDate();
  const startOfYear = new Date(y, 0, 1);
  const dayOfYear = Math.floor((now.getTime() - startOfYear.getTime()) / 86400000) + 1;
  const weekNum = Math.ceil(dayOfYear / 7);

  if (period === "daily") {
    return {
      seed: y * 13 + m * 37 + d * 17,
      dateLabel: `ngày ${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}/${y}`,
    };
  }
  if (period === "weekly") {
    return {
      seed: y * 19 + weekNum * 29 + 7,
      dateLabel: `tuần thứ ${weekNum} năm ${y}`,
    };
  }
  return {
    seed: y * 23 + m * 41 + 13,
    dateLabel: `tháng ${m}/${y}`,
  };
}

const TRANSIT_THEMES_BY_ELEMENT: Record<string, string[]> = {
  Lửa: [
    "Sao Hỏa Khai Nhịp · Bứt Tốc Quyết Đoán",
    "Nhật Quang Tỏa Sáng · Hút Thiện Cảm Tự Nhiên",
    "Lửa Ấm Giữ Nhịp · Chốt Việc Gọn Tay",
    "Cảm Hứng Bùng Nổ · Mở Hướng Ý Tưởng Mới",
    "Tĩnh Lửa Luyện Vàng · Thắng Nhờ Bình Tĩnh",
    "Vận Quý Nhân Khơi Lửa · Thuận Hợp Tác",
  ],
  Đất: [
    "Kim Tinh Vượng Lộc · Tích Sản Chắc Tay",
    "Nền Móng Vững Vàng · Chốt Hạng Mục Lớn",
    "Nhịp Chậm Mà Chắc · Thu Hoạch Từ Chữ Tín",
    "Cải Tiến Thực Tế · Tối Ưu Thời Gian & Dòng Tiền",
    "Ấm Áp Gia Đạo · Hậu Phương Tiếp Sức",
    "Sàng Lọc Tinh Gọn · Giữ Việc Sinh Lời Nhất",
  ],
  Khí: [
    "Thủy Tinh Sắc Bén · Đàm Phán & Kết Nối Mượt",
    "Gió Mới Đổi Không Khí · Bật Ý Tưởng Khác Biệt",
    "Duyên Giao Tiếp Mở · Tin Vui Từ Bạn Bè & Đối Tác",
    "Tư Duy Minh Bạch · Gỡ Rối Nhanh Điểm Nghẽn",
    "Mở Rộng Mạng Lưới · Cơ Hội Qua Lời Giới Thiệu",
    "Nhịp Nhẹ Thư Thái · Học Mới & Chỉnh Lại Kế Hoạch",
  ],
  Nước: [
    "Nguyệt Quang Trực Giác · Cảm Nhận Cực Chuẩn",
    "Dòng Chảy Hòa Dịu · Chữa Lành & Gắn Kết Sâu",
    "Tài Lộc Ẩn Dòng · Quà Bất Ngờ Hoặc Cơ Hội Ngách",
    "Sáng Tạo Có Hồn · Chạm Cảm Xúc Người Đối Diện",
    "Lặng Sóng Tích Lực · Nạp Pin Trước Cú Bật",
    "Quý Nhân Thấu Hiểu · Thuận Đường Tình Cảm & Hợp Tác",
  ],
};

const ZODIAC_LOVE_ROTATIONS: Record<string, string[]> = {
  daily: [
    "Hôm nay dễ có khoảnh khắc ấm áp bất ngờ từ một lời hỏi thăm ngắn; cứ trả lời thật chân thành và nhẹ nhàng.",
    "Không khí cảm xúc hôm nay rất hợp rủ nhau ăn một món ngon hoặc đi dạo đổi gió thay vì chỉ nhắn tin qua màn hình.",
    "Nếu có hiểu lầm nhỏ tồn đọng, hôm nay là ngày đẹp để nói thẳng bằng giọng mềm — đối phương rất dễ mở lòng lắng nghe.",
    "Nét duyên tự nhiên của bạn đang lên điểm; người độc thân dễ bắt sóng thú vị từ cuộc trò chuyện tình cờ trong ngày.",
    "Hôm nay hợp lắng nghe nhiều hơn góp ý: chỉ cần một câu khen đúng lúc là không khí giữa hai người dịu ngọt ngay.",
    "Tôn trọng khoảng không gian riêng một chút sẽ giúp cả hai thấy nhớ nhau và trân trọng nhau hơn vào cuối ngày.",
  ],
  weekly: [
    "Tuần này tình cảm ấm dần lên từ giữa tuần trở đi — một cuộc hẹn cuối tuần được chuẩn bị gọn gàng sẽ tạo kỷ niệm rất đẹp.",
    "Nhịp cảm xúc tuần này khuyến khích sự rõ ràng: nói thẳng mong muốn của bạn thay vì kỳ vọng đối phương tự đoán.",
    "Cơ hội mở rộng vòng kết nối xã giao khá sáng; dễ gặp người chung gu hoặc được bạn bè giới thiệu mối duyên dễ mến.",
    "Đừng để áp lực công việc đầu tuần làm nguội bầu không khí — dành trọn 1 buổi tối không điện thoại sẽ cứu cả tuần.",
    "Tuần này rất hợp cùng nhau lên kế hoạch nhỏ cho chuyến đi, mua sắm tổ ấm hoặc mục tiêu chung 3 tháng tới.",
    "Sự kiên nhẫn và hài hước nhẹ nhàng là chìa khóa giúp mọi cuộc trò chuyện tuần này trôi chảy, ấm áp.",
  ],
  monthly: [
    "Tháng này đánh dấu độ chín trong cảm xúc: bạn biết rõ mình trân trọng điều gì và không còn tốn năng lượng vào kết nối hời hợt.",
    "Cơ hội làm mới tình cảm cực sáng — các cặp đôi dễ bàn tới bước tiến nghiêm túc hơn, người độc thân dễ gặp người cùng tần số.",
    "Nửa đầu tháng ưu tiên thấu hiểu và tháo gỡ khúc mắc nhỏ; nửa cuối tháng bầu không khí lãng mạn và tin cậy tăng rõ rệt.",
    "Tháng này sức hút của bạn đến từ thần thái tự tin, độc lập và cách sống vui vẻ với chính mình trước tiên.",
    "Gia đình và những người bạn tri kỷ đóng vai trò chỗ dựa tinh thần cực lớn — hãy chủ động sum họp hoặc gọi điện hỏi thăm.",
    "Một trải nghiệm mới cùng nhau trong tháng (học workshop, đi chơi xa ngắn ngày) sẽ thổi luồng gió tươi mát cho mối quan hệ.",
  ],
};

const ZODIAC_WORK_ROTATIONS: Record<string, string[]> = {
  daily: [
    "Hôm nay hợp giải quyết dứt điểm 1 việc quan trọng nhất vào buổi sáng trước khi mở thêm đầu việc mới.",
    "Dòng tiền và cơ hội chốt kèo trong ngày khá sáng — kiểm tra kỹ con số, lịch hẹn rồi tự tin đưa ra đề xuất.",
    "Một cuộc trao đổi ngắn với đồng nghiệp hoặc khách hàng hôm nay có thể bật ra hướng xử lý tiết kiệm nửa thời gian.",
    "Tránh mua sắm bốc đồng theo cảm hứng nhất thời; tập trung vào thứ mang lại giá trị sử dụng lâu dài.",
    "Khả năng thuyết phục hôm nay rất tốt: gửi email quan trọng, trình bày ý tưởng hoặc gọi cho khách cũ đều dễ có phản hồi tích cực.",
    "Nếu tiến độ gặp khựng nhẹ buổi trưa, đừng cố ép — nghỉ 15 phút đổi góc nhìn là chiều tự thông mượt.",
  ],
  weekly: [
    "Đầu tuần lập danh sách 3 mục tiêu lõi, giữa tuần đẩy mạnh trao đổi đối tác và thứ Sáu rà soát dòng tiền sẽ cực kỳ hiệu quả.",
    "Tuần này có tín hiệu tốt về thu nhập phụ, thưởng, chốt đơn hoặc lời mời hợp tác từ mối quan hệ quen biết.",
    "Nên ưu tiên chất lượng và chữ tín thay vì chạy theo số lượng; một sản phẩm làm chỉn chu tuần này sẽ kéo thêm khách về sau.",
    "Cẩn trọng khi nhận lời hứa gấp giữa tuần — đọc kỹ điều khoản, ngân sách và thời gian giao hàng trước khi gật đầu.",
    "Đây là tuần đẹp để học thêm 1 kỹ năng thực chiến, chỉnh sửa portfolio/trang bán hàng hoặc dọn lại quy trình làm việc.",
    "Sự chủ động nhận phần việc khó nhưng rõ kết quả sẽ giúp bạn ghi điểm rất mạnh với cấp trên hoặc khách hàng.",
  ],
  monthly: [
    "Tháng này thích hợp nâng cấp quy mô ở mảng bạn đang làm tốt nhất thay vì dàn trải quá nhiều dự án mới cùng lúc.",
    "Dòng tài chính có xu hướng cải thiện rõ từ giữa tháng trở đi; nhớ trích riêng một khoản dự phòng an toàn ngay khi tiền về.",
    "Một mối quan hệ chuyên môn hoặc khách hàng cũ quay lại có thể mở ra nguồn doanh thu rất ổn định trong tháng.",
    "Tháng này thử thách khả năng quản lý thời gian: biết giao bớt việc phụ hoặc từ chối lời mời kém hiệu quả sẽ tăng mạnh thu nhập.",
    "Rất thuận lợi cho việc xây dựng thương hiệu cá nhân, làm mới hình ảnh cửa hàng/dịch vụ hoặc tung ra ưu đãi nhỏ hút khách.",
    "Cuối tháng là lúc gặt kết quả của những nỗ lực bền bỉ trước đó — tổng kết số liệu để chuẩn bị cú bật cho tháng kế tiếp.",
  ],
};

const ZODIAC_BALANCE_ROTATIONS: string[] = [
  "Ngủ sớm hơn 30 phút và uống một ly nước ấm buổi sáng giúp đầu óc trong suốt và tâm trạng cực kỳ dễ chịu.",
  "Dọn gọn lại bàn làm việc hoặc góc giường ngủ 10 phút — không gian thoáng sạch sẽ kéo năng lượng may mắn về rất nhanh.",
  "Đi bộ ngoài trời 15 phút không nhìn điện thoại giúp xả sạch cảm giác nặng đầu và bật lại cảm hứng.",
  "Tự thưởng cho mình một món đồ uống hoặc chiếc bánh yêu thích mà không cần lý do — tâm vui thì việc gì cũng trôi.",
  "Thử hít sâu 4 nhịp – giữ 4 nhịp – thở ra 6 nhịp trước giờ ăn trưa để hạ nhiệt áp lực ngay lập tức.",
  "Viết ra giấy 3 điều nhỏ bạn thấy biết ơn hôm nay; thói quen 2 phút này đổi toàn bộ năng lượng tinh thần.",
];

export function buildCalendarZodiacEnhancement(params: {
  sign: ZodiacSign;
  period: "daily" | "weekly" | "monthly";
  baseProfile: {
    color: string;
    time: string;
    ally: string;
    love: string;
    work: string;
    balance: string;
    advice: string;
  };
}) {
  const { sign, period, baseProfile } = params;
  const signIdx = Math.max(0, ZODIAC_ORDER.indexOf(sign.id));
  const cal = getCalendarPeriodKey(period);
  const seed = cal.seed + signIdx * 13;

  const themes = TRANSIT_THEMES_BY_ELEMENT[sign.element] || TRANSIT_THEMES_BY_ELEMENT["Lửa"];
  const transitTheme = themes[seed % themes.length];
  const loveRot = ZODIAC_LOVE_ROTATIONS[period][(seed + 1) % ZODIAC_LOVE_ROTATIONS[period].length];
  const workRot = ZODIAC_WORK_ROTATIONS[period][(seed + 2) % ZODIAC_WORK_ROTATIONS[period].length];
  const balRot = ZODIAC_BALANCE_ROTATIONS[(seed + 3) % ZODIAC_BALANCE_ROTATIONS.length];

  const periodLabel = period === "daily" ? "Hôm Nay" : period === "weekly" ? "Tuần Này" : "Tháng Này";
  const overviewVariants = [
    `Trong ${cal.dateLabel}, ${sign.viName} (chủ tinh ${sign.ruler} · nguyên tố ${sign.element}) đón luồng năng lượng "${transitTheme}". Khí chất ${sign.traits.toLowerCase()} giúp bạn bắt nhịp rất nhanh với những diễn biến mới.`,
    `Nhìn vào bản đồ sao ${cal.dateLabel}, cung ${sign.viName} bước vào pha "${transitTheme}". Năng lượng ${sign.modality.toLowerCase()} của nhóm ${sign.element} khuyên bạn vừa giữ bản sắc riêng vừa linh hoạt theo cơ hội thực tế.`,
    `Chu kỳ ${periodLabel.toLowerCase()} (${cal.dateLabel}) mang tới cho ${sign.viName} sắc thái "${transitTheme}". Khi phát huy đúng điểm sáng "${sign.traits.split(",")[0].trim().toLowerCase()}", mọi việc đều nhẹ nhàng hơn dự tính.`,
  ];

  const luckyNum = ((seed + sign.startDay) % 9) + 1;
  const luckyNum2 = ((seed * 3 + sign.startMonth) % 9) + 1;

  return {
    title: `${sign.viName} — Vận Trình ${periodLabel} (${cal.dateLabel})`,
    celestialTheme: transitTheme,
    overview: overviewVariants[seed % overviewVariants.length],
    loveAndConnection: `${baseProfile.love} ${loveRot}`,
    workAndFinance: `${baseProfile.work} ${workRot}`,
    innerBalance: `${baseProfile.balance} ${balRot}`,
    luckyNumber: luckyNum === luckyNum2 ? String(luckyNum) : `${luckyNum} · ${luckyNum2}`,
    advice: baseProfile.advice,
  };
}

export function buildZodiacPairAspect(signA: ZodiacSign, signB: ZodiacSign) {
  const idxA = Math.max(0, ZODIAC_ORDER.indexOf(signA.id));
  const idxB = Math.max(0, ZODIAC_ORDER.indexOf(signB.id));
  const rawDiff = Math.abs(idxA - idxB);
  const steps = Math.min(rawDiff, 12 - rawDiff); // 0..6 (0°, 30°, 60°, 90°, 120°, 150°, 180°)

  const aspectMap: Record<
    number,
    {
      label: string;
      score: number;
      overview: string;
      love: string;
      work: string;
      advice: string;
    }
  > = {
    0: {
      label: "Trùng Tụ 0° · Soi Gương Đồng Điệu",
      score: 88,
      overview: `Hai tâm hồn cùng chòm sao ${signA.viName} hiểu nhau tới từng phản xạ nhỏ mà chẳng cần giải thích dài dòng — đồng cảm cực nhanh nhưng đôi khi cùng bướng một lúc.`,
      love: "Rất dễ bắt sóng vui vẻ, cùng gu ăn uống và thẩm mỹ; chỉ cần thỏa thuận trước ai sẽ là người hạ giọng làm hòa trước khi cả hai cùng nóng.",
      work: "Phối hợp ăn ý tốc độ cao; nên chủ động phân chia người lo ý tưởng và người kiểm chi tiết để không bị trùng điểm mù.",
      advice: "Trân trọng sự giống nhau nhưng đừng quên khích lệ nét cá tính riêng của mỗi người.",
    },
    1: {
      label: "Bán Lục Hợp 30° · Hàng Xóm Bổ Khuyết",
      score: 79,
      overview: `${signA.viName} và ${signB.viName} nằm kế cận nhau trên vòng Hoàng Đạo: hai phong cách sống khác biệt rõ rệt, càng cởi mở học hỏi nhau lại càng thấy thú vị.`,
      love: "Một người mở rộng góc nhìn cho người kia — tình cảm tiến chậm nhưng chắc, càng hiểu nhịp sống của nhau càng gắn bó bền.",
      work: "Sự bù trừ giữa nguyên tố " + signA.element + " và " + signB.element + " giúp đội nhóm cân bằng rất tốt giữa cảm hứng và thực thi.",
      advice: "Thay vì muốn đối phương giống mình, hãy xem sự khác biệt là mảnh ghép làm cả hai hoàn chỉnh hơn.",
    },
    2: {
      label: "Lục Hợp 60° · Duyên Hài Hòa & Dễ Chịu",
      score: 91,
      overview: `Góc Lục Hợp 60° giữa ${signA.viName} (${signA.element}) và ${signB.viName} (${signB.element}) là một trong những cặp ăn ý nhất: nhẹ nhàng, tin cậy và tiếp năng lượng tích cực cho nhau.`,
      love: "Vừa là người yêu vừa là bạn thân tri kỷ — trò chuyện không biết chán, ít khi gây áp lực và rất biết nâng đỡ cảm xúc của nhau.",
      work: "Hợp tác cực kỳ trơn tru: một người giỏi mở cánh cửa cơ hội, người kia khéo chốt gọn và giữ vững kết quả.",
      advice: "Chủ động tạo thêm những mục tiêu chung mới mẻ để mối quan hệ vừa êm ấm vừa không bao giờ nhạt.",
    },
    3: {
      label: "Vuông Góc 90° · Sức Hút Mạnh & Thử Thách Trưởng Thành",
      score: 76,
      overview: `Góc 90° tạo ra sức hút ban đầu rất mãnh liệt giữa ${signA.viName} và ${signB.viName}. Cả hai đều có cái tôi rõ rệt — nếu biết tôn trọng ranh giới, đây lại là cặp đôi thúc đẩy nhau thành công vượt bậc.`,
      love: "Cảm xúc giàu cao trào và chẳng bao giờ nhàm chán; tránh tranh thắng thua trong lúc nóng giận, chuyển sang trao đổi khi cả hai đã dịu xuống.",
      work: "Hai góc nhìn phản biện sắc bén giúp dự án tránh được rất nhiều rủi ro — miễn là chốt rõ ai quyết cuối ở từng hạng mục.",
      advice: "Thay câu 'tại sao bạn lại làm vậy?' bằng 'chúng ta thử cách nào cả hai đều thoải mái nhé?' là hóa giải 90% xung đột.",
    },
    4: {
      label: "Tam Hợp 120° · Đồng Nguyên Tố Thiên Định",
      score: 95,
      overview: `Góc Tam Hợp 120° cùng nguyên tố ${signA.element} giúp ${signA.viName} và ${signB.viName} hòa nhịp tự nhiên như cá gặp nước — chỉ cần ánh mắt là hiểu ý nhau.`,
      love: "Tình cảm ấm áp, tự nhiên và ít tốn sức giải thích; ở bên nhau mang lại cảm giác an toàn, vui vẻ và đồng hành đường dài rất đẹp.",
      work: "Chung tầm nhìn và tốc độ xử lý, rất hợp cùng khởi nghiệp, kinh doanh gia đình hoặc triển khai dự án sáng tạo chung.",
      advice: "Vì quá thoải mái nên đôi khi dễ chủ quan — nhớ vẫn giữ những cử chỉ lãng mạn và sự chăm chút nhỏ mỗi tuần nhé.",
    },
    5: {
      label: "Bất Đồng Góc 150° · Lạ Mà Cuốn, Cần Điều Chỉnh Nhịp",
      score: 74,
      overview: `${signA.viName} (${signA.element}) và ${signB.viName} (${signB.element}) hoạt động theo hai nhịp hoàn toàn khác nhau — chính sự bí ẩn đó lại tạo nét tò mò khó cưỡng.`,
      love: "Cần thời gian tìm hiểu cách thể hiện tình yêu của nhau (người chuộng lời nói, người chuộng hành động); khi đã hiểu 'ngôn ngữ yêu' của đối phương sẽ rất sâu sắc.",
      work: "Đừng cố ép cùng một quy trình — giao kết quả cuối cùng rõ ràng và để mỗi người tự làm theo sở trường riêng sẽ cho hiệu suất bất ngờ.",
      advice: "Kiên nhẫn và giao tiếp rõ ràng từng kỳ vọng nhỏ là bí quyết biến cặp đôi 150° thành bộ đôi cực bền.",
    },
    6: {
      label: "Đối Xung 180° · Nam Châm Trái Dấu Hút Nhau",
      score: 86,
      overview: `Nằm đối diện 180° trên trục Hoàng Đạo, ${signA.viName} sở hữu đúng điều ${signB.viName} đang tìm kiếm và ngược lại — sức hút bổ sung cực mạnh, dễ tạo nên cặp đôi biểu tượng.`,
      love: "Khi yêu nhau thật lòng sẽ bù trừ hoàn hảo cho nhau cả trong đời sống lẫn tâm hồn; bí quyết là đứng về cùng một phía trước vấn đề thay vì đứng đối đầu.",
      work: "Cặp bài trùng 'trong ngoài phối hợp' cực đỉnh: một người tỏa sáng đối ngoại, người kia giữ vững hậu phương và chiến lược.",
      advice: "Học cách ngưỡng mộ điểm mạnh của đối phương ở chính lĩnh vực mình còn yếu — hai bạn ghép lại thành một tổng thể trọn vẹn.",
    },
  };

  return aspectMap[steps] || aspectMap[2];
}

// ============================================================================
// 2. MULTI-METRIC PALM & FACE COMBINATORIAL SYNTHESIS
// ============================================================================

export function buildRichPalmNuances(ocr: PalmOcrResult, destiny: BirthYearDestiny | null) {
  const seed =
    Math.round(ocr.palmRatio * 100) +
    Math.round(ocr.fingerToPalmRatio * 100) +
    Math.round(ocr.indexToRingRatio * 100) +
    Math.round(ocr.thumbSpanRatio * 100) +
    (destiny ? destiny.year % 60 : 0);

  // 2D:4D Finger Ratio (Index vs Ring finger) — real biometric nuance!
  const fingerBalanceNote =
    ocr.indexToRingRatio >= 1.03
      ? "Ngón trỏ trội hơn ngón áp út thể hiện khí chất tự tin, thích chủ động định hướng và có duyên quản trị, dẫn dắt tập thể."
      : ocr.indexToRingRatio <= 0.94
        ? "Ngón áp út nhỉnh hơn ngón trỏ báo hiệu gu thẩm mỹ nhạy bén, dám thử cơ hội mới và có duyên với kinh doanh, nghệ thuật hoặc đầu tư."
        : "Ngón trỏ và ngón áp út cân bằng cho thấy bạn dung hòa rất khéo giữa kỷ luật lý trí và cảm hứng sáng tạo.";

  // Thumb span openness
  const thumbNote =
    ocr.thumbSpanRatio >= 0.56
      ? "Độ mở ngón cái rộng thể hiện tính cách phóng khoáng, cởi mở, hào phóng với người thân và thích không gian tự do phát triển."
      : ocr.thumbSpanRatio <= 0.44
        ? "Góc ngón cái khép gọn cho thấy sự cẩn trọng, kín đáo trong tài chính và giữ nguyên tắc sống rất chắc."
        : "Độ mở ngón cái hài hòa biểu thị người biết linh hoạt đúng lúc: rộng rãi trong giao tiếp nhưng rõ ràng khi quyết định việc lớn.";

  // Palm shape nuance
  const palmShapeNote =
    ocr.palmRatio >= 1.15
      ? "Khung lòng bàn tay thon dài thiên về cảm nhận tinh tế, giàu ý tưởng và hợp công việc dùng trí óc, thẩm mỹ hoặc giao tiếp."
      : ocr.palmRatio <= 1.02
        ? "Khung lòng bàn tay vuông chắc thiên về thực hành, bền sức, làm đâu gọn đó và rất đáng tin cậy trong việc lớn."
        : "Tỷ lệ lòng bàn tay cân đối giúp bạn chuyển đổi mượt giữa lập kế hoạch và bắt tay thực thi.";

  const summaryOpenings = [
    `Quét 21 điểm mốc thật qua ${ocr.engineLabel} ghi nhận dáng tay hành ${ocr.handElement} (lòng tay ${ocr.palmRatio}, ngón/lòng ${ocr.fingerToPalmRatio}). ${palmShapeNote} ${fingerBalanceNote}`,
    `Cấu trúc bàn tay đo thực tế thuộc hành ${ocr.handElement} với tỷ lệ trỏ/áp út ${ocr.indexToRingRatio} và độ mở ngón cái ${ocr.thumbSpanRatio}. ${fingerBalanceNote} ${thumbNote}`,
    `Từ khung xương bàn tay hành ${ocr.handElement} kết hợp độ nét đường Sinh Đạo (${ocr.lineClarity.life}) và Trí Đạo (${ocr.lineClarity.head}), nổi bật khí chất riêng: ${palmShapeNote} ${thumbNote}`,
    `Bàn tay hành ${ocr.handElement} của bạn thể hiện rõ qua tỷ lệ ${ocr.palmRatio} và nét chỉ Tâm Đạo ${ocr.lineClarity.heart}. ${thumbNote} ${fingerBalanceNote}`,
  ];

  const headLineByClarity: Record<string, string> = {
    "sâu rõ": `Trí Đạo khắc sâu rõ nét cho thấy khả năng tập trung cao và quyết định dứt khoát. ${fingerBalanceNote}`,
    "thanh mảnh": `Trí Đạo thanh mảnh phản ánh đầu óc tinh tế, nhạy cảm với chi tiết nhỏ và sáng tạo linh hoạt. ${fingerBalanceNote}`,
    "mềm mại nhiều nhánh": `Trí Đạo mềm nhiều nhánh thể hiện tư duy đa chiều, dễ nhìn thấy nhiều phương án khác nhau trong cùng một bài toán. ${fingerBalanceNote}`,
  };

  return {
    summaryLead: summaryOpenings[seed % summaryOpenings.length],
    headMeaning: headLineByClarity[ocr.lineClarity.head] || fingerBalanceNote,
    thumbNote,
    fingerBalanceNote,
  };
}

export function buildRichFaceNuances(ocr: FaceOcrResult, destiny: BirthYearDestiny | null) {
  const seed =
    ocr.upperThirdPct * 7 +
    ocr.middleThirdPct * 11 +
    ocr.lowerThirdPct * 13 +
    ocr.symmetryScore +
    (destiny ? destiny.year % 60 : 0);

  const isBalancedThirds =
    Math.max(ocr.upperThirdPct, ocr.middleThirdPct, ocr.lowerThirdPct) -
      Math.min(ocr.upperThirdPct, ocr.middleThirdPct, ocr.lowerThirdPct) <=
    4;

  const thirdDominance = isBalancedThirds
    ? {
        label: "Tam Đình Quân Bình (Tiền – Trung – Hậu vận đều đặn)",
        insight:
          "Ba phần Trán – Mũi – Cằm cân đối hiếm thấy, biểu hiện đường đời ít thăng trầm cực đoan, càng sống điều độ càng tích phúc vững từ trẻ tới già.",
      }
    : ocr.upperThirdPct >= ocr.middleThirdPct && ocr.upperThirdPct >= ocr.lowerThirdPct
      ? {
          label: "Thượng Đình Nổi Trội (Sớm phát trí tuệ & Tiền vận sáng)",
          insight:
            "Vùng trán chiếm ưu thế báo hiệu tư duy nhanh nhạy, ham học hỏi, sớm bộc lộ năng khiếu và dễ tạo nền tảng tốt trước tuổi 30.",
        }
      : ocr.middleThirdPct >= ocr.lowerThirdPct
        ? {
            label: "Trung Đình Khí Thế (Nghị lực & Đỉnh cao tuổi 30–50)",
            insight:
              "Trục mắt – mũi – gò má nổi bật thể hiện ý chí mạnh, bản lĩnh thực chiến cao và sức bật sự nghiệp rõ nhất trong giai đoạn trung vận.",
          }
        : {
            label: "Hạ Đình Đầy Đặn (Hậu vận tụ phúc & Gia đạo ấm)",
            insight:
              "Vùng nhân trung – miệng – cằm chiếm tỷ lệ tốt cho thấy hậu vận càng lớn tuổi càng vững tài sản, có quý nhân và sự gắn bó bền chặt từ người thân.",
          };

  const jawNote =
    ocr.jawToCheekRatio >= 0.82
      ? "Khung hàm vững chãi thể hiện tinh thần kiên định, chịu áp lực giỏi và không dễ bị lung lay trước dư luận."
      : ocr.jawToCheekRatio <= 0.72
        ? "Đường nét cằm thanh gọn toát lên sự tinh tế, nhạy thẩm mỹ, giao tiếp khéo và phản xạ nhanh với xu hướng mới."
        : "Tỷ lệ hàm – gò má hài hòa giúp bạn vừa có sự mềm mại dễ gần vừa giữ được chính kiến vững vàng.";

  const symNote =
    ocr.symmetryScore >= 93
      ? `Độ cân xứng ngũ quan đạt ${ocr.symmetryScore}% rất cao — thần thái hài hòa, dễ tạo thiện cảm và cảm giác đáng tin ngay từ ánh nhìn đầu tiên.`
      : ocr.symmetryScore >= 86
        ? `Độ cân xứng ${ocr.symmetryScore}% tự nhiên, biểu cảm linh hoạt giúp bạn giao tiếp chân thật và cuốn hút.`
        : `Đường nét ngũ quan giàu cá tính riêng (${ocr.symmetryScore}%), tạo dấu ấn khó nhầm lẫn — nụ cười thoải mái chính là điểm sáng hút quý nhân nhất.`;

  const openings = [
    `Quét 478 điểm mốc 3D qua ${ocr.engineLabel} định vị khuôn mặt hành ${ocr.faceElement} với tỷ lệ Tam Đình ${ocr.upperThirdPct}% – ${ocr.middleThirdPct}% – ${ocr.lowerThirdPct}%. Điểm nổi bật là ${thirdDominance.label}: ${thirdDominance.insight}`,
    `Tướng diện hành ${ocr.faceElement} (tỷ lệ rộng/dài ${ocr.widthToHeightRatio}, hàm/gò má ${ocr.jawToCheekRatio}) cho thấy rõ dấu ấn ${thirdDominance.label}. ${jawNote} ${symNote}`,
    `Bố cục Tam Đình ${ocr.upperThirdPct}/${ocr.middleThirdPct}/${ocr.lowerThirdPct} kết hợp khung mặt hành ${ocr.faceElement} phản chiếu khí chất riêng biệt. ${symNote} ${thirdDominance.insight}`,
  ];

  return {
    strongestThirdLabel: thirdDominance.label,
    summaryLead: openings[seed % openings.length],
    jawNote,
    symNote,
  };
}

// ============================================================================
// 3. NUMEROLOGY MULTI-AXIS SYNERGY (Personality + LifePath×SoulUrge Dynamics)
// ============================================================================

const PERSONALITY_AURA: Record<number, string> = {
  1: "ấn tượng đầu tiên mạnh mẽ, độc lập và toát vẻ quyết đoán",
  2: "vẻ ngoài nhã nhặn, dịu dàng khiến người đối diện dễ mở lòng ngay",
  3: "thần thái tươi sáng, nói chuyện có duyên và dễ mang tiếng cười tới tập thể",
  4: "phong thái chỉnh tề, đáng tin cậy và tạo cảm giác vững chãi",
  5: "nét năng động, trẻ trung, cởi mở và đầy sức hút trải nghiệm",
  6: "vẻ ấm áp, chu đáo và có gu thẩm mỹ tinh tế tự nhiên",
  7: "khí chất điềm đạm, có chiều sâu bí ẩn và khiến người khác nể trọng",
  8: "thần thái chững chạc, chuyên nghiệp và toát uy tín tự nhiên",
  9: "phong thái rộng lượng, văn minh và dễ tạo thiện cảm với nhiều thế hệ",
  11: "nét thu hút tinh tế, giàu cảm hứng và hơi khác biệt so với số đông",
  22: "khí chất đĩnh đạc của người có tầm nhìn và năng lực làm việc lớn",
  33: "sự ấm áp hiền hòa khiến mọi người xung quanh cảm thấy được che chở",
};

export function buildNumerologySynergyNote(
  calc: NumerologyCalculation,
  soulDesc: string,
  expDesc: string
): string {
  const aura = PERSONALITY_AURA[calc.personality] || PERSONALITY_AURA[1];
  const isSameCore = calc.lifePath === calc.soulUrge || calc.lifePath === calc.expression;
  const dynamicLine = isSameCore
    ? `Điểm rất đặc biệt là các chỉ số lõi của bạn lặp lại đồng tần (Đường Đời ${calc.lifePath} – Linh Hồn ${calc.soulUrge} – Sứ Mệnh ${calc.expression}), tạo nên sức tập trung cực cao: nghĩ sao làm vậy, ít bị giằng xé nội tâm.`
    : `Sự giao thoa giữa Đường Đời ${calc.lifePath}, Sứ Mệnh ${calc.expression} và Linh Hồn ${calc.soulUrge} tạo nên một cá tính đa tầng — bên ngoài toát ${aura}, còn sâu bên trong lại nuôi dưỡng ${soulDesc}.`;

  const variants = [
    `${dynamicLine} Khi bạn đưa ${expDesc} vào công việc hằng ngày, cả tài chính lẫn niềm vui tinh thần sẽ cùng thăng hoa.`,
    `Người mới gặp thường ấn tượng bởi ${aura} (Nhân Cách ${calc.personality}). Nhưng động lực thật sự giúp bạn bền sức lại đến từ Linh Hồn ${calc.soulUrge} (${soulDesc}) kết hợp tài năng Sứ Mệnh ${calc.expression} (${expDesc}).`,
    `Bên trong bạn có ${soulDesc} (Linh Hồn ${calc.soulUrge}), bên ngoài lại sở hữu ${expDesc} (Sứ Mệnh ${calc.expression}) cùng ${aura}. ${isSameCore ? "Đây là bộ chỉ số thuần khí hiếm gặp — càng chuyên sâu một ngách càng thắng lớn." : "Kết hợp hài hòa hai mặt này giúp bạn vừa giữ chất riêng vừa dễ thành công thực tế."}`,
  ];
  const seed = calc.lifePath * 5 + calc.soulUrge * 7 + calc.expression * 11 + calc.personality;
  return variants[seed % variants.length];
}

// ============================================================================
// 4. TAROT 78-CARD SUIT & SPREAD-SPECIFIC ENGINE
// ============================================================================

export function buildTarotSuitAndSpreadInsight(params: {
  spreadLabel: string;
  question: string;
  drawn: DrawnTarotCard[];
}) {
  const { spreadLabel, question, drawn } = params;
  const isLoveSpread = spreadLabel.toLowerCase().includes("tình duyên");
  const majorCount = drawn.filter((d) => d.card.id < 22).length;
  const elCounts: Record<string, number> = { Lửa: 0, Nước: 0, Khí: 0, Đất: 0 };
  for (const d of drawn) {
    elCounts[d.card.element] = (elCounts[d.card.element] || 0) + 1;
  }
  const topEl = Object.entries(elCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "Đất";

  const suitVibe: Record<string, string> = {
    Lửa: isLoveSpread
      ? "Năng lượng Lửa nổi trội mang tới sức hút nồng nhiệt, sự chủ động tỏ bày và những bước tiến nhanh trong tình cảm."
      : "Năng lượng Lửa chiếm ưu thế báo hiệu thời điểm hành động, khởi động dự án mới và dám đứng lên khẳng định bản thân.",
    Nước: isLoveSpread
      ? "Năng lượng Nước dày đặc cho thấy sự rung động sâu sắc, thấu cảm và khao khát kết nối chân thành từ trái tim."
      : "Năng lượng Nước dẫn dắt nhắc bạn lắng nghe trực giác, quan tâm cảm xúc con người và giải quyết việc bằng sự mềm mỏng.",
    Khí: isLoveSpread
      ? "Năng lượng Khí nổi bật nhấn mạnh vai trò của trò chuyện thẳng thắn, làm rõ hiểu lầm và sự đồng điệu trong suy nghĩ."
      : "Năng lượng Khí chủ đạo mang lại sự tỉnh táo, tư duy sắc bén — rất hợp đàm phán, ký kết, lên kế hoạch hoặc chốt quyết định khó.",
    Đất: isLoveSpread
      ? "Năng lượng Đất vững vàng hướng mối quan hệ tới sự cam kết lâu dài, chân thành qua hành động chăm sóc đời thường."
      : "Năng lượng Đất chiếm ưu thế báo hiệu thành quả thực tế, dòng tiền ổn định và bước tiến chắc chắn nhờ sự kiên trì.",
  };

  const arcanaNote =
    majorCount === drawn.length
      ? "Toàn bộ đều là lá Ẩn Chính — đây không phải chuyện nhỏ thoáng qua mà là một bài học hoặc bước ngoặt quan trọng trong chu kỳ hiện tại."
      : majorCount > 0
        ? `Có ${majorCount} lá Ẩn Chính xen kẽ Ẩn Phụ — bức tranh lớn đã định hình, phần còn lại nằm hoàn toàn trong cách bạn lựa chọn hành động mỗi ngày.`
        : "Các lá Ẩn Phụ cho thấy tình huống nằm gọn trong tầm kiểm soát thực tế của bạn: chỉ cần điều chỉnh thói quen và cách ứng xử là xoay chuyển được ngay.";

  const spreadSpecificAction = isLoveSpread
    ? `Chủ động tạo một cuộc trò chuyện ấm áp, chân thành về điều bạn thật sự trân trọng (liên quan tới "${question.slice(0, 48)}") thay vì để im lặng tạo khoảng cách.`
    : null;

  return {
    suitSummary: `${suitVibe[topEl]} ${arcanaNote}`,
    spreadSpecificAction,
    dominantElement: topEl,
  };
}

// ============================================================================
// 5. I CHING MAI HOA DICH SO — TRIGRAM ELEMENT INTERACTION (THỂ - DỤNG)
// ============================================================================

const TRIGRAM_ELEMENT_MAP: Record<string, ElementName> = {
  Càn: "Kim",
  Đoài: "Kim",
  Ly: "Hỏa",
  Chấn: "Mộc",
  Tốn: "Mộc",
  Khảm: "Thủy",
  Cấn: "Thổ",
  Khôn: "Thổ",
};

export function buildIChingTrigramInteraction(params: {
  upperKey: string;
  lowerKey: string;
  hexagram: IChingHexagram;
  category: string;
  destiny: BirthYearDestiny | null;
}) {
  const { upperKey, lowerKey, hexagram, category, destiny } = params;
  const upperEl = TRIGRAM_ELEMENT_MAP[upperKey] || "Kim";
  const lowerEl = TRIGRAM_ELEMENT_MAP[lowerKey] || "Thổ";
  const lowerCycle = FIVE_ELEMENTS_DATA[lowerEl];

  let relationLabel = "";
  let relationInsight = "";
  if (upperEl === lowerEl) {
    relationLabel = `Tỷ Hòa (${upperKey} ${upperEl} – ${lowerKey} ${lowerEl})`;
    relationInsight = `Ngoại quái và Nội quái đồng hành ${upperEl} — trong ngoài nhất quán, thuận lợi cho hợp tác đôi bên cùng hưởng lợi và củng cố việc đang làm.`;
  } else if (upperEl === lowerCycle.generatedBy) {
    relationLabel = `Ngoại Sinh Nội (${upperEl} sinh ${lowerEl} · Đại Cát)`;
    relationInsight = `Hoàn cảnh bên ngoài (${upperKey} · ${upperEl}) tương sinh trực tiếp cho nội lực bên trong (${lowerKey} · ${lowerEl}) — tượng có quý nhân, thời cơ tự tìm tới, làm ít hưởng nhiều.`;
  } else if (upperEl === lowerCycle.generates) {
    relationLabel = `Nội Sinh Ngoại (${lowerEl} sinh ${upperEl} · Tốn Công Mở Lối)`;
    relationInsight = `Bên trong phải chủ động xuất sức, đầu tư thời gian hoặc công sức ra ngoài — càng kiên trì gieo giá trị thật thì thành quả về sau càng bền.`;
  } else if (upperEl === lowerCycle.overcomes) {
    relationLabel = `Nội Khắc Ngoại (${lowerEl} chế ${upperEl} · Chủ Động Gặt Lộc)`;
    relationInsight = `Nội lực làm chủ được tình thế bên ngoài — dù cần bỏ công xử lý bài toán khó nhưng khả năng chốt kết quả và thu tài lộc rất sáng.`;
  } else {
    relationLabel = `Ngoại Khắc Nội (${upperEl} khắc ${lowerEl} · Thủ Thế Khéo)`;
    relationInsight = `Áp lực khách quan từ bên ngoài đang lớn — không nên đối đầu trực diện, hãy giữ bình tĩnh, hoàn thiện nội lực và chờ thời điểm thuận hơn để ra tay.`;
  }

  const catLower = category.toLowerCase();
  const domainTailoredAdvice = catLower.includes("tài lộc")
    ? `Xét riêng về Tài lộc với quẻ ${hexagram.name} (${relationLabel}): ưu tiên dòng tiền chắc, kiểm chứng số liệu kỹ và tránh đầu tư theo cảm xúc đám đông.`
    : catLower.includes("tình duyên")
      ? `Xét riêng về Tình duyên – Gia đạo với quẻ ${hexagram.name} (${relationLabel}): lấy sự chân thành và mềm mại của quái ${lowerKey} làm gốc, tránh đoán ý trong im lặng.`
      : catLower.includes("sự nghiệp")
        ? `Xét riêng về Sự nghiệp – Kinh doanh với quẻ ${hexagram.name} (${relationLabel}): phát huy thế mạnh ${lowerKey} ở khâu chuẩn bị và cách ứng xử ${upperKey} khi đàm phán đối ngoại.`
        : catLower.includes("phong thủy")
          ? `Xét riêng về Phong Thủy không gian (${relationLabel}): tăng cường chất liệu hành ${FIVE_ELEMENTS_DATA[lowerEl].generatedBy} (${FIVE_ELEMENTS_DATA[FIVE_ELEMENTS_DATA[lowerEl].generatedBy].material.toLowerCase()}) để kích hoạt sinh khí cho quẻ.`
          : `Với tổng quan vận trình dưới quẻ ${hexagram.name} (${relationLabel}): đi đúng nhịp tiến – thoái theo ý tượng quẻ sẽ giúp mọi việc trôi chảy tự nhiên.`;

  const destinyLink = destiny
    ? ` Đối chiếu bản mệnh ${destiny.canChi} (${destiny.napAm} · ${destiny.element}), bạn nên dùng thêm yếu tố hành ${destiny.cycle.generatedBy} để cân bằng khí quẻ.`
    : "";

  return {
    relationLabel,
    fiveElementsNote: `${relationLabel}: ${relationInsight}${destinyLink}`,
    domainTailoredAdvice,
  };
}
