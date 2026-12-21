import type { ClozeTest, Question } from '../types/quiz';

/**
 * Extra high-difficulty (Vận dụng / Vận dụng cao) context questions researched
 * from 2025-2026 THPT QG & provincial mock exams. Included in Test Bank Mix Exam.
 */
export const HARD_EXAM_QUESTIONS: Question[] = [
  // ==================== 1. adj-order (hard-01..03) ====================
  {
    id: 'hard-01',
    topicId: 'adj-order',
    level: 'context',
    difficulty: 'Vận dụng',
    theme: 'Văn hóa & Di sản',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn đề chính thức THPT QG 2025',
    passage:
      "To celebrate the city's autumn arts season, the national museum is preparing to open ______ in its newly renovated west wing. Curators have spent eighteen months [[cataloging]] rare panels painted with natural resin and crushed eggshell by masters from Hanoi and Hue. The showcase aims to [[bridge]] traditional craftsmanship with [[minimalist]] modern architecture for younger audiences. Visitors will also receive audio guides explaining how humid climates affect delicate natural pigments.",
    options: [
      'a Vietnamese contemporary award-winning lacquer exhibition',
      'an award-winning lacquer contemporary Vietnamese exhibition',
      'an award-winning contemporary Vietnamese lacquer exhibition',
      'a contemporary award-winning Vietnamese exhibition lacquer',
    ],
    correctIndex: 2,
    explanation:
      'Trật tự chuẩn OSASCOMP + danh từ phụ trước danh từ chính "exhibition" là: Opinion (award-winning) -> Age/Era (contemporary) -> Origin (Vietnamese) -> Material/Classifying noun (lacquer) -> Head noun (exhibition).',
    distractorNotes:
      'A đảo Origin (Vietnamese) lên trước Opinion và Age; B chèn chất liệu lacquer vào trước Age và Origin; D đảo sai danh từ chính exhibition ra trước lacquer.',
    vocab: [
      {
        match: 'cataloging',
        lemma: 'catalog',
        pos: 'v',
        ipa: '/ˈkæt.əl.ɒɡ/',
        meaning: 'lập danh mục, biên mục hiện vật',
        note: 'catalog rare artifacts: biên mục hiện vật quý hiếm',
      },
      {
        match: 'bridge',
        lemma: 'bridge',
        pos: 'v',
        ipa: '/brɪdʒ/',
        meaning: 'kết nối, thu hẹp khoảng cách',
        note: 'bridge tradition with modernity',
      },
      {
        match: 'minimalist',
        lemma: 'minimalist',
        pos: 'adj',
        ipa: '/ˈmɪn.ɪ.məl.ɪst/',
        meaning: 'theo phong cách tối giản',
      },
    ],
  },
  {
    id: 'hard-02',
    topicId: 'adj-order',
    level: 'context',
    difficulty: 'Vận dụng cao',
    theme: 'Môi trường & Khí hậu',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn bẫy Sở Hà Nội 2025',
    passage:
      'Heavy steelmakers and maritime carriers face mounting pressure to cut carbon emissions without triggering supply-chain shocks. Industry analysts warn that replacing high-temperature coal furnaces poses ______ for developing economies as financing clean-grid infrastructure. Rather than relying on [[cosmetic]] offset labels, regulators are [[advocating]] phased green-hydrogen subsidies tied to verified output. Transparent benchmarks will determine whether industrial [[decarbonization]] becomes commercially viable within this decade.',
    options: [
      'as formidable a barrier',
      'a so formidable barrier',
      'as a formidable barrier',
      'such formidable a barrier',
    ],
    correctIndex: 0,
    explanation:
      'Cấu trúc so sánh ngang bằng kết hợp danh từ đếm được số ít có dạng: as + ADJ + a/an + N(số ít) + as ("as formidable a barrier ... as").',
    distractorNotes:
      'B sai vì đặt mạo từ a trước so và không khớp liên từ as ở phía sau; C đặt mạo từ a sai vị trí ngay sau as; D sai cấu trúc của such (phải là such a formidable barrier, hơn nữa không đi với as).',
    vocab: [
      {
        match: 'cosmetic',
        lemma: 'cosmetic',
        pos: 'adj',
        ipa: '/kɒzˈmet.ɪk/',
        meaning: 'mang tính hình thức, bề nổi',
        note: 'cosmetic changes/labels: thay đổi chỉ mang tính bề nổi',
      },
      {
        match: 'advocating',
        lemma: 'advocate',
        pos: 'v',
        ipa: '/ˈæd.və.keɪt/',
        meaning: 'ủng hộ, vận động cho',
        note: 'advocate + N/V-ing (không dùng giới từ for sau động từ)',
      },
      {
        match: 'decarbonization',
        lemma: 'decarbonization',
        pos: 'n',
        ipa: '/diːˌkɑː.bə.naɪˈzeɪ.ʃən/',
        meaning: 'quá trình khử carbon, giảm phát thải carbon',
      },
    ],
  },
  {
    id: 'hard-03',
    topicId: 'adj-order',
    level: 'context',
    difficulty: 'Vận dụng cao',
    theme: 'Công nghệ & AI',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn đề Sở Nghệ An 2025',
    passage:
      'Automated resume-screening tools have shortened recruitment cycles for large technology corporations across Asia. However, labor watchdogs recently uncovered that legacy software [[inadvertently]] downgraded applicants who took career breaks for caregiving. In response, the ministry has drafted ______ that requires independent bias audits before any hiring model goes live. Employers who fail to document their [[scoring]] criteria will face stiff [[administrative]] penalties.',
    options: [
      'a protocol rigorously vetted algorithmic hiring',
      'a rigorous vetted algorithmic hiring protocol',
      'a rigorously algorithmic vetted hiring protocol',
      'a rigorously vetted algorithmic hiring protocol',
    ],
    correctIndex: 3,
    explanation:
      'Trật tự chuẩn của cụm danh từ học thuật là: Mạo từ (a) + Trạng từ (rigorously) bổ nghĩa cho phân từ tính từ (vetted) + Tính từ phân loại (algorithmic) + Danh từ phụ (hiring) + Danh từ chính (protocol).',
    distractorNotes:
      'A đặt danh từ chính protocol lên đầu cụm; B dùng tính từ rigorous thay vì trạng từ rigorously để bổ nghĩa cho vetted; C tách rời cặp trạng từ-phân từ rigorously vetted.',
    vocab: [
      {
        match: 'inadvertently',
        lemma: 'inadvertently',
        pos: 'adv',
        ipa: '/ˌɪn.ədˈvɜː.tənt.li/',
        meaning: 'vô tình, không cố ý',
      },
      {
        match: 'scoring',
        lemma: 'scoring',
        pos: 'n',
        ipa: '/ˈskɔː.rɪŋ/',
        meaning: 'sự chấm điểm, tính điểm đánh giá',
        note: 'scoring criteria: tiêu chí chấm điểm',
      },
      {
        match: 'administrative',
        lemma: 'administrative',
        pos: 'adj',
        ipa: '/ədˈmɪn.ɪ.strə.tɪv/',
        meaning: 'thuộc về hành chính',
        note: 'administrative penalties: xử phạt hành chính',
      },
    ],
  },

  // ==================== 2. articles (hard-04..06) ====================
  {
    id: 'hard-04',
    topicId: 'articles',
    level: 'context',
    difficulty: 'Vận dụng',
    theme: 'Đô thị & Giao thông',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn đề Minh họa Bộ GD 2025',
    passage:
      'Peak-hour gridlock along ring roads has forced office workers to rethink how they cover the final three kilometers to transit stations. ______ seasoned commuter has quietly traded private motorbikes for folding electric bicycles that slip onto elevated trains. Municipal transport boards have responded by installing [[weatherproof]] charging docks outside major [[interchanges]]. Urban planners expect this micro-mobility shift to trim short-trip [[congestion]] significantly over the next five years.',
    options: [
      'A great many',
      'Many a',
      'A large number of',
      'Quite a few',
    ],
    correctIndex: 1,
    explanation:
      'Cấu trúc trang trọng "Many a + N(đếm được số ít) + V(số ít)" mang nghĩa "rất nhiều...", khớp hoàn toàn với cụm "seasoned commuter" và động từ số ít "has quietly traded".',
    distractorNotes:
      'A great many, A large number of và Quite a few đều bắt buộc đi với danh từ số nhiều và động từ chia số nhiều, nên sai ngữ pháp trước "seasoned commuter has".',
    vocab: [
      {
        match: 'weatherproof',
        lemma: 'weatherproof',
        pos: 'adj',
        ipa: '/ˈweð.ə.pruːf/',
        meaning: 'chống chịu được mọi thời tiết',
      },
      {
        match: 'interchanges',
        lemma: 'interchange',
        pos: 'n',
        ipa: '/ˈɪn.tə.tʃeɪndʒ/',
        meaning: 'nút giao thông, trạm trung chuyển',
      },
      {
        match: 'congestion',
        lemma: 'congestion',
        pos: 'n',
        ipa: '/kənˈdʒes.tʃən/',
        meaning: 'tình trạng tắc nghẽn giao thông',
      },
    ],
  },
  {
    id: 'hard-05',
    topicId: 'articles',
    level: 'context',
    difficulty: 'Vận dụng cao',
    theme: 'Khoa học & Bảo tồn',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn đề Sở Bắc Ninh 2025',
    passage:
      'Field biologists monitoring highland watershed forests rely on continuous satellite telemetry to detect illegal logging early. Unfortunately, after emergency storm repairs depleted provincial reserves, only ______ public funding remains available for sensor maintenance this quarter. Conservation directors are therefore [[appealing]] to university engineering labs for [[open-source]] solar tracking units. Without rapid technical [[intervention]], critical blind spots could reopen along remote ridge corridors.',
    options: ['little', 'a few', 'few', 'a little'],
    correctIndex: 3,
    explanation:
      'Danh từ "public funding" không đếm được và đi sau phó từ "only" nên bắt buộc dùng "a little" ("only a little" = chỉ còn một chút ít).',
    distractorNotes:
      'A sai vì "only" không đứng trực tiếp trước "little" mang nghĩa phủ định; B và C dùng cho danh từ đếm được số nhiều, không đi với danh từ không đếm được funding.',
    vocab: [
      {
        match: 'appealing',
        lemma: 'appeal',
        pos: 'v',
        ipa: '/əˈpiːl/',
        meaning: 'kêu gọi, khẩn cầu sự hỗ trợ',
        note: 'appeal to sb for sth: kêu gọi ai hỗ trợ điều gì',
      },
      {
        match: 'open-source',
        lemma: 'open-source',
        pos: 'adj',
        ipa: '/ˌəʊ.pənˈsɔːs/',
        meaning: 'mã nguồn mở',
      },
      {
        match: 'intervention',
        lemma: 'intervention',
        pos: 'n',
        ipa: '/ˌɪn.təˈven.ʃən/',
        meaning: 'sự can thiệp kịp thời',
      },
    ],
  },
  {
    id: 'hard-06',
    topicId: 'articles',
    level: 'context',
    difficulty: 'Vận dụng cao',
    theme: 'Kinh tế & Môi trường',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn đề Chuyên Phan Bội Châu',
    passage:
      'Voluntary carbon-offset registries were originally created to channel private capital into verifiable tropical reforestation projects. Yet a string of [[inflated]] forest-protection claims has undermined ______ trust that international climate markets depend on to function. Institutional buyers now demand satellite-backed [[verification]] before signing multi-year purchase agreements. Restoring [[credibility]] will require strict third-party audits rather than self-reported corporate scorecards.',
    options: ['the very', 'a very', 'very', 'so very'],
    correctIndex: 0,
    explanation:
      'Cụm nhấn mạnh "the very + N" mang nghĩa "chính cái..." (chính niềm tin mà thị trường khí hậu phụ thuộc vào), dùng được với cả danh từ không đếm được xác định bởi mệnh đề quan hệ phía sau.',
    distractorNotes:
      'B sai vì "trust" là danh từ không đếm được và "a very" phải đứng trước tính từ; C và D sai vì "very/so very" không thể bổ nghĩa trực tiếp cho danh từ nếu thiếu mạo từ "the".',
    vocab: [
      {
        match: 'inflated',
        lemma: 'inflated',
        pos: 'adj',
        ipa: '/ɪnˈfleɪ.tɪd/',
        meaning: 'bị thổi phồng quá mức thực tế',
      },
      {
        match: 'verification',
        lemma: 'verification',
        pos: 'n',
        ipa: '/ˌver.ɪ.fɪˈkeɪ.ʃən/',
        meaning: 'sự xác minh, kiểm chứng',
      },
      {
        match: 'credibility',
        lemma: 'credibility',
        pos: 'n',
        ipa: '/ˌkred.əˈbɪl.ə.ti/',
        meaning: 'độ tin cậy, uy tín',
      },
    ],
  },

  // ==================== 3. noun-phrase-participle (hard-07..09) ====================
  {
    id: 'hard-07',
    topicId: 'noun-phrase-participle',
    level: 'context',
    difficulty: 'Vận dụng',
    theme: 'Lịch sử & Di sản',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn đề chính thức THPT QG 2025',
    passage:
      "A seventeenth-century maritime logbook, ______ during structural renovations at a coastal temple archive last autumn, has reshaped historians' views of regional spice routes. Written in faded ink on durable mulberry paper, the [[manuscript]] records precise monsoon departure dates and customs tariffs. Conservationists immediately placed the fragile pages inside climate-controlled chambers to halt fungal [[decay]]. High-resolution scans will soon be released online to [[accelerate]] cross-border archival research.",
    options: [
      'unearthed',
      'unearthing',
      'was unearthed',
      'having unearthed',
    ],
    correctIndex: 0,
    explanation:
      'Rút gọn mệnh đề quan hệ không xác định mang nghĩa bị động ("which was unearthed during...") dùng quá khứ phân từ V3/ed (unearthed), vì động từ chính của câu là "has reshaped".',
    distractorNotes:
      'B và D là phân từ chủ động nên sai nghĩa (cuốn sổ không tự khai quật); C tạo hai động từ chính chia thì trong cùng một câu đơn (was unearthed ... has reshaped).',
    vocab: [
      {
        match: 'manuscript',
        lemma: 'manuscript',
        pos: 'n',
        ipa: '/ˈmæn.jə.skrɪpt/',
        meaning: 'bản thảo viết tay cổ',
      },
      {
        match: 'decay',
        lemma: 'decay',
        pos: 'n',
        ipa: '/dɪˈkeɪ/',
        meaning: 'sự mục nát, phân hủy',
      },
      {
        match: 'accelerate',
        lemma: 'accelerate',
        pos: 'v',
        ipa: '/əkˈsel.ə.reɪt/',
        meaning: 'đẩy nhanh, thúc đẩy tiến độ',
      },
    ],
  },
  {
    id: 'hard-08',
    topicId: 'noun-phrase-participle',
    level: 'context',
    difficulty: 'Vận dụng cao',
    theme: 'Đô thị & Thích ứng khí hậu',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn đề Sở Hải Phòng 2025',
    passage:
      'Rapid concrete expansion has left many low-lying neighborhoods unable to absorb sudden monsoon cloudbursts. With municipal budgets already ______ by escalating flood-defense repairs, city engineers are turning to low-cost sponge-city parks. These [[permeable]] green basins capture stormwater naturally while filtering street [[runoff]] before it reaches local rivers. Early pilot districts have reported a sharp decline in seasonal road [[inundation]].',
    options: ['straining', 'to strain', 'strained', 'were strained'],
    correctIndex: 2,
    explanation:
      'Cấu trúc tuyệt đối "With + O + V3/ed" diễn tả trạng thái bị động (ngân sách thành phố đang bị kéo căng bởi chi phí sửa chữa), có tác nhân "by escalating flood-defense repairs" khẳng định thể bị động.',
    distractorNotes:
      'A sai vì straining là chủ động; B sai vì cấu trúc with + O + to V không diễn tả trạng thái bị tác động hiện hữu; D sai vì sau giới từ with không dùng động từ chia thì were strained.',
    vocab: [
      {
        match: 'permeable',
        lemma: 'permeable',
        pos: 'adj',
        ipa: '/ˈpɜː.mi.ə.bəl/',
        meaning: 'có tính thấm nước',
        note: 'permeable pavement/basins: mặt đường/hồ thấm nước',
      },
      {
        match: 'runoff',
        lemma: 'runoff',
        pos: 'n',
        ipa: '/ˈrʌn.ɒf/',
        meaning: 'dòng chảy tràn trên bề mặt',
      },
      {
        match: 'inundation',
        lemma: 'inundation',
        pos: 'n',
        ipa: '/ˌɪn.ʌnˈdeɪ.ʃən/',
        meaning: 'sự ngập lụt diện rộng',
      },
    ],
  },
  {
    id: 'hard-09',
    topicId: 'noun-phrase-participle',
    level: 'context',
    difficulty: 'Vận dụng cao',
    theme: 'Môi trường & Minh bạch',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn bẫy Sở Hà Nội 2025',
    passage:
      'Consumer advocacy groups have grown increasingly skeptical of vague carbon-neutral badges printed on everyday household goods. Having audited over forty corporate sustainability pledges for hidden omissions, ______. The findings triggered urgent calls for standardized disclosure rules across the retail and aviation sectors. Analysts believe mandatory lifecycle [[audits]] will quickly [[penalize]] companies that rely on [[unsubstantiated]] green slogans.',
    options: [
      'widespread discrepancies between advertised targets and actual emissions were uncovered',
      'the watchdog uncovered widespread discrepancies between advertised targets and actual emissions',
      'it became evident to the watchdog that advertised targets concealed rising emissions',
      'corporate sustainability reports were flagged by the watchdog for misleading shoppers',
    ],
    correctIndex: 1,
    explanation:
      'Mệnh đề phân từ hoàn thành "Having audited..." mang nghĩa chủ động nên chủ ngữ của mệnh đề chính bắt buộc phải là đối tượng thực hiện hành động kiểm toán ("the watchdog").',
    distractorNotes:
      'A, C và D đều mắc lỗi phân từ lơ lửng (dangling participle) vì các chủ ngữ "widespread discrepancies", "it" và "corporate sustainability reports" không thể tự thực hiện hành động "having audited".',
    vocab: [
      {
        match: 'audits',
        lemma: 'audit',
        pos: 'n',
        ipa: '/ˈɔː.dɪt/',
        meaning: 'cuộc kiểm toán, kiểm tra độc lập',
      },
      {
        match: 'penalize',
        lemma: 'penalize',
        pos: 'v',
        ipa: '/ˈpiː.nəl.aɪz/',
        meaning: 'trừng phạt, xử phạt',
      },
      {
        match: 'unsubstantiated',
        lemma: 'unsubstantiated',
        pos: 'adj',
        ipa: '/ˌʌn.səbˈstæn.ʃi.eɪ.tɪd/',
        meaning: 'không có căn cứ chứng minh',
      },
    ],
  },

  // ==================== 4. adv-v-vs-adj-n (hard-10..12) ====================
  {
    id: 'hard-10',
    topicId: 'adv-v-vs-adj-n',
    level: 'context',
    difficulty: 'Vận dụng',
    theme: 'An ninh mạng & Kỹ năng số',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn đề Sở Nam Định 2025',
    passage:
      'Teenagers routinely grant third-party photo filters unrestricted permission to access device contacts and location histories. Cybersecurity educators warn that [[harvesting]] such ______ personal data exposes young users to targeted identity theft. High schools are now [[embedding]] privacy-hygiene workshops into core digital-literacy modules. Teaching adolescents to read app permissions critically is far more effective than imposing [[blanket]] smartphone bans.',
    options: ['sensible', 'sensory', 'senseless', 'sensitive'],
    correctIndex: 3,
    explanation:
      'Tính từ "sensitive" (nhạy cảm, cần bảo mật cao) kết hợp chuẩn trong cụm cố định "sensitive personal data" (dữ liệu cá nhân nhạy cảm).',
    distractorNotes:
      'Bẫy từ dễ nhầm lẫn kinh điển: sensible (hợp lý, biết điều), sensory (thuộc giác quan) và senseless (vô nghĩa, bất tỉnh) đều sai nghĩa với "personal data".',
    vocab: [
      {
        match: 'harvesting',
        lemma: 'harvest',
        pos: 'v',
        ipa: '/ˈhɑː.vɪst/',
        meaning: 'thu thập dữ liệu hàng loạt',
        note: 'harvest personal data: thu thập dữ liệu cá nhân trái phép/hàng loạt',
      },
      {
        match: 'embedding',
        lemma: 'embed',
        pos: 'v',
        ipa: '/ɪmˈbed/',
        meaning: 'lồng ghép sâu, tích hợp vào',
      },
      {
        match: 'blanket',
        lemma: 'blanket',
        pos: 'adj',
        ipa: '/ˈblæŋ.kɪt/',
        meaning: 'đồng loạt, bao trùm không ngoại lệ',
        note: 'a blanket ban: lệnh cấm đồng loạt',
      },
    ],
  },
  {
    id: 'hard-11',
    topicId: 'adv-v-vs-adj-n',
    level: 'context',
    difficulty: 'Vận dụng cao',
    theme: 'Đạo đức AI & Y tế',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn đề Chuyên Phan Bội Châu',
    passage:
      "Before deploying diagnostic imaging models across rural clinics, hospital boards must verify how the software performs on rare clinical cases. Last month, an independent panel completed an ______ review of the algorithm's training datasets to uncover hidden demographic gaps. Although the inspection delayed the national rollout by eight weeks, medical ethicists [[applauded]] the cautious pace. Rushing unverified clinical software into [[triage]] wards could [[jeopardize]] patient safety.",
    options: ['exhausted', 'exhaustive', 'exhausting', 'exhaustible'],
    correctIndex: 1,
    explanation:
      'Tính từ "exhaustive" mang nghĩa "thấu đáo, toàn diện, không bỏ sót khía cạnh nào", tạo thành collocation chuẩn "an exhaustive review" (một cuộc rà soát toàn diện).',
    distractorNotes:
      'Exhausted (kiệt sức - chỉ người/tài nguyên), exhausting (gây mệt mỏi kiệt quệ) và exhaustible (có thể bị cạn kiệt như nhiên liệu) đều sai sắc thái học thuật.',
    vocab: [
      {
        match: 'applauded',
        lemma: 'applaud',
        pos: 'v',
        ipa: '/əˈplɔːd/',
        meaning: 'tán dương, hoan nghênh',
      },
      {
        match: 'triage',
        lemma: 'triage',
        pos: 'n',
        ipa: '/ˈtriː.ɑːʒ/',
        meaning: 'sự phân loại mức độ ưu tiên cấp cứu',
      },
      {
        match: 'jeopardize',
        lemma: 'jeopardize',
        pos: 'v',
        ipa: '/ˈdʒep.ə.daɪz/',
        meaning: 'gây nguy hại, đe dọa đến',
      },
    ],
  },
  {
    id: 'hard-12',
    topicId: 'adv-v-vs-adj-n',
    level: 'context',
    difficulty: 'Vận dụng cao',
    theme: 'Đô thị & Quy hoạch',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn bẫy Sở Hà Nội 2025',
    passage:
      'Planners once treated suburban commuter rail and neighborhood bike-sharing networks as rival transport investments. Recent ridership data prove instead that the two systems perform ______ roles in solving the chronic last-mile problem. When fare cards [[synchronize]] seamlessly across trains and shared e-bikes, car dependency drops steeply in outer districts. Integrated scheduling turns fragmented [[commutes]] into a single [[predictable]] daily journey.',
    options: ['complimentary', 'compliant', 'complementary', 'complicated'],
    correctIndex: 2,
    explanation:
      'Tính từ "complementary" (bổ trợ, bổ sung cho nhau) là đáp án đúng trong cụm "perform complementary roles" (đảm nhiệm các vai trò bổ trợ nhau).',
    distractorNotes:
      'Bẫy đồng âm kinh điển: complimentary (miễn phí hoặc mang tính khen ngợi) khác hoàn toàn complementary; compliant (tuân thủ) và complicated (phức tạp) lệch nghĩa ngữ cảnh.',
    vocab: [
      {
        match: 'synchronize',
        lemma: 'synchronize',
        pos: 'v',
        ipa: '/ˈsɪŋ.krə.naɪz/',
        meaning: 'đồng bộ hóa',
      },
      {
        match: 'commutes',
        lemma: 'commute',
        pos: 'n',
        ipa: '/kəˈmjuːt/',
        meaning: 'chặng đường đi làm/đi học hằng ngày',
      },
      {
        match: 'predictable',
        lemma: 'predictable',
        pos: 'adj',
        ipa: '/prɪˈdɪk.tə.bəl/',
        meaning: 'có thể dự đoán trước, ổn định',
      },
    ],
  },

  // ==================== 5. phrasal-verbs (hard-13..15) ====================
  {
    id: 'hard-13',
    topicId: 'phrasal-verbs',
    level: 'context',
    difficulty: 'Vận dụng',
    theme: 'Môi trường & Pháp lý',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn đề chính thức THPT QG 2025',
    passage:
      'Several fast-fashion retailers recently faced consumer boycotts after investigations revealed that their recycled fabric claims were severely exaggerated. In response, European trade authorities moved swiftly to ______ deceptive environmental advertising across digital storefronts. Companies must now archive [[verifiable]] supply-chain certificates before printing eco-friendly seals on product tags. Legal scholars view these [[stringent]] rules as a turning point for corporate [[accountability]].',
    options: [
      'fall back on',
      'clamp down on',
      'look down on',
      'come down with',
    ],
    correctIndex: 1,
    explanation:
      'Cụm động từ "clamp down on sth" mang nghĩa "siết chặt kiểm soát, trấn áp mạnh tay" (hành vi quảng cáo môi trường gian dối).',
    distractorNotes:
      'Fall back on (phải dựa vào phương án dự phòng), look down on (coi thường) và come down with (mắc bệnh nhẹ) đều sai nghĩa với bối cảnh quản lý thị trường.',
    vocab: [
      {
        match: 'verifiable',
        lemma: 'verifiable',
        pos: 'adj',
        ipa: '/ˈver.ɪ.faɪ.ə.bəl/',
        meaning: 'có thể kiểm chứng được',
      },
      {
        match: 'stringent',
        lemma: 'stringent',
        pos: 'adj',
        ipa: '/ˈstrɪn.dʒənt/',
        meaning: 'nghiêm ngặt, khắt khe',
      },
      {
        match: 'accountability',
        lemma: 'accountability',
        pos: 'n',
        ipa: '/əˌkaʊn.təˈbɪl.ə.ti/',
        meaning: 'trách nhiệm giải trình',
      },
    ],
  },
  {
    id: 'hard-14',
    topicId: 'phrasal-verbs',
    level: 'context',
    difficulty: 'Vận dụng cao',
    theme: 'Công nghệ & Quản trị AI',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn đề Sở Nghệ An 2025',
    passage:
      'International summits on artificial intelligence frequently produce lengthy ethical charters signed by leading technology laboratories. Yet policy researchers argue that effective governance ultimately ______ binding safety testing rather than voluntary goodwill pledges. Without independent red-teaming and clear liability rules, public [[skepticism]] toward generative platforms will continue to deepen. Trustworthy [[deployment]] depends on enforceable [[oversight]] from the earliest design stage.',
    options: [
      'boils down to',
      'measures up to',
      'stands up to',
      'faces up to',
    ],
    correctIndex: 0,
    explanation:
      'Cụm động từ "boil down to sth" mang nghĩa "suy cho cùng cốt lõi quy về điều gì", khớp hoàn toàn với phó từ "ultimately" và cấu trúc đối chiếu "rather than".',
    distractorNotes:
      'Measure up to (đạt chuẩn kỳ vọng), stand up to (chống chọi lại/đứng vững trước) và face up to (dũng cảm đối mặt với khó khăn) đều không phù hợp sắc thái đúc kết bản chất.',
    vocab: [
      {
        match: 'skepticism',
        lemma: 'skepticism',
        pos: 'n',
        ipa: '/ˈskep.tɪ.sɪ.zəm/',
        meaning: 'sự hoài nghi',
      },
      {
        match: 'deployment',
        lemma: 'deployment',
        pos: 'n',
        ipa: '/dɪˈplɔɪ.mənt/',
        meaning: 'sự triển khai ứng dụng thực tế',
      },
      {
        match: 'oversight',
        lemma: 'oversight',
        pos: 'n',
        ipa: '/ˈəʊ.və.saɪt/',
        meaning: 'sự giám sát quản lý',
      },
    ],
  },
  {
    id: 'hard-15',
    topicId: 'phrasal-verbs',
    level: 'context',
    difficulty: 'Vận dụng cao',
    theme: 'Kỹ thuật & Hạ tầng số',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn đề Sở Hải Phòng 2025',
    passage:
      'Before launching the citywide smart traffic-signal network, municipal engineers conducted three weeks of overnight shadow simulations. Those intensive trials gave technicians precious time to ______ remaining compatibility glitches between legacy cameras and cloud controllers. By resolving synchronization delays before live traffic entered the grid, the team prevented morning [[bottlenecks]] along arterial avenues. Commuters subsequently noticed smoother [[throughput]] even during heavy tropical [[downpours]].',
    options: ['pan out', 'wear out', 'branch out', 'iron out'],
    correctIndex: 3,
    explanation:
      'Ngoại cụm động từ "iron out sth" mang nghĩa "giải quyết dứt điểm những trục trặc, khúc mắc nhỏ còn tồn đọng" (iron out glitches/difficulties).',
    distractorNotes:
      'Pan out (diễn tiến tốt đẹp) và branch out (mở rộng sang lĩnh vực mới) là nội động từ không nhận tân ngữ trực tiếp; wear out mang nghĩa làm mòn hoặc kiệt sức.',
    vocab: [
      {
        match: 'bottlenecks',
        lemma: 'bottleneck',
        pos: 'n',
        ipa: '/ˈbɒt.əl.nek/',
        meaning: 'điểm nghẽn cổ chai',
      },
      {
        match: 'throughput',
        lemma: 'throughput',
        pos: 'n',
        ipa: '/ˈθruː.pʊt/',
        meaning: 'lưu lượng thông qua',
      },
      {
        match: 'downpours',
        lemma: 'downpour',
        pos: 'n',
        ipa: '/ˈdaʊn.pɔːr/',
        meaning: 'trận mưa như trút nước',
      },
    ],
  },

  // ==================== 6. connectors (hard-16..18) ====================
  {
    id: 'hard-16',
    topicId: 'connectors',
    level: 'context',
    difficulty: 'Vận dụng',
    theme: 'Xã hội & Giáo dục',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn đề Minh họa Bộ GD 2025',
    passage:
      'Access to high-speed home broadband still varies sharply between downtown neighborhoods and outlying industrial communes. ______ family income or district residency, every twelfth-grade student enrolled in the municipal program receives a subsidized offline study tablet. Teachers update [[curated]] practice banks weekly at community libraries so learners can download materials without mobile data charges. Education officers hope the scheme will narrow the [[persistent]] urban-rural [[achievement]] gap.',
    options: [
      'In case of',
      'On behalf of',
      'Irrespective of',
      'By virtue of',
    ],
    correctIndex: 2,
    explanation:
      'Cụm giới từ "Irrespective of + NP" mang nghĩa "bất kể, không phân biệt" (bất kể thu nhập gia đình hay nơi cư trú, mọi học sinh đều được nhận máy tính bảng).',
    distractorNotes:
      'In case of (phòng khi xảy ra), On behalf of (thay mặt cho) và By virtue of (nhờ vào) đều sai quan hệ logic với vế "every twelfth-grade student".',
    vocab: [
      {
        match: 'curated',
        lemma: 'curate',
        pos: 'v',
        ipa: '/kjʊəˈreɪt/',
        meaning: 'tuyển chọn, biên tập kỹ lưỡng',
      },
      {
        match: 'persistent',
        lemma: 'persistent',
        pos: 'adj',
        ipa: '/pəˈsɪs.tənt/',
        meaning: 'dai dẳng, kéo dài khó dứt',
      },
      {
        match: 'achievement',
        lemma: 'achievement',
        pos: 'n',
        ipa: '/əˈtʃiːv.mənt/',
        meaning: 'thành tích học tập',
        note: 'achievement gap: khoảng cách về thành tích',
      },
    ],
  },
  {
    id: 'hard-17',
    topicId: 'connectors',
    level: 'context',
    difficulty: 'Vận dụng cao',
    theme: 'Đô thị & Kinh tế nền tảng',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn bẫy Sở Hà Nội 2025',
    passage:
      'On-demand ride-hailing apps have transformed evening mobility in congested metropolitan centers across Southeast Asia. ______ urban residents appreciate the convenience of doorstep pick-ups, chronic curbside idling has forced councils to designate strict boarding zones. Drivers now pay modest [[surcharges]] if they linger in active bus lanes during rush hour. City planners argue that [[curbing]] unregulated [[curbside]] stops speeds up public transit for thousands of daily commuters.',
    options: ['Despite', 'However', 'Inasmuch as', 'Much as'],
    correctIndex: 3,
    explanation:
      'Liên từ nhượng bộ nâng cao "Much as + S + V" (mặc dù rất...) đứng đầu mệnh đề chỉ sự đối lập rõ ràng giữa lợi ích tiện lợi và hệ quả ùn tắc lề đường.',
    distractorNotes:
      'Despite chỉ đi với cụm danh từ/V-ing; However nếu làm liên từ nhượng bộ phải có tính từ/trạng từ đứng liền sau (However much); Inasmuch as mang nghĩa nguyên nhân ("bởi vì"), sai logic tương phản.',
    vocab: [
      {
        match: 'surcharges',
        lemma: 'surcharge',
        pos: 'n',
        ipa: '/ˈsɜː.tʃɑːdʒ/',
        meaning: 'khoản phụ phí, phí phạt bổ sung',
      },
      {
        match: 'curbing',
        lemma: 'curb',
        pos: 'v',
        ipa: '/kɜːb/',
        meaning: 'kiềm chế, hạn chế tình trạng tiêu cực',
      },
      {
        match: 'curbside',
        lemma: 'curbside',
        pos: 'adj',
        ipa: '/ˈkɜːb.saɪd/',
        meaning: 'sát lề đường, ven vỉa hè',
      },
    ],
  },
  {
    id: 'hard-18',
    topicId: 'connectors',
    level: 'context',
    difficulty: 'Vận dụng cao',
    theme: 'Bảo tồn di sản',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn đề Chuyên Phan Bội Châu',
    passage:
      'A private hospitality consortium recently applied to construct a twelve-story boutique tower directly beside a protected ancient citadel wall. Following geotechnical inspections, the heritage board rejected the application ______ deep basement excavation would destabilize centuries-old brick foundations. The developer has since proposed relocating the project three blocks away to an [[underutilized]] commercial plot. Preservationists hailed the ruling as a vital [[precedent]] against [[encroachment]] on historic buffer zones.',
    options: [
      'on the grounds that',
      'on condition that',
      'in the event that',
      'so that',
    ],
    correctIndex: 0,
    explanation:
      'Cụm liên từ trang trọng "on the grounds that + S + V" mang nghĩa "với lý do/cơ sở pháp lý rằng...", giải thích nguyên nhân hội đồng bác bỏ hồ sơ xây dựng.',
    distractorNotes:
      'On condition that (với điều kiện là), in the event that (trong trường hợp xảy ra) và so that (để mà - chỉ mục đích) đều sai hoàn toàn quan hệ nhân quả của quyết định từ chối.',
    vocab: [
      {
        match: 'underutilized',
        lemma: 'underutilized',
        pos: 'adj',
        ipa: '/ˌʌn.dəˈjuː.tɪ.laɪzd/',
        meaning: 'chưa được khai thác hết công suất',
      },
      {
        match: 'precedent',
        lemma: 'precedent',
        pos: 'n',
        ipa: '/ˈpres.ɪ.dənt/',
        meaning: 'tiền lệ pháp lý hoặc hành động',
        note: 'set/hail a vital precedent: tạo tiền lệ quan trọng',
      },
      {
        match: 'encroachment',
        lemma: 'encroachment',
        pos: 'n',
        ipa: '/ɪnˈkrəʊtʃ.mənt/',
        meaning: 'sự xâm lấn, lấn chiếm',
      },
    ],
  },

  // ==================== 7. correlatives (hard-19..21) ====================
  {
    id: 'hard-19',
    topicId: 'correlatives',
    level: 'context',
    difficulty: 'Vận dụng',
    theme: 'Chính sách Đô thị',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn đề Sở Bắc Ninh 2025',
    passage:
      'Municipal authorities spent months drafting a downtown low-emission zone aimed at curbing diesel particulate levels near elementary schools. Scarcely had the council unveiled the final enforcement map ______ regional freight associations petitioned for a six-month transition grace period. Logistics managers argued that small courier fleets needed extra time to [[lease]] compliant electric vans. Officials eventually agreed to [[stagger]] the rollout while expanding [[subsidized]] charging depots.',
    options: ['when', 'than', 'that', 'while'],
    correctIndex: 0,
    explanation:
      'Cặp tương quan đảo ngữ cố định là "Scarcely / Hardly + had + S + V3 + when + S + V(quá khứ đơn)" (vừa mới... thì...).',
    distractorNotes:
      'Bẫy kinh điển: "than" chỉ đi với "No sooner ... than"; "that" và "while" không đi cặp với cấu trúc đảo ngữ "Scarcely had...".',
    vocab: [
      {
        match: 'lease',
        lemma: 'lease',
        pos: 'v',
        ipa: '/liːs/',
        meaning: 'thuê dài hạn theo hợp đồng',
      },
      {
        match: 'stagger',
        lemma: 'stagger',
        pos: 'v',
        ipa: '/ˈstæɡ.ər/',
        meaning: 'phân bổ lệch pha theo từng giai đoạn',
        note: 'stagger the rollout: triển khai theo từng đợt nối tiếp',
      },
      {
        match: 'subsidized',
        lemma: 'subsidize',
        pos: 'v',
        ipa: '/ˈsʌb.sɪ.daɪz/',
        meaning: 'trợ giá, hỗ trợ tài chính',
      },
    ],
  },
  {
    id: 'hard-20',
    topicId: 'correlatives',
    level: 'context',
    difficulty: 'Vận dụng cao',
    theme: 'Tài chính Xanh & Minh bạch',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn đề chính thức THPT QG 2025',
    passage:
      'For years, several international airlines marketed voluntary carbon offsets as a painless way to neutralize long-haul emissions. Not until independent forensic auditors inspected the offshore forestry ledger ______ that nearly half the claimed conservation plots were already legally protected. The [[revelation]] wiped millions from broker valuations and prompted urgent regulatory [[reform]]. Climate economists now stress that direct [[abatement]] must replace questionable credit schemes.',
    options: [
      'investors realized',
      'did investors realize',
      'investors did realize',
      'realized investors',
    ],
    correctIndex: 1,
    explanation:
      'Cấu trúc đảo ngữ "Not until + [mệnh đề thời gian] + trợ động từ + S + V(nguyên mẫu)" bắt buộc đảo trợ động từ "did" lên trước chủ ngữ "investors" ở mệnh đề chính.',
    distractorNotes:
      'A và C không thực hiện đảo ngữ ở mệnh đề chính sau "Not until..."; D đảo trực tiếp động từ thường "realized" lên trước chủ ngữ mà thiếu trợ động từ "did".',
    vocab: [
      {
        match: 'revelation',
        lemma: 'revelation',
        pos: 'n',
        ipa: '/ˌrev.əˈleɪ.ʃən/',
        meaning: 'sự phanh phui, tiết lộ gây chấn động',
      },
      {
        match: 'reform',
        lemma: 'reform',
        pos: 'n',
        ipa: '/rɪˈfɔːm/',
        meaning: 'sự cải cách quy định',
      },
      {
        match: 'abatement',
        lemma: 'abatement',
        pos: 'n',
        ipa: '/əˈbeɪt.mənt/',
        meaning: 'sự cắt giảm trực tiếp (khí thải, ô nhiễm)',
      },
    ],
  },
  {
    id: 'hard-21',
    topicId: 'correlatives',
    level: 'context',
    difficulty: 'Vận dụng cao',
    theme: 'Kinh tế Gig & Lao động',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn bẫy Sở Hà Nội 2025',
    passage:
      'Digital platforms have enabled millions of young workers to earn flexible incomes through short-term delivery, coding, and design assignments. ______ the surge in non-standard gig contracts that labor ministries across Asia have begun drafting [[portable]] social-insurance frameworks. Under the proposed model, each platform contributes a tiny percentage per task into a worker-owned [[provident]] account. Policy advocates argue that portable benefits preserve scheduling freedom without leaving freelancers [[exposed]] to sudden medical bills.',
    options: [
      'Such rapid has been',
      'So rapidly has been',
      'So rapid has been',
      'So rapid it has been',
    ],
    correctIndex: 2,
    explanation:
      'Cấu trúc đảo ngữ nhấn mạnh kết quả: "So + ADJ + auxiliary + be + S + that..." ("So rapid has been the surge... that..."), vì động từ liên kết "be" đi với tính từ "rapid".',
    distractorNotes:
      'A sai vì "Such" không đứng trước tính từ trần "rapid"; B sai vì dùng trạng từ "rapidly" sau động từ nối "be"; D thừa chủ ngữ giả "it" bên cạnh chủ ngữ thật "the surge".',
    vocab: [
      {
        match: 'portable',
        lemma: 'portable',
        pos: 'adj',
        ipa: '/ˈpɔː.tə.bəl/',
        meaning: 'linh hoạt mang theo được giữa các nơi làm việc',
        note: 'portable benefits: phúc lợi gắn với người lao động thay vì một công ty',
      },
      {
        match: 'provident',
        lemma: 'provident',
        pos: 'adj',
        ipa: '/ˈprɒv.ɪ.dənt/',
        meaning: 'dự phòng, tiết kiệm cho tương lai',
        note: 'provident fund/account: quỹ phúc lợi dự phòng',
      },
      {
        match: 'exposed',
        lemma: 'exposed',
        pos: 'adj',
        ipa: '/ɪkˈspəʊzd/',
        meaning: 'dễ bị tổn thương, không có lớp bảo vệ',
      },
    ],
  },

  // ==================== 8. tenses-passive (hard-22..24) ====================
  {
    id: 'hard-22',
    topicId: 'tenses-passive',
    level: 'context',
    difficulty: 'Vận dụng',
    theme: 'Thích ứng Khí hậu',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn đề Sở Nghệ An 2025',
    passage:
      'Coastal provinces in the Mekong Delta have long battled aggressive shoreline loss driven by rising tides and upstream sediment decline. Before marine engineers installed submerged bamboo breakwaters in 2023, seasonal storm surges ______ the protective mangrove belt for nearly two decades. Within eighteen months of installation, trapped silt began creating calm [[mudflats]] where young saplings could take root. Local shrimp farmers now view nature-based [[barriers]] as a cost-effective alternative to rigid concrete [[seawalls]].',
    options: [
      'have been eroding',
      'were eroded',
      'will have eroded',
      'had been eroding',
    ],
    correctIndex: 3,
    explanation:
      'Thì quá khứ hoàn thành tiếp diễn (had been eroding) diễn tả quá trình xói lở kéo dài liên tục ("for nearly two decades") tính đến trước một mốc quá khứ cụ thể ("Before ... installed ... in 2023").',
    distractorNotes:
      'A sai thì hiện tại hoàn thành tiếp diễn vì có mốc quá khứ đã chấm dứt in 2023; B sai thể bị động (sóng bão là chủ thể gây xói lở); C sai hoàn toàn mốc tương lai.',
    vocab: [
      {
        match: 'mudflats',
        lemma: 'mudflat',
        pos: 'n',
        ipa: '/ˈmʌd.flæt/',
        meaning: 'bãi bồi bùn ven biển',
      },
      {
        match: 'barriers',
        lemma: 'barrier',
        pos: 'n',
        ipa: '/ˈbær.i.ər/',
        meaning: 'rào chắn, đê kè bảo vệ',
      },
      {
        match: 'seawalls',
        lemma: 'seawall',
        pos: 'n',
        ipa: '/ˈsiː.wɔːl/',
        meaning: 'tường chắn sóng bằng bê tông',
      },
    ],
  },
  {
    id: 'hard-23',
    topicId: 'tenses-passive',
    level: 'context',
    difficulty: 'Vận dụng cao',
    theme: 'An toàn Dữ liệu & Kỹ thuật',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn đề Sở Hải Phòng 2025',
    passage:
      'Air-quality monitoring stations around the industrial corridor normally transmit encrypted particulate readings every fifteen minutes. Because identical [[anomalous]] spikes appeared simultaneously across three offline units, forensic technicians concluded that the calibration logs ______ prior to the grid outage. Management immediately rotated cryptographic keys and isolated every field [[terminal]] from the central server. A full cybersecurity [[postmortem]] will be submitted to environmental regulators next Friday.',
    options: [
      'must have altered',
      'must alter',
      'must have been altered',
      'should be altered',
    ],
    correctIndex: 2,
    explanation:
      'Suy luận chắc chắn về một sự việc đã xảy ra trong quá khứ ("concluded ... prior to the grid outage") ở thể bị động (nhật ký hiệu chuẩn bị chỉnh sửa) dùng "must have been + V3/ed" (must have been altered).',
    distractorNotes:
      'A sai thể chủ động (nhật ký không tự chỉnh sửa); B sai cả thì quá khứ lẫn thể bị động; D mang nghĩa khuyến nghị hiện tại/tương lai, lệch hoàn toàn logic suy luận quá khứ.',
    vocab: [
      {
        match: 'anomalous',
        lemma: 'anomalous',
        pos: 'adj',
        ipa: '/əˈnɒm.ə.ləs/',
        meaning: 'bất thường, sai lệch khỏi quy luật',
      },
      {
        match: 'terminal',
        lemma: 'terminal',
        pos: 'n',
        ipa: '/ˈtɜː.mɪ.nəl/',
        meaning: 'thiết bị đầu cuối',
      },
      {
        match: 'postmortem',
        lemma: 'postmortem',
        pos: 'n',
        ipa: '/ˌpəʊstˈmɔː.təm/',
        meaning: 'báo cáo phân tích sự cố sau khi xảy ra',
      },
    ],
  },
  {
    id: 'hard-24',
    topicId: 'tenses-passive',
    level: 'context',
    difficulty: 'Vận dụng cao',
    theme: 'Giao thông Xanh',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn đề Chuyên Phan Bội Châu',
    passage:
      "Replacing an entire municipal bus system with brand-new electric coaches can strain regional capital budgets for years. Seeking a faster transition, the provincial transit authority ______ with modular lithium-iron batteries before the summer timetable took effect. The conversion cut depot maintenance costs by thirty percent while extending each vehicle's [[lifespan]] by nearly a decade. Neighboring cities are now sending engineering [[delegations]] to study the [[retrofit]] blueprint.",
    options: [
      'had its aging bus fleet retrofitting',
      'had its aging bus fleet retrofitted',
      'had its aging bus fleet to retrofit',
      'got its aging bus fleet retrofit',
    ],
    correctIndex: 1,
    explanation:
      'Cấu trúc bị động truyền khiến (causative passive) là "have/get + O(vật) + V3/ed" ("had its aging bus fleet retrofitted" = cho nâng cấp/lắp đặt lại đội xe buýt cũ).',
    distractorNotes:
      'A sai vì retrofitting là phân từ chủ động; C sai vì have + O(vật) không đi với to V; D thiếu hậu tố phân từ quá khứ -ed sau get + O(vật).',
    vocab: [
      {
        match: 'lifespan',
        lemma: 'lifespan',
        pos: 'n',
        ipa: '/ˈlaɪf.spæn/',
        meaning: 'vòng đời, tuổi thọ vận hành',
      },
      {
        match: 'delegations',
        lemma: 'delegation',
        pos: 'n',
        ipa: '/ˌdel.ɪˈɡeɪ.ʃən/',
        meaning: 'phái đoàn công tác',
      },
      {
        match: 'retrofit',
        lemma: 'retrofit',
        pos: 'n',
        ipa: '/ˈret.rəʊ.fɪt/',
        meaning: 'việc cải tạo, nâng cấp thiết bị mới lên hệ thống cũ',
      },
    ],
  },

  // ==================== 9. relative-noun-clauses (hard-25..27) ====================
  {
    id: 'hard-25',
    topicId: 'relative-noun-clauses',
    level: 'context',
    difficulty: 'Vận dụng',
    theme: 'Ngôn ngữ & Di sản',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn đề Minh họa Bộ GD 2025',
    passage:
      'Linguists estimate that hundreds of indigenous highland dialects risk vanishing within two generations as younger speakers migrate to cities. To counter this loss, an open-access voice archive relies on retired village storytellers, ______ the entire tonal pronunciation guide depends. Recordings are carefully [[annotated]] with regional idioms and ecological terms for medicinal plants. Public schools can now stream these [[spoken]] lessons free of charge to foster [[intergenerational]] pride.',
    options: [
      'on whom accuracy',
      'whose accuracy on',
      'on whose accuracy',
      'on which accuracy',
    ],
    correctIndex: 2,
    explanation:
      'Cụm động từ "depend on" đảo giới từ "on" lên trước đại từ quan hệ sở hữu "whose + N" ("on whose accuracy" = mà độ chính xác của họ là nền tảng phụ thuộc).',
    distractorNotes:
      'A sai vì whom không thể hiện quan hệ sở hữu trước danh từ accuracy; B đặt sai vị trí giới từ on ra sau danh từ; D sai vì which không thay thế sở hữu cách cho danh từ chỉ người storytellers.',
    vocab: [
      {
        match: 'annotated',
        lemma: 'annotate',
        pos: 'v',
        ipa: '/ˈæn.ə.teɪt/',
        meaning: 'chú giải, ghi chú chi tiết',
      },
      {
        match: 'spoken',
        lemma: 'spoken',
        pos: 'adj',
        ipa: '/ˈspəʊ.kən/',
        meaning: 'dạng khẩu ngữ, truyền miệng',
      },
      {
        match: 'intergenerational',
        lemma: 'intergenerational',
        pos: 'adj',
        ipa: '/ˌɪn.tə.dʒen.əˈreɪ.ʃən.əl/',
        meaning: 'xuyên thế hệ, giữa các thế hệ',
      },
    ],
  },
  {
    id: 'hard-26',
    topicId: 'relative-noun-clauses',
    level: 'context',
    difficulty: 'Vận dụng cao',
    theme: 'Khoa học Thần kinh & Học tập',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn bẫy Sở Hà Nội 2025',
    passage:
      'Many high-school students study with messaging windows, short-video feeds, and revision slides open side by side. Recent neuroimaging trials directly challenge the popular assumption ______ rapid task-switching sharpens adolescent cognitive flexibility. In fact, switching attention every few minutes leaves measurable [[residue]] that slows deep analytical reading. Learning psychologists recommend timed [[uninterrupted]] study blocks to rebuild sustained mental [[stamina]].',
    options: ['that', 'which', 'what', 'where'],
    correctIndex: 0,
    explanation:
      'Mệnh đề phía sau ("rapid task-switching sharpens adolescent cognitive flexibility") đã đầy đủ Chủ - Vị - Tân ngữ, nên đây là mệnh đề đồng cách (appositive noun clause) bổ nghĩa cho danh từ "assumption", bắt buộc dùng liên từ "that".',
    distractorNotes:
      'Bẫy kinh điển: nhiều thí sinh thấy danh từ chỉ vật "assumption" liền chọn "which", nhưng "which" chỉ làm đại từ thay thế thành phần thiếu trong mệnh đề quan hệ; "what" và "where" sai hoàn toàn chức năng.',
    vocab: [
      {
        match: 'residue',
        lemma: 'residue',
        pos: 'n',
        ipa: '/ˈrez.ɪ.dʒuː/',
        meaning: 'dư âm, phần tồn đọng (attention residue: dư chấn phân tâm)',
      },
      {
        match: 'uninterrupted',
        lemma: 'uninterrupted',
        pos: 'adj',
        ipa: '/ˌʌn.ɪn.təˈrʌp.tɪd/',
        meaning: 'liên tục, không bị gián đoạn',
      },
      {
        match: 'stamina',
        lemma: 'stamina',
        pos: 'n',
        ipa: '/ˈstæm.ɪ.nə/',
        meaning: 'sức bền, khả năng chịu đựng lâu dài',
      },
    ],
  },
  {
    id: 'hard-27',
    topicId: 'relative-noun-clauses',
    level: 'context',
    difficulty: 'Vận dụng cao',
    theme: 'Pháp lý AI & Tuyển dụng',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn đề Sở Nam Định 2025',
    passage:
      'Draft digital-rights legislation sets clear safeguards whenever employers rely on automated video-interview scoring software. If an algorithm rejects a shortlisted candidate without human review, the applicant may request a manual reassessment, ______ the company must deliver a written explanation within seven working days. Legal scholars note that this [[recourse]] prevents black-box models from silently [[entrenching]] workplace bias. Most major human-resources vendors have already begun building [[auditable]] appeal portals.',
    options: [
      'in that case',
      'which case',
      'in what case',
      'in which case',
    ],
    correctIndex: 3,
    explanation:
      'Cụm mệnh đề quan hệ nối tiếp "in which case" ("trong trường hợp đó") liên kết hợp lệ hai mệnh đề sau dấu phẩy, thay thế cho toàn bộ tình huống điều kiện nêu trước đó.',
    distractorNotes:
      'A tạo lỗi nối phẩy sai ngữ pháp (comma splice) vì "in that case" không phải đại từ quan hệ; B thiếu giới từ "in"; C dùng sai từ nghi vấn "what".',
    vocab: [
      {
        match: 'recourse',
        lemma: 'recourse',
        pos: 'n',
        ipa: '/rɪˈkɔːs/',
        meaning: 'quyền khiếu nại, biện pháp viện đến để bảo vệ quyền lợi',
      },
      {
        match: 'entrenching',
        lemma: 'entrench',
        pos: 'v',
        ipa: '/ɪnˈtrentʃ/',
        meaning: 'củng cố ăn sâu, làm cố hữu (thường dùng với định kiến)',
      },
      {
        match: 'auditable',
        lemma: 'auditable',
        pos: 'adj',
        ipa: '/ˈɔː.dɪ.tə.bəl/',
        meaning: 'có thể kiểm tra, đối chiếu minh bạch',
      },
    ],
  },

  // ==================== 10. conditionals-subjunctive (hard-28..30) ====================
  {
    id: 'hard-28',
    topicId: 'conditionals-subjunctive',
    level: 'context',
    difficulty: 'Vận dụng',
    theme: 'Cộng đồng & Bảo tồn',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn đề Sở Bắc Ninh 2025',
    passage:
      'When severe autumn floods inundated the craft valley in 2022, traditional silk-weaving workshops lost nearly all their wooden looms overnight. ______ an emergency micro-grant pooled by regional alumni networks, dozens of family studios would have shut down permanently that winter. Today, those revived cooperatives export naturally dyed scarves to boutique buyers across Japan and Europe. Their [[comeback]] illustrates how swift [[grassroots]] solidarity can rescue [[endangered]] local livelihoods.',
    options: [
      'If it had been for',
      'Had it not been for',
      'Should it not have been for',
      'Were it not to have been for',
    ],
    correctIndex: 1,
    explanation:
      'Đảo ngữ điều kiện loại 3 phủ định "Had it not been for + NP, S + would have + V3" mang nghĩa "Nếu không có... (trong quá khứ), thì đã...".',
    distractorNotes:
      'A thiếu phủ định "not" làm đảo ngược nghĩa câu; C và D đều sai cấu trúc chuẩn của đảo ngữ câu điều kiện loại 3.',
    vocab: [
      {
        match: 'comeback',
        lemma: 'comeback',
        pos: 'n',
        ipa: '/ˈkʌm.bæk/',
        meaning: 'sự hồi sinh, sự trở lại mạnh mẽ',
      },
      {
        match: 'grassroots',
        lemma: 'grassroots',
        pos: 'adj',
        ipa: '/ˌɡrɑːsˈruːts/',
        meaning: 'xuất phát từ cộng đồng cơ sở',
      },
      {
        match: 'endangered',
        lemma: 'endangered',
        pos: 'adj',
        ipa: '/ɪnˈdeɪn.dʒəd/',
        meaning: 'đứng trước nguy cơ mai một, biến mất',
      },
    ],
  },
  {
    id: 'hard-29',
    topicId: 'conditionals-subjunctive',
    level: 'context',
    difficulty: 'Vận dụng cao',
    theme: 'Quy hoạch & Di sản',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn đề Chuyên Phan Bội Châu',
    passage:
      'Resident committees reviewed the completed commuter-station plaza with mixed feelings after construction wrapped up last winter. Neighborhood elders would rather the municipal developer ______ the century-old banyan courtyard instead of paving the entire square with granite tiles. Without mature canopy shade, afternoon surface temperatures across the open [[concourse]] climb sharply during May heatwaves. Civic architects have since pledged to [[reintroduce]] native [[foliage]] in upcoming phase-two upgrades.',
    options: [
      'retained',
      'has retained',
      'would retain',
      'had retained',
    ],
    correctIndex: 3,
    explanation:
      'Cấu trúc giả định trái với quá khứ "S1 + would rather + S2 + had + V3/ed" diễn tả mong muốn/tiếc nuối về hành động người khác đã làm trong quá khứ ("last winter").',
    distractorNotes:
      'A (quá khứ đơn) dùng cho ước muốn trái với hiện tại hoặc tương lai; B sai thức giả định; C không dùng "would" trong mệnh đề phụ sau "would rather + S2".',
    vocab: [
      {
        match: 'concourse',
        lemma: 'concourse',
        pos: 'n',
        ipa: '/ˈkɒŋ.kɔːs/',
        meaning: 'sảnh rộng, khoảng sân tập trung ở nhà ga',
      },
      {
        match: 'reintroduce',
        lemma: 'reintroduce',
        pos: 'v',
        ipa: '/ˌriː.ɪn.trəˈdʒuːs/',
        meaning: 'đưa trở lại, khôi phục lại',
      },
      {
        match: 'foliage',
        lemma: 'foliage',
        pos: 'n',
        ipa: '/ˈfəʊ.li.ɪdʒ/',
        meaning: 'tán lá, thảm cây xanh',
      },
    ],
  },
  {
    id: 'hard-30',
    topicId: 'conditionals-subjunctive',
    level: 'context',
    difficulty: 'Vận dụng cao',
    theme: 'Du lịch Bền vững & Đạo đức',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn đề chính thức THPT QG 2025',
    passage:
      'Luxury coastal developments often rely on idyllic aerial photographs to attract high-spending international holidaymakers. In its glossy promotional brochure, the resort chain marketed the reclaimed lagoon as though the displaced artisanal fishing hamlet ______ there at all. Investigative journalists quickly [[corroborated]] resident accounts using archival shoreline maps from a decade earlier. Responsible tourism [[certifications]] now weigh community [[consent]] alongside carbon metrics.',
    options: [
      'had never existed',
      'has never existed',
      'never exists',
      'would never exist',
    ],
    correctIndex: 0,
    explanation:
      'Cấu trúc giả định "as though / as if + S + had + V3/ed" diễn tả tình huống không có thật xảy ra trước hành động ở quá khứ ("marketed ... as though ... had never existed").',
    distractorNotes:
      'B và C dùng thì hiện tại nên không diễn tả giả định trái thực tế quá khứ; D dùng sai dạng "would + V" sau "as though" cho sự việc đã diễn ra trước đó.',
    vocab: [
      {
        match: 'corroborated',
        lemma: 'corroborate',
        pos: 'v',
        ipa: '/kəˈrɒb.ə.reɪt/',
        meaning: 'chứng thực, củng cố bằng chứng cứ',
      },
      {
        match: 'certifications',
        lemma: 'certification',
        pos: 'n',
        ipa: '/ˌsɜː.tɪ.fɪˈkeɪ.ʃən/',
        meaning: 'chứng nhận đạt chuẩn',
      },
      {
        match: 'consent',
        lemma: 'consent',
        pos: 'n',
        ipa: '/kənˈsent/',
        meaning: 'sự đồng thuận, chấp thuận',
      },
    ],
  },

  // ==================== 11. gerunds-infinitives (hard-31..33) ====================
  {
    id: 'hard-31',
    topicId: 'gerunds-infinitives',
    level: 'context',
    difficulty: 'Vận dụng',
    theme: 'Kinh tế Gig & Quyền lao động',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn đề Sở Hải Phòng 2025',
    passage:
      'Algorithmic dispatch apps promise delivery couriers total flexibility over when and where they choose to log on. In practice, riders across major cities increasingly object to ______ by opaque rating systems that automatically penalize brief rest breaks. Worker collectives are calling for [[transparent]] appeal channels whenever accounts face sudden deactivation. Labor economists warn that algorithmic [[surveillance]] can erode job satisfaction even when hourly [[earnings]] appear competitive.',
    options: [
      'being monitored',
      'be monitored',
      'monitoring',
      'to be monitored',
    ],
    correctIndex: 0,
    explanation:
      'Cụm "object to" có "to" là giới từ nên đi với V-ing; đồng thời tác nhân "by opaque rating systems" đòi hỏi thể bị động của danh động từ là "being + V3/ed" (being monitored).',
    distractorNotes:
      'Bẫy kép rất hay gặp: B và D nhầm "to" là dấu hiệu động từ nguyên mẫu (hoặc lặp thừa "to"); C sai thể chủ động (tài xế bị giám sát chứ không tự giám sát hệ thống).',
    vocab: [
      {
        match: 'transparent',
        lemma: 'transparent',
        pos: 'adj',
        ipa: '/trænˈspær.ənt/',
        meaning: 'minh bạch, rõ ràng',
      },
      {
        match: 'surveillance',
        lemma: 'surveillance',
        pos: 'n',
        ipa: '/sɜːˈveɪ.ləns/',
        meaning: 'sự giám sát chặt chẽ',
      },
      {
        match: 'earnings',
        lemma: 'earnings',
        pos: 'n',
        ipa: '/ˈɜː.nɪŋz/',
        meaning: 'thu nhập kiếm được',
      },
    ],
  },
  {
    id: 'hard-32',
    topicId: 'gerunds-infinitives',
    level: 'context',
    difficulty: 'Vận dụng cao',
    theme: 'An ninh mạng & Đạo đức Công nghệ',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn bẫy Sở Hà Nội 2025',
    passage:
      'Lawmakers summoned senior executives from a smart-speaker manufacturer after leaked invoices linked the firm to offshore advertising networks. During the televised inquiry, the chief operating officer emphatically denied ______ customer voice transcripts to third-party data brokers two years earlier. Consumer advocates countered by presenting [[timestamped]] transfer logs verified by independent forensic specialists. The hearing underscored growing public demand for [[enforceable]] digital [[consent]] laws.',
    options: [
      'to have sold',
      'to sell',
      'having sold',
      'being sold',
    ],
    correctIndex: 2,
    explanation:
      'Động từ "deny" luôn đi với danh động từ; để nhấn mạnh hành động đã hoàn tất trước thời điểm phủ nhận ("two years earlier") ở thể chủ động, ta dùng danh động từ hoàn thành "having + V3/ed" (having sold).',
    distractorNotes:
      'A và B sai vì "deny" không đi với động từ nguyên mẫu "to V / to have V3"; D sai nghĩa bị động (lãnh đạo bị bán thay vì đã bán dữ liệu).',
    vocab: [
      {
        match: 'timestamped',
        lemma: 'timestamped',
        pos: 'adj',
        ipa: '/ˈtaɪm.stæmpt/',
        meaning: 'có gắn dấu mốc thời gian xác thực',
      },
      {
        match: 'enforceable',
        lemma: 'enforceable',
        pos: 'adj',
        ipa: '/ɪnˈfɔː.sə.bəl/',
        meaning: 'có tính cưỡng chế thi hành được',
      },
      {
        match: 'consent',
        lemma: 'consent',
        pos: 'n',
        ipa: '/kənˈsent/',
        meaning: 'sự đồng ý rõ ràng của người dùng',
      },
    ],
  },
  {
    id: 'hard-33',
    topicId: 'gerunds-infinitives',
    level: 'context',
    difficulty: 'Vận dụng cao',
    theme: 'Năng lượng & Chính sách',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn đề Sở Nghệ An 2025',
    passage:
      'Severe drought across central river basins pushed hydroelectric reservoirs well below seasonal safety thresholds last spring. Facing imminent evening blackouts, grid operators had no alternative but ______ non-essential industrial smelting lines during peak evening hours. Emergency solar imports from neighboring provinces helped [[stabilize]] hospital and residential power supplies within forty-eight hours. Energy planners now prioritize grid-scale battery [[storage]] to buffer extreme [[hydrological]] swings.',
    options: ['suspending', 'to suspend', 'suspend', 'suspended'],
    correctIndex: 1,
    explanation:
      'Cấu trúc cố định "have no alternative / choice / option but + to V" mang nghĩa "không còn lựa chọn nào khác ngoài việc phải làm gì", bắt buộc dùng nguyên mẫu có to (to suspend).',
    distractorNotes:
      'A nhầm với "cannot help + V-ing"; C nhầm với "cannot help but + V-bare" hoặc "do nothing but + V-bare"; D sai dạng quá khứ phân từ.',
    vocab: [
      {
        match: 'stabilize',
        lemma: 'stabilize',
        pos: 'v',
        ipa: '/ˈsteɪ.bə.laɪz/',
        meaning: 'ổn định lại',
      },
      {
        match: 'storage',
        lemma: 'storage',
        pos: 'n',
        ipa: '/ˈstɔː.rɪdʒ/',
        meaning: 'hệ thống lưu trữ (điện năng)',
        note: 'grid-scale battery storage: hệ thống pin lưu trữ quy mô lưới điện',
      },
      {
        match: 'hydrological',
        lemma: 'hydrological',
        pos: 'adj',
        ipa: '/ˌhaɪ.drəˈlɒdʒ.ɪ.kəl/',
        meaning: 'thuộc về thủy văn, nguồn nước',
      },
    ],
  },

  // ==================== 12. collocations-prepositions (hard-34..36) ====================
  {
    id: 'hard-34',
    topicId: 'collocations-prepositions',
    level: 'context',
    difficulty: 'Vận dụng',
    theme: 'Đạo đức AI & Y tế',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn đề Minh họa Bộ GD 2025',
    passage:
      'Competition among healthcare-technology startups has accelerated the release of AI-assisted diagnostic tools across private clinics. Nevertheless, clinical oversight boards insist that patient safety must always ______ commercial deployment speed when approving new screening software. Rigorous multi-hospital trials may slow initial market [[adoption]], yet they prevent costly misdiagnoses later. Physicians emphasize that human [[judgment]] should remain the final [[arbiter]] in complex treatment decisions.',
    options: [
      'make allowance for',
      'keep pace with',
      'give rise to',
      'take precedence over',
    ],
    correctIndex: 3,
    explanation:
      'Cụm cố định học thuật "take precedence over sth" mang nghĩa "được đặt lên ưu tiên hàng đầu hơn điều gì" (an toàn bệnh nhân phải được ưu tiên hơn tốc độ thương mại hóa).',
    distractorNotes:
      'Make allowance for (chiếu cố, dự phòng cho), keep pace with (theo kịp tốc độ) và give rise to (gây ra, dẫn đến) đều sai quan hệ ưu tiên giữa hai vế.',
    vocab: [
      {
        match: 'adoption',
        lemma: 'adoption',
        pos: 'n',
        ipa: '/əˈdɒp.ʃən/',
        meaning: 'sự tiếp nhận, áp dụng rộng rãi',
      },
      {
        match: 'judgment',
        lemma: 'judgment',
        pos: 'n',
        ipa: '/ˈdʒʌdʒ.mənt/',
        meaning: 'sự phán đoán chuyên môn',
      },
      {
        match: 'arbiter',
        lemma: 'arbiter',
        pos: 'n',
        ipa: '/ˈɑː.bɪ.tər/',
        meaning: 'người phân xử, trọng tài quyết định cuối cùng',
      },
    ],
  },
  {
    id: 'hard-35',
    topicId: 'collocations-prepositions',
    level: 'context',
    difficulty: 'Vận dụng cao',
    theme: 'Tiêu dùng Xanh & Du lịch',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn bẫy Sở Hà Nội 2025',
    passage:
      'Online booking platforms frequently highlight eco-lodge badges without independently verifying waste-treatment practices on site. Travelers who booked the heavily advertised island retreat soon discovered that the glossy brochure ______ little resemblance to the congested, litter-strewn bay they encountered. Disappointed guests posted [[geotagged]] photographs that quickly went viral on sustainable-travel forums. Industry watchdogs now urge booking portals to [[revoke]] badges following verified [[breaches]] of environmental standards.',
    options: ['held', 'bore', 'cast', 'drew'],
    correctIndex: 1,
    explanation:
      'Cụm từ cố định "bear (little / no / close) resemblance to sth" mang nghĩa "có (ít / không / nhiều) nét giống với cái gì"; chia quá khứ đơn theo ngữ cảnh là "bore".',
    distractorNotes:
      'Hold, cast và draw không kết hợp thành collocation với danh từ "resemblance to" (thường gặp: cast doubt on, draw a distinction/comparison, hold sway over).',
    vocab: [
      {
        match: 'geotagged',
        lemma: 'geotagged',
        pos: 'adj',
        ipa: '/ˈdʒiː.əʊ.tæɡd/',
        meaning: 'được gắn tọa độ địa lý xác thực',
      },
      {
        match: 'revoke',
        lemma: 'revoke',
        pos: 'v',
        ipa: '/rɪˈvəʊk/',
        meaning: 'thu hồi, tước bỏ (giấy phép, chứng nhận)',
      },
      {
        match: 'breaches',
        lemma: 'breach',
        pos: 'n',
        ipa: '/briːtʃ/',
        meaning: 'hành vi vi phạm quy chuẩn',
      },
    ],
  },
  {
    id: 'hard-36',
    topicId: 'collocations-prepositions',
    level: 'context',
    difficulty: 'Vận dụng cao',
    theme: 'Khí hậu & Nông nghiệp',
    bank: 'hard-exam',
    sourceTag: 'Chuẩn đề Sở Nam Định 2025',
    passage:
      'Unusually dry El Nino conditions allowed brackish seawater to push more than fifty kilometers inland along southern tributaries this spring. Prolonged saltwater intrusion has ______ havoc on specialty fruit orchards that historically relied on fresh river irrigation. Agricultural institutes are rushing to distribute [[salt-tolerant]] rootstock varieties alongside low-pressure drip kits. Without sustained upstream water [[coordination]], fragile delta [[ecosystems]] will face recurring seasonal shocks.',
    options: ['inflicted', 'dealt', 'wreaked', 'triggered'],
    correctIndex: 2,
    explanation:
      'Cụm từ cố định chuẩn xác là "wreak havoc on sth" (gây tàn phá nặng nề lên cái gì), chia hiện tại hoàn thành là "has wreaked havoc on".',
    distractorNotes:
      'Inflict đi với damage/harm/pain; deal đi với a blow to; trigger đi với a crisis/reaction; chỉ duy nhất động từ wreak kết hợp chuẩn với "havoc on".',
    vocab: [
      {
        match: 'salt-tolerant',
        lemma: 'salt-tolerant',
        pos: 'adj',
        ipa: '/ˌsɔːltˈtɒl.ər.ənt/',
        meaning: 'chịu mặn tốt',
      },
      {
        match: 'coordination',
        lemma: 'coordination',
        pos: 'n',
        ipa: '/kəʊˌɔː.dɪˈneɪ.ʃən/',
        meaning: 'sự điều phối, phối hợp đồng bộ',
      },
      {
        match: 'ecosystems',
        lemma: 'ecosystem',
        pos: 'n',
        ipa: '/ˈiː.kəʊ.sɪs.təm/',
        meaning: 'hệ sinh thái',
      },
    ],
  },
];

