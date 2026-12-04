// ==================== DỮ LIỆU MẪU ====================

// 12 Thì
const tensesData = [
  { name: "Hiện tại đơn", structure: "S + V(s/es)", use: "Thói quen, sự thật, lịch trình", signal: "always, usually, often, every day" },
  { name: "Hiện tại tiếp diễn", structure: "S + am/is/are + V-ing", use: "Hành động đang xảy ra", signal: "now, at the moment, look!" },
  { name: "Hiện tại hoàn thành", structure: "S + have/has + V3/ed", use: "Hành động vừa hoàn thành, kết quả hiện tại", signal: "already, yet, just, since, for" },
  { name: "Hiện tại hoàn thành tiếp diễn", structure: "S + have/has + been + V-ing", use: "Hành động bắt đầu trong quá khứ và tiếp diễn đến hiện tại", signal: "all day, lately, since, for" },
  { name: "Quá khứ đơn", structure: "S + V2/ed", use: "Hành động kết thúc tại thời điểm cụ thể trong quá khứ", signal: "yesterday, last week, in 2010" },
  { name: "Quá khứ tiếp diễn", structure: "S + was/were + V-ing", use: "Hành động đang xảy ra tại một thời điểm trong quá khứ", signal: "at 8pm yesterday, while" },
  { name: "Quá khứ hoàn thành", structure: "S + had + V3/ed", use: "Hành động xảy ra trước một hành động khác trong quá khứ", signal: "before, by the time" },
  { name: "Quá khứ hoàn thành tiếp diễn", structure: "S + had + been + V-ing", use: "Hành động kéo dài trước một thời điểm trong quá khứ", signal: "for, before" },
  { name: "Tương lai đơn", structure: "S + will + V(nguyên thể)", use: "Hành động sẽ xảy ra trong tương lai, dự đoán", signal: "tomorrow, next week, in the future" },
  { name: "Tương lai tiếp diễn", structure: "S + will be + V-ing", use: "Hành động đang xảy ra tại một thời điểm trong tương lai", signal: "at this time tomorrow" },
  { name: "Tương lai hoàn thành", structure: "S + will have + V3/ed", use: "Hành động sẽ hoàn thành trước một thời điểm trong tương lai", signal: "by tomorrow, by then" },
  { name: "Tương lai hoàn thành tiếp diễn", structure: "S + will have been + V-ing", use: "Hành động kéo dài đến một thời điểm trong tương lai", signal: "for, by next year" }
];

// Động từ bất quy tắc
const irregularVerbs = [
  { v1: "be", v2: "was/were", v3: "been", vi: "là, ở" },
  { v1: "become", v2: "became", v3: "become", vi: "trở thành" },
  { v1: "begin", v2: "began", v3: "begun", vi: "bắt đầu" },
  { v1: "break", v2: "broke", v3: "broken", vi: "phá vỡ" },
  { v1: "bring", v2: "brought", v3: "brought", vi: "mang đến" },
  { v1: "buy", v2: "bought", v3: "bought", vi: "mua" },
  { v1: "choose", v2: "chose", v3: "chosen", vi: "chọn" },
  { v1: "come", v2: "came", v3: "come", vi: "đến" },
  { v1: "do", v2: "did", v3: "done", vi: "làm" },
  { v1: "drink", v2: "drank", v3: "drunk", vi: "uống" },
  { v1: "drive", v2: "drove", v3: "driven", vi: "lái xe" },
  { v1: "eat", v2: "ate", v3: "eaten", vi: "ăn" },
  { v1: "fall", v2: "fell", v3: "fallen", vi: "ngã" },
  { v1: "feel", v2: "felt", v3: "felt", vi: "cảm thấy" },
  { v1: "find", v2: "found", v3: "found", vi: "tìm thấy" },
  { v1: "fly", v2: "flew", v3: "flown", vi: "bay" },
  { v1: "forget", v2: "forgot", v3: "forgotten", vi: "quên" },
  { v1: "get", v2: "got", v3: "got/gotten", vi: "nhận được" },
  { v1: "give", v2: "gave", v3: "given", vi: "tặng, đưa" },
  { v1: "go", v2: "went", v3: "gone", vi: "đi" },
  { v1: "have", v2: "had", v3: "had", vi: "có" },
  { v1: "hear", v2: "heard", v3: "heard", vi: "nghe" },
  { v1: "help", v2: "helped", v3: "helped", vi: "giúp đỡ" },
  { v1: "keep", v2: "kept", v3: "kept", vi: "giữ" },
  { v1: "know", v2: "knew", v3: "known", vi: "biết" },
  { v1: "learn", v2: "learned/learnt", v3: "learned/learnt", vi: "học" },
  { v1: "leave", v2: "left", v3: "left", vi: "rời đi" },
  { v1: "make", v2: "made", v3: "made", vi: "làm, chế tạo" },
  { v1: "meet", v2: "met", v3: "met", vi: "gặp" },
  { v1: "put", v2: "put", v3: "put", vi: "đặt" },
  { v1: "read", v2: "read", v3: "read", vi: "đọc" },
  { v1: "run", v2: "ran", v3: "run", vi: "chạy" },
  { v1: "say", v2: "said", v3: "said", vi: "nói" },
  { v1: "see", v2: "saw", v3: "seen", vi: "nhìn thấy" },
  { v1: "sell", v2: "sold", v3: "sold", vi: "bán" },
  { v1: "send", v2: "sent", v3: "sent", vi: "gửi" },
  { v1: "sing", v2: "sang", v3: "sung", vi: "hát" },
  { v1: "speak", v2: "spoke", v3: "spoken", vi: "nói (ngôn ngữ)" },
  { v1: "spend", v2: "spent", v3: "spent", vi: "chi tiêu, dành thời gian" },
  { v1: "stand", v2: "stood", v3: "stood", vi: "đứng" },
  { v1: "swim", v2: "swam", v3: "swum", vi: "bơi" },
  { v1: "take", v2: "took", v3: "taken", vi: "lấy, mang" },
  { v1: "teach", v2: "taught", v3: "taught", vi: "dạy" },
  { v1: "tell", v2: "told", v3: "told", vi: "kể, bảo" },
  { v1: "think", v2: "thought", v3: "thought", vi: "nghĩ" },
  { v1: "understand", v2: "understood", v3: "understood", vi: "hiểu" },
  { v1: "wear", v2: "wore", v3: "worn", vi: "mặc" },
  { v1: "write", v2: "wrote", v3: "written", vi: "viết" }
];

