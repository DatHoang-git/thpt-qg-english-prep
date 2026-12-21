import type { ArrangementQuestion, ClauseClozeTest } from '../types/quiz';

/**
 * Official THPT QG 2025-2026 Part 2: Utterance / Letter / Paragraph Arrangement (Q13-Q17).
 * 20 questions: 4 dialogue-short, 4 dialogue-long, 4 letter, 8 paragraph.
 * Key distribution: 5A, 5B, 5C, 5D.
 */
export const ARRANGEMENT_QUESTIONS: ArrangementQuestion[] = [
  // =========================================================================
  // 1-4: SHORT DIALOGUES (3 turns: a, b, c)
  // =========================================================================
  {
    id: 'arr-01',
    order: 1,
    subType: 'dialogue-short',
    theme: 'Học tập & Nghiên cứu',
    difficulty: 'Thông hiểu',
    sourceTag: 'Form Đề minh họa Bộ GD 2025',
    items: [
      {
        label: 'a',
        speaker: 'Nam',
        text: 'I did, but the data from last quarter turned out to be [[inconsistent]], so I have to recheck the appendix tonight.',
      },
      {
        label: 'b',
        speaker: 'Linh',
        text: 'Let me know if you need an extra pair of eyes to [[verify]] those figures before tomorrow morning.',
      },
      {
        label: 'c',
        speaker: 'Linh',
        text: 'Have you wrapped up the final draft of our climate policy presentation yet?',
      },
    ],
    options: ['a-c-b', 'c-a-b', 'c-b-a', 'b-c-a'],
    correctIndex: 1,
    explanation:
      'Trình tự logic là c-a-b: Linh hỏi tiến độ bản thảo (c) -> Nam xác nhận đã làm ("I did, but...") nhưng số liệu thiếu nhất quán cần kiểm tra lại (a) -> Linh đề nghị giúp kiểm chứng "those figures" nhắc lại số liệu ở câu a (b).',
    distractorNotes:
      'A và D sai vì "I did" và "those figures" đều là yếu tố quy chiếu chưa có tiền ngữ; C khiến Linh nói hai lượt liên tiếp và nhắc đến "those figures" trước khi Nam đề cập đến dữ liệu.',
    vocab: [
      {
        match: 'inconsistent',
        lemma: 'inconsistent',
        pos: 'adj',
        ipa: '/ˌɪn.kənˈsɪs.tənt/',
        meaning: 'thiếu nhất quán, mâu thuẫn',
        note: 'inconsistent data / findings',
      },
      {
        match: 'verify',
        lemma: 'verify',
        pos: 'v',
        ipa: '/ˈver.ɪ.faɪ/',
        meaning: 'kiểm chứng, xác minh',
        note: 'verify figures / claims',
      },
    ],
  },
  {
    id: 'arr-02',
    order: 2,
    subType: 'dialogue-short',
    theme: 'Giao thông & Đời sống',
    difficulty: 'Thông hiểu',
    sourceTag: 'Form THPT QG 2025',
    items: [
      {
        label: 'a',
        speaker: 'Minh',
        text: 'That makes sense; taking the elevated rail will probably save us from getting stuck in [[gridlock]].',
      },
      {
        label: 'b',
        speaker: 'Minh',
        text: 'Should we book a ride-hailing car to the exhibition hall, or would public transit be faster at this hour?',
      },
      {
        label: 'c',
        speaker: 'An',
        text: 'I would [[opt]] for the metro line because roadworks along the ring road have been delaying traffic all afternoon.',
      },
    ],
    options: ['b-a-c', 'c-b-a', 'a-c-b', 'b-c-a'],
    correctIndex: 3,
    explanation:
      'Trình tự chuẩn là b-c-a: Minh nêu câu hỏi lựa chọn giữa xe công nghệ và giao thông công cộng (b) -> An chọn tuyến metro kèm lý do sửa đường (c) -> Minh đồng tình ("That makes sense") và nhắc lại "the elevated rail" khớp với "the metro line" (a).',
    distractorNotes:
      'A sai vì Minh tự đồng tình với ý kiến An chưa nói; B và C đều mở đầu bằng lượt phản hồi thiếu câu hỏi gợi mở ban đầu.',
    vocab: [
      {
        match: 'gridlock',
        lemma: 'gridlock',
        pos: 'n',
        ipa: '/ˈɡrɪd.lɒk/',
        meaning: 'tình trạng kẹt xe nghiêm trọng, tắc nghẽn hoàn toàn',
        note: 'stuck in traffic gridlock',
      },
      {
        match: 'opt',
        lemma: 'opt',
        pos: 'v',
        ipa: '/ɒpt/',
        meaning: 'chọn lựa',
        note: 'opt for sth',
      },
    ],
  },
  {
    id: 'arr-03',
    order: 3,
    subType: 'dialogue-short',
    theme: 'Công việc & Kỹ năng',
    difficulty: 'Vận dụng',
    sourceTag: 'Form Sở Hà Nội 2026',
    items: [
      {
        label: 'a',
        speaker: 'Khanh',
        text: 'Honestly, I felt a bit [[overwhelmed]] at first, yet breaking the workflow into smaller milestones made it manageable.',
      },
      {
        label: 'b',
        speaker: 'Huy',
        text: 'Now that you have completed your first month as project coordinator, how are you finding the extra responsibility?',
      },
      {
        label: 'c',
        speaker: 'Huy',
        text: 'That is a [[pragmatic]] strategy, and it clearly paid off judging by how smoothly the client review went.',
      },
    ],
    options: ['b-a-c', 'b-c-a', 'a-b-c', 'c-a-b'],
    correctIndex: 0,
    explanation:
      'Trình tự logic là b-a-c: Huy hỏi cảm nhận sau tháng đầu đảm nhận vai trò điều phối (b) -> Khanh chia sẻ từng bị quá tải nhưng đã chia nhỏ mốc công việc (a) -> Huy khen chiến lược đó ("That is a pragmatic strategy") đã phát huy hiệu quả (c).',
    distractorNotes:
      'B sai vì "That is a pragmatic strategy" phải đứng sau khi Khanh nêu cách chia nhỏ quy trình; C và D sai vì mở đầu bằng câu trả lời hoặc lời khen không có ngữ cảnh.',
    vocab: [
      {
        match: 'overwhelmed',
        lemma: 'overwhelmed',
        pos: 'adj',
        ipa: '/ˌəʊ.vəˈwelmd/',
        meaning: 'choáng ngợp, quá tải',
        note: 'feel overwhelmed by workload',
      },
      {
        match: 'pragmatic',
        lemma: 'pragmatic',
        pos: 'adj',
        ipa: '/præɡˈmæt.ɪk/',
        meaning: 'thực tế, thiết thực',
        note: 'a pragmatic strategy / approach',
      },
    ],
  },
  {
    id: 'arr-04',
    order: 4,
    subType: 'dialogue-short',
    theme: 'Sức khỏe & Lối sống',
    difficulty: 'Vận dụng',
    sourceTag: 'Form Sở Nghệ An 2025',
    items: [
      {
        label: 'a',
        speaker: 'Mai',
        text: 'Have you noticed how [[lethargic]] everyone feels after lunch since the canteen stopped serving lighter grain bowls?',
      },
      {
        label: 'b',
        speaker: 'Mai',
        text: 'Count me in; a short [[brisk]] walk should definitely sharpen our focus for the afternoon lab.',
      },
      {
        label: 'c',
        speaker: 'Tuan',
        text: 'Definitely, which is why I started bringing homemade salads and walking around the courtyard for fifteen minutes.',
      },
    ],
    options: ['c-a-b', 'a-b-c', 'a-c-b', 'b-c-a'],
    correctIndex: 2,
    explanation:
      'Trình tự đúng là a-c-b: Mai nêu nhận xét về cảm giác uể oải sau bữa trưa (a) -> Tuấn đồng tình ("Definitely") và kể thói quen mang salad cùng đi bộ 15 phút (c) -> Mai hưởng ứng tham gia đi bộ nhanh ("Count me in; a short brisk walk") (b).',
    distractorNotes:
      'A và D sai vì mở đầu bằng lời hưởng ứng ("Definitely", "Count me in"); B sai vì Mai nhắc đến việc đi bộ trước khi Tuấn đề cập đến hoạt động này.',
    vocab: [
      {
        match: 'lethargic',
        lemma: 'lethargic',
        pos: 'adj',
        ipa: '/ləˈθɑː.dʒɪk/',
        meaning: 'uể oải, lờ đờ thiếu năng lượng',
        note: 'feel lethargic after lunch',
      },
      {
        match: 'brisk',
        lemma: 'brisk',
        pos: 'adj',
        ipa: '/brɪsk/',
        meaning: 'nhanh nhẹn, hoạt bát',
        note: 'collocation: a brisk walk',
      },
    ],
  },

  // =========================================================================
  // 5-8: LONG DIALOGUES (5 turns: a, b, c, d, e)
  // =========================================================================
  {
    id: 'arr-05',
    order: 5,
    subType: 'dialogue-long',
    theme: 'Giáo dục & Hướng nghiệp',
    difficulty: 'Vận dụng',
    sourceTag: 'Form Sở Hà Nội 2026',
    items: [
      {
        label: 'a',
        speaker: 'Duc',
        text: 'I am torn between environmental engineering and data analytics, so I still feel rather [[indecisive]].',
      },
      {
        label: 'b',
        speaker: 'Duc',
        text: 'I had not realized joint tracks existed; do graduates from those programs find strong career prospects?',
      },
      {
        label: 'c',
        speaker: 'Vy',
        text: 'With the university application deadline approaching, have you settled on a major yet?',
      },
      {
        label: 'd',
        speaker: 'Vy',
        text: 'Absolutely, and my cousin actually works in that [[niche]], so I can connect you two for an informational chat.',
      },
      {
        label: 'e',
        speaker: 'Vy',
        text: 'Why treat them as mutually [[exclusive]] when several universities now combine climate science with predictive modeling?',
      },
    ],
    options: ['c-b-e-a-d', 'a-e-b-d-c', 'c-a-e-b-d', 'c-a-d-b-e'],
    correctIndex: 2,
    explanation:
      'Mạch hội thoại chuẩn luân phiên Vy-Duc là c-a-e-b-d: Vy hỏi Đức đã chọn ngành chưa (c) -> Đức băn khoăn giữa kỹ thuật môi trường và phân tích dữ liệu (a) -> Vy gợi ý chương trình kết hợp hai lĩnh vực (e) -> Đức ngạc nhiên về "joint tracks" và hỏi triển vọng nghề nghiệp (b) -> Vy khẳng định ("Absolutely") và đề nghị kết nối với người chị họ làm trong lĩnh vực đó (d).',
    distractorNotes:
      'A đặt câu b hỏi về "joint tracks" trước khi Vy đề cập ở câu e; B đặt câu mở đầu (c) ở cuối; D nối a-d khiến "that niche" và "Absolutely" mất điểm quy chiếu.',
    vocab: [
      {
        match: 'indecisive',
        lemma: 'indecisive',
        pos: 'adj',
        ipa: '/ˌɪn.dɪˈsaɪ.sɪv/',
        meaning: 'thiếu quyết đoán, do dự',
        note: 'feel indecisive about a major',
      },
      {
        match: 'exclusive',
        lemma: 'exclusive',
        pos: 'adj',
        ipa: '/ɪkˈskluː.sɪv/',
        meaning: 'loại trừ lẫn nhau, riêng biệt',
        note: 'collocation: mutually exclusive',
      },
      {
        match: 'niche',
        lemma: 'niche',
        pos: 'n',
        ipa: '/niːʃ/',
        meaning: 'lĩnh vực chuyên biệt, thị trường ngách',
        note: 'work in a specialized niche',
      },
    ],
  },
  {
    id: 'arr-06',
    order: 6,
    subType: 'dialogue-long',
    theme: 'Công nghệ & Đời sống',
    difficulty: 'Vận dụng',
    sourceTag: 'Form Đề minh họa Bộ GD 2025',
    items: [
      {
        label: 'a',
        speaker: 'Lan',
        text: 'That sounds brilliant, although are you not worried an automated tool might [[misclassify]] older scanned documents?',
      },
      {
        label: 'b',
        speaker: 'Lan',
        text: 'You look unusually relaxed today. Did you finally finish auditing the school\'s digital archive?',
      },
      {
        label: 'c',
        speaker: 'Lan',
        text: 'What a [[prudent]] safeguard. You should definitely share that workflow with the rest of the editorial club.',
      },
      {
        label: 'd',
        speaker: 'Khoa',
        text: 'Better yet, I wrote a short script to [[automate]] the file tagging, which cut four hours off the workload.',
      },
      {
        label: 'e',
        speaker: 'Khoa',
        text: 'I thought of that, so I built in a confidence threshold that flags ambiguous files for manual review.',
      },
    ],
    options: ['b-d-a-e-c', 'b-e-a-d-c', 'd-a-e-b-c', 'b-d-c-e-a'],
    correctIndex: 0,
    explanation:
      'Mạch hội thoại chuẩn là b-d-a-e-c: Lan hỏi Khoa đã kiểm tra xong kho lưu trữ số chưa (b) -> Khoa khoe viết script tự động gắn thẻ (d) -> Lan nêu băn khoăn về lỗi phân loại sai tài liệu scan cũ (a) -> Khoa trấn an ("I thought of that") nhờ ngưỡng tin cậy gắn cờ kiểm tra thủ công (e) -> Lan khen biện pháp phòng ngừa thận trọng đó ("What a prudent safeguard") (c).',
    distractorNotes:
      'B nối b-e khiến "I thought of that" không có băn khoăn phía trước; C mở đầu bằng "Better yet"; D khen "safeguard" ở câu c trước khi Khoa giải thích giải pháp ở câu e.',
    vocab: [
      {
        match: 'automate',
        lemma: 'automate',
        pos: 'v',
        ipa: '/ˈɔː.tə.meɪt/',
        meaning: 'tự động hóa',
        note: 'automate repetitive tasks',
      },
      {
        match: 'misclassify',
        lemma: 'misclassify',
        pos: 'v',
        ipa: '/ˌmɪsˈklæs.ɪ.faɪ/',
        meaning: 'phân loại sai',
        note: 'misclassify scanned documents',
      },
      {
        match: 'prudent',
        lemma: 'prudent',
        pos: 'adj',
        ipa: '/ˈpruː.dənt/',
        meaning: 'thận trọng, khôn ngoan',
        note: 'a prudent safeguard / measure',
      },
    ],
  },
  {
    id: 'arr-07',
    order: 7,
    subType: 'dialogue-long',
    theme: 'Môi trường & Cộng đồng',
    difficulty: 'Vận dụng',
    sourceTag: 'Form Sở Hải Phòng 2025',
    items: [
      {
        label: 'a',
        speaker: 'Trang',
        text: 'True, which is why our neighborhood group is drafting a petition with cost estimates and drainage maps before Friday\'s [[hearing]].',
      },
      {
        label: 'b',
        speaker: 'Trang',
        text: 'Yes, and quite a few residents are upset because that space could serve as a [[permeable]] pocket park to reduce flooding.',
      },
      {
        label: 'c',
        speaker: 'Phong',
        text: 'Count me in to help [[compile]] the survey responses from nearby households this evening.',
      },
      {
        label: 'd',
        speaker: 'Phong',
        text: 'Did you hear that the ward committee plans to convert the vacant lot near the river into a parking deck?',
      },
      {
        label: 'e',
        speaker: 'Phong',
        text: 'I completely agree, yet opposing a proposal without a concrete alternative rarely sways local planners.',
      },
    ],
    options: ['d-a-e-b-c', 'b-e-a-c-d', 'd-b-c-a-e', 'd-b-e-a-c'],
    correctIndex: 3,
    explanation:
      'Trình tự mạch lạc là d-b-e-a-c: Phong mở đầu bằng câu hỏi tin bãi đất trống sắp thành nhà để xe (d) -> Trang xác nhận ("Yes") và nêu mong muốn làm công viên thấm nước chống ngập (b) -> Phong đồng tình nhưng nhắc cần phương án thay thế cụ thể (e) -> Trang tán thành ("True") và cho biết nhóm dân cư đang soạn kiến nghị kèm bản đồ thoát nước (a) -> Phong xung phong giúp tổng hợp khảo sát (c).',
    distractorNotes:
      'A nối d-a làm câu trả lời "True" không khớp câu hỏi "Did you hear..."; B bắt đầu bằng "Yes"; C đặt câu c trước khi Trang nhắc tới việc chuẩn bị kiến nghị và số liệu.',
    vocab: [
      {
        match: 'permeable',
        lemma: 'permeable',
        pos: 'adj',
        ipa: '/ˈpɜː.mi.ə.bəl/',
        meaning: 'có tính thấm nước',
        note: 'permeable pavement / pocket park',
      },
      {
        match: 'hearing',
        lemma: 'hearing',
        pos: 'n',
        ipa: '/ˈhɪə.rɪŋ/',
        meaning: 'phiên điều trần, buổi lấy ý kiến công khai',
        note: 'public hearing',
      },
      {
        match: 'compile',
        lemma: 'compile',
        pos: 'v',
        ipa: '/kəmˈpaɪl/',
        meaning: 'biên soạn, tổng hợp dữ liệu',
        note: 'compile survey responses',
      },
    ],
  },
  {
    id: 'arr-08',
    order: 8,
    subType: 'dialogue-long',
    theme: 'Văn hóa & Du lịch',
    difficulty: 'Vận dụng',
    sourceTag: 'Form Sở Nam Định 2026',
    items: [
      {
        label: 'a',
        speaker: 'Thao',
        text: 'Is it easy to reach on my own, or does the village lack reliable transport connections from the city center?',
      },
      {
        label: 'b',
        speaker: 'Thao',
        text: 'That sounds far more [[authentic]] than a rushed checklist tour; I will build an entire morning around it.',
      },
      {
        label: 'c',
        speaker: 'Hung',
        text: 'In that case, you should visit the Phuoc Tich pottery village early in the morning before tour buses arrive.',
      },
      {
        label: 'd',
        speaker: 'Hung',
        text: 'Hiring a local driver or cycling along the rural [[corridor]] is straightforward, and artisans welcome visitors who observe [[unhurried]] demonstrations.',
      },
      {
        label: 'e',
        speaker: 'Thao',
        text: 'I am planning a three-day trip to Hue next month, and I would love to avoid overly commercialized stops.',
      },
    ],
    options: ['e-a-c-d-b', 'e-c-a-d-b', 'c-a-d-b-e', 'e-c-d-a-b'],
    correctIndex: 1,
    explanation:
      'Trình tự hợp lý là e-c-a-d-b: Thảo chia sẻ kế hoạch đi Huế muốn tránh điểm quá thương mại hóa (e) -> Hùng gợi ý làng gốm Phước Tích ("In that case...") (c) -> Thảo hỏi cách di chuyển tới "the village" (a) -> Hùng hướng dẫn thuê xe/đạp xe và xem nghệ nhân trình diễn thong thả (d) -> Thảo chốt kế hoạch vì trải nghiệm chân thực hơn tour chạy sô (b).',
    distractorNotes:
      'A hỏi về "the village" ở câu a trước khi Hùng nhắc tên làng Phước Tích ở câu c; C mở đầu bằng "In that case"; D để Hùng nói hai lượt liên tiếp c-d và giải đáp đi lại trước khi Thảo hỏi.',
    vocab: [
      {
        match: 'corridor',
        lemma: 'corridor',
        pos: 'n',
        ipa: '/ˈkɒr.ɪ.dɔːr/',
        meaning: 'hành lang, tuyến đường nối liền',
        note: 'rural / transport corridor',
      },
      {
        match: 'unhurried',
        lemma: 'unhurried',
        pos: 'adj',
        ipa: '/ʌnˈhʌr.id/',
        meaning: 'thong thả, không vội vã',
        note: 'unhurried pace / demonstration',
      },
      {
        match: 'authentic',
        lemma: 'authentic',
        pos: 'adj',
        ipa: '/ɔːˈθen.tɪk/',
        meaning: 'chân thực, nguyên bản',
        note: 'authentic cultural experience',
      },
    ],
  },

  // =========================================================================
  // 9-12: FORMAL / SEMI-FORMAL LETTERS & EMAILS (5 sentences: a, b, c, d, e)
  // =========================================================================
  {
    id: 'arr-09',
    order: 9,
    subType: 'letter',
    theme: 'Dịch vụ & Khiếu nại',
    difficulty: 'Vận dụng',
    sourceTag: 'Form THPT QG 2025',
    opening: 'Dear Customer Support Team,',
    closing: 'Yours faithfully,\nNguyen Hoang Nam',
    items: [
      {
        label: 'a',
        speaker: undefined,
        text: 'Although the device functioned smoothly during the first week, the left earpiece began emitting static whenever Bluetooth mode is activated.',
      },
      {
        label: 'b',
        speaker: undefined,
        text: 'Because the product remains well within its twelve-month [[warranty]], I would like to request either a brand-new replacement or a full refund.',
      },
      {
        label: 'c',
        speaker: undefined,
        text: 'I am writing to report a recurring defect in the noise-canceling headphones I purchased from your online store on March 4.',
      },
      {
        label: 'd',
        speaker: undefined,
        text: 'I have attached the digital invoice and a short audio clip documenting the fault, and I look forward to your prompt [[resolution]].',
      },
      {
        label: 'e',
        speaker: undefined,
        text: 'Following your troubleshooting guide, I reset the firmware and paired the headset with three separate devices, yet the [[distortion]] persisted.',
      },
    ],
    options: ['c-a-e-b-d', 'c-e-a-b-d', 'a-c-e-b-d', 'c-a-b-e-d'],
    correctIndex: 0,
    explanation:
      'Bố cục thư khiếu nại chuẩn là c-a-e-b-d: Nêu mục đích viết thư báo lỗi tai nghe (c) -> mô tả triệu chứng nhiễu âm sau tuần đầu (a) -> nêu các bước tự khắc phục nhưng "the distortion persisted" (e) -> yêu cầu đổi mới hoặc hoàn tiền theo bảo hành (b) -> đính kèm hóa đơn, bằng chứng và lời kết mong phản hồi sớm (d).',
    distractorNotes:
      'B đặt câu e ("the distortion persisted") trước khi mô tả lỗi nhiễu âm ở câu a; C mở đầu bằng "the device" khi chưa nêu tên sản phẩm; D tách phần bằng chứng khắc phục ra sau yêu cầu hoàn tiền làm đứt mạch lập luận.',
    vocab: [
      {
        match: 'distortion',
        lemma: 'distortion',
        pos: 'n',
        ipa: '/dɪˈstɔː.ʃən/',
        meaning: 'sự méo tiếng, nhiễu âm',
        note: 'audio / signal distortion',
      },
      {
        match: 'warranty',
        lemma: 'warranty',
        pos: 'n',
        ipa: '/ˈwɒr.ən.ti/',
        meaning: 'chế độ bảo hành',
        note: 'within / under warranty',
      },
      {
        match: 'resolution',
        lemma: 'resolution',
        pos: 'n',
        ipa: '/ˌrez.əˈluː.ʃən/',
        meaning: 'hướng giải quyết, sự xử lý dứt điểm',
        note: 'prompt resolution of a complaint',
      },
    ],
  },
  {
    id: 'arr-10',
    order: 10,
    subType: 'letter',
    theme: 'Học bổng & Hợp tác học thuật',
    difficulty: 'Vận dụng',
    sourceTag: 'Form Sở Hà Nội 2026',
    opening: 'Dear Admissions Committee,',
    closing: 'Sincerely,\nLe Thu Ha',
    items: [
      {
        label: 'a',
        text: 'Deploying those prototypes taught me how to balance technical [[feasibility]] with community feedback when budgets and power grids are constrained.',
      },
      {
        label: 'b',
        text: 'I am writing to formally express my interest in the Southeast Asia Youth Innovation Fellowship scheduled for this August.',
      },
      {
        label: 'c',
        text: 'Please find my academic transcript, project portfolio, and two reference letters enclosed for your [[consideration]].',
      },
      {
        label: 'd',
        text: 'Over the past two years, I have led a student engineering team that designed low-cost solar water filters for flood-prone communes in Quang Binh.',
      },
      {
        label: 'e',
        text: 'Through your fellowship\'s mentorship labs, I hope to refine our filtration membranes and [[collaborate]] with peers addressing similar rural infrastructure gaps.',
      },
    ],
    options: ['b-a-d-e-c', 'd-b-a-e-c', 'b-d-a-e-c', 'b-d-e-a-c'],
    correctIndex: 2,
    explanation:
      'Bố cục thư xin học bổng chuẩn là b-d-a-e-c: Nêu rõ mục đích ứng tuyển chương trình học bổng (b) -> trình bày kinh nghiệm thực tế thiết kế máy lọc nước năng lượng mặt trời (d) -> rút ra bài học từ việc triển khai "those prototypes" (a) -> kết nối mục tiêu tương lai với phòng lab cố vấn của học bổng (e) -> liệt kê hồ sơ đính kèm để kết thư (c).',
    distractorNotes:
      'A dùng "those prototypes" trước khi giới thiệu thiết bị lọc nước ở câu d; B bỏ qua câu mở đầu nêu mục đích viết thư; D chen mục tiêu tương lai (e) vào giữa dự án quá khứ (d) và bài học trực tiếp từ nguyên mẫu đó (a).',
    vocab: [
      {
        match: 'feasibility',
        lemma: 'feasibility',
        pos: 'n',
        ipa: '/ˌfiː.zəˈbɪl.ə.ti/',
        meaning: 'tính khả thi',
        note: 'technical / economic feasibility',
      },
      {
        match: 'collaborate',
        lemma: 'collaborate',
        pos: 'v',
        ipa: '/kəˈlæb.ə.reɪt/',
        meaning: 'cộng tác, hợp tác',
        note: 'collaborate with peers on a project',
      },
      {
        match: 'consideration',
        lemma: 'consideration',
        pos: 'n',
        ipa: '/kənˌsɪd.əˈreɪ.ʃən/',
        meaning: 'sự xem xét, cân nhắc',
        note: 'for your consideration',
      },
    ],
  },
  {
    id: 'arr-11',
    order: 11,
    subType: 'letter',
    theme: 'Cộng đồng & Chính sách đô thị',
    difficulty: 'Vận dụng cao',
    sourceTag: 'Form Sở Bắc Ninh 2025',
    opening: 'Dear Ms. Tran,',
    closing: 'Best regards,\nPham Minh Quan',
    items: [
      {
        label: 'a',
        text: 'Installing raised refuge islands and staggered green phases there would require modest capital while substantially [[curbing]] near-miss collisions.',
      },
      {
        label: 'b',
        text: 'After surveying 420 secondary students who commute by bicycle each morning, we identified three intersections where faded crosswalks create daily hazards.',
      },
      {
        label: 'c',
        text: 'We would welcome the opportunity to present our annotated traffic maps at next Thursday\'s public [[consultation]].',
      },
      {
        label: 'd',
        text: 'Thank you for inviting our youth civic council to submit recommendations for the city\'s upcoming Pedestrian Safety Charter.',
      },
      {
        label: 'e',
        text: 'In particular, the junction outside Le Quy Don High School lacks a timed signal, forcing cyclists to weave across turning buses during peak [[congestion]].',
      },
    ],
    options: ['d-e-b-a-c', 'd-b-e-a-c', 'b-d-e-a-c', 'd-b-a-e-c'],
    correctIndex: 1,
    explanation:
      'Trình tự thư kiến nghị chuẩn là d-b-e-a-c: Cảm ơn lời mời đóng góp ý kiến cho Hiến chương An toàn Người đi bộ (d) -> nêu kết quả khảo sát chung phát hiện 3 giao lộ nguy hiểm (b) -> đi sâu vào một điểm nóng cụ thể ("In particular, the junction...") (e) -> đề xuất giải pháp tại chính vị trí đó ("there") (a) -> đề nghị trình bày bản đồ giao thông tại buổi tham vấn công khai (c).',
    distractorNotes:
      'A đi vào chi tiết "In particular" trước khi có kết quả khảo sát tổng quát (b); C không mở thư bằng lời cảm ơn/bối cảnh lời mời; D dùng trạng từ "there" ở câu a trước khi xác định nút giao cụ thể ở câu e.',
    vocab: [
      {
        match: 'congestion',
        lemma: 'congestion',
        pos: 'n',
        ipa: '/kənˈdʒes.tʃən/',
        meaning: 'tình trạng ùn tắc giao thông',
        note: 'peak traffic congestion',
      },
      {
        match: 'curbing',
        lemma: 'curb',
        pos: 'v',
        ipa: '/kɜːb/',
        meaning: 'kiềm chế, cắt giảm',
        note: 'curb collisions / emissions',
      },
      {
        match: 'consultation',
        lemma: 'consultation',
        pos: 'n',
        ipa: '/ˌkɒn.sʌlˈteɪ.ʃən/',
        meaning: 'cuộc tham vấn, hội ý',
        note: 'public consultation',
      },
    ],
  },
  {
    id: 'arr-12',
    order: 12,
    subType: 'letter',
    theme: 'Nghiên cứu & Phản biện học thuật',
    difficulty: 'Vận dụng cao',
    sourceTag: 'Form Chuyên Phan Bội Châu 2026',
    opening: 'Dear Dr. Henderson,',
    closing: 'Warm regards,\nTran Gia Bao',
    items: [
      {
        label: 'a',
        text: 'We are grateful for your thorough peer review of our manuscript examining coastal mangrove restoration across the Mekong Delta.',
      },
      {
        label: 'b',
        text: 'As a result, the revised Section 4 now clarifies why mixed-species replanting outperforms single-species belts under extreme tidal stress.',
      },
      {
        label: 'c',
        text: 'Accordingly, we have incorporated five additional years of hydrological records from provincial monitoring stations to [[recalibrate]] our survival projections.',
      },
      {
        label: 'd',
        text: 'A tracked-changes version alongside a point-by-point response letter has been uploaded to the portal, and we appreciate your continued [[stewardship]] of our submission.',
      },
      {
        label: 'e',
        text: 'Your observation regarding salinity fluctuations between dry and monsoon seasons highlighted an important [[omission]] in our original regression model.',
      },
    ],
    options: ['a-c-e-b-d', 'e-a-c-b-d', 'a-e-b-c-d', 'a-e-c-b-d'],
    correctIndex: 3,
    explanation:
      'Trình tự thư phản hồi phản biện chuẩn là a-e-c-b-d: Cảm ơn biên tập/phản biện đã đánh giá bản thảo (a) -> ghi nhận nhận xét về thiếu sót biến động độ mặn trong mô hình cũ (e) -> hành động điều chỉnh tương ứng ("Accordingly") bổ sung 5 năm số liệu thủy văn để hiệu chỉnh lại (c) -> kết quả đạt được ("As a result") ở Mục 4 bản sửa đổi (b) -> xác nhận đã tải lên bản theo dõi chỉnh sửa và kết thư (d).',
    distractorNotes:
      'A đặt "Accordingly" (c) trước khi nêu nhận xét làm căn cứ chỉnh sửa (e); B thiếu lời mở đầu cảm ơn ở câu a; C đưa kết quả "As a result" (b) lên trước hành động bổ sung số liệu (c).',
    vocab: [
      {
        match: 'omission',
        lemma: 'omission',
        pos: 'n',
        ipa: '/əˈmɪʃ.ən/',
        meaning: 'sự bỏ sót, thiếu sót',
        note: 'an important omission in a model',
      },
      {
        match: 'recalibrate',
        lemma: 'recalibrate',
        pos: 'v',
        ipa: '/ˌriːˈkæl.ɪ.breɪt/',
        meaning: 'hiệu chỉnh lại, cân chỉnh lại',
        note: 'recalibrate projections / sensors',
      },
      {
        match: 'stewardship',
        lemma: 'stewardship',
        pos: 'n',
        ipa: '/ˈstjuː.əd.ʃɪp/',
        meaning: 'sự điều hành, trông nom tận tâm',
        note: 'editorial / environmental stewardship',
      },
    ],
  },

  // =========================================================================
  // 13-20: ACADEMIC & SOCIAL PARAGRAPHS (5 sentences: a, b, c, d, e)
  // =========================================================================
  {
    id: 'arr-13',
    order: 13,
    subType: 'paragraph',
    theme: 'Đô thị hóa & Biến đổi khí hậu',
    difficulty: 'Vận dụng',
    sourceTag: 'Form Đề minh họa Bộ GD 2025',
    items: [
      {
        label: 'a',
        text: 'To accommodate that sudden [[influx]], municipal planners replaced seasonal wetlands along the estuary with high-density housing blocks and ring roads.',
      },
      {
        label: 'b',
        text: 'Over the past three decades, the coastal town of Quang Dien has undergone a dramatic transformation from a quiet fishing settlement into a bustling logistics hub.',
      },
      {
        label: 'c',
        text: 'However, paving over natural drainage basins has left low-lying neighborhoods increasingly [[vulnerable]] to severe flash floods during autumn typhoons.',
      },
      {
        label: 'd',
        text: 'Consequently, city authorities are now investing in retention parks and elevated boardwalks to strike a [[viable]] balance between economic growth and climate resilience.',
      },
      {
        label: 'e',
        text: 'This rapid expansion was initially triggered by the construction of a deep-water port, which attracted both manufacturing plants and thousands of migrant workers.',
      },
    ],
    options: ['b-a-e-c-d', 'e-b-a-c-d', 'b-e-c-a-d', 'b-e-a-c-d'],
    correctIndex: 3,
    explanation:
      'Mạch đoạn văn nhân quả chuẩn là b-e-a-c-d: Câu chủ đề giới thiệu sự chuyển mình của thị trấn ven biển (b) -> "This rapid expansion" giải thích nguyên nhân khởi phát từ cảng nước sâu thu hút lao động nhập cư (e) -> "that sudden influx" chỉ dòng người nhập cư khiến đô thị san lấp đất ngập nước (a) -> "However" nêu hệ lụy ngập lụt do bê tông hóa vùng thoát nước tự nhiên (c) -> "Consequently" nêu giải pháp cân bằng hiện nay (d).',
    distractorNotes:
      'A đặt "that sudden influx" trước khi đề cập hàng nghìn lao động nhập cư ở câu e; B bắt đầu bằng "This rapid expansion" thiếu tiền ngữ; C nêu hậu quả bê tông hóa vùng thoát nước (c) trước khi câu a đề cập việc san lấp đất ngập nước.',
    vocab: [
      {
        match: 'influx',
        lemma: 'influx',
        pos: 'n',
        ipa: '/ˈɪn.flʌks/',
        meaning: 'dòng người hoặc nguồn lực đổ về ồ ạt',
        note: 'a sudden influx of migrant workers',
      },
      {
        match: 'vulnerable',
        lemma: 'vulnerable',
        pos: 'adj',
        ipa: '/ˈvʌl.nər.ə.bəl/',
        meaning: 'dễ bị tổn thương',
        note: 'vulnerable to flash floods',
      },
      {
        match: 'viable',
        lemma: 'viable',
        pos: 'adj',
        ipa: '/ˈvaɪ.ə.bəl/',
        meaning: 'khả thi, có thể duy trì bền vững',
        note: 'a viable balance / alternative',
      },
    ],
  },
  {
    id: 'arr-14',
    order: 14,
    subType: 'paragraph',
    theme: 'Khoa học nhận thức & Học tập',
    difficulty: 'Vận dụng',
    sourceTag: 'Form THPT QG 2025',
    items: [
      {
        label: 'a',
        text: 'Cognitive psychologists, however, point out that passive review merely creates an illusion of [[familiarity]] without strengthening memory pathways.',
      },
      {
        label: 'b',
        text: 'Although this effortful recall often feels slower and more frustrating at first, empirical classroom trials consistently prove its superior [[durability]].',
      },
      {
        label: 'c',
        text: 'Therefore, replacing marathon highlighting sessions with brief, spaced self-quizzes remains one of the most evidence-backed habits a learner can [[cultivate]].',
      },
      {
        label: 'd',
        text: 'Many high school students assume that rereading highlighted notes for hours before an exam guarantees long-term retention.',
      },
      {
        label: 'e',
        text: 'By contrast, retrieval practice, such as closing the textbook and reconstructing key concepts from scratch, forces the brain to work harder.',
      },
    ],
    options: ['d-e-a-b-c', 'd-a-e-b-c', 'a-d-e-b-c', 'd-a-b-e-c'],
    correctIndex: 1,
    explanation:
      'Mạch lập luận chuẩn là d-a-e-b-c: Nêu ngộ nhận phổ biến về việc đọc lại vở tô đậm (d) -> "however" phản biện rằng ôn tập thụ động chỉ tạo ảo giác quen thuộc (a) -> "By contrast" giới thiệu phương pháp truy hồi kiến thức buộc não nỗ lực (e) -> "this effortful recall" thừa nhận cảm giác vất vả ban đầu nhưng khẳng định độ bền trí nhớ vượt trội (b) -> "Therefore" kết luận khuyến nghị tự kiểm tra ngắt quãng (c).',
    distractorNotes:
      'A đặt "By contrast" ngay sau câu d làm mất đối lập trực tiếp với "passive review" ở câu a; C mở đầu bằng "however"; D dùng "this effortful recall" (b) trước khi định nghĩa "retrieval practice" ở câu e.',
    vocab: [
      {
        match: 'familiarity',
        lemma: 'familiarity',
        pos: 'n',
        ipa: '/fəˌmɪl.iˈær.ə.ti/',
        meaning: 'cảm giác quen thuộc',
        note: 'an illusion of familiarity',
      },
      {
        match: 'durability',
        lemma: 'durability',
        pos: 'n',
        ipa: '/ˌdʒʊə.rəˈbɪl.ə.ti/',
        meaning: 'độ bền vững, khả năng lưu giữ lâu dài',
        note: 'memory durability',
      },
      {
        match: 'cultivate',
        lemma: 'cultivate',
        pos: 'v',
        ipa: '/ˈkʌl.tɪ.veɪt/',
        meaning: 'nuôi dưỡng, rèn luyện (thói quen, kỹ năng)',
        note: 'cultivate evidence-backed habits',
      },
    ],
  },
  {
    id: 'arr-15',
    order: 15,
    subType: 'paragraph',
    theme: 'Kinh tế số & Việc làm',
    difficulty: 'Vận dụng cao',
    sourceTag: 'Form Sở Hà Nội 2026',
    items: [
      {
        label: 'a',
        text: 'Unless labor regulations evolve to establish portable benefits and transparent scheduling rules, short-term convenience will continue to mask deep [[precariousness]].',
      },
      {
        label: 'b',
        text: 'Those who decline hazardous shifts or pause to rest frequently see their priority ratings drop, which reduces their access to peak-hour [[incentives]].',
      },
      {
        label: 'c',
        text: 'The rise of gig-economy delivery platforms has offered university students unprecedented flexibility to earn income between classes.',
      },
      {
        label: 'd',
        text: 'Furthermore, because most couriers are classified as independent contractors rather than employees, they bear the full financial [[burden]] of vehicle repairs and accident insurance.',
      },
      {
        label: 'e',
        text: 'Beneath this apparent autonomy, though, algorithmic dispatch systems quietly dictate work intensity by rewarding drivers who accept back-to-back orders during storms.',
      },
    ],
    options: ['c-e-b-d-a', 'c-b-e-d-a', 'e-c-b-d-a', 'c-e-d-b-a'],
    correctIndex: 0,
    explanation:
      'Chuỗi lập luận chặt chẽ là c-e-b-d-a: Giới thiệu sự linh hoạt của nền tảng giao hàng kinh tế gig (c) -> "Beneath this apparent autonomy, though" lật ngược mặt trái của thuật toán điều phối ép chạy liên tục trong bão (e) -> "Those who decline hazardous shifts" nối trực tiếp hậu quả khi tài xế từ chối ca nguy hiểm ở câu e (b) -> "Furthermore" bổ sung thêm gánh nặng tài chính do bị xếp là đối tác độc lập (d) -> câu kết nêu điều kiện cải cách luật lao động (a).',
    distractorNotes:
      'B đề cập "hazardous shifts" ở câu b trước khi câu e nhắc tới đơn hàng trong mưa bão; C mở đầu bằng "Beneath this apparent autonomy"; D chèn "Furthermore" (d) vào giữa hai câu gắn chặt về thuật toán thưởng phạt (e-b).',
    vocab: [
      {
        match: 'incentives',
        lemma: 'incentive',
        pos: 'n',
        ipa: '/ɪnˈsen.tɪv/',
        meaning: 'khoản thưởng khích lệ, động lực tài chính',
        note: 'peak-hour incentives',
      },
      {
        match: 'burden',
        lemma: 'burden',
        pos: 'n',
        ipa: '/ˈbɜː.dən/',
        meaning: 'gánh nặng',
        note: 'bear the financial burden of sth',
      },
      {
        match: 'precariousness',
        lemma: 'precariousness',
        pos: 'n',
        ipa: '/prɪˈkeə.ri.əs.nəs/',
        meaning: 'tình trạng bấp bênh, thiếu an toàn',
        note: 'economic / employment precariousness',
      },
    ],
  },
  {
    id: 'arr-16',
    order: 16,
    subType: 'paragraph',
    theme: 'Môi trường & Đạo đức doanh nghiệp',
    difficulty: 'Vận dụng cao',
    sourceTag: 'Form Sở Nghệ An 2026',
    items: [
      {
        label: 'a',
        text: 'As public anxiety over climate change intensifies, eco-friendly labels have become one of the most lucrative marketing tools in retail.',
      },
      {
        label: 'b',
        text: 'In several well-documented cases, clothing retailers launched small recycled-fiber capsule lines while simultaneously expanding fast-fashion output across their core factories.',
      },
      {
        label: 'c',
        text: 'To restore market trust, regulators in Europe and Asia are now mandating independent lifecycle audits and imposing steep fines for [[unsubstantiated]] environmental claims.',
      },
      {
        label: 'd',
        text: 'Yet a growing number of brands exploit this consumer goodwill through [[greenwashing]], using vague terms without verifiable emissions data.',
      },
      {
        label: 'e',
        text: 'Such selective disclosure not only misleads well-intentioned shoppers but also puts genuinely sustainable enterprises at a severe [[competitive]] disadvantage.',
      },
    ],
    options: ['a-b-d-e-c', 'd-a-b-e-c', 'a-d-b-e-c', 'a-d-e-b-c'],
    correctIndex: 2,
    explanation:
      'Mạch triển khai chuẩn là a-d-b-e-c: Bối cảnh nhãn xanh trở thành công cụ tiếp thị sinh lợi (a) -> "Yet... exploit this consumer goodwill" giới thiệu hành vi tẩy xanh (d) -> ví dụ cụ thể về hãng thời trang quảng bá dòng tái chế nhỏ giọt trong khi tăng sản xuất thời trang nhanh (b) -> "Such selective disclosure" đánh giá tác hại kép với người mua và doanh nghiệp bền vững thật sự (e) -> biện pháp chế tài để khôi phục niềm tin thị trường (c).',
    distractorNotes:
      'A đưa ví dụ minh họa (b) lên trước khi định nghĩa hiện tượng tẩy xanh (d); B mở đầu bằng "Yet... this consumer goodwill"; D đặt "Such selective disclosure" (e) trước ví dụ công bố chọn lọc cụ thể ở câu b.',
    vocab: [
      {
        match: 'greenwashing',
        lemma: 'greenwashing',
        pos: 'n',
        ipa: '/ˈɡriːn.wɒʃ.ɪŋ/',
        meaning: 'hành vi tẩy xanh, quảng cáo xanh giả tạo',
        note: 'expose corporate greenwashing',
      },
      {
        match: 'competitive',
        lemma: 'competitive',
        pos: 'adj',
        ipa: '/kəmˈpet.ə.tɪv/',
        meaning: 'thuộc về cạnh tranh',
        note: 'at a competitive disadvantage',
      },
      {
        match: 'unsubstantiated',
        lemma: 'unsubstantiated',
        pos: 'adj',
        ipa: '/ˌʌn.səbˈstæn.ʃi.eɪ.tɪd/',
        meaning: 'vô căn cứ, không có bằng chứng xác thực',
        note: 'unsubstantiated environmental claims',
      },
    ],
  },
  {
    id: 'arr-17',
    order: 17,
    subType: 'paragraph',
    theme: 'Văn hóa & Bảo tồn ngôn ngữ',
    difficulty: 'Vận dụng cao',
    sourceTag: 'Form Sở Nam Định 2026',
    items: [
      {
        label: 'a',
        text: 'Encouragingly, community-led digital archives and bilingual mobile apps are now enabling elders to record oral histories for grandchildren living hundreds of kilometers away.',
      },
      {
        label: 'b',
        text: 'When an indigenous tongue disappears, humanity loses far more than grammar and vocabulary; it forfeits centuries of [[accumulated]] knowledge about local ecosystems and medicinal plants.',
      },
      {
        label: 'c',
        text: 'Even so, technology alone cannot rescue an endangered language unless families actively weave it back into everyday household [[discourse]].',
      },
      {
        label: 'd',
        text: 'Historically, rural-to-urban migration and standardized schooling accelerated this [[erosion]] by pressuring younger generations to abandon ancestral dialects.',
      },
      {
        label: 'e',
        text: 'Linguists estimate that nearly half of the world\'s seven thousand spoken languages could fall silent before the end of this century.',
      },
    ],
    options: ['e-d-b-a-c', 'e-b-d-a-c', 'b-e-d-a-c', 'e-b-a-d-c'],
    correctIndex: 1,
    explanation:
      'Trình tự học thuật chuẩn là e-b-d-a-c: Nêu cảnh báo tổng quát về nguy cơ biến mất một nửa ngôn ngữ toàn cầu (e) -> phân tích tổn thất tri thức sinh thái và y dược khi ngôn ngữ bản địa mất đi (b) -> "this erosion" chỉ ra nguyên nhân lịch sử thúc đẩy sự mai một đó (d) -> chuyển hướng tích cực ("Encouragingly") với kho lưu trữ số và ứng dụng song ngữ (a) -> kết luận thận trọng ("Even so, technology alone...") nhấn mạnh vai trò giao tiếp hằng ngày trong gia đình (c).',
    distractorNotes:
      'A đặt "this erosion" (d) trước khi làm rõ mức độ mất mát ở câu b và làm gãy mạch giải thích giá trị của ngôn ngữ bản địa; C đảo câu giải thích chi tiết (b) lên trước câu chủ đề khái quát (e); D chèn nguyên nhân lịch sử (d) vào giữa công nghệ (a) và phản đề trực tiếp về công nghệ ("Even so, technology alone...") (c).',
    vocab: [
      {
        match: 'accumulated',
        lemma: 'accumulate',
        pos: 'adj',
        ipa: '/əˈkjuː.mjə.leɪ.tɪd/',
        meaning: 'tích lũy qua thời gian',
        note: 'accumulated ecological knowledge',
      },
      {
        match: 'erosion',
        lemma: 'erosion',
        pos: 'n',
        ipa: '/ɪˈrəʊ.ʒən/',
        meaning: 'sự xói mòn, suy giảm dần',
        note: 'cultural / linguistic erosion',
      },
      {
        match: 'discourse',
        lemma: 'discourse',
        pos: 'n',
        ipa: '/ˈdɪs.kɔːs/',
        meaning: 'giao tiếp, diễn ngôn',
        note: 'everyday household discourse',
      },
    ],
  },
  {
    id: 'arr-18',
    order: 18,
    subType: 'paragraph',
    theme: 'Truyền thông & Tư duy phản biện',
    difficulty: 'Vận dụng',
    sourceTag: 'Form Sở Hải Phòng 2026',
    items: [
      {
        label: 'a',
        text: 'Because recommendation algorithms prioritize emotional engagement over factual accuracy, sensationalized headlines often travel much faster than [[nuanced]] reporting.',
      },
      {
        label: 'b',
        text: 'Equipping young citizens with such verification habits is essential if digital spaces are to inform public debate rather than [[polarize]] it.',
      },
      {
        label: 'c',
        text: 'Short-form video platforms have reshaped how teenagers consume current affairs, turning sixty-second clips into a primary news source.',
      },
      {
        label: 'd',
        text: 'Viewers who scroll rapidly through these feeds rarely pause to cross-check original citations or distinguish sponsored commentary from independent journalism.',
      },
      {
        label: 'e',
        text: 'Recognizing this vulnerability, several secondary schools have integrated media-literacy workshops that train students to trace image origins and spot [[manipulated]] statistics.',
      },
    ],
    options: ['c-d-a-e-b', 'a-c-d-e-b', 'c-a-e-d-b', 'c-a-d-e-b'],
    correctIndex: 3,
    explanation:
      'Mạch đoạn văn logic là c-a-d-e-b: Nêu xu hướng video ngắn thành nguồn tin chính của thanh thiếu niên (c) -> giải thích cơ chế thuật toán ưu tiên cảm xúc làm tin giật gân lan nhanh (a) -> hành vi lướt nhanh qua "these feeds" ít kiểm chứng nguồn tin của người xem (d) -> phản ứng của nhà trường trước "this vulnerability" qua hội thảo đọc hiểu truyền thông (e) -> câu kết khái quát giá trị của "such verification habits" (b).',
    distractorNotes:
      'A đặt "these feeds" (d) trước khi giải thích thuật toán đề xuất tạo dòng tin (a); B mở đầu bằng giải thích nguyên nhân thuật toán trước khi giới thiệu bối cảnh video ngắn; C tách câu d ra sau câu giải pháp (e), làm mất liên kết trực tiếp giữa kỹ năng xác minh (e) và "such verification habits" (b).',
    vocab: [
      {
        match: 'nuanced',
        lemma: 'nuanced',
        pos: 'adj',
        ipa: '/ˈnjuː.ɑːnst/',
        meaning: 'có sắc thái tinh tế, đa chiều',
        note: 'nuanced reporting / analysis',
      },
      {
        match: 'manipulated',
        lemma: 'manipulate',
        pos: 'adj',
        ipa: '/məˈnɪp.jə.leɪ.tɪd/',
        meaning: 'bị thao túng, bóp méo',
        note: 'manipulated statistics / images',
      },
      {
        match: 'polarize',
        lemma: 'polarize',
        pos: 'v',
        ipa: '/ˈpəʊ.lə.raɪz/',
        meaning: 'gây phân cực, chia rẽ quan điểm',
        note: 'polarize public debate',
      },
    ],
  },
  {
    id: 'arr-19',
    order: 19,
    subType: 'paragraph',
    theme: 'Năng lượng tái tạo & Hạ tầng',
    difficulty: 'Vận dụng cao',
    sourceTag: 'Form Chuyên Phan Bội Châu 2026',
    items: [
      {
        label: 'a',
        text: 'On sunny afternoons, southern provinces occasionally generate surplus power that transmission lines cannot carry northward, forcing operators to [[curtail]] clean output.',
      },
      {
        label: 'b',
        text: 'Over the last decade, plummeting solar-panel costs have made renewable electricity cheaper than coal-fired power across much of Southeast Asia.',
      },
      {
        label: 'c',
        text: 'Upgrading high-voltage interconnectors alongside utility-scale battery storage offers a direct way to capture that wasted energy for evening peak demand.',
      },
      {
        label: 'd',
        text: 'Despite this remarkable price breakthrough, integrating intermittent wind and solar supply into aging national grids remains a formidable engineering [[hurdle]].',
      },
      {
        label: 'e',
        text: 'Without parallel investment in grid modernization, ambitious solar targets alone will fall short of delivering a genuinely [[decarbonized]] economy.',
      },
    ],
    options: ['b-a-d-c-e', 'd-b-a-c-e', 'b-d-a-c-e', 'b-d-c-a-e'],
    correctIndex: 2,
    explanation:
      'Mạch đoạn văn chuẩn là b-d-a-c-e: Câu chủ đề nêu chi phí điện mặt trời giảm mạnh (b) -> "Despite this remarkable price breakthrough" chuyển ý sang rào cản hòa lưới điện quốc gia cũ kỹ (d) -> ví dụ thực tiễn phải cắt giảm công suất điện sạch dư thừa vào buổi trưa nắng (a) -> giải pháp nâng cấp đường dây và pin lưu trữ để tận dụng "that wasted energy" (c) -> kết luận cảnh báo nếu thiếu đầu tư đồng bộ lưới điện (e).',
    distractorNotes:
      'A đặt ví dụ cắt giảm công suất (a) trước khi nêu luận điểm đối lập "Despite this remarkable price breakthrough" (d); B mở đầu bằng "this remarkable price breakthrough" chưa có tiền ngữ; D dùng "that wasted energy" (c) trước khi câu a đề cập tình trạng cắt giảm sản lượng dư thừa.',
    vocab: [
      {
        match: 'hurdle',
        lemma: 'hurdle',
        pos: 'n',
        ipa: '/ˈhɜː.dəl/',
        meaning: 'rào cản, trở ngại lớn',
        note: 'a formidable engineering hurdle',
      },
      {
        match: 'curtail',
        lemma: 'curtail',
        pos: 'v',
        ipa: '/kɜːˈteɪl/',
        meaning: 'cắt giảm, hạn chế bớt',
        note: 'curtail clean electricity output',
      },
      {
        match: 'decarbonized',
        lemma: 'decarbonize',
        pos: 'adj',
        ipa: '/ˌdiːˈkɑː.bə.naɪzd/',
        meaning: 'đã khử carbon, phát thải thấp',
        note: 'a decarbonized economy',
      },
    ],
  },
  {
    id: 'arr-20',
    order: 20,
    subType: 'paragraph',
    theme: 'Trải nghiệm cá nhân & Giá trị cộng đồng',
    difficulty: 'Vận dụng cao',
    sourceTag: 'Form Sở Bắc Ninh 2026',
    items: [
      {
        label: 'a',
        text: 'By the final week, my aching shoulders mattered far less than the quiet pride of seeing rainwater drain cleanly along a wall we had built together.',
      },
      {
        label: 'b',
        text: 'Looking back, that [[arduous]] fortnight taught me that meaningful civic contribution begins with humility and sustained physical effort rather than grand slogans.',
      },
      {
        label: 'c',
        text: 'Within forty-eight hours, however, hauling limestone slabs up muddy slopes in pouring rain stripped away every trace of that romantic [[illusion]].',
      },
      {
        label: 'd',
        text: 'When I first signed up to restore terraced footpaths in Ha Giang during my gap summer, I naively viewed the trip as a scenic adventure.',
      },
      {
        label: 'e',
        text: 'What kept our team going was watching local elders work beside us without complaint, patiently showing us how dry-stone channels divert runoff away from rice fields.',
      },
    ],
    options: ['d-c-e-a-b', 'd-e-c-a-b', 'c-d-e-a-b', 'd-c-a-e-b'],
    correctIndex: 0,
    explanation:
      'Mạch tự sự theo trục thời gian chuẩn là d-c-e-a-b: Khởi đầu bằng kỳ vọng ngây thơ khi đăng ký tình nguyện (d) -> "Within forty-eight hours, however" vỡ mộng thực tế ("that romantic illusion") (c) -> động lực giúp cả nhóm trụ lại nhờ các già làng kiên nhẫn hướng dẫn xây mương đá (e) -> "By the final week" thành quả nước mưa thoát sạch dọc bức tường vừa xây (a) -> "Looking back" rút ra bài học chiêm nghiệm sau hai tuần gian khổ (b).',
    distractorNotes:
      'B đặt động lực vượt khó (e) lên trước khi nêu khó khăn làm vỡ mộng sau 48 giờ (c); C mở đầu bằng "however" và "that romantic illusion"; D nhảy sang tuần cuối (a) trước khi giải thích điều gì giúp cả nhóm kiên trì làm việc cùng người dân (e).',
    vocab: [
      {
        match: 'illusion',
        lemma: 'illusion',
        pos: 'n',
        ipa: '/ɪˈluː.ʒən/',
        meaning: 'ảo tưởng, sự ngộ nhận đẹp đẽ',
        note: 'strip away a romantic illusion',
      },
      {
        match: 'arduous',
        lemma: 'arduous',
        pos: 'adj',
        ipa: '/ˈɑː.dʒu.əs/',
        meaning: 'gian khổ, đòi hỏi nhiều công sức',
        note: 'an arduous fortnight / journey',
      },
    ],
  },
];

