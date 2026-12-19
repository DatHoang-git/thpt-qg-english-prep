import type { Topic } from '../types/quiz';

export const topicsPart4: Topic[] = [
  {
    id: 'gerunds-infinitives',
    order: 11,
    category: 'extended',
    title: 'Danh động từ & Động từ nguyên mẫu',
    shortTitle: 'V-ing & to V',
    subtitle:
      'Cấu trúc V-ing / to V, cụm to + V-ing dễ bẫy và động từ đổi nghĩa theo dạng.',
    accent: 'rose',
    theory: {
      summary:
        'Dạng động từ theo sau một động từ, tính từ hoặc giới từ không thể dịch thuần theo nghĩa tiếng Việt mà phải căn cứ vào khung cấu trúc cố định, tân ngữ đi kèm, sắc thái chủ động hay bị động và mốc thời gian xảy ra hành động.',
      rules: [
        {
          formula: 'V + V-ing (avoid, postpone, risk, deny, entail, anticipate, consider, appreciate)',
          explanation:
            'Nhóm động từ chỉ sự né tránh, trì hoãn, chấp nhận rủi ro, đòi hỏi hệ quả hoặc cân nhắc luôn đi trực tiếp với danh động từ (V-ing).',
          example: 'Expanding the transit line entails overhauling three legacy substations.',
        },
        {
          formula: 'V + to V / V + O + to V (afford, strive, pledge, opt, fail, hesitate; enable/compel/urge/authorize + O + to V)',
          explanation:
            'Nhóm động từ chỉ mục tiêu, cam kết, lựa chọn hoặc tác động lên đối tượng khác dùng động từ nguyên mẫu có to; khi đổi sang bị động vẫn giữ to V (be authorized/allowed/compelled to V).',
          example: 'The grant enabled rural clinics to upgrade their diagnostic scanners.',
        },
        {
          formula: 'allow / advise / recommend + V-ing (không tân ngữ) vs + O + to V (có tân ngữ)',
          explanation:
            'Ba động từ này đổi cấu trúc ngay khi có hoặc không có tân ngữ chỉ người đứng liền sau; ở thể bị động luôn dùng be allowed/advised/recommended to V.',
          example: 'The archive does not allow photographing fragile manuscripts, though staff allow researchers to inspect replicas.',
        },
        {
          formula: 'Động từ đổi nghĩa: stop / remember / forget / regret / try / mean + V-ing vs + to V',
          explanation:
            'V-ing thường gắn với hành động đã diễn ra, thói quen đang làm, thử nghiệm hoặc hệ quả kéo theo; to V gắn với mục đích, nhiệm vụ cần làm, thông báo trang trọng hoặc ý định.',
          example: 'Coastal vessels stopped dumping waste into the bay; we regret to inform clients of the delay.',
        },
        {
          formula: 'Giới từ to + V-ing & Cụm cố định (be committed/accustomed/dedicated/used to, object to, look forward to, lead/contribute to; have difficulty / worth / it is no use / cannot help + V-ing)',
          explanation:
            'Khi "to" đóng vai trò giới từ chứ không phải dấu hiệu nguyên mẫu, động từ theo sau bắt buộc chia ở dạng V-ing; phân biệt rõ be/get used to V-ing (quen với) và used to V (đã từng).',
          example: 'Residents strongly objected to converting the historic courtyard into a parking lot.',
        },
        {
          formula: 'Bị động & Hoàn thành (being + V3, to be + V3, to have + V3) & Động từ nguyên mẫu không to (make/let + O + V vs be made to V)',
          explanation:
            'Dùng being + V3 hoặc to be + V3 khi chủ ngữ chịu tác động; dùng to have + V3 khi hành động xảy ra trước động từ chính; dạng bị động của make + O + V phải khôi phục to (be made to V).',
          example: 'The ancient canal is believed to have operated over two millennia ago; contractors were made to disclose all emissions.',
        },
      ],
      traps: [
        {
          trap: 'Thấy chữ "to" trong committed to, object to, contribute to, be used to liền chọn động từ nguyên mẫu V.',
          fix: 'Thử thay cụm sau "to" bằng một danh từ (VD: object to the plan); nếu hợp nghĩa thì "to" là giới từ và bắt buộc đi với V-ing.',
        },
        {
          trap: 'Chọn allow/advise + to V khi phía sau không hề có tân ngữ chỉ người.',
          fix: 'Kiểm tra ngay sau allow/advise/recommend: không có tân ngữ thì dùng V-ing, có tân ngữ hoặc ở dạng bị động mới dùng to V.',
        },
        {
          trap: 'Giữ nguyên động từ trần sau thể bị động be made (VD: were made disclose).',
          fix: 'Chỉ ở thể chủ động mới dùng make + O + V trần; hễ chuyển sang bị động phải viết be made + to V.',
        },
        {
          trap: 'Bỏ qua yếu tố bị động hoặc mốc thời gian quá khứ nên chọn V-ing/to V chủ động thay vì being V3, to be V3 hoặc to have V3.',
          fix: 'Kiểm tra chủ ngữ là người thực hiện hay đối tượng chịu tác động, đồng thời soi các dấu hiệu thời gian hoàn tất trước hiện tại như "millennia ago".',
        },
      ],
    },
    questions: [
      {
        id: 't11-q1',
        topicId: 'gerunds-infinitives',
        level: 'warmup',
        difficulty: 'Nhận biết',
        theme: 'Môi trường',
        passage:
          'Municipal officials postponed ______ the new congestion charge until the metro extension becomes fully [[operational]].',
        options: ['to launch', 'launching', 'launch', 'launched'],
        correctIndex: 1,
        explanation:
          'Động từ postpone (trì hoãn) luôn theo sau bởi danh động từ (V-ing), nên launching là đáp án chính xác.',
        distractorNotes:
          'A sai vì postpone không đi với to V; C sai dạng nguyên mẫu trần; D sai dạng quá khứ phân từ.',
        vocab: [
          {
            match: 'operational',
            lemma: 'operational',
            pos: 'adj',
            ipa: '/ˌɒp.əˈreɪ.ʃən.əl/',
            meaning: 'sẵn sàng hoạt động, đi vào vận hành',
            note: 'become fully operational: chính thức vận hành hoàn chỉnh',
          },
        ],
      },
      {
        id: 't11-q2',
        topicId: 'gerunds-infinitives',
        level: 'warmup',
        difficulty: 'Nhận biết',
        theme: 'Công nghệ',
        passage:
          'Despite months of intensive testing, the startup failed ______ enough venture capital to scale its [[prototype]].',
        options: ['securing', 'secure', 'to secure', 'secured'],
        correctIndex: 2,
        explanation:
          'Động từ fail (thất bại trong việc gì) luôn đi với động từ nguyên mẫu có to (fail to V), nên to secure là đáp án đúng.',
        distractorNotes:
          'A sai vì fail không theo sau bởi V-ing; B thiếu to; D sai dạng phân từ.',
        vocab: [
          {
            match: 'prototype',
            lemma: 'prototype',
            pos: 'n',
            ipa: '/ˈprəʊ.tə.taɪp/',
            meaning: 'nguyên mẫu thử nghiệm',
            note: 'scale a prototype: nhân rộng mẫu thử lên quy mô sản xuất',
          },
        ],
      },
      {
        id: 't11-q3',
        topicId: 'gerunds-infinitives',
        level: 'warmup',
        difficulty: 'Thông hiểu',
        theme: 'Giáo dục',
        passage:
          'High-speed satellite broadband has enabled students in remote highland [[communes]] ______ live science laboratories.',
        options: ['to access', 'accessing', 'access', 'accessed'],
        correctIndex: 0,
        explanation:
          'Cấu trúc enable + O + to V (giúp ai có thể làm gì) yêu cầu động từ nguyên mẫu có to phía sau tân ngữ students.',
        distractorNotes:
          'B dùng sai V-ing sau enable + O; C thiếu to vì enable không thuộc nhóm động từ tri giác hay make/let; D sai thể phân từ.',
        vocab: [
          {
            match: 'communes',
            lemma: 'commune',
            pos: 'n',
            ipa: '/ˈkɒm.juːn/',
            meaning: 'xã, cộng đồng dân cư địa phương',
            note: 'remote highland communes: các xã vùng cao hẻo lánh',
          },
        ],
      },
      {
        id: 't11-q4',
        topicId: 'gerunds-infinitives',
        level: 'warmup',
        difficulty: 'Thông hiểu',
        theme: 'Đô thị',
        passage:
          'The city council remains firmly committed to ______ shaded pedestrian [[corridors]] across every newly developed district.',
        options: ['expand', 'expanded', 'be expanded', 'expanding'],
        correctIndex: 3,
        explanation:
          'Trong cụm be committed to (cam kết với việc gì), "to" là giới từ nên động từ theo sau bắt buộc ở dạng V-ing (expanding).',
        distractorNotes:
          'A và C mắc bẫy nhầm "to" là dấu hiệu của động từ nguyên mẫu; B là phân từ quá khứ không đi trực tiếp sau giới từ.',
        vocab: [
          {
            match: 'corridors',
            lemma: 'corridor',
            pos: 'n',
            ipa: '/ˈkɒr.ɪ.dɔːr/',
            meaning: 'hành lang, tuyến giao thông nối liền',
            note: 'pedestrian corridor: hành lang đi bộ',
          },
        ],
      },
      {
        id: 't11-q5',
        topicId: 'gerunds-infinitives',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Kinh tế',
        passage:
          'Transitioning a regional manufacturing hub toward carbon neutrality requires far more than purchasing offsets. According to an independent [[audit]], meeting the upcoming export standards entails ______ outdated assembly machinery across forty factories. Although the upfront expenditure looks [[daunting]], analysts emphasize that early modernization protects long-term [[competitiveness]].',
        options: ['to overhaul', 'overhaul', 'overhauling', 'overhauled'],
        correctIndex: 2,
        explanation:
          'Động từ entail (đòi hỏi, kéo theo việc gì) luôn đi trực tiếp với danh động từ V-ing, nên overhauling là đáp án đúng.',
        distractorNotes:
          'A nhầm entail với các động từ đi với to V như need hoặc require; B và D sai dạng động từ sau entail.',
        vocab: [
          {
            match: 'audit',
            lemma: 'audit',
            pos: 'n',
            ipa: '/ˈɔː.dɪt/',
            meaning: 'cuộc kiểm toán, đánh giá độc lập',
            note: 'independent audit: đánh giá/kiểm toán độc lập',
          },
          {
            match: 'daunting',
            lemma: 'daunting',
            pos: 'adj',
            ipa: '/ˈdɔːn.tɪŋ/',
            meaning: 'gây nản lòng, đầy thách thức',
            note: 'daunting cost/task: chi phí/nhiệm vụ đáng ngại',
          },
          {
            match: 'competitiveness',
            lemma: 'competitiveness',
            pos: 'n',
            ipa: '/kəmˈpet.ɪ.tɪv.nəs/',
            meaning: 'năng lực cạnh tranh',
            note: 'long-term competitiveness: sức cạnh tranh dài hạn',
          },
        ],
      },
      {
        id: 't11-q6',
        topicId: 'gerunds-infinitives',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Sức khỏe',
        passage:
          'Faced with rising rates of seasonal burnout among emergency nurses, the hospital board redesigned its shift roster. Rather than offering short-term overtime bonuses, administrators opted ______ predictable recovery days between night rotations. Within six months, staff [[attrition]] declined sharply while patient [[satisfaction]] scores reached a five-year high. Medical associations have since cited the [[initiative]] as a sustainable staffing model.',
        options: ['to prioritize', 'prioritizing', 'prioritize', 'prioritized'],
        correctIndex: 0,
        explanation:
          'Động từ opt (lựa chọn làm gì) đi với cấu trúc cố định opt + to V, nên to prioritize là lựa chọn chính xác.',
        distractorNotes:
          'B sai vì opt không đi trực tiếp với V-ing (nếu dùng giới từ thì phải là opt for + N/V-ing); C thiếu to; D sai phân từ.',
        vocab: [
          {
            match: 'attrition',
            lemma: 'attrition',
            pos: 'n',
            ipa: '/əˈtrɪʃ.ən/',
            meaning: 'sự hao hụt nhân sự, nghỉ việc dần',
            note: 'staff attrition: tỷ lệ nhân sự rời bỏ công việc',
          },
          {
            match: 'satisfaction',
            lemma: 'satisfaction',
            pos: 'n',
            ipa: '/ˌsæt.ɪsˈfæk.ʃən/',
            meaning: 'sự hài lòng',
            note: 'patient satisfaction: mức độ hài lòng của bệnh nhân',
          },
          {
            match: 'initiative',
            lemma: 'initiative',
            pos: 'n',
            ipa: '/ɪˈnɪʃ.ə.tɪv/',
            meaning: 'sáng kiến, chương trình hành động',
            note: 'cite an initiative: dẫn chứng một sáng kiến',
          },
        ],
      },
      {
        id: 't11-q7',
        topicId: 'gerunds-infinitives',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Du lịch',
        passage:
          'Many international visitors arriving in the historic quarter admire its narrow [[alleyways]] and century-old shophouses. However, first-time travelers often have considerable difficulty ______ the unmarked intersections once evening traffic intensifies. To [[alleviate]] this confusion without spoiling the heritage aesthetic, local authorities installed subtle bilingual plaques at major corners. The quiet upgrade has made evening [[strolls]] far more welcoming for solo guests.',
        options: ['to navigate', 'navigate', 'navigated', 'navigating'],
        correctIndex: 3,
        explanation:
          'Cấu trúc cố định have difficulty (in) + V-ing (gặp khó khăn khi làm gì) luôn yêu cầu danh động từ, nên navigating là đáp án đúng.',
        distractorNotes:
          'A là bẫy phổ biến khi học sinh dịch theo cấu trúc difficult + to V; B và C đều sai ngữ pháp sau have difficulty.',
        vocab: [
          {
            match: 'alleyways',
            lemma: 'alleyway',
            pos: 'n',
            ipa: '/ˈæl.i.weɪ/',
            meaning: 'con hẻm, ngõ nhỏ',
            note: 'narrow alleyways: những con ngõ hẹp',
          },
          {
            match: 'alleviate',
            lemma: 'alleviate',
            pos: 'v',
            ipa: '/əˈliː.vi.eɪt/',
            meaning: 'làm dịu bớt, giảm nhẹ',
            note: 'alleviate confusion/congestion: giảm bớt sự rối rắm/ùn tắc',
          },
          {
            match: 'strolls',
            lemma: 'stroll',
            pos: 'n',
            ipa: '/strəʊl/',
            meaning: 'chuyến đi dạo thư thả',
            note: 'evening stroll: buổi tản bộ buổi tối',
          },
        ],
      },
      {
        id: 't11-q8',
        topicId: 'gerunds-infinitives',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Giáo dục',
        passage:
          'To uphold academic [[integrity]] during oral capstone defenses, the engineering faculty updated its examination handbook. Under the revised regulations, the assessment board does not allow ______ unverified generative scripts during live problem-solving rounds. Candidates may only refer to printed formulas that have been [[endorsed]] by their supervisors in advance. Faculty chairs report that the clearer boundary encourages deeper conceptual [[mastery]].',
        options: ['to consult', 'consulting', 'consult', 'to be consulted'],
        correctIndex: 1,
        explanation:
          'Khi động từ allow không có tân ngữ chỉ người đứng ngay sau (allow + V-ing), động từ theo sau bắt buộc dùng dạng V-ing (consulting).',
        distractorNotes:
          'A sai vì allow + to V chỉ dùng khi có tân ngữ (allow candidates to consult) hoặc ở thể bị động; C và D đều sai cấu trúc.',
        vocab: [
          {
            match: 'integrity',
            lemma: 'integrity',
            pos: 'n',
            ipa: '/ɪnˈteɡ.rə.ti/',
            meaning: 'sự liêm chính, tính trung thực',
            note: 'academic integrity: liêm chính học thuật',
          },
          {
            match: 'endorsed',
            lemma: 'endorse',
            pos: 'v',
            ipa: '/ɪnˈdɔːs/',
            meaning: 'chấp thuận, xác nhận chính thức',
            note: 'endorsed by supervisors: được giảng viên hướng dẫn phê duyệt',
          },
          {
            match: 'mastery',
            lemma: 'mastery',
            pos: 'n',
            ipa: '/ˈmɑː.stər.i/',
            meaning: 'sự thông thạo, nắm vững',
            note: 'conceptual mastery: sự nắm vững khái niệm cốt lõi',
          },
        ],
      },
      {
        id: 't11-q9',
        topicId: 'gerunds-infinitives',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Công nghệ',
        passage:
          'Following a nationwide [[cybersecurity]] review, public hospitals tightened access protocols for clinical records. Only certified data stewards are now authorized ______ anonymized diagnostic datasets onto external research servers. Every transfer generates an [[immutable]] timestamp that compliance officers audit weekly. Hospital directors believe these layered [[safeguards]] balance medical innovation with patient confidentiality.',
        options: ['to upload', 'uploading', 'upload', 'uploaded'],
        correctIndex: 0,
        explanation:
          'Ở thể bị động của cấu trúc authorize + O + to V, động từ theo sau be authorized bắt buộc giữ dạng nguyên mẫu có to (to upload).',
        distractorNotes:
          'B sai vì thể bị động của nhóm động từ allow/authorize/compel luôn dùng to V chứ không dùng V-ing; C thiếu to; D sai dạng phân từ.',
        vocab: [
          {
            match: 'cybersecurity',
            lemma: 'cybersecurity',
            pos: 'n',
            ipa: '/ˌsaɪ.bə.sɪˈkjʊə.rə.ti/',
            meaning: 'an ninh mạng',
            note: 'cybersecurity review: đợt rà soát an ninh mạng',
          },
          {
            match: 'immutable',
            lemma: 'immutable',
            pos: 'adj',
            ipa: '/ɪˈmjuː.tə.bəl/',
            meaning: 'bất biến, không thể sửa đổi',
            note: 'immutable timestamp: dấu thời gian không thể chỉnh sửa',
          },
          {
            match: 'safeguards',
            lemma: 'safeguard',
            pos: 'n',
            ipa: '/ˈseɪf.ɡɑːd/',
            meaning: 'biện pháp bảo vệ, rào chắn an toàn',
            note: 'layered safeguards: các lớp bảo vệ đa tầng',
          },
        ],
      },
      {
        id: 't11-q10',
        topicId: 'gerunds-infinitives',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Nghề nghiệp',
        passage:
          'When Linh transferred from a boutique design agency to a multinational logistics firm, the pace initially felt [[overwhelming]]. Having previously managed just three accounts at once, she was not used to ______ simultaneous deadlines across four time zones. Through structured weekly [[briefings]] and peer mentoring, she steadily refined her workflow. Today, she leads a cross-regional operations desk with remarkable [[composure]].',
        options: ['coordinate', 'coordinated', 'be coordinated', 'coordinating'],
        correctIndex: 3,
        explanation:
          'Cấu trúc be used to + V-ing (quen với việc gì) có "to" là giới từ, nên phải chọn danh động từ coordinating.',
        distractorNotes:
          'A nhầm với cấu trúc used to + V (đã từng làm gì trong quá khứ); B và C sai ngữ pháp sau giới từ to.',
        vocab: [
          {
            match: 'overwhelming',
            lemma: 'overwhelming',
            pos: 'adj',
            ipa: '/ˌəʊ.vəˈwel.mɪŋ/',
            meaning: 'choáng ngợp, quá sức',
            note: 'feel overwhelming: gây cảm giác choáng ngợp',
          },
          {
            match: 'briefings',
            lemma: 'briefing',
            pos: 'n',
            ipa: '/ˈbriː.fɪŋ/',
            meaning: 'buổi họp giao ban, phổ biến ngắn gọn',
            note: 'weekly briefing: cuộc họp giao ban hằng tuần',
          },
          {
            match: 'composure',
            lemma: 'composure',
            pos: 'n',
            ipa: '/kəmˈpəʊ.ʒər/',
            meaning: 'sự điềm tĩnh, bình tĩnh',
            note: 'with remarkable composure: với sự điềm tĩnh đáng nể',
          },
        ],
      },
      {
        id: 't11-q11',
        topicId: 'gerunds-infinitives',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Môi trường',
        passage:
          'For decades, unregulated fishing vessels treated the outer lagoon as a convenient disposal zone for worn-out equipment. After strict marine [[sanctions]] took effect two years ago, commercial crews finally stopped ______ torn synthetic nets directly into the bay. Satellite patrols and portside recycling bins reinforced compliance across every local [[harbor]]. Marine biologists already note encouraging signs of [[regeneration]] along the shallow coral beds.',
        options: ['to dump', 'dumping', 'dump', 'dumped'],
        correctIndex: 1,
        explanation:
          'Ngữ cảnh cho thấy các tàu cá đã chấm dứt hoàn toàn hành vi xả lưới rách sau khi lệnh trừng phạt có hiệu lực, nên dùng stop + V-ing (dừng hẳn việc đang làm).',
        distractorNotes:
          'A (stop to dump) mang nghĩa dừng việc khác lại ĐỂ xả lưới, trái ngược hoàn toàn với ngữ cảnh tuân thủ luật bảo vệ biển; C và D sai ngữ pháp.',
        vocab: [
          {
            match: 'sanctions',
            lemma: 'sanction',
            pos: 'n',
            ipa: '/ˈsæŋk.ʃən/',
            meaning: 'chế tài, biện pháp trừng phạt',
            note: 'strict sanctions: các chế tài nghiêm khắc',
          },
          {
            match: 'harbor',
            lemma: 'harbor',
            pos: 'n',
            ipa: '/ˈhɑː.bər/',
            meaning: 'bến cảng',
            note: 'local harbor: cảng cá địa phương',
          },
          {
            match: 'regeneration',
            lemma: 'regeneration',
            pos: 'n',
            ipa: '/rɪˌdʒen.əˈreɪ.ʃən/',
            meaning: 'sự tái sinh, phục hồi tự nhiên',
            note: 'coral regeneration: sự phục hồi rạn san hô',
          },
        ],
      },
      {
        id: 't11-q12',
        topicId: 'gerunds-infinitives',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Đô thị',
        passage:
          'Nearly thirty years have passed since the steel suspension bridge replaced the old river crossing. Even so, elderly residents along the northern embankment still vividly remember ______ wooden commuter ferries through thick morning mist before dawn. Local archivists recently recorded these personal [[recollections]] for a permanent waterfront exhibition. Younger visitors say the oral histories bring the neighborhood past into sharp [[perspective]] and deepen civic [[pride]].',
        options: ['to board', 'board', 'boarding', 'boarded'],
        correctIndex: 2,
        explanation:
          'Cụm "still vividly remember" kết hợp mốc quá khứ "Nearly thirty years have passed" diễn tả ký ức về sự việc đã từng làm, nên phải dùng remember + V-ing (boarding).',
        distractorNotes:
          'A (remember to board) mang nghĩa nhớ bổn phận phải lên phà (chưa làm), hoàn toàn lệch nghĩa hồi tưởng; B và D sai dạng động từ.',
        vocab: [
          {
            match: 'recollections',
            lemma: 'recollection',
            pos: 'n',
            ipa: '/ˌrek.əˈlek.ʃən/',
            meaning: 'ký ức, hồi ức',
            note: 'personal recollections: những hồi ức cá nhân',
          },
          {
            match: 'perspective',
            lemma: 'perspective',
            pos: 'n',
            ipa: '/pəˈspek.tɪv/',
            meaning: 'góc nhìn, chiều sâu nhận thức',
            note: 'bring into sharp perspective: làm rõ nét góc nhìn',
          },
          {
            match: 'pride',
            lemma: 'pride',
            pos: 'n',
            ipa: '/praɪd/',
            meaning: 'niềm tự hào',
            note: 'civic pride: niềm tự hào công dân/địa phương',
          },
        ],
      },
      {
        id: 't11-q13',
        topicId: 'gerunds-infinitives',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Văn hóa',
        passage:
          'A private consortium recently proposed replacing an abandoned silk weaving hall with a luxury shopping arcade. Heritage architects and neighborhood residents strenuously objected to ______ the century-old timber structure into a commercial complex. During three heated public [[hearings]], citizens submitted alternative plans for a community craft museum. Facing unified [[opposition]], the developer withdrew its original blueprint and agreed to [[collaborate]] with conservationists.',
        options: ['convert', 'converted', 'be converted', 'converting'],
        correctIndex: 3,
        explanation:
          'Trong cụm động từ object to (phản đối việc gì), "to" là giới từ nên động từ phía sau phải chia ở dạng danh động từ V-ing (converting).',
        distractorNotes:
          'A và C rơi vào bẫy nhầm "to" là nguyên mẫu; B là quá khứ phân từ không thể đứng trực tiếp sau giới từ to.',
        vocab: [
          {
            match: 'hearings',
            lemma: 'hearing',
            pos: 'n',
            ipa: '/ˈhɪə.rɪŋ/',
            meaning: 'phiên điều trần, buổi lấy ý kiến công khai',
            note: 'public hearing: phiên tham vấn cộng đồng',
          },
          {
            match: 'opposition',
            lemma: 'opposition',
            pos: 'n',
            ipa: '/ˌɒp.əˈzɪʃ.ən/',
            meaning: 'sự phản đối, kháng cự',
            note: 'unified opposition: sự phản đối đồng lòng',
          },
          {
            match: 'collaborate',
            lemma: 'collaborate',
            pos: 'v',
            ipa: '/kəˈlæb.ə.reɪt/',
            meaning: 'hợp tác, cộng tác',
            note: 'collaborate with conservationists: hợp tác với các nhà bảo tồn',
          },
        ],
      },
      {
        id: 't11-q14',
        topicId: 'gerunds-infinitives',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Sức khỏe',
        passage:
          'Investigations into misleading supplement labels revealed widespread gaps in voluntary industry self-regulation. Under the new consumer protection statute, manufacturers are made ______ every active ingredient and clinical dosage on the front panel. Independent testing laboratories also conduct random [[inspections]] across retail pharmacies each quarter. Public health advocates argue that [[transparent]] labeling helps families avoid hazardous [[interactions]] with prescription drugs.',
        options: ['to disclose', 'disclose', 'disclosing', 'disclosed'],
        correctIndex: 0,
        explanation:
          'Ở thể chủ động dùng make + O + V nguyên mẫu trần, nhưng khi chuyển sang thể bị động (be made), bắt buộc phải khôi phục "to": be made + to V (to disclose).',
        distractorNotes:
          'B là bẫy kinh điển giữ nguyên động từ trần sau thể bị động của make; C và D sai cấu trúc ngữ pháp.',
        vocab: [
          {
            match: 'inspections',
            lemma: 'inspection',
            pos: 'n',
            ipa: '/ɪnˈspek.ʃən/',
            meaning: 'cuộc thanh tra, kiểm định',
            note: 'random inspection: kiểm tra đột xuất',
          },
          {
            match: 'transparent',
            lemma: 'transparent',
            pos: 'adj',
            ipa: '/trænˈspær.ənt/',
            meaning: 'minh bạch, rõ ràng',
            note: 'transparent labeling: ghi nhãn minh bạch',
          },
          {
            match: 'interactions',
            lemma: 'interaction',
            pos: 'n',
            ipa: '/ˌɪn.tərˈæk.ʃən/',
            meaning: 'sự tương tác (thuốc)',
            note: 'hazardous drug interactions: tương tác thuốc nguy hiểm',
          },
        ],
      },
      {
        id: 't11-q15',
        topicId: 'gerunds-infinitives',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Khoa học',
        passage:
          'Routing the high-speed freight line directly through the central massif would cut coastal transit times in half. However, geotechnical engineers warn that choosing the mountain alignment inevitably means ______ through twelve kilometers of fractured granite. Such intensive [[excavation]] demands specialized drainage barriers to protect underground aquifers from [[sediment]] runoff. Policymakers must therefore weigh faster logistics against steep geological [[contingencies]].',
        options: ['to tunnel', 'tunnel', 'tunneling', 'tunneled'],
        correctIndex: 2,
        explanation:
          'Chủ ngữ là một sự việc ("choosing the mountain alignment") nên mean mang nghĩa "đồng nghĩa với, kéo theo hệ quả là" và bắt buộc đi với V-ing (mean + V-ing = tunneling).',
        distractorNotes:
          'A (mean to V) mang nghĩa "có ý định làm gì", chỉ dùng với chủ ngữ có ý chí (con người/tổ chức); B và D sai dạng động từ.',
        vocab: [
          {
            match: 'excavation',
            lemma: 'excavation',
            pos: 'n',
            ipa: '/ˌek.skəˈveɪ.ʃən/',
            meaning: 'việc đào hầm, khai quật',
            note: 'intensive excavation: công tác đào hầm quy mô lớn',
          },
          {
            match: 'sediment',
            lemma: 'sediment',
            pos: 'n',
            ipa: '/ˈsed.ɪ.mənt/',
            meaning: 'trầm tích, bùn cát lắng đọng',
            note: 'sediment runoff: dòng chảy cuốn theo bùn cát',
          },
          {
            match: 'contingencies',
            lemma: 'contingency',
            pos: 'n',
            ipa: '/kənˈtɪn.dʒən.si/',
            meaning: 'rủi ro phát sinh, tình huống bất ngờ',
            note: 'geological contingencies: các rủi ro địa chất phát sinh',
          },
        ],
      },
      {
        id: 't11-q16',
        topicId: 'gerunds-infinitives',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Kinh tế',
        passage:
          'Unexpected port [[congestion]] along key maritime routes has disrupted semiconductor deliveries across Southeast Asia. Consequently, the electronics supplier regrets ______ all regional distributors that next quarter shipments will be delayed by three weeks. Customer service teams have already opened dedicated [[channels]] to reschedule priority assembly orders without penalty fees. Management appreciates the continued [[patience]] of partner factories during this temporary bottleneck.',
        options: ['informing', 'to inform', 'inform', 'to be informed'],
        correctIndex: 1,
        explanation:
          'Trong thông báo trang trọng khi sắp báo tin không vui, tiếng Anh dùng cấu trúc cố định regret + to V (regrets to inform: lấy làm tiếc phải thông báo rằng).',
        distractorNotes:
          'A (regret + V-ing) diễn tả sự hối hận về việc đã lỡ làm trong quá khứ, sai ngữ cảnh ra thông báo hiện tại; C thiếu to; D sai thể bị động.',
        vocab: [
          {
            match: 'congestion',
            lemma: 'congestion',
            pos: 'n',
            ipa: '/kənˈdʒes.tʃən/',
            meaning: 'sự tắc nghẽn, ùn ứ',
            note: 'port congestion: tình trạng ùn tắc cảng biển',
          },
          {
            match: 'channels',
            lemma: 'channel',
            pos: 'n',
            ipa: '/ˈtʃæn.əl/',
            meaning: 'kênh liên lạc, đầu mối hỗ trợ',
            note: 'dedicated channels: các kênh hỗ trợ chuyên biệt',
          },
          {
            match: 'patience',
            lemma: 'patience',
            pos: 'n',
            ipa: '/ˈpeɪ.ʃəns/',
            meaning: 'sự kiên nhẫn',
            note: 'appreciate continued patience: trân trọng sự kiên nhẫn',
          },
        ],
      },
      {
        id: 't11-q17',
        topicId: 'gerunds-infinitives',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Môi trường',
        passage:
          'Shallow freshwater aquifers along the Mekong coastline supply drinking water to hundreds of agricultural [[households]]. Because rising sea levels steadily push saline currents inland during dry months, low-lying wells constantly risk ______ by saltwater intrusion. Hydrologists have begun installing automated [[salinity]] monitors to warn farmers before irrigation reserves turn brackish. Early alerts allow cooperatives to switch to stored rainwater and prevent widespread crop [[failure]].',
        options: [
          'being contaminated',
          'contaminating',
          'to be contaminated',
          'to contaminate',
        ],
        correctIndex: 0,
        explanation:
          'Động từ risk yêu cầu danh động từ V-ing; đồng thời chủ ngữ "low-lying wells" chịu tác động "by saltwater intrusion" nên phải dùng danh động từ bị động being + V3 (being contaminated).',
        distractorNotes:
          'B sai thể chủ động (giếng không thể tự làm ô nhiễm); C và D sai cấu trúc vì risk không đi với to V.',
        vocab: [
          {
            match: 'households',
            lemma: 'household',
            pos: 'n',
            ipa: '/ˈhaʊs.həʊld/',
            meaning: 'hộ gia đình',
            note: 'agricultural households: các hộ nông dân',
          },
          {
            match: 'salinity',
            lemma: 'salinity',
            pos: 'n',
            ipa: '/səˈlɪn.ə.ti/',
            meaning: 'độ mặn',
            note: 'salinity monitor: thiết bị đo độ mặn',
          },
          {
            match: 'failure',
            lemma: 'failure',
            pos: 'n',
            ipa: '/ˈfeɪ.ljər/',
            meaning: 'sự thất bát, hỏng hóc',
            note: 'crop failure: mất mùa',
          },
        ],
      },
      {
        id: 't11-q18',
        topicId: 'gerunds-infinitives',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Khoa học',
        passage:
          'Geologists surveying a submerged volcanic ridge off the central coast recently retrieved unusual basalt core samples. Based on radiometric dating of the mineral layers, the dormant ridge is believed ______ its final major eruption over four millennia ago. The finding prompts oceanographers to revise regional hazard maps for [[undersea]] telecommunication cables. Subsequent expeditions will deploy robotic submersibles to chart nearby [[thermal]] vents and tectonic [[fractures]].',
        options: [
          'to experience',
          'experiencing',
          'to have experienced',
          'having experienced',
        ],
        correctIndex: 2,
        explanation:
          'Sau động từ tường thuật ở thể bị động (is believed) phải dùng nguyên mẫu có to; vì hành động phun trào đã hoàn tất trước hiện tại ("over four millennia ago"), phải dùng nguyên mẫu hoàn thành to have + V3 (to have experienced).',
        distractorNotes:
          'A (to experience) chỉ sự việc ở hiện tại hoặc thói quen, mâu thuẫn với mốc "over four millennia ago"; B và D là dạng V-ing không đi sau be believed.',
        vocab: [
          {
            match: 'undersea',
            lemma: 'undersea',
            pos: 'adj',
            ipa: '/ˌʌn.dəˈsiː/',
            meaning: 'dưới đáy biển',
            note: 'undersea cables: tuyến cáp quang biển',
          },
          {
            match: 'thermal',
            lemma: 'thermal',
            pos: 'adj',
            ipa: '/ˈθɜː.məl/',
            meaning: 'thuộc về nhiệt, thủy nhiệt',
            note: 'thermal vents: miệng phun thủy nhiệt',
          },
          {
            match: 'fractures',
            lemma: 'fracture',
            pos: 'n',
            ipa: '/ˈfræk.tʃər/',
            meaning: 'đứt gãy, vết nứt địa chất',
            note: 'tectonic fractures: các vết nứt kiến tạo',
          },
        ],
      },
      {
        id: 't11-q19',
        topicId: 'gerunds-infinitives',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Văn hóa',
        passage:
          'After winning international acclaim at a European film festival, an independent Vietnamese documentary drew lucrative distribution bids. Despite intense commercial pressure from several streaming executives, the director refused ______ into trimming the archival interviews down to a brisk montage. She argued that the unhurried pacing preserves the emotional [[nuance]] of rural artisans sharing their craft. Her [[steadfast]] stance ultimately attracted a cultural foundation willing to fund a full theatrical [[release]].',
        options: ['to coerce', 'coercing', 'being coerced', 'to be coerced'],
        correctIndex: 3,
        explanation:
          'Động từ refuse luôn đi với động từ nguyên mẫu có to (refuse + to V); trong ngữ cảnh vị đạo diễn từ chối việc bị ép buộc cắt ghép, cần dạng nguyên mẫu bị động to be + V3 (to be coerced).',
        distractorNotes:
          'A sai thể chủ động (đạo diễn không phải người đi ép buộc); B và C dùng sai danh động từ vì refuse không đi với V-ing.',
        vocab: [
          {
            match: 'nuance',
            lemma: 'nuance',
            pos: 'n',
            ipa: '/ˈnjuː.ɑːns/',
            meaning: 'sắc thái tinh tế',
            note: 'emotional nuance: sắc thái cảm xúc tinh tế',
          },
          {
            match: 'steadfast',
            lemma: 'steadfast',
            pos: 'adj',
            ipa: '/ˈsted.fɑːst/',
            meaning: 'kiên định, vững vàng',
            note: 'steadfast stance: lập trường kiên định',
          },
          {
            match: 'release',
            lemma: 'release',
            pos: 'n',
            ipa: '/rɪˈliːs/',
            meaning: 'đợt phát hành, công chiếu',
            note: 'theatrical release: suất công chiếu tại rạp',
          },
        ],
      },
      {
        id: 't11-q20',
        topicId: 'gerunds-infinitives',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Công nghệ',
        passage:
          'During an August heatwave, conventional roof insulation failed to keep temperatures inside the logistics warehouse within safe limits. As a low-cost diagnostic experiment, facility engineers tried ______ the corrugated metal roof with reflective white ceramic paint, and indoor heat dropped immediately. Measurements showed a four-degree [[reduction]] during peak afternoon hours, easing the load on industrial chillers. Impressed by the swift [[payoff]], management scheduled similar [[treatments]] for six neighboring depots.',
        options: ['to coat', 'coating', 'coat', 'to be coated'],
        correctIndex: 1,
        explanation:
          'Cụm "As a low-cost diagnostic experiment" và kết quả thực tế "and indoor heat dropped immediately" xác nhận kỹ sư đã thực hiện thử nghiệm một giải pháp, nên dùng try + V-ing (coating).',
        distractorNotes:
          'A (try to coat) mang nghĩa cố gắng nỗ lực để sơn (hàm ý việc sơn khó khăn hoặc chưa chắc làm được), lệch hẳn nghĩa thử nghiệm phương án; C và D sai cấu trúc.',
        vocab: [
          {
            match: 'reduction',
            lemma: 'reduction',
            pos: 'n',
            ipa: '/rɪˈdʌk.ʃən/',
            meaning: 'sự sụt giảm, mức giảm',
            note: 'four-degree reduction: mức giảm bốn độ',
          },
          {
            match: 'payoff',
            lemma: 'payoff',
            pos: 'n',
            ipa: '/ˈpeɪ.ɒf/',
            meaning: 'thành quả, lợi ích thu về',
            note: 'swift payoff: hiệu quả thu về nhanh chóng',
          },
          {
            match: 'treatments',
            lemma: 'treatment',
            pos: 'n',
            ipa: '/ˈtriːt.mənt/',
            meaning: 'lớp xử lý bề mặt, quy trình xử lý',
            note: 'surface treatment: biện pháp xử lý bề mặt',
          },
        ],
      },
    ],
  },
  {
    id: 'collocations-prepositions',
    order: 12,
    category: 'extended',
    title: 'Collocations & Giới từ trọng tâm',
    shortTitle: 'Collocations & Giới từ',
    subtitle:
      'Cụm từ cố định động từ-danh từ và tính từ-giới từ tần suất cao trong đề 2025-2026.',
    accent: 'emerald',
    theory: {
      summary:
        'Trong đề THPT QG định dạng mới (2025-2026), câu hỏi collocation và giới từ kiểm tra khả năng kết hợp từ tự nhiên ở mức B2-C1 thay vì dịch từng chữ. Cần học theo cả khối cụm từ (động từ + danh từ, tính từ + giới từ, danh từ + giới từ) để tránh các phương án nhiễu đồng nghĩa gần.',
      rules: [
        {
          formula: 'Verb + Noun Collocations (nhóm thách thức & cân bằng): pose a threat/risk, bridge the gap, strike a balance, take precedence over, bear responsibility for',
          explanation:
            'Mỗi danh từ trừu tượng chỉ đi với một số động từ cố định; không thể tùy tiện thay bằng các động từ nghĩa tương tự như hit, put hay make.',
          example: 'Urban planners must strike a balance between transit density and green space.',
        },
        {
          formula: 'Verb + Noun Collocations (nhóm tác động & tiến triển): make headway, yield results, exert pressure on, gain traction, meet criteria/standards, draw attention to, raise awareness of',
          explanation:
            'Các cụm động từ - danh từ học thuật này xuất hiện rất dày trong đoạn văn về khoa học, kinh tế, môi trường và giáo dục.',
          example: 'The pilot program began to yield tangible results after two quarters.',
        },
        {
          formula: 'Adjective + to: susceptible to, prone to, conducive to, detrimental to',
          explanation:
            'Bốn tính từ trọng tâm chỉ mức độ dễ bị tổn thương, dễ mắc phải, có lợi cho hoặc gây hại cho đều đi với giới từ "to" (không dùng for hay with).',
          example: 'Chronic noise pollution is profoundly detrimental to cognitive focus.',
        },
        {
          formula: 'Adjective + Preposition khác: eligible for, reliant on, devoid of, compatible with',
          explanation:
            'Nhớ chính xác cặp giới từ đi kèm để tránh dịch sang tiếng Việt rồi chọn nhầm (VD: devoid of chứ không phải devoid without/from).',
          example: 'The new billing software is fully compatible with legacy hospital databases.',
        },
        {
          formula: 'Noun + Preposition trọng tâm: demand for, solution to, access to, impact on',
          explanation:
            'Danh từ học thuật giữ nguyên giới từ cố định ngay cả khi đứng tách xa nhau bởi nhiều tính từ bổ nghĩa chen giữa.',
          example: 'Equitable access to broadband has a measurable impact on rural entrepreneurship.',
        },
        {
          formula: 'Chiến lược nhận diện nhanh trong ngữ cảnh 3-4 câu',
          explanation:
            'Xác định danh từ lõi (gap, balance, precedence, headway, criteria) hoặc tính từ/danh từ đứng ngay trước chỗ trống (susceptible, conducive, devoid, demand) trước khi loại dần các động từ/giới từ nhiễu.',
          example: 'Thấy "______ precedence over" -> chốt ngay "take"; thấy "devoid ______" -> chốt ngay "of".',
        },
      ],
      traps: [
        {
          trap: 'Chọn nhầm động từ đồng nghĩa theo kiểu dịch từng từ (VD: hit a balance, rise awareness, do headway, earn traction).',
          fix: 'Học theo cụm nguyên khối: strike a balance, raise awareness, make headway, gain traction.',
        },
        {
          trap: 'Nhầm giới từ của nhóm tính từ có lợi/có hại (VD: detrimental for, conducive for, susceptible with).',
          fix: 'Gom nhóm bốn tính từ susceptible / prone / conducive / detrimental đi chung một họ giới từ "to".',
        },
        {
          trap: 'Dùng "without" hoặc "from" sau "devoid" do ảnh hưởng của nghĩa "thiếu, không có".',
          fix: 'Ghi nhớ cố định devoid + of (hoàn toàn thiếu vắng cái gì), tương tự short of và full of.',
        },
        {
          trap: 'Nhầm lẫn giữa ngoại động từ raise (raise awareness) và nội động từ rise.',
          fix: 'Sau chỗ trống có tân ngữ trực tiếp "awareness" nên bắt buộc dùng ngoại động từ chuẩn collocation là raise.',
        },
      ],
    },
    questions: [
      {
        id: 't12-q1',
        topicId: 'collocations-prepositions',
        level: 'warmup',
        difficulty: 'Nhận biết',
        theme: 'Môi trường',
        passage:
          'Unchecked coastal sand mining can ______ a serious threat to fragile [[estuary]] ecosystems.',
        options: ['lay', 'raise', 'pose', 'set'],
        correctIndex: 2,
        explanation:
          'Cụm collocation cố định pose a threat/risk to (gây ra mối đe dọa/rủi ro đối với) yêu cầu động từ pose.',
        distractorNotes:
          'A, B và D đều không kết hợp với danh từ threat trong tiếng Anh chuẩn học thuật.',
        vocab: [
          {
            match: 'estuary',
            lemma: 'estuary',
            pos: 'n',
            ipa: '/ˈes.tʃʊə.ri/',
            meaning: 'cửa sông, vùng nước lợ cửa sông',
            note: 'estuary ecosystem: hệ sinh thái cửa sông',
          },
        ],
      },
      {
        id: 't12-q2',
        topicId: 'collocations-prepositions',
        level: 'warmup',
        difficulty: 'Nhận biết',
        theme: 'Giáo dục',
        passage:
          'Public library consortia are working to guarantee [[equitable]] access ______ peer-reviewed digital journals nationwide.',
        options: ['to', 'for', 'with', 'into'],
        correctIndex: 0,
        explanation:
          'Danh từ access luôn đi với giới từ to (access to sth: quyền tiếp cận với cái gì).',
        distractorNotes:
          'B, C và D là các giới từ sai collocation thường bị chọn nhầm do dịch nghĩa tiếng Việt ("tiếp cận vào/cho").',
        vocab: [
          {
            match: 'equitable',
            lemma: 'equitable',
            pos: 'adj',
            ipa: '/ˈek.wɪ.tə.bəl/',
            meaning: 'công bằng, bình đẳng',
            note: 'equitable access: quyền tiếp cận công bằng',
          },
        ],
      },
      {
        id: 't12-q3',
        topicId: 'collocations-prepositions',
        level: 'warmup',
        difficulty: 'Thông hiểu',
        theme: 'Sức khỏe',
        passage:
          'Epidemiologists warn that [[prolonged]] sleep deprivation is profoundly detrimental ______ long-term cardiovascular health.',
        options: ['for', 'with', 'at', 'to'],
        correctIndex: 3,
        explanation:
          'Tính từ detrimental (gây hại) luôn kết hợp cố định với giới từ to (detrimental to sth).',
        distractorNotes:
          'A (for) là bẫy phổ biến do học sinh nhầm với cấu trúc bad for; B và C không đi với detrimental.',
        vocab: [
          {
            match: 'prolonged',
            lemma: 'prolonged',
            pos: 'adj',
            ipa: '/prəˈlɒŋd/',
            meaning: 'kéo dài liên tục',
            note: 'prolonged sleep deprivation: tình trạng thiếu ngủ kéo dài',
          },
        ],
      },
      {
        id: 't12-q4',
        topicId: 'collocations-prepositions',
        level: 'warmup',
        difficulty: 'Thông hiểu',
        theme: 'Công nghệ',
        passage:
          'Only battery packs that ______ stringent thermal safety [[criteria]] will receive certification for electric buses.',
        options: ['catch', 'meet', 'fill', 'hold'],
        correctIndex: 1,
        explanation:
          'Cụm cố định meet criteria/standards (đáp ứng các tiêu chí/tiêu chuẩn) sử dụng động từ meet.',
        distractorNotes:
          'A, C và D không tạo thành cụm động từ - danh từ chuẩn với criteria.',
        vocab: [
          {
            match: 'criteria',
            lemma: 'criterion',
            pos: 'n',
            ipa: '/kraɪˈtɪə.ri.ə/',
            meaning: 'các tiêu chí đánh giá (số nhiều)',
            note: 'stringent safety criteria: các tiêu chí an toàn nghiêm ngặt',
          },
        ],
      },
      {
        id: 't12-q5',
        topicId: 'collocations-prepositions',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Đô thị',
        passage:
          'Rapid commercial expansion in central business districts has outpaced public transit upgrades in outer suburbs. To ______ the widening gap between urban centers and satellite towns, planners unveiled a network of dedicated electric shuttle corridors. Subsidized monthly passes will make daily [[commutes]] far more predictable for industrial park employees. Economists expect the investment to stimulate balanced regional [[prosperity]] and curb private [[congestion]].',
        options: ['bridge', 'join', 'link', 'mend'],
        correctIndex: 0,
        explanation:
          'Cụm collocation cố định bridge the gap (thu hẹp khoảng cách chênh lệch) đòi hỏi động từ bridge.',
        distractorNotes:
          'B (join), C (link) và D (mend) tuy có nét nghĩa nối hoặc hàn gắn nhưng không đi cùng danh từ gap.',
        vocab: [
          {
            match: 'commutes',
            lemma: 'commute',
            pos: 'n',
            ipa: '/kəˈmjuːt/',
            meaning: 'chặng đường đi làm hằng ngày',
            note: 'daily commute: hành trình đi làm mỗi ngày',
          },
          {
            match: 'prosperity',
            lemma: 'prosperity',
            pos: 'n',
            ipa: '/prɒsˈper.ə.ti/',
            meaning: 'sự thịnh vượng, phát triển kinh tế',
            note: 'regional prosperity: sự thịnh vượng vùng',
          },
          {
            match: 'congestion',
            lemma: 'congestion',
            pos: 'n',
            ipa: '/kənˈdʒes.tʃən/',
            meaning: 'tình trạng ùn tắc giao thông',
            note: 'curb congestion: kiềm chế ùn tắc',
          },
        ],
      },
      {
        id: 't12-q6',
        topicId: 'collocations-prepositions',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Sức khỏe',
        passage:
          'Seasonal temperature swings often trigger spikes in emergency clinic visits across northern provinces. Health officials emphasize that older adults with chronic asthma remain particularly susceptible ______ airborne respiratory infections during cold fronts. Community clinics have therefore expanded free [[vaccination]] drives and distributed high-filtration masks at local markets. Timely [[preventive]] care substantially reduces hospital [[admissions]] throughout the winter peak.',
        options: ['with', 'from', 'for', 'to'],
        correctIndex: 3,
        explanation:
          'Tính từ susceptible (dễ bị ảnh hưởng, dễ mắc phải) luôn đi cố định với giới từ to (susceptible to sth).',
        distractorNotes:
          'A, B và C đều sai giới từ cố định; cần ghi nhớ cặp susceptible to giống với prone to và vulnerable to.',
        vocab: [
          {
            match: 'vaccination',
            lemma: 'vaccination',
            pos: 'n',
            ipa: '/ˌvæk.sɪˈneɪ.ʃən/',
            meaning: 'việc tiêm chủng vắc-xin',
            note: 'vaccination drive: chiến dịch tiêm chủng',
          },
          {
            match: 'preventive',
            lemma: 'preventive',
            pos: 'adj',
            ipa: '/prɪˈven.tɪv/',
            meaning: 'mang tính phòng ngừa, dự phòng',
            note: 'preventive care: chăm sóc y tế dự phòng',
          },
          {
            match: 'admissions',
            lemma: 'admission',
            pos: 'n',
            ipa: '/ədˈmɪʃ.ən/',
            meaning: 'ca nhập viện',
            note: 'hospital admissions: số ca nhập viện',
          },
        ],
      },
      {
        id: 't12-q7',
        topicId: 'collocations-prepositions',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Nghề nghiệp',
        passage:
          'The municipal innovation fund recently broadened its support program for early-stage clean technology teams. Under the revised guidelines, university graduates who have registered a verified [[patent]] are deemed eligible ______ seed financing up to fifty thousand dollars. Selected founders also receive legal [[counsel]] on intellectual property protection and export compliance. Program coordinators hope the backing will turn promising lab research into [[viable]] enterprises.',
        options: ['to', 'for', 'with', 'about'],
        correctIndex: 1,
        explanation:
          'Tính từ eligible (đủ điều kiện hưởng/nhận cái gì) luôn đi với giới từ for (eligible for sth).',
        distractorNotes:
          'A (to) dễ bị nhầm khi phía sau là động từ (eligible to apply), nhưng trước danh từ "seed financing" bắt buộc dùng for; C và D sai giới từ.',
        vocab: [
          {
            match: 'patent',
            lemma: 'patent',
            pos: 'n',
            ipa: '/ˈpeɪ.tənt/',
            meaning: 'bằng sáng chế',
            note: 'register a patent: đăng ký bằng sáng chế',
          },
          {
            match: 'counsel',
            lemma: 'counsel',
            pos: 'n',
            ipa: '/ˈkaʊn.səl/',
            meaning: 'sự tư vấn chuyên môn (pháp lý)',
            note: 'legal counsel: tư vấn pháp lý',
          },
          {
            match: 'viable',
            lemma: 'viable',
            pos: 'adj',
            ipa: '/ˈvaɪ.ə.bəl/',
            meaning: 'khả thi, có thể đứng vững',
            note: 'viable enterprise: doanh nghiệp có khả năng tồn tại bền vững',
          },
        ],
      },
      {
        id: 't12-q8',
        topicId: 'collocations-prepositions',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Môi trường',
        passage:
          'Coastal provinces face competing demands as aquaculture exports expand alongside protected mangrove reserves. Regional policymakers must ______ a delicate balance between sustaining rural livelihoods and preserving natural storm barriers. Recent zoning reforms restrict intensive shrimp ponds while offering green [[subsidies]] to eco-certified farms. Environmental economists note that integrated planning prevents irreversible [[degradation]] while keeping local [[incomes]] resilient.',
        options: ['hit', 'beat', 'strike', 'knock'],
        correctIndex: 2,
        explanation:
          'Cụm thành ngữ - collocation cố định strike a balance between A and B (tìm được thế cân bằng giữa hai yếu tố) bắt buộc dùng động từ strike.',
        distractorNotes:
          'A (hit), B (beat) và D (knock) đều thuộc nhóm nghĩa "đánh/đập" nhưng không tạo collocation chuẩn với balance.',
        vocab: [
          {
            match: 'subsidies',
            lemma: 'subsidy',
            pos: 'n',
            ipa: '/ˈsʌb.sɪ.di/',
            meaning: 'khoản trợ cấp, hỗ trợ tài chính',
            note: 'green subsidies: các khoản trợ cấp xanh',
          },
          {
            match: 'degradation',
            lemma: 'degradation',
            pos: 'n',
            ipa: '/ˌdeɡ.rəˈdeɪ.ʃən/',
            meaning: 'sự suy thoái (môi trường)',
            note: 'irreversible degradation: sự suy thoái không thể đảo ngược',
          },
          {
            match: 'incomes',
            lemma: 'income',
            pos: 'n',
            ipa: '/ˈɪŋ.kʌm/',
            meaning: 'thu nhập',
            note: 'keep incomes resilient: giữ nguồn thu nhập ổn định vững vàng',
          },
        ],
      },
      {
        id: 't12-q9',
        topicId: 'collocations-prepositions',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Kinh tế',
        passage:
          'Rising grid electricity tariffs have prompted industrial parks to install rooftop solar arrays at record speed. Analysts report soaring domestic demand ______ high-efficiency photovoltaic panels manufactured inside the country. Local component suppliers have doubled assembly shifts to keep pace with backlogged [[orders]]. Industry observers predict that stronger internal [[consumption]] will shield factories from volatile overseas [[tariffs]].',
        options: ['of', 'with', 'to', 'for'],
        correctIndex: 3,
        explanation:
          'Danh từ demand (nhu cầu đối với mặt hàng/dịch vụ nào đó) luôn kết hợp cố định với giới từ for (demand for sth).',
        distractorNotes:
          'A (of) là lỗi dịch từ tiếng Việt "nhu cầu của..."; B và C đều không đi sau danh từ demand.',
        vocab: [
          {
            match: 'orders',
            lemma: 'order',
            pos: 'n',
            ipa: '/ˈɔː.dər/',
            meaning: 'đơn đặt hàng',
            note: 'backlogged orders: các đơn hàng tồn đọng',
          },
          {
            match: 'consumption',
            lemma: 'consumption',
            pos: 'n',
            ipa: '/kənˈsʌmp.ʃən/',
            meaning: 'sự tiêu thụ, sức mua',
            note: 'internal consumption: tiêu thụ nội địa',
          },
          {
            match: 'tariffs',
            lemma: 'tariff',
            pos: 'n',
            ipa: '/ˈtær.ɪf/',
            meaning: 'thuế quan, biểu giá',
            note: 'overseas tariffs: hàng rào thuế quan ở nước ngoài',
          },
        ],
      },
      {
        id: 't12-q10',
        topicId: 'collocations-prepositions',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Văn hóa',
        passage:
          'Linguists estimate that several highland minority languages have fewer than five hundred fluent young speakers left. A student-led podcast network was created to ______ public awareness of these endangered oral traditions through weekly bilingual stories. Episodes blend archival folk melodies with candid interviews featuring village [[elders]] and urban youth. Within a year, the grassroots project sparked university [[workshops]] and attracted philanthropic [[sponsorship]].',
        options: ['lift', 'raise', 'rise', 'elevate'],
        correctIndex: 1,
        explanation:
          'Cụm cố định raise awareness of sth (nâng cao nhận thức về điều gì) luôn dùng ngoại động từ raise.',
        distractorNotes:
          'C (rise) là nội động từ nên không thể có tân ngữ "public awareness" phía sau; A (lift) và D (elevate) sai collocation với awareness.',
        vocab: [
          {
            match: 'elders',
            lemma: 'elder',
            pos: 'n',
            ipa: '/ˈel.dər/',
            meaning: 'bậc cao niên, già làng',
            note: 'village elders: các bậc cao niên trong làng',
          },
          {
            match: 'workshops',
            lemma: 'workshop',
            pos: 'n',
            ipa: '/ˈwɜːk.ʃɒp/',
            meaning: 'hội thảo thực hành, tọa đàm chuyên đề',
            note: 'spark workshops: khơi mào các buổi tọa đàm',
          },
          {
            match: 'sponsorship',
            lemma: 'sponsorship',
            pos: 'n',
            ipa: '/ˈspɒn.sə.ʃɪp/',
            meaning: 'sự tài trợ',
            note: 'philanthropic sponsorship: nguồn tài trợ thiện nguyện',
          },
        ],
      },
      {
        id: 't12-q11',
        topicId: 'collocations-prepositions',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Công nghệ',
        passage:
          'Modernizing regional hospitals often stalls because newly procured digital tools cannot exchange patient files smoothly. Before signing the software contract, IT architects verified that the scheduling suite is fully compatible ______ legacy laboratory databases already running on site. Seamless data [[integration]] eliminates duplicate blood tests and speeds up specialist referrals. Clinicians say the smoother workflow frees up valuable time for direct bedside [[consultations]] and follow-up [[monitoring]].',
        options: ['with', 'to', 'for', 'by'],
        correctIndex: 0,
        explanation:
          'Tính từ compatible (tương thích) luôn đi cố định với giới từ with (compatible with sth).',
        distractorNotes:
          'B, C và D đều sai giới từ đi kèm; học sinh hay nhầm sang "to" do liên tưởng đến similar to.',
        vocab: [
          {
            match: 'integration',
            lemma: 'integration',
            pos: 'n',
            ipa: '/ˌɪn.tɪˈɡreɪ.ʃən/',
            meaning: 'sự tích hợp hệ thống',
            note: 'seamless data integration: tích hợp dữ liệu liền mạch',
          },
          {
            match: 'consultations',
            lemma: 'consultation',
            pos: 'n',
            ipa: '/ˌkɒn.sʌlˈteɪ.ʃən/',
            meaning: 'buổi thăm khám, hội chẩn',
            note: 'bedside consultation: thăm khám trực tiếp tại giường bệnh',
          },
          {
            match: 'monitoring',
            lemma: 'monitoring',
            pos: 'n',
            ipa: '/ˈmɒn.ɪ.tər.ɪŋ/',
            meaning: 'việc theo dõi, giám sát',
            note: 'follow-up monitoring: theo dõi hậu kiểm',
          },
        ],
      },
      {
        id: 't12-q12',
        topicId: 'collocations-prepositions',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Du lịch',
        passage:
          'Small island communities often enjoy booming hotel occupancy during dry summer months but struggle once typhoon season arrives. Economists caution that municipalities overly reliant ______ seasonal beach tourism face sharp fiscal shocks whenever severe storms strike. Forward-looking towns are now investing in year-round marine research centers and [[artisanal]] seafood processing. Diversifying local revenue streams strengthens long-term [[resilience]] and retains skilled [[graduates]].',
        options: ['at', 'with', 'on', 'in'],
        correctIndex: 2,
        explanation:
          'Tính từ reliant (phụ thuộc vào) luôn đi cố định với giới từ on/upon (reliant on sth), tương ứng với động từ rely on.',
        distractorNotes:
          'A, B và D đều sai giới từ cố định của reliant.',
        vocab: [
          {
            match: 'artisanal',
            lemma: 'artisanal',
            pos: 'adj',
            ipa: '/ˌɑː.tɪˈzæn.əl/',
            meaning: 'thủ công truyền thống, tinh xảo',
            note: 'artisanal seafood processing: chế biến hải sản thủ công chất lượng cao',
          },
          {
            match: 'resilience',
            lemma: 'resilience',
            pos: 'n',
            ipa: '/rɪˈzɪl.jəns/',
            meaning: 'sức chống chịu, khả năng phục hồi',
            note: 'long-term resilience: năng lực chống chịu dài hạn',
          },
          {
            match: 'graduates',
            lemma: 'graduate',
            pos: 'n',
            ipa: '/ˈɡrædʒ.u.ət/',
            meaning: 'sinh viên tốt nghiệp',
            note: 'retain skilled graduates: giữ chân nhân lực đã tốt nghiệp',
          },
        ],
      },
      {
        id: 't12-q13',
        topicId: 'collocations-prepositions',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Giáo dục',
        passage:
          'When renovating its central library, the university replaced cavernous concrete halls with modular reading rooms lined in natural timber. Acoustic engineers noted that softened reverberation and warm daylight create an environment highly conducive ______ sustained concentration. Usage logs revealed that evening study [[attendance]] rose by forty percent during midterm weeks. Librarians also observed fewer noise [[complaints]] and noticeably calmer collaborative [[spaces]].',
        options: ['for', 'to', 'with', 'in'],
        correctIndex: 1,
        explanation:
          'Tính từ conducive (có lợi cho, tạo điều kiện thuận lợi cho) luôn đi cố định với giới từ to (conducive to sth).',
        distractorNotes:
          'A (for) là bẫy rất phổ biến do học sinh dịch theo cấu trúc good/beneficial for; C và D đều sai giới từ.',
        vocab: [
          {
            match: 'attendance',
            lemma: 'attendance',
            pos: 'n',
            ipa: '/əˈten.dəns/',
            meaning: 'lượt tham dự, lượng người có mặt',
            note: 'study attendance: lượt sinh viên đến tự học',
          },
          {
            match: 'complaints',
            lemma: 'complaint',
            pos: 'n',
            ipa: '/kəmˈpleɪnt/',
            meaning: 'lời phàn nàn, khiếu nại',
            note: 'noise complaints: phản ánh về tiếng ồn',
          },
          {
            match: 'spaces',
            lemma: 'space',
            pos: 'n',
            ipa: '/speɪs/',
            meaning: 'không gian',
            note: 'collaborative spaces: không gian học nhóm',
          },
        ],
      },
      {
        id: 't12-q14',
        topicId: 'collocations-prepositions',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Khoa học',
        passage:
          'Bright glass skyscrapers along coastal flyways have long disoriented songbirds traveling across continental corridors at night. A five-year tracking study confirmed that dimming exterior floodlights during peak autumn weeks has a measurable impact ______ nocturnal bird survival. Participating office towers recorded seventy percent fewer window [[collisions]] without disrupting indoor night-shift operations. Urban ecologists hailed the [[findings]] as a low-cost blueprint for wildlife-friendly [[skylines]].',
        options: ['to', 'with', 'for', 'on'],
        correctIndex: 3,
        explanation:
          'Danh từ impact (tác động, ảnh hưởng lên) luôn đi cố định với giới từ on (have an impact on sth).',
        distractorNotes:
          'A, B và C không phải giới từ chuẩn đi sau danh từ impact.',
        vocab: [
          {
            match: 'collisions',
            lemma: 'collision',
            pos: 'n',
            ipa: '/kəˈlɪʒ.ən/',
            meaning: 'vụ va chạm, đâm vào',
            note: 'window collisions: các vụ chim bay va vào kính',
          },
          {
            match: 'findings',
            lemma: 'finding',
            pos: 'n',
            ipa: '/ˈfaɪn.dɪŋ/',
            meaning: 'kết quả nghiên cứu, phát hiện',
            note: 'hail the findings: đánh giá cao kết quả nghiên cứu',
          },
          {
            match: 'skylines',
            lemma: 'skyline',
            pos: 'n',
            ipa: '/ˈskaɪ.laɪn/',
            meaning: 'đường chân trời đô thị',
            note: 'wildlife-friendly skylines: không gian nhà cao tầng thân thiện với động vật hoang dã',
          },
        ],
      },
      {
        id: 't12-q15',
        topicId: 'collocations-prepositions',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Kinh tế',
        passage:
          'Digital payment apps collect vast streams of behavioral metadata that advertisers eagerly seek to monetize. Yet the new financial governance framework stipulates that consumer data privacy must ______ precedence over commercial profiling. Platforms caught bundling mandatory marketing consent into basic banking agreements will face steep [[penalties]]. Legal scholars argue that clear statutory [[hierarchies]] foster lasting public [[trust]] in cashless ecosystems.',
        options: ['take', 'make', 'get', 'hold'],
        correctIndex: 0,
        explanation:
          'Cụm collocation học thuật take precedence over sth (được ưu tiên hơn cái gì) sử dụng động từ cố định take.',
        distractorNotes:
          'B (make), C (get) và D (hold) không kết hợp với danh từ precedence trong tiếng Anh chuẩn.',
        vocab: [
          {
            match: 'penalties',
            lemma: 'penalty',
            pos: 'n',
            ipa: '/ˈpen.əl.ti/',
            meaning: 'mức phạt, hình phạt',
            note: 'face steep penalties: đối mặt với án phạt nặng',
          },
          {
            match: 'hierarchies',
            lemma: 'hierarchy',
            pos: 'n',
            ipa: '/ˈhaɪə.rɑː.ki/',
            meaning: 'thứ bậc ưu tiên, hệ thống cấp bậc',
            note: 'statutory hierarchies: thứ tự ưu tiên theo luật định',
          },
          {
            match: 'trust',
            lemma: 'trust',
            pos: 'n',
            ipa: '/trʌst/',
            meaning: 'niềm tin',
            note: 'foster public trust: bồi đắp niềm tin công chúng',
          },
        ],
      },
      {
        id: 't12-q16',
        topicId: 'collocations-prepositions',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Khoa học',
        passage:
          'For over a decade, solid-state batteries suffered from microscopic cracks that shortened charging lifespans after only a few hundred cycles. Last autumn, a joint materials consortium finally ______ significant headway in stabilizing ceramic electrolytes at room temperature. Peer reviewers commended the team for publishing reproducible [[benchmarks]] alongside raw laboratory failure logs. If pilot manufacturing scales smoothly, the [[breakthrough]] could double electric vehicle range while eliminating flammable liquid [[components]].',
        options: ['did', 'built', 'made', 'formed'],
        correctIndex: 2,
        explanation:
          'Cụm cố định make headway (in doing sth) mang nghĩa đạt được tiến triển đáng kể, luôn dùng động từ make (quá khứ: made).',
        distractorNotes:
          'A (did), B (built) và D (formed) là các động từ nhiễu không đi kèm với danh từ headway.',
        vocab: [
          {
            match: 'benchmarks',
            lemma: 'benchmark',
            pos: 'n',
            ipa: '/ˈbentʃ.mɑːk/',
            meaning: 'chỉ số chuẩn đối chiếu',
            note: 'reproducible benchmarks: các chỉ số chuẩn có thể tái lập',
          },
          {
            match: 'breakthrough',
            lemma: 'breakthrough',
            pos: 'n',
            ipa: '/ˈbreɪk.θruː/',
            meaning: 'bước đột phá',
            note: 'scientific breakthrough: bước đột phá khoa học',
          },
          {
            match: 'components',
            lemma: 'component',
            pos: 'n',
            ipa: '/kəmˈpəʊ.nənt/',
            meaning: 'thành phần, linh kiện',
            note: 'flammable components: các thành phần dễ cháy',
          },
        ],
      },
      {
        id: 't12-q17',
        topicId: 'collocations-prepositions',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Văn hóa',
        passage:
          'Critics of rapid real estate speculation often point to generic high-rise complexes that could stand in almost any metropolis on earth. Residents complained that the newly opened concrete plaza was completely devoid ______ local architectural character and shaded seating. In response, civic designers commissioned regional ceramicists to craft terracotta [[murals]] and planted native courtyard trees. The thoughtful [[revitalization]] soon transformed the barren square into a lively neighborhood [[gathering]] point.',
        options: ['from', 'with', 'without', 'of'],
        correctIndex: 3,
        explanation:
          'Tính từ devoid (hoàn toàn thiếu vắng, không có chút nào) luôn đi cố định với giới từ of (devoid of sth).',
        distractorNotes:
          'A (from) và C (without) là bẫy dịch nghĩa rất phổ biến của người học tiếng Việt; B sai giới từ hoàn toàn.',
        vocab: [
          {
            match: 'murals',
            lemma: 'mural',
            pos: 'n',
            ipa: '/ˈmjʊə.rəl/',
            meaning: 'tranh tường, bích họa',
            note: 'terracotta mural: bức phù điêu/tranh tường đất nung',
          },
          {
            match: 'revitalization',
            lemma: 'revitalization',
            pos: 'n',
            ipa: '/ˌriː.vaɪ.təl.aɪˈzeɪ.ʃən/',
            meaning: 'sự hồi sinh, tái thiết không gian',
            note: 'urban revitalization: tái sinh không gian đô thị',
          },
          {
            match: 'gathering',
            lemma: 'gathering',
            pos: 'n',
            ipa: '/ˈɡæð.ər.ɪŋ/',
            meaning: 'sự tụ họp, điểm gặp gỡ',
            note: 'neighborhood gathering point: điểm sinh hoạt cộng đồng',
          },
        ],
      },
      {
        id: 't12-q18',
        topicId: 'collocations-prepositions',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Đô thị',
        passage:
          'When an aging industrial canal was slated to be paved over for a four-lane expressway, grassroots environmental coalitions mobilized quickly. Through televised forums and signed petitions, civic groups began to ______ sustained pressure on municipal planners to reconsider the blueprint. Independent hydrological studies soon confirmed that sealing the waterway would worsen monsoon [[flooding]] across three downstream wards. Swayed by mounting [[evidence]], the committee pivoted toward a landscaped flood-retention [[park]].',
        options: ['press', 'exert', 'push', 'drive'],
        correctIndex: 1,
        explanation:
          'Cụm collocation trang trọng exert pressure on sb (gây sức ép lên ai) sử dụng động từ cố định exert.',
        distractorNotes:
          'A (press), C (push) và D (drive) tuy liên quan đến lực đẩy nhưng không kết hợp với danh từ pressure trong tiếng Anh chuẩn.',
        vocab: [
          {
            match: 'flooding',
            lemma: 'flooding',
            pos: 'n',
            ipa: '/ˈflʌd.ɪŋ/',
            meaning: 'tình trạng ngập lụt',
            note: 'monsoon flooding: ngập lụt mùa mưa gió mùa',
          },
          {
            match: 'evidence',
            lemma: 'evidence',
            pos: 'n',
            ipa: '/ˈev.ɪ.dəns/',
            meaning: 'bằng chứng, cứ liệu',
            note: 'mounting evidence: bằng chứng ngày càng dày đặc',
          },
          {
            match: 'park',
            lemma: 'park',
            pos: 'n',
            ipa: '/pɑːk/',
            meaning: 'công viên',
            note: 'flood-retention park: công viên điều hòa chống ngập',
          },
        ],
      },
      {
        id: 't12-q19',
        topicId: 'collocations-prepositions',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Công nghệ',
        passage:
          'As artificial intelligence reshapes software engineering, mid-career developers increasingly look for targeted retraining rather than multi-year degrees. Short-format micro-credential courses have rapidly ______ traction among technical employers seeking verifiable cloud security skills. Unlike passive video lectures, these programs evaluate candidates through live [[simulations]] modeled on real production outages. Career coaches note that stackable [[certificates]] help professionals pivot smoothly without halting full-time [[employment]].',
        options: ['gained', 'earned', 'caught', 'won'],
        correctIndex: 0,
        explanation:
          'Cụm collocation C1 gain traction (dần thu hút sự chú ý, trở nên phổ biến và có đà phát triển) luôn đi với động từ gain (quá khứ: gained).',
        distractorNotes:
          'B (earned), C (caught) và D (won) là các động từ gần nghĩa nhưng không tạo cụm cố định với traction.',
        vocab: [
          {
            match: 'simulations',
            lemma: 'simulation',
            pos: 'n',
            ipa: '/ˌsɪm.jəˈleɪ.ʃən/',
            meaning: 'bài mô phỏng thực tế',
            note: 'live simulation: tình huống mô phỏng trực tiếp',
          },
          {
            match: 'certificates',
            lemma: 'certificate',
            pos: 'n',
            ipa: '/səˈtɪf.ɪ.kət/',
            meaning: 'chứng chỉ chuyên môn',
            note: 'stackable certificates: các chứng chỉ tích lũy cộng dồn',
          },
          {
            match: 'employment',
            lemma: 'employment',
            pos: 'n',
            ipa: '/ɪmˈplɔɪ.mənt/',
            meaning: 'việc làm',
            note: 'full-time employment: công việc toàn thời gian',
          },
        ],
      },
      {
        id: 't12-q20',
        topicId: 'collocations-prepositions',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Môi trường',
        passage:
          'Years of monoculture timber harvesting had left highland slopes stripped of topsoil and prone to landslides during autumn storms. After forestry cooperatives shifted to mixed native hardwood planting, the pilot restoration scheme began to ______ tangible results within two growing seasons. Soil moisture retention improved markedly, and clear spring [[streams]] returned to several terraced valleys. Regional authorities now plan to [[replicate]] the agroforestry model across adjacent [[watersheds]].',
        options: ['reap', 'harvest', 'yield', 'earn'],
        correctIndex: 2,
        explanation:
          'Cụm collocation học thuật yield results (mang lại kết quả thực tế) yêu cầu động từ yield.',
        distractorNotes:
          'A (reap) thường đi với benefits/rewards chứ không đi với results; B (harvest) dùng cho mùa màng/dữ liệu; D (earn) đi với thu nhập/sự tôn trọng.',
        vocab: [
          {
            match: 'streams',
            lemma: 'stream',
            pos: 'n',
            ipa: '/striːm/',
            meaning: 'dòng suối',
            note: 'spring streams: các con suối nguồn',
          },
          {
            match: 'replicate',
            lemma: 'replicate',
            pos: 'v',
            ipa: '/ˈrep.lɪ.keɪt/',
            meaning: 'nhân rộng, tái lập mô hình',
            note: 'replicate a model: nhân rộng một mô hình',
          },
          {
            match: 'watersheds',
            lemma: 'watershed',
            pos: 'n',
            ipa: '/ˈwɔː.tə.ʃed/',
            meaning: 'lưu vực sông suối, đầu nguồn',
            note: 'adjacent watersheds: các lưu vực đầu nguồn lân cận',
          },
        ],
      },
    ],
  },
];