// Từ vựng 10 Unit
const vocabularyUnits = {
  unit1: [
    { en: "celebrate", vi: "kỷ niệm" },
    { en: "tradition", vi: "truyền thống" },
    { en: "festival", vi: "lễ hội" },
    { en: "decorate", vi: "trang trí" },
    { en: "gift", vi: "quà tặng" },
    { en: "gather", vi: "tụ tập" },
    { en: "family", vi: "gia đình" },
    { en: "special", vi: "đặc biệt" },
    { en: "enjoy", vi: "tận hưởng" },
    { en: "preparation", vi: "sự chuẩn bị" },
    { en: "cultural", vi: "thuộc về văn hóa" },
    { en: "custom", vi: "phong tục" },
    { en: "ancestor", vi: "tổ tiên" },
    { en: "blessing", vi: "lời chúc phúc" },
    { en: "lucky money", vi: "tiền lì xì" },
    { en: "firework", vi: "pháo hoa" },
    { en: "parade", vi: "cuộc diễu hành" },
    { en: "performance", vi: "buổi biểu diễn" },
    { en: "lantern", vi: "đèn lồng" },
    { en: "mooncake", vi: "bánh trung thu" },
    { en: "harvest", vi: "mùa màng" },
    { en: "full moon", vi: "trăng tròn" },
    { en: "reunion", vi: "sự đoàn viên" },
    { en: "wish", vi: "ước nguyện" },
    { en: "new year", vi: "năm mới" },
    { en: "resolution", vi: "quyết tâm" },
    { en: "lunar", vi: "theo âm lịch" },
    { en: "calendar", vi: "lịch" },
    { en: "celebration", vi: "lễ kỷ niệm" },
    { en: "dumpling", vi: "bánh bao" },
    { en: "festive", vi: "mang tính lễ hội" },
    { en: "guest", vi: "khách mời" },
    { en: "host", vi: "chủ nhà" },
    { en: "polite", vi: "lịch sự" },
    { en: "respect", vi: "sự kính trọng" },
    { en: "elder", vi: "người lớn tuổi" },
    { en: "generous", vi: "hào phóng" },
    { en: "warm", vi: "nồng ấm" },
    { en: "delicious", vi: "ngon miệng" },
    { en: "homemade", vi: "tự làm tại nhà" },
    { en: "recipe", vi: "công thức nấu ăn" },
    { en: "ingredient", vi: "nguyên liệu" },
    { en: "cook", vi: "nấu ăn" },
    { en: "dish", vi: "món ăn" },
    { en: "feast", vi: "tiệc tùng" },
    { en: "invite", vi: "mời" },
    { en: "attend", vi: "tham dự" },
    { en: "ceremony", vi: "buổi lễ" },
    { en: "memory", vi: "kỷ niệm" },
    { en: "forever", vi: "mãi mãi" },
    { en: "community", vi: "cộng đồng" },
    { en: "spirit", vi: "tinh thần" },
    { en: "unity", vi: "sự đoàn kết" },
    { en: "peaceful", vi: "bình yên" },
    { en: "joyful", vi: "vui vẻ" },
    { en: "exciting", vi: "thú vị" },
    { en: "meaningful", vi: "có ý nghĩa" },
    { en: "colourful", vi: "rực rỡ sắc màu" },
    { en: "bright", vi: "tươi sáng" },
    { en: "symbol", vi: "biểu tượng" },
    { en: "represent", vi: "tượng trưng cho" },
    { en: "good luck", vi: "may mắn" },
    { en: "happiness", vi: "hạnh phúc" },
    { en: "prosperity", vi: "thịnh vượng" },
    { en: "health", vi: "sức khỏe" },
    { en: "wealth", vi: "sự giàu có" },
    { en: "success", vi: "thành công" },
    { en: "future", vi: "tương lai" },
    { en: "hope", vi: "hy vọng" },
    { en: "dream", vi: "ước mơ" },
    { en: "plan", vi: "kế hoạch" },
    { en: "traditionally", vi: "theo truyền thống" },
    { en: "specially", vi: "đặc biệt" },
    { en: "together", vi: "cùng nhau" },
    { en: "around", vi: "xung quanh" },
    { en: "during", vi: "trong suốt" },
    { en: "before", vi: "trước khi" },
    { en: "after", vi: "sau khi" },
    { en: "until", vi: "cho đến khi" },
    { en: "since", vi: "từ khi" },
    { en: "at midnight", vi: "vào nửa đêm" },
    { en: "count down", vi: "đếm ngược" },
    { en: "ring", vi: "chuông reo" },
    { en: "dance", vi: "nhảy múa" },
    { en: "sing", vi: "hát" },
    { en: "clap hands", vi: "vỗ tay" },
    { en: "hug", vi: "ôm" },
    { en: "kiss", vi: "hôn" },
    { en: "wish for", vi: "mong ước" },
    { en: "celebratory", vi: "dành cho lễ kỷ niệm" },
    { en: "festivities", vi: "các hoạt động lễ hội" },
    { en: "decorations", vi: "vật trang trí" },
    { en: "ornament", vi: "đồ trang trí" },
    { en: "ribbon", vi: "ruy băng" },
    { en: "flower", vi: "hoa" },
    { en: "plant", vi: "cây xanh" },
    { en: "clean", vi: "dọn dẹp" },
    { en: "renovate", vi: "sửa chữa, tân trang" },
    { en: "welcome", vi: "chào đón" },
    { en: "depart", vi: "ra đi" },
    { en: "arrive", vi: "đến nơi" }
  ],
  unit2: [
    { en: "healthy", vi: "khỏe mạnh" },
    { en: "unhealthy", vi: "không khỏe mạnh" },
    { en: "diet", vi: "chế độ ăn uống" },
    { en: "exercise", vi: "tập thể dục" },
    { en: "energy", vi: "năng lượng" },
    { en: "fit", vi: "thân hình cân đối" },
    { en: "strong", vi: "mạnh mẽ" },
    { en: "weak", vi: "yếu ớt" },
    { en: "balanced", vi: "cân bằng" },
    { en: "nutrition", vi: "dinh dưỡng" },
    { en: "vegetable", vi: "rau củ" },
    { en: "fruit", vi: "trái cây" },
    { en: "protein", vi: "chất đạm" },
    { en: "carbohydrate", vi: "chất bột đường" },
    { en: "fat", vi: "chất béo" },
    { en: "vitamin", vi: "chất vitamin" },
    { en: "mineral", vi: "chất khoáng" },
    { en: "water", vi: "nước" },
    { en: "sleep", vi: "ngủ" },
    { en: "rest", vi: "nghỉ ngơi" },
    { en: "habit", vi: "thói quen" },
    { en: "lifestyle", vi: "lối sống" },
    { en: "regularly", vi: "đều đặn" },
    { en: "junk food", vi: "đồ ăn nhanh không tốt" },
    { en: "sugar", vi: "đường" },
    { en: "salt", vi: "muối" },
    { en: "fried", vi: "chiên rán" },
    { en: "fresh", vi: "tươi sống" },
    { en: "processed", vi: "đã qua chế biến" },
    { en: "digestion", vi: "tiêu hóa" },
    { en: "immune system", vi: "hệ miễn dịch" },
    { en: "disease", vi: "bệnh tật" },
    { en: "illness", vi: "cơn bệnh" },
    { en: "symptom", vi: "triệu chứng" },
    { en: "headache", vi: "đau đầu" },
    { en: "stomachache", vi: "đau bụng" },
    { en: "toothache", vi: "đau răng" },
    { en: "fever", vi: "sốt" },
    { en: "cough", vi: "ho" },
    { en: "cold", vi: "cảm lạnh" },
    { en: "flu", vi: "cúm" },
    { en: "pain", vi: "cơn đau" },
    { en: "medicine", vi: "thuốc" },
    { en: "doctor", vi: "bác sĩ" },
    { en: "patient", vi: "bệnh nhân" },
    { en: "hospital", vi: "bệnh viện" },
    { en: "clinic", vi: "phòng khám" },
    { en: "check-up", vi: "kiểm tra sức khỏe" },
    { en: "advice", vi: "lời khuyên" },
    { en: "suggest", vi: "đề xuất" },
    { en: "should", vi: "nên" },
    { en: "ought to", vi: "nên" },
    { en: "need to", vi: "cần phải" },
    { en: "avoid", vi: "tránh" },
    { en: "limit", vi: "hạn chế" },
    { en: "increase", vi: "tăng lên" },
    { en: "reduce", vi: "giảm xuống" },
    { en: "improve", vi: "cải thiện" },
    { en: "maintain", vi: "duy trì" },
    { en: "develop", vi: "phát triển" },
    { en: "prevent", vi: "ngăn ngừa" },
    { en: "protect", vi: "bảo vệ" },
    { en: "care", vi: "chăm sóc" },
    { en: "attention", vi: "sự chú ý" },
    { en: "amount", vi: "lượng" },
    { en: "plenty of", vi: "nhiều, rất nhiều" },
    { en: "enough", vi: "đủ" },
    { en: "too much", vi: "quá nhiều" },
    { en: "too many", vi: "quá nhiều" },
    { en: "not enough", vi: "không đủ" },
    { en: "balanced diet", vi: "chế độ ăn cân bằng" },
    { en: "stay fit", vi: "giữ dáng, khỏe mạnh" },
    { en: "keep healthy", vi: "giữ gìn sức khỏe" },
    { en: "get enough sleep", vi: "ngủ đủ giấc" },
    { en: "drink water", vi: "uống nước" },
    { en: "eat well", vi: "ăn uống tốt" },
    { en: "work out", vi: "rèn luyện thể chất" },
    { en: "physical activity", vi: "hoạt động thể chất" },
    { en: "mental health", vi: "sức khỏe tinh thần" },
    { en: "relax", vi: "thư giãn" },
    { en: "stress", vi: "căng thẳng" },
    { en: "pressure", vi: "áp lực" },
    { en: "happy", vi: "vui vẻ" },
    { en: "positive", vi: "tích cực" },
    { en: "negative", vi: "tiêu cực" },
    { en: "lively", vi: "tràn đầy năng lượng" },
    { en: "energetic", vi: "có năng lượng" },
    { en: "tired", vi: "mệt mỏi" },
    { en: "exhausted", vi: "kiệt sức" },
    { en: "hungry", vi: "đói bụng" },
    { en: "thirsty", vi: "khát nước" },
    { en: "full", vi: "no bụng" },
    { en: "overweight", vi: "thừa cân" },
    { en: "underweight", vi: "thiếu cân" },
    { en: "normal", vi: "bình thường" },
    { en: "weight", vi: "cân nặng" },
    { en: "height", vi: "chiều cao" },
    { en: "grow", vi: "phát triển, lớn lên" },
    { en: "growth", vi: "sự phát triển" }
  ]
  // Các unit 3-10 bạn có thể bổ sung tương tự cấu trúc trên
};

