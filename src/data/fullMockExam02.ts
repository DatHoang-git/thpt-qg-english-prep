import type { FullMockExam } from '../types/quiz';

/**
 * Full 40-question / 50-minute mock exam #02 modeled after official Bộ GD&ĐT
 * THPT QG 2019-2020 & 2024-2025 traps, strictly adapted to the 2025-2026 format.
 *
 * Key distribution across all 40 questions:
 * - Part 1A (Q1-Q6):   B, D, A, C, B, A  (2A, 2B, 1C, 1D)
 * - Part 1B (Q7-Q12):  C, D, A, B, D, C  (1A, 1B, 2C, 2D)
 * - Part 2  (Q13-Q17): B, D, A, C, B     (1A, 2B, 1C, 1D)
 * - Part 3  (Q18-Q22): D, A, C, B, A     (2A, 1B, 1C, 1D)
 * - Part 4A (Q23-Q30): C, A, D, B, C, D, A, B (2A, 2B, 2C, 2D)
 * - Part 4B (Q31-Q40): C, A, D, B, D, C, A, B, D, C (2A, 2B, 3C, 3D)
 * Total: 10A / 10B / 10C / 10D.
 */
export const FULL_MOCK_EXAM_02: FullMockExam = {
  id: 'full-exam-02',
  order: 2,
  title: 'Đề thi thử chuẩn THPT QG #02 (Bộ GD 2019-2020 & 2024-2025)',
  subtitle:
    '40 câu · 50 phút · Chuyển hóa trọn bộ bẫy kinh điển Bộ GD 2019, 2020, 2024 và ma trận chuẩn 2025-2026',
  modeledYears: 'Đề chính thức Bộ GD 2019-2020 & 2024-2025',
  examHighlights: [
    'Idiom kinh điển: turn a blind eye to (Bộ GD 2019) & fall short of',
    'Từ dễ nhầm lẫn B2-C1: respective / respectful / respectable (Bộ GD 2019-2020)',
    'Collocation & Phrasal Verbs: shed light on · do damage to · fall for',
    'Đảo ngữ VDC Only when... & Rút gọn phân từ bẫy đồng chủ ngữ (Bộ GD 2024-2025)',
    'Đọc hiểu 8 câu & 10 câu chuẩn mã 1102 (2025): chèn câu [I]-[IV], paraphrase, suy luận',
  ],
  durationMinutes: 50,

  // =========================================================================
  // PART 1A (Q1-Q6): ADVERTISEMENT - SOUTHEAST ASIAN HERITAGE NIGHT
  // Keys: [1, 3, 0, 2, 1, 0] -> B, D, A, C, B, A
  // =========================================================================
  part1Ad: {
    id: 'fe02-ad',
    order: 1,
    title: 'Đêm Di sản Đông Nam Á & Lễ hội Bảo tàng Tương tác',
    genre: 'Advertisement',
    theme: 'Văn hóa & Di sản',
    sourceTag: 'Chuẩn Bộ GD 2019-2020 & 2025',
    tier: 'advanced',
    headline: 'LANTERNS OF ANTIQUITY: SOUTHEAST ASIAN HERITAGE NIGHT',
    passage:
      'Step beneath glowing silk lanterns this autumn for a truly ___(1)___ journey through five centuries of regional artistry. Our annual Heritage Night transforms the National Ethnology Courtyard into an [[immersive]] open-air gallery where visitors explore ___(2)___ alongside gilded lacquer screens and ancient bronze drums. Rare ceremonial [[artifacts]] ___(3)___ from six regional archives will remain illuminated until midnight under expert conservation lighting.\n\nGuided storytelling walks allow guests to gain deeper insight ___(4)___ [[maritime]] trade networks that once linked bustling river ports across Southeast Asia. Interactive [[acoustic]] projections also ___(5)___ light on forgotten folk instruments, letting audiences hear reconstructed court melodies echoed across stone pavilions. Throughout the evening, master [[artisans]] from Hoi An, Yogyakarta, and Luang Prabang will demonstrate intricate woodblock printing and natural indigo dyeing.\n\nFamilies looking forward to ___(6)___ hands-on lantern workshops should book timed passes online before Friday. Early registrants receive a complimentary bilingual audio guide and priority entry to our courtyard tea salon, making this celebration of living [[antiquity]] unforgettable for every generation.',
    recommendedMinutes: 6,
    questions: [
      {
        number: 1,
        grammarFocus: 'Từ loại & Tính từ đuôi -ing/-ed',
        difficulty: 'Thông hiểu',
        options: ['fascinate', 'fascinating', 'fascination', 'fascinated'],
        correctIndex: 1,
        explanation:
          'Trước danh từ "journey" và sau trạng từ "truly" cần một tính từ mô tả bản chất hấp dẫn của chuyến hành trình, nên chọn "fascinating" (Chuẩn bẫy tính từ -ing/-ed đề chính thức Bộ GD 2024).',
        distractorNotes:
          'A (fascinate) là động từ; C (fascination) là danh từ; D (fascinated) là tính từ đuôi -ed chỉ cảm xúc bị cuốn hút của con người, không mô tả sự vật "journey".',
      },
      {
        number: 2,
        grammarFocus: 'Trật tự tính từ & Cụm danh từ',
        difficulty: 'Thông hiểu',
        options: [
          'handcrafted wooden shadow puppets traditional',
          'wooden traditional handcrafted shadow puppets',
          'shadow traditional handcrafted wooden puppets',
          'traditional handcrafted wooden shadow puppets',
        ],
        correctIndex: 3,
        explanation:
          'Trật tự chuẩn của cụm danh từ theo quy tắc OSASCOMP và danh từ ghép là: Tính từ chỉ phong cách/thời đại (traditional) + Phân từ mô tả cách chế tác (handcrafted) + Chất liệu (wooden) + Cụm danh từ ghép chính (shadow puppets).',
        distractorNotes:
          'A đặt tính từ "traditional" sai vị trí sau danh từ chính; B đảo chất liệu "wooden" lên trước "traditional"; C tách rời cụm danh từ ghép "shadow puppets".',
      },
      {
        number: 3,
        grammarFocus: 'Rút gọn MĐQH bị động (V3/ed)',
        difficulty: 'Vận dụng',
        options: ['curated', 'curating', 'which curated', 'are curated'],
        correctIndex: 0,
        explanation:
          'Câu đã có động từ chính chia thì là "will remain illuminated". Mệnh đề quan hệ bổ nghĩa cho "Rare ceremonial artifacts" mang nghĩa bị động ("which are curated from six regional archives") nên rút gọn thành quá khứ phân từ "curated".',
        distractorNotes:
          'B (curating) và C (which curated) đều mang nghĩa chủ động sai logic vì cổ vật không tự tuyển chọn; D (are curated) tạo lỗi hai động từ chính trong cùng một mệnh đề.',
      },
      {
        number: 4,
        grammarFocus: 'Giới từ & Collocation cố định',
        difficulty: 'Vận dụng',
        options: ['at', 'for', 'into', 'with'],
        correctIndex: 2,
        explanation:
          'Cụm cố định "gain insight into sth" mang nghĩa hiểu sâu sắc hơn về điều gì (Chuẩn bẫy giới từ đi kèm danh từ trong đề chính thức Bộ GD 2019-2020 & 2024).',
        distractorNotes:
          'Các giới từ at, for và with không đi sau danh từ "insight" trong cấu trúc chỉ sự thấu hiểu một lĩnh vực hay chủ đề.',
      },
      {
        number: 5,
        grammarFocus: 'Collocation động từ - danh từ (VDC)',
        difficulty: 'Vận dụng cao',
        options: ['drop', 'shed', 'pour', 'spread'],
        correctIndex: 1,
        explanation:
          'Thành ngữ kết hợp cố định "shed light on sth" có nghĩa là làm sáng tỏ, giúp hiểu rõ hơn về điều gì ít được biết đến (Chuẩn bẫy verb-noun collocation đề Bộ GD 2020 & 2024).',
        distractorNotes:
          'Drop, pour và spread đều không kết hợp thành cụm cố định với "light on" theo nghĩa làm sáng tỏ thông tin.',
      },
      {
        number: 6,
        grammarFocus: 'Cấu trúc V-ing / to V (look forward to)',
        difficulty: 'Thông hiểu',
        options: ['joining', 'join', 'to join', 'joined'],
        correctIndex: 0,
        explanation:
          'Trong cụm "look forward to + V-ing" (mong đợi làm gì), "to" là giới từ chứ không phải dấu hiệu động từ nguyên mẫu, nên động từ theo sau bắt buộc chia ở dạng V-ing ("joining") (Chuẩn bẫy V-ing/to V kinh điển của Bộ GD).',
        distractorNotes:
          'B (join) là bẫy phổ biến nhất do học sinh nhầm "to" là to-infinitive; C lặp thừa "to"; D sai dạng bị động.',
      },
    ],
    vocab: [
      {
        match: 'immersive',
        lemma: 'immersive',
        pos: 'adj',
        ipa: '/ɪˈmɜː.sɪv/',
        meaning: 'đắm chìm, mang lại trải nghiệm sống động bao quanh',
        note: 'Collocation: an immersive gallery / exhibition.',
      },
      {
        match: 'artifacts',
        lemma: 'artifact',
        pos: 'n',
        ipa: '/ˈɑː.tɪ.fækt/',
        meaning: 'hiện vật khảo cổ, cổ vật chế tác thủ công',
        note: 'Thường đi với động từ curate, excavate, preserve.',
      },
      {
        match: 'maritime',
        lemma: 'maritime',
        pos: 'adj',
        ipa: '/ˈmær.ɪ.taɪm/',
        meaning: 'thuộc về hàng hải, đường biển',
        note: 'Collocation: maritime trade networks / silk routes.',
      },
      {
        match: 'acoustic',
        lemma: 'acoustic',
        pos: 'adj',
        ipa: '/əˈkuː.stɪk/',
        meaning: 'thuộc về âm thanh, âm học',
        note: 'Collocation: acoustic projections / performance.',
      },
      {
        match: 'artisans',
        lemma: 'artisan',
        pos: 'n',
        ipa: '/ˌɑː.tɪˈzæn/',
        meaning: 'nghệ nhân thủ công lành nghề',
        note: 'Collocation: master artisans.',
      },
      {
        match: 'antiquity',
        lemma: 'antiquity',
        pos: 'n',
        ipa: '/ænˈtɪk.wə.ti/',
        meaning: 'thời cổ đại, di sản lâu đời',
        note: 'Cụm từ văn phong học thuật về lịch sử và bảo tàng.',
      },
    ],
  },

  // =========================================================================
  // PART 1B (Q7-Q12): LEAFLET - DIGITAL BURNOUT & CYBER-SCAM DEFENSE
  // Keys: [2, 3, 0, 1, 3, 2] -> C, D, A, B, D, C
  // =========================================================================
  part1Leaflet: {
    id: 'fe02-leaflet',
    order: 2,
    title: 'Phòng chống Kiệt sức Số & Lừa đảo Mạng cho Gia đình',
    genre: 'Leaflet',
    theme: 'An toàn số & Gia đình',
    sourceTag: 'Chuẩn Bộ GD 2019-2020 & 2024-2025',
    tier: 'advanced',
    headline: 'STAY ALERT, STAY BALANCED: FAMILY CYBER-SAFETY & DIGITAL WELLBEING',
    passage:
      'Hyper-connected homes bring effortless convenience, yet they also expose relatives of every age to manipulative fraud and relentless screen fatigue. To protect household savings, ___(1)___ family member should verify unexpected money transfers through a second phone call rather than relying on a single text message. Even cautious grandparents can easily ___(2)___ voice-cloned [[impersonation]] scams when fraudsters mimic a loved one in distress. ___(3)___ how urgent a bank alert or delivery link appears, pause for five minutes and never disclose one-time [[passcodes]] to unknown callers.\n\nHealthy screen habits are equally essential for keeping home life calm and restorative. Setting clear evening [[curfews]] helps parents and teenagers unwind without resorting to intrusive [[surveillance]] apps. After dinner, families can place shared phones in a hallway basket before returning to their ___(4)___ bedrooms for screen-free reading. Research confirms that late-night scrolling does lasting ___(5)___ to adolescents\' sleep quality and emotional [[resilience]].\n\nAbove all, parents must never ___(6)___ a blind eye to early warning signs of [[cyberbullying]] or sudden social withdrawal, as calm and timely dialogue remains every family\'s strongest shield.',
    recommendedMinutes: 6,
    questions: [
      {
        number: 1,
        grammarFocus: 'Từ hạn định & Lượng từ',
        difficulty: 'Thông hiểu',
        options: ['other', 'many', 'every', 'a great deal of'],
        correctIndex: 2,
        explanation:
          'Danh từ đứng sau chỗ trống là danh từ đếm được số ít "family member", do đó cần từ hạn định "every" (mỗi thành viên trong gia đình).',
        distractorNotes:
          'Other và many đòi hỏi danh từ đếm được số nhiều (family members); a great deal of chỉ dùng trước danh từ không đếm được.',
      },
      {
        number: 2,
        grammarFocus: 'Phrasal Verbs thông dụng & nâng cao',
        difficulty: 'Vận dụng',
        options: ['put off', 'turn down', 'bring about', 'fall for'],
        correctIndex: 3,
        explanation:
          'Cụm động từ "fall for sth" mang nghĩa mắc lừa, tin sái cổ vào một trò lừa đảo, khớp hoàn toàn với tân ngữ "voice-cloned impersonation scams" (Chuẩn dạng cụm động từ phân hóa Bộ GD 2019-2024).',
        distractorNotes:
          'Put off (trì hoãn), turn down (từ chối - từng ra trong Bộ GD 2024) và bring about (gây ra, mang lại) đều sai nghĩa khi đi với tân ngữ là các vụ lừa đảo.',
      },
      {
        number: 3,
        grammarFocus: 'Cụm giới từ & Từ nối nâng cao',
        difficulty: 'Vận dụng',
        options: ['Regardless of', 'On account of', 'In addition to', 'By virtue of'],
        correctIndex: 0,
        explanation:
          'Cụm giới từ "Regardless of" (bất kể, không màng tới) kết hợp chuẩn với mệnh đề danh ngữ "how urgent a bank alert or delivery link appears" để diễn tả ý nhượng bộ.',
        distractorNotes:
          'On account of (bởi vì), In addition to (bên cạnh đó) và By virtue of (nhờ vào) đều sai về cả quan hệ nghĩa lẫn khả năng kết hợp tự nhiên với cấu trúc "how + adj + S + V".',
      },
      {
        number: 4,
        grammarFocus: 'Từ dễ nhầm lẫn B2-C1 (Confusable Words)',
        difficulty: 'Vận dụng cao',
        options: ['respectful', 'respective', 'respectable', 'respecting'],
        correctIndex: 1,
        explanation:
          'Tính từ "respective" mang nghĩa "riêng của từng người, tương ứng" ("their respective bedrooms" = phòng ngủ riêng của từng thành viên) (Chuẩn bẫy bộ ba từ dễ nhầm lẫn kinh điển Bộ GD 2019-2020: respectful / respectable / respective).',
        distractorNotes:
          'Respectful (lễ phép, thể hiện sự tôn trọng), respectable (đáng kính, đứng đắn) và giới từ respecting (về việc) đều sai nghĩa hoàn toàn trước danh từ "bedrooms".',
      },
      {
        number: 5,
        grammarFocus: 'Collocation động từ - danh từ',
        difficulty: 'Thông hiểu',
        options: ['penalty', 'decline', 'obstacle', 'damage'],
        correctIndex: 3,
        explanation:
          'Cụm từ cố định "do (lasting) damage to sth" có nghĩa là gây tổn hại lâu dài cho điều gì (Chuẩn bẫy collocation với động từ "do/make" Bộ GD 2020 & 2024).',
        distractorNotes:
          'Penalty (hình phạt), decline (sự suy giảm) và obstacle (trở ngại) không kết hợp với cấu trúc "do ... to sth".',
      },
      {
        number: 6,
        grammarFocus: 'Thành ngữ VDC (Idiom)',
        difficulty: 'Vận dụng cao',
        options: ['cast', 'throw', 'turn', 'shut'],
        correctIndex: 2,
        explanation:
          'Thành ngữ cố định "turn a blind eye to sth" mang nghĩa làm ngơ, nhắm mắt bỏ qua điều sai trái hay đáng lo ngại (Chuẩn bẫy thành ngữ từng xuất hiện trực tiếp trong đề chính thức Bộ GD 2019 - Mã 401).',
        distractorNotes:
          'Cast, throw và shut là các động từ gây nhiễu theo nghĩa đen; trong tiếng Anh chuẩn không dùng các động từ này với cụm "a blind eye to".',
      },
    ],
    vocab: [
      {
        match: 'impersonation',
        lemma: 'impersonation',
        pos: 'n',
        ipa: '/ɪmˌpɜː.sənˈeɪ.ʃən/',
        meaning: 'hành vi mạo danh, giả mạo danh tính',
        note: 'Collocation: impersonation scams.',
      },
      {
        match: 'passcodes',
        lemma: 'passcode',
        pos: 'n',
        ipa: '/ˈpɑːs.kəʊd/',
        meaning: 'mã xác thực, mật mã truy cập',
        note: 'Collocation: one-time passcodes (OTP).',
      },
      {
        match: 'curfews',
        lemma: 'curfew',
        pos: 'n',
        ipa: '/ˈkɜː.fjuː/',
        meaning: 'giờ giới nghiêm, quy định giờ ngừng sử dụng thiết bị',
        note: 'Collocation: evening screen curfews.',
      },
      {
        match: 'surveillance',
        lemma: 'surveillance',
        pos: 'n',
        ipa: '/sɜːˈveɪ.ləns/',
        meaning: 'sự giám sát, theo dõi chặt chẽ',
        note: 'Collocation: intrusive surveillance apps.',
      },
      {
        match: 'resilience',
        lemma: 'resilience',
        pos: 'n',
        ipa: '/rɪˈzɪl.jəns/',
        meaning: 'sức bền tinh thần, khả năng phục hồi trước áp lực',
        note: 'Collocation: emotional resilience.',
      },
      {
        match: 'cyberbullying',
        lemma: 'cyberbullying',
        pos: 'n',
        ipa: '/ˈsaɪ.bəˌbʊl.i.ɪŋ/',
        meaning: 'bắt nạt qua mạng',
        note: 'Chủ đề trọng tâm về an toàn số trong chương trình GDPT 2018.',
      },
    ],
  },

  // =========================================================================
  // PART 2 (Q13-Q17): 5 ARRANGEMENT QUESTIONS
  // Keys: [1, 3, 0, 2, 1] -> B, D, A, C, B
  // =========================================================================
  part2Arrangement: [
    {
      id: 'fe02-arr-13',
      order: 1,
      subType: 'dialogue-short',
      theme: 'Âm nhạc & Cộng đồng',
      difficulty: 'Thông hiểu',
      sourceTag: 'Chuẩn ma trận Q13 Bộ GD 2025',
      items: [
        {
          label: 'a',
          speaker: 'Mai',
          text: 'That is wonderful news; I would love to [[reimburse]] you for the booking fee and join you there.',
        },
        {
          label: 'b',
          speaker: 'Mai',
          text: 'Did you manage to grab seats for Saturday\'s riverside acoustic concert before the free passes ran out?',
        },
        {
          label: 'c',
          speaker: 'Tuan',
          text: 'I did, and I actually reserved an extra pass because my cousin had to [[postpone]] his trip to Da Nang.',
        },
      ],
      options: ['a-b-c', 'b-c-a', 'c-b-a', 'b-a-c'],
      correctIndex: 1,
      explanation:
        'Trình tự hội thoại logic là b-c-a: Mai hỏi Tuấn đã kịp đặt vé đêm nhạc ven sông chưa (b) -> Tuấn xác nhận "I did" và nói có dư một vé do anh họ hoãn chuyến đi (c) -> Mai vui mừng ("That is wonderful news") và ngỏ ý gửi lại phí đặt chỗ để đi cùng (a).',
      distractorNotes:
        'A và C đều mở đầu bằng lượt phản hồi ("That is wonderful news" / "I did") chưa có câu hỏi tiền đề; D để Mai nói hai lượt liên tiếp b-a trước khi Tuấn trả lời.',
      vocab: [
        {
          match: 'reimburse',
          lemma: 'reimburse',
          pos: 'v',
          ipa: '/ˌriː.ɪmˈbɜːs/',
          meaning: 'hoàn trả lại chi phí cho ai',
          note: 'Cấu trúc: reimburse sb for sth.',
        },
        {
          match: 'postpone',
          lemma: 'postpone',
          pos: 'v',
          ipa: '/pəʊstˈpəʊn/',
          meaning: 'trì hoãn, dời lại sau',
          note: 'Đồng nghĩa với phrasal verb put off.',
        },
      ],
    },
    {
      id: 'fe02-arr-14',
      order: 2,
      subType: 'dialogue-long',
      theme: 'Khởi nghiệp & Nông sản',
      difficulty: 'Vận dụng',
      sourceTag: 'Chuẩn ma trận Q14 Bộ GD 2025',
      items: [
        {
          label: 'a',
          speaker: 'Lan',
          text: 'That sounds promising, though isn\'t direct shipping far more expensive than buying through regional wholesalers?',
        },
        {
          label: 'b',
          speaker: 'Lan',
          text: 'Smart approach; customers are increasingly willing to support ethical roasters once they can trace every bag back to its [[growers]].',
        },
        {
          label: 'c',
          speaker: 'Lan',
          text: 'Are you still planning to source single-origin beans directly from highland farmers for your graduation startup?',
        },
        {
          label: 'd',
          speaker: 'Khoa',
          text: 'Initially it is, yet pooling weekly orders with two campus cafes lets us split freight costs while guaranteeing farmers a [[transparent]] profit margin.',
        },
        {
          label: 'e',
          speaker: 'Khoa',
          text: 'Yes, our team visited three family-owned cooperatives in Dak Lak last month to inspect their [[fermentation]] methods firsthand.',
        },
      ],
      options: ['c-a-e-d-b', 'e-c-a-d-b', 'c-e-d-a-b', 'c-e-a-d-b'],
      correctIndex: 3,
      explanation:
        'Trình tự chuẩn là c-e-a-d-b: Lan hỏi về kế hoạch thu mua cà phê trực tiếp từ nông dân (c) -> Khoa xác nhận "Yes" và kể chuyến đi Đắk Lắk kiểm tra quy trình lên men (e) -> Lan khen khả quan nhưng hỏi về chi phí vận chuyển cao hơn (a) -> Khoa đáp "Initially it is" và giải thích cách gom đơn chia cước phí (d) -> Lan đánh giá cao giải pháp này ("Smart approach") (b).',
      distractorNotes:
        'A để Lan nói hai lượt c-a liên tiếp; B mở đầu bằng câu trả lời "Yes"; C để Khoa trả lời "Initially it is" trước khi Lan đặt câu hỏi về chi phí ở câu a.',
      vocab: [
        {
          match: 'fermentation',
          lemma: 'fermentation',
          pos: 'n',
          ipa: '/ˌfɜː.menˈteɪ.ʃən/',
          meaning: 'quá trình lên men (chế biến nông sản/cà phê)',
          note: 'Collocation: fermentation methods.',
        },
        {
          match: 'transparent',
          lemma: 'transparent',
          pos: 'adj',
          ipa: '/trænˈspær.ənt/',
          meaning: 'minh bạch, rõ ràng',
          note: 'Collocation: a transparent profit margin / supply chain.',
        },
        {
          match: 'growers',
          lemma: 'grower',
          pos: 'n',
          ipa: '/ˈɡrəʊ.ər/',
          meaning: 'người trồng trọt, hộ canh tác',
          note: 'Thường dùng trong ngữ cảnh nông sản đặc sản.',
        },
      ],
    },
    {
      id: 'fe02-arr-15',
      order: 3,
      subType: 'letter',
      theme: 'Tình nguyện & Bảo tồn biển',
      difficulty: 'Vận dụng',
      sourceTag: 'Chuẩn ma trận Q15 Bộ GD 2025',
      opening: 'Dear Marine Conservation Coordinator,',
      closing: 'Yours sincerely,\nTran Minh Chau',
      items: [
        {
          label: 'a',
          speaker: undefined,
          text: 'As a final-year biology student, I have spent two semesters cataloging nearshore seagrass beds and analyzing water-salinity datasets for our faculty lab.',
        },
        {
          label: 'b',
          speaker: undefined,
          text: 'These experiences have strengthened both my underwater [[surveying]] accuracy and my ability to communicate conservation metrics to local fishing families.',
        },
        {
          label: 'c',
          speaker: undefined,
          text: 'I have enclosed my curriculum vitae and academic transcript for your review, and I would welcome the opportunity to discuss my [[suitability]] in an interview.',
        },
        {
          label: 'd',
          speaker: undefined,
          text: 'I am writing to express my keen interest in joining the summer Coral Reef Monitoring Fellowship advertised on your foundation\'s portal.',
        },
        {
          label: 'e',
          speaker: undefined,
          text: 'Beyond laboratory coursework, I hold an open-water diving certificate and have led weekend shoreline cleanups that [[mobilized]] over ninety student volunteers.',
        },
      ],
      options: ['d-a-e-b-c', 'd-e-a-b-c', 'a-d-e-b-c', 'd-a-b-e-c'],
      correctIndex: 0,
      explanation:
        'Cấu trúc thư ứng tuyển chuẩn là d-a-e-b-c: Nêu mục đích viết thư ứng tuyển học bổng giám sát san hô (d) -> Giới thiệu nền tảng phòng thí nghiệm sinh học (a) -> Mở rộng sang kinh nghiệm thực địa với cụm "Beyond laboratory coursework" nối trực tiếp câu a (e) -> Tổng kết kỹ năng rút ra bằng "These experiences" (b) -> Kết thư đính kèm CV và đề nghị phỏng vấn (c).',
      distractorNotes:
        'B đặt "Beyond laboratory coursework" (e) trước khi đề cập công việc phòng lab ở câu a; C không mở đầu bằng mục đích viết thư; D tách câu tổng kết "These experiences" (b) khỏi kinh nghiệm thứ hai ở câu e.',
      vocab: [
        {
          match: 'mobilized',
          lemma: 'mobilize',
          pos: 'v',
          ipa: '/ˈməʊ.bə.laɪz/',
          meaning: 'huy động, tập hợp lực lượng tham gia',
          note: 'Collocation: mobilize volunteers / resources.',
        },
        {
          match: 'surveying',
          lemma: 'survey',
          pos: 'v',
          ipa: '/səˈveɪ/',
          meaning: 'khảo sát, đo đạc thực địa',
          note: 'Collocation: underwater surveying accuracy.',
        },
        {
          match: 'suitability',
          lemma: 'suitability',
          pos: 'n',
          ipa: '/ˌsuː.təˈbɪl.ə.ti/',
          meaning: 'mức độ phù hợp (cho vị trí ứng tuyển)',
          note: 'Cụm chuẩn trong thư xin việc/học bổng.',
        },
      ],
    },
    {
      id: 'fe02-arr-16',
      order: 4,
      subType: 'paragraph',
      theme: 'Đô thị & Xã hội già hóa',
      difficulty: 'Vận dụng cao',
      sourceTag: 'Chuẩn ma trận Q16 Bộ GD 2025',
      items: [
        {
          label: 'a',
          speaker: undefined,
          text: 'Under these agreements, students pay deeply discounted rent in exchange for sharing weekly meals, helping with groceries, and troubleshooting basic household technology.',
        },
        {
          label: 'b',
          speaker: undefined,
          text: 'Rapidly aging cities across Europe and East Asia now confront two parallel pressures: rising loneliness among retirees and soaring housing rents for university students.',
        },
        {
          label: 'c',
          speaker: undefined,
          text: 'When supported by careful screening and clear privacy rules, this [[reciprocal]] living model turns demographic aging from an urban burden into a source of community cohesion.',
        },
        {
          label: 'd',
          speaker: undefined,
          text: 'To address both challenges simultaneously, several municipalities have pioneered intergenerational co-housing schemes that pair senior homeowners with young [[tenants]].',
        },
        {
          label: 'e',
          speaker: undefined,
          text: 'Longitudinal surveys in Madrid and Amsterdam indicate that such daily companionship measurably reduces social [[isolation]] while easing young adults\' financial stress.',
        },
      ],
      options: ['b-a-d-e-c', 'd-b-a-e-c', 'b-d-a-e-c', 'b-d-e-a-c'],
      correctIndex: 2,
      explanation:
        'Mạch diễn ngôn chặt chẽ là b-d-a-e-c: Nêu hai áp lực song song ở đô thị già hóa (b) -> Đưa giải pháp chung cho "both challenges simultaneously" là mô hình ở ghép liên thế hệ (d) -> Giải thích cơ chế "Under these agreements" (a) -> Dẫn chứng kết quả khảo sát từ "such daily companionship" (e) -> Kết luận giá trị của "this reciprocal living model" (c).',
      distractorNotes:
        'A dùng "Under these agreements" trước khi mô hình ở ghép được giới thiệu ở câu d; B mở đầu bằng "both challenges" chưa có tiền ngữ; D nhắc tới "such daily companionship" trước khi câu a mô tả việc ăn tối và hỗ trợ sinh hoạt.',
      vocab: [
        {
          match: 'tenants',
          lemma: 'tenant',
          pos: 'n',
          ipa: '/ˈten.ənt/',
          meaning: 'người thuê nhà',
          note: 'Đối lập với homeowner / landlord.',
        },
        {
          match: 'isolation',
          lemma: 'isolation',
          pos: 'n',
          ipa: '/ˌaɪ.səˈleɪ.ʃən/',
          meaning: 'sự cô lập, tách biệt xã hội',
          note: 'Collocation: reduce social isolation.',
        },
        {
          match: 'reciprocal',
          lemma: 'reciprocal',
          pos: 'adj',
          ipa: '/rɪˈsɪp.rə.kəl/',
          meaning: 'tương hỗ, có đi có lại giữa hai bên',
          note: 'Collocation: a reciprocal relationship / living model.',
        },
      ],
    },
    {
      id: 'fe02-arr-17',
      order: 5,
      subType: 'paragraph',
      theme: 'Sinh thái & Hạ tầng xanh',
      difficulty: 'Vận dụng cao',
      sourceTag: 'Chuẩn ma trận Q17 VDC Bộ GD 2025',
      items: [
        {
          label: 'a',
          speaker: undefined,
          text: 'Camera-trap studies in Banff National Park and the Netherlands confirm that once native shrubs mature along these bridges, animals from bears to amphibians cross safely and cut roadkill rates by over eighty percent.',
        },
        {
          label: 'b',
          speaker: undefined,
          text: 'Trapped within these [[fragmented]] patches, migratory mammals struggle to locate seasonal feeding grounds or unrelated mates, gradually weakening long-term population viability.',
        },
        {
          label: 'c',
          speaker: undefined,
          text: 'Despite their substantial upfront construction costs, such ecological [[corridors]] ultimately pay for themselves by preventing highway accidents and preserving regional biodiversity.',
        },
        {
          label: 'd',
          speaker: undefined,
          text: 'In response, conservation engineers have constructed vegetated wildlife overpasses that arch smoothly above roaring traffic lanes and mimic surrounding woodland [[topography]].',
        },
        {
          label: 'e',
          speaker: undefined,
          text: 'Expanding multi-lane expressways across forested basins does more than trigger fatal vehicle collisions; it slices continuous habitats into isolated genetic islands.',
        },
      ],
      options: ['e-d-b-a-c', 'e-b-d-a-c', 'b-e-d-a-c', 'e-b-a-d-c'],
      correctIndex: 1,
      explanation:
        'Chuỗi liên kết nhân quả - giải pháp - bằng chứng - kết luận là e-b-d-a-c: Cao tốc chia cắt sinh cảnh thành các đảo di truyền cô lập (e) -> Hậu quả khi động vật mắc kẹt trong "these fragmented patches" (b) -> Giải pháp "In response" xây cầu vượt xanh cho động vật hoang dã (d) -> Dữ liệu bẫy ảnh xác nhận hiệu quả dọc "these bridges" (a) -> Đánh giá lợi ích dài hạn của "such ecological corridors" (c).',
      distractorNotes:
        'A tách rời mối liên kết trực tiếp "isolated genetic islands -> these fragmented patches"; C mở đầu bằng cụm hồi chỉ "these fragmented patches"; D nhắc tới "these bridges" (a) trước khi cầu vượt sinh thái được giới thiệu ở câu d.',
      vocab: [
        {
          match: 'fragmented',
          lemma: 'fragmented',
          pos: 'adj',
          ipa: '/ˈfræɡ.men.tɪd/',
          meaning: 'bị phân mảnh, chia cắt thành nhiều mảng nhỏ',
          note: 'Collocation: fragmented habitats / patches.',
        },
        {
          match: 'topography',
          lemma: 'topography',
          pos: 'n',
          ipa: '/təˈpɒɡ.rə.fi/',
          meaning: 'địa hình tự nhiên của một khu vực',
          note: 'Collocation: woodland / coastal topography.',
        },
        {
          match: 'corridors',
          lemma: 'corridor',
          pos: 'n',
          ipa: '/ˈkɒr.ɪ.dɔːr/',
          meaning: 'hành lang kết nối (sinh thái / di cư)',
          note: 'Collocation: ecological / wildlife corridors.',
        },
      ],
    },
  ],

  // =========================================================================
  // PART 3 (Q18-Q22): 5-BLANK CLAUSE/SENTENCE CLOZE
  // Keys: [3, 0, 2, 1, 0] -> D, A, C, B, A
  // =========================================================================
  part3ClauseCloze: {
    id: 'fe02-clause',
    order: 1,
    title: 'Bao bì Sinh học từ Sợi nấm & Tảo biển thay thế Xốp Nhựa',
    theme: 'Khoa học Vật liệu & Kinh tế tuần hoàn',
    sourceTag: 'Chuẩn Phần 3 (Q18-Q22) Bộ GD 2024-2025',
    headline: 'GROWING TOMORROW\'S PACKAGING: MYCELIUM AND SEAWEED TAKE ON POLYSTYRENE',
    passage:
      'Expanded polystyrene foam, prized for decades by electronics shippers for its featherlight [[cushioning]], ___(1)___. Lightweight, rigid, and virtually non-biodegradable, discarded foam fragments clog river deltas and [[leach]] microplastics into coastal food webs long after a single parcel arrives.\n\nTo break this linear waste cycle, bio-manufacturers bind agricultural [[husks]] using living fungal [[mycelium]], ___(2)___. Once heat-cured to halt further growth, the resulting blocks absorb shipping shocks just as reliably as [[synthetic]] foam while crumbling naturally in garden soil after disposal. Alongside mushroom-based molds, coastal startups are perfecting flexible food wrappers derived from farmed ocean kelp. ___(3)___, seaweed-derived films decompose completely in household [[compost]] bins within six weeks.\n\nDespite these ecological breakthroughs, scaling biological packaging for global freight networks still confronts steep commercial [[hurdles]]. High humidity can soften untreated kelp wrappers during tropical sea voyages, while mycelium molds currently cost roughly twenty percent more per unit than petroleum-based foam. ___(4)___. As a result, major appliance brands and European logistics hubs are signing multi-year purchase guarantees to help bio-factories achieve industrial economies of scale.\n\nTransitioning away from fossil-based packaging will not happen overnight, as supply chains demand consistent strength across freezing warehouses and humid docks alike. Only when material engineers align biological durability with affordable mass production ___(5)___.',
    recommendedMinutes: 8,
    questions: [
      {
        number: 1,
        grammarFocus: 'Mệnh đề chính bị động hoàn chỉnh câu',
        difficulty: 'Thông hiểu',
        options: [
          'which has long persisted in coastal landfills for centuries after a single delivery',
          'having persisted in coastal landfills for centuries after a single delivery',
          'are now steadily replaced by compostable materials grown from fungal roots and marine algae',
          'is now being steadily replaced by compostable materials grown from fungal roots and marine algae',
        ],
        correctIndex: 3,
        explanation:
          'Chủ ngữ chính là danh từ không đếm được số ít "Expanded polystyrene foam", theo sau là cụm phân từ bổ nghĩa "prized for decades...", nên chỗ trống cần một vị ngữ chia thì ở số ít mang nghĩa bị động tiếp diễn: "is now being steadily replaced...".',
        distractorNotes:
          'A (mệnh đề quan hệ which) và B (cụm phân từ having persisted) đều khiến cả câu thiếu động từ chính; C chia sai động từ số nhiều "are" với chủ ngữ số ít "foam".',
      },
      {
        number: 2,
        grammarFocus: 'MĐQH sở hữu không xác định (whose)',
        difficulty: 'Vận dụng',
        options: [
          'whose microscopic threads weave loose crop waste into sturdy protective shells within a week',
          'which microscopic threads weave loose crop waste into sturdy protective shells within a week',
          'that its microscopic threads weave loose crop waste into sturdy protective shells within a week',
          'where microscopic threads weaving loose crop waste into sturdy protective shells within a week',
        ],
        correctIndex: 0,
        explanation:
          'Sau dấu phẩy đứng ngay sau "living fungal mycelium", cụm danh từ "microscopic threads" là bộ phận thuộc sở hữu của sợi nấm này, nên bắt buộc dùng đại từ quan hệ sở hữu "whose".',
        distractorNotes:
          'B sai vì "which" không biểu thị quan hệ sở hữu trước cụm danh từ chủ ngữ; C sai quy tắc không dùng "that" sau dấu phẩy; D thiếu động từ chia thì (dùng V-ing "weaving").',
      },
      {
        number: 3,
        grammarFocus: 'Mệnh đề phân từ & Bẫy đồng chủ ngữ',
        difficulty: 'Vận dụng cao',
        options: [
          'Engineers extract natural polymers from fast-growing brown kelp',
          'Extracting natural polymers from fast-growing brown kelp',
          'Crafted from natural polymers extracted from fast-growing brown kelp',
          'Although crafted from natural polymers extracted from fast-growing brown kelp',
        ],
        correctIndex: 2,
        explanation:
          'Chủ ngữ mệnh đề chính là "seaweed-derived films" (màng bọc từ tảo biển), mang nghĩa bị động ("được chế tạo từ các polymer tự nhiên"), nên đầu câu dùng quá khứ phân từ "Crafted from..." để đồng chủ ngữ và hợp logic nguyên nhân - kết quả.',
        distractorNotes:
          'A mắc lỗi comma splice (ghép hai mệnh đề độc lập chỉ bằng dấu phẩy); B mắc lỗi phân từ lơ lửng (màng bọc không thể tự chiết xuất polymer); D dùng "Although" ngược nghĩa vì chính thành phần tự nhiên giúp màng phân hủy nhanh.',
      },
      {
        number: 4,
        grammarFocus: 'Mệnh đề độc lập chuyển ý (Contrast & Cohesion)',
        difficulty: 'Vận dụng',
        options: [
          'Consequently, most shipping firms have permanently abandoned biodegradable cushioning in favor of virgin polystyrene',
          'Yet tightening single-use plastic bans and carbon-border tariffs are rapidly narrowing this price gap',
          'Because fungal packaging already costs half as much as conventional foam across every continent',
          'Moreover, marine algae requires vast tracts of irrigated farmland and heavy chemical fertilizers to harvest',
        ],
        correctIndex: 1,
        explanation:
          'Câu trước nêu chênh lệch giá cao hơn 20% của khuôn nấm; câu sau dùng "As a result" nói các tập đoàn đang ký cam kết mua nhiều năm. Phương án B dùng "Yet" chuyển mạch mượt mà ("các lệnh cấm nhựa dùng một lần và thuế biên giới carbon đang nhanh chóng thu hẹp khoảng cách giá này"), kết nối trực tiếp hai câu liền kề.',
        distractorNotes:
          'A mâu thuẫn với câu sau; C là mảnh mệnh đề phụ thiếu mệnh đề chính và sai dữ kiện giá cao hơn 20%; D sai kiến thức thực tế về tảo biển và đứt mạch logic với "As a result".',
      },
      {
        number: 5,
        grammarFocus: 'Đảo ngữ VDC với Only when (Bộ GD 2024)',
        difficulty: 'Vận dụng cao',
        options: [
          'can regenerative packaging fully replace petroleum foam across global supply chains',
          'regenerative packaging can fully replace petroleum foam across global supply chains',
          'will replacing petroleum foam across global supply chains by regenerative packaging',
          'does regenerative packaging fully replacing petroleum foam across global supply chains',
        ],
        correctIndex: 0,
        explanation:
          'Khi mệnh đề trạng ngữ giới hạn "Only when + S + V" đứng đầu câu, mệnh đề chính phía sau bắt buộc phải đảo trợ động từ/động từ khuyết thiếu lên trước chủ ngữ: "can regenerative packaging fully replace..." (Chuẩn bẫy đảo ngữ kinh điển đề chính thức Bộ GD 2024).',
        distractorNotes:
          'B quên đảo trợ động từ "can" lên trước chủ ngữ; C sai hoàn toàn cấu trúc chủ ngữ - động từ sau "will"; D sai ngữ pháp khi ghép trợ động từ "does" với "V-ing".',
      },
    ],
    vocab: [
      {
        match: 'cushioning',
        lemma: 'cushioning',
        pos: 'n',
        ipa: '/ˈkʊʃ.ən.ɪŋ/',
        meaning: 'lớp đệm chống sốc, vật liệu giảm chấn',
        note: 'Thường dùng trong vận chuyển hàng hóa, bao bì.',
      },
      {
        match: 'husks',
        lemma: 'husk',
        pos: 'n',
        ipa: '/hʌsk/',
        meaning: 'vỏ trấu, vỏ hạt nông nghiệp',
        note: 'Collocation: agricultural / rice husks.',
      },
      {
        match: 'mycelium',
        lemma: 'mycelium',
        pos: 'n',
        ipa: '/maɪˈsiː.li.əm/',
        meaning: 'hệ sợi nấm (nguyên liệu sinh học làm bao bì)',
        note: 'Thuật ngữ khoa học vật liệu xanh phổ biến.',
      },
      {
        match: 'compost',
        lemma: 'compost',
        pos: 'n',
        ipa: '/ˈkɒm.pɒst/',
        meaning: 'phân ủ hữu cơ',
        note: 'Collocation: household compost bins.',
      },
      {
        match: 'hurdles',
        lemma: 'hurdle',
        pos: 'n',
        ipa: '/ˈhɜː.dəl/',
        meaning: 'rào cản, trở ngại cần vượt qua',
        note: 'Collocation: confront / overcome commercial hurdles.',
      },
      {
        match: 'leach',
        lemma: 'leach',
        pos: 'v',
        ipa: '/liːtʃ/',
        meaning: 'rò rỉ, thấm lọc (hóa chất hoặc vi nhựa ra môi trường)',
        note: 'Collocation: leach microplastics / toxins into soil or water.',
      },
      {
        match: 'synthetic',
        lemma: 'synthetic',
        pos: 'adj',
        ipa: '/sɪnˈθet.ɪk/',
        meaning: 'nhân tạo, tổng hợp hóa học',
        note: 'Collocation: synthetic foam / polymers.',
      },
    ],
  },

  // =========================================================================
  // PART 4A (Q23-Q30): 8-QUESTION READING COMPREHENSION
  // Keys: [2, 0, 3, 1, 2, 3, 0, 1] -> C, A, D, B, C, D, A, B
  // =========================================================================
  part4Reading8: {
    id: 'fe02-read8',
    order: 1,
    title: 'Quá tải Du lịch, Giới hạn Khung giờ & Bảo vệ Phố cổ',
    theme: 'Du lịch bền vững & Di sản đô thị',
    sourceTag: 'Chuẩn bài đọc 8 câu Bộ GD 2025 (Mã 1102)',
    headline: 'WHEN CHARM BECOMES CROWDED: TIMED CAPS AND THE FUTURE OF HISTORIC TOWNS',
    format: '8-q',
    passage:
      'Historic towns from Venice and Dubrovnik to Kyoto\'s Gion quarter once welcomed international travel as an economic [[lifeline]] for local craftspeople and family-run inns. Over the past decade, however, budget flights, mega-cruise schedules, and viral social-media posts have funneled tens of thousands of day-trippers into narrow medieval lanes simultaneously. Rather than enriching neighborhood life, this unchecked [[influx]] strains centuries-old drainage pipes, pushes residential rents upward, and drives traditional bakeries and hardware shops out of business in favor of uniform souvenir chains.\n\nFaced with mounting resident frustration, municipal leaders have begun replacing open-door promotion with deliberate crowd-management policies. Venice now charges day visitors a modest entry fee on peak weekends, while Dubrovnik monitors pedestrian [[density]] through street-level sensors and caps the number of cruise ships docking each morning. They also redirect tour buses to peripheral drop-off zones so that narrow residential alleys remain [[passable]] for ambulances and schoolchildren. Although hotel associations initially warned that strict quotas would deter travelers, early data show that calmer streets actually encourage longer overnight stays.\n\nYet timed entry passes and docking limits are rarely simple to balance. {{While visitor caps shield fragile stonework and quiet residential courtyards from relentless foot traffic, critics warn that ticketed access risks turning living cities into exclusive theme parks reserved for wealthy travelers.}} To counter this concern, planners in several European heritage towns pair entry caps with off-peak discounts, resident-only transit passes, and visitor taxes channeled directly into affordable housing. Local craft cooperatives likewise promote lesser-known neighboring districts to [[disperse]] spending beyond a single iconic square.\n\nUltimately, preserving a historic town requires measuring success not by record arrival counts, but by whether ordinary citizens can still afford to live and work within its walls. Cities that reinvest tourist levies into schools, public clinics, and heritage [[upkeep]] build a durable social contract between hosts and guests. Without residents who bake morning bread, mend wooden shutters, and greet neighbors across cobblestone plazas, the very [[authenticity]] that attracts visitors from across the globe inevitably fades.',
    recommendedMinutes: 12,
    questions: [
      {
        number: 1,
        questionType: 'not-mentioned',
        difficulty: 'Thông hiểu',
        prompt:
          'According to paragraph 1, which of the following is NOT mentioned as a driver of sudden tourist surges in historic towns?',
        options: [
          'low-cost airline routes',
          'large cruise ship timetables',
          'government tax breaks for souvenir chains',
          'trending content on social media',
        ],
        correctIndex: 2,
        evidenceParagraph: 1,
        explanation:
          'Đoạn 1 liệt kê ba nguyên nhân đẩy hàng chục nghìn khách tham quan trong ngày dồn vào phố cổ: "budget flights" (A), "mega-cruise schedules" (B) và "viral social-media posts" (D). Ưu đãi thuế của chính phủ cho chuỗi cửa hàng lưu niệm (C) không hề được nhắc tới.',
        distractorNotes:
          'A, B và D đều được diễn đạt lại trực tiếp từ câu thứ hai của đoạn 1.',
      },
      {
        number: 2,
        questionType: 'vocab-opposite',
        difficulty: 'Vận dụng',
        prompt:
          "The word 'modest' in paragraph 2 is OPPOSITE in meaning to ______.",
        options: ['excessive', 'reasonable', 'temporary', 'affordable'],
        correctIndex: 0,
        evidenceParagraph: 2,
        explanation:
          'Trong cụm "charges day visitors a modest entry fee", tính từ "modest" mang nghĩa vừa phải, không quá cao. Do đó từ trái nghĩa chính xác nhất là "excessive" (quá mức, cắt cổ) (Chuẩn bẫy từ trái nghĩa theo ngữ cảnh Bộ GD 2024-2025).',
        distractorNotes:
          'Reasonable (hợp lý) và affordable (phải chăng) gần nghĩa với modest; temporary (tạm thời) chỉ thời gian chứ không trái nghĩa về mức phí.',
      },
      {
        number: 3,
        questionType: 'reference',
        difficulty: 'Thông hiểu',
        prompt: "The word 'They' in paragraph 2 refers to ______.",
        options: [
          'day visitors',
          'street-level sensors',
          'hotel associations',
          'municipal leaders',
        ],
        correctIndex: 3,
        evidenceParagraph: 2,
        explanation:
          'Chủ thể thực hiện chuỗi chính sách quản lý đám đông từ đầu đoạn 2 là "municipal leaders" (lãnh đạo thành phố). Câu thứ ba tiếp nối mạch hành động với "They also redirect tour buses...", nên "They" quy chiếu trực tiếp về "municipal leaders".',
        distractorNotes:
          'Day visitors (A) là đối tượng chịu phí; street-level sensors (B) là công cụ đo mật độ; hotel associations (C) xuất hiện ở câu sau đó và đóng vai trò phản biện.',
      },
      {
        number: 4,
        questionType: 'vocab-closest',
        difficulty: 'Vận dụng',
        prompt:
          "The word 'deter' in paragraph 2 could be best replaced by ______.",
        options: ['attract', 'discourage', 'compensate', 'register'],
        correctIndex: 1,
        evidenceParagraph: 2,
        explanation:
          'Trong ngữ cảnh các hiệp hội khách sạn lo ngại hạn ngạch nghiêm ngặt sẽ làm du khách chùn bước ("strict quotas would deter travelers"), động từ "deter" đồng nghĩa sát nhất với "discourage" (làm nản lòng, ngăn cản).',
        distractorNotes:
          'Attract (thu hút) mang nghĩa trái ngược hoàn toàn; compensate (bồi thường) và register (đăng ký) lệch nghĩa ngữ cảnh.',
      },
      {
        number: 5,
        questionType: 'paraphrase',
        difficulty: 'Vận dụng cao',
        prompt:
          'Which of the following best paraphrases the underlined sentence in paragraph 3?',
        options: [
          'Critics agree that ticketed entry systems have permanently turned historic towns into affordable community parks.',
          'Visitor caps fail to protect ancient stonework because wealthy travelers generate heavier foot traffic than budget tourists.',
          'Although entry limits protect historic architecture and peaceful neighborhoods from crowding, opponents fear paid access could make inhabited towns feel like pricey attractions only the rich can enjoy.',
          'Unless residential courtyards are closed to all outsiders, heritage towns cannot collect enough revenue to repair damaged stonework.',
        ],
        correctIndex: 2,
        evidenceParagraph: 3,
        explanation:
          'Câu gạch chân ở đoạn 3 mang cấu trúc nhượng bộ "While...": một mặt hạn mức khách bảo vệ kiến trúc đá mong manh và sân dân cư yên tĩnh khỏi dòng người dày đặc, mặt khác giới phê bình lo ngại thu vé biến thành phố đang có dân sinh sống thành công viên giải trí đắt đỏ chỉ dành cho khách giàu. Đáp án C bảo toàn trọn vẹn cả hai vế.',
        distractorNotes:
          'A đảo ngược quan điểm giới phê bình thành đồng thuận; B sai logic vì bài khẳng định hạn mức CÓ bảo vệ công trình đá; D bịa thêm điều kiện đóng cửa hoàn toàn sân dân cư.',
      },
      {
        number: 6,
        questionType: 'true-not-true',
        difficulty: 'Vận dụng',
        prompt: 'Which of the following is TRUE according to the passage?',
        options: [
          'Redirecting tour buses to outer zones has forced hotel associations to close overnight properties.',
          'Venice charges local residents and overnight hotel guests the same weekend entry fee.',
          'Promoting neighboring districts has removed the need for cruise-ship docking limits in Dubrovnik.',
          'Early evidence indicates that calmer historic streets can motivate travelers to stay overnight longer.',
        ],
        correctIndex: 3,
        evidenceParagraph: 2,
        explanation:
          'Câu cuối đoạn 2 nêu rõ: "early data show that calmer streets actually encourage longer overnight stays", khớp chính xác với phương án D.',
        distractorNotes:
          'A bịa chi tiết đóng cửa khách sạn; B sai vì Venice chỉ thu phí "day visitors" (khách đi về trong ngày); C suy diễn sai rằng Dubrovnik đã bỏ giới hạn tàu biển.',
      },
      {
        number: 7,
        questionType: 'detail',
        difficulty: 'Thông hiểu',
        prompt:
          'In which paragraph does the writer contrast how tourism once supported local communities with the strains it currently creates?',
        options: ['Paragraph 1', 'Paragraph 2', 'Paragraph 3', 'Paragraph 4'],
        correctIndex: 0,
        evidenceParagraph: 1,
        explanation:
          'Đoạn 1 mở đầu bằng vai trò tích cực trước đây của du lịch ("economic lifeline for local craftspeople and family-run inns"), sau đó chuyển ý bằng "however" để nêu áp lực hiện tại lên hệ thống thoát nước, giá thuê nhà và cửa hàng bản địa.',
        distractorNotes:
          'Đoạn 2 trình bày các biện pháp quản lý đám đông; đoạn 3 bàn mặt trái của thu vé và cách bù đắp; đoạn 4 nêu tiêu chí đo lường thành công dài hạn.',
      },
      {
        number: 8,
        questionType: 'inference',
        difficulty: 'Vận dụng cao',
        prompt:
          'Which of the following can be inferred from paragraph 4?',
        options: [
          'Historic towns should abolish tourist levies so that annual arrival records keep rising.',
          'A heritage destination loses its genuine cultural appeal if rising living costs push away its everyday local community.',
          'Repairing cobblestone plazas is far more urgent for town leaders than funding schools or public clinics.',
          'International visitors generally prefer souvenir chains over neighborhood bakeries when touring medieval quarters.',
        ],
        correctIndex: 1,
        evidenceParagraph: 4,
        explanation:
          'Đoạn 4 nhấn mạnh thành công nằm ở việc cư dân bình thường còn đủ khả năng sống và làm việc trong phố cổ hay không; nếu thiếu họ ("Without residents who bake morning bread..."), chính nét chân thực thu hút du khách toàn cầu sẽ phai nhạt. Từ đó suy ra B.',
        distractorNotes:
          'A trái ngược hoàn toàn với lời khuyên tái đầu tư thuế du lịch; C tạo phép so sánh không có trong bài; D mâu thuẫn với đoạn 1 và đoạn 4.',
      },
    ],
    vocab: [
      {
        match: 'lifeline',
        lemma: 'lifeline',
        pos: 'n',
        ipa: '/ˈlaɪf.laɪn/',
        meaning: 'nguồn sống, phao cứu sinh kinh tế',
        note: 'Collocation: an economic lifeline.',
      },
      {
        match: 'influx',
        lemma: 'influx',
        pos: 'n',
        ipa: '/ˈɪn.flʌks/',
        meaning: 'dòng người hoặc hàng hóa đổ về ồ ạt',
        note: 'Collocation: an unchecked influx of tourists.',
      },
      {
        match: 'density',
        lemma: 'density',
        pos: 'n',
        ipa: '/ˈden.sə.ti/',
        meaning: 'mật độ (dân số, người đi bộ)',
        note: 'Collocation: pedestrian / population density.',
      },
      {
        match: 'passable',
        lemma: 'passable',
        pos: 'adj',
        ipa: '/ˈpɑː.sə.bəl/',
        meaning: 'có thể đi qua được, thông thoáng cho xe cộ',
        note: 'Trái nghĩa: impassable.',
      },
      {
        match: 'disperse',
        lemma: 'disperse',
        pos: 'v',
        ipa: '/dɪˈspɜːs/',
        meaning: 'phân tán, rải đều ra nhiều khu vực',
        note: 'Collocation: disperse crowds / tourist spending.',
      },
      {
        match: 'upkeep',
        lemma: 'upkeep',
        pos: 'n',
        ipa: '/ˈʌp.kiːp/',
        meaning: 'chi phí hoặc công tác bảo trì, tu bổ',
        note: 'Collocation: heritage / building upkeep.',
      },
      {
        match: 'authenticity',
        lemma: 'authenticity',
        pos: 'n',
        ipa: '/ˌɔː.θenˈtɪs.ə.ti/',
        meaning: 'tính nguyên bản, nét chân thực văn hóa',
        note: 'Từ vựng lõi chủ đề di sản và du lịch bền vững.',
      },
    ],
  },

  // =========================================================================
  // PART 4B (Q31-Q40): 10-QUESTION READING COMPREHENSION
  // Keys: [2, 0, 3, 1, 3, 2, 0, 1, 3, 2] -> C, A, D, B, D, C, A, B, D, C
  // =========================================================================
  part4Reading10: {
    id: 'fe02-read10',
    order: 2,
    title: 'Đa dạng Ngôn ngữ, Dịch máy Thời gian thực & Sắc thái Văn hóa',
    theme: 'Ngôn ngữ, Trí tuệ nhân tạo & Văn hóa',
    sourceTag: 'Chuẩn bài đọc 10 câu VDC Bộ GD 2025 (Mã 1102)',
    headline: 'LOST IN INSTANT TRANSLATION: AI EARBUDS AND THE SUBTLE ART OF HUMAN LANGUAGE',
    format: '10-q',
    passage:
      '[I] With sleek neural earbuds now capable of rendering spoken Mandarin, Swahili, or Vietnamese into near-instant English, many tech commentators predict that foreign-language study will soon become an outdated [[relic]]. [II] Travelers already rely on pocket translators to navigate train stations, confirm hotel bookings, and [[decipher]] unfamiliar menus without memorizing a single verb conjugation. [III] Language is never merely a neutral code of interchangeable labels; it is a living archive of social hierarchy, historical memory, and collective worldview. [IV] Consequently, treating software-generated transcripts as a complete substitute for learning another tongue risks stripping human dialogue of its deepest meaning.\n\nEven the most sophisticated neural engines frequently fall short of capturing the subtle irony, kinship markers, and unspoken etiquette woven into everyday conversation. In Vietnamese or Japanese, choosing a pronoun immediately signals age, intimacy, and mutual respect, whereas English compresses those distinctions into a single "you." When an automated app flattens a delicate diplomatic apology or a playful family proverb into literal phrasing, it can unintentionally provoke awkwardness or offend an elder host. Moreover, algorithms trained primarily on massive [[corpora]] of major global languages often fabricate meanings or default to stiff textbook wording whenever speakers switch into regional [[dialects]] or code-mixed urban slang.\n\nA quieter long-term consequence involves the survival of smaller linguistic communities. Because commercial tech firms prioritize profitable high-resource languages, thousands of indigenous tongues lack the digitized text and audio datasets needed to train accurate translation models. As younger generations gravitate toward digital platforms that operate smoothly only in dominant global tongues, ancestral vocabularies tied to local botany, coastal tides, and oral folklore face steady [[erosion]]. Linguists caution that allowing digital convenience to push humanity toward a homogeneous linguistic landscape would erase irreplaceable ecological knowledge built over [[millennia]]. Encouragingly, grassroots alliances in New Zealand, Peru, and northern Vietnam are now building community-governed speech archives so that local speakers retain control over how their languages enter digital tools.\n\nNone of this suggests that society should reject neural translation altogether. In emergency medicine, humanitarian relief, and routine travel logistics, instant interpretation saves lives and widens access to essential services. {{Rather than rendering human language learning obsolete, real-time translation tools highlight why cultural empathy, contextual judgment, and bilingual listening remain irreplaceable skills.}} Schools and universities that pair digital aids with deep cultural [[immersion]] prepare graduates who can verify machine outputs critically instead of trusting them blindly. Ultimately, technology works best when it bridges practical gaps while leaving space for the slow, human effort of truly understanding another person\'s world.',
    recommendedMinutes: 16,
    questions: [
      {
        number: 1,
        questionType: 'sentence-insertion',
        difficulty: 'Vận dụng cao',
        prompt:
          'Where in paragraph 1 does the following sentence best fit?',
        insertSentence:
          'Yet equating rapid phrase conversion with genuine intercultural fluency overlooks what human communication actually carries.',
        options: ['[I]', '[II]', '[III]', '[IV]'],
        correctIndex: 2,
        evidenceParagraph: 1,
        explanation:
          'Câu cần chèn bắt đầu bằng từ chuyển ý đối lập "Yet" để phản biện nhận định ở hai câu đầu (tai nghe dịch thuật và việc du khách tra thực đơn tức thì), đồng thời mở đường trực tiếp cho câu định nghĩa ngay sau [III]: "Language is never merely a neutral code... it is a living archive...". Vì vậy [III] là vị trí khớp mạch diễn ngôn duy nhất (Chuẩn câu chèn câu mã 1102 Bộ GD 2025).',
        distractorNotes:
          '[I] sai vì chưa có ý tích cực nào để "Yet" đối lập; [II] cắt ngang ví dụ minh họa của câu 1; [IV] đặt quá muộn làm đứt mạch nhân quả "living archive -> Consequently".',
      },
      {
        number: 2,
        questionType: 'vocab-closest',
        difficulty: 'Vận dụng',
        prompt:
          "The phrase 'fall short of' in paragraph 2 could be best replaced by ______.",
        options: [
          'fail to achieve',
          'keep pace with',
          'take advantage of',
          'get away with',
        ],
        correctIndex: 0,
        evidenceParagraph: 2,
        explanation:
          'Cụm thành ngữ "fall short of (doing) sth" mang nghĩa không đạt tới, không đáp ứng được kỳ vọng hoặc chuẩn mực nào đó, đồng nghĩa chính xác với "fail to achieve" (Chuẩn câu hỏi thành ngữ đồng nghĩa VDC Bộ GD 2019-2025).',
        distractorNotes:
          'Keep pace with (theo kịp), take advantage of (tận dụng) và get away with (thoát tội) đều sai hoàn toàn với ngữ cảnh công cụ AI chưa nắm bắt được sắc thái châm biếm và phép lịch sự.',
      },
      {
        number: 3,
        questionType: 'reference',
        difficulty: 'Thông hiểu',
        prompt: "The word 'it' in paragraph 2 refers to ______.",
        options: [
          'a single pronoun',
          'a diplomatic apology',
          'a family proverb',
          'an automated app',
        ],
        correctIndex: 3,
        evidenceParagraph: 2,
        explanation:
          'Trong câu "When an automated app flattens a delicate diplomatic apology or a playful family proverb into literal phrasing, it can unintentionally provoke awkwardness...", chủ ngữ ở mệnh đề phụ là "an automated app", nên đại từ chủ ngữ "it" ở mệnh đề chính quy chiếu trực tiếp về ứng dụng dịch tự động này.',
        distractorNotes:
          'A nằm ở câu trước đó; B và C đều là tân ngữ chịu tác động của động từ "flattens", không phải chủ thể thực hiện hành động gây khó xử.',
      },
      {
        number: 4,
        questionType: 'not-mentioned',
        difficulty: 'Thông hiểu',
        prompt:
          'According to paragraph 2, which of the following is NOT mentioned as a challenge for translation software?',
        options: [
          'distinguishing age and respect cues embedded in pronouns',
          'converting printed mathematical formulas and scientific symbols',
          'handling regional dialects and code-mixed urban slang accurately',
          'conveying subtle irony and playful proverbs without causing awkwardness',
        ],
        correctIndex: 1,
        evidenceParagraph: 2,
        explanation:
          'Đoạn 2 lần lượt nêu các hạn chế của phần mềm dịch: phân biệt đại từ chỉ tuổi tác và tôn trọng (A), xử lý phương ngữ vùng miền và tiếng lóng pha trộn ngôn ngữ (C), chuyển tải nét châm biếm và tục ngữ vui đùa (D). Việc dịch công thức toán học và ký hiệu khoa học (B) hoàn toàn không được nhắc tới.',
        distractorNotes:
          'A, C và D đều có bằng chứng rõ ràng trong câu 1, 2, 3 và 4 của đoạn 2.',
      },
      {
        number: 5,
        questionType: 'paragraph-summary',
        difficulty: 'Vận dụng cao',
        prompt: 'Which of the following best summarises paragraph 3?',
        options: [
          'Commercial tech firms have already digitized enough indigenous audio data to safeguard every endangered tongue.',
          'Oral folklore and coastal botany are no longer useful to younger generations who favor global digital platforms.',
          'Grassroots speech archives have completely replaced commercial translation apps across New Zealand, Peru, and northern Vietnam.',
          'Uneven tech investment threatens to erode under-resourced indigenous languages and their traditional knowledge, though community-led archive initiatives are working to protect them.',
        ],
        correctIndex: 3,
        evidenceParagraph: 3,
        explanation:
          'Đoạn 3 gồm hai vế lớn: (1) các hãng công nghệ ưu tiên ngôn ngữ lớn sinh lời khiến hàng nghìn ngôn ngữ bản địa thiếu dữ liệu, đối diện nguy cơ mai một tri thức sinh thái cổ truyền; (2) tín hiệu tích cực từ các liên minh cộng đồng ở New Zealand, Peru và miền Bắc Việt Nam xây dựng kho lưu trữ giọng nói do bản địa quản lý. Phương án D bao quát đầy đủ cả hai vế.',
        distractorNotes:
          'A trái ngược sự thật trong đoạn (ngôn ngữ bản địa đang thiếu dữ liệu); B áp đặt đánh giá chủ quan vô căn cứ; C phóng đại quá mức rằng kho lưu trữ đã thay thế hoàn toàn ứng dụng thương mại.',
      },
      {
        number: 6,
        questionType: 'vocab-opposite',
        difficulty: 'Vận dụng',
        prompt:
          "The word 'homogeneous' in paragraph 3 is OPPOSITE in meaning to ______.",
        options: ['uniform', 'predictable', 'diverse', 'widespread'],
        correctIndex: 2,
        evidenceParagraph: 3,
        explanation:
          'Trong cụm "a homogeneous linguistic landscape" (bức tranh ngôn ngữ đồng nhất, đơn điệu), tính từ "homogeneous" mang nghĩa đồng nhất, giống nhau. Từ trái nghĩa chính xác nhất là "diverse" (đa dạng, phong phú).',
        distractorNotes:
          'Uniform (đồng dạng) là từ đồng nghĩa chứ không phải trái nghĩa; predictable (dễ đoán) và widespread (lan rộng) không đối lập về mức độ đa dạng.',
      },
      {
        number: 7,
        questionType: 'true-not-true',
        difficulty: 'Vận dụng',
        prompt: 'Which of the following is TRUE according to the passage?',
        options: [
          'Instant translation delivers clear practical benefits in areas such as emergency healthcare and humanitarian aid.',
          'English relies on more explicit kinship pronouns to signal age and intimacy than Vietnamese or Japanese.',
          'Commercial tech companies invest equally in indigenous languages and high-resource global tongues.',
          'Linguists advise banning real-time translation earbuds across schools and emergency medical clinics.',
        ],
        correctIndex: 0,
        evidenceParagraph: 4,
        explanation:
          'Đoạn 4 khẳng định rõ: "In emergency medicine, humanitarian relief, and routine travel logistics, instant interpretation saves lives and widens access to essential services", hoàn toàn khớp với phương án A.',
        distractorNotes:
          'B đảo ngược thông tin đoạn 2 (tiếng Anh gộp mọi phân biệt vào một đại từ "you"); C sai với đoạn 3 (công ty ưu tiên ngôn ngữ lớn sinh lời); D trái với câu mở đầu đoạn 4 ("None of this suggests that society should reject neural translation altogether").',
      },
      {
        number: 8,
        questionType: 'paraphrase',
        difficulty: 'Vận dụng cao',
        prompt:
          'Which of the following best paraphrases the underlined sentence in paragraph 4?',
        options: [
          'Instant translation software has largely replaced the need for bilingual listening and cultural empathy in modern workplaces.',
          'Instead of making foreign-language study unnecessary, live translation apps underscore the continuing value of cultural understanding, contextual awareness, and bilingual listening.',
          'Because real-time translators already supply contextual judgment, human learners should concentrate only on basic vocabulary drills.',
          'Human language learning will soon become obsolete once bilingual speakers pair cultural empathy with neural earbuds.',
        ],
        correctIndex: 1,
        evidenceParagraph: 4,
        explanation:
          'Câu gạch chân ở đoạn 4 dùng cấu trúc tương phản "Rather than rendering... obsolete, ... highlight why ... remain irreplaceable skills": thay vì làm việc học ngôn ngữ trở nên lỗi thời, công cụ dịch thời gian thực lại nhấn mạnh lý do thấu cảm văn hóa, phán đoán ngữ cảnh và kỹ năng nghe song ngữ vẫn không thể thay thế. Phương án B diễn đạt lại trung thực và trọn vẹn nhất.',
        distractorNotes:
          'A và D đảo ngược luận điểm tác giả thành học ngoại ngữ đã bị thay thế/lỗi thời; C gán sai năng lực "contextual judgment" cho phần mềm dịch.',
      },
      {
        number: 9,
        questionType: 'inference',
        difficulty: 'Vận dụng cao',
        prompt: 'Which of the following can be inferred from the passage?',
        options: [
          'Most travelers will stop using pocket translators as soon as universities expand cultural immersion programs.',
          'Machine translation errors occur solely because speakers talk too rapidly into neural earbuds.',
          'Indigenous communities can safeguard traditional ecological knowledge without building digital speech archives.',
          'Blind reliance on automated translation can trigger interpersonal misunderstandings while accelerating the loss of global cultural knowledge.',
        ],
        correctIndex: 3,
        evidenceParagraph: 4,
        explanation:
          'Tổng hợp đoạn 2 (dịch sát chữ dễ gây khó xử, xúc phạm người lớn tuổi hoặc bịa nghĩa phương ngữ), đoạn 3 (thiên lệch công nghệ làm mai một ngôn ngữ bản địa và tri thức sinh thái) và đoạn 4 (cần kiểm chứng đầu ra máy thay vì tin mù quáng), ta suy ra việc lệ thuộc mù quáng vào dịch máy vừa gây hiểu lầm giao tiếp vừa làm thu hẹp kho tàng tri thức văn hóa toàn cầu (D).',
        distractorNotes:
          'A suy diễn vô căn cứ về hành vi du khách; B cực đoan hóa với từ "solely" và sai nguyên nhân thực tế ở đoạn 2; C trái với vai trò tích cực của kho lưu trữ giọng nói cộng đồng ở đoạn 3.',
      },
      {
        number: 10,
        questionType: 'passage-summary',
        difficulty: 'Vận dụng cao',
        prompt: 'Which of the following best summarises the passage?',
        options: [
          'Neural earbuds have resolved every barrier in intercultural dialogue, making traditional bilingual education largely redundant.',
          'Because automated translation apps frequently misread dialects and proverbs, governments should prohibit their use in clinics and tourism.',
          'While real-time machine translation brings major practical convenience, it struggles with cultural nuance and risks marginalizing smaller languages, underscoring the lasting value of human language learning and community-led preservation.',
          'Community speech archives in New Zealand and Peru prove that tech firms should take sole responsibility for teaching local botany to youth.',
        ],
        correctIndex: 2,
        evidenceParagraph: 1,
        explanation:
          'Toàn bài triển khai 4 mạch lớn cân đối: (1) sự tiện lợi của dịch máy tức thời nhưng ngôn ngữ không chỉ là mã từ vựng; (2) hạn chế của AI trước sắc thái văn hóa, đại từ xưng hô và phương ngữ; (3) nguy cơ xói mòn ngôn ngữ bản địa cùng nỗ lực lưu trữ cộng đồng; (4) kết hợp công nghệ với năng lực ngôn ngữ và thấu cảm văn hóa con người. Phương án C bao quát chuẩn xác cả bốn đoạn (Chuẩn câu tóm tắt toàn bài mã 1102 Bộ GD 2025).',
        distractorNotes:
          'A đi ngược luận điểm cốt lõi toàn bài; B bóp méo thành đề xuất cấm dùng dịch máy trong y tế và du lịch; D thu hẹp bài đọc vào một chi tiết nhỏ ở đoạn 3 và suy diễn sai vai trò của hãng công nghệ.',
      },
    ],
    vocab: [
      {
        match: 'relic',
        lemma: 'relic',
        pos: 'n',
        ipa: '/ˈrel.ɪk/',
        meaning: 'tàn tích quá khứ, thứ lỗi thời từ thời trước',
        note: 'Collocation: an outdated relic.',
      },
      {
        match: 'decipher',
        lemma: 'decipher',
        pos: 'v',
        ipa: '/dɪˈsaɪ.fər/',
        meaning: 'giải mã, đọc hiểu (chữ viết hoặc ngôn ngữ lạ)',
        note: 'Collocation: decipher unfamiliar menus / scripts.',
      },
      {
        match: 'corpora',
        lemma: 'corpus',
        pos: 'n',
        ipa: '/ˈkɔː.pə.rə/',
        meaning: 'kho ngữ liệu ngôn ngữ học (số nhiều của corpus)',
        note: 'Thuật ngữ lõi trong ngôn ngữ học máy tính và AI.',
      },
      {
        match: 'dialects',
        lemma: 'dialect',
        pos: 'n',
        ipa: '/ˈdaɪ.ə.lekt/',
        meaning: 'phương ngữ, tiếng địa phương',
        note: 'Collocation: regional dialects.',
      },
      {
        match: 'erosion',
        lemma: 'erosion',
        pos: 'n',
        ipa: '/ɪˈrəʊ.ʒən/',
        meaning: 'sự xói mòn, suy giảm dần theo thời gian',
        note: 'Nghĩa bóng học thuật: linguistic / cultural erosion.',
      },
      {
        match: 'millennia',
        lemma: 'millennium',
        pos: 'n',
        ipa: '/mɪˈlen.i.ə/',
        meaning: 'hàng thiên niên kỷ (số nhiều của millennium)',
        note: 'Collocation: knowledge built over millennia.',
      },
      {
        match: 'immersion',
        lemma: 'immersion',
        pos: 'n',
        ipa: '/ɪˈmɜː.ʃən/',
        meaning: 'sự hòa mình sâu vào môi trường ngôn ngữ và văn hóa',
        note: 'Collocation: deep cultural immersion.',
      },
    ],
  },
};