/**
 * Advanced 6-blank Advertisement / Leaflet cloze tests (cloze-11..cloze-16)
 * modeling the hardest 2025-2026 THPT QG official & provincial mock exams.
 */
export const HARD_CLOZE_TESTS: ClozeTest[] = [
  // ==================== cloze-11: Advertisement (Arts & Heritage) ====================
  {
    id: 'cloze-11',
    order: 11,
    title: 'Triển lãm Di sản và Thiết kế Đương đại Hà Nội',
    genre: 'Advertisement',
    theme: 'Văn hóa & Di sản',
    headline: 'HANOI CONTEMPORARY HERITAGE & DESIGN BIENNALE',
    sourceTag: 'Chuẩn đề chính thức THPT QG 2025',
    tier: 'advanced',
    recommendedMinutes: 8,
    passage:
      'Step into a vibrant dialogue between ancient Vietnamese craftsmanship and forward-looking spatial design this November! Hosted inside a restored French-era rail depot, the Hanoi Biennale presents ___(1)___ alongside experimental bamboo pavilions and sound installations. Spanning twelve [[immersive]] galleries, the program highlights over ninety works ___(2)___ by leading museum specialists from Hanoi, Kyoto, and Milan.\n\nEach evening, visitors can attend live kiln demonstrations, panel debates on heritage [[preservation]], and masterclasses that culminate ___(3)___ a [[collaborative]] lantern showcase across the courtyard. Whether you admire delicate [[calligraphy]] or sustainable architectural models, every pavilion celebrates genuine ___(4)___ excellence rooted in local materials.\n\nOur festival is deeply committed to ___(5)___ endangered guild techniques for a new generation of creative [[entrepreneurs]]. Collectors and art enthusiasts will also enjoy a rare opportunity to ___(6)___ signed limited-edition prints directly from emerging studio artists. Reserve your timed-entry pass online today to guarantee priority access to opening-night [[dialogues]] and guided [[curatorial]] tours!',
    questions: [
      {
        number: 1,
        grammarFocus: 'Trật tự từ & Cụm danh từ',
        difficulty: 'Vận dụng',
        options: [
          'an acclaimed internationally contemporary lacquer showcase',
          'an internationally acclaimed contemporary lacquer showcase',
          'a contemporary internationally acclaimed lacquer showcase',
          'an internationally contemporary acclaimed showcase lacquer',
        ],
        correctIndex: 1,
        explanation:
          'Trật tự chuẩn của cụm danh từ học thuật: Mạo từ (an) + Trạng từ (internationally) + Phân từ tính từ (acclaimed) + Tính từ thời đại (contemporary) + Danh từ phụ chất liệu (lacquer) + Danh từ chính (showcase).',
        distractorNotes:
          'A đặt trạng từ internationally sau phân từ acclaimed; C đưa contemporary lên trước cụm đánh giá; D đảo sai vị trí danh từ chính showcase.',
      },
      {
        number: 2,
        grammarFocus: 'Rút gọn MĐQH (Phân từ)',
        difficulty: 'Vận dụng',
        options: ['curating', 'are curated', 'to curate', 'curated'],
        correctIndex: 3,
        explanation:
          'Rút gọn mệnh đề quan hệ mang nghĩa bị động ("works which are curated by leading museum specialists") dùng quá khứ phân từ V3/ed (curated).',
        distractorNotes:
          'A sai vì curating là phân từ chủ động; B tạo hai động từ chính chia thì trong cùng một câu (highlights ... are curated); C dùng to V không hợp ngữ cảnh bị động có "by".',
      },
      {
        number: 3,
        grammarFocus: 'Giới từ & Collocations',
        difficulty: 'Vận dụng cao',
        options: ['in', 'with', 'to', 'on'],
        correctIndex: 0,
        explanation:
          'Động từ học thuật "culminate in sth" mang nghĩa "lên đến đỉnh điểm bằng, kết thúc trọn vẹn bằng một sự kiện nổi bật".',
        distractorNotes:
          'Các giới từ with, to và on không đi với động từ culminate trong tiếng Anh học thuật chuẩn.',
      },
      {
        number: 4,
        grammarFocus: 'Từ loại (Word Form)',
        difficulty: 'Vận dụng',
        options: ['artisans', 'artistically', 'artisanal', 'artistry'],
        correctIndex: 2,
        explanation:
          'Trước danh từ "excellence" (sự xuất sắc) cần một tính từ bổ nghĩa: "artisanal" (thuộc về thủ công mỹ nghệ tinh xảo).',
        distractorNotes:
          'Artisans là danh từ số nhiều chỉ nghệ nhân không đứng bổ nghĩa trực tiếp cho excellence; artistically là trạng từ; artistry là danh từ chỉ tài năng nghệ thuật.',
      },
      {
        number: 5,
        grammarFocus: 'Danh động từ sau giới từ to',
        difficulty: 'Vận dụng cao',
        options: ['revive', 'reviving', 'revived', 'be revived'],
        correctIndex: 1,
        explanation:
          'Cấu trúc cố định "be committed to + V-ing" có "to" là giới từ, nên bắt buộc dùng danh động từ chủ động "reviving" (hồi sinh các kỹ thuật làng nghề).',
        distractorNotes:
          'Bẫy kinh điển: A và D nhầm "to" là dấu hiệu nguyên mẫu (to V); C sai dạng quá khứ phân từ đứng sau giới từ.',
      },
      {
        number: 6,
        grammarFocus: 'Từ vựng ngữ cảnh dễ nhầm lẫn',
        difficulty: 'Vận dụng cao',
        options: ['inquire', 'require', 'conspire', 'acquire'],
        correctIndex: 3,
        explanation:
          'Động từ "acquire" (mua được, sưu tầm, sở hữu được) phù hợp chính xác với tân ngữ "signed limited-edition prints" trong ngữ cảnh triển lãm nghệ thuật.',
        distractorNotes:
          'Bẫy hình thức gần giống (-quire/-spire): inquire (hỏi thăm), require (đòi hỏi) và conspire (âm mưu) đều lệch nghĩa hoàn toàn.',
      },
    ],
    vocab: [
      {
        match: 'immersive',
        lemma: 'immersive',
        pos: 'adj',
        ipa: '/ɪˈmɜː.sɪv/',
        meaning: 'đắm chìm, tương tác đa giác quan',
      },
      {
        match: 'preservation',
        lemma: 'preservation',
        pos: 'n',
        ipa: '/ˌprez.əˈveɪ.ʃən/',
        meaning: 'sự bảo tồn, gìn giữ nguyên vẹn',
      },
      {
        match: 'collaborative',
        lemma: 'collaborative',
        pos: 'adj',
        ipa: '/kəˈlæb.ə.rə.tɪv/',
        meaning: 'mang tính hợp tác, đồng sáng tạo',
      },
      {
        match: 'calligraphy',
        lemma: 'calligraphy',
        pos: 'n',
        ipa: '/kəˈlɪɡ.rə.fi/',
        meaning: 'nghệ thuật thư pháp',
      },
      {
        match: 'entrepreneurs',
        lemma: 'entrepreneur',
        pos: 'n',
        ipa: '/ˌɒn.trə.prəˈnɜːr/',
        meaning: 'nhà khởi nghiệp sáng tạo',
      },
      {
        match: 'dialogues',
        lemma: 'dialogue',
        pos: 'n',
        ipa: '/ˈdaɪ.ə.lɒɡ/',
        meaning: 'buổi đối thoại, tọa đàm chuyên sâu',
      },
      {
        match: 'curatorial',
        lemma: 'curatorial',
        pos: 'adj',
        ipa: '/ˌkjʊə.rəˈtɔː.ri.əl/',
        meaning: 'thuộc về công tác giám tuyển triển lãm',
      },
    ],
  },

  // ==================== cloze-12: Public Notice (Digital Banking Security) ====================
  {
    id: 'cloze-12',
    order: 12,
    title: 'Thông báo Nâng cấp Xác thực Sinh trắc học Ngân hàng Số',
    genre: 'Public Notice',
    theme: 'Công nghệ & An ninh mạng',
    headline: 'NATIONAL DIGITAL BANKING BIOMETRIC VERIFICATION UPDATE',
    sourceTag: 'Chuẩn đề Sở Hải Phòng 2025',
    tier: 'advanced',
    recommendedMinutes: 8,
    passage:
      'Dear Valued Account Holders, as online payment volumes reach record highs, cybercriminals are deploying increasingly [[sophisticated]] phishing links to trigger ___(1)___ fund transfers. Starting July 1, all domestic retail banks will enforce ___(2)___ designed to shield customer savings around the clock.\n\nUnder the updated security framework, any single transfer ___(3)___ ten million dong, or cumulative daily payments above twenty million dong, will require live facial verification matched against chip-embedded national identity records. This upgrade is implemented in strict compliance ___(4)___ central bank directives on digital financial resilience and [[encrypted]] identity storage.\n\nTo avoid ___(5)___ of high-value e-wallet transactions during peak billing cycles, please update your mobile banking application and scan your identity chip before June 25. Remember that bank officers will never request one-time [[passcodes]] or remote screen-sharing links that could ___(6)___ your personal [[credentials]]. Visit our nearest branch or verified [[hotline]] if you require hands-on technical [[assistance]].',
    questions: [
      {
        number: 1,
        grammarFocus: 'Từ loại (Word Form)',
        difficulty: 'Vận dụng',
        options: ['fraudulent', 'fraud', 'fraudulently', 'defraud'],
        correctIndex: 0,
        explanation:
          'Trước cụm danh từ "fund transfers" cần một tính từ bổ nghĩa: "fraudulent" (gian lận, lừa đảo -> fraudulent fund transfers).',
        distractorNotes:
          'Fraud là danh từ; fraudulently là trạng từ; defraud là động từ (lừa gạt ai), đều sai vị trí từ loại trước danh từ.',
      },
      {
        number: 2,
        grammarFocus: 'Trật tự từ & Cụm danh từ',
        difficulty: 'Vận dụng cao',
        options: [
          'a biometric newly mandated verification protocol',
          'a newly verification mandated biometric protocol',
          'a newly mandated biometric verification protocol',
          'a protocol newly mandated biometric verification',
        ],
        correctIndex: 2,
        explanation:
          'Trật tự chuẩn: Mạo từ (a) + Trạng từ (newly) + Phân từ tính từ (mandated) + Tính từ phân loại (biometric) + Danh từ phụ (verification) + Danh từ chính (protocol).',
        distractorNotes:
          'A chèn biometric vào trước newly mandated; B tách rời trạng từ newly khỏi phân từ mandated; D đảo danh từ chính protocol lên đầu.',
      },
      {
        number: 3,
        grammarFocus: 'Rút gọn MĐQH (Phân từ chủ động)',
        difficulty: 'Vận dụng',
        options: ['exceeded', 'exceeds', 'to exceed', 'exceeding'],
        correctIndex: 3,
        explanation:
          'Rút gọn mệnh đề quan hệ mang nghĩa chủ động ("any single transfer which exceeds ten million dong") dùng hiện tại phân từ V-ing (exceeding), vì động từ chính của câu là "will require".',
        distractorNotes:
          'A sai thể bị động; B tạo hai động từ chia thì trong một mệnh đề không có đại từ quan hệ; C dùng to V không diễn tả đặc tính định lượng đang xét.',
      },
      {
        number: 4,
        grammarFocus: 'Giới từ & Collocations',
        difficulty: 'Vận dụng cao',
        options: ['to', 'with', 'for', 'by'],
        correctIndex: 1,
        explanation:
          'Cụm giới từ hành chính cố định "in (strict) compliance with sth" mang nghĩa "tuân thủ nghiêm ngặt quy định/chỉ thị nào".',
        distractorNotes:
          'To, for và by không kết hợp với danh từ compliance (dễ nhầm với "in accordance with" cũng đi với with, khác "adherence to").',
      },
      {
        number: 5,
        grammarFocus: 'Danh động từ bị động (Passive Gerund)',
        difficulty: 'Vận dụng cao',
        options: [
          'being locked out',
          'to be locked out',
          'locking out',
          'be locked out',
        ],
        correctIndex: 0,
        explanation:
          'Động từ "avoid" bắt buộc theo sau bởi V-ing; xét nghĩa bị động (tránh bị khóa quyền thực hiện giao dịch giá trị cao) ta chọn "being locked out".',
        distractorNotes:
          'B và D sai vì avoid không đi với động từ nguyên mẫu; C là dạng chủ động (tự đi khóa người khác) nên sai logic với chủ ngữ khách hàng.',
      },
      {
        number: 6,
        grammarFocus: 'Từ vựng ngữ cảnh dễ nhầm lẫn',
        difficulty: 'Vận dụng cao',
        options: ['comprise', 'compensate', 'compromise', 'compliment'],
        correctIndex: 2,
        explanation:
          'Động từ "compromise" trong ngữ cảnh an ninh mạng mang nghĩa "làm tổn hại, làm lộ lọt, đe dọa tính bảo mật" (compromise personal credentials).',
        distractorNotes:
          'Bẫy nhóm từ bắt đầu bằng comp-: comprise (bao gồm), compensate (bồi thường) và compliment (khen ngợi) đều sai hoàn toàn nghĩa bảo mật.',
      },
    ],
    vocab: [
      {
        match: 'sophisticated',
        lemma: 'sophisticated',
        pos: 'adj',
        ipa: '/səˈfɪs.tɪ.keɪ.tɪd/',
        meaning: 'tinh vi, phức tạp',
      },
      {
        match: 'encrypted',
        lemma: 'encrypt',
        pos: 'v',
        ipa: '/ɪnˈkrɪpt/',
        meaning: 'mã hóa bảo mật',
      },
      {
        match: 'passcodes',
        lemma: 'passcode',
        pos: 'n',
        ipa: '/ˈpæs.kəʊd/',
        meaning: 'mã xác thực, mật mã một lần',
      },
      {
        match: 'credentials',
        lemma: 'credential',
        pos: 'n',
        ipa: '/krɪˈden.ʃəl/',
        meaning: 'thông tin xác thực đăng nhập',
      },
      {
        match: 'hotline',
        lemma: 'hotline',
        pos: 'n',
        ipa: '/ˈhɒt.laɪn/',
        meaning: 'đường dây nóng hỗ trợ',
      },
      {
        match: 'assistance',
        lemma: 'assistance',
        pos: 'n',
        ipa: '/əˈsɪs.təns/',
        meaning: 'sự hỗ trợ kỹ thuật',
      },
    ],
  },

  // ==================== cloze-13: Advertisement (Gig Economy & Freelance) ====================
  {
    id: 'cloze-13',
    order: 13,
    title: 'Gói Phúc lợi Linh hoạt cho Lao động Tự do',
    genre: 'Advertisement',
    theme: 'Kinh tế số & Việc làm',
    headline: 'FLEXSHIELD: PORTABLE BENEFITS FOR INDEPENDENT CREATORS',
    sourceTag: 'Chuẩn đề Chuyên Phan Bội Châu',
    tier: 'advanced',
    recommendedMinutes: 8,
    passage:
      'Are you a freelance designer, independent software developer, or digital illustrator tired of sacrificing financial security for career freedom? Introducing FlexShield, ___(1)___ built specifically for modern solo professionals across Southeast Asia. Most independent workers are accustomed to ___(2)___ unpredictable project cycles, yet a single unexpected hospital stay can [[derail]] months of disciplined savings.\n\nFlexShield pools thousands of verified freelancers into [[transparent]] group tiers ___(3)___ by nationally licensed insurers. Members unlock comprehensive outpatient coverage, income-protection [[stipends]], and retirement [[annuities]] ___(4)___ a fraction of conventional individual policy premiums. Our automated invoicing dashboard even sets aside small micro-contributions during high-billing months to cushion against seasonal income ___(5)___.\n\nBest of all, your coverage moves seamlessly across every client contract, allowing you to ___(6)___ complete [[autonomy]] over your creative schedule. Join over twenty thousand independent [[specialists]] who refuse to choose between workplace [[flexibility]] and long-term peace of mind!',
    questions: [
      {
        number: 1,
        grammarFocus: 'Trật tự từ & Cụm danh từ',
        difficulty: 'Vận dụng',
        options: [
          'a portable tailor-made benefits package',
          'a benefits tailor-made portable package',
          'a package tailor-made portable benefits',
          'a tailor-made portable benefits package',
        ],
        correctIndex: 3,
        explanation:
          'Trật tự chuẩn: Mạo từ (a) + Tính từ ghép chỉ đánh giá/độ phù hợp (tailor-made) + Tính từ tính năng (portable) + Danh từ phụ (benefits) + Danh từ chính (package).',
        distractorNotes:
          'A đảo portable lên trước tính từ đánh giá tailor-made; B đưa danh từ phụ benefits lên đầu; C đảo danh từ chính package ra trước các bổ ngữ.',
      },
      {
        number: 2,
        grammarFocus: 'Danh động từ sau giới từ to',
        difficulty: 'Vận dụng cao',
        options: ['weather', 'weathering', 'weathered', 'to weather'],
        correctIndex: 1,
        explanation:
          'Cấu trúc "be accustomed to + V-ing" (quen với việc gì) có "to" là giới từ; động từ "weather" nghĩa bóng là "vượt qua sóng gió/biến động", chia V-ing là "weathering".',
        distractorNotes:
          'A và D nhầm "to" là động từ nguyên mẫu; C sai dạng phân từ quá khứ.',
      },
      {
        number: 3,
        grammarFocus: 'Rút gọn MĐQH (Phân từ bị động)',
        difficulty: 'Vận dụng cao',
        options: ['backed', 'backing', 'are backed', 'which backed'],
        correctIndex: 0,
        explanation:
          'Rút gọn mệnh đề quan hệ bị động ("group tiers which are backed by nationally licensed insurers") dùng quá khứ phân từ V3/ed (backed = được bảo trợ/hậu thuẫn bởi).',
        distractorNotes:
          'B sai thể chủ động; C tạo hai động từ chính chia thì trong cùng một câu (pools ... are backed); D sai nghĩa chủ động sau đại từ quan hệ.',
      },
      {
        number: 4,
        grammarFocus: 'Giới từ & Cụm cố định',
        difficulty: 'Vận dụng cao',
        options: ['in', 'by', 'at', 'on'],
        correctIndex: 2,
        explanation:
          'Cụm cố định chỉ mức giá/tỷ lệ chi phí: "at a fraction of sth" (với mức giá chỉ bằng một phần nhỏ so với...).',
        distractorNotes:
          'In, by và on không đi trong thành ngữ chỉ mức giá "at a fraction of the cost/premium".',
      },
      {
        number: 5,
        grammarFocus: 'Từ loại (Word Form)',
        difficulty: 'Vận dụng',
        options: ['volatile', 'volatilize', 'volatiles', 'volatility'],
        correctIndex: 3,
        explanation:
          'Sau danh từ phụ "income" cần một danh từ chính không đếm được tạo thành cụm "income volatility" (sự biến động thu nhập).',
        distractorNotes:
          'Volatile là tính từ; volatilize là động từ (làm bay hơi); volatiles chỉ các hợp chất hóa học dễ bay hơi, sai ngữ cảnh tài chính.',
      },
      {
        number: 6,
        grammarFocus: 'Từ vựng ngữ cảnh dễ nhầm lẫn',
        difficulty: 'Vận dụng cao',
        options: ['detain', 'retain', 'abstain', 'pertain'],
        correctIndex: 1,
        explanation:
          'Động từ "retain" (duy trì, giữ lại) kết hợp chuẩn với tân ngữ trừu tượng "complete autonomy" (giữ toàn quyền tự chủ).',
        distractorNotes:
          'Bẫy nhóm động từ đuôi -tain: detain (giam giữ), abstain (kiêng/bỏ phiếu trắng - đi với from) và pertain (liên quan đến - đi với to) đều sai nghĩa và cấu trúc.',
      },
    ],
    vocab: [
      {
        match: 'derail',
        lemma: 'derail',
        pos: 'v',
        ipa: '/ˌdiːˈreɪl/',
        meaning: 'làm trật bánh, phá vỡ kế hoạch tài chính',
      },
      {
        match: 'transparent',
        lemma: 'transparent',
        pos: 'adj',
        ipa: '/trænˈspær.ənt/',
        meaning: 'minh bạch, công khai rõ ràng',
      },
      {
        match: 'stipends',
        lemma: 'stipend',
        pos: 'n',
        ipa: '/ˈstaɪ.pend/',
        meaning: 'khoản trợ cấp định kỳ',
      },
      {
        match: 'annuities',
        lemma: 'annuity',
        pos: 'n',
        ipa: '/əˈnjuː.ə.ti/',
        meaning: 'niên kim, khoản chi trả hưu trí định kỳ',
      },
      {
        match: 'autonomy',
        lemma: 'autonomy',
        pos: 'n',
        ipa: '/ɔːˈtɒn.ə.mi/',
        meaning: 'quyền tự chủ, sự độc lập',
      },
      {
        match: 'specialists',
        lemma: 'specialist',
        pos: 'n',
        ipa: '/ˈspeʃ.əl.ɪst/',
        meaning: 'chuyên gia trong lĩnh vực cụ thể',
      },
      {
        match: 'flexibility',
        lemma: 'flexibility',
        pos: 'n',
        ipa: '/ˌflek.səˈbɪl.ə.ti/',
        meaning: 'sự linh hoạt',
      },
    ],
  },

  // ==================== cloze-14: Leaflet (Greenwashing Guide) ====================
  {
    id: 'cloze-14',
    order: 14,
    title: 'Cẩm nang Nhận diện Tẩy xanh trong Tiêu dùng Hiện đại',
    genre: 'Leaflet',
    theme: 'Môi trường & Tiêu dùng xanh',
    headline: "SPOTTING GREENWASHING: A CITIZEN'S VERIFICATION GUIDE",
    sourceTag: 'Chuẩn đề chính thức THPT QG 2025',
    tier: 'advanced',
    recommendedMinutes: 8,
    passage:
      'Walk down any supermarket aisle today and you will encounter leafy logos, pastel cartons, and ___(1)___ sweeping environmental promises. Yet independent consumer watchdogs warn that many eye-catching eco-labels [[disguise]] business-as-usual pollution. This practical leaflet equips everyday shoppers to ___(2)___ polished marketing tactics before opening their wallets.\n\nWatch out for vague buzzwords. Phrases like "eco-conscious" or "planet-friendly" carry zero legal weight unless paired with [[audited]] supply-chain metrics. Too many corporations merely pay ___(3)___ service to climate targets while quietly expanding single-use packaging or fossil-fuel extraction. ___(4)___ trusting front-of-pack slogans at face value, flip the box over to look for recognized third-party [[certifications]] and concrete ingredient [[traceability]].\n\nDemand measurable proof. Forward-thinking regulators now require brands to ___(5)___ bold net-zero pledges with annual emissions [[disclosures]] covering both manufacturing and shipping. Support independent consumer portals that run an open grading framework ___(6)___ ordinary buyers can compare genuine product [[footprints]] side by side. Informed choices turn everyday purchasing power into [[tangible]] climate action!',
    questions: [
      {
        number: 1,
        grammarFocus: 'Từ hạn định & Lượng từ',
        difficulty: 'Vận dụng',
        options: ['another', 'others', 'other', 'the others'],
        correctIndex: 2,
        explanation:
          'Trước cụm danh từ đếm được số nhiều không xác định ("sweeping environmental promises") ta dùng từ hạn định "other" (những lời hứa môi trường khác).',
        distractorNotes:
          'Another chỉ đi với danh từ đếm được số ít; others và the others là đại từ đứng độc lập, không đứng trước danh từ.',
      },
      {
        number: 2,
        grammarFocus: 'Phrasal Verbs nâng cao',
        difficulty: 'Vận dụng cao',
        options: ['see through', 'put through', 'pull through', 'go through'],
        correctIndex: 0,
        explanation:
          'Cụm động từ "see through sth" mang nghĩa "nhìn thấu, phát hiện ra bản chất đánh lừa của chiêu trò/mánh khóe" (see through polished marketing tactics).',
        distractorNotes:
          'Put through (nối máy điện thoại/khiến ai trải qua), pull through (vượt qua cơn bạo bệnh/khủng hoảng) và go through (trải qua/kiểm tra kỹ) đều lệch sắc thái "vạch trần chiêu trò".',
      },
      {
        number: 3,
        grammarFocus: 'Thành ngữ & Collocations (Idiom)',
        difficulty: 'Vận dụng cao',
        options: ['mouth', 'tongue', 'ear', 'lip'],
        correctIndex: 3,
        explanation:
          'Thành ngữ học thuật kinh điển "pay lip service to sth" mang nghĩa "ủng hộ suông ngoài miệng, nói cho có mà không hành động thực chất".',
        distractorNotes:
          'Mouth, tongue và ear là các danh từ nhiễu cùng trường bộ phận cơ thể nhưng không cấu thành thành ngữ với "pay ... service to".',
      },
      {
        number: 4,
        grammarFocus: 'Liên từ & Cụm giới từ nâng cao',
        difficulty: 'Vận dụng',
        options: ['On account of', 'Rather than', 'In addition to', 'Regardless of'],
        correctIndex: 1,
        explanation:
          'Cụm "Rather than + V-ing" (thay vì tin mù quáng vào khẩu hiệu mặt trước, hãy lật hộp kiểm tra...) diễn tả sự lựa chọn thay thế hợp lý.',
        distractorNotes:
          'On account of (bởi vì), In addition to (bên cạnh việc) và Regardless of (bất kể) đều sai quan hệ đối lập hành động khuyên làm vs không nên làm.',
      },
      {
        number: 5,
        grammarFocus: 'Từ vựng ngữ cảnh B2-C1',
        difficulty: 'Vận dụng cao',
        options: ['substitute', 'subordinate', 'substantiate', 'subside'],
        correctIndex: 2,
        explanation:
          'Động từ "substantiate" mang nghĩa "chứng minh, củng cố tuyên bố bằng bằng chứng/số liệu xác thực" (substantiate pledges with disclosures).',
        distractorNotes:
          'Bẫy nhóm từ tiền tố sub-: substitute (thay thế), subordinate (đặt phụ thuộc dưới) và subside (lắng xuống, giảm bớt - nội động từ) đều sai nghĩa.',
      },
      {
        number: 6,
        grammarFocus: 'Cấu trúc ngữ pháp (Trạng từ quan hệ)',
        difficulty: 'Vận dụng cao',
        options: ['whereby', 'which', 'what', 'whom'],
        correctIndex: 0,
        explanation:
          'Trạng từ quan hệ trang trọng "whereby" (= by which / through which: qua đó, nhờ đó) nối danh từ "an open grading framework" với mệnh đề đầy đủ phía sau.',
        distractorNotes:
          'Which cần có giới từ đi kèm (by/through which) vì mệnh đề sau đã đủ Chủ-Vị-Tân ngữ; what không có danh từ tiền ngữ; whom chỉ dùng cho người.',
      },
    ],
    vocab: [
      {
        match: 'disguise',
        lemma: 'disguise',
        pos: 'v',
        ipa: '/dɪsˈɡaɪz/',
        meaning: 'ngụy trang, che đậy bản chất thật',
      },
      {
        match: 'audited',
        lemma: 'audit',
        pos: 'v',
        ipa: '/ˈɔː.dɪt/',
        meaning: 'được kiểm toán, thẩm định độc lập',
      },
      {
        match: 'certifications',
        lemma: 'certification',
        pos: 'n',
        ipa: '/ˌsɜː.tɪ.fɪˈkeɪ.ʃən/',
        meaning: 'chứng chỉ, giấy chứng nhận chuẩn',
      },
      {
        match: 'traceability',
        lemma: 'traceability',
        pos: 'n',
        ipa: '/ˌtreɪ.səˈbɪl.ə.ti/',
        meaning: 'khả năng truy xuất nguồn gốc',
      },
      {
        match: 'disclosures',
        lemma: 'disclosure',
        pos: 'n',
        ipa: '/dɪˈskləʊ.ʒər/',
        meaning: 'báo cáo công khai minh bạch số liệu',
      },
      {
        match: 'footprints',
        lemma: 'footprint',
        pos: 'n',
        ipa: '/ˈfʊt.prɪnt/',
        meaning: 'dấu chân carbon, mức độ tác động môi trường',
      },
      {
        match: 'tangible',
        lemma: 'tangible',
        pos: 'adj',
        ipa: '/ˈtæn.dʒə.bəl/',
        meaning: 'hữu hình, thiết thực, đo đếm được',
      },
    ],
  },

  // ==================== cloze-15: Leaflet (Mental Resilience) ====================
  {
    id: 'cloze-15',
    order: 15,
    title: 'Tờ rơi Rèn luyện Sức bền Tinh thần trước Áp lực Thi cử',
    genre: 'Leaflet',
    theme: 'Sức khỏe tinh thần & Giáo dục',
    headline: 'BUILDING MENTAL RESILIENCE UNDER EXAM PRESSURE',
    sourceTag: 'Chuẩn bẫy Sở Hà Nội 2025',
    tier: 'advanced',
    recommendedMinutes: 8,
    passage:
      'High-stakes university entrance exams test far more than memorized formulas; they challenge your emotional [[equilibrium]] over months of sustained revision. Adopting evidence-based recovery habits early can ___(1)___ chronic academic burnout while keeping your analytical recall razor-sharp.\n\nProtect your sleep architecture. ___(2)___ lasting progress is achieved when candidates sacrifice deep rest for frantic midnight cramming, as sleep [[deprivation]] impairs working memory the very next morning. Meanwhile, constant comparison with curated online study logs takes a heavy ___(3)___ on adolescent self-confidence, turning healthy ambition into [[paralyzing]] self-doubt.\n\nReframe mock-exam setbacks. ___(4)___ mounting score anxiety, treat every diagnostic test as a map of fixable blind spots rather than a final [[verdict]] on your potential. Ignoring persistent [[insomnia]] or skipping meals proves deeply ___(5)___ to long-term concentration and immune [[resilience]]. ___(6)___ warning signs of emotional exhaustion persist for more than two weeks, reach out promptly to a school counselor or trusted mentor for structured [[guidance]].',
    questions: [
      {
        number: 1,
        grammarFocus: 'Phrasal Verbs nâng cao',
        difficulty: 'Vận dụng',
        options: ['call off', 'ward off', 'set off', 'show off'],
        correctIndex: 1,
        explanation:
          'Cụm động từ "ward off sth" mang nghĩa "đẩy lùi, ngăn ngừa nguy cơ/tình trạng tiêu cực" (ward off chronic academic burnout).',
        distractorNotes:
          'Call off (hủy bỏ sự kiện), set off (khởi hành/kích hoạt) và show off (khoe khoang) đều sai nghĩa với tân ngữ "burnout".',
      },
      {
        number: 2,
        grammarFocus: 'Từ hạn định & Lượng từ',
        difficulty: 'Vận dụng cao',
        options: ['Few', 'Many', 'Several', 'Little'],
        correctIndex: 3,
        explanation:
          'Danh từ "progress" là danh từ không đếm được đi với động từ số ít "is achieved", nên chỉ "Little" (hầu như không có tiến bộ bền vững nào) là đúng ngữ pháp và nghĩa.',
        distractorNotes:
          'Few, Many và Several đều chỉ đi với danh từ đếm được số nhiều và động từ số nhiều.',
      },
      {
        number: 3,
        grammarFocus: 'Collocations & Thành ngữ',
        difficulty: 'Vận dụng cao',
        options: ['toll', 'fee', 'fare', 'fine'],
        correctIndex: 0,
        explanation:
          'Thành ngữ cố định "take a (heavy) toll on sb/sth" mang nghĩa "gây tổn hại nặng nề, bào mòn sức khỏe hoặc tinh thần của ai".',
        distractorNotes:
          'Bẫy nhóm danh từ chỉ chi phí/tiền phạt: fee (học phí/lệ phí), fare (tiền vé tàu xe) và fine (tiền phạt hành chính) đều không kết hợp với "take a heavy ... on".',
      },
      {
        number: 4,
        grammarFocus: 'Cụm giới từ nối nâng cao',
        difficulty: 'Vận dụng cao',
        options: [
          'By means of',
          'In lieu of',
          'In the face of',
          'For the sake of',
        ],
        correctIndex: 2,
        explanation:
          'Cụm giới từ "In the face of + NP" mang nghĩa "đối mặt với (khó khăn, áp lực, lo âu ngày càng tăng)".',
        distractorNotes:
          'By means of (bằng phương tiện), In lieu of (thay thế cho) và For the sake of (vì lợi ích của) đều sai logic ngữ cảnh đối diện áp lực thi cử.',
      },
      {
        number: 5,
        grammarFocus: 'Từ vựng ngữ cảnh B2-C1',
        difficulty: 'Vận dụng',
        options: [
          'instrumental',
          'detrimental',
          'monumental',
          'fundamental',
        ],
        correctIndex: 1,
        explanation:
          'Tính từ "detrimental (to sth)" mang nghĩa "gây hại, bất lợi nghiêm trọng đối với" (bỏ bữa và mất ngủ gây hại cho sự tập trung).',
        distractorNotes:
          'Bẫy nhóm tính từ hậu tố -mental: instrumental (đóng vai trò then chốt giúp ích), monumental (to lớn mang tính bước ngoặt) và fundamental (nền tảng cốt lõi) đều trái nghĩa tiêu cực cần điền.',
      },
      {
        number: 6,
        grammarFocus: 'Đảo ngữ câu điều kiện loại 1',
        difficulty: 'Vận dụng cao',
        options: ['Were', 'Had', 'Unless', 'Should'],
        correctIndex: 3,
        explanation:
          'Đảo ngữ điều kiện loại 1 trang trọng "Should + S + V(nguyên mẫu), V(mệnh lệnh)" dùng với động từ nguyên mẫu "persist" (nếu các dấu hiệu kiệt sức kéo dài hơn hai tuần, hãy liên hệ chuyên viên tư vấn).',
        distractorNotes:
          'Were đi với to V/Adj/NP; Had đi với V3/ed (loại 3); Unless mang nghĩa phủ định ("trừ phi") làm ngược hoàn toàn lời khuyên.',
      },
    ],
    vocab: [
      {
        match: 'equilibrium',
        lemma: 'equilibrium',
        pos: 'n',
        ipa: '/ˌiː.kwɪˈlɪb.ri.əm/',
        meaning: 'trạng thái cân bằng tâm lý',
      },
      {
        match: 'deprivation',
        lemma: 'deprivation',
        pos: 'n',
        ipa: '/ˌdep.rɪˈveɪ.ʃən/',
        meaning: 'tình trạng thiếu hụt nghiêm trọng (sleep deprivation: thiếu ngủ)',
      },
      {
        match: 'paralyzing',
        lemma: 'paralyze',
        pos: 'v',
        ipa: '/ˈpær.ə.laɪz/',
        meaning: 'làm tê liệt, khiến không thể hành động',
      },
      {
        match: 'verdict',
        lemma: 'verdict',
        pos: 'n',
        ipa: '/ˈvɜː.dɪkt/',
        meaning: 'phán quyết, kết luận cuối cùng',
      },
      {
        match: 'insomnia',
        lemma: 'insomnia',
        pos: 'n',
        ipa: '/ɪnˈsɒm.ni.ə/',
        meaning: 'chứng mất ngủ kéo dài',
      },
      {
        match: 'resilience',
        lemma: 'resilience',
        pos: 'n',
        ipa: '/rɪˈzɪl.jəns/',
        meaning: 'sức bền, khả năng phục hồi trước áp lực',
      },
      {
        match: 'guidance',
        lemma: 'guidance',
        pos: 'n',
        ipa: '/ˈɡaɪ.dəns/',
        meaning: 'sự định hướng, tư vấn chuyên môn',
      },
    ],
  },

  // ==================== cloze-16: Short Report (Climate Adaptation & Urban Heat) ====================
  {
    id: 'cloze-16',
    order: 16,
    title: 'Báo cáo Ngắn về Đảo nhiệt Đô thị và Thích ứng Khí hậu',
    genre: 'Short Report',
    theme: 'Khí hậu & Đô thị thông minh',
    headline: 'URBAN HEAT ISLANDS: ADAPTIVE MICRO-CLIMATE REPORT',
    sourceTag: 'Chuẩn đề Sở Nghệ An 2025',
    tier: 'advanced',
    recommendedMinutes: 8,
    passage:
      'Over the past decade, satellite thermal mapping has documented a sharp divergence between rural greenery and dense metropolitan cores. Expansive asphalt highways and glass office towers ___(1)___ nocturnal heat retention, leaving downtown wards up to five degrees warmer after sunset. ___(2)___ daytime workers exposed to hazardous heat stress are outdoor delivery riders, construction crews, and street vendors.\n\nIn response, municipal councils across southern coastal cities have pledged to ___(3)___ investments in shaded pedestrian corridors and cooling water-mist stations ahead of the next dry season. Early pilot districts that replaced dark parking lots with [[permeable]] stone pavers and native canopy strips have already begun to ___(4)___ tangible fruit in lower clinic admissions for heat [[exhaustion]].\n\n___(5)___ reflective cool-roof coatings on public schools, expanded pocket parks trimmed peak street-level temperatures by 3.2 degrees during recent heatwaves. The regional adaptation roadmap also funds sixteen neighborhood cooling pavilions, ___(6)___ are powered entirely by rooftop solar [[microgrids]] to remain operational during grid surges. Urban climatologists conclude that integrating passive [[biophilic]] design into every zoning [[ordinance]] is now indispensable for [[livable]] tropical cities.',
    questions: [
      {
        number: 1,
        grammarFocus: 'Từ vựng ngữ cảnh B2-C1',
        difficulty: 'Vận dụng',
        options: ['exacerbate', 'alleviate', 'ameliorate', 'rehabilitate'],
        correctIndex: 0,
        explanation:
          'Động từ "exacerbate" mang nghĩa "làm trầm trọng thêm" (đường nhựa và tháp kính làm trầm trọng thêm tình trạng tích nhiệt ban đêm).',
        distractorNotes:
          'Alleviate (làm dịu bớt), ameliorate (cải thiện tình trạng xấu) và rehabilitate (phục hồi chức năng/cải tạo) đều mang nghĩa tích cực, trái ngược với hệ quả nóng thêm 5 độ.',
      },
      {
        number: 2,
        grammarFocus: 'Lượng từ & Sự hòa hợp',
        difficulty: 'Vận dụng cao',
        options: [
          'A great deal of',
          'Much of',
          'A high proportion of',
          'Every',
        ],
        correctIndex: 2,
        explanation:
          'Cụm lượng từ "A high proportion of + N(đếm được số nhiều) + V(số nhiều)" khớp chuẩn với chủ ngữ số nhiều "daytime workers ... are".',
        distractorNotes:
          'A great deal of và Much of chỉ đi với danh từ không đếm được; Every đi với danh từ đếm được số ít và động từ số ít.',
      },
      {
        number: 3,
        grammarFocus: 'Phrasal Verbs nâng cao',
        difficulty: 'Vận dụng cao',
        options: ['pass out', 'die down', 'back down', 'step up'],
        correctIndex: 3,
        explanation:
          'Ngoại cụm động từ "step up sth" mang nghĩa "đẩy mạnh, tăng cường quy mô" (step up investments = đẩy mạnh đầu tư).',
        distractorNotes:
          'Pass out (ngất xỉu/phân phát), die down (lắng dịu dần) và back down (nhượng bộ rút lui) đều là nội động từ hoặc lệch nghĩa hoàn toàn.',
      },
      {
        number: 4,
        grammarFocus: 'Thành ngữ & Collocations (Idiom)',
        difficulty: 'Vận dụng cao',
        options: ['reap', 'bear', 'plant', 'grow'],
        correctIndex: 1,
        explanation:
          'Thành ngữ cố định "bear fruit" (mang nghĩa bóng: đơm hoa kết trái, đem lại thành quả cụ thể) kết hợp chính xác với "tangible fruit".',
        distractorNotes:
          'Reap đi với harvest/rewards/benefits (reap benefits), không đi trong thành ngữ cố định "bear fruit"; plant và grow chỉ nghĩa đen trồng trọt.',
      },
      {
        number: 5,
        grammarFocus: 'Cụm giới từ nối nâng cao',
        difficulty: 'Vận dụng cao',
        options: [
          'In tandem with',
          'At the expense of',
          'In contrast to',
          'Irrespective of',
        ],
        correctIndex: 0,
        explanation:
          'Cụm giới từ học thuật "In tandem with + NP" mang nghĩa "song hành cùng với, kết hợp đồng bộ với" (lớp sơn mái phản xạ kết hợp cùng công viên bỏ túi giúp giảm 3.2 độ).',
        distractorNotes:
          'At the expense of (đánh đổi gây hại cho), In contrast to (trái ngược với) và Irrespective of (bất kể) đều phá vỡ logic phối hợp cộng hưởng giữa hai giải pháp làm mát.',
      },
      {
        number: 6,
        grammarFocus: 'Mệnh đề quan hệ có lượng từ',
        difficulty: 'Vận dụng cao',
        options: [
          'most of them',
          'most of whom',
          'most of which',
          'most of that',
        ],
        correctIndex: 2,
        explanation:
          'Sau dấu phẩy nối mệnh đề quan hệ không xác định chỉ vật ("sixteen neighborhood cooling pavilions"), ta dùng cấu trúc lượng từ + giới từ + đại từ quan hệ: "most of which".',
        distractorNotes:
          'A tạo lỗi nối phẩy sai ngữ pháp (comma splice) vì thiếu liên từ; B sai vì whom chỉ thay cho người; D sai vì không dùng "that" sau giới từ "of".',
      },
    ],
    vocab: [
      {
        match: 'permeable',
        lemma: 'permeable',
        pos: 'adj',
        ipa: '/ˈpɜː.mi.ə.bəl/',
        meaning: 'thấm nước tốt',
      },
      {
        match: 'exhaustion',
        lemma: 'exhaustion',
        pos: 'n',
        ipa: '/ɪɡˈzɔːs.tʃən/',
        meaning: 'tình trạng kiệt sức (heat exhaustion: kiệt sức vì sốc nhiệt)',
      },
      {
        match: 'microgrids',
        lemma: 'microgrid',
        pos: 'n',
        ipa: '/ˈmaɪ.krəʊ.ɡrɪd/',
        meaning: 'lưới điện vi mô độc lập',
      },
      {
        match: 'biophilic',
        lemma: 'biophilic',
        pos: 'adj',
        ipa: '/ˌbaɪ.əʊˈfɪl.ɪk/',
        meaning: 'gắn kết thiên nhiên trong thiết kế kiến trúc',
      },
      {
        match: 'ordinance',
        lemma: 'ordinance',
        pos: 'n',
        ipa: '/ˈɔː.dɪ.nəns/',
        meaning: 'sắc lệnh, quy chuẩn quy hoạch địa phương',
      },
      {
        match: 'livable',
        lemma: 'livable',
        pos: 'adj',
        ipa: '/ˈlɪv.ə.bəl/',
        meaning: 'đáng sống',
      },
    ],
  },
];