// Ngữ pháp lớp 8
const grammarData = [
  {
    topic: "Thì Hiện tại Đơn",
    usage: "Diễn tả thói quen, sự thật hiển nhiên, lịch trình cố định.",
    structure: "+: S + V(s/es) | -: S + do/does + not + V | ?: Do/Does + S + V?",
    examples: ["I go to school every day.", "She walks to school.", "They don't like coffee."]
  },
  {
    topic: "Thì Hiện tại Tiếp diễn",
    usage: "Diễn tả hành động đang xảy ra tại thời điểm nói.",
    structure: "+: S + am/is/are + V-ing | -: S + am/is/are + not + V-ing | ?: Am/Is/Are + S + V-ing?",
    examples: ["I am learning English now.", "She is reading a book.", "They are playing football."]
  },
  {
    topic: "Thì Quá khứ Đơn",
    usage: "Diễn tả hành động xảy ra và kết thúc tại một thời điểm cụ thể trong quá khứ.",
    structure: "+: S + V2/ed | -: S + did not + V | ?: Did + S + V?",
    examples: ["I visited my grandparents yesterday.", "She finished her homework.", "They went to Da Lat last summer."]
  },
  {
    topic: "Thì Hiện tại Hoàn thành",
    usage: "Diễn tả hành động vừa hoàn thành hoặc có kết quả ở hiện tại, không nói rõ thời gian.",
    structure: "+: S + have/has + V3/ed | -: S + have/has + not + V3/ed | ?: Have/Has + S + V3/ed?",
    examples: ["I have finished my homework.", "She has lived here for 5 years.", "They have seen that movie."]
  },
  {
    topic: "Câu bị động",
    usage: "Nhấn mạnh vào đối tượng bị tác động bởi hành động.",
    structure: "S + be + V3/ed (+ by O)",
    examples: ["The letter was sent yesterday.", "The house is being cleaned.", "A new bridge will be built."]
  },
    {
    topic: "Câu điều kiện loại 1",
    usage: "Diễn tả một điều kiện có thể xảy ra trong tương lai và kết quả của nó.",
    structure: "If + S + V(s/es), S + will + V(nguyên thể)",
    examples: ["If it rains, I will stay at home.", "If you study hard, you will pass the exam."]
  },
  {
    topic: "Câu điều kiện loại 2",
    usage: "Diễn tả một điều kiện trái với hiện tại, khó xảy ra.",
    structure: "If + S + V2/ed, S + would + V(nguyên thể)",
    examples: ["If I were you, I would study harder.", "If I had money, I would travel."]
  },
  {
    topic: "So sánh hơn",
    usage: "So sánh hai người/vật với nhau.",
    structure: "Tính từ ngắn: +er than | Tính từ dài: more + tính từ + than",
    examples: ["She is taller than me.", "This book is more interesting than that one."]
  },
  {
    topic: "So sánh nhất",
    usage: "Chỉ mức độ cao nhất trong một nhóm.",
    structure: "Tính từ ngắn: the + -est | Tính từ dài: the most + tính từ",
    examples: ["He is the tallest in the class.", "This is the most beautiful place I've ever been."]
  },
  {
    topic: "Câu tường thuật",
    usage: "Nói lại những gì người khác đã nói, thay đổi đại từ và thì cho phù hợp.",
    structure: "S + said/told + (that) + mệnh đề",
    examples: ["\"I'm tired.\" → She said that she was tired.", "\"I will come.\" → He said that he would come."]
  },
  {
    topic: "Giới từ thời gian",
    usage: "Chỉ thời gian xảy ra hành động.",
    structure: "in (tháng/năm), on (ngày cụ thể), at (giờ)",
    examples: ["in May, in 2024 | on Monday, on June 1st | at 6 pm, at noon"]
  },
  {
    topic: "Giới từ nơi chốn",
    usage: "Chỉ địa điểm xảy ra hành động.",
    structure: "in (trong không gian), on (trên bề mặt), at (điểm cụ thể)",
    examples: ["in the room, on the table, at the bus station"]
  }
];