/**
 * Official THPT QG 2025-2026 Part 3: 5-blank Sentence & Clause Insertion Cloze (Q18-Q22).
 * 6 passages x 5 blanks = 30 questions.
 * Key distribution: 8A, 8B, 7C, 7D.
 */
export const CLAUSE_CLOZE_TESTS: ClauseClozeTest[] = [
  // =========================================================================
  // PASSAGE 1: Autonomous Public Transit & Smart Mobility
  // Keys: [1, 3, 0, 2, 1] -> B, D, A, C, B
  // =========================================================================
  {
    id: 'clause-01',
    order: 1,
    title: 'Giao thông công cộng tự hành & Đô thị thông minh',
    theme: 'Giao thông & Đô thị thông minh',
    sourceTag: 'Form Đề minh họa Bộ GD 2025',
    headline: 'AUTONOMOUS SHUTTLES RESHAPE URBAN MOBILITY',
    passage:
      'For decades, urban planners struggled to bridge the awkward gap between suburban apartment blocks and high-capacity rail corridors. Today, autonomous electric shuttles, once confined to futuristic concept shows, ___(1)___. Rather than competing with subways, these compact vehicles act as nimble connectors that pick up commuters along narrow residential lanes and deliver them straight to regional transit hubs.\n\nLeading this shift in Southeast Asia is a Singaporean engineering [[consortium]], ___(2)___. Its latest fleet links real-time traffic lights with onboard processors so that intersections automatically clear space for approaching buses during rush hour. ___(3)___, these driverless minibuses can anticipate sudden lane changes and [[modulate]] braking milliseconds faster than fatigued human operators. Early pilot districts have already recorded smoother [[throughput]] and noticeably lower curbside noise.\n\n___(4)___. Unmapped construction detours, abrupt monsoon downpours, and informal street markets still test the limits of machine perception in dense Asian cities. Municipal regulators therefore mandate rigorous night trials and keep trained safety [[attendants]] onboard throughout initial rollout phases. Skeptics also warn that high [[upfront]] procurement expenses could divert funds away from repairing sidewalks if budgets are poorly prioritized.\n\nEven so, transport economists view shared automation as a rare chance to reclaim downtown streets from private sedans. If municipalities pair autonomous fleets with dedicated bus lanes and [[equitable]] fares, ___(5)___.',
    recommendedMinutes: 8,
    questions: [
      {
        number: 1,
        grammarFocus: 'Mệnh đề chính hoàn chỉnh câu (Bị động)',
        difficulty: 'Thông hiểu',
        options: [
          'now being deployed along congested feeder routes in several Asian megacities',
          'are now being deployed along congested feeder routes in several Asian megacities',
          'which are now being deployed along congested feeder routes in several Asian megacities',
          'are now deploying congested feeder routes across several Asian megacities',
        ],
        correctIndex: 1,
        explanation:
          'Chủ ngữ chính là "autonomous electric shuttles" đi kèm cụm phân từ bổ ngữ "once confined to futuristic concept shows", nên chỗ trống bắt buộc phải có động từ chia thì ở thể bị động ("are now being deployed...").',
        distractorNotes:
          'A thiếu động từ chia thì (câu cụt/fragment); C thêm đại từ quan hệ "which" khiến cả câu mất động từ chính; D chia chủ động sai nghĩa vì xe buýt không tự "triển khai tuyến đường".',
      },
      {
        number: 2,
        grammarFocus: 'MĐQH không xác định sở hữu (whose)',
        difficulty: 'Vận dụng',
        options: [
          'its integrated sensor arrays can detect pedestrians and cyclists even in torrential rain',
          'that its integrated sensor arrays can detect pedestrians and cyclists even in torrential rain',
          'which integrated sensor arrays can detect pedestrians and cyclists even in torrential rain',
          'whose integrated sensor arrays can detect pedestrians and cyclists even in torrential rain',
        ],
        correctIndex: 3,
        explanation:
          'Sau danh từ "a Singaporean engineering consortium" và dấu phẩy, cần đại từ quan hệ sở hữu "whose + danh từ (integrated sensor arrays)" để chỉ hệ thống cảm biến thuộc liên doanh đó.',
        distractorNotes:
          'A gây lỗi nối câu bằng dấu phẩy (comma splice); B sai vì không dùng "that" sau dấu phẩy và thừa tính từ sở hữu "its"; C dùng "which" sai chức năng sở hữu trước cụm danh từ chủ ngữ.',
      },
      {
        number: 3,
        grammarFocus: 'Mệnh đề phân từ & Bẫy đồng chủ ngữ',
        difficulty: 'Vận dụng cao',
        options: [
          'Guided by real-time LiDAR mapping and vehicle-to-infrastructure signals',
          'Operating from central dispatch rooms around the clock',
          'Real-time LiDAR mapping guides them through complex intersections',
          'Having calibrated the optical cameras before every morning shift',
        ],
        correctIndex: 0,
        explanation:
          'Chủ ngữ mệnh đề chính là "these driverless minibuses", nên cụm phân từ đứng đầu câu phải có cùng chủ thể logic: xe buýt không người lái "được dẫn đường bởi" ("Guided by...") bản đồ LiDAR và tín hiệu hạ tầng.',
        distractorNotes:
          'B và D mắc bẫy lệch chủ ngữ (dangling modifier) vì nhân viên điều hành mới "vận hành từ phòng trung tâm" hay "hiệu chuẩn camera", không phải chiếc xe; C tạo lỗi comma splice nối hai mệnh đề độc lập bằng dấu phẩy.',
      },
      {
        number: 4,
        grammarFocus: 'Câu chuyển ý tương phản & Liên kết đoạn',
        difficulty: 'Vận dụng',
        options: [
          'Although technical progress has accelerated, but urban streets remain unpredictable for sensors',
          'Despite technical progress has accelerated, urban streets still pose obstacles to autonomous fleets',
          'Nevertheless, translating laboratory precision into chaotic real-world traffic remains a formidable hurdle',
          'Consequently, real-world traffic has completely eliminated the need for human safety attendants',
        ],
        correctIndex: 2,
        explanation:
          'Đoạn 2 nói về ưu thế kỹ thuật, còn các câu sau chỗ trống (4) ở đoạn 3 liệt kê chướng ngại thực tế như rào chắn thi công, mưa lớn và chợ dân sinh, nên câu mở đoạn cần từ nối tương phản "Nevertheless" với cấu trúc mệnh đề hoàn chỉnh.',
        distractorNotes:
          'A sai ngữ pháp dùng đồng thời "Although... but"; B sai cấu trúc "Despite + S + V"; D mâu thuẫn trực tiếp với câu kế tiếp khẳng định cơ quan quản lý vẫn bắt buộc bố trí nhân viên an toàn.',
      },
      {
        number: 5,
        grammarFocus: 'Mệnh đề chính điều kiện & Quy chiếu ngữ cảnh',
        difficulty: 'Vận dụng',
        options: [
          'curbing private car dependency while expanding mobility for elderly residents',
          'this transition could curb private car dependency while expanding mobility for elderly residents',
          'private car dependency could expand elderly residents through this urban transition',
          'this transition had already forced elderly residents to abandon public buses years ago',
        ],
        correctIndex: 1,
        explanation:
          'Sau mệnh đề điều kiện loại 1 "If municipalities pair...", cần một mệnh đề chính đầy đủ chủ-vị với động từ khuyết thiếu hiện tại ("could curb") và cụm quy chiếu "this transition" khớp mạch bài.',
        distractorNotes:
          'A chỉ là cụm V-ing khiến câu điều kiện thiếu mệnh đề chính; C đảo ngược quan hệ chủ-tân ngữ vô nghĩa; D sai thì quá khứ hoàn thành và trái nghĩa với câu điều kiện tương lai.',
      },
    ],
    vocab: [
      {
        match: 'consortium',
        lemma: 'consortium',
        pos: 'n',
        ipa: '/kənˈsɔː.ti.əm/',
        meaning: 'liên doanh, tập đoàn hợp tác',
        note: 'an engineering consortium',
      },
      {
        match: 'modulate',
        lemma: 'modulate',
        pos: 'v',
        ipa: '/ˈmɒd.jʊ.leɪt/',
        meaning: 'điều tiết, tinh chỉnh cường độ',
        note: 'modulate braking / speed',
      },
      {
        match: 'throughput',
        lemma: 'throughput',
        pos: 'n',
        ipa: '/ˈθruː.pʊt/',
        meaning: 'lưu lượng thông qua, năng suất luân chuyển',
        note: 'traffic throughput',
      },
      {
        match: 'attendants',
        lemma: 'attendant',
        pos: 'n',
        ipa: '/əˈten.dənt/',
        meaning: 'nhân viên trực giám sát, phục vụ',
        note: 'safety attendants onboard',
      },
      {
        match: 'upfront',
        lemma: 'upfront',
        pos: 'adj',
        ipa: '/ˌʌpˈfrʌnt/',
        meaning: 'trả trước, chi phí ban đầu',
        note: 'upfront procurement expenses',
      },
      {
        match: 'equitable',
        lemma: 'equitable',
        pos: 'adj',
        ipa: '/ˈek.wɪ.tə.bəl/',
        meaning: 'công bằng, hợp lý cho mọi nhóm người',
        note: 'equitable public transit fares',
      },
    ],
  },

  // =========================================================================
  // PASSAGE 2: Revival of Traditional Craft Villages in the Digital Era
  // Keys: [0, 2, 3, 1, 0] -> A, C, D, B, A
  // =========================================================================
  {
    id: 'clause-02',
    order: 2,
    title: 'Hồi sinh làng nghề truyền thống trong kỷ nguyên số',
    theme: 'Văn hóa & Chuyển đổi số',
    sourceTag: 'Form THPT QG 2025',
    headline: 'DIGITAL STORYTELLING BREATHES NEW LIFE INTO HERITAGE CRAFTS',
    passage:
      'For over a generation, rural craft communities across Vietnam watched younger residents leave for industrial parks while inexpensive factory goods [[undercut]] handmade wares. Today, however, many century-old craft villages, long threatened by mass-produced imports, ___(1)___. Instead of waiting passively for tour groups to arrive, workshops now reach design-conscious buyers in Tokyo, Paris, and Melbourne directly from village courtyards.\n\nThis [[renaissance]] is especially visible in ceramic and silk hubs such as Bat Trang and Van Phuc, ___(2)___. Short behind-the-scenes videos documenting clay preparation, wood-ash firing, and natural dyeing turn ordinary household objects into [[tangible]] cultural narratives. ___(3)___, heritage workshops have managed to command premium prices without sacrificing ancestral [[aesthetics]]. Several family studios even embed QR codes beneath each glaze so customers can trace the exact artisan who shaped their bowl.\n\n___(4)___. To bridge this generational divide, provincial trade associations have begun pairing veteran masters with university marketing fellows who handle storefront [[analytics]] and export paperwork. Joint workshops also teach cooperatives how to register collective trademarks before copycat listings [[dilute]] their regional reputation.\n\nWhen authentic craftsmanship meets transparent digital distribution, rural artisans no longer need to compete in a race to the bottom on price. Ultimately, these hybrid collaborations prove that online platforms need not [[erode]] cultural heritage; ___(5)___.',
    recommendedMinutes: 8,
    questions: [
      {
        number: 1,
        grammarFocus: 'Mệnh đề chính hoàn chỉnh câu (Thì hiện tại tiếp diễn)',
        difficulty: 'Thông hiểu',
        options: [
          'are experiencing an unexpected commercial revival through digital storytelling and direct e-commerce',
          'experiencing an unexpected commercial revival through digital storytelling and direct e-commerce',
          'which are experiencing an unexpected commercial revival through digital storytelling and direct e-commerce',
          'are being experienced an unexpected commercial revival through digital storytelling and direct e-commerce',
        ],
        correctIndex: 0,
        explanation:
          'Chủ ngữ "many century-old craft villages" đã có cụm phân từ bổ nghĩa "long threatened by mass-produced imports", nên cần động từ chính chia thì hiện tại tiếp diễn ở thể chủ động ("are experiencing...").',
        distractorNotes:
          'B là cụm V-ing thiếu động từ chia thì; C biến phần vị ngữ thành mệnh đề quan hệ khiến câu thiếu động từ chính; D chia bị động sai vì "experience" đã có tân ngữ trực tiếp "an unexpected commercial revival".',
      },
      {
        number: 2,
        grammarFocus: 'Trạng từ quan hệ không xác định (where vs which)',
        difficulty: 'Vận dụng',
        options: [
          'which young artisans livestream kiln openings and explain intricate glazing techniques to global buyers',
          'that young artisans livestream kiln openings and explain intricate glazing techniques to global buyers',
          'where young artisans livestream kiln openings and explain intricate glazing techniques to global buyers',
          'there young artisans livestream kiln openings and explain intricate glazing techniques to global buyers',
        ],
        correctIndex: 2,
        explanation:
          'Trước chỗ trống là địa danh "Bat Trang and Van Phuc", và phía sau là mệnh đề đầy đủ chủ ngữ và tân ngữ ("young artisans livestream kiln openings..."), nên phải dùng trạng từ quan hệ "where" (= in which).',
        distractorNotes:
          'A thiếu giới từ ("in which") trước mệnh đề đầy đủ; B sai vì không dùng "that" sau dấu phẩy và sai vai trò trạng từ chỉ nơi chốn; D dùng trạng từ "there" gây lỗi comma splice.',
      },
      {
        number: 3,
        grammarFocus: 'Cụm giới từ/phân từ chỉ phương thức & Đồng chủ ngữ',
        difficulty: 'Vận dụng cao',
        options: [
          'Purchased by international design collectors across boutique urban galleries online',
          'They pair hand-loomed silk and natural lacquer with minimalist eco-friendly packaging',
          'Despite hand-loomed silk and natural lacquer are paired with minimalist eco-friendly packaging',
          'By pairing hand-loomed silk and natural lacquer with minimalist eco-friendly packaging',
        ],
        correctIndex: 3,
        explanation:
          'Chủ ngữ mệnh đề chính là "heritage workshops", nên cụm "By pairing... (Bằng cách kết hợp...)" vừa khớp chủ thể thực hiện hành động (các xưởng nghề) vừa diễn đạt đúng quan hệ phương thức - kết quả.',
        distractorNotes:
          'A mắc lỗi lệch chủ ngữ (dangling modifier) vì sản phẩm thủ công mới được sưu tầm, không phải "heritage workshops"; B gây lỗi comma splice; C sai cấu trúc "Despite + S + V".',
      },
      {
        number: 4,
        grammarFocus: 'Câu chuyển ý tương phản & Tiền ngữ quy chiếu',
        difficulty: 'Vận dụng',
        options: [
          'Therefore, veteran craftspeople now automate export customs and digital branding effortlessly on their own',
          'Yet older craftspeople often struggle to manage online storefronts, shipping logistics, and brand protection alone',
          'Struggling to manage online storefronts, shipping logistics, and intellectual property protection on their own',
          'Although older craftspeople struggle with online storefronts, yet they still run global logistics alone',
        ],
        correctIndex: 1,
        explanation:
          'Câu kế tiếp mở đầu bằng "To bridge this generational divide..." (Để thu hẹp khoảng cách thế hệ này), đòi hỏi câu (4) phải nêu khó khăn của các nghệ nhân lớn tuổi khi tự vận hành thương mại điện tử.',
        distractorNotes:
          'A mâu thuẫn hoàn toàn với cụm "generational divide" ở câu sau; C là cụm phân từ không phải câu hoàn chỉnh; D sai ngữ pháp dùng thừa liên từ "Although... yet".',
      },
      {
        number: 5,
        grammarFocus: 'Mệnh đề độc lập sau dấu chấm phẩy',
        difficulty: 'Vận dụng',
        options: [
          'rather, they can sustain rural livelihoods while introducing living craftsmanship to a new generation',
          'sustaining rural livelihoods while introducing living craftsmanship to a new generation',
          'which can sustain rural livelihoods while introducing living craftsmanship to a new generation',
          'instead, they inevitably force traditional artisans to abandon handmade techniques for plastic molds',
        ],
        correctIndex: 0,
        explanation:
          'Sau dấu chấm phẩy ";" bắt buộc là một mệnh đề độc lập hoàn chỉnh; "rather, they can sustain..." đối lập trực tiếp với vế phủ định "need not erode" phía trước và khớp đại từ "they" (= online platforms).',
        distractorNotes:
          'B là cụm V-ing và C là mệnh đề quan hệ, cả hai đều không thể đứng độc lập sau dấu chấm phẩy; D sai nghĩa ngược hoàn toàn với lập luận tích cực của bài.',
      },
    ],
    vocab: [
      {
        match: 'renaissance',
        lemma: 'renaissance',
        pos: 'n',
        ipa: '/rɪˈneɪ.səns/',
        meaning: 'sự phục hưng, hồi sinh mạnh mẽ',
        note: 'a cultural / commercial renaissance',
      },
      {
        match: 'tangible',
        lemma: 'tangible',
        pos: 'adj',
        ipa: '/ˈtæn.dʒə.bəl/',
        meaning: 'hữu hình, có thể chạm nắm rõ rệt',
        note: 'tangible cultural narratives',
      },
      {
        match: 'aesthetics',
        lemma: 'aesthetics',
        pos: 'n',
        ipa: '/esˈθet.ɪks/',
        meaning: 'giá trị thẩm mỹ, mỹ học',
        note: 'ancestral aesthetics',
      },
      {
        match: 'analytics',
        lemma: 'analytics',
        pos: 'n',
        ipa: '/ˌæn.əˈlɪt.ɪks/',
        meaning: 'phân tích dữ liệu',
        note: 'storefront analytics',
      },
      {
        match: 'erode',
        lemma: 'erode',
        pos: 'v',
        ipa: '/ɪˈrəʊd/',
        meaning: 'làm xói mòn, bào mòn',
        note: 'erode cultural heritage',
      },
      {
        match: 'undercut',
        lemma: 'undercut',
        pos: 'v',
        ipa: '/ˌʌn.dəˈkʌt/',
        meaning: 'bán phá giá, cạnh tranh giá thấp hơn',
        note: 'undercut handmade wares',
      },
      {
        match: 'dilute',
        lemma: 'dilute',
        pos: 'v',
        ipa: '/daɪˈluːt/',
        meaning: 'làm suy yếu, làm loãng giá trị thương hiệu',
        note: 'dilute regional reputation',
      },
    ],
  },

  // =========================================================================
  // PASSAGE 3: Marine Plastic Upcycling & Circular Packaging
  // Keys: [2, 0, 1, 3, 2] -> C, A, B, D, C
  // =========================================================================
  {
    id: 'clause-03',
    order: 3,
    title: 'Tái chế nâng cấp nhựa đại dương & Bao bì tuần hoàn',
    theme: 'Môi trường & Kinh tế tuần hoàn',
    sourceTag: 'Form Sở Hà Nội 2026',
    headline: 'TURNING MARINE DEBRIS INTO CIRCULAR PACKAGING',
    passage:
      'Coastal communities throughout Southeast Asia sit on the front line of marine plastic pollution. Every year, millions of tons of discarded fishing nets and coastal packaging, swept into ocean currents during seasonal storms, ___(1)___. What was once treated as [[irrecoverable]] marine waste is now supplying raw [[feedstock]] for footwear uppers, architectural panels, and food-safe containers.\n\nA major catalyst behind this shift is chemical [[depolymerization]], ___(2)___. Unlike conventional mechanical shredding, which weakens plastic fibers after a single cycle, chemical recycling removes salt [[residue]] and dyes so the material can circulate repeatedly. ___(3)___, coastal fishing cooperatives now earn reliable supplemental income during the rough monsoon off-season when small boats cannot safely put to sea.\n\n___(4)___. Even the most efficient coastal collection hubs recover only a small fraction of the disposable wrappers and multilayer pouches manufactured worldwide. Environmental economists therefore argue that extended producer responsibility laws must [[compel]] consumer-goods corporations to redesign packaging and curb [[virgin]] resin output at the source.\n\nProgress also depends on standardizing municipal refill stations so shoppers can easily choose reusable containers over [[ephemeral]] single-use plastics. Only when upstream reduction works alongside circular recovery ___(5)___.',
    recommendedMinutes: 8,
    questions: [
      {
        number: 1,
        grammarFocus: 'Mệnh đề chính bị động & Hòa hợp chủ-vị',
        difficulty: 'Thông hiểu',
        options: [
          'increasingly being intercepted and converted into durable industrial textiles',
          'that are increasingly intercepted and converted into durable industrial textiles',
          'are increasingly being intercepted and converted into durable industrial textiles',
          'is increasingly being intercepted and converted into durable industrial textiles',
        ],
        correctIndex: 2,
        explanation:
          'Chủ ngữ số nhiều là "millions of tons of discarded fishing nets and coastal packaging", nên động từ chính phải chia số nhiều ở thể bị động ("are increasingly being intercepted...").',
        distractorNotes:
          'A thiếu trợ động từ chia thì (fragment); B thêm "that" làm câu mất động từ chính; D dùng "is" sai hòa hợp chủ ngữ số nhiều "millions of tons".',
      },
      {
        number: 2,
        grammarFocus: 'MĐQH không xác định (which) & Hòa hợp số ít',
        difficulty: 'Vận dụng',
        options: [
          'which breaks degraded marine plastics down into virgin-grade resin pellets',
          'that breaks degraded marine plastics down into virgin-grade resin pellets',
          'it breaks degraded marine plastics down into virgin-grade resin pellets',
          'which break degraded marine plastics down into virgin-grade resin pellets',
        ],
        correctIndex: 0,
        explanation:
          'Tiền ngữ là danh từ số ít không đếm được "chemical depolymerization" đứng trước dấu phẩy, nên cần "which" kèm động từ chia số ít "breaks".',
        distractorNotes:
          'B sai vì không dùng "that" sau dấu phẩy; C gây lỗi comma splice; D chia động từ "break" sai số nhiều so với chủ ngữ số ít "depolymerization".',
      },
      {
        number: 3,
        grammarFocus: 'Mệnh đề phân từ chủ động & Bẫy lệch chủ ngữ',
        difficulty: 'Vận dụng cao',
        options: [
          'Sorted and compressed into clean bales by automated dockside machinery',
          'Partnering with beverage makers and port authorities to sort ocean-bound waste',
          'Coastal fishing cooperatives partner with beverage makers to sort ocean-bound waste',
          'Collected along rocky shorelines immediately after tropical cyclones',
        ],
        correctIndex: 1,
        explanation:
          'Chủ ngữ mệnh đề chính là "coastal fishing cooperatives" (các hợp tác xã đánh cá ven biển), nên phân từ đứng đầu câu phải chỉ hành động chủ động do chính hợp tác xã thực hiện ("Partnering with...").',
        distractorNotes:
          'A và D mắc bẫy lệch chủ ngữ (dangling modifier) vì rác thải nhựa mới bị "phân loại, ép kiện" hay "thu gom dọc bờ biển", không phải các hợp tác xã; C gây lỗi comma splice.',
      },
      {
        number: 4,
        grammarFocus: 'Câu chuyển ý tương phản & Logic đoạn văn',
        difficulty: 'Vận dụng',
        options: [
          'Despite upcycling alone cannot keep pace with the sheer volume of single-use sachets',
          'Consequently, upcycling has eliminated marine pollution without reducing plastic production',
          'Because upcycling alone cannot keep pace with the sheer volume of single-use sachets',
          'However, upcycling alone cannot keep pace with the sheer volume of single-use sachets entering markets',
        ],
        correctIndex: 3,
        explanation:
          'Câu sau nói "Even the most efficient coastal collection hubs recover only a small fraction...", nên câu mở đoạn 3 phải nêu lập luận đối lập bằng "However" ở dạng câu độc lập hoàn chỉnh.',
        distractorNotes:
          'A sai cấu trúc "Despite + mệnh đề"; B trái nghĩa hoàn toàn với nội dung đoạn 3; C là mệnh đề phụ bắt đầu bằng "Because" đứng lẻ loi (fragment).',
      },
      {
        number: 5,
        grammarFocus: 'Đảo ngữ nâng cao với "Only when..."',
        difficulty: 'Vận dụng cao',
        options: [
          'coastal ecosystems can genuinely recover from decades of synthetic accumulation',
          'genuinely recovering coastal ecosystems from decades of synthetic accumulation',
          'can coastal ecosystems genuinely recover from decades of synthetic accumulation',
          'did coastal ecosystems genuinely recovering from decades of synthetic accumulation',
        ],
        correctIndex: 2,
        explanation:
          'Khi cụm trạng ngữ giới hạn "Only when + S + V" đặt ở đầu câu, mệnh đề chính phía sau bắt buộc phải đảo trợ động từ lên trước chủ ngữ: "can coastal ecosystems genuinely recover...".',
        distractorNotes:
          'A quên đảo ngữ sau "Only when"; B là cụm phân từ thiếu chủ-vị; D sai cấu trúc động từ ("did + V-ing") và sai thì hiện tại của câu.',
      },
    ],
    vocab: [
      {
        match: 'irrecoverable',
        lemma: 'irrecoverable',
        pos: 'adj',
        ipa: '/ˌɪr.ɪˈkʌv.ər.ə.bəl/',
        meaning: 'không thể thu hồi, không thể khôi phục',
        note: 'irrecoverable marine waste',
      },
      {
        match: 'depolymerization',
        lemma: 'depolymerization',
        pos: 'n',
        ipa: '/ˌdiː.pɒl.ɪ.mə.raɪˈzeɪ.ʃən/',
        meaning: 'quá trình giải trùng hợp, phân tách nhựa về dạng gốc',
        note: 'chemical depolymerization',
      },
      {
        match: 'residue',
        lemma: 'residue',
        pos: 'n',
        ipa: '/ˈrez.ɪ.dʒuː/',
        meaning: 'cặn bã, phần dư sót lại',
        note: 'remove salt residue',
      },
      {
        match: 'virgin',
        lemma: 'virgin',
        pos: 'adj',
        ipa: '/ˈvɜː.dʒɪn/',
        meaning: 'nguyên sinh, chưa qua tái chế',
        note: 'virgin plastic / resin output',
      },
      {
        match: 'ephemeral',
        lemma: 'ephemeral',
        pos: 'adj',
        ipa: '/ɪˈfem.ər.əl/',
        meaning: 'ngắn ngủi, chóng tàn, dùng thoáng qua',
        note: 'ephemeral single-use plastics',
      },
      {
        match: 'feedstock',
        lemma: 'feedstock',
        pos: 'n',
        ipa: '/ˈfiːd.stɒk/',
        meaning: 'nguyên liệu đầu vào cho sản xuất công nghiệp',
        note: 'raw feedstock',
      },
      {
        match: 'compel',
        lemma: 'compel',
        pos: 'v',
        ipa: '/kəmˈpel/',
        meaning: 'buộc, cưỡng chế phải thực hiện',
        note: 'compel corporations to redesign packaging',
      },
    ],
  },

  // =========================================================================
  // PASSAGE 4: AI Tutors & Personalized Secondary Education
  // Keys: [3, 1, 2, 0, 3] -> D, B, C, A, D
  // =========================================================================
  {
    id: 'clause-04',
    order: 4,
    title: 'Gia sư AI & Cá nhân hóa giáo dục trung học',
    theme: 'Giáo dục & Trí tuệ nhân tạo',
    sourceTag: 'Form Sở Nghệ An 2026',
    headline: 'CAN AI TUTORS PERSONALIZE HIGH SCHOOL LEARNING?',
    passage:
      'In overcrowded secondary classrooms, even the most dedicated instructor struggles to [[tailor]] explanations to forty teenagers learning at different paces. Adaptive AI tutoring platforms, once limited to experimental university labs, ___(1)___. By analyzing response times and hesitation patterns, these tools dynamically adjust exercise difficulty before small misconceptions harden into chronic learning gaps.\n\nAt the heart of most platforms lies a [[diagnostic]] engine, ___(2)___. Rather than marking a math solution simply right or wrong, the software walks learners through targeted hints until they spot the flawed assumption themselves. ___(3)___, teachers can redirect precious class hours toward Socratic debate, essay mentoring, and collaborative science inquiries. In rural schools facing [[acute]] shortages of specialist instructors, round-the-clock practice modules have also widened access to [[equitable]] exam preparation.\n\n___(4)___. Without deliberate [[pedagogical]] safeguards, such over-reliance risks hollowing out the productive struggle required for deep conceptual mastery. Leading school networks are therefore configuring classroom assistants to [[withhold]] direct solutions and log every prompt for teacher review.\n\nEducation has never been merely about accelerating information delivery; it equally depends on emotional encouragement and ethical role modeling. When deployed as a guided [[scaffold]] rather than an answer vending machine, ___(5)___.',
    recommendedMinutes: 8,
    questions: [
      {
        number: 1,
        grammarFocus: 'Mệnh đề chính hoàn chỉnh câu & Hòa hợp số nhiều',
        difficulty: 'Thông hiểu',
        options: [
          'rapidly entering mainstream secondary classrooms across Asia and Europe',
          'which have rapidly entered mainstream secondary classrooms across Asia and Europe',
          'has rapidly entered mainstream secondary classrooms across Asia and Europe',
          'have rapidly entered mainstream secondary classrooms across Asia and Europe',
        ],
        correctIndex: 3,
        explanation:
          'Chủ ngữ số nhiều là "Adaptive AI tutoring platforms", theo sau là cụm phân từ bổ nghĩa "once limited to experimental university labs", nên vị ngữ cần động từ chia số nhiều ở thì hiện tại hoàn thành ("have rapidly entered...").',
        distractorNotes:
          'A là cụm V-ing thiếu động từ chia thì; B dùng "which" khiến cả câu không có động từ chính; C chia "has" sai số ít với chủ ngữ số nhiều "platforms".',
      },
      {
        number: 2,
        grammarFocus: 'MĐQH sở hữu không xác định (whose)',
        difficulty: 'Vận dụng',
        options: [
          'which real-time error tracking pinpoints whether a student misunderstands logic or misreads a prompt',
          'whose real-time error tracking pinpoints whether a student misunderstands logic or misreads a prompt',
          'its real-time error tracking pinpoints whether a student misunderstands logic or misreads a prompt',
          'that its real-time error tracking pinpoints whether a student misunderstands logic or misreads a prompt',
        ],
        correctIndex: 1,
        explanation:
          'Cụm danh từ "real-time error tracking" là tính năng thuộc sở hữu của "a diagnostic engine" đứng trước dấu phẩy, nên bắt buộc dùng đại từ quan hệ sở hữu "whose".',
        distractorNotes:
          'A dùng "which" không thể hiện quan hệ sở hữu trước cụm danh từ chủ ngữ; C tạo lỗi comma splice; D sai quy tắc không dùng "that" sau dấu phẩy.',
      },
      {
        number: 3,
        grammarFocus: 'Mệnh đề phân từ bị động & Bẫy đồng chủ ngữ',
        difficulty: 'Vận dụng cao',
        options: [
          'Generated instantly by neural language models after every weekly quiz',
          'They are freed from grading hundreds of repetitive grammar drills every weekend',
          'Freed from grading hundreds of repetitive grammar drills every weekend',
          'Although the freedom from grading hundreds of repetitive grammar drills every weekend',
        ],
        correctIndex: 2,
        explanation:
          'Chủ ngữ mệnh đề chính là "teachers", khớp trực tiếp với quá khứ phân từ bị động "Freed from grading..." (Được giải phóng khỏi việc chấm hàng trăm bài luyện ngữ pháp lặp đi lặp lại).',
        distractorNotes:
          'A mắc bẫy lệch chủ ngữ (dangling modifier) vì bài tập/gợi ý mới "được tạo ra bởi mô hình ngôn ngữ", không phải giáo viên; B gây lỗi comma splice; D dùng sai "Although + cụm danh từ".',
      },
      {
        number: 4,
        grammarFocus: 'Câu chuyển ý tương phản & Quy chiếu "such over-reliance"',
        difficulty: 'Vận dụng',
        options: [
          'Yet education researchers warn that unmonitored chatbots can tempt learners into copying polished answers instead of reasoning independently',
          'Although education researchers warn about chatbots, yet students never rely on shortcuts during assignments',
          'Consequently, unmonitored chatbots guarantee that every teenager avoids shortcuts during complex assignments',
          'Warning that unmonitored chatbots can tempt learners into copying polished answers instead of reasoning',
        ],
        correctIndex: 0,
        explanation:
          'Câu sau chứa cụm quy chiếu "such over-reliance" (sự lệ thuộc quá mức như vậy), nên câu (4) phải nêu cảnh báo của nhà nghiên cứu về việc học sinh có nguy cơ chép đáp án sẵn từ chatbot thay vì tự tư duy.',
        distractorNotes:
          'B sai cả ngữ pháp ("Although... yet") lẫn logic; C mâu thuẫn với "such over-reliance" ở câu kế tiếp; D là cụm V-ing thiếu chủ-vị chính.',
      },
      {
        number: 5,
        grammarFocus: 'Mệnh đề chính hòa hợp chủ ngữ với mệnh đề rút gọn đầu câu',
        difficulty: 'Vận dụng cao',
        options: [
          'classroom teachers amplify their mentorship rather than being replaced by software',
          'amplifying human mentorship rather than attempting to replace the classroom teacher',
          'this technology renders human mentorship completely obsolete across every secondary school',
          'this technology amplifies human mentorship rather than attempting to replace the classroom teacher',
        ],
        correctIndex: 3,
        explanation:
          'Mệnh đề trạng ngữ rút gọn "When deployed as a guided scaffold rather than an answer vending machine" có chủ thể bị động là công nghệ gia sư AI, nên chủ ngữ mệnh đề chính bắt buộc phải là "this technology" và nội dung phải đồng thuận với câu trước.',
        distractorNotes:
          'A mắc bẫy lệch chủ ngữ vì "classroom teachers" không phải đối tượng "được triển khai như cỗ máy nhả đáp án"; B thiếu chủ ngữ và động từ chia thì; C trái ngược hoàn toàn với quan điểm tôn vinh vai trò người thầy ở câu trước.',
      },
    ],
    vocab: [
      {
        match: 'diagnostic',
        lemma: 'diagnostic',
        pos: 'adj',
        ipa: '/ˌdaɪ.əɡˈnɒs.tɪk/',
        meaning: 'có tính chẩn đoán, phát hiện lỗ hổng',
        note: 'a diagnostic engine / assessment',
      },
      {
        match: 'equitable',
        lemma: 'equitable',
        pos: 'adj',
        ipa: '/ˈek.wɪ.tə.bəl/',
        meaning: 'công bằng, bình đẳng tiếp cận',
        note: 'equitable exam preparation',
      },
      {
        match: 'pedagogical',
        lemma: 'pedagogical',
        pos: 'adj',
        ipa: '/ˌped.əˈɡɒdʒ.ɪ.kəl/',
        meaning: 'thuộc về sư phạm, phương pháp giảng dạy',
        note: 'pedagogical safeguards',
      },
      {
        match: 'scaffold',
        lemma: 'scaffold',
        pos: 'n',
        ipa: '/ˈskæf.əʊld/',
        meaning: 'khung nâng đỡ học tập từng bước',
        note: 'a guided learning scaffold',
      },
      {
        match: 'tailor',
        lemma: 'tailor',
        pos: 'v',
        ipa: '/ˈteɪ.lər/',
        meaning: 'điều chỉnh cho phù hợp riêng biệt',
        note: 'tailor explanations to learners',
      },
      {
        match: 'acute',
        lemma: 'acute',
        pos: 'adj',
        ipa: '/əˈkjuːt/',
        meaning: 'nghiêm trọng, cấp bách',
        note: 'acute shortages of instructors',
      },
      {
        match: 'withhold',
        lemma: 'withhold',
        pos: 'v',
        ipa: '/wɪðˈhəʊld/',
        meaning: 'giữ lại, không tiết lộ ngay',
        note: 'withhold direct solutions',
      },
    ],
  },

  // =========================================================================
  // PASSAGE 5: Urban Vertical Farming & Food Security
  // Keys: [0, 1, 3, 2, 0] -> A, B, D, C, A
  // =========================================================================
  {
    id: 'clause-05',
    order: 5,
    title: 'Nông nghiệp thẳng đứng đô thị & An ninh lương thực',
    theme: 'Nông nghiệp đô thị & An ninh lương thực',
    sourceTag: 'Form Sở Nam Định 2026',
    headline: 'VERTICAL FARMS BRING HARVESTS INSIDE CITY LIMITS',
    passage:
      'Rapid urbanization and erratic weather have exposed the [[fragility]] of long-distance food supply chains. In response, climate-controlled vertical farms, stacked inside [[repurposed]] warehouses and rooftop greenhouses, ___(1)___. Cutting transport distances from hundreds of kilometers to a few city blocks drastically reduces refrigerated [[spoilage]] while preserving delicate vitamins.\n\nMost commercial operators rely on closed-loop [[hydroponic]] towers, ___(2)___. Because mineral solutions are delivered directly to suspended roots, these systems eliminate agricultural runoff that routinely pollutes nearby rivers. ___(3)___, these enclosed facilities deliver predictable year-round yields regardless of regional droughts or unseasonal typhoons. For densely populated city-states with scarce [[arable]] land, such [[insulated]] production offers a vital buffer whenever international shipping lanes face disruption.\n\n___(4)___. Because of these steep operating expenses, indoor produce currently remains confined to fast-growing, high-margin crops such as basil, microgreens, and strawberries rather than calorie-dense staples like rice or wheat. Several heavily [[leveraged]] startups have even shuttered after surging utility bills eroded their razor-thin retail margins.\n\nEven critics acknowledge, however, that indoor farming should not be judged by whether it feeds entire nations single-handedly. As renewable microgrids lower power costs and engineers refine optical efficiency, ___(5)___.',
    recommendedMinutes: 8,
    questions: [
      {
        number: 1,
        grammarFocus: 'Mệnh đề chính chủ động & Hòa hợp chủ-vị số nhiều',
        difficulty: 'Thông hiểu',
        options: [
          'supply leafy greens and culinary herbs to urban supermarkets just hours after harvest',
          'supplying leafy greens and culinary herbs to urban supermarkets just hours after harvest',
          'that supply leafy greens and culinary herbs to urban supermarkets just hours after harvest',
          'supplies leafy greens and culinary herbs to urban supermarkets just hours after harvest',
        ],
        correctIndex: 0,
        explanation:
          'Chủ ngữ số nhiều "climate-controlled vertical farms" cần động từ chính chia ở thì hiện tại đơn dạng số nhiều ("supply...") để hoàn thành câu sau cụm phân từ bổ ngữ "stacked inside...".',
        distractorNotes:
          'B là cụm V-ing thiếu động từ chia thì; C thêm "that" làm cả câu mất động từ chính; D chia "supplies" sai số ít với chủ ngữ số nhiều "farms".',
      },
      {
        number: 2,
        grammarFocus: 'MĐQH không xác định (which) & Hòa hợp số nhiều',
        difficulty: 'Vận dụng',
        options: [
          'that recirculate nutrient-rich mist and consume up to ninety percent less freshwater than open fields',
          'which recirculate nutrient-rich mist and consume up to ninety percent less freshwater than open fields',
          'they recirculate nutrient-rich mist and consume up to ninety percent less freshwater than open fields',
          'which recirculates nutrient-rich mist and consumes up to ninety percent less freshwater than open fields',
        ],
        correctIndex: 1,
        explanation:
          'Sau danh từ số nhiều "closed-loop hydroponic towers" và dấu phẩy, cần đại từ quan hệ "which" kèm hai động từ chia số nhiều song song "recirculate... and consume...".',
        distractorNotes:
          'A sai vì không dùng "that" sau dấu phẩy; C gây lỗi comma splice; D chia số ít "recirculates... consumes" sai hòa hợp với "towers".',
      },
      {
        number: 3,
        grammarFocus: 'Mệnh đề phân từ bị động & Bẫy đồng chủ ngữ',
        difficulty: 'Vận dụng cao',
        options: [
          'Monitoring humidity levels and LED wavelengths from central tablet dashboards',
          'Sealed architectural envelopes shield them from invasive pests and erratic weather extremes',
          'Because of they are shielded from invasive pests and erratic weather extremes',
          'Shielded from invasive pests and erratic weather extremes by sealed architectural envelopes',
        ],
        correctIndex: 3,
        explanation:
          'Chủ ngữ mệnh đề chính là "these enclosed facilities" (các cơ sở trồng trọt khép kín), nên quá khứ phân từ bị động "Shielded from..." (Được che chắn khỏi sâu bệnh và thời tiết cực đoan) khớp hoàn hảo cả về chủ thể lẫn nghĩa.',
        distractorNotes:
          'A mắc lỗi lệch chủ ngữ (dangling modifier) vì kỹ thuật viên mới là người "giám sát độ ẩm qua máy tính bảng", không phải nhà xưởng; B gây lỗi comma splice; C sai cấu trúc "Because of + mệnh đề".',
      },
      {
        number: 4,
        grammarFocus: 'Câu chuyển ý tương phản & Quy chiếu "steep operating expenses"',
        difficulty: 'Vận dụng',
        options: [
          'Despite running round-the-clock LED lighting demands enormous electricity and capital investment',
          'Therefore, indoor farms require almost no electricity and already grow staple rice cheaply',
          'Nevertheless, running round-the-clock LED lighting and climate-control pumps demands enormous electricity and capital investment',
          'Demanding enormous electricity and capital investment for round-the-clock LED lighting and pumps',
        ],
        correctIndex: 2,
        explanation:
          'Câu kế tiếp quy chiếu trực tiếp tới "these steep operating expenses" (các chi phí vận hành đắt đỏ này), nên câu (4) phải nêu mặt trái về tiêu thụ điện năng và vốn đầu tư khổng lồ với từ nối tương phản "Nevertheless".',
        distractorNotes:
          'A sai cấu trúc "Despite + mệnh đề"; B trái nghĩa hoàn toàn với "steep operating expenses" và câu về gạo/lúa mì phía sau; D là cụm V-ing không phải câu hoàn chỉnh.',
      },
      {
        number: 5,
        grammarFocus: 'Mệnh đề chính kết luận & Tính nhất quán lập luận',
        difficulty: 'Vận dụng',
        options: [
          'vertical agriculture is poised to complement conventional rural farms rather than displace them',
          'complementing conventional rural farms rather than displacing them across urban regions',
          'conventional rural farms will completely vanish once leafy greens are harvested indoors',
          'vertical agriculture is poised complements conventional rural farms rather than displacing them',
        ],
        correctIndex: 0,
        explanation:
          'Sau mệnh đề thời gian "As renewable microgrids lower...", cần mệnh đề chính đầy đủ ("vertical agriculture is poised to complement...") thể hiện đúng quan điểm cân bằng: bổ trợ thay vì thay thế nông nghiệp truyền thống.',
        distractorNotes:
          'B là cụm V-ing thiếu chủ-vị chính; C cực đoan và mâu thuẫn với câu trước khẳng định không nên kỳ vọng nông trại trong nhà tự gánh vác toàn quốc gia; D sai ngữ pháp ghép hai động từ chia thì "is poised complements".',
      },
    ],
    vocab: [
      {
        match: 'repurposed',
        lemma: 'repurpose',
        pos: 'adj',
        ipa: '/ˌriːˈpɜː.pəst/',
        meaning: 'được tái sử dụng cho mục đích mới',
        note: 'repurposed warehouses',
      },
      {
        match: 'spoilage',
        lemma: 'spoilage',
        pos: 'n',
        ipa: '/ˈspɔɪ.lɪdʒ/',
        meaning: 'sự hư hỏng thực phẩm trong bảo quản, vận chuyển',
        note: 'reduce refrigerated spoilage',
      },
      {
        match: 'hydroponic',
        lemma: 'hydroponic',
        pos: 'adj',
        ipa: '/ˌhaɪ.drəˈpɒn.ɪk/',
        meaning: 'thủy canh (trồng cây không dùng đất)',
        note: 'closed-loop hydroponic towers',
      },
      {
        match: 'arable',
        lemma: 'arable',
        pos: 'adj',
        ipa: '/ˈær.ə.bəl/',
        meaning: 'có thể canh tác, trồng trọt được',
        note: 'scarce arable land',
      },
      {
        match: 'insulated',
        lemma: 'insulated',
        pos: 'adj',
        ipa: '/ˈɪn.sjʊ.leɪ.tɪd/',
        meaning: 'được cách ly, bảo vệ khỏi tác động bên ngoài',
        note: 'insulated food production',
      },
      {
        match: 'fragility',
        lemma: 'fragility',
        pos: 'n',
        ipa: '/frəˈdʒɪl.ə.ti/',
        meaning: 'tính dễ tổn thương, mong manh',
        note: 'the fragility of supply chains',
      },
      {
        match: 'leveraged',
        lemma: 'leveraged',
        pos: 'adj',
        ipa: '/ˈliː.vər.ɪdʒd/',
        meaning: 'sử dụng đòn bẩy nợ vay lớn',
        note: 'heavily leveraged startups',
      },
    ],
  },

  // =========================================================================
  // PASSAGE 6: Sleep Science, Blue Light & Adolescent Mental Health
  // Keys: [1, 2, 0, 1, 3] -> B, C, A, B, D
  // =========================================================================
  {
    id: 'clause-06',
    order: 6,
    title: 'Khoa học giấc ngủ, Ánh sáng xanh & Sức khỏe vị thành niên',
    theme: 'Sức khỏe & Khoa học giấc ngủ',
    sourceTag: 'Form Chuyên Phan Bội Châu 2026',
    headline: 'WHY TEENAGE BRAINS NEED PROTECTED SLEEP',
    passage:
      'Late-night cramming has long been normalized in competitive high schools across the globe. Yet chronic sleep deprivation among adolescents, frequently dismissed as an [[inevitable]] badge of academic ambition, ___(1)___. Rather than being wasted downtime, deep slow-wave sleep is when the developing brain [[consolidates]] complex formulas and clears metabolic waste.\n\nBiology itself complicates weekday schedules because adolescence temporarily resets the [[circadian]] rhythm, ___(2)___. Modern bedroom habits amplify that biological lag whenever homework gives way to endless scrolling. ___(3)___, teenagers frequently lie awake past midnight even when they feel physically exhausted. Waking at dawn for early bus pickups then forces students out of bed right in the middle of rapid-eye-movement sleep, the stage most crucial for emotional [[regulation]].\n\n___(4)___. Encouraged by these findings, several school districts have pushed morning homeroom bells back by forty-five minutes and tracked measurable gains in attendance, mood stability, and first-period test scores. Opponents initially feared later schedules would [[disrupt]] sports practices and parent commutes, yet most districts solved those logistics through [[staggered]] bus tiers.\n\nReclaiming adolescent rest ultimately requires treating sleep as foundational health infrastructure rather than a negotiable luxury. Paired with household screen [[curfews]] and calmer pre-sleep routines, ___(5)___.',
    recommendedMinutes: 8,
    questions: [
      {
        number: 1,
        grammarFocus: 'Mệnh đề chính bị động & Hòa hợp số ít',
        difficulty: 'Thông hiểu',
        options: [
          'increasingly recognized by neuroscientists as a major driver of adolescent anxiety and memory decline',
          'is increasingly recognized by neuroscientists as a major driver of adolescent anxiety and memory decline',
          'are increasingly recognized by neuroscientists as a major driver of adolescent anxiety and memory decline',
          'which is increasingly recognized by neuroscientists as a major driver of adolescent anxiety and memory decline',
        ],
        correctIndex: 1,
        explanation:
          'Chủ ngữ chính là cụm danh từ số ít không đếm được "chronic sleep deprivation" (không phải "adolescents" sau giới từ "among"), nên động từ chính phải chia số ít ở thể bị động ("is increasingly recognized...").',
        distractorNotes:
          'A thiếu trợ động từ chia thì (fragment); C chia số nhiều "are" do bị nhiễu bởi danh từ "adolescents"; D thêm "which" khiến câu mất động từ chính.',
      },
      {
        number: 2,
        grammarFocus: 'MĐQH không xác định (which vs where / that)',
        difficulty: 'Vận dụng',
        options: [
          'where naturally shifts later during puberty and delays the evening release of melatonin',
          'that naturally shifts later during puberty and delays the evening release of melatonin',
          'which naturally shifts later during puberty and delays the evening release of melatonin',
          'it naturally shifts later during puberty and delays the evening release of melatonin',
        ],
        correctIndex: 2,
        explanation:
          'Trước chỗ trống là danh từ chỉ vật "the circadian rhythm" kèm dấu phẩy, và ngay sau chỗ trống là động từ "shifts", nên cần đại từ quan hệ làm chủ ngữ "which".',
        distractorNotes:
          'A sai vì "where" là trạng từ quan hệ không thể làm chủ ngữ cho động từ "shifts"; B sai vì không dùng "that" sau dấu phẩy; D gây lỗi comma splice.',
      },
      {
        number: 3,
        grammarFocus: 'Mệnh đề phân từ bị động & Bẫy lệch chủ ngữ',
        difficulty: 'Vận dụng cao',
        options: [
          'Exposed to short-wavelength blue light from smartphones and tablets right before bedtime',
          'Emitting short-wavelength blue light from smartphones and tablets right before bedtime',
          'Smartphones and tablets emit short-wavelength blue light right before bedtime',
          'Despite smartphones and tablets emit short-wavelength blue light right before bedtime',
        ],
        correctIndex: 0,
        explanation:
          'Chủ ngữ mệnh đề chính là "teenagers", nên phân từ đứng đầu câu phải ở thể bị động "Exposed to..." (Khi tiếp xúc với ánh sáng xanh bước sóng ngắn trước giờ ngủ).',
        distractorNotes:
          'B mắc bẫy lệch chủ ngữ (dangling modifier) vì màn hình điện thoại mới "phát ra" ("Emitting") ánh sáng xanh, không phải thanh thiếu niên; C tạo lỗi comma splice; D sai cấu trúc "Despite + mệnh đề".',
      },
      {
        number: 4,
        grammarFocus: 'Câu dẫn chứng khoa học & Quy chiếu "these findings"',
        difficulty: 'Vận dụng',
        options: [
          'Longitudinal studies confirm that sleeping fewer than five hours consistently boosts emotional stability',
          'Longitudinal studies confirm that students sleeping under seven hours exhibit sharper emotional reactivity and weaker retention',
          'Confirming that students sleeping under seven hours exhibit sharper emotional reactivity and weaker exam retention',
          'Although longitudinal studies confirm the link, but short sleep shows no effect on exam retention',
        ],
        correctIndex: 1,
        explanation:
          'Câu sau bắt đầu bằng "Encouraged by these findings..." (Được khích lệ bởi những phát hiện này), nên câu (4) bắt buộc phải là câu hoàn chỉnh trình bày kết quả nghiên cứu chỉ ra tác hại của việc ngủ dưới 7 tiếng.',
        distractorNotes:
          'A trái ngược hoàn toàn với khoa học và lập luận bài viết; C là cụm phân từ thiếu chủ-vị chính; D sai cả ngữ pháp ("Although... but") lẫn nghĩa.',
      },
      {
        number: 5,
        grammarFocus: 'Mệnh đề chính hòa hợp chủ ngữ với phân từ "Paired with..."',
        difficulty: 'Vận dụng cao',
        options: [
          'adolescents offer a low-cost way to safeguard both academic performance and teenage well-being',
          'offering a low-cost way to safeguard both academic performance and teenage well-being',
          'such schedule reforms had forced teenagers to study exclusively after midnight for decades',
          'such schedule reforms offer a low-cost way to safeguard both academic performance and teenage well-being',
        ],
        correctIndex: 3,
        explanation:
          'Cụm quá khứ phân từ "Paired with household screen curfews and calmer pre-sleep routines" (Khi kết hợp với giờ giới nghiêm màn hình và nếp sinh hoạt trước ngủ) đòi hỏi chủ ngữ mệnh đề chính phải là biện pháp chính sách tương ứng ("such schedule reforms").',
        distractorNotes:
          'A mắc bẫy lệch chủ ngữ vì "adolescents" không phải biện pháp chính sách được ghép cặp với lệnh giới nghiêm màn hình; B thiếu chủ ngữ và động từ chính; C sai thì và ngược nghĩa.',
      },
    ],
    vocab: [
      {
        match: 'consolidates',
        lemma: 'consolidate',
        pos: 'v',
        ipa: '/kənˈsɒl.ɪ.deɪt/',
        meaning: 'củng cố, khắc sâu (trí nhớ, kiến thức)',
        note: 'consolidate memory / formulas',
      },
      {
        match: 'circadian',
        lemma: 'circadian',
        pos: 'adj',
        ipa: '/sɜːˈkeɪ.di.ən/',
        meaning: 'thuộc nhịp sinh học 24 giờ',
        note: 'circadian rhythm',
      },
      {
        match: 'regulation',
        lemma: 'regulation',
        pos: 'n',
        ipa: '/ˌreɡ.jəˈleɪ.ʃən/',
        meaning: 'sự điều tiết, kiểm soát cân bằng',
        note: 'emotional regulation',
      },
      {
        match: 'disrupt',
        lemma: 'disrupt',
        pos: 'v',
        ipa: '/dɪsˈrʌpt/',
        meaning: 'làm gián đoạn, xáo trộn',
        note: 'disrupt schedules / sleep',
      },
      {
        match: 'curfews',
        lemma: 'curfew',
        pos: 'n',
        ipa: '/ˈkɜː.fjuː/',
        meaning: 'giờ giới nghiêm, quy định ngừng sử dụng sau mốc giờ',
        note: 'household screen curfews',
      },
      {
        match: 'inevitable',
        lemma: 'inevitable',
        pos: 'adj',
        ipa: '/ɪˈnev.ɪ.tə.bəl/',
        meaning: 'không thể tránh khỏi, tất yếu',
        note: 'an inevitable badge of ambition',
      },
      {
        match: 'staggered',
        lemma: 'staggered',
        pos: 'adj',
        ipa: '/ˈstæɡ.əd/',
        meaning: 'được sắp xếp lệch giờ, phân tầng theo khung giờ',
        note: 'staggered bus tiers / start times',
      },
    ],
  },
];
