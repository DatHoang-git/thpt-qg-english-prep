import type { Topic } from '../types/quiz';

export const topicsPart2: Topic[] = [
  {
    id: 'phrasal-verbs',
    order: 5,
    title: 'Phrasal Verbs',
    shortTitle: 'Phrasal Verbs',
    subtitle:
      'Cụm động từ cốt lõi xuất hiện dày đặc trong đề THPT QG theo ngữ cảnh thực tế.',
    accent: 'emerald',
    theory: {
      summary:
        'Cụm động từ (phrasal verbs) mang nghĩa mới so với động từ gốc và là trọng tâm từ vựng B2-C1 trong các bài đọc thông báo, tờ rơi và báo cáo THPT QG.',
      rules: [
        {
          formula: 'Nhóm thực thi & thay đổi: carry out, bring about, draw up, put forward',
          explanation:
            'Thường đi với danh từ học thuật/chính sách (survey, transformation, plan, proposal).',
          example:
            'Researchers will carry out a coastal survey to bring about safer urban policies.',
        },
        {
          formula: 'Nhóm cắt giảm & loại bỏ: phase out, cut back on, do away with, run out of',
          explanation:
            'Phân biệt sắc thái: phase out (bỏ dần theo lộ trình), cut back on (giảm bớt), do away with (bãi bỏ hoàn toàn).',
          example:
            'The city plans to phase out diesel buses and do away with paper tickets.',
        },
        {
          formula: 'Nhóm nguyên nhân & tỷ lệ: stem from, account for',
          explanation:
            'stem from chỉ nguồn gốc vấn đề (= arise from); account for chỉ tỷ lệ phần trăm hoặc giải thích nguyên nhân.',
          example:
            'Solar exports now account for thirty percent of shipments, while delays stem from port shortages.',
        },
        {
          formula: 'Nhóm phản ứng & kết cục: catch on, fall through, turn down, give in to, cope with',
          explanation:
            'Chú ý ngoại động từ (cần tân ngữ: turn down, give in to, cope with) và nội động từ (không có tân ngữ: catch on, fall through).',
          example:
            'Although the merger fell through, the new payment app quickly caught on.',
        },
        {
          formula: 'Nhóm thời gian & sáng kiến: set aside, put off, come up with',
          explanation:
            'set aside (dành riêng thời gian/tiền bạc), put off (trì hoãn), come up with (nghĩ ra giải pháp).',
          example:
            'Students should set aside thirty minutes daily instead of putting off revision.',
        },
      ],
      traps: [
        {
          trap: 'Nhầm hướng nhân quả giữa bring about (gây ra) và stem from (bắt nguồn từ).',
          fix: 'Xác định vế trước là nguyên nhân hay kết quả: Cause + bring about + Effect; Effect + stem from + Cause.',
        },
        {
          trap: 'Chọn nội động từ (catch on, fall through) vào chỗ trống có tân ngữ trực tiếp phía sau.',
          fix: 'Kiểm tra cụm danh từ ngay sau chỗ trống: nếu có tân ngữ trực tiếp, loại ngay nội động từ.',
        },
        {
          trap: 'Dịch nghĩa từng từ rời rạc thay vì đọc manh mối ngữ cảnh ở cả 3-4 câu.',
          fix: 'Tìm từ khóa đồng hướng hoặc tương phản (gradually, instead, however, proposal) để chốt nghĩa cụm động từ.',
        },
      ],
    },
    questions: [
      {
        id: 't5-q1',
        topicId: 'phrasal-verbs',
        level: 'warmup',
        difficulty: 'Nhận biết',
        theme: 'Khoa học',
        passage:
          'The marine biology institute will ______ a comprehensive [[survey]] of coral reefs next month to assess thermal [[bleaching]].',
        options: ['carry out', 'turn down', 'fall through', 'stem from'],
        correctIndex: 0,
        explanation:
          'Cụm "carry out a survey" có nghĩa là tiến hành một cuộc khảo sát, phù hợp với mục đích đánh giá hiện tượng tẩy trắng san hô.',
        distractorNotes:
          'turn down (từ chối) sai nghĩa; fall through (đổ bể) là nội động từ không nhận tân ngữ; stem from (bắt nguồn từ) sai logic.',
        vocab: [
          {
            match: 'survey',
            lemma: 'survey',
            pos: 'n',
            ipa: '/ˈsɜː.veɪ/',
            meaning: 'cuộc khảo sát, điều tra',
            note: 'Collocation: carry out / conduct a survey',
          },
          {
            match: 'bleaching',
            lemma: 'bleaching',
            pos: 'n',
            ipa: '/ˈbliː.tʃɪŋ/',
            meaning: 'hiện tượng tẩy trắng (san hô)',
            note: 'Chủ đề môi trường biển hay gặp trong đề đọc',
          },
        ],
      },
      {
        id: 't5-q2',
        topicId: 'phrasal-verbs',
        level: 'warmup',
        difficulty: 'Nhận biết',
        theme: 'Môi trường',
        passage:
          'To meet its annual carbon target, the [[municipality]] has urged households to ______ single-use plastics and unnecessary energy [[consumption]].',
        options: ['catch on', 'cope with', 'cut back on', 'give in to'],
        correctIndex: 2,
        explanation:
          'cut back on có nghĩa là cắt giảm mức tiêu thụ, khớp với mục tiêu giảm phát thải carbon hằng năm.',
        distractorNotes:
          'catch on (trở nên phổ biến) là nội động từ; cope with (đối phó với) và give in to (nhượng bộ trước) không khớp ngữ cảnh giảm nhựa.',
        vocab: [
          {
            match: 'municipality',
            lemma: 'municipality',
            pos: 'n',
            ipa: '/mjuːˌnɪs.ɪˈpæl.ə.ti/',
            meaning: 'chính quyền đô thị, thành phố tự trị',
            note: 'Đồng nghĩa gần: city authority',
          },
          {
            match: 'consumption',
            lemma: 'consumption',
            pos: 'n',
            ipa: '/kənˈsʌmp.ʃən/',
            meaning: 'sự tiêu thụ',
            note: 'Collocation: energy consumption',
          },
        ],
      },
      {
        id: 't5-q3',
        topicId: 'phrasal-verbs',
        level: 'warmup',
        difficulty: 'Thông hiểu',
        theme: 'Công nghệ',
        passage:
          'Advances in battery chemistry are expected to ______ a major [[transformation]] in long-distance public [[transit]].',
        options: ['run out of', 'bring about', 'put off', 'do away with'],
        correctIndex: 1,
        explanation:
          'bring about có nghĩa là mang lại hoặc tạo ra sự thay đổi lớn, đi tự nhiên với "a major transformation".',
        distractorNotes:
          'run out of (cạn kiệt), put off (trì hoãn) và do away with (bãi bỏ) đều trái ngược với tác động tích cực của tiến bộ công nghệ pin.',
        vocab: [
          {
            match: 'transformation',
            lemma: 'transformation',
            pos: 'n',
            ipa: '/ˌtræns.fəˈmeɪ.ʃən/',
            meaning: 'sự chuyển đổi, biến đổi sâu rộng',
            note: 'Collocation: bring about a transformation',
          },
          {
            match: 'transit',
            lemma: 'transit',
            pos: 'n',
            ipa: '/ˈtræn.zɪt/',
            meaning: 'hệ thống giao thông vận tải công cộng',
            note: 'Collocation: public transit',
          },
        ],
      },
      {
        id: 't5-q4',
        topicId: 'phrasal-verbs',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Môi trường',
        passage:
          'The national environmental agency has announced a five-year [[roadmap]] to reduce industrial pollution across major ports. Under the new schedule, factories must gradually ______ coal-fired boilers and replace them with electric heat pumps. Financial [[subsidies]] will help smaller operators purchase cleaner equipment without halting production. Officials believe this step-by-step [[transition]] will lower regional emissions by forty percent.',
        options: ['put forward', 'account for', 'draw up', 'phase out'],
        correctIndex: 3,
        explanation:
          'Các manh mối "gradually", "replace them with" và "step-by-step transition" chỉ rõ nghĩa loại bỏ dần theo lộ trình của phase out.',
        distractorNotes:
          'put forward (đề xuất), account for (chiếm tỷ lệ/giải thích) và draw up (soạn thảo văn bản) không khớp với việc loại bỏ nồi hơi than.',
        vocab: [
          {
            match: 'roadmap',
            lemma: 'roadmap',
            pos: 'n',
            ipa: '/ˈrəʊd.mæp/',
            meaning: 'lộ trình thực hiện',
            note: 'Hay đi với announce / outline a roadmap',
          },
          {
            match: 'subsidies',
            lemma: 'subsidy',
            pos: 'n',
            ipa: '/ˈsʌb.sɪ.di/',
            meaning: 'khoản trợ cấp tài chính',
            note: 'Collocation: financial / government subsidies',
          },
          {
            match: 'transition',
            lemma: 'transition',
            pos: 'n',
            ipa: '/trænˈzɪʃ.ən/',
            meaning: 'quá trình chuyển dịch',
            note: 'Collocation: green / step-by-step transition',
          },
        ],
      },
      {
        id: 't5-q5',
        topicId: 'phrasal-verbs',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Kinh tế',
        passage:
          'A recent trade bulletin examined how [[renewable]] technology exports have reshaped the manufacturing sector over the past decade. According to customs figures, solar panels and wind turbines now ______ nearly one third of total machinery shipments overseas. Analysts [[attribute]] this rapid growth to sustained investment in automated assembly lines and skilled [[technicians]].',
        options: ['account for', 'stem from', 'cope with', 'give in to'],
        correctIndex: 0,
        explanation:
          'account for + tỷ lệ/con số ("nearly one third of total machinery shipments") mang nghĩa chiếm bao nhiêu phần trăm trong tổng số.',
        distractorNotes:
          'stem from (bắt nguồn từ), cope with (xoay xở với) và give in to (nhượng bộ) không diễn tả tỷ trọng thống kê.',
        vocab: [
          {
            match: 'renewable',
            lemma: 'renewable',
            pos: 'adj',
            ipa: '/rɪˈnjuː.ə.bəl/',
            meaning: 'có thể tái tạo',
            note: 'Collocation: renewable energy / technology',
          },
          {
            match: 'attribute',
            lemma: 'attribute',
            pos: 'v',
            ipa: '/əˈtrɪb.juːt/',
            meaning: 'quy cho, cho là nhờ vào',
            note: 'Cấu trúc: attribute A to B',
          },
          {
            match: 'technicians',
            lemma: 'technician',
            pos: 'n',
            ipa: '/tekˈnɪʃ.ən/',
            meaning: 'kỹ thuật viên',
            note: 'Collocation: skilled technicians',
          },
        ],
      },
      {
        id: 't5-q6',
        topicId: 'phrasal-verbs',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Đô thị',
        passage:
          'Traffic [[congestion]] around the central bus terminal has worsened since two nearby bridges closed for structural repairs. During the public hearing, urban planners decided to ______ a staggered commuting plan for downtown offices and universities. Their [[proposal]] includes discounted off-peak fares and dedicated shuttle lanes along the riverfront. Residents can submit written [[feedback]] before the city council votes next Friday.',
        options: ['turn down', 'phase out', 'put forward', 'run out of'],
        correctIndex: 2,
        explanation:
          'put forward có nghĩa là đề xuất một kế hoạch/ý tưởng, khớp chặt với danh từ "Their proposal" ở câu liền sau.',
        distractorNotes:
          'turn down (bác bỏ) mâu thuẫn với việc chính họ trình bày đề xuất; phase out (loại bỏ dần) và run out of (cạn kiệt) sai ngữ cảnh.',
        vocab: [
          {
            match: 'congestion',
            lemma: 'congestion',
            pos: 'n',
            ipa: '/kənˈdʒes.tʃən/',
            meaning: 'tình trạng tắc nghẽn giao thông',
            note: 'Collocation: ease / worsen traffic congestion',
          },
          {
            match: 'proposal',
            lemma: 'proposal',
            pos: 'n',
            ipa: '/prəˈpəʊ.zəl/',
            meaning: 'bản đề xuất, kiến nghị',
            note: 'Đồng nghĩa cụm: put forward a proposal',
          },
          {
            match: 'feedback',
            lemma: 'feedback',
            pos: 'n',
            ipa: '/ˈfiːd.bæk/',
            meaning: 'ý kiến phản hồi',
            note: 'Danh từ không đếm được: submit written feedback',
          },
        ],
      },
      {
        id: 't5-q7',
        topicId: 'phrasal-verbs',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Sức khỏe',
        passage:
          'Sleep specialists at the regional hospital have recorded a sharp rise in chronic [[insomnia]] among high school students this semester. Clinical interviews reveal that many cases ______ late-night screen exposure and irregular weekend schedules rather than genetic factors. To [[alleviate]] the problem, counselors recommend setting a strict digital curfew one hour before bedtime. Early trials show that consistent routines markedly improve daytime [[alertness]] and mood.',
        options: ['bring about', 'stem from', 'set aside', 'carry out'],
        correctIndex: 1,
        explanation:
          'stem from mang nghĩa bắt nguồn từ nguyên nhân nào đó, khớp cấu trúc "many cases stem from [causes] rather than genetic factors".',
        distractorNotes:
          'bring about đảo ngược quan hệ nhân quả (ca bệnh không gây ra việc dùng màn hình); set aside (dành riêng) và carry out (tiến hành) sai nghĩa.',
        vocab: [
          {
            match: 'insomnia',
            lemma: 'insomnia',
            pos: 'n',
            ipa: '/ɪnˈsɒm.ni.ə/',
            meaning: 'chứng mất ngủ',
            note: 'Collocation: chronic insomnia',
          },
          {
            match: 'alleviate',
            lemma: 'alleviate',
            pos: 'v',
            ipa: '/əˈliː.vi.eɪt/',
            meaning: 'làm dịu bớt, giảm nhẹ',
            note: 'Thường đi với problem, pain, symptoms',
          },
          {
            match: 'alertness',
            lemma: 'alertness',
            pos: 'n',
            ipa: '/əˈlɜːt.nəs/',
            meaning: 'sự tỉnh táo, minh mẫn',
            note: 'Collocation: mental / daytime alertness',
          },
        ],
      },
      {
        id: 't5-q8',
        topicId: 'phrasal-verbs',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Công nghệ',
        passage:
          'When contactless transit wristbands first debuted in the capital, most commuters remained [[skeptical]] about their reliability and battery life. However, once the subway network upgraded its turnstiles and offered instant mobile top-ups, the wearable passes quickly began to ______. Today, more than half of regular passengers rely on them to [[streamline]] morning [[boarding]] during peak hours.',
        options: ['fall through', 'put off', 'turn down', 'catch on'],
        correctIndex: 3,
        explanation:
          'catch on (trở nên thịnh hành, được ưa chuộng) là nội động từ, khớp mạch tương phản từ "skeptical" sang "more than half of regular passengers rely on them".',
        distractorNotes:
          'fall through (đổ bể) trái ngược với sự thành công ở câu cuối; put off và turn down đều là ngoại động từ cần tân ngữ phía sau.',
        vocab: [
          {
            match: 'skeptical',
            lemma: 'skeptical',
            pos: 'adj',
            ipa: '/ˈskep.tɪ.kəl/',
            meaning: 'hoài nghi, ngờ vực',
            note: 'Cấu trúc: skeptical about / of something',
          },
          {
            match: 'streamline',
            lemma: 'streamline',
            pos: 'v',
            ipa: '/ˈstriːm.laɪn/',
            meaning: 'tinh gọn, làm cho quy trình trôi chảy hơn',
            note: 'Động từ C1 hay gặp trong bài đọc công nghệ và quản lý',
          },
          {
            match: 'boarding',
            lemma: 'boarding',
            pos: 'n',
            ipa: '/ˈbɔː.dɪŋ/',
            meaning: 'việc lên tàu, lên máy bay',
            note: 'Collocation: smooth / morning boarding',
          },
        ],
      },
      {
        id: 't5-q9',
        topicId: 'phrasal-verbs',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Giáo dục',
        passage:
          'Preparing for national university entrance exams requires disciplined planning rather than last-minute [[cramming]]. Academic advisors encourage candidates to ______ at least forty minutes each evening exclusively for reviewing past errors and tricky [[collocations]]. Keeping a dedicated notebook prevents recurring mistakes from draining confidence under timed conditions. Over several months, this modest daily habit builds [[resilience]] and sharpens analytical [[accuracy]].',
        options: ['set aside', 'cut back on', 'do away with', 'run out of'],
        correctIndex: 0,
        explanation:
          'set aside + thời gian/ngân sách có nghĩa là dành riêng ra một quỹ thời gian cho mục đích cụ thể ("exclusively for reviewing").',
        distractorNotes:
          'cut back on (cắt giảm), do away with (xóa bỏ) và run out of (hết sạch) đều mâu thuẫn với lời khuyên duy trì thói quen học mỗi tối.',
        vocab: [
          {
            match: 'cramming',
            lemma: 'cramming',
            pos: 'n',
            ipa: '/ˈkræm.ɪŋ/',
            meaning: 'việc học nhồi nhét sát kỳ thi',
            note: 'Collocation: last-minute cramming',
          },
          {
            match: 'collocations',
            lemma: 'collocation',
            pos: 'n',
            ipa: '/ˌkɒl.əˈkeɪ.ʃən/',
            meaning: 'cụm từ kết hợp tự nhiên',
            note: 'Trọng tâm ghi điểm từ vựng trong đề thi tiếng Anh',
          },
          {
            match: 'resilience',
            lemma: 'resilience',
            pos: 'n',
            ipa: '/rɪˈzɪl.jəns/',
            meaning: 'sự bền bỉ, khả năng phục hồi áp lực',
            note: 'Collocation: build resilience',
          },
          {
            match: 'accuracy',
            lemma: 'accuracy',
            pos: 'n',
            ipa: '/ˈæk.jə.rə.si/',
            meaning: 'độ chính xác',
            note: 'Collocation: analytical accuracy',
          },
        ],
      },
      {
        id: 't5-q10',
        topicId: 'phrasal-verbs',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Văn hóa',
        passage:
          'The heritage museum spent eight months negotiating with overseas collectors to host a [[landmark]] exhibition of ancient bronze drums. Unfortunately, the loan agreement had to be abandoned after insurance negotiations unexpectedly ______ just weeks before the opening gala. Curators swiftly [[pivoted]] to an interactive digital showcase using high-resolution scans from domestic archives. Although visitors missed the physical [[artifacts]], the virtual gallery still drew impressive crowds.',
        options: ['caught on', 'came up with', 'fell through', 'drew up'],
        correctIndex: 2,
        explanation:
          'fell through (quá khứ của fall through) có nghĩa là đổ bể, bất thành, giải thích vì sao thỏa thuận cho mượn hiện vật buộc phải hủy bỏ.',
        distractorNotes:
          'caught on (thịnh hành) ngược nghĩa với "abandoned"; came up with (nghĩ ra) và drew up (soạn thảo) là ngoại động từ cần tân ngữ.',
        vocab: [
          {
            match: 'landmark',
            lemma: 'landmark',
            pos: 'adj',
            ipa: '/ˈlænd.mɑːk/',
            meaning: 'mang tính bước ngoặt, dấu mốc quan trọng',
            note: 'Collocation: a landmark exhibition / decision',
          },
          {
            match: 'pivoted',
            lemma: 'pivot',
            pos: 'v',
            ipa: '/ˈpɪv.ət/',
            meaning: 'chuyển hướng chiến lược nhanh chóng',
            note: 'Cấu trúc: pivot to something',
          },
          {
            match: 'artifacts',
            lemma: 'artifact',
            pos: 'n',
            ipa: '/ˈɑː.tɪ.fækt/',
            meaning: 'hiện vật khảo cổ, cổ vật',
            note: 'Anh-Anh cũng viết artefact',
          },
        ],
      },
      {
        id: 't5-q11',
        topicId: 'phrasal-verbs',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Nghề nghiệp',
        passage:
          'During the quarterly software audit, quality engineers flagged a critical encryption [[flaw]] that could expose customer billing records. Despite tight commercial deadlines, the lead architect refused to ______ executive pressure to ship the update before the patch was verified. She presented clear [[contingency]] metrics demonstrating that a rushed launch would trigger severe legal penalties. Ultimately, senior leadership [[endorsed]] a two-week delay to safeguard user trust.',
        options: ['come up with', 'give in to', 'do away with', 'cut back on'],
        correctIndex: 1,
        explanation:
          'give in to + pressure có nghĩa là nhượng bộ hoặc khuất phục trước sức ép, khớp mạch kiên quyết trì hoãn để vá lỗi bảo mật.',
        distractorNotes:
          'come up with (nghĩ ra), do away with (xóa bỏ) và cut back on (cắt giảm) không đi tự nhiên với "refused to ... executive pressure".',
        vocab: [
          {
            match: 'flaw',
            lemma: 'flaw',
            pos: 'n',
            ipa: '/flɔː/',
            meaning: 'lỗ hổng, khiếm khuyết nghiêm trọng',
            note: 'Collocation: a critical security / encryption flaw',
          },
          {
            match: 'contingency',
            lemma: 'contingency',
            pos: 'n',
            ipa: '/kənˈtɪn.dʒən.si/',
            meaning: 'phương án dự phòng rủi ro',
            note: 'Collocation: contingency plan / metrics',
          },
          {
            match: 'endorsed',
            lemma: 'endorse',
            pos: 'v',
            ipa: '/ɪnˈdɔːs/',
            meaning: 'tán thành, chính thức phê duyệt',
            note: 'Động từ C1 trang trọng hơn approve',
          },
        ],
      },
      {
        id: 't5-q12',
        topicId: 'phrasal-verbs',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Du lịch',
        passage:
          'International airports across Southeast Asia are modernizing border checkpoints to handle [[surging]] passenger volumes smoothly. Several aviation authorities have pledged to ______ paper arrival cards entirely in favor of unified biometric portals. Travelers will complete health and customs [[declarations]] through a single encrypted app before boarding their flights. Industry observers expect this streamlined [[protocol]] to slash queue times without compromising border [[vigilance]].',
        options: ['cope with', 'put off', 'draw up', 'do away with'],
        correctIndex: 3,
        explanation:
          'do away with mang nghĩa bãi bỏ hoàn toàn một thủ tục cũ, đi rất chặt với "entirely in favor of unified biometric portals".',
        distractorNotes:
          'cope with (đối phó), put off (trì hoãn) và draw up (soạn thảo) đều không diễn tả việc xóa bỏ tờ khai giấy để thay bằng cổng sinh trắc học.',
        vocab: [
          {
            match: 'surging',
            lemma: 'surge',
            pos: 'adj',
            ipa: '/ˈsɜː.dʒɪŋ/',
            meaning: 'tăng vọt, dâng cao mạnh mẽ',
            note: 'Collocation: surging demand / passenger volumes',
          },
          {
            match: 'declarations',
            lemma: 'declaration',
            pos: 'n',
            ipa: '/ˌdek.ləˈreɪ.ʃən/',
            meaning: 'tờ khai, bản khai báo hải quan',
            note: 'Collocation: customs declarations',
          },
          {
            match: 'protocol',
            lemma: 'protocol',
            pos: 'n',
            ipa: '/ˈprəʊ.tə.kɒl/',
            meaning: 'quy trình chuẩn, giao thức',
            note: 'Hay gặp trong chủ đề công nghệ, y tế và hàng không',
          },
          {
            match: 'vigilance',
            lemma: 'vigilance',
            pos: 'n',
            ipa: '/ˈvɪdʒ.ɪ.ləns/',
            meaning: 'sự cảnh giác, kiểm soát chặt chẽ',
            note: 'Collocation: maintain / compromise vigilance',
          },
        ],
      },
    ],
  },
  {
    id: 'connectors',
    order: 6,
    title: 'Từ nối (thereby, Granted, ...)',
    shortTitle: 'Từ nối nâng cao',
    subtitle:
      'Liên từ và trạng từ liên kết nâng cao chỉ kết quả, nhượng bộ, đối lập và điều kiện.',
    accent: 'sky',
    theory: {
      summary:
        'Từ nối C1 trong đề THPT QG kiểm tra đồng thời mạch logic giữa các câu và cấu trúc ngữ pháp đi sau (mệnh đề, cụm danh từ, V-ing hay tính từ/cụm giới từ).',
      rules: [
        {
          formula: 'Clause, thereby + V-ing | Clause, hence + N / V-ing',
          explanation:
            'thereby + V-ing diễn tả kết quả trực tiếp từ hành động phía trước ("nhờ đó mà"); hence + N/V-ing nêu hệ quả ngắn gọn không cần động từ chia thì.',
          example:
            'The plant installed solar panels, thereby cutting energy bills; hence the quick return on investment.',
        },
        {
          formula: 'Granted, S + V... However / Yet, S + V...',
          explanation:
            'Granted đứng đầu câu để thừa nhận một sự thật (nhượng bộ) trước khi phản biện bằng ý chính ở mệnh đề hoặc câu sau.',
          example:
            'Granted, electric ferries cost more upfront, yet their operating expenses are far lower.',
        },
        {
          formula: 'albeit + ADJ / ADV / PP | notwithstanding + N / NP',
          explanation:
            'Cả hai mang nghĩa nhượng bộ ("dù rằng / bất chấp") nhưng KHÔNG đi trực tiếp với mệnh đề đầy đủ (S + V).',
          example:
            'Notwithstanding heavy delays, the bridge opened, albeit later than planned.',
        },
        {
          formula: 'whereas + Clause | Conversely, S + V | Nonetheless / Nevertheless, S + V',
          explanation:
            'whereas nối hai mệnh đề đối lập trong cùng một câu; Conversely (ngược lại) và Nonetheless (tuy nhiên) là trạng từ liên kết đầu câu hoặc sau dấu chấm phẩy.',
          example:
            'Urban ridership rose sharply, whereas rural routes declined. Conversely, cycling increased in both zones.',
        },
        {
          formula: 'provided that + Clause | given that + Clause | ; otherwise, S + V',
          explanation:
            'provided that nêu điều kiện ("miễn là"); given that nêu căn cứ đã biết ("xét thấy rằng"); otherwise nêu hậu quả xấu nếu không làm ("nếu không thì").',
          example:
            'Given that storms are frequent, we must seal the roof; otherwise, leaks will worsen.',
        },
      ],
      traps: [
        {
          trap: 'Dùng although / whereas trước cụm danh từ hoặc cụm giới từ, hoặc dùng despite / notwithstanding trước mệnh đề S + V.',
          fix: 'Kiểm tra ngay thành phần sau chỗ trống: S + V chọn liên từ (whereas, given that, provided that); NP chọn notwithstanding; ADJ/PP chọn albeit; V-ing chỉ kết quả chọn thereby.',
        },
        {
          trap: 'Nhầm trạng từ liên kết (However, Consequently, Conversely) thành liên từ nối trực tiếp hai mệnh đề chỉ bằng dấu phẩy.',
          fix: 'Trạng từ liên kết cần đứng sau dấu chấm hoặc dấu chấm phẩy (; otherwise, / . Conversely,).',
        },
        {
          trap: 'Bỏ qua dấu hiệu phản biện (However, Yet) ở câu sau khi gặp chỗ trống nhượng bộ đầu câu.',
          fix: 'Nếu câu trước thừa nhận điểm yếu rồi câu sau đảo chiều bằng However/Yet, ưu tiên kiểm tra Granted.',
        },
      ],
    },
    questions: [
      {
        id: 't6-q1',
        topicId: 'connectors',
        level: 'warmup',
        difficulty: 'Nhận biết',
        theme: 'Môi trường',
        passage:
          'The factory upgraded its [[filtration]] units, ______ reducing toxic chemical [[discharge]] by sixty percent.',
        options: ['whereas', 'thereby', 'otherwise', 'albeit'],
        correctIndex: 1,
        explanation:
          'Cấu trúc ", thereby + V-ing" diễn tả kết quả trực tiếp ("qua đó giảm 60% lượng xả thải hóa chất độc hại").',
        distractorNotes:
          'whereas cần mệnh đề S + V và mang nghĩa đối lập; otherwise (nếu không thì) và albeit (mặc dù) sai cả logic lẫn cấu trúc.',
        vocab: [
          {
            match: 'filtration',
            lemma: 'filtration',
            pos: 'n',
            ipa: '/fɪlˈtreɪ.ʃən/',
            meaning: 'hệ thống lọc, quá trình lọc',
            note: 'Collocation: water / air filtration units',
          },
          {
            match: 'discharge',
            lemma: 'discharge',
            pos: 'n',
            ipa: '/ˈdɪs.tʃɑːdʒ/',
            meaning: 'sự thải ra, lượng chất thải xả ra',
            note: 'Collocation: chemical / industrial discharge',
          },
        ],
      },
      {
        id: 't6-q2',
        topicId: 'connectors',
        level: 'warmup',
        difficulty: 'Nhận biết',
        theme: 'Giáo dục',
        passage:
          '______, the new online [[curriculum]] requires a steeper initial learning curve, yet its long-term benefits for student [[autonomy]] are undeniable.',
        options: ['Consequently', 'Conversely', 'Otherwise', 'Granted'],
        correctIndex: 3,
        explanation:
          'Granted đứng đầu câu dùng để nhượng bộ ("Phải thừa nhận rằng..."), khớp với vế phản biện bắt đầu bằng "yet" phía sau.',
        distractorNotes:
          'Consequently (do đó), Conversely (ngược lại) và Otherwise (nếu không thì) không tạo được cặp nhượng bộ với liên từ "yet".',
        vocab: [
          {
            match: 'curriculum',
            lemma: 'curriculum',
            pos: 'n',
            ipa: '/kəˈrɪk.jə.ləm/',
            meaning: 'chương trình giảng dạy',
            note: 'Số nhiều trang trọng: curricula',
          },
          {
            match: 'autonomy',
            lemma: 'autonomy',
            pos: 'n',
            ipa: '/ɔːˈtɒn.ə.mi/',
            meaning: 'tính tự chủ, khả năng tự học',
            note: 'Collocation: learner / student autonomy',
          },
        ],
      },
      {
        id: 't6-q3',
        topicId: 'connectors',
        level: 'warmup',
        difficulty: 'Thông hiểu',
        theme: 'Công nghệ',
        passage:
          'The prototype solar drone completed its [[maiden]] flight successfully, ______ at a slower [[velocity]] than engineers had projected.',
        options: ['albeit', 'despite', 'thereby', 'otherwise'],
        correctIndex: 0,
        explanation:
          'albeit ("mặc dù") có thể đi trực tiếp với cụm giới từ ("at a slower velocity") để bổ sung ý nhượng bộ gọn gàng.',
        distractorNotes:
          'despite chỉ đi với danh từ/V-ing (không đứng trước cụm giới từ "at..."); thereby + V-ing chỉ kết quả; otherwise sai nghĩa và cấu trúc.',
        vocab: [
          {
            match: 'maiden',
            lemma: 'maiden',
            pos: 'adj',
            ipa: '/ˈmeɪ.dən/',
            meaning: 'đầu tiên, lần đầu ra mắt',
            note: 'Collocation: maiden flight / voyage',
          },
          {
            match: 'velocity',
            lemma: 'velocity',
            pos: 'n',
            ipa: '/vəˈlɒs.ə.ti/',
            meaning: 'vận tốc',
            note: 'Từ học thuật đồng nghĩa gần với speed',
          },
        ],
      },
      {
        id: 't6-q4',
        topicId: 'connectors',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Đô thị',
        passage:
          'City planners have replaced four aging traffic circles with [[synchronized]] smart intersections across the southern [[corridor]]. Real-time cameras adjust green-light intervals according to live lane density, ______ [[alleviating]] severe [[bottlenecks]] during evening rush hour. Bus operators report that average journey times have dropped by nearly twelve minutes since the rollout. Local merchants also welcome the smoother flow because delivery vans now arrive on time.',
        options: ['nevertheless', 'whereas', 'thereby', 'notwithstanding'],
        correctIndex: 2,
        explanation:
          'Sau dấu phẩy là phân từ "alleviating" nêu kết quả trực tiếp của việc điều chỉnh đèn tín hiệu, nên phải dùng ", thereby + V-ing".',
        distractorNotes:
          'nevertheless (tuy nhiên) sai nghĩa đối lập; whereas đòi hỏi mệnh đề S + V; notwithstanding là giới từ nhượng bộ đi với danh từ.',
        vocab: [
          {
            match: 'synchronized',
            lemma: 'synchronize',
            pos: 'adj',
            ipa: '/ˈsɪŋ.krə.naɪzd/',
            meaning: 'được đồng bộ hóa',
            note: 'Collocation: synchronized traffic lights',
          },
          {
            match: 'corridor',
            lemma: 'corridor',
            pos: 'n',
            ipa: '/ˈkɒr.ɪ.dɔːr/',
            meaning: 'hành lang giao thông, tuyến trục đô thị',
            note: 'Nghĩa quy hoạch đô thị phổ biến trong đề C1',
          },
          {
            match: 'alleviating',
            lemma: 'alleviate',
            pos: 'v',
            ipa: '/əˈliː.vi.eɪt/',
            meaning: 'làm giảm nhẹ, tháo gỡ bớt',
            note: 'Collocation: alleviate congestion / bottlenecks',
          },
          {
            match: 'bottlenecks',
            lemma: 'bottleneck',
            pos: 'n',
            ipa: '/ˈbɒt.əl.nek/',
            meaning: 'điểm nghẽn giao thông hoặc quy trình',
            note: 'Collocation: severe traffic bottlenecks',
          },
        ],
      },
      {
        id: 't6-q5',
        topicId: 'connectors',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Khoa học',
        passage:
          'Marine biologists compared coastal kelp forests in two neighboring bays to examine how water clarity affects [[biodiversity]]. The northern bay receives heavy agricultural [[runoff]] that blocks sunlight, ______ the southern cove remains sheltered by natural wetlands and supports dense underwater meadows. Researchers conclude that restoring [[buffer]] zones along river mouths is essential for protecting marine [[habitats]].',
        options: ['despite', 'whereas', 'thereby', 'provided that'],
        correctIndex: 1,
        explanation:
          'whereas là liên từ nối hai mệnh đề đối chiếu trực tiếp giữa vịnh phía bắc (bị đục) và vịnh nhỏ phía nam (được bảo vệ, giàu sinh vật).',
        distractorNotes:
          'despite không đứng trước mệnh đề S + V; thereby + V-ing chỉ kết quả; provided that ("miễn là") sai quan hệ so sánh đối lập.',
        vocab: [
          {
            match: 'biodiversity',
            lemma: 'biodiversity',
            pos: 'n',
            ipa: '/ˌbaɪ.əʊ.daɪˈvɜː.sə.ti/',
            meaning: 'đa dạng sinh học',
            note: 'Chủ đề trọng tâm trong đề THPT QG mới',
          },
          {
            match: 'runoff',
            lemma: 'runoff',
            pos: 'n',
            ipa: '/ˈrʌn.ɒf/',
            meaning: 'nước chảy tràn (mang phân bón, chất thải)',
            note: 'Collocation: agricultural runoff',
          },
          {
            match: 'buffer',
            lemma: 'buffer',
            pos: 'n',
            ipa: '/ˈbʌf.ər/',
            meaning: 'vùng đệm bảo vệ',
            note: 'Collocation: buffer zone',
          },
          {
            match: 'habitats',
            lemma: 'habitat',
            pos: 'n',
            ipa: '/ˈhæb.ɪ.tæt/',
            meaning: 'môi trường sống tự nhiên',
            note: 'Collocation: marine / coastal habitats',
          },
        ],
      },
      {
        id: 't6-q6',
        topicId: 'connectors',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Kinh tế',
        passage:
          'Many traditional bookstores have struggled to survive as digital subscriptions dominate the publishing [[landscape]]. ______, print editions cost more to store and distribute than downloadable files. However, independent shops that host author readings and curated book clubs have seen steady revenue growth over the past two years. Their [[revival]] proves that readers still value tactile experiences and genuine community [[engagement]].',
        options: ['Consequently', 'Otherwise', 'Hence', 'Granted'],
        correctIndex: 3,
        explanation:
          'Câu 2 thừa nhận bất lợi chi phí của sách in trước khi câu 3 phản biện bằng "However", nên trạng từ nhượng bộ "Granted," là đáp án duy nhất đúng logic.',
        distractorNotes:
          'Consequently và Hence diễn tả hệ quả (lệch mạch nhượng bộ trước "However"); Otherwise ("nếu không thì") không phù hợp với sự thật đang nêu.',
        vocab: [
          {
            match: 'landscape',
            lemma: 'landscape',
            pos: 'n',
            ipa: '/ˈlænd.skeɪp/',
            meaning: 'bức tranh toàn cảnh của một lĩnh vực',
            note: 'Nghĩa bóng học thuật: publishing / media landscape',
          },
          {
            match: 'revival',
            lemma: 'revival',
            pos: 'n',
            ipa: '/rɪˈvaɪ.vəl/',
            meaning: 'sự hồi sinh, phục hưng',
            note: 'Collocation: economic / cultural revival',
          },
          {
            match: 'engagement',
            lemma: 'engagement',
            pos: 'n',
            ipa: '/ɪnˈɡeɪdʒ.mənt/',
            meaning: 'sự gắn kết, tương tác tích cực',
            note: 'Collocation: community engagement',
          },
        ],
      },
      {
        id: 't6-q7',
        topicId: 'connectors',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Sức khỏe',
        passage:
          'Public health officials launched a nationwide [[vaccination]] drive before the winter influenza peak arrived. ______ initial supply hiccups in remote mountainous districts, regional clinics managed to immunize over eighty percent of elderly residents ahead of target. Mobile medical vans played a [[pivotal]] role by reaching isolated villages twice a week. Epidemiologists predict that this broad coverage will sharply reduce seasonal [[hospitalizations]].',
        options: ['Notwithstanding', 'Although', 'Whereas', 'Nevertheless'],
        correctIndex: 0,
        explanation:
          'Theo sau chỗ trống là cụm danh từ ("initial supply hiccups...") mang ý nhượng bộ ("bất chấp"), nên giới từ trang trọng "Notwithstanding" là lựa chọn chính xác.',
        distractorNotes:
          'Although và Whereas là liên từ cần mệnh đề S + V; Nevertheless là trạng từ liên kết cần dấu phẩy và mệnh đề, không chi phối cụm danh từ.',
        vocab: [
          {
            match: 'vaccination',
            lemma: 'vaccination',
            pos: 'n',
            ipa: '/ˌvæk.sɪˈneɪ.ʃən/',
            meaning: 'việc tiêm chủng vắc-xin',
            note: 'Collocation: nationwide vaccination drive',
          },
          {
            match: 'pivotal',
            lemma: 'pivotal',
            pos: 'adj',
            ipa: '/ˈpɪv.ə.təl/',
            meaning: 'then chốt, mang tính quyết định',
            note: 'Collocation: play a pivotal role',
          },
          {
            match: 'hospitalizations',
            lemma: 'hospitalization',
            pos: 'n',
            ipa: '/ˌhɒs.pɪ.təl.aɪˈzeɪ.ʃən/',
            meaning: 'ca nhập viện',
            note: 'Thường dùng ở số nhiều trong báo cáo y tế công cộng',
          },
        ],
      },
      {
        id: 't6-q8',
        topicId: 'connectors',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Công nghệ',
        passage:
          'The university library has introduced a twenty-four-hour study wing equipped with soundproof booths and high-speed [[fiber]] connections. Undergraduate students may reserve these private rooms free of charge, ______ they check in within fifteen minutes of their booked slot. Unclaimed reservations are automatically released to walk-in learners to guarantee fair [[allocation]] of campus [[resources]].',
        options: ['even though', 'conversely', 'provided that', 'notwithstanding'],
        correctIndex: 2,
        explanation:
          'provided that ("miễn là / với điều kiện là") + mệnh đề nêu điều kiện bắt buộc để giữ chỗ phòng học miễn phí.',
        distractorNotes:
          'even though (mặc dù) sai nghĩa điều kiện; conversely là trạng từ không nối hai mệnh đề bằng dấu phẩy; notwithstanding đi với cụm danh từ.',
        vocab: [
          {
            match: 'fiber',
            lemma: 'fiber',
            pos: 'n',
            ipa: '/ˈfaɪ.bər/',
            meaning: 'cáp quang (kết nối mạng tốc độ cao)',
            note: 'Anh-Anh viết fibre; collocation: fiber connections',
          },
          {
            match: 'allocation',
            lemma: 'allocation',
            pos: 'n',
            ipa: '/ˌæl.əˈkeɪ.ʃən/',
            meaning: 'sự phân bổ hợp lý',
            note: 'Collocation: fair allocation of resources',
          },
          {
            match: 'resources',
            lemma: 'resource',
            pos: 'n',
            ipa: '/rɪˈzɔːs/',
            meaning: 'nguồn lực, tài nguyên',
            note: 'Collocation: campus / shared resources',
          },
        ],
      },
      {
        id: 't6-q9',
        topicId: 'connectors',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Môi trường',
        passage:
          'Coastal engineers are reinforcing sand dunes along the eastern peninsula with native sea grass and wooden [[barriers]]. Local authorities must complete the stabilization work before autumn typhoons arrive; ______, severe storm surges could erode the main coastal highway. Emergency [[diversion]] routes are expensive to maintain and would isolate several fishing communes. Community volunteers have joined crews each weekend to [[accelerate]] planting progress.',
        options: ['nonetheless', 'otherwise', 'conversely', 'hence'],
        correctIndex: 1,
        explanation:
          'otherwise ("nếu không thì") đứng sau dấu chấm phẩy, nối mệnh lệnh bắt buộc ("must complete") với hậu quả xấu giả định ("could erode").',
        distractorNotes:
          'nonetheless (tuy nhiên), conversely (ngược lại) và hence (do đó) đều không diễn tả hậu quả xảy ra khi điều kiện trước không đạt được.',
        vocab: [
          {
            match: 'barriers',
            lemma: 'barrier',
            pos: 'n',
            ipa: '/ˈbær.i.ər/',
            meaning: 'hàng rào chắn, rào cản vật lý',
            note: 'Collocation: protective / wooden barriers',
          },
          {
            match: 'diversion',
            lemma: 'diversion',
            pos: 'n',
            ipa: '/daɪˈvɜː.ʃən/',
            meaning: 'tuyến đường vòng phân luồng tạm thời',
            note: 'Collocation: emergency diversion route',
          },
          {
            match: 'accelerate',
            lemma: 'accelerate',
            pos: 'v',
            ipa: '/əkˈsel.ə.reɪt/',
            meaning: 'đẩy nhanh tiến độ, tăng tốc',
            note: 'Collocation: accelerate progress / growth',
          },
        ],
      },
      {
        id: 't6-q10',
        topicId: 'connectors',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Giáo dục',
        passage:
          'Several secondary schools have redesigned their science fairs to emphasize collaborative problem-solving over rote [[memorization]]. ______ most modern research relies on [[interdisciplinary]] teams, educators believe early exposure to group inquiry prepares learners for real laboratories. Students now pair coding skills with environmental fieldwork to monitor local water quality. Judges report that the resulting projects show greater originality and [[methodological]] rigor.',
        options: ['Notwithstanding', 'Albeit', 'Provided that', 'Given that'],
        correctIndex: 3,
        explanation:
          'Given that ("xét thấy rằng") + mệnh đề nêu một thực tế sẵn có làm căn cứ giải thích cho niềm tin và đổi mới của các nhà giáo dục.',
        distractorNotes:
          'Notwithstanding đi với cụm danh từ; Albeit không đứng trước mệnh đề đầy đủ; Provided that nêu điều kiện tương lai chứ không phải căn cứ thực tế.',
        vocab: [
          {
            match: 'memorization',
            lemma: 'memorization',
            pos: 'n',
            ipa: '/ˌmem.ə.raɪˈzeɪ.ʃən/',
            meaning: 'việc học thuộc lòng máy móc',
            note: 'Collocation: rote memorization',
          },
          {
            match: 'interdisciplinary',
            lemma: 'interdisciplinary',
            pos: 'adj',
            ipa: '/ˌɪn.tə.dɪs.əˈplɪn.ər.i/',
            meaning: 'liên ngành',
            note: 'Từ C1 tần suất cao trong chủ đề giáo dục đại học',
          },
          {
            match: 'methodological',
            lemma: 'methodological',
            pos: 'adj',
            ipa: '/ˌmeθ.ə.dəˈlɒdʒ.ɪ.kəl/',
            meaning: 'thuộc về phương pháp luận',
            note: 'Collocation: methodological rigor',
          },
        ],
      },
      {
        id: 't6-q11',
        topicId: 'connectors',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Nghề nghiệp',
        passage:
          'A longitudinal workplace study tracked employee [[retention]] across two hundred mid-sized technology firms over five years. Companies that offered transparent career ladders and flexible hybrid schedules saw annual turnover fall below eight percent. ______, organizations that enforced rigid attendance rules without clear promotion paths lost nearly a quarter of their junior staff. Human resource directors argue that trust-based policies deliver [[measurable]] savings in recruitment and [[onboarding]] costs.',
        options: ['Conversely', 'Consequently', 'Granted', 'Thereby'],
        correctIndex: 0,
        explanation:
          'Conversely ("ngược lại") mở đầu câu đối lập hoàn toàn giữa hai nhóm công ty: chính sách linh hoạt (nghỉ việc thấp) đối chiếu với chính sách cứng nhắc (mất gần 1/4 nhân sự).',
        distractorNotes:
          'Consequently (hệ quả) và Granted (nhượng bộ) lệch quan hệ đối xứng hai nhóm; Thereby không đứng độc lập đầu câu kèm dấu phẩy trước mệnh đề chia thì.',
        vocab: [
          {
            match: 'retention',
            lemma: 'retention',
            pos: 'n',
            ipa: '/rɪˈten.ʃən/',
            meaning: 'khả năng giữ chân nhân sự',
            note: 'Trái nghĩa ngữ cảnh: staff turnover',
          },
          {
            match: 'measurable',
            lemma: 'measurable',
            pos: 'adj',
            ipa: '/ˈmeʒ.ər.ə.bəl/',
            meaning: 'có thể đo lường rõ rệt',
            note: 'Collocation: measurable savings / impact',
          },
          {
            match: 'onboarding',
            lemma: 'onboarding',
            pos: 'n',
            ipa: '/ˈɒn.bɔː.dɪŋ/',
            meaning: 'quy trình hội nhập cho nhân viên mới',
            note: 'Thuật ngữ quản trị nhân sự hiện đại',
          },
        ],
      },
      {
        id: 't6-q12',
        topicId: 'connectors',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Văn hóa',
        passage:
          'Traditional ceramic villages along the Red River have faced declining apprenticeship numbers as younger residents seek urban factory wages. Artisan guilds realize that survival depends on blending [[ancestral]] glazing methods with contemporary architectural design, ______ the recent launch of an international residency program. Visiting designers collaborate with master potters to craft minimalist tableware for export markets. Early orders suggest this creative [[fusion]] can preserve local [[craftsmanship]] while raising household incomes.',
        options: ['therefore', 'nonetheless', 'hence', 'whereas'],
        correctIndex: 2,
        explanation:
          'Cấu trúc học thuật ", hence + cụm danh từ" ("do đó mới có sự ra mắt...") cho phép nêu hệ quả trực tiếp mà không cần thêm động từ chia thì.',
        distractorNotes:
          'therefore và nonetheless không đứng sau dấu phẩy để dẫn trực tiếp một cụm danh từ trần không động từ; whereas cần mệnh đề và mang nghĩa đối lập.',
        vocab: [
          {
            match: 'ancestral',
            lemma: 'ancestral',
            pos: 'adj',
            ipa: '/ænˈses.trəl/',
            meaning: 'truyền thống lâu đời, thuộc tổ tiên',
            note: 'Collocation: ancestral craft / glazing methods',
          },
          {
            match: 'fusion',
            lemma: 'fusion',
            pos: 'n',
            ipa: '/ˈfjuː.ʒən/',
            meaning: 'sự giao thoa, kết hợp sáng tạo',
            note: 'Collocation: creative / cultural fusion',
          },
          {
            match: 'craftsmanship',
            lemma: 'craftsmanship',
            pos: 'n',
            ipa: '/ˈkrɑːfts.mən.ʃɪp/',
            meaning: 'tay nghề thủ công tinh xảo',
            note: 'Danh từ không đếm được: preserve local craftsmanship',
          },
        ],
      },
    ],
  },
  {
    id: 'correlatives',
    order: 7,
    title: 'Neither / Either / Or',
    shortTitle: 'Neither / Either',
    subtitle:
      'Liên từ tương quan neither...nor, either...or, hòa hợp chủ vị và đảo ngữ phủ định.',
    accent: 'violet',
    theory: {
      summary:
        'Liên từ tương quan neither...nor và either...or thường xuyên xuất hiện trong câu hỏi hòa hợp chủ vị, cấu trúc song song, tránh phủ định kép và đảo ngữ phủ định.',
      rules: [
        {
          formula: 'neither A nor B | either A or B (song song ngữ pháp)',
          explanation:
            'Bắt buộc giữ đúng cặp neither...nor và either...or; hai thành phần A và B phải cùng từ loại/cấu trúc (V2-V2, V-ing-V-ing, cụm giới từ-cụm giới từ).',
          example:
            'Applicants may verify identity by either uploading a passport or attending an interview.',
        },
        {
          formula: 'Neither A nor B + V(theo B) | Either A or B + V(theo B)',
          explanation:
            'Quy tắc cận vị (proximity rule): động từ chia theo chủ ngữ đứng gần nó nhất (B), bất kể A là số ít hay số nhiều.',
          example:
            'Neither the engineers nor the supervisor has approved the draft yet.',
        },
        {
          formula: 'neither / either + N(số ít) | neither of / either of + determiner + N(số nhiều) + V(số ít trang trọng)',
          explanation:
            'Không có "of" thì đi trực tiếp với danh từ đếm được số ít; có "of" bắt buộc kèm từ hạn định (the/these/my) + danh từ số nhiều hoặc đại từ (them/us).',
          example:
            'Neither vessel passed inspection, and neither of the proposals meets our budget.',
        },
        {
          formula: 'Negative clause, and neither / nor + Aux + S + V',
          explanation:
            'Đồng tình phủ định dùng đảo ngữ: đưa trợ động từ (do/does/did/has/can) lên trước chủ ngữ sau neither/nor.',
          example:
            'The site does not show typos, nor does it trigger standard security filters.',
        },
        {
          formula: 'S + Aux + not + V ... either (KHÔNG dùng not ... neither)',
          explanation:
            'Trong câu đã có phủ định (not/never), cuối câu dùng "either" để tránh lỗi phủ định kép (double negation).',
          example:
            'The north runway was closed, and the south strip was not cleared either.',
        },
      ],
      traps: [
        {
          trap: 'Ghép chéo cặp thành neither...or hoặc either...nor.',
          fix: 'Luôn kiểm tra hai đầu cặp liên từ trước khi xét nghĩa: neither đi với nor; either đi với or.',
        },
        {
          trap: 'Chia động từ theo chủ ngữ đầu tiên (A) hoặc mặc định chia số nhiều khi thấy hai danh từ.',
          fix: 'Khoanh tròn đúng danh từ đứng ngay sau nor / or rồi chia động từ theo danh từ đó.',
        },
        {
          trap: 'Quên đảo trợ động từ sau neither/nor hoặc dùng "not ... neither" gây phủ định kép.',
          fix: 'Có "not" thì dùng "either" ở cuối câu; bắt đầu vế đồng tình bằng "neither/nor" thì đảo Aux + S + V.',
        },
      ],
    },
    questions: [
      {
        id: 't7-q1',
        topicId: 'correlatives',
        level: 'warmup',
        difficulty: 'Nhận biết',
        theme: 'Giáo dục',
        passage:
          'The revised [[syllabus]] accepts neither handwritten essays ______ late digital submissions without a formal medical [[certificate]].',
        options: ['or', 'and', 'nor', 'but'],
        correctIndex: 2,
        explanation:
          'Cặp liên từ tương quan chuẩn là "neither A nor B", diễn tả phủ định đồng thời cả hai đối tượng.',
        distractorNotes:
          'or chỉ đi với either; and đi với both; but đi với not only...but also.',
        vocab: [
          {
            match: 'syllabus',
            lemma: 'syllabus',
            pos: 'n',
            ipa: '/ˈsɪl.ə.bəs/',
            meaning: 'đề cương môn học',
            note: 'Collocation: revised / course syllabus',
          },
          {
            match: 'certificate',
            lemma: 'certificate',
            pos: 'n',
            ipa: '/səˈtɪf.ɪ.kət/',
            meaning: 'giấy chứng nhận',
            note: 'Collocation: medical certificate',
          },
        ],
      },
      {
        id: 't7-q2',
        topicId: 'correlatives',
        level: 'warmup',
        difficulty: 'Nhận biết',
        theme: 'Công nghệ',
        passage:
          'Neither the backup servers nor the main [[router]] ______ responding to remote [[diagnostic]] commands right now.',
        options: ['is', 'are', 'were', 'have been'],
        correctIndex: 0,
        explanation:
          'Theo quy tắc cận vị, động từ chia theo chủ ngữ gần nhất là "the main router" (số ít) và thì hiện tại tiếp diễn ("right now"), nên chọn "is".',
        distractorNotes:
          'are, were và have been đều là dạng số nhiều (nhầm chia theo "servers" hoặc gộp cả hai chủ ngữ).',
        vocab: [
          {
            match: 'router',
            lemma: 'router',
            pos: 'n',
            ipa: '/ˈruː.tər/',
            meaning: 'bộ định tuyến mạng',
            note: 'Thuật ngữ mạng máy tính thông dụng',
          },
          {
            match: 'diagnostic',
            lemma: 'diagnostic',
            pos: 'adj',
            ipa: '/ˌdaɪ.əɡˈnɒs.tɪk/',
            meaning: 'chẩn đoán lỗi (kỹ thuật hoặc y tế)',
            note: 'Collocation: diagnostic commands / tools',
          },
        ],
      },
      {
        id: 't7-q3',
        topicId: 'correlatives',
        level: 'warmup',
        difficulty: 'Thông hiểu',
        theme: 'Đô thị',
        passage:
          'After inspecting both coastal [[ferries]], the maritime officer concluded that ______ vessel met the updated emergency [[flotation]] standards.',
        options: ['neither of', 'either of', 'none of', 'neither'],
        correctIndex: 3,
        explanation:
          'Trước danh từ đếm được số ít không có mạo từ ("vessel"), ta dùng trực tiếp "neither" (không có "of") để chỉ cả hai chiếc phà đều không đạt chuẩn.',
        distractorNotes:
          'neither of, either of và none of đều phải đi với từ hạn định + danh từ số nhiều (như "the vessels"); ngoài ra none of dùng cho từ ba đối tượng trở lên.',
        vocab: [
          {
            match: 'ferries',
            lemma: 'ferry',
            pos: 'n',
            ipa: '/ˈfer.i/',
            meaning: 'phà chở khách và phương tiện',
            note: 'Collocation: coastal / passenger ferry',
          },
          {
            match: 'flotation',
            lemma: 'flotation',
            pos: 'n',
            ipa: '/fləʊˈteɪ.ʃən/',
            meaning: 'khả năng nổi, thiết bị cứu sinh nổi',
            note: 'Collocation: emergency flotation standards',
          },
        ],
      },
      {
        id: 't7-q4',
        topicId: 'correlatives',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Môi trường',
        passage:
          'The municipal waste department has revised collection rules for electronic [[appliances]] across residential blocks. Starting next Monday, households may leave old batteries ______ at designated supermarket drop-off bins or at weekend neighborhood recycling booths. Placing lithium cells inside ordinary kitchen trash poses a serious fire [[hazard]] for sorting facilities. Residents who follow the updated guidelines receive loyalty points toward public [[utility]] discounts.',
        options: ['neither', 'either', 'both', 'not only'],
        correctIndex: 1,
        explanation:
          'Liên từ "or" phía sau ("... or at weekend neighborhood recycling booths") đòi hỏi cặp tương quan "either ... or ..." để nêu hai điểm thu gom hợp lệ.',
        distractorNotes:
          'neither đi với nor (và sai nghĩa cấm đoán); both đi với and; not only đi với but also.',
        vocab: [
          {
            match: 'appliances',
            lemma: 'appliance',
            pos: 'n',
            ipa: '/əˈplaɪ.əns/',
            meaning: 'thiết bị điện gia dụng',
            note: 'Collocation: household / electronic appliances',
          },
          {
            match: 'hazard',
            lemma: 'hazard',
            pos: 'n',
            ipa: '/ˈhæz.əd/',
            meaning: 'mối nguy hiểm, rủi ro an toàn',
            note: 'Collocation: pose a fire / health hazard',
          },
          {
            match: 'utility',
            lemma: 'utility',
            pos: 'n',
            ipa: '/juːˈtɪl.ə.ti/',
            meaning: 'dịch vụ tiện ích công cộng (điện, nước)',
            note: 'Collocation: utility bills / discounts',
          },
        ],
      },
      {
        id: 't7-q5',
        topicId: 'correlatives',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Khoa học',
        passage:
          'Laboratory technicians noticed unexpected temperature spikes inside the botanical greenhouse overnight. According to the maintenance log, either the central thermostat or the roof ventilation [[sensors]] ______ [[malfunctioning]] whenever humidity climbs above eighty percent. Engineers plan to run a full [[calibration]] check before rare orchid specimens suffer lasting damage.',
        options: ['is', 'was', 'are', 'has been'],
        correctIndex: 2,
        explanation:
          'Chủ ngữ đứng gần động từ nhất sau "or" là "the roof ventilation sensors" (số nhiều), kết hợp hiện tại ("whenever humidity climbs") nên dùng "are".',
        distractorNotes:
          'is, was và has been đều là động từ số ít (sai do chia theo chủ ngữ đứng xa là "the central thermostat").',
        vocab: [
          {
            match: 'sensors',
            lemma: 'sensor',
            pos: 'n',
            ipa: '/ˈsen.sər/',
            meaning: 'cảm biến điện tử',
            note: 'Collocation: ventilation / motion sensors',
          },
          {
            match: 'malfunctioning',
            lemma: 'malfunction',
            pos: 'v',
            ipa: '/ˌmælˈfʌŋk.ʃən/',
            meaning: 'trục trặc, hoạt động sai lệch',
            note: 'Động từ học thuật thay cho break down',
          },
          {
            match: 'calibration',
            lemma: 'calibration',
            pos: 'n',
            ipa: '/ˌkæl.ɪˈbreɪ.ʃən/',
            meaning: 'sự hiệu chuẩn thiết bị đo',
            note: 'Collocation: run a calibration check',
          },
        ],
      },
      {
        id: 't7-q6',
        topicId: 'correlatives',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Sức khỏe',
        passage:
          'Nutritionists conducted a twelve-week trial to evaluate two popular low-sugar meal plans among office workers. Surprisingly, neither the blood pressure readings nor the average cholesterol level ______ significantly since the baseline [[screening]]. Researchers suspect that inconsistent sleep patterns and high workplace stress may have [[masked]] any dietary gains. A follow-up phase will track lifestyle habits more [[rigorously]] using wearable monitors.',
        options: ['has improved', 'have improved', 'were improving', 'are improving'],
        correctIndex: 0,
        explanation:
          'Cụm "since the baseline screening" yêu cầu thì hiện tại hoàn thành, và chủ ngữ cận vị "the average cholesterol level" là số ít nên chia "has improved".',
        distractorNotes:
          'have improved sai hòa hợp số ít; were improving và are improving vừa sai số ít vừa không tương thích với dấu hiệu "since".',
        vocab: [
          {
            match: 'screening',
            lemma: 'screening',
            pos: 'n',
            ipa: '/ˈskriː.nɪŋ/',
            meaning: 'đợt kiểm tra sàng lọc sức khỏe',
            note: 'Collocation: baseline / medical screening',
          },
          {
            match: 'masked',
            lemma: 'mask',
            pos: 'v',
            ipa: '/mɑːsk/',
            meaning: 'che khuất, làm mờ đi hiệu quả',
            note: 'Nghĩa học thuật hay gặp trong báo cáo nghiên cứu',
          },
          {
            match: 'rigorously',
            lemma: 'rigorously',
            pos: 'adv',
            ipa: '/ˈrɪɡ.ər.əs.li/',
            meaning: 'một cách chặt chẽ, nghiêm ngặt',
            note: 'Collocation: rigorously tested / tracked',
          },
        ],
      },
      {
        id: 't7-q7',
        topicId: 'correlatives',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Nghề nghiệp',
        passage:
          'Two veteran architects submitted competing blueprints for the downtown [[pedestrian]] footbridge earlier this spring. Although both concepts looked visually striking, ______ the proposals stays within the city budget. The review board therefore asked both studios to trim decorative steel arches and use lighter [[composite]] spans. Revised estimates must reach the procurement committee by the end of the [[quarter]].',
        options: ['either of', 'neither', 'both of', 'neither of'],
        correctIndex: 3,
        explanation:
          'Cấu trúc "neither of + the + N(số nhiều) + V(số ít trang trọng: stays)" mang nghĩa không bản đề xuất nào nằm trong ngân sách, khớp với việc hội đồng yêu cầu cả hai xưởng cắt giảm.',
        distractorNotes:
          'either of sai nghĩa (sẽ thành có phương án đạt ngân sách); neither thiếu "of" trước "the proposals"; both of không đi với động từ số ít "stays" và ngược nghĩa.',
        vocab: [
          {
            match: 'pedestrian',
            lemma: 'pedestrian',
            pos: 'adj',
            ipa: '/pəˈdes.tri.ən/',
            meaning: 'dành cho người đi bộ',
            note: 'Collocation: pedestrian footbridge / zone',
          },
          {
            match: 'composite',
            lemma: 'composite',
            pos: 'adj',
            ipa: '/ˈkɒm.pə.zɪt/',
            meaning: 'vật liệu tổng hợp nhẹ và bền',
            note: 'Thuật ngữ kỹ thuật xây dựng và hàng không',
          },
          {
            match: 'quarter',
            lemma: 'quarter',
            pos: 'n',
            ipa: '/ˈkwɔː.tər/',
            meaning: 'quý (ba tháng tài chính)',
            note: 'Collocation: by the end of the quarter',
          },
        ],
      },
      {
        id: 't7-q8',
        topicId: 'correlatives',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Du lịch',
        passage:
          'Heavy monsoon fog forced aviation controllers to delay several regional departures from the highland airport last night. Because visibility dropped below safe landing thresholds, the northern runway could not operate, and the southern landing strip was not cleared for takeoff ______. Airline staff distributed meal vouchers and arranged shuttle buses to nearby hotels for [[stranded]] travelers. Normal flight [[operations]] resumed shortly after dawn once brisk winds [[dispersed]] the mist.',
        options: ['neither', 'either', 'nor', 'too'],
        correctIndex: 1,
        explanation:
          'Mệnh đề đã mang dạng phủ định ("was not cleared") nên cuối câu phải dùng "either" ("cũng không") để tránh lỗi phủ định kép.',
        distractorNotes:
          'neither và nor tạo phủ định kép sai ngữ pháp khi đi cùng "not"; too chỉ dùng trong câu khẳng định.',
        vocab: [
          {
            match: 'stranded',
            lemma: 'stranded',
            pos: 'adj',
            ipa: '/ˈstræn.dɪd/',
            meaning: 'bị mắc kẹt không thể di chuyển tiếp',
            note: 'Collocation: stranded passengers / travelers',
          },
          {
            match: 'operations',
            lemma: 'operation',
            pos: 'n',
            ipa: '/ˌɒp.əˈreɪ.ʃən/',
            meaning: 'hoạt động vận hành bay',
            note: 'Collocation: resume normal operations',
          },
          {
            match: 'dispersed',
            lemma: 'disperse',
            pos: 'v',
            ipa: '/dɪˈspɜːs/',
            meaning: 'xua tan, làm phân tán',
            note: 'Collocation: disperse fog / mist / crowds',
          },
        ],
      },
      {
        id: 't7-q9',
        topicId: 'correlatives',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Văn hóa',
        passage:
          'Architectural historians recently examined why the century-old opera house survived decades of coastal humidity intact. Original builders did not rely on synthetic sealants to shield the timber beams, and ______ industrial coatings to cover the lime-plaster [[facade]]. Instead, they mixed crushed oyster shells with natural tree resin to create a [[breathable]] protective layer. Restoration crews now study these traditional [[formulations]] before repairing historic landmarks.',
        options: [
          'neither they used',
          'either did they use',
          'neither did they use',
          'so did they not use',
        ],
        correctIndex: 2,
        explanation:
          'Đồng tình phủ định ở thì quá khứ đơn bắt buộc dùng cấu trúc đảo ngữ "neither + did + S + V nguyên mẫu" ("và họ cũng không dùng lớp phủ công nghiệp").',
        distractorNotes:
          'neither they used thiếu đảo ngữ; either không dùng cho đảo ngữ phủ định; so did they not use sai hoàn toàn cấu trúc tiếng Anh.',
        vocab: [
          {
            match: 'facade',
            lemma: 'facade',
            pos: 'n',
            ipa: '/fəˈsɑːd/',
            meaning: 'mặt tiền của công trình kiến trúc',
            note: 'Từ gốc Pháp hay xuất hiện trong chủ đề kiến trúc/di sản',
          },
          {
            match: 'breathable',
            lemma: 'breathable',
            pos: 'adj',
            ipa: '/ˈbriː.ðə.bəl/',
            meaning: 'thoáng khí, cho hơi ẩm thoát qua',
            note: 'Collocation: breathable fabric / layer',
          },
          {
            match: 'formulations',
            lemma: 'formulation',
            pos: 'n',
            ipa: '/ˌfɔː.mjʊˈleɪ.ʃən/',
            meaning: 'công thức pha chế, phối trộn',
            note: 'Collocation: traditional / chemical formulations',
          },
        ],
      },
      {
        id: 't7-q10',
        topicId: 'correlatives',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Kinh tế',
        passage:
          'Independent auditors reviewed why the regional logistics startup expanded so smoothly across three Southeast Asian hubs. Unlike [[reckless]] competitors, the founders neither overborrowed from short-term lenders ______ unnecessary regional warehouses before verifying local demand. Every expansion step depended on signed distribution contracts and verified cash reserves. Investors praised this [[prudent]] approach for shielding the firm against sudden interest-rate [[volatility]].',
        options: ['nor leased', 'or leasing', 'nor did they leasing', 'or leased'],
        correctIndex: 0,
        explanation:
          'Cấu trúc tương quan "neither + V2 (overborrowed) ... nor + V2 (leased)" bảo đảm đúng cặp neither...nor và giữ song song thì quá khứ đơn.',
        distractorNotes:
          'or leasing và or leased ghép sai cặp "neither...or"; nor did they leasing sai ngữ pháp (sau did phải là động từ nguyên mẫu).',
        vocab: [
          {
            match: 'reckless',
            lemma: 'reckless',
            pos: 'adj',
            ipa: '/ˈrek.ləs/',
            meaning: 'liều lĩnh, thiếu thận trọng',
            note: 'Trái nghĩa trực tiếp với prudent trong cùng đoạn',
          },
          {
            match: 'prudent',
            lemma: 'prudent',
            pos: 'adj',
            ipa: '/ˈpruː.dənt/',
            meaning: 'thận trọng, khôn ngoan về tài chính',
            note: 'Collocation: a prudent approach / policy',
          },
          {
            match: 'volatility',
            lemma: 'volatility',
            pos: 'n',
            ipa: '/ˌvɒl.əˈtɪl.ə.ti/',
            meaning: 'sự biến động khó lường (thị trường, lãi suất)',
            note: 'Collocation: market / interest-rate volatility',
          },
        ],
      },
      {
        id: 't7-q11',
        topicId: 'correlatives',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Công nghệ',
        passage:
          'The cybersecurity lab published an urgent [[advisory]] after detecting a sophisticated phishing campaign targeting university accounts. The forged login page does not display obvious spelling mistakes, nor ______ standard browser [[filters]] during initial testing. Attackers clone legitimate [[authentication]] portals and rotate web addresses every few hours to [[evade]] detection. IT administrators strongly urge students to activate hardware security keys immediately.',
        options: ['it triggers', 'does it triggers', 'triggers it', 'does it trigger'],
        correctIndex: 3,
        explanation:
          'Sau liên từ phủ định "nor" nối hai mệnh đề độc lập, bắt buộc đảo ngữ với trợ động từ hiện tại đơn: "nor + does + S (it) + V nguyên mẫu (trigger)".',
        distractorNotes:
          'it triggers thiếu đảo ngữ; does it triggers thừa đuôi -s sau trợ động từ does; triggers it đảo sai động từ thường mà thiếu trợ động từ.',
        vocab: [
          {
            match: 'advisory',
            lemma: 'advisory',
            pos: 'n',
            ipa: '/ədˈvaɪ.zər.i/',
            meaning: 'thông báo khuyến cáo khẩn cấp',
            note: 'Collocation: issue / publish a security advisory',
          },
          {
            match: 'filters',
            lemma: 'filter',
            pos: 'n',
            ipa: '/ˈfɪl.tər/',
            meaning: 'bộ lọc bảo mật trình duyệt',
            note: 'Collocation: spam / browser filters',
          },
          {
            match: 'authentication',
            lemma: 'authentication',
            pos: 'n',
            ipa: '/ɔːˌθen.tɪˈkeɪ.ʃən/',
            meaning: 'xác thực danh tính đăng nhập',
            note: 'Collocation: two-factor authentication',
          },
          {
            match: 'evade',
            lemma: 'evade',
            pos: 'v',
            ipa: '/ɪˈveɪd/',
            meaning: 'lẩn tránh, né tránh sự phát hiện',
            note: 'Collocation: evade detection / taxes',
          },
        ],
      },
      {
        id: 't7-q12',
        topicId: 'correlatives',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Giáo dục',
        passage:
          'Graduate fellows must validate their survey findings before submitting manuscripts to the peer-reviewed university [[journal]]. Under the updated [[ethics]] charter, authors can verify participant consent by ______ signed digital forms or recording brief verbal confirmations during interviews. Omitting documented approval automatically [[disqualifies]] a submission from the spring issue. Faculty editors emphasize that transparent verification protects both respondents and institutional [[credibility]].',
        options: [
          'neither collecting',
          'either collecting',
          'either to collect',
          'either collect',
        ],
        correctIndex: 1,
        explanation:
          'Sau giới từ "by" cần danh động từ (V-ing) song song với "recording" sau "or", đồng thời cặp "either ... or" diễn tả hai cách xác minh hợp lệ.',
        distractorNotes:
          'neither collecting ghép sai cặp "neither...or" và sai nghĩa; either to collect và either collect sai ngữ pháp sau giới từ "by" và phá vỡ cấu trúc song song với "recording".',
        vocab: [
          {
            match: 'journal',
            lemma: 'journal',
            pos: 'n',
            ipa: '/ˈdʒɜː.nəl/',
            meaning: 'tạp chí nghiên cứu khoa học',
            note: 'Collocation: peer-reviewed academic journal',
          },
          {
            match: 'ethics',
            lemma: 'ethics',
            pos: 'n',
            ipa: '/ˈeθ.ɪks/',
            meaning: 'đạo đức nghiên cứu, chuẩn mực đạo đức',
            note: 'Collocation: research ethics charter',
          },
          {
            match: 'disqualifies',
            lemma: 'disqualify',
            pos: 'v',
            ipa: '/dɪˈskwɒl.ɪ.faɪ/',
            meaning: 'loại bỏ tư cách dự tuyển hoặc xuất bản',
            note: 'Cấu trúc: disqualify someone/something from',
          },
          {
            match: 'credibility',
            lemma: 'credibility',
            pos: 'n',
            ipa: '/ˌkred.əˈbɪl.ə.ti/',
            meaning: 'uy tín, độ tin cậy',
            note: 'Collocation: institutional / academic credibility',
          },
        ],
      },
    ],
  },
];