// Dấu hiệu nhận biết thì
const signalWords = [
  { tense: "Hiện tại đơn", signals: ["always", "usually", "often", "sometimes", "every day", "every week", "in the morning"] },
  { tense: "Hiện tại tiếp diễn", signals: ["now", "at the moment", "right now", "look!", "listen!", "these days"] },
  { tense: "Hiện tại hoàn thành", signals: ["already", "yet", "just", "ever", "never", "since", "for", "recently", "so far"] },
  { tense: "Quá khứ đơn", signals: ["yesterday", "last week", "last year", "ago", "in 2010", "then", "at that time"] },
  { tense: "Quá khứ tiếp diễn", signals: ["at 7 yesterday", "at this time yesterday", "while", "when", "all night"] },
  { tense: "Tương lai đơn", signals: ["tomorrow", "next week", "in the future", "soon", "later", "tonight"] }
];

// Ngân hàng câu hỏi Quiz theo cấp độ
const questionBank = {
  level1: [
    {
      question: "She ______ to school every day.",
      options: ["go", "goes", "going", "went"],
      answer: "goes",
      explanation: "Chủ ngữ ngôi thứ ba số ít (She) + thì Hiện tại đơn → động từ thêm -es"
    },
    {
      question: "______ you like English?",
      options: ["Do", "Does", "Are", "Is"],
      answer: "Do",
      explanation: "Câu hỏi Hiện tại đơn, chủ ngữ 'you' → dùng trợ động từ Do"
    },
    {
      question: "They ______ to the cinema yesterday.",
      options: ["go", "goes", "went", "gone"],
      answer: "went",
      explanation: "Dấu hiệu 'yesterday' → dùng thì Quá khứ đơn"
    },
    {
      question: "I am ______ homework now.",
      options: ["do", "does", "doing", "did"],
      answer: "doing",
      explanation: "Dấu hiệu 'now' → thì Hiện tại tiếp diễn: am/is/are + V-ing"
    },
    {
      question: "We have lived here ______ 5 years.",
      options: ["since", "for", "in", "at"],
      answer: "for",
      explanation: "For + khoảng thời gian; since + mốc thời gian"
    },
    {
      question: "If it ______, we will stay at home.",
      options: ["rain", "rains", "rained", "will rain"],
      answer: "rains",
      explanation: "Câu điều kiện loại 1: mệnh đề If dùng Hiện tại đơn, mệnh đề chính dùng will + V"
    },
    {
      question: "The book is ______ the table.",
      options: ["in", "on", "at", "between"],
      answer: "on",
      explanation: "Dùng giới từ 'on' để chỉ vật ở trên bề mặt"
    },
    {
      question: "She is ______ than her brother.",
      options: ["tall", "taller", "tallest", "the tall"],
      answer: "taller",
      explanation: "So sánh hơn: tính từ ngắn + -er + than"
    },
    {
      question: "______ you ever been to Da Nang?",
      options: ["Did", "Have", "Are", "Were"],
      answer: "Have",
      explanation: "Dấu hiệu 'ever' → Hiện tại hoàn thành: Have + S + V3/ed?"
    },
    {
      question: "The letter ______ by my father yesterday.",
      options: ["was sent", "sent", "is sent", "sends"],
      answer: "was sent",
      explanation: "Câu bị động Quá khứ đơn: was/were + V3/ed"
    }
  ],
  level2: [
    {
      question: "By the time we arrived, the film ______.",
      options: ["already started", "has already started", "had already started", "was starting"],
      answer: "had already started",
      explanation: "Quá khứ hoàn thành: hành động xảy ra trước một hành động khác trong quá khứ"
    },
    {
      question: "She said that she ______ come later.",
      options: ["will", "would", "can", "shall"],
      answer: "would",
      explanation: "Câu tường thuật: will → would khi động từ tường thuật ở quá khứ"
    },
    {
      question: "This is ______ interesting book I have ever read.",
      options: ["more", "most", "the most", "most of"],
      answer: "the most",
      explanation: "So sánh nhất với tính từ dài: the most + tính từ"
    },
    {
      question: "If I ______ you, I ______ harder.",
      options: ["was / will study", "were / would study", "am / study", "were / will study"],
      answer: "were / would study",
      explanation: "Câu điều kiện loại 2: If + V2, would + V; 'were' dùng cho tất cả chủ ngữ"
    },
    {
      question: "They have been learning English ______ 2018.",
      options: ["for", "since", "in", "from"],
      answer: "since",
      explanation: "Since + mốc thời gian cụ thể; for + khoảng thời gian"
    },
    {
      question: "The house ______ yet.",
      options: ["hasn't painted", "wasn't painted", "hasn't been painted", "isn't painted"],
      answer: "hasn't been painted",
      explanation: "Câu bị động Hiện tại hoàn thành + 'yet' (chưa) → S + have/has + been + V3/ed"
    },
    {
      question: "I ______ TV when the phone rang.",
      options: ["watched", "am watching", "was watching", "watch"],
      answer: "was watching",
      explanation: "Quá khứ tiếp diễn + when + Quá khứ đơn: hành động đang xảy ra thì có hành động khác xen vào"
    },
    {
      question: "She doesn't like coffee. ______ does he.",
      options: ["Neither", "So", "Too", "Either"],
      answer: "Neither",
      explanation: "Đồng tình với câu phủ định: Neither + trợ động từ + S"
    },
    {
      question: "How ______ do you go to the library?",
      options: ["often", "long", "many", "much"],
      answer: "often",
      explanation: "Hỏi tần suất: How often; How long = bao lâu; How many/much = bao nhiêu"
    },
    {
      question: "It was ______ that we went swimming.",
      options: ["so hot day", "such hot day", "so a hot day", "such a hot day"],
      answer: "such a hot day",
      explanation: "Such + (a/an) + tính từ + danh từ; So + tính từ + (a/an) + danh từ"
    }
  ],
  level3: [
    // Có thể tiếp tục mở rộng thêm câu hỏi cho cấp độ cao hơn
  ]
};

