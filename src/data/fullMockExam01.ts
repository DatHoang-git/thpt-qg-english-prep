import type { FullMockExam } from '../types/quiz';

/**
 * Full 40-question / 50-minute mock exam #01 modeled after official Bộ GD&ĐT
 * THPT QG 2021-2023 & 2025 traps, strictly adapted to the 2025-2026 format.
 *
 * Key balance across all 40 questions:
 * - Part 1A (Q1-Q6):   B, D, A, C, B, A   (2A, 2B, 1C, 1D)
 * - Part 1B (Q7-Q12):  C, D, A, B, D, C   (1A, 1B, 2C, 2D)
 * - Part 2  (Q13-Q17): A, B, C, D, A      (2A, 1B, 1C, 1D)
 * - Part 3  (Q18-Q22): B, C, D, B, C      (0A, 2B, 2C, 1D)
 * - Part 4A (Q23-Q30): D, A, B, C, D, A, C, B (2A, 2B, 2C, 2D)
 * - Part 4B (Q31-Q40): C, A, D, B, A, D, C, B, D, A (3A, 2B, 2C, 3D)
 * Total: 10A / 10B / 10C / 10D
 */
export const FULL_MOCK_EXAM_01: FullMockExam = {
  id: 'full-exam-01',
  order: 1,
  title: 'Đề Thi Thử Chuẩn Bộ GD&ĐT #01',
  subtitle:
    '40 câu · 50 phút · Chuẩn cấu trúc 2025-2026 tích hợp bẫy kinh điển đề chính thức 2021-2023 & 2025',
  modeledYears: 'Đề chính thức Bộ GD 2021-2023 & 2025',
  examHighlights: [
    'Từ dễ nhầm lẫn Bộ GD 2021-2023 (negligible/negligent, appreciable/appreciative, exhaustive/exhausted)',
    'Thành ngữ & Collocation VDC (pull one\'s weight, turn a deaf ear, a far cry from, pay dividends, pay heed to)',
    'Cấu trúc Cloze 2025 chuẩn mã 1101/1102 (trật tự cụm danh từ, another + số đếm, rút gọn MĐQH)',
    'Điền mệnh đề & Đảo ngữ (whose, phân từ đồng chủ ngữ, đảo ngữ Only by...)',
    'Đọc hiểu 8 câu & 10 câu (chèn câu [I]-[IV], paraphrase, suy luận và tóm tắt học thuật)',
  ],
  durationMinutes: 50,

  // =========================================================================
  // PART 1A: Q1-Q6 · ADVERTISEMENT (Keys: B, D, A, C, B, A)
  // =========================================================================
  part1Ad: {
    id: 'fe01-ad',
    order: 101,
    title: 'Trại Phục dựng Di sản & Đổi mới Cộng đồng cho Giới trẻ',
    genre: 'Advertisement',
    theme: 'Văn hóa & Cộng đồng',
    headline: 'REBUILD OUR ROOTS: YOUTH HERITAGE & INNOVATION CAMP',
    sourceTag: 'Chuẩn đề Bộ GD 2025 (tích hợp bẫy 2021-2023)',
    tier: 'advanced',
    recommendedMinutes: 6,
    passage:
      'Are you eager to embark on a truly ___(1)___ journey into traditional timber architecture while serving local communities? This summer, the Central Cultural Foundation invites university and high-school volunteers to join ___(2)___ hosted in historic craft villages across Quang Nam. Working alongside master carpenters and conservation architects, campers will help document and stabilize centuries-old communal pavilions ___(3)___ during last autumn\'s severe storms.\n\nNo prior carpentry background is required, as mentors provide [[hands-on]] training in joinery, 3D laser scanning, and [[archival]] photography. However, participants must pay close heed ___(4)___ traditional lime-mortar recipes so that every repaired wall remains structurally [[authentic]]. Because site fieldwork demands tight coordination, every team member is expected to ___(5)___ their weight when cataloging carved beams and interviewing village elders for our open-access digital [[chronicle]].\n\nBeyond technical restoration, evening forums explore how community-led eco-tourism can generate [[sustainable]] livelihoods without erasing neighborhood identity. If you have ever considered ___(6)___ ancestral craftsmanship with modern digital design, submit your application before May 20 to secure a [[stipend]] covering meals and lodging.',
    questions: [
      {
        number: 1,
        grammarFocus: 'Từ loại & Tính từ đuôi -ing/-ed (Chuẩn Bộ GD 2021-2023)',
        difficulty: 'Thông hiểu',
        options: ['fascinated', 'fascinating', 'fascination', 'fascinate'],
        correctIndex: 1,
        explanation:
          'Trước danh từ chỉ sự việc "journey" cần một tính từ chủ động đuôi -ing ("fascinating": hấp dẫn, cuốn hút) để mô tả bản chất của hành trình. (Chuẩn bẫy phân biệt -ed/-ing trong đề chính thức Bộ GD 2021-2023).',
        distractorNotes:
          'A (fascinated) mô tả cảm xúc bị tác động của con người; C (fascination) là danh từ; D (fascinate) là động từ nguyên mẫu, đều sai vị trí bổ nghĩa cho "journey".',
      },
      {
        number: 2,
        grammarFocus: 'Trật tự cụm danh từ (Chuẩn Bộ GD 2025)',
        difficulty: 'Thông hiểu',
        options: [
          'a youth dynamic preservation initiative',
          'a preservation dynamic youth initiative',
          'a dynamic initiative youth preservation',
          'a dynamic youth preservation initiative',
        ],
        correctIndex: 3,
        explanation:
          'Trật tự chuẩn của cụm danh từ gồm: Mạo từ (a) + Tính từ phẩm chất/đánh giá (dynamic) + Cụm danh từ phụ chỉ đối tượng và lĩnh vực (youth preservation) + Danh từ chính (initiative). (Chuẩn dạng câu trật tự cụm danh từ đề Bộ GD 2025 mã 1101/1102).',
        distractorNotes:
          'A và B sai khi đặt danh từ phụ (youth / preservation) trước tính từ dynamic; C sai khi đẩy danh từ chính initiative vào giữa cụm.',
      },
      {
        number: 3,
        grammarFocus: 'Rút gọn mệnh đề quan hệ bị động (Chuẩn Bộ GD 2025)',
        difficulty: 'Vận dụng',
        options: ['damaged', 'damaging', 'were damaged', 'which damaged'],
        correctIndex: 0,
        explanation:
          'Câu đã có động từ chính "will help", nên chỗ trống cần rút gọn mệnh đề quan hệ mang nghĩa bị động ("which were damaged during last autumn\'s severe storms") bằng quá khứ phân từ V3/V-ed: "damaged".',
        distractorNotes:
          'B (damaging) mang nghĩa chủ động, sai vì các ngôi đình chịu thiệt hại chứ không tự gây hại; C tạo hai động từ chia thì trong cùng một mệnh đề; D thiếu trợ động từ bị động "were".',
      },
      {
        number: 4,
        grammarFocus: 'Giới từ & Collocation (Chuẩn bẫy Bộ GD 2021-2023)',
        difficulty: 'Vận dụng',
        options: ['for', 'with', 'to', 'at'],
        correctIndex: 2,
        explanation:
          'Cụm cố định "pay (close) heed to sth" mang nghĩa đặc biệt chú ý, tuân thủ cẩn trọng điều gì. Giới từ bắt buộc là "to". (Chuẩn bẫy giới từ học thuật tương tự các đề chính thức Bộ GD 2022/2023).',
        distractorNotes:
          'Các giới từ for, with và at không đi cùng cấu trúc "pay heed to"; thí sinh dễ nhầm với "care for" hoặc "comply with".',
      },
      {
        number: 5,
        grammarFocus: 'Thành ngữ & Động từ cố định (Chuẩn VDC Bộ GD 2021-2023)',
        difficulty: 'Vận dụng cao',
        options: ['carry', 'pull', 'lift', 'push'],
        correctIndex: 1,
        explanation:
          'Thành ngữ cố định "pull one\'s weight" mang nghĩa nỗ lực làm tròn phần việc và trách nhiệm của mình trong tập thể, không ỷ lại. (Chuẩn bẫy thành ngữ động từ trong đề chính thức Bộ GD 2021-2023).',
        distractorNotes:
          'A (carry), C (lift) và D (push) là bẫy dịch nghĩa đen theo danh từ "weight" (trọng lượng), không tạo thành thành ngữ chuẩn tiếng Anh.',
      },
      {
        number: 6,
        grammarFocus: 'Danh động từ sau động từ (V-ing / to V)',
        difficulty: 'Thông hiểu',
        options: ['blending', 'to blend', 'blend', 'blended'],
        correctIndex: 0,
        explanation:
          'Động từ "consider" khi mang nghĩa cân nhắc làm việc gì luôn theo sau bởi danh động từ V-ing: "consider + V-ing" ("considered blending").',
        distractorNotes:
          'B (to blend) là bẫy phổ biến do thí sinh nhầm với nhóm decide/plan/expect + to V; C và D sai dạng động từ sau consider.',
      },
    ],
    vocab: [
      {
        match: 'hands-on',
        lemma: 'hands-on',
        pos: 'adj',
        ipa: '/ˌhændzˈɒn/',
        meaning: 'thực hành trực tiếp, thực tiễn',
        note: 'hands-on training / experience',
      },
      {
        match: 'archival',
        lemma: 'archival',
        pos: 'adj',
        ipa: '/ɑːˈkaɪ.vəl/',
        meaning: 'thuộc lưu trữ tư liệu lịch sử',
        note: 'archival photography / records',
      },
      {
        match: 'authentic',
        lemma: 'authentic',
        pos: 'adj',
        ipa: '/ɔːˈθen.tɪk/',
        meaning: 'nguyên bản, chân thực',
        note: 'structurally authentic restoration',
      },
      {
        match: 'chronicle',
        lemma: 'chronicle',
        pos: 'n',
        ipa: '/ˈkrɒn.ɪ.kəl/',
        meaning: 'biên niên sử, hồ sơ ghi chép theo thời gian',
        note: 'digital chronicle of local heritage',
      },
      {
        match: 'sustainable',
        lemma: 'sustainable',
        pos: 'adj',
        ipa: '/səˈsteɪ.nə.bəl/',
        meaning: 'bền vững, duy trì lâu dài',
        note: 'sustainable livelihoods',
      },
      {
        match: 'stipend',
        lemma: 'stipend',
        pos: 'n',
        ipa: '/ˈstaɪ.pend/',
        meaning: 'khoản trợ cấp chi phí sinh hoạt',
        note: 'receive a monthly/camp stipend',
      },
    ],
  },

  // =========================================================================
  // PART 1B: Q7-Q12 · LEAFLET (Keys: C, D, A, B, D, C)
  // =========================================================================
  part1Leaflet: {
    id: 'fe01-leaflet',
    order: 102,
    title: 'Cẩm nang Tiết kiệm Điện Nhà Thông minh & Xử lý Rác Điện tử',
    genre: 'Leaflet',
    theme: 'Công nghệ & Môi trường',
    headline: 'SMART HOME, SMALLER FOOTPRINT: ENERGY & E-WASTE GUIDE',
    sourceTag: 'Chuẩn đề Bộ GD 2025 (tích hợp bẫy 2021-2023)',
    tier: 'advanced',
    recommendedMinutes: 7,
    passage:
      'Modern connected homes offer effortless convenience, yet poorly managed gadgets quietly inflate utility bills and accelerate electronic waste. Before discarding a sluggish laptop, check whether replacing its battery or upgrading memory can grant it ___(1)___ three years of reliable service. Likewise, inspect aging kitchen appliances: worn refrigerator door seals force compressors to run continuously and ___(2)___ excess heat into cramped apartments.\n\nSmart energy habits need not require costly [[renovations]]. ___(3)___ a home\'s square footage or climate zone, sealing window drafts and scheduling off-peak laundry cycles remain the fastest low-cost ways to curb monthly power loss. Many residents assume that leaving routers, decoders, and gaming consoles plugged in overnight has a ___(4)___ impact on household budgets, yet "vampire power" can silently [[account]] for nearly ten percent of residential electricity use.\n\nResponsible device retirement matters equally. When cracked circuit boards enter ordinary [[landfills]], lead and mercury [[leach]] into soil and contaminate urban groundwater. Families should therefore take proactive ___(5)___ to wipe personal data and deliver obsolete electronics to certified municipal collection kiosks, where technicians safely recover [[precious]] metals. Consumers can no longer afford to turn a ___(6)___ ear to mounting e-waste warnings if cities hope to protect public health for future generations.',
    questions: [
      {
        number: 1,
        grammarFocus: 'Từ hạn định & Lượng từ (another + số đếm + N số nhiều)',
        difficulty: 'Vận dụng',
        options: ['other', 'others', 'another', 'the others'],
        correctIndex: 2,
        explanation:
          'Cấu trúc đặc biệt "another + số đếm + danh từ số nhiều" ("another three years": thêm ba năm nữa) xem khoảng thời gian đó như một khối thống nhất. (Chuẩn bẫy lượng từ Bộ GD 2025).',
        distractorNotes:
          'A (other + N số nhiều) không dùng trực tiếp trước số đếm mang nghĩa "thêm ... nữa" theo cách này; B (others) và D (the others) là đại từ đứng độc lập, không đứng trước danh từ.',
      },
      {
        number: 2,
        grammarFocus: 'Phrasal Verbs (Chuẩn Bộ GD 2021-2023)',
        difficulty: 'Vận dụng',
        options: ['put off', 'take over', 'make up', 'give off'],
        correctIndex: 3,
        explanation:
          'Cụm động từ "give off" mang nghĩa tỏa ra, phát ra (nhiệt, mùi, khí, ánh sáng), khớp hoàn toàn với tân ngữ "excess heat" (lượng nhiệt dư thừa). (Chuẩn bẫy Phrasal Verbs đề Bộ GD 2021-2023).',
        distractorNotes:
          'A (put off: trì hoãn), B (take over: tiếp quản) và C (make up: bịa đặt, chiếm tỉ lệ) đều lệch nghĩa hoàn toàn với tân ngữ "excess heat".',
      },
      {
        number: 3,
        grammarFocus: 'Cụm giới từ nối nâng cao (Chuẩn Bộ GD 2025)',
        difficulty: 'Vận dụng',
        options: [
          'Irrespective of',
          'On account of',
          'In view of',
          'By means of',
        ],
        correctIndex: 0,
        explanation:
          '"Irrespective of + cụm danh từ" mang nghĩa "bất kể, không phụ thuộc vào" (bất kể diện tích căn nhà hay vùng khí hậu nào, bịt kín khe gió cửa sổ vẫn là cách nhanh nhất để giảm thất thoát điện).',
        distractorNotes:
          'B (On account of: bởi vì) và C (In view of: xét đến/vì lý do) mang quan hệ nguyên nhân không hợp logic; D (By means of: bằng phương tiện) sai ngữ cảnh.',
      },
      {
        number: 4,
        grammarFocus: 'Từ dễ nhầm lẫn B2-C1 (Chuẩn bẫy Bộ GD 2021-2023)',
        difficulty: 'Vận dụng cao',
        options: ['negligent', 'negligible', 'neglectful', 'neglected'],
        correctIndex: 1,
        explanation:
          'Tính từ "negligible" (nhỏ đến mức không đáng kể) kết hợp chuẩn với "impact" (tác động không đáng kể). Đây là cặp từ dễ nhầm lẫn kinh điển trong đề chính thức Bộ GD 2021-2023 (negligible vs. negligent).',
        distractorNotes:
          'A (negligent: cẩu thả, tắc trách) và C (neglectful: xao nhãng, bỏ bê) dùng để mô tả thái độ/hành vi của người; D (neglected: bị bỏ mặc) sai sắc thái nghĩa.',
      },
      {
        number: 5,
        grammarFocus: 'Collocations học thuật (Chuẩn Bộ GD 2021-2023)',
        difficulty: 'Thông hiểu',
        options: ['scales', 'scopes', 'degrees', 'measures'],
        correctIndex: 3,
        explanation:
          'Cụm từ cố định "take (proactive) measures to V" mang nghĩa thực hiện các biện pháp (chủ động) để làm gì. (Collocation trọng tâm lặp lại nhiều lần trong các đề Bộ GD 2021-2023).',
        distractorNotes:
          'A (scales: quy mô/thang đo), B (scopes: phạm vi) và C (degrees: mức độ) đều cùng trường nghĩa đo lường nhưng không kết hợp với động từ "take ... to V".',
      },
      {
        number: 6,
        grammarFocus: 'Thành ngữ dễ nhầm lẫn (Chuẩn VDC Bộ GD 2021-2023)',
        difficulty: 'Vận dụng cao',
        options: ['blind', 'mute', 'deaf', 'numb'],
        correctIndex: 2,
        explanation:
          'Thành ngữ "turn a deaf ear to sth" mang nghĩa cố tình làm ngơ, phớt lờ lời cảnh báo hoặc đề nghị. (Chuẩn bẫy thành ngữ VDC đề Bộ GD 2021-2023).',
        distractorNotes:
          'A (blind) là bẫy cực phổ biến do thí sinh nhầm với thành ngữ "turn a blind eye to" (nhắm mắt làm ngơ, đi với "eye" chứ không đi với "ear"); B và D sai cố định thành ngữ.',
      },
    ],
    vocab: [
      {
        match: 'renovations',
        lemma: 'renovation',
        pos: 'n',
        ipa: '/ˌren.əˈveɪ.ʃən/',
        meaning: 'việc cải tạo, sửa sang nhà cửa',
        note: 'costly home renovations',
      },
      {
        match: 'account',
        lemma: 'account',
        pos: 'v',
        ipa: '/əˈkaʊnt/',
        meaning: 'chiếm (tỉ lệ phần trăm)',
        note: 'account for + % (phr v)',
      },
      {
        match: 'landfills',
        lemma: 'landfill',
        pos: 'n',
        ipa: '/ˈlænd.fɪl/',
        meaning: 'bãi chôn lấp rác thải',
        note: 'ordinary municipal landfills',
      },
      {
        match: 'leach',
        lemma: 'leach',
        pos: 'v',
        ipa: '/liːtʃ/',
        meaning: 'rò rỉ, thấm lọc (chất độc vào đất/nước)',
        note: 'heavy metals leach into soil',
      },
      {
        match: 'precious',
        lemma: 'precious',
        pos: 'adj',
        ipa: '/ˈpreʃ.əs/',
        meaning: 'quý hiếm, có giá trị cao',
        note: 'recover precious metals from e-waste',
      },
    ],
  },

  // =========================================================================
  // PART 2: Q13-Q17 · ARRANGEMENT (Keys: A, B, C, D, A)
  // =========================================================================
  part2Arrangement: [
    {
      id: 'fe01-arr-13',
      order: 1,
      subType: 'dialogue-short',
      theme: 'Âm nhạc & Sự kiện văn hóa',
      difficulty: 'Thông hiểu',
      sourceTag: 'Chuẩn đề Bộ GD 2025 (Q13)',
      items: [
        {
          label: 'a',
          speaker: 'Mai',
          text: 'Barely in time! The main floor sold out within minutes, so I grabbed two balcony seats renowned for crisp [[acoustics]].',
        },
        {
          label: 'b',
          speaker: 'Kien',
          text: 'Did you manage to reserve tickets for Friday\'s chamber music [[recital]] at the conservatory?',
        },
        {
          label: 'c',
          speaker: 'Kien',
          text: 'What a relief! Let\'s meet outside the box office thirty minutes early so we don\'t miss the opening piece.',
        },
      ],
      options: ['b-a-c', 'a-b-c', 'c-b-a', 'b-c-a'],
      correctIndex: 0,
      explanation:
        'Trình tự hội thoại chuẩn là b-a-c: Kiên hỏi Mai đã đặt được vé buổi hòa nhạc thính phòng chưa (b) -> Mai xác nhận vừa kịp đặt hai ghế ban công ("Barely in time!") (a) -> Kiên thở phào nhẹ nhõm ("What a relief!") và hẹn gặp sớm trước phòng vé (c).',
      distractorNotes:
        'B mở đầu bằng câu trả lời "Barely in time!" thiếu câu hỏi trước đó; C mở đầu bằng lời thở phào vô căn cứ; D khiến Kiên nói hai lượt liên tiếp b-c trước khi Mai trả lời.',
      vocab: [
        {
          match: 'recital',
          lemma: 'recital',
          pos: 'n',
          ipa: '/rɪˈsaɪ.təl/',
          meaning: 'buổi biểu diễn độc tấu / hòa nhạc thính phòng',
          note: 'chamber music recital',
        },
        {
          match: 'acoustics',
          lemma: 'acoustics',
          pos: 'n',
          ipa: '/əˈkuː.stɪks/',
          meaning: 'độ vang âm, chất lượng âm học của khán phòng',
          note: 'concert hall acoustics',
        },
      ],
    },
    {
      id: 'fe01-arr-14',
      order: 2,
      subType: 'dialogue-long',
      theme: 'Khởi nghiệp & Nông sản địa phương',
      difficulty: 'Thông hiểu',
      sourceTag: 'Chuẩn đề Bộ GD 2025 (Q14)',
      items: [
        {
          label: 'a',
          speaker: 'Vy',
          text: 'That sounds promising. Are you sourcing beans directly from smallholder growers, or working through regional [[wholesalers]]?',
        },
        {
          label: 'b',
          speaker: 'Vy',
          text: 'I admire that transparent approach; I can introduce you to two graphic designers who specialize in [[compostable]] packaging.',
        },
        {
          label: 'c',
          speaker: 'Tuan',
          text: 'That would be a huge help, since keeping our pouches plastic-free is the final hurdle before our soft launch next month.',
        },
        {
          label: 'd',
          speaker: 'Tuan',
          text: 'Our student cooperative is finally roasting its first batch of specialty Arabica from Lam Dong this weekend.',
        },
        {
          label: 'e',
          speaker: 'Tuan',
          text: 'Directly from twelve family farms in Cau Dat, so we can guarantee fair farm-gate prices and trace every harvest lot.',
        },
      ],
      options: ['d-e-a-b-c', 'd-a-e-b-c', 'a-d-e-b-c', 'd-a-b-e-c'],
      correctIndex: 1,
      explanation:
        'Trình tự chuẩn là d-a-e-b-c: Tuấn thông báo hợp tác xã sinh viên sắp rang mẻ cà phê đầu tiên (d) -> Vy khen hứa hẹn và hỏi nguồn hạt mua trực tiếp hay qua thương lái (a) -> Tuấn trả lời mua trực tiếp từ 12 nông hộ để đảm bảo giá công bằng và truy xuất nguồn gốc (e) -> Vy khen cách làm minh bạch ("that transparent approach") và đề nghị giới thiệu nhà thiết kế bao bì phân hủy sinh học (b) -> Tuấn cảm ơn vì bao bì không nhựa là khâu cuối trước khi ra mắt (c).',
      distractorNotes:
        'A để Tuấn nói hai lượt liên tiếp d-e và trả lời trước khi Vy hỏi; C mở đầu bằng "That sounds promising" thiếu tiền ngữ; D để Vy khen "that transparent approach" trước khi Tuấn giải thích mô hình mua trực tiếp ở câu e.',
      vocab: [
        {
          match: 'wholesalers',
          lemma: 'wholesaler',
          pos: 'n',
          ipa: '/ˈhəʊl.seɪ.lər/',
          meaning: 'nhà bán buôn, thương lái phân phối sỉ',
          note: 'regional wholesalers',
        },
        {
          match: 'compostable',
          lemma: 'compostable',
          pos: 'adj',
          ipa: '/kəmˈpɒs.tə.bəl/',
          meaning: 'có thể ủ phân hủy sinh học hoàn toàn',
          note: 'compostable packaging / pouches',
        },
      ],
    },
    {
      id: 'fe01-arr-15',
      order: 3,
      subType: 'letter',
      theme: 'Tình nguyện & Thư viện cộng đồng',
      difficulty: 'Vận dụng',
      sourceTag: 'Chuẩn đề Bộ GD 2025 (Q15)',
      opening: 'Dear Ms. Tran,',
      closing: 'Warm regards,\nLe Minh Chau',
      items: [
        {
          label: 'a',
          speaker: undefined,
          text: 'Specifically, our draft layout still struggles with harsh afternoon glare and limited cross-ventilation during peak summer months.',
        },
        {
          label: 'b',
          speaker: undefined,
          text: 'We would be deeply appreciative of any practical feedback you could share, and we remain happy to adjust the timing to fit your schedule.',
        },
        {
          label: 'c',
          speaker: undefined,
          text: 'I am writing on behalf of the Binh Minh Youth Reading Network to invite you to serve as a volunteer advisor for our upcoming neighborhood library pavilion.',
        },
        {
          label: 'd',
          speaker: undefined,
          text: 'If your calendar allows, could we arrange either a forty-five-minute site walk next Thursday afternoon or a brief online consultation?',
        },
        {
          label: 'e',
          speaker: undefined,
          text: 'Our committee was particularly inspired by the passive-cooling bamboo classrooms you recently [[unveiled]] in Hoi An, which balanced affordability with natural daylight.',
        },
      ],
      options: ['c-a-e-d-b', 'e-c-a-d-b', 'c-e-a-d-b', 'c-e-d-a-b'],
      correctIndex: 2,
      explanation:
        'Trình tự bức thư trang trọng là c-e-a-d-b: Mở đầu nêu rõ mục đích viết thư mời làm cố vấn tình nguyện (c) -> Giải thích lý do mời dựa trên dự án lớp học tre làm mát thụ động cô từng thiết kế (e) -> Chuyển sang khó khăn cụ thể của bản vẽ hiện tại về ánh nắng chói và thông gió ("Specifically...") (a) -> Đề xuất lịch khảo sát hiện trường hoặc họp trực tuyến (d) -> Kết thư bày tỏ sự cảm kích ("appreciative of") và linh hoạt thời gian (b).',
      distractorNotes:
        'A nhảy sang chi tiết kỹ thuật (a) trước khi nêu lý do liên hệ người nhận (e); B thiếu câu mở thư nêu mục đích "I am writing..."; D đặt lịch hẹn (d) trước khi trình bày vấn đề cần tư vấn (a).',
      vocab: [
        {
          match: 'unveiled',
          lemma: 'unveil',
          pos: 'v',
          ipa: '/ʌnˈveɪl/',
          meaning: 'công bố, khánh thành, ra mắt chính thức',
          note: 'unveil a new architectural project',
        },
      ],
    },
    {
      id: 'fe01-arr-16',
      order: 4,
      subType: 'paragraph',
      theme: 'Học tập suốt đời & Thói quen vi mô',
      difficulty: 'Vận dụng',
      sourceTag: 'Chuẩn đề Bộ GD 2025 (Q16)',
      items: [
        {
          label: 'a',
          speaker: undefined,
          text: 'Such bite-sized daily routines, like reading ten pages of a technical journal or reviewing five vocabulary collocations over breakfast, rarely trigger mental resistance.',
        },
        {
          label: 'b',
          speaker: undefined,
          text: 'Many adult learners abandon ambitious self-study plans within weeks because they rely on sporadic bursts of willpower rather than repeatable systems.',
        },
        {
          label: 'c',
          speaker: undefined,
          text: 'Ultimately, lifelong learning thrives not on heroic weekend marathons, but on tiny intellectual [[rituals]] sustained long after initial novelty fades.',
        },
        {
          label: 'd',
          speaker: undefined,
          text: 'Behavioral psychologists therefore advocate micro-habits: shrinking a new skill target to a fifteen-minute commitment anchored to an existing cue.',
        },
        {
          label: 'e',
          speaker: undefined,
          text: 'Over several months, these modest [[increments]] quietly compound, turning what once felt intimidating into an automatic pillar of personal growth.',
        },
      ],
      options: ['b-a-d-e-c', 'd-b-a-e-c', 'b-d-e-a-c', 'b-d-a-e-c'],
      correctIndex: 3,
      explanation:
        'Trình tự mạch lạc là b-d-a-e-c: Nêu thực trạng nhiều người học bỏ cuộc vì dựa vào ý chí nhất thời (b) -> "therefore" dẫn giải pháp thói quen vi mô 15 phút của nhà tâm lý học (d) -> "Such bite-sized daily routines" nhắc lại trực tiếp cam kết 15 phút ở câu d và cho ví dụ cụ thể (a) -> Nêu hiệu ứng tích lũy sau nhiều tháng nhờ "these modest increments" (e) -> "Ultimately" đúc kết luận điểm toàn đoạn (c).',
      distractorNotes:
        'A đặt "Such bite-sized daily routines" (a) trước khi khái niệm micro-habits xuất hiện ở câu d; B mở đầu bằng "therefore"; C nhắc "these modest increments" (e) trước khi nêu ví dụ các bước nhỏ ở câu a.',
      vocab: [
        {
          match: 'rituals',
          lemma: 'ritual',
          pos: 'n',
          ipa: '/ˈrɪtʃ.u.əl/',
          meaning: 'thói quen lặp lại đều đặn như nghi thức',
          note: 'daily intellectual rituals',
        },
        {
          match: 'increments',
          lemma: 'increment',
          pos: 'n',
          ipa: '/ˈɪŋ.krə.mənt/',
          meaning: 'mức tăng nhỏ, bước tiến tích lũy từng phần',
          note: 'modest increments compound over time',
        },
      ],
    },
    {
      id: 'fe01-arr-17',
      order: 5,
      subType: 'paragraph',
      theme: 'Du lịch chậm & Du lịch sinh thái nông thôn',
      difficulty: 'Vận dụng cao',
      sourceTag: 'Chuẩn đề Bộ GD 2025 (Q17 VDC)',
      items: [
        {
          label: 'a',
          speaker: undefined,
          text: 'To prevent such [[distortion]], several highland districts now cap seasonal visitor quotas and require lodging operators to reinvest a fixed share of profits into trail conservation.',
        },
        {
          label: 'b',
          speaker: undefined,
          text: 'By lingering in a single valley for a week rather than dashing across five provinces, guests channel spending directly into family-run homestays, local guides, and organic orchards.',
        },
        {
          label: 'c',
          speaker: undefined,
          text: 'When guided by these safeguards, slow travel moves beyond a passing leisure trend to become a durable bridge between urban curiosity and rural [[stewardship]].',
        },
        {
          label: 'd',
          speaker: undefined,
          text: 'Yet this welcome economic boost can quickly backfire if sudden popularity drives up land prices and pressures villages into staging artificial folklore for camera crews.',
        },
        {
          label: 'e',
          speaker: undefined,
          text: 'Disillusioned by crowded checklist itineraries, a growing cohort of travelers is embracing slow tourism across quiet rural communities.',
        },
      ],
      options: ['e-b-d-a-c', 'e-d-b-a-c', 'b-e-d-a-c', 'e-b-a-d-c'],
      correctIndex: 0,
      explanation:
        'Chuỗi liên kết quy chiếu cực chặt là e-b-d-a-c: Giới thiệu xu hướng du lịch chậm tại các vùng quê yên bình (e) -> Giải thích cơ chế ở lại lâu giúp dòng tiền chảy trực tiếp vào homestay và nhà vườn địa phương (b) -> "Yet this welcome economic boost" chuyển ý đối lập, chỉ ra mặt trái đẩy giá đất và sân khấu hóa văn hóa (d) -> "To prevent such distortion" nối thẳng hệ lụy biến dạng ở câu d bằng chính sách giới hạn lượng khách và tái đầu tư bảo tồn (a) -> "these safeguards" quy chiếu lại các quy định ở câu a để khép đoạn (c).',
      distractorNotes:
        'B đặt "this welcome economic boost" (d) trước khi lợi ích kinh tế được nhắc ở câu b; C mở đầu bằng cụm giải thích cụ thể thiếu câu chủ đề (e); D nhắc "such distortion" (a) trước khi mặt trái bị biến dạng được nêu ở câu d.',
      vocab: [
        {
          match: 'distortion',
          lemma: 'distortion',
          pos: 'n',
          ipa: '/dɪˈstɔː.ʃən/',
          meaning: 'sự bóp méo, biến dạng giá trị gốc',
          note: 'cultural distortion under mass tourism',
        },
        {
          match: 'stewardship',
          lemma: 'stewardship',
          pos: 'n',
          ipa: '/ˈstjuː.əd.ʃɪp/',
          meaning: 'trách nhiệm gìn giữ và quản lý bền vững',
          note: 'rural / environmental stewardship',
        },
      ],
    },
  ],

  // =========================================================================
  // PART 3: Q18-Q22 · CLAUSE CLOZE (Keys: B, C, D, B, C)
  // =========================================================================
  part3ClauseCloze: {
    id: 'fe01-clause',
    order: 101,
    title: 'Điện gió Ngoài khơi & Lưu trữ Pin Quy mô Lưới điện',
    theme: 'Năng lượng sạch & Hạ tầng điện',
    sourceTag: 'Chuẩn đề Bộ GD 2025 (Q18-Q22)',
    headline: 'HARNESSING THE GALE: OFFSHORE WIND AND GRID-SCALE STORAGE',
    recommendedMinutes: 8,
    passage:
      'As coastal nations race to [[decarbonize]] heavy industry, ocean wind farms have emerged as a cornerstone of clean power generation. Modern offshore wind turbines, towering more than two hundred meters above coastal waters, ___(1)___. Because sea breezes blow stronger and more consistently than inland gusts, a single rotation of an advanced rotor can supply an average household with electricity for an entire day.\n\nHistorically, engineers could install turbines only on shallow continental shelves using steel monopiles driven into the seabed. Today, next-generation projects are increasingly mounted on floating steel platforms, ___(2)___. Yet wind remains [[intermittent]], surging unpredictably during nocturnal squalls when factories are closed and subsiding during humid midday peaks. ___(3)___, grid-scale lithium-iron and flow batteries absorb surplus megawatts during gale-force nights and [[discharge]] them smoothly when demand climbs.\n\n___(4)___. Saltwater [[corrosion]] steadily wears down composite blades, while deep-sea transmission cables demand specialized maintenance vessels that inflate operating budgets. Furthermore, permitting delays and bottlenecks in high-voltage transformer manufacturing have forced several developers to postpone coastal [[commissioning]] dates.\n\nEven so, energy analysts note that declining battery cell costs and standardized floating hulls are rapidly narrowing the price gap with gas-fired stations. Only by pairing offshore generation with long-duration storage and upgraded coastal grids ___(5)___.',
    questions: [
      {
        number: 1,
        grammarFocus: 'Mệnh đề chính bị động & Hòa hợp chủ-vị số nhiều',
        difficulty: 'Thông hiểu',
        options: [
          'which are increasingly engineered to capture steadier marine winds than their onshore counterparts',
          'are increasingly engineered to capture steadier marine winds than their onshore counterparts',
          'increasingly engineering to capture steadier marine winds than their onshore counterparts',
          'is increasingly engineered to capture steadier marine winds than their onshore counterparts',
        ],
        correctIndex: 1,
        explanation:
          'Chủ ngữ số nhiều là "Modern offshore wind turbines", theo sau là cụm phân từ bổ nghĩa giữa hai dấu phẩy ("towering more than two hundred meters above coastal waters"), nên chỗ trống cần vị ngữ động từ chính chia số nhiều ở thể bị động: "are increasingly engineered...".',
        distractorNotes:
          'A dùng "which" khiến cả câu mất động từ chính (fragment); C là cụm V-ing vừa thiếu động từ chia thì vừa sai thể chủ động; D chia "is" sai số ít với chủ ngữ số nhiều "turbines".',
      },
      {
        number: 2,
        grammarFocus: 'Mệnh đề quan hệ sở hữu không xác định (whose)',
        difficulty: 'Vận dụng',
        options: [
          'which submerged tethers enable deployment in waters far too deep for fixed seabed foundations',
          'their submerged tethers enable deployment in waters far too deep for fixed seabed foundations',
          'whose submerged tethers enable deployment in waters far too deep for fixed seabed foundations',
          'that their submerged tethers enable deployment in waters far too deep for fixed seabed foundations',
        ],
        correctIndex: 2,
        explanation:
          'Cụm danh từ "submerged tethers" (dây neo ngầm dưới nước) thuộc sở hữu của "floating steel platforms" đứng ngay trước dấu phẩy, nên bắt buộc dùng đại từ quan hệ sở hữu "whose" để nối thành mệnh đề quan hệ không xác định.',
        distractorNotes:
          'A dùng "which" sai vì không biểu đạt sở hữu trước cụm danh từ chủ ngữ; B tạo lỗi nối hai mệnh đề độc lập chỉ bằng dấu phẩy (comma splice); D vi phạm quy tắc không dùng "that" sau dấu phẩy.',
      },
      {
        number: 3,
        grammarFocus: 'Mệnh đề phân từ bị động & Bẫy đồng chủ ngữ (Dangling Modifier)',
        difficulty: 'Vận dụng cao',
        options: [
          'Analyzing coastal weather forecasts weeks in advance',
          'They are positioned near coastal substations to stabilize voltage fluctuations',
          'Because positioning near coastal substations to stabilize voltage fluctuations',
          'Positioned near coastal substations to stabilize voltage fluctuations',
        ],
        correctIndex: 3,
        explanation:
          'Chủ ngữ của mệnh đề chính phía sau dấu phẩy là "grid-scale lithium-iron and flow batteries" (hệ thống pin quy mô lưới), khớp trực tiếp về nghĩa bị động với quá khứ phân từ "Positioned near coastal substations..." (Được đặt gần các trạm biến áp ven biển). (Chuẩn bẫy đồng chủ ngữ đề Bộ GD 2025).',
        distractorNotes:
          'A mắc bẫy lệch chủ ngữ (dangling modifier) vì kỹ sư mới phân tích dự báo thời tiết, không phải pin tự phân tích; B tạo lỗi comma splice; C dùng sai "Because + V-ing" (sau Because cần mệnh đề đầy đủ).',
      },
      {
        number: 4,
        grammarFocus: 'Câu độc lập chuyển ý tương phản (Cohesive Contrast Clause)',
        difficulty: 'Vận dụng',
        options: [
          'Despite scaling marine power and mega-batteries still entails steep engineering and financial hurdles',
          'Nevertheless, scaling marine power and mega-batteries still entails steep engineering and financial hurdles',
          'Consequently, marine power and mega-batteries have eliminated all engineering and financial hurdles',
          'Facing steep engineering and financial hurdles when scaling marine power and mega-batteries',
        ],
        correctIndex: 1,
        explanation:
          'Đoạn 2 nói về bước tiến kỹ thuật, còn các câu tiếp theo của đoạn 3 liệt kê ăn mòn nước mặn, tàu bảo trì tốn kém và chậm cấp phép. Do đó câu mở đoạn 3 phải là một câu độc lập chuyển ý tương phản bằng "Nevertheless".',
        distractorNotes:
          'A sai cấu trúc vì "Despite" chỉ đi với cụm danh từ/V-ing, không đi với mệnh đề chia thì ("entails"); C mâu thuẫn hoàn toàn về nghĩa với phần còn lại của đoạn 3; D là cụm phân từ cụt (fragment) thiếu mệnh đề chính.',
      },
      {
        number: 5,
        grammarFocus: 'Đảo ngữ nâng cao với "Only by + V-ing" (Chuẩn VDC Bộ GD)',
        difficulty: 'Vận dụng cao',
        options: [
          'power-hungry economies can retire fossil-fuel backup plants without risking blackouts',
          'retiring fossil-fuel backup plants without risking blackouts for power-hungry economies',
          'can power-hungry economies retire fossil-fuel backup plants without risking blackouts',
          'do power-hungry economies retiring fossil-fuel backup plants without risking blackouts',
        ],
        correctIndex: 2,
        explanation:
          'Khi cụm trạng ngữ giới hạn "Only by + V-ing" đặt ở đầu câu, mệnh đề chính phía sau bắt buộc phải đảo trợ động từ/động từ khuyết thiếu lên trước chủ ngữ: "can power-hungry economies retire...". (Chuẩn cấu trúc đảo ngữ VDC đề chính thức Bộ GD 2021-2023 & 2025).',
        distractorNotes:
          'A quên đảo ngữ sau "Only by"; B là cụm danh động từ thiếu chủ-vị; D sai cấu trúc ngữ pháp ("do + S + V-ing").',
      },
    ],
    vocab: [
      {
        match: 'decarbonize',
        lemma: 'decarbonize',
        pos: 'v',
        ipa: '/ˌdiːˈkɑː.bə.naɪz/',
        meaning: 'khử carbon, giảm phát thải carbon',
        note: 'decarbonize heavy industry / power grids',
      },
      {
        match: 'intermittent',
        lemma: 'intermittent',
        pos: 'adj',
        ipa: '/ˌɪn.təˈmɪt.ənt/',
        meaning: 'gián đoạn, không liên tục, lúc có lúc không',
        note: 'intermittent renewable energy',
      },
      {
        match: 'discharge',
        lemma: 'discharge',
        pos: 'v',
        ipa: '/dɪsˈtʃɑːdʒ/',
        meaning: 'xả điện, giải phóng năng lượng đã lưu trữ',
        note: 'batteries charge and discharge electricity',
      },
      {
        match: 'corrosion',
        lemma: 'corrosion',
        pos: 'n',
        ipa: '/kəˈrəʊ.ʒən/',
        meaning: 'sự ăn mòn (do muối, hóa chất)',
        note: 'saltwater corrosion of turbine blades',
      },
      {
        match: 'commissioning',
        lemma: 'commissioning',
        pos: 'n',
        ipa: '/kəˈmɪʃ.ən.ɪŋ/',
        meaning: 'giai đoạn nghiệm thu và đưa công trình vào vận hành',
        note: 'project commissioning dates',
      },
    ],
  },

  // =========================================================================
  // PART 4A: Q23-Q30 · 8-QUESTION READING (Keys: D, A, B, C, D, A, C, B)
  // =========================================================================
  part4Reading8: {
    id: 'fe01-read8',
    order: 101,
    title: 'Vi chứng chỉ, Tuyển dụng theo Kỹ năng & Vai trò mới của Đại học',
    theme: 'Giáo dục & Thị trường lao động',
    sourceTag: 'Chuẩn đề Bộ GD 2025 (Đọc hiểu 8 câu)',
    headline: 'BEYOND THE FOUR-YEAR DEGREE: MICRO-CREDENTIALS AND SKILLS-BASED HIRING',
    format: '8-q',
    recommendedMinutes: 10,
    passage:
      'For decades, a four-year bachelor\'s degree served as the default [[passport]] into professional careers. Today, rapid automation, soaring tuition fees, and shorter technology cycles are prompting both employers and learners to look closely at micro-credentials: compact, competency-based certificates that verify mastery of targeted abilities such as data visualization, cloud security, or supply-chain [[auditing]]. Unlike broad academic transcripts, these focused qualifications aim to show recruiters precisely what a candidate can perform on day one.\n\nLabor market surveys reveal an appreciable shift in corporate recruiting habits. Major technology, healthcare, and finance employers have begun removing mandatory degree thresholds from entry-level postings in favor of practical portfolio assessments and verified digital badges. Hiring managers argue that traditional diplomas frequently lag behind workplace software, leaving recent graduates underprepared for specialized tools. By evaluating self-taught applicants through [[standardized]] skill exams instead, companies widen their talent pools and allow them to demonstrate job readiness in real workplace simulations.\n\nHigher education institutions are responding rather than standing still. Today\'s accredited university micro-credentials are a far cry from the unverified weekend workshops of a decade ago, as many now undergo rigorous peer review and industry [[validation]]. {{Several leading universities now allow learners to stack industry-recognized micro-credentials over time and convert them into academic credits toward a full degree.}} This modular architecture enables mid-career professionals to [[upskill]] without quitting full-time jobs or taking on crushing debt.\n\nNevertheless, workforce researchers caution against writing off traditional universities too quickly. While short certificates excel at teaching [[perishable]] technical procedures, they rarely cultivate deep ethical reasoning, cross-disciplinary inquiry, or sustained intellectual mentorship. In an era where software tools turn [[obsolete]] within a few years, the most resilient professionals will likely pair broad foundational education with periodic micro-credentials across their working lives.',
    questions: [
      {
        number: 1,
        questionType: 'not-mentioned',
        difficulty: 'Thông hiểu',
        prompt:
          'Which of the following is NOT mentioned in paragraph 1 as a factor driving interest in micro-credentials?',
        options: [
          'rapid automation in the workplace',
          'soaring university tuition fees',
          'shorter technology cycles',
          'government bans on four-year diplomas',
        ],
        correctIndex: 3,
        evidenceParagraph: 1,
        explanation:
          'Đoạn 1 nêu ba nguyên nhân thúc đẩy sự quan tâm đến vi chứng chỉ: "rapid automation", "soaring tuition fees", và "shorter technology cycles". Việc chính phủ cấm bằng đại học bốn năm (D) hoàn toàn không được nhắc tới.',
        distractorNotes:
          'A, B và C đều xuất hiện trực tiếp trong câu thứ hai của đoạn 1 nên bị loại trong câu hỏi NOT mentioned.',
      },
      {
        number: 2,
        questionType: 'vocab-opposite',
        difficulty: 'Vận dụng',
        prompt:
          "The word 'appreciable' in paragraph 2 is OPPOSITE in meaning to ______.",
        options: ['negligible', 'appreciative', 'noticeable', 'significant'],
        correctIndex: 0,
        evidenceParagraph: 2,
        explanation:
          'Trong cụm "an appreciable shift" (một sự chuyển dịch đáng kể, rõ rệt), tính từ "appreciable" mang nghĩa đủ lớn để nhận thấy hoặc đo lường. Do đó từ trái nghĩa chính xác nhất là "negligible" (nhỏ nhặt, không đáng kể). (Chuẩn bẫy cặp từ appreciable/appreciative kinh điển Bộ GD 2021-2023).',
        distractorNotes:
          'B (appreciative: biết ơn, cảm kích) là bẫy từ gần hình thức kinh điển của Bộ GD; C (noticeable) và D (significant) lại đồng nghĩa với appreciable.',
      },
      {
        number: 3,
        questionType: 'reference',
        difficulty: 'Thông hiểu',
        prompt: "The word 'them' in paragraph 2 refers to ______.",
        options: [
          'hiring managers',
          'self-taught applicants',
          'traditional diplomas',
          'talent pools',
        ],
        correctIndex: 1,
        evidenceParagraph: 2,
        explanation:
          'Câu cuối đoạn 2 viết: "By evaluating self-taught applicants through standardized skill exams instead, companies widen their talent pools and allow them to demonstrate job readiness...". Chủ ngữ là "companies", còn tân ngữ "them" (được tạo cơ hội chứng minh mức độ sẵn sàng làm việc) quy chiếu trực tiếp về "self-taught applicants" ở đầu câu.',
        distractorNotes:
          'A (hiring managers) là phía đánh giá ở câu trước; C (traditional diplomas) và D (talent pools) là danh từ chỉ vật/tập thể không thể tự chứng minh mức độ sẵn sàng làm việc trong bài mô phỏng.',
      },
      {
        number: 4,
        questionType: 'vocab-closest',
        difficulty: 'Vận dụng cao',
        prompt:
          "The phrase 'a far cry from' in paragraph 3 could be best replaced by ______.",
        options: [
          'loudly opposed to',
          'closely modeled on',
          'completely different from',
          'directly descended from',
        ],
        correctIndex: 2,
        evidenceParagraph: 3,
        explanation:
          'Thành ngữ "a far cry from sth" mang nghĩa khác xa hoàn toàn, một trời một vực so với cái gì. Trong ngữ cảnh các vi chứng chỉ đại học được kiểm định nghiêm ngặt khác xa các buổi học cuối tuần không kiểm chứng trước kia, đáp án đúng là "completely different from". (Chuẩn thành ngữ VDC đề chính thức Bộ GD 2021-2023).',
        distractorNotes:
          'A là bẫy dịch nghĩa đen theo từ "cry" (la hét/phản đối); B và D mang nghĩa giống hoặc kế thừa trực tiếp, trái ngược ý đối chiếu của câu.',
      },
      {
        number: 5,
        questionType: 'paraphrase',
        difficulty: 'Vận dụng cao',
        prompt:
          'Which of the following best paraphrases the underlined sentence in paragraph 3?',
        options: [
          'Leading universities now prohibit students from using industry certificates toward formal degree requirements.',
          'Students must complete a traditional four-year degree before enrolling in any university micro-credential.',
          'Industry-recognized certificates have completely replaced academic credits at most major universities.',
          'A number of prominent universities now let learners accumulate industry-approved micro-credentials and count them as credits toward a complete degree.',
        ],
        correctIndex: 3,
        evidenceParagraph: 3,
        explanation:
          'Câu gạch chân ở đoạn 3 có hai ý cốt lõi: nhiều đại học hàng đầu cho phép người học tích lũy dần vi chứng chỉ được ngành công nhận ("stack industry-recognized micro-credentials over time") và quy đổi thành tín chỉ học thuật để hoàn thành bằng chính quy ("convert them into academic credits toward a full degree"). Phương án D diễn đạt lại trọn vẹn và chính xác cả hai ý.',
        distractorNotes:
          'A đảo ngược nghĩa thành cấm quy đổi; B đảo ngược trình tự thời gian; C phóng đại cực đoan thành thay thế hoàn toàn tín chỉ học thuật.',
      },
      {
        number: 6,
        questionType: 'true-not-true',
        difficulty: 'Vận dụng',
        prompt: 'Which of the following is TRUE according to the passage?',
        options: [
          'Stackable micro-credentials help working adults upgrade their skills without leaving full-time employment.',
          'Short technical certificates are superior to universities at fostering long-term ethical reasoning.',
          'Most employers have reinstated strict bachelor\'s degree requirements for all entry-level roles.',
          'Modern university micro-credentials are awarded without peer review or industry validation.',
        ],
        correctIndex: 0,
        evidenceParagraph: 3,
        explanation:
          'Câu cuối đoạn 3 khẳng định rõ cấu trúc mô-đun tích lũy tín chỉ giúp người đi làm nâng cao kỹ năng mà không cần nghỉ việc toàn thời gian hay gánh nợ học phí nặng nề ("enables mid-career professionals to upskill without quitting full-time jobs"), khớp hoàn toàn với A.',
        distractorNotes:
          'B trái với đoạn 4 (vi chứng chỉ ít bồi đắp tư duy đạo đức); C ngược với đoạn 2 (nhiều hãng lớn đang bỏ yêu cầu bằng cấp bắt buộc); D ngược với đoạn 3 (nhiều chứng chỉ nay qua bình duyệt và kiểm định nghiêm ngặt).',
      },
      {
        number: 7,
        questionType: 'detail',
        difficulty: 'Thông hiểu',
        prompt:
          'In which paragraph does the writer explain how universities are integrating short certificates into traditional degree pathways?',
        options: ['Paragraph 1', 'Paragraph 2', 'Paragraph 3', 'Paragraph 4'],
        correctIndex: 2,
        evidenceParagraph: 3,
        explanation:
          'Đoạn 3 phân tích cách các trường đại học thích nghi bằng mô hình mô-đun, cho phép người học tích lũy vi chứng chỉ được thẩm định để chuyển đổi thành tín chỉ của bằng đại học hoàn chỉnh.',
        distractorNotes:
          'Đoạn 1 định nghĩa vi chứng chỉ; đoạn 2 bàn về xu hướng tuyển dụng của doanh nghiệp; đoạn 4 nêu giới hạn của vi chứng chỉ và giá trị nền tảng của đại học.',
      },
      {
        number: 8,
        questionType: 'inference',
        difficulty: 'Vận dụng cao',
        prompt:
          'Which of the following can be inferred from paragraph 4 about the future of higher education?',
        options: [
          'Four-year universities will soon shut down as technical software grows simpler to master.',
          'Micro-credentials are more likely to complement broad university education than render it obsolete.',
          'Foundational academic degrees will only remain useful for students avoiding technology careers.',
          'Long-term intellectual mentorship can now be fully automated through short online badges.',
        ],
        correctIndex: 1,
        evidenceParagraph: 4,
        explanation:
          'Đoạn 4 cảnh báo không nên vội xóa bỏ đại học truyền thống vì chứng chỉ ngắn hạn khó thay thế tư duy đạo đức và dẫn dắt trí tuệ sâu, đồng thời kết luận người lao động vững vàng nhất sẽ kết hợp giáo dục nền tảng rộng với các vi chứng chỉ định kỳ ("pair broad foundational education with periodic micro-credentials"). Từ đó suy ra B.',
        distractorNotes:
          'A và D trái ngược trực tiếp với cảnh báo của nhà nghiên cứu ở đoạn 4; C đưa ra giới hạn vô căn cứ không có trong bài.',
      },
    ],
    vocab: [
      {
        match: 'passport',
        lemma: 'passport',
        pos: 'n',
        ipa: '/ˈpɑːs.pɔːt/',
        meaning: 'tấm giấy thông hành, điều kiện mở cửa (nghĩa bóng)',
        note: 'a passport into professional careers',
      },
      {
        match: 'auditing',
        lemma: 'audit',
        pos: 'n',
        ipa: '/ˈɔː.dɪt.ɪŋ/',
        meaning: 'công tác kiểm toán, rà soát đánh giá độc lập',
        note: 'supply-chain auditing',
      },
      {
        match: 'standardized',
        lemma: 'standardized',
        pos: 'adj',
        ipa: '/ˈstæn.də.daɪzd/',
        meaning: 'được chuẩn hóa theo tiêu chuẩn chung',
        note: 'standardized skill exams',
      },
      {
        match: 'validation',
        lemma: 'validation',
        pos: 'n',
        ipa: '/ˌvæl.ɪˈdeɪ.ʃən/',
        meaning: 'sự thẩm định, xác nhận giá trị',
        note: 'industry validation',
      },
      {
        match: 'upskill',
        lemma: 'upskill',
        pos: 'v',
        ipa: '/ˈʌp.skɪl/',
        meaning: 'nâng cấp kỹ năng nghề nghiệp',
        note: 'upskill without quitting full-time jobs',
      },
      {
        match: 'perishable',
        lemma: 'perishable',
        pos: 'adj',
        ipa: '/ˈper.ɪ.ʃə.bəl/',
        meaning: 'dễ lỗi thời, nhanh mai một (nghĩa bóng về kỹ năng)',
        note: 'perishable technical procedures',
      },
      {
        match: 'obsolete',
        lemma: 'obsolete',
        pos: 'adj',
        ipa: '/ˌɒb.səlˈiːt/',
        meaning: 'lỗi thời, không còn được sử dụng',
        note: 'turn / become obsolete',
      },
    ],
  },

  // =========================================================================
  // PART 4B: Q31-Q40 · 10-QUESTION READING (Keys: C, A, D, B, A, D, C, B, D, A)
  // =========================================================================
  part4Reading10: {
    id: 'fe01-read10',
    order: 102,
    title: 'Tái hoang dã Dòng chảy Đô thị & Quy hoạch Thành phố Sinh học',
    theme: 'Đô thị sinh học & Môi trường',
    sourceTag: 'Chuẩn đề Bộ GD 2025 (Đọc hiểu 10 câu VDC)',
    headline: 'DAYLIGHTING BURIED STREAMS: REWILDING URBAN WATERWAYS',
    format: '10-q',
    recommendedMinutes: 14,
    passage:
      '[I] Throughout the twentieth century, industrializing cities routinely encased natural creeks inside underground concrete [[culverts]] to clear land for expressways, warehouses, and parking decks. [II] Out of sight beneath layers of asphalt, these buried streams were reduced to lifeless stormwater drains that accelerated muddy runoff toward river estuaries during seasonal cloudbursts. [III] In response, a growing movement in [[biophilic]] city planning is "daylighting" forgotten waterways: peeling back concrete lids, reshaping [[meandering]] earthen banks, and reintroducing native aquatic habitats into crowded urban cores. [IV] From Zurich\'s network of reopened neighborhood brooks to Seoul\'s celebrated Cheonggyecheon corridor, restored rivers are reshaping how modern metropolises coexist with water.\n\nProponents emphasize that investments in daylighting buried streams pay dividends far beyond basic flood control. When concrete channels give way to stepped stone embankments and [[riparian]] reed beds, water slows down, sediments settle naturally, and dissolved oxygen rebounds quickly enough to welcome back kingfishers, dragonflies, and migrating trout. Open flowing water also creates shaded microclimates that lower summer street temperatures by several degrees along adjacent blocks. Just as importantly, pedestrian promenades beside living streams invite residents of all ages to walk, cycle, and socialize outdoors, giving them daily psychological relief from traffic noise and high-density confinement.\n\nEven so, unearthing a river beneath a functioning metropolis is never straightforward. Reclaiming a buried creek requires exhaustive hydrological surveys, delicate rerouting of fiber-optic ducts and sewage mains, and multi-year negotiations with commercial property owners worried about temporary road closures. Moreover, urban sociologists warn of "green gentrification": once a neglected canal is transformed into a scenic waterfront park, rising rents and luxury redevelopment can gradually price out the very working-class households that once lived beside the concrete eyesore. Without affordable housing [[safeguards]] enacted alongside ecological restoration, biophilic upgrades risk deepening social [[disparity]].\n\nConsequently, leading planners now treat urban rewilding as a civic partnership rather than a purely civil-engineering feat. {{While excavating buried streams cannot single-handedly reverse decades of industrial water pollution, pairing daylighted corridors with strict upstream wastewater controls and tenant protections delivers lasting ecological and social gains.}} Community stewardship groups increasingly monitor water clarity, remove invasive weeds, and host outdoor biology classes for nearby schools. By restoring both living ecosystems and [[equitable]] public access, daylighted waterways prove that thriving cities need not bury nature to grow.',
    questions: [
      {
        number: 1,
        questionType: 'sentence-insertion',
        difficulty: 'Vận dụng cao',
        prompt:
          'Where in paragraph 1 does the following sentence best fit?',
        insertSentence:
          'Decades later, municipal engineers recognized that this hidden piping amplified downstream flooding while depriving neighborhoods of cooling green corridors.',
        options: ['[I]', '[II]', '[III]', '[IV]'],
        correctIndex: 2,
        evidenceParagraph: 1,
        explanation:
          'Câu cần chèn nhắc lại cụm "this hidden piping" (hệ thống cống ngầm che khuất đã mô tả ở câu trước [II]) để chỉ rõ hậu quả ngập lụt hạ lưu và thiếu hành lang xanh, đồng thời tạo tiền đề nhân quả trực tiếp cho cụm chuyển tiếp "In response, a growing movement..." ngay sau vị trí [III].',
        distractorNotes:
          '[I] sai vì hệ thống cống ngầm chưa hề được giới thiệu; [II] cắt ngang mạch mô tả trạng thái bị chôn vùi của câu 1 và câu 2; [IV] đặt quá muộn sau khi phong trào "daylighting" đã được nêu ra ở câu 3.',
      },
      {
        number: 2,
        questionType: 'vocab-closest',
        difficulty: 'Vận dụng cao',
        prompt:
          "The phrase 'pay dividends' in paragraph 2 could be best replaced by ______.",
        options: [
          'yield lasting benefits',
          'incur unexpected debts',
          'require annual taxes',
          'halt commercial growth',
        ],
        correctIndex: 0,
        evidenceParagraph: 2,
        explanation:
          'Cụm thành ngữ "pay dividends" (nghĩa gốc tài chính: chia cổ tức; nghĩa bóng học thuật: mang lại lợi ích, thành quả xứng đáng về lâu dài) khớp hoàn toàn với câu tiếp theo liệt kê hàng loạt lợi ích sinh thái, vi khí hậu và tinh thần. Đáp án đúng là "yield lasting benefits". (Chuẩn câu hỏi thành ngữ VDC trong bài đọc 10 câu Bộ GD 2025).',
        distractorNotes:
          'B và C là bẫy liên tưởng nghĩa đen về tiền bạc/tài chính của từ "dividends"; D mang nghĩa tiêu cực trái ngược hoàn toàn với ngữ cảnh ủng hộ của đoạn 2.',
      },
      {
        number: 3,
        questionType: 'reference',
        difficulty: 'Thông hiểu',
        prompt: "The word 'them' in paragraph 2 refers to ______.",
        options: [
          'migrating trout',
          'shaded microclimates',
          'pedestrian promenades',
          'residents of all ages',
        ],
        correctIndex: 3,
        evidenceParagraph: 2,
        explanation:
          'Câu cuối đoạn 2 viết: "pedestrian promenades beside living streams invite residents of all ages to walk, cycle, and socialize outdoors, giving them daily psychological relief...". Đối tượng nhận được sự thư giãn tinh thần hàng ngày chính là "residents of all ages".',
        distractorNotes:
          'A (cá hồi di cư) ở câu thứ hai không liên quan đến phố đi bộ; B (vi khí hậu mát) ở câu thứ ba; C (phố đi bộ) là chủ ngữ thực hiện hành động "giving" chứ không phải đối tượng "them".',
      },
      {
        number: 4,
        questionType: 'not-mentioned',
        difficulty: 'Thông hiểu',
        prompt:
          'According to paragraph 2, which of the following is NOT mentioned as an outcome of daylighting buried streams?',
        options: [
          'the return of native birds, insects, and fish',
          'the generation of hydroelectric power for nearby homes',
          'cooler summer temperatures along nearby streets',
          'daily mental relief for urban residents using riverside paths',
        ],
        correctIndex: 1,
        evidenceParagraph: 2,
        explanation:
          'Đoạn 2 liệt kê sự trở lại của chim bói cá, chuồn chuồn và cá hồi (A), giảm nhiệt độ đường phố mùa hè (C) và thư giãn tinh thần cho cư dân đi dạo ven suối (D). Việc phát thủy điện cho hộ dân lân cận (B) hoàn toàn không được đề cập.',
        distractorNotes:
          'A, C và D đều có bằng chứng rõ ràng trong câu 2, câu 3 và câu 4 của đoạn 2.',
      },
      {
        number: 5,
        questionType: 'paragraph-summary',
        difficulty: 'Vận dụng cao',
        prompt: 'Which of the following best summarises paragraph 3?',
        options: [
          'Restoring buried urban streams involves complex infrastructure challenges and can displace lower-income residents unless housing protections are adopted.',
          'Commercial property owners have permanently blocked most urban river restoration projects due to fears over fiber-optic cable damage.',
          'Green gentrification proves that working-class communities prefer underground concrete culverts over scenic waterfront parks.',
          'Hydrological surveys are the sole obstacle preventing modern cities from reopening all buried canals within a single year.',
        ],
        correctIndex: 0,
        evidenceParagraph: 3,
        explanation:
          'Đoạn 3 nêu hai nhóm rào cản lớn: (1) kỹ thuật và đàm phán hạ tầng phức tạp (khảo sát thủy văn, di dời cáp quang/cống thải, thương lượng chủ đất) và (2) rủi ro "green gentrification" đẩy giá thuê khiến người thu nhập thấp bị gạt ra ngoài nếu thiếu chính sách bảo vệ nhà ở. Phương án A tóm gọn chính xác cả hai trục ý.',
        distractorNotes:
          'B phóng đại thành "permanently blocked most projects"; C xuyên tạc mong muốn của cư dân lao động; D thu hẹp sai thành "the sole obstacle".',
      },
      {
        number: 6,
        questionType: 'vocab-opposite',
        difficulty: 'Vận dụng',
        prompt:
          "The word 'exhaustive' in paragraph 3 is OPPOSITE in meaning to ______.",
        options: ['exhausted', 'thorough', 'comprehensive', 'superficial'],
        correctIndex: 3,
        evidenceParagraph: 3,
        explanation:
          'Trong cụm "exhaustive hydrological surveys" (các cuộc khảo sát thủy văn toàn diện, thấu đáo), tính từ "exhaustive" mang nghĩa kỹ lưỡng, bao quát mọi khía cạnh. Từ trái nghĩa chính xác nhất là "superficial" (hời hợt, qua loa trên bề mặt). (Chuẩn bẫy cặp từ exhaustive/exhausted kinh điển Bộ GD 2023).',
        distractorNotes:
          'A (exhausted: kiệt sức) là bẫy từ dễ nhầm lẫn kinh điển của Bộ GD 2023; B (thorough) và C (comprehensive) lại đồng nghĩa với exhaustive.',
      },
      {
        number: 7,
        questionType: 'true-not-true',
        difficulty: 'Vận dụng',
        prompt: 'Which of the following is TRUE according to the passage?',
        options: [
          'Twentieth-century concrete culverts improved dissolved oxygen levels and attracted migrating fish.',
          'Daylighting projects require no changes to buried sewage mains or commercial traffic routes.',
          'Local volunteer groups help sustain restored waterways through monitoring, maintenance, and school outreach.',
          'Cheonggyecheon and Zurich\'s brooks were abandoned after luxury housing drove away all local visitors.',
        ],
        correctIndex: 2,
        evidenceParagraph: 4,
        explanation:
          'Đoạn 4 nêu rõ: "Community stewardship groups increasingly monitor water clarity, remove invasive weeds, and host outdoor biology classes for nearby schools", trùng khớp hoàn toàn với phương án C.',
        distractorNotes:
          'A trái với đoạn 1 và 2 (cống bê tông biến suối thành mương vô hồn); B ngược với đoạn 3 (phải di dời cống thải, cáp quang và đóng đường tạm thời); D bịa đặt thông tin không có trong bài.',
      },
      {
        number: 8,
        questionType: 'paraphrase',
        difficulty: 'Vận dụng cao',
        prompt:
          'Which of the following best paraphrases the underlined sentence in paragraph 4?',
        options: [
          'Excavating buried streams is unnecessary once upstream factories obey strict wastewater laws.',
          'Although uncovering buried streams alone cannot undo long-standing industrial pollution, combining it with upstream pollution controls and housing safeguards yields enduring ecological and community benefits.',
          'Because daylighted rivers completely eliminate decades of industrial waste, cities no longer need tenant protections along waterfront parks.',
          'Upstream wastewater controls and tenant protections are far less effective than simply digging up underground concrete canals.',
        ],
        correctIndex: 1,
        evidenceParagraph: 4,
        explanation:
          'Câu gạch chân ở đoạn 4 gồm mệnh đề nhượng bộ ("cannot single-handedly reverse decades of industrial water pollution") kết hợp mệnh đề chính nêu giải pháp đồng bộ ("pairing daylighted corridors with strict upstream wastewater controls and tenant protections delivers lasting ecological and social gains"). Phương án B bảo toàn trọn vẹn quan hệ logic và đủ cả ba yếu tố.',
        distractorNotes:
          'A bác bỏ sai vai trò của việc khơi dòng chảy; C đảo ngược thành tự nó xóa sạch ô nhiễm và bỏ bảo vệ người thuê nhà; D đặt sai quan hệ so sánh.',
      },
      {
        number: 9,
        questionType: 'inference',
        difficulty: 'Vận dụng cao',
        prompt: 'Which of the following can be inferred from the passage?',
        options: [
          'Cities in cold climates cannot benefit ecologically from reopening underground creeks.',
          'Underground concrete piping remains cheaper to maintain than living reed beds during extreme cloudbursts.',
          'Schools located near daylighted rivers generally oppose allowing students to study outdoor biology.',
          'Ecological restoration in dense cities can unintentionally worsen inequality if urban planners overlook housing affordability.',
        ],
        correctIndex: 3,
        evidenceParagraph: 3,
        explanation:
          'Từ phân tích về "green gentrification" ở đoạn 3 (giá thuê tăng đẩy hộ lao động ra khỏi khu vực ven kênh sau khi cải tạo) và yêu cầu "tenant protections" ở đoạn 4, có thể suy ra trực tiếp rằng phục hồi sinh thái đô thị có thể vô tình làm trầm trọng bất bình đẳng nếu bỏ qua bài toán nhà ở vừa túi tiền.',
        distractorNotes:
          'A sai vì bài có nêu ví dụ Zurich thành công; B ngược với đoạn 1 (cống ngầm làm tăng ngập hạ lưu); C ngược hoàn toàn với đoạn 4.',
      },
      {
        number: 10,
        questionType: 'passage-summary',
        difficulty: 'Vận dụng cao',
        prompt: 'Which of the following best summarises the passage?',
        options: [
          'Cities are uncovering buried urban streams to curb flooding and revive ecosystems, though lasting success demands tackling infrastructure hurdles, preventing green gentrification, and pairing engineering with community and policy measures.',
          'Twentieth-century expressways destroyed all urban rivers permanently, leaving modern planners unable to restore native wildlife inside crowded metropolises.',
          'While daylighted streams create attractive parks for luxury real-estate developers, they fail to lower summer street temperatures or improve water quality.',
          'Community biology classes and volunteer weed removal are sufficient on their own to reverse decades of industrial river pollution in major cities.',
        ],
        correctIndex: 0,
        evidenceParagraph: 1,
        explanation:
          'Toàn bài triển khai mạch 4 đoạn cân đối: (1) lịch sử chôn lấp dòng chảy và trào lưu "daylighting"; (2) lợi ích sinh thái, vi khí hậu và sức khỏe tinh thần; (3) thách thức hạ tầng và rủi ro "green gentrification"; (4) cách tiếp cận tổng thể kết hợp kiểm soát nguồn thải, bảo vệ người thuê nhà và cộng đồng cùng quản lý. Đáp án A bao quát trọn vẹn toàn bài.',
        distractorNotes:
          'B sai thực tế ở "destroyed permanently / unable to restore"; C phủ định sai các lợi ích đã khẳng định ở đoạn 2; D phóng đại sai vai trò đơn lẻ của nhóm tình nguyện.',
      },
    ],
    vocab: [
      {
        match: 'culverts',
        lemma: 'culvert',
        pos: 'n',
        ipa: '/ˈkʌl.vət/',
        meaning: 'cống hộp, ống cống ngầm dẫn nước dưới mặt đường',
        note: 'underground concrete culverts',
      },
      {
        match: 'biophilic',
        lemma: 'biophilic',
        pos: 'adj',
        ipa: '/ˌbaɪ.əʊˈfɪl.ɪk/',
        meaning: 'ưa sinh học, gắn kết kiến trúc đô thị với thiên nhiên',
        note: 'biophilic city planning / design',
      },
      {
        match: 'meandering',
        lemma: 'meandering',
        pos: 'adj',
        ipa: '/miˈæn.dər.ɪŋ/',
        meaning: 'uốn lượn tự nhiên quanh co (dòng sông, bờ suối)',
        note: 'meandering earthen banks / streams',
      },
      {
        match: 'riparian',
        lemma: 'riparian',
        pos: 'adj',
        ipa: '/raɪˈpeə.ri.ən/',
        meaning: 'thuộc vùng ven sông, ven suối',
        note: 'riparian reed beds / buffer zones',
      },
      {
        match: 'safeguards',
        lemma: 'safeguard',
        pos: 'n',
        ipa: '/ˈseɪf.ɡɑːd/',
        meaning: 'biện pháp bảo vệ, cơ chế phòng ngừa rủi ro',
        note: 'affordable housing safeguards',
      },
      {
        match: 'disparity',
        lemma: 'disparity',
        pos: 'n',
        ipa: '/dɪˈspær.ə.ti/',
        meaning: 'sự chênh lệch, bất bình đẳng rõ rệt',
        note: 'deepen social disparity',
      },
      {
        match: 'equitable',
        lemma: 'equitable',
        pos: 'adj',
        ipa: '/ˈek.wɪ.tə.bəl/',
        meaning: 'công bằng, bình đẳng tiếp cận',
        note: 'equitable public access',
      },
    ],
  },
};