// ==================== TRẠNG THỂ ỨNG DỤNG ====================
let appState = {
  currentLevel: 1,
  totalQuiz: 0,
  perfectScores: 0,
  totalQuestionsAnswered: 0,
  totalCorrectAnswers: 0,
  currentQuestions: [],
  userAnswers: [],
  currentQuestionIndex: 0,
  quizSubmitted: false,
  resultsHistory: []
};

// Tải dữ liệu đã lưu từ localStorage
function loadState() {
  const saved = localStorage.getItem('englishMaster8State');
  if (saved) {
    appState = { ...appState, ...JSON.parse(saved) };
  }
  updateStatsDisplay();
}

// Lưu trạng thái
function saveState() {
  localStorage.setItem('englishMaster8State', JSON.stringify(appState));
}

// Cập nhật hiển thị cấp độ
function updateLevelDisplay() {
  document.getElementById('current-level').textContent = appState.currentLevel;
  document.getElementById('home-level').textContent = appState.currentLevel;
  document.getElementById('start-level').textContent = appState.currentLevel;
}

// Cập nhật thống kê
function updateStatsDisplay() {
  document.getElementById('total-quiz').textContent = appState.totalQuiz;
  document.getElementById('perfect-scores').textContent = appState.perfectScores;
  document.getElementById('home-level').textContent = appState.currentLevel;
  
  const accuracy = appState.totalQuestionsAnswered > 0
    ? Math.round((appState.totalCorrectAnswers / appState.totalQuestionsAnswered) * 100)
    : 0;
  document.getElementById('accuracy').textContent = accuracy + '%';
  updateLevelDisplay();
}

// ==================== ĐIỀU HƯỚNG TRANG ====================
function switchPage(pageName) {
  // Ẩn tất cả các trang
  document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
  // Hiển thị trang được chọn
  document.getElementById(`page-${pageName}`).classList.add('active');
  
  // Cập nhật menu active
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelector(`.nav-btn[data-page="${pageName}"]`).classList.add('active');
  
  // Tải nội dung động nếu cần
  if (pageName === 'grammar') loadGrammarPage();
  if (pageName === 'tenses') loadTensesPage();
  if (pageName === 'adverbs') loadAdverbsPage();
  if (pageName === 'vocabulary') loadVocabularyPage();
  if (pageName === 'irregular') loadIrregularPage();
  if (pageName === 'results') loadResultsPage();
}

// Khởi tạo sự kiện menu
document.addEventListener('DOMContentLoaded', function() {
  loadState();
  
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      switchPage(this.getAttribute('data-page'));
    });
  });
});

// ==================== TRANG NGỮ PHÁP ====================
function loadGrammarPage() {
  const container = document.querySelector('#page-grammar .card');
  if (!container || container.dataset.loaded) return;
  
  let html = '<h3>Tổng hợp Ngữ pháp Lớp 8</h3><div class="table-wrapper"><table><thead><tr><th>Chủ đề</th><th>Cách dùng</th><th>Cấu trúc</th><th>Ví dụ</th></tr></thead><tbody>';
  
  grammarData.forEach(item => {
    html += `
      <tr>
        <td><strong>${item.topic}</strong></td>
        <td>${item.usage}</td>
        <td><code style="background:#f1f5f9;padding:2px 6px;border-radius:4px;">${item.structure}</code></td>
        <td>${item.examples.join('<br>')}</td>
      </tr>
    `;
  });
  
  html += '</tbody></table></div>';
  container.innerHTML = html;
  container.dataset.loaded = 'true';
}

// ==================== TRANG 12 THÌ ====================
function loadTensesPage() {
  const container = document.querySelector('#page-tenses .card');
  if (!container || container.dataset.loaded) return;
  
  let html = '<h3>Bảng 12 Thì Tiếng Anh</h3><div class="table-wrapper"><table><thead><tr><th>Thì</th><th>Công thức</th><th>Cách dùng</th><th>Dấu hiệu nhận biết</th></tr></thead><tbody>';
  
  tensesData.forEach(item => {
    html += `
      <tr>
        <td><strong>${item.name}</strong></td>
        <td><code style="font-size:0.85em;background:#f1f5f9;padding:2px 4px;border-radius:4px;">${item.structure}</code></td>
        <td>${item.use}</td>
        <td><em>${item.signal}</em></td>
      </tr>
    `;
  });
  
  html += '</tbody></table></div>';
  container.innerHTML = html;
  container.dataset.loaded = 'true';
}

// ==================== TRANG DẤU HIỆU NHẬN BIẾT ====================
function loadAdverbsPage() {
  const container = document.querySelector('#page-adverbs .card');
  if (!container || container.dataset.loaded) return;
  
  let html = '<h3>Từ Trạng từ & Dấu hiệu Nhận biết Thì</h3><div class="table-wrapper"><table><thead><tr><th>Thì</th><th>Dấu hiệu / Trạng từ</th></tr></thead><tbody>';
  
  signalWords.forEach(item => {
    html += `
      <tr>
        <td><strong>${item.tense}</strong></td>
        <td>${item.signals.join(', ')}</td>
      </tr>
    `;
  });
  
  html += '</tbody></table></div>';
  container.innerHTML = html;
  container.dataset.loaded = 'true';
}

// ==================== TRANG TỪ VỰNG ====================
function loadVocabularyPage() {
  const container = document.querySelector('#page-vocabulary .card');
  if (!container || container.dataset.loaded) {
    container.innerHTML = `
      <h3>Từ vựng — Global Success 8</h3>
      <div class="tabs" id="vocab-tabs">
        ${Object.keys(vocabularyUnits).map((unit, idx) => 
          `<button class="tab-btn ${idx === 0 ? 'active' : ''}" data-unit="${unit}">Unit ${idx + 1}</button>`
        ).join('')}
      </div>
      <div id="vocab-content"></div>
    `;
    container.dataset.loaded = 'true';
    
    // Gắn sự kiện cho tab
    document.querySelectorAll('#vocab-tabs .tab-btn').forEach(tab => {
      tab.addEventListener('click', function() {
        document.querySelectorAll('#vocab-tabs .tab-btn').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        renderVocabUnit(this.dataset.unit);
      });
    });
    
    renderVocabUnit('unit1');
  }
}

function renderVocabUnit(unitKey) {
  const words = vocabularyUnits[unitKey];
  const content = document.getElementById('vocab-content');
  if (!content) return;
  
  let html = '<div class="table-wrapper"><table><thead><tr><th>STT</th><th>Tiếng Anh</th><th>Tiếng Việt</th></tr></thead><tbody>';
  
  words.forEach((word, idx) => {
    html += `
      <tr>
        <td>${idx + 1}</td>
        <td><strong>${word.en}</strong></td>
        <td>${word.vi}</td>
      </tr>
    `;
  });
  
  html += '</tbody></table></div>';
  content.innerHTML = html;
}

// ==================== TRANG ĐỘNG TỪ BẤT QUY TẮC ====================
function loadIrregularPage() {
  const container = document.querySelector('#page-irregular .card');
  if (!container || container.dataset.loaded) return;
  
  let html = '<h3>Bảng Động từ Bất quy tắc</h3><div class="table-wrapper"><table><thead><tr><th>V1 (Nguyên thể)</th><th>V2 (Quá khứ đơn)</th><th>V3 (Quá khứ phân từ)</th><th>Nghĩa</th></tr></thead><tbody>';
  
  irregularVerbs.forEach(v => {
    html += `
      <tr>
        <td><strong>${v.v1}</strong></td>
        <td>${v.v2}</td>
        <td>${v.v3}</td>
        <td>${v.vi}</td>
      </tr>
    `;
  });
  
  html += '</tbody></table></div>';
  container.innerHTML = html;
  container.dataset.loaded = 'true';
}

// ==================== TRANG KẾT QUẢ (tiếp tục) ====================
function loadResultsPage() {
  const container = document.querySelector('#page-results .card');
  if (!container) return;

  if (appState.resultsHistory.length === 0) {
    container.innerHTML = `
      <h3><i class="fas fa-history"></i> Lịch sử bài làm</h3>
      <p style="text-align: center; padding: 2rem; color: #64748b;">
        <i class="fas fa-inbox" style="font-size: 3rem; color: #cbd5e1;"></i><br><br>
        Chưa có bài làm nào. <br>
        <button class="btn btn-primary" style="margin-top: 1rem;" onclick="switchPage('quiz')">Bắt đầu làm bài đầu tiên</button>
      </p>
    `;
    return;
  }

  let html = `
    <h3><i class="fas fa-history"></i> Lịch sử bài làm</h3>
    <div style="margin-bottom: 1rem;">
      <strong>Tổng số bài đã làm:</strong> ${appState.totalQuiz}<br>
      <strong>Số lần 10/10:</strong> ${appState.perfectScores}<br>
      <strong>Tỷ lệ trung bình:</strong> ${appState.totalQuestionsAnswered > 0 
        ? Math.round((appState.totalCorrectAnswers / appState.totalQuestionsAnswered) * 100) 
        : 0}%
    </div>
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>STT</th>
            <th>Cấp độ</th>
            <th>Điểm</th>
            <th>Ngày</th>
            <th>Chi tiết</th>
          </tr>
        </thead>
        <tbody>
  `;

  appState.resultsHistory.slice().reverse().forEach((result, index) => {
    html += `
      <tr>
        <td>${appState.resultsHistory.length - index}</td>
        <td>Cấp ${result.level}</td>
        <td><strong style="color: ${result.score === 10 ? '#10b981' : '#ef4444'};">${result.score}/10</strong></td>
        <td>${result.date}</td>
        <td><button class="btn btn-outline" style="padding: 0.3rem 0.6rem; font-size: 0.85rem;" onclick="showResultDetail(${appState.resultsHistory.length - 1 - index})">Xem chi tiết</button></td>
      </tr>
    `;
  });

  html += `
        </tbody>
      </table>
    </div>
  `;

  container.innerHTML = html;
}

// Hiển thị chi tiết kết quả bài làm
function showResultDetail(index) {
  const result = appState.resultsHistory[index];
  const container = document.querySelector('#page-results .card');
  
  let html = `
    <h3><i class="fas fa-file-alt"></i> Chi tiết bài làm — Cấp độ ${result.level}</h3>
    <div class="score-circle ${result.score === 10 ? 'pass' : 'fail'}" style="margin: 1rem 0;">
      ${result.score}/10
    </div>
    <p style="text-align: center; margin-bottom: 2rem;">Ngày làm: ${result.date}</p>
  `;

  result.details.forEach((detail, qIndex) => {
    html += `
      <div style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid #e2e8f0;">
        <p><strong>Câu ${qIndex + 1}:</strong> ${detail.question}</p>
        <p>Đáp án của bạn: 
          <span style="color: ${detail.correct ? '#10b981' : '#ef4444'}; font-weight: 500;">
            ${detail.userAnswer || 'Chưa trả lời'}
          </span>
        </p>
        <p>Đáp án đúng: <span style="color: #10b981; font-weight: 500;">${detail.correctAnswer}</span></p>
        <div class="explanation-block">
          <strong>Giải thích:</strong> ${detail.explanation}
        </div>
      </div>
    `;
  });

  html += `
    <button class="btn btn-outline" onclick="loadResultsPage()">
      <i class="fas fa-arrow-left"></i> Quay lại danh sách
    </button>
  `;

  container.innerHTML = html;
}

// ==================== CHỨC NĂNG QUIZ ====================

// Bắt đầu bài kiểm tra
function startQuiz() {
  // Lấy câu hỏi theo cấp độ hiện tại
  const levelKey = `level${Math.min(appState.currentLevel, 3)}`;
  appState.currentQuestions = [...questionBank[levelKey]];
  // Xáo trộn thứ tự câu hỏi
  appState.currentQuestions.sort(() => Math.random() - 0.5);
  // Chọn 10 câu đầu
  appState.currentQuestions = appState.currentQuestions.slice(0, 10);
  
  appState.userAnswers = new Array(10).fill(null);
  appState.currentQuestionIndex = 0;
  appState.quizSubmitted = false;

  // Hiển thị khu vực câu hỏi, ẩn phần giới thiệu
  document.getElementById('quiz-intro').style.display = 'none';
  document.getElementById('quiz-questions').style.display = 'block';
  
  renderCurrentQuestion();
}

// Hiển thị câu hỏi hiện tại
function renderCurrentQuestion() {
  const idx = appState.currentQuestionIndex;
  const q = appState.currentQuestions[idx];
  
  document.getElementById('q-current').textContent = idx + 1;
  document.getElementById('question-text').textContent = q.question;
  
  const optionsList = document.getElementById('options-list');
  optionsList.innerHTML = '';
  
  q.options.forEach(option => {
    const li = document.createElement('li');
    li.className = 'option-item';
    if (appState.userAnswers[idx] === option) {
      li.classList.add('selected');
    }
    li.innerHTML = option;
    li.onclick = () => selectAnswer(option);
    optionsList.appendChild(li);
  });

  // Cập nhật nút điều hướng
  document.getElementById('prev-btn').style.visibility = idx === 0 ? 'hidden' : 'visible';
  document.getElementById('next-btn').style.display = idx === 9 ? 'none' : 'inline-block';
  document.getElementById('submit-btn').style.display = idx === 9 ? 'inline-block' : 'none';
}

// Chọn đáp án
function selectAnswer(option) {
  appState.userAnswers[appState.currentQuestionIndex] = option;
  // Cập nhật giao diện
  document.querySelectorAll('.option-item').forEach(item => {
    item.classList.remove('selected');
    if (item.textContent === option) {
      item.classList.add('selected');
    }
  });
}

// Câu hỏi tiếp theo
function nextQuestion() {
  if (appState.currentQuestionIndex < 9) {
    appState.currentQuestionIndex++;
    renderCurrentQuestion();
  }
}

// Câu hỏi trước
function prevQuestion() {
  if (appState.currentQuestionIndex > 0) {
    appState.currentQuestionIndex--;
    renderCurrentQuestion();
  }
}

// Nộp bài & chấm điểm
function submitQuiz() {
  if (!confirm('Bạn có chắc chắn muốn nộp bài? Không thể thay đổi sau khi nộp!')) return;

  appState.quizSubmitted = true;
  let score = 0;
  const details = [];

  // Tính điểm và chuẩn bị chi tiết
  appState.currentQuestions.forEach((q, idx) => {
    const isCorrect = appState.userAnswers[idx] === q.answer;
    if (isCorrect) score++;
    
    details.push({
      question: q.question,
      userAnswer: appState.userAnswers[idx] || 'Chưa trả lời',
      correctAnswer: q.answer,
      explanation: q.explanation,
      correct: isCorrect
    });
  });

  // Cập nhật thống kê
  appState.totalQuiz++;
  appState.totalQuestionsAnswered += 10;
  appState.totalCorrectAnswers += score;

  // Kiểm tra lên cấp độ
  let leveledUp = false;
  if (score === 10) {
    appState.perfectScores++;
    const previousLevel = appState.currentLevel;
    appState.currentLevel++;
    leveledUp = true;
  }

  // Lưu kết quả vào lịch sử
  const today = new Date();
  const dateStr = today.toLocaleDateString('vi-VN') + ' ' + today.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  
  appState.resultsHistory.push({
    level: appState.currentLevel - (score === 10 ? 1 : 0),
    score: score,
    date: dateStr,
    details: details
  });

  saveState();
  updateStatsDisplay();

  // Hiển thị trang kết quả ngay trong khu vực Quiz
  showQuizResult(score, details, leveledUp);
}

// Hiển thị kết quả sau khi nộp bài
function showQuizResult(score, details, leveledUp) {
  const container = document.getElementById('quiz-questions');
  
  let html = `
    <div class="result-header">
      <div class="score-circle ${score === 10 ? 'pass' : 'fail'}">${score}/10</div>
      <h3>${score === 10 ? '🎉 Tuyệt vời! Đúng hết!' : score >= 7 ? '👍 Làm tốt lắm!' : '💪 Cố gắng hơn nhé!'}</h3>
      <p style="margin-top: 0.5rem;">${leveledUp ? '🥇 Chúc mừng bạn đã lên <strong>Cấp độ ' + appState.currentLevel + '</strong>!' : 'Vẫn ở Cấp độ ' + appState.currentLevel + ', cố gắng đạt 10/10 để lên cấp nhé!'}</p>
    </div>
    <h4 style="margin: 1.5rem 0 0.5rem;">Đáp án & Giải thích chi tiết:</h4>
  `;

  details.forEach((detail, idx) => {
    html += `
      <div class="question-block" style="padding: 1.2rem; margin-bottom: 0.8rem;">
        <p style="font-weight: 500; margin-bottom: 0.5rem;"><strong>Câu ${idx + 1}:</strong> ${detail.question}</p>
        <p style="margin-bottom: 0.3rem;">
          Đáp án của bạn: 
          <span style="color: ${detail.correct ? '#10b981' : '#ef4444'}; font-weight: 600;">
            ${detail.userAnswer}
            ${detail.correct ? ' ✓' : ' ✗'}
          </span>
        </p>
        ${!detail.correct ? `<p style="margin-bottom: 0.3rem;">Đáp án đúng: <span style="color: #10b981; font-weight: 600;">${detail.correctAnswer}</span></p>` : ''}
        <div class="explanation-block">
          <strong>Giải thích:</strong> ${detail.explanation}
        </div>
      </div>
    `;
  });

  html += `
    <div style="text-align: center; margin-top: 2rem; display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
      <button class="btn btn-primary" onclick="resetQuiz()">
        <i class="fas fa-redo"></i> Làm bài mới cùng cấp
      </button>
      <button class="btn btn-outline" onclick="switchPage('results')">
        <i class="fas fa-history"></i> Xem tất cả kết quả
      </button>
      <button class="btn btn-outline" onclick="switchPage('home')">
        <i class="fas fa-home"></i> Về Trang chủ
      </button>
    </div>
  `;

  container.innerHTML = html;
}

// Reset để bắt đầu bài mới
function resetQuiz() {
  document.getElementById('quiz-intro').style.display = 'block';
  document.getElementById('quiz-questions').innerHTML = `
    <div class="quiz-container">
      <div class="question-block">
        <div class="question-number">Câu <span id="q-current">1</span> / 10</div>
        <div class="question-text" id="question-text"></div>
        <ul class="options-list" id="options-list"></ul>
      </div>
      <div class="quiz-nav">
        <button class="btn btn-outline" id="prev-btn" onclick="prevQuestion()" style="visibility: hidden;">
          <i class="fas fa-chevron-left"></i> Câu trước
        </button>
        <button class="btn btn-primary" id="next-btn" onclick="nextQuestion()">
          Câu tiếp <i class="fas fa-chevron-right"></i>
        </button>
        <button class="btn btn-success" id="submit-btn" onclick="submitQuiz()" style="display: none;">
          <i class="fas fa-paper-plane"></i> Nộp bài
        </button>
      </div>
    </div>
  `;
}

// Khởi tạo khi trang tải xong
document.addEventListener('DOMContentLoaded', function() {
  loadState();
  
  // Gắn sự kiện cho nút menu điều hướng
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const pageName = this.getAttribute('data-page');
      switchPage(pageName);
    });
  });
});


