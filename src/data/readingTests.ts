import type { ReadingTest } from '../types/quiz';

/**
 * Official THPT QG 2025-2026 Part 4: Deep Reading Comprehension
 * 2 passages x 8 questions + 2 passages x 10 questions = 36 questions total.
 */
export const READING_TESTS: ReadingTest[] = [
  {
    id: 'reading-01',
    order: 1,
    title: 'Tẩy xanh và Nhãn sinh thái Kiểm chứng trong Bán lẻ',
    theme: 'Môi trường & Tiêu dùng',
    sourceTag: 'Form Bộ GD&ĐT 2025 (Đề chính thức)',
    headline: 'BEYOND THE GREEN LABEL: VERIFYING ECO-CLAIMS IN MODERN RETAIL',
    format: '8-q',
    recommendedMinutes: 10,
    passage:
      'Walk down any modern supermarket aisle and you will encounter packaging decorated with leafy icons and [[vague]] slogans such as "earth-friendly" or "carbon-conscious." As [[eco-conscious]] shoppers grow willing to pay extra for sustainable goods, many corporations have turned to greenwashing: marketing products as environmentally responsible while concealing unchanged supply-chain emissions, excessive plastic packaging, or deliberately short product lifespans. For profit-driven firms, hiring a branding agency to redesign a box is far cheaper than overhauling energy-intensive factories.\n\nGreenwashing flourishes largely because busy consumers lack both the time and technical expertise to verify corporate claims at the checkout. Without independent [[audits]], corporate environmental disclosures remain largely opaque, hiding how much carbon an item actually generates from raw material to landfill. Independent eco-certifications, by contrast, evaluate every stage of a product\'s life cycle. They inspect material sourcing, factory energy use, and end-of-life recyclability before granting a seal, helping buyers distinguish genuine environmental [[stewardship]] from clever marketing.\n\nUnder heightened public and regulatory scrutiny, governments are finally tightening rules on misleading green slogans. {{Stricter legislation across Europe now prohibits companies from advertising climate-neutral claims unless they can substantiate them with independently audited lifecycle data.}} Major supermarket chains are responding by phasing out self-invented eco-badges in favor of internationally recognized standards, recognizing that steep fines and reputational damage make empty pledges increasingly risky. Greater legal [[accountability]] is slowly raising the cost of corporate deception.\n\nDigital [[traceability]] tools are also shifting power toward consumers. Scannable QR codes on garments and packaged foods increasingly link directly to verified supplier registries and factory emission reports. Yet sustainability experts caution that credible labels alone cannot resolve the ecological crisis. Even certified products consume energy and raw materials, meaning that curbing [[overconsumption]], repairing existing goods, and buying only what is truly needed remain indispensable habits.',
    questions: [
      {
        number: 1,
        questionType: 'not-mentioned',
        difficulty: 'Thông hiểu',
        prompt:
          'Which of the following is NOT mentioned in paragraph 1 as an issue concealed by greenwashing?',
        options: [
          'unchanged supply-chain emissions',
          'excessive plastic packaging',
          'unfair wages for factory workers',
          'deliberately short product lifespans',
        ],
        correctIndex: 2,
        evidenceParagraph: 1,
        explanation:
          'Đoạn 1 liệt kê ba vấn đề bị hành vi tẩy xanh che giấu: "unchanged supply-chain emissions", "excessive plastic packaging" và "deliberately short product lifespans". Tiền lương bất công cho công nhân (C) không được nhắc đến.',
        distractorNotes:
          'A, B và D đều xuất hiện trực tiếp trong câu thứ hai của đoạn 1 nên không phải đáp án cần chọn cho câu hỏi NOT mentioned.',
      },
      {
        number: 2,
        questionType: 'vocab-opposite',
        difficulty: 'Vận dụng',
        prompt:
          "The word 'opaque' in paragraph 2 is OPPOSITE in meaning to ______.",
        options: ['transparent', 'misleading', 'complex', 'hidden'],
        correctIndex: 0,
        evidenceParagraph: 2,
        explanation:
          'Trong đoạn 2, "opaque" (mờ ám, thiếu minh bạch) được giải thích ngay sau đó bằng cụm "hiding how much carbon an item actually generates". Do đó từ trái nghĩa chính xác nhất là "transparent" (minh bạch, rõ ràng).',
        distractorNotes:
          'Hidden (ẩn giấu) và misleading (gây hiểu lầm) gần nghĩa hoặc cùng trường nghĩa tiêu cực với opaque; complex (phức tạp) không phải cặp trái nghĩa trực tiếp về độ minh bạch thông tin.',
      },
      {
        number: 3,
        questionType: 'reference',
        difficulty: 'Thông hiểu',
        prompt: "The word 'They' in paragraph 2 refers to ______.",
        options: [
          'busy consumers',
          'corporate claims',
          'environmental disclosures',
          'independent eco-certifications',
        ],
        correctIndex: 3,
        evidenceParagraph: 2,
        explanation:
          'Câu ngay trước đó nêu chủ ngữ số nhiều "Independent eco-certifications, by contrast, evaluate every stage of a product\'s life cycle." Câu tiếp theo dùng "They" làm chủ ngữ cho hành động kiểm tra và cấp nhãn ("inspect... before granting a seal"), quy chiếu trực tiếp về "independent eco-certifications".',
        distractorNotes:
          'Busy consumers (A) ở đầu đoạn không có thẩm quyền cấp nhãn chứng nhận; corporate claims (B) và disclosures (C) là đối tượng bị kiểm định chứ không tự đi kiểm định.',
      },
      {
        number: 4,
        questionType: 'vocab-closest',
        difficulty: 'Vận dụng',
        prompt:
          "The word 'scrutiny' in paragraph 3 could be best replaced by ______.",
        options: [
          'approval',
          'close inspection',
          'financial support',
          'legal immunity',
        ],
        correctIndex: 1,
        evidenceParagraph: 3,
        explanation:
          'Trong cụm "Under heightened public and regulatory scrutiny" (dưới sự giám sát chặt chẽ ngày càng tăng của công chúng và cơ quan quản lý), "scrutiny" đồng nghĩa sát nhất với "close inspection" (sự kiểm tra, soi xét kỹ lưỡng).',
        distractorNotes:
          'Approval (sự chấp thuận), financial support (hỗ trợ tài chính) và legal immunity (miễn trừ pháp lý) đều trái ngược với bối cảnh cơ quan quản lý đang siết chặt luật.',
      },
      {
        number: 5,
        questionType: 'paraphrase',
        difficulty: 'Vận dụng cao',
        prompt:
          'Which of the following best paraphrases the underlined sentence in paragraph 3?',
        options: [
          'Tighter European laws forbid firms from making climate-neutral marketing claims without independently verified lifecycle evidence to back them up.',
          'European regulators encourage companies to promote climate-neutral labels before conducting independent lifecycle assessments.',
          'Under new European rules, all environmental advertising is banned even when supported by audited lifecycle reports.',
          'Companies across Europe may freely use climate-neutral slogans as long as they publish internal estimates of their factory emissions.',
        ],
        correctIndex: 0,
        evidenceParagraph: 3,
        explanation:
          'Câu gạch chân ở đoạn 3 nêu hai vế cốt lõi: luật chặt hơn ở châu Âu cấm quảng cáo tuyên bố trung hòa khí hậu ("prohibits... from advertising") trừ khi chứng minh được bằng dữ liệu vòng đời do bên độc lập kiểm toán ("unless they can substantiate them with independently audited lifecycle data"). Phương án A giữ nguyên trọn vẹn cả lệnh cấm lẫn điều kiện ngoại lệ.',
        distractorNotes:
          'B đảo ngược logic (cho quảng cáo trước khi kiểm định); C cực đoan hóa thành cấm toàn bộ kể cả khi có báo cáo kiểm toán; D đánh tráo "independently audited lifecycle data" thành "internal estimates" (ước tính nội bộ).',
      },
      {
        number: 6,
        questionType: 'true-not-true',
        difficulty: 'Vận dụng',
        prompt: 'Which of the following is TRUE according to the passage?',
        options: [
          'Redesigning a factory is usually less expensive for firms than launching a green branding campaign.',
          'Most supermarket chains are replacing international standards with their own leaf-shaped badges.',
          'Credible eco-labels alone cannot solve environmental damage without reducing overall consumption.',
          'Certified eco-friendly products require no raw materials or energy during production.',
        ],
        correctIndex: 2,
        evidenceParagraph: 4,
        explanation:
          'Đoạn 4 khẳng định rõ: "credible labels alone cannot resolve the ecological crisis" và nhấn mạnh việc cắt giảm tiêu thụ quá mức ("curbing overconsumption") vẫn không thể thiếu.',
        distractorNotes:
          'A ngược với đoạn 1 (thuê làm thương hiệu rẻ hơn nhiều so với cải tổ nhà máy); B ngược với đoạn 3 (siêu thị đang bỏ nhãn tự phong để chuyển sang chuẩn quốc tế); D ngược với đoạn 4 (sản phẩm có chứng nhận vẫn tiêu tốn năng lượng và nguyên liệu).',
      },
      {
        number: 7,
        questionType: 'detail',
        difficulty: 'Thông hiểu',
        prompt:
          'In which paragraph does the writer explain why hurried shoppers struggle to verify corporate eco-claims?',
        options: ['Paragraph 1', 'Paragraph 2', 'Paragraph 3', 'Paragraph 4'],
        correctIndex: 1,
        evidenceParagraph: 2,
        explanation:
          'Câu mở đầu đoạn 2 giải thích trực tiếp nguyên nhân: "busy consumers lack both the time and technical expertise to verify corporate claims at the checkout", kết hợp với sự thiếu minh bạch của báo cáo doanh nghiệp.',
        distractorNotes:
          'Đoạn 1 định nghĩa tẩy xanh và động cơ chi phí của doanh nghiệp; đoạn 3 nói về luật pháp châu Âu; đoạn 4 bàn về mã QR và tiêu dùng tiết chế.',
      },
      {
        number: 8,
        questionType: 'detail',
        difficulty: 'Thông hiểu',
        prompt:
          'In which paragraph does the writer mention digital tools that help buyers check supplier records?',
        options: ['Paragraph 1', 'Paragraph 2', 'Paragraph 3', 'Paragraph 4'],
        correctIndex: 3,
        evidenceParagraph: 4,
        explanation:
          'Đoạn 4 giới thiệu các công cụ truy xuất số: "Digital traceability tools... Scannable QR codes on garments and packaged foods increasingly link directly to verified supplier registries".',
        distractorNotes:
          'Đoạn 1, 2 và 3 không đề cập đến mã QR hay công cụ số hỗ trợ người mua tra cứu chuỗi cung ứng.',
      },
    ],
    vocab: [
      {
        match: 'vague',
        lemma: 'vague',
        pos: 'adj',
        ipa: '/veɪɡ/',
        meaning: 'mơ hồ, chung chung, không rõ ràng',
        note: 'Collocation: vague slogans / vague promises.',
      },
      {
        match: 'eco-conscious',
        lemma: 'eco-conscious',
        pos: 'adj',
        ipa: '/ˌiː.kəʊˈkɒn.ʃəs/',
        meaning: 'có ý thức bảo vệ môi trường',
        note: 'Hay đi với shoppers, consumers, travelers.',
      },
      {
        match: 'audits',
        lemma: 'audit',
        pos: 'n',
        ipa: '/ˈɔː.dɪt/',
        meaning: 'cuộc kiểm toán, kiểm định độc lập',
        note: 'Collocation: independent audits (kiểm định độc lập).',
      },
      {
        match: 'stewardship',
        lemma: 'stewardship',
        pos: 'n',
        ipa: '/ˈstjuː.əd.ʃɪp/',
        meaning: 'sự quản lý có trách nhiệm (với tài nguyên, môi trường)',
        note: 'Collocation: environmental stewardship.',
      },
      {
        match: 'accountability',
        lemma: 'accountability',
        pos: 'n',
        ipa: '/əˌkaʊn.təˈbɪl.ə.ti/',
        meaning: 'trách nhiệm giải trình',
        note: 'Collocation: legal / corporate accountability.',
      },
      {
        match: 'traceability',
        lemma: 'traceability',
        pos: 'n',
        ipa: '/ˌtreɪ.səˈbɪl.ə.ti/',
        meaning: 'khả năng truy xuất nguồn gốc',
        note: 'Thuật ngữ chủ đề chuỗi cung ứng và tiêu dùng xanh.',
      },
      {
        match: 'overconsumption',
        lemma: 'overconsumption',
        pos: 'n',
        ipa: '/ˌəʊ.və.kənˈsʌmp.ʃən/',
        meaning: 'sự tiêu thụ quá mức',
        note: 'Collocation: curb overconsumption (kiềm chế tiêu dùng quá mức).',
      },
    ],
  },
  {
    id: 'reading-02',
    order: 2,
    title: 'Tuyển dụng bằng Thuật toán và Phán đoán Con người',
    theme: 'Công nghệ & Nghề nghiệp',
    sourceTag: 'Form Sở GD Hà Nội 2025-2026',
    headline: 'ALGORITHMIC HIRING: EFFICIENCY, BIAS, AND THE HUMAN EDGE',
    format: '8-q',
    recommendedMinutes: 10,
    passage:
      'One-click job boards have unleashed an unprecedented [[deluge]] of online applications, leaving corporate recruitment teams overwhelmed by thousands of resumes for a single opening. To cope with this overwhelming volume across global labor markets, major employers increasingly rely on [[automated]] screening tools, from keyword parsers to AI-scored video assessments. Proponents point out that such software dramatically shortens screening timelines, lowers administrative expenses, and processes massive applicant pools with a speed and consistency that human recruiters working alone could never realistically match.\n\nYet delegating hiring decisions to code carries subtle risks. Because screening models learn from decades of historical personnel files, they can inadvertently [[replicate]] past gender, age, or socioeconomic prejudices embedded in earlier recruitment patterns. Equally troubling, rigid keyword filters tend to [[penalize]] candidates with non-traditional career paths, such as caregivers returning from family leave or specialists transitioning across industries. Promising talent is frequently filtered out before a human interviewer ever reads a single page.\n\nRecognizing these flaws, leading organizations are moving toward "human-in-the-loop" recruitment. {{Rather than replacing human recruiters outright, forward-looking employers now treat algorithmic scores as a preliminary filter that must be verified by experienced hiring panels.}} Regular bias audits and anonymized resume-review [[protocols]] further help organizations mitigate unintended discrimination. By pairing machine speed with human judgment, companies can evaluate context, potential, and [[adaptability]] that rigid software routinely misses.\n\nFor young job seekers entering this hybrid landscape, the lesson is twofold. Understanding how digital screening tools rank resumes is undeniably useful for getting past initial filters, yet technical savvy alone will not sustain long-term [[employability]]. Once candidates reach the human panel, employers prize collaborative problem-solving, ethical reasoning, and cross-cultural communication: distinctly human strengths that algorithms still struggle to [[quantify]].',
    questions: [
      {
        number: 1,
        questionType: 'not-mentioned',
        difficulty: 'Thông hiểu',
        prompt:
          'Which of the following is NOT mentioned in paragraph 1 as an advantage of automated screening tools?',
        options: [
          'shortening screening timelines',
          'guaranteeing higher employee retention',
          'lowering administrative expenses',
          'processing massive applicant pools rapidly',
        ],
        correctIndex: 1,
        evidenceParagraph: 1,
        explanation:
          'Đoạn 1 nêu ba lợi ích của phần mềm sàng lọc tự động: "shortens screening timelines", "lowers administrative expenses" và "processes massive applicant pools with a speed...". Khả năng đảm bảo tỷ lệ giữ chân nhân viên cao hơn (B) hoàn toàn không được đề cập.',
        distractorNotes:
          'A, C và D đều là các ưu điểm được trích dẫn rõ ràng ở câu cuối đoạn 1.',
      },
      {
        number: 2,
        questionType: 'vocab-opposite',
        difficulty: 'Vận dụng',
        prompt:
          "The word 'inadvertently' in paragraph 2 is OPPOSITE in meaning to ______.",
        options: ['accidentally', 'repeatedly', 'gradually', 'deliberately'],
        correctIndex: 3,
        evidenceParagraph: 2,
        explanation:
          'Trong đoạn 2, "inadvertently" mang nghĩa vô tình, không chủ ý (các mô hình vô tình sao chép định kiến lịch sử từ hồ sơ cũ). Từ trái nghĩa chính xác là "deliberately" (có chủ đích, cố ý).',
        distractorNotes:
          'Accidentally (tình cờ) là từ đồng nghĩa (bẫy quen thuộc); repeatedly (lặp đi lặp lại) và gradually (dần dần) không trái nghĩa về mức độ chủ ý.',
      },
      {
        number: 3,
        questionType: 'reference',
        difficulty: 'Thông hiểu',
        prompt: "The word 'they' in paragraph 2 refers to ______.",
        options: [
          'screening models',
          'historical personnel files',
          'recruitment patterns',
          'non-traditional career paths',
        ],
        correctIndex: 0,
        evidenceParagraph: 2,
        explanation:
          'Trong câu "Because screening models learn from decades of historical personnel files, they can inadvertently replicate past... prejudices", đại từ "they" làm chủ ngữ mệnh đề chính và quy chiếu về chủ ngữ mệnh đề nguyên nhân "screening models".',
        distractorNotes:
          'Historical personnel files (B) là nguồn dữ liệu đầu vào để mô hình học chứ không phải chủ thể thực hiện hành động sao chép định kiến.',
      },
      {
        number: 4,
        questionType: 'vocab-closest',
        difficulty: 'Vận dụng',
        prompt:
          "The word 'mitigate' in paragraph 3 could be best replaced by ______.",
        options: ['justify', 'accelerate', 'alleviate', 'conceal'],
        correctIndex: 2,
        evidenceParagraph: 3,
        explanation:
          'Trong cụm "mitigate unintended discrimination" (giảm thiểu sự phân biệt đối xử ngoài ý muốn), "mitigate" đồng nghĩa sát nhất với "alleviate" (làm dịu bớt, giảm nhẹ).',
        distractorNotes:
          'Justify (biện minh), accelerate (đẩy nhanh) và conceal (che giấu) đều lệch hoàn toàn mục tiêu kiểm định công bằng của doanh nghiệp.',
      },
      {
        number: 5,
        questionType: 'paraphrase',
        difficulty: 'Vận dụng cao',
        prompt:
          'Which of the following best paraphrases the underlined sentence in paragraph 3?',
        options: [
          'Progressive companies have completely abandoned hiring software in favor of traditional recruitment committees.',
          'Experienced hiring panels are only consulted when algorithmic tools fail to generate candidate scores.',
          'Forward-looking firms allow algorithms to make final hiring offers before informing human recruiters.',
          'Progressive employers use algorithmic ratings as an initial screening step subject to review by seasoned recruiters, instead of eliminating human staff.',
        ],
        correctIndex: 3,
        evidenceParagraph: 3,
        explanation:
          'Câu gạch chân ở đoạn 3 nhấn mạnh hai ý: không thay thế hoàn toàn nhà tuyển dụng ("Rather than replacing human recruiters outright") và dùng điểm thuật toán như bộ lọc sơ bộ cần hội đồng giàu kinh nghiệm kiểm chứng ("preliminary filter that must be verified by experienced hiring panels"). Đáp án D diễn đạt lại đầy đủ cả hai vế.',
        distractorNotes:
          'A sai vì doanh nghiệp vẫn dùng thuật toán chứ không bỏ hẳn; B sai vì bóp méo thành chỉ hỏi hội đồng khi phần mềm bị lỗi; C đảo ngược vai trò (để máy ra quyết định cuối).',
      },
      {
        number: 6,
        questionType: 'true-not-true',
        difficulty: 'Vận dụng',
        prompt: 'Which of the following is NOT TRUE according to the passage?',
        options: [
          'Rigid keyword systems consistently give an advantage to applicants returning from family leave.',
          'One-click application platforms have sharply increased the number of resumes employers receive.',
          'Human reviewers can assess contextual factors and adaptability better than rigid screening code.',
          'Anonymized resume-review procedures are used alongside bias audits to promote fairer hiring.',
        ],
        correctIndex: 0,
        evidenceParagraph: 2,
        explanation:
          'Đoạn 2 nêu rõ điều ngược lại: "rigid keyword filters tend to penalize candidates with non-traditional career paths, such as caregivers returning from family leave". Vì vậy phát biểu A là SAI so với bài đọc.',
        distractorNotes:
          'B đúng với đoạn 1 ("unleashed an unprecedented deluge"); C và D đều được xác nhận trực tiếp ở đoạn 3.',
      },
      {
        number: 7,
        questionType: 'detail',
        difficulty: 'Thông hiểu',
        prompt:
          'In which paragraph does the writer describe how companies combine automated speed with human oversight?',
        options: ['Paragraph 1', 'Paragraph 2', 'Paragraph 3', 'Paragraph 4'],
        correctIndex: 2,
        evidenceParagraph: 3,
        explanation:
          'Đoạn 3 trình bày mô hình "human-in-the-loop", giải thích cách doanh nghiệp kết hợp tốc độ của máy với đánh giá của hội đồng nhân sự và quy trình kiểm định định kiến.',
        distractorNotes:
          'Đoạn 1 nêu lý do dùng phần mềm; đoạn 2 phân tích rủi ro thiên kiến; đoạn 4 đưa ra lời khuyên cho ứng viên trẻ.',
      },
      {
        number: 8,
        questionType: 'inference',
        difficulty: 'Vận dụng cao',
        prompt:
          'Which of the following can be inferred from paragraph 4 about young job seekers?',
        options: [
          'They should avoid applying through online job boards that use automated parsers.',
          'Knowing how to pass digital filters is helpful, but durable career success still depends on strong interpersonal and reasoning skills.',
          'Employers will soon rely exclusively on algorithms to measure emotional and cultural competencies.',
          'Technical familiarity with resume software is more valued by hiring panels than collaborative problem-solving.',
        ],
        correctIndex: 1,
        evidenceParagraph: 4,
        explanation:
          'Đoạn 4 đối chiếu hai vế: hiểu cách phần mềm chấm hồ sơ giúp vượt qua vòng lọc đầu, "yet technical savvy alone will not sustain long-term employability", và hội đồng con người đánh giá cao tư duy đạo đức, giải quyết vấn đề hợp tác và giao tiếp liên văn hóa. Từ đó suy ra B.',
        distractorNotes:
          'A suy diễn cực đoan (bài không khuyên tránh nộp đơn trực tuyến); C và D mâu thuẫn trực tiếp với câu cuối đoạn 4.',
      },
    ],
    vocab: [
      {
        match: 'deluge',
        lemma: 'deluge',
        pos: 'n',
        ipa: '/ˈdel.juːdʒ/',
        meaning: 'làn sóng ồ ạt, số lượng lớn đổ dồn cùng lúc',
        note: 'Collocation: a deluge of applications / emails.',
      },
      {
        match: 'automated',
        lemma: 'automated',
        pos: 'adj',
        ipa: '/ˈɔː.tə.meɪ.tɪd/',
        meaning: 'tự động hóa',
        note: 'Collocation: automated screening tools.',
      },
      {
        match: 'replicate',
        lemma: 'replicate',
        pos: 'v',
        ipa: '/ˈrep.lɪ.keɪt/',
        meaning: 'tái tạo, sao chép lại',
        note: 'Thường dùng trong bối cảnh khoa học hoặc AI sao chép định kiến.',
      },
      {
        match: 'penalize',
        lemma: 'penalize',
        pos: 'v',
        ipa: '/ˈpiː.nəl.aɪz/',
        meaning: 'gây bất lợi, trừ điểm hoặc trừng phạt',
        note: 'Collocation: penalize candidates with career gaps.',
      },
      {
        match: 'protocols',
        lemma: 'protocol',
        pos: 'n',
        ipa: '/ˈprəʊ.tə.kɒl/',
        meaning: 'quy trình, nguyên tắc chuẩn mực',
        note: 'Collocation: review protocols / safety protocols.',
      },
      {
        match: 'adaptability',
        lemma: 'adaptability',
        pos: 'n',
        ipa: '/əˌdæp.təˈbɪl.ə.ti/',
        meaning: 'khả năng thích nghi',
        note: 'Kỹ năng cốt lõi thường xuất hiện trong chủ đề việc làm tương lai.',
      },
      {
        match: 'employability',
        lemma: 'employability',
        pos: 'n',
        ipa: '/ɪmˌplɔɪ.əˈbɪl.ə.ti/',
        meaning: 'năng lực tìm việc và duy trì việc làm lâu dài',
        note: 'Collocation: long-term employability.',
      },
      {
        match: 'quantify',
        lemma: 'quantify',
        pos: 'v',
        ipa: '/ˈkwɒn.tɪ.faɪ/',
        meaning: 'định lượng, đo lường bằng con số',
        note: 'Động từ học thuật B2-C1 hay gặp trong văn bản công nghệ.',
      },
    ],
  },
  {
    id: 'reading-03',
    order: 3,
    title: 'Đảo nhiệt Đô thị và Kiến trúc Thành phố Bọt biển',
    theme: 'Đô thị & Khí hậu',
    sourceTag: 'Form Bộ GD&ĐT 2025-2026 (Vận dụng cao)',
    headline: 'COOLING CONCRETE JUNGLES: THE RISE OF CLIMATE-RESILIENT SPONGE CITIES',
    format: '10-q',
    recommendedMinutes: 14,
    passage:
      '[I] Across rapidly expanding [[metropolises]], vast expanses of dark asphalt and heat-trapping concrete have turned urban cores into scorching "heat islands" that remain several degrees warmer than surrounding rural districts even long after sunset. [II] This thermal buildup spikes summer electricity demand for air conditioning, placing severe strain on municipal power grids and endangering elderly residents during [[prolonged]] heatwaves. [III] Paved streets prevent rainwater from seeping into the soil, funneling sudden cloudbursts into overwhelmed drainage pipes that routinely trigger destructive flash floods across commercial zones. [IV] Confronted by these twin hazards, urban planners worldwide are rethinking rigid grey infrastructure in favor of nature-based designs widely known as "sponge cities."\n\nIn conventional cities, low-lying neighborhoods often bear the brunt of torrential downpours whenever concrete channels overflow. Sponge-city engineering reverses this vulnerability by weaving [[permeable]] pavements, sunken rain gardens, restored wetlands, and vegetated rooftops directly into everyday streetscapes and public plazas. Together, these green installations slow stormwater runoff, cool the surrounding air through natural evaporation, and [[replenish]] the underground water table during dry seasons. By trapping oil residues and heavy metals in soil and plant roots, they also protect downstream rivers from toxic urban [[discharge]]. Rather than treating rainfall as a nuisance to be expelled instantly, the model manages water as a vital urban asset.\n\nPilot districts from Wuhan and Singapore to Copenhagen have already demonstrated that interconnected green-blue corridors can sharply reduce flood damage while enhancing neighborhood [[livability]] and shaded public recreation. Yet scaling this approach across older urban cores presents formidable obstacles. [[Retrofitting]] dense historic quarters packed with buried utility lines is technically intricate and financially daunting, while short-term municipal budgets often favor visible road-widening projects over subterranean resilience. Moreover, porous pavements and bioswales are not self-sustaining: without routine cleaning, accumulated silt and urban litter can quickly clog their surfaces and steadily erode their absorption capacity.\n\nClimate scientists therefore warn against viewing sponge infrastructure as a standalone cure-all for intensifying weather extremes. {{Although nature-based drainage cannot single-handedly eliminate the threat of extreme storms, integrating it with upgraded conventional sewers dramatically strengthens a city\'s capacity to withstand climate shocks.}} Equally important are strict [[zoning]] laws that halt real-estate construction on natural floodplains and preserve coastal marshes. Ultimately, transforming concrete jungles into climate-resilient habitats demands [[coordinated]] governance, sustained public investment, and a deeper shift in how residents value urban land beyond asphalt lanes and parking lots.',
    questions: [
      {
        number: 1,
        questionType: 'sentence-insertion',
        difficulty: 'Vận dụng cao',
        prompt:
          'Where in paragraph 1 does the following sentence best fit?',
        insertSentence:
          'Yet extreme heat is only half of the ecological toll imposed by impermeable urban surfaces.',
        options: ['[I]', '[II]', '[III]', '[IV]'],
        correctIndex: 2,
        evidenceParagraph: 1,
        explanation:
          'Câu cần chèn dùng từ nối chuyển ý "Yet extreme heat is only half..." để khép lại vấn đề nhiệt độ cao ở hai câu đầu (đảo nhiệt và quá tải điện năng) và mở ra tác hại thứ hai của bề mặt không thấm nước ngay sau vị trí [III] ("Paved streets prevent rainwater from seeping into the soil... flash floods"), tạo tiền đề trực tiếp cho cụm "these twin hazards" ở câu cuối.',
        distractorNotes:
          '[I] sai vì nhiệt độ cao chưa hề được nhắc tới; [II] cắt đứt mạch liên kết "This thermal buildup" của câu 2 với câu 1; [IV] đặt quá muộn sau khi tác hại ngập lụt đã được giải thích xong.',
      },
      {
        number: 2,
        questionType: 'vocab-closest',
        difficulty: 'Vận dụng',
        prompt:
          "The phrase 'bear the brunt of' in paragraph 2 could be best replaced by ______.",
        options: [
          'suffer the worst impact of',
          'take financial credit for',
          'find a lasting cure for',
          'stay completely shielded from',
        ],
        correctIndex: 0,
        evidenceParagraph: 2,
        explanation:
          'Thành ngữ "bear the brunt of sth" mang nghĩa hứng chịu tác động nặng nề nhất của điều gì, phù hợp bối cảnh các khu dân cư trũng thấp chịu hậu quả nặng nhất khi kênh bê tông tràn nước.',
        distractorNotes:
          'D mang nghĩa ngược hoàn toàn (được che chắn khỏi); B (nhận công lao tài chính) và C (tìm giải pháp lâu dài) đều sai ngữ cảnh.',
      },
      {
        number: 3,
        questionType: 'reference',
        difficulty: 'Thông hiểu',
        prompt: "The word 'they' in paragraph 2 refers to ______.",
        options: [
          'low-lying neighborhoods',
          'green installations',
          'concrete channels',
          'downstream rivers',
        ],
        correctIndex: 1,
        evidenceParagraph: 2,
        explanation:
          'Câu ngay trước đó liệt kê hàng loạt chức năng của chủ ngữ "these green installations" (làm chậm dòng chảy, làm mát không khí, bổ cập mạch nước ngầm). Câu tiếp theo tiếp tục mạch liệt kê với "they also protect downstream rivers", nên "they" quy chiếu về "green installations".',
        distractorNotes:
          'Low-lying neighborhoods (A) là nơi chịu thiệt hại, concrete channels (C) là nguyên nhân gây ngập, còn downstream rivers (D) là tân ngữ chịu tác động trong chính câu đó.',
      },
      {
        number: 4,
        questionType: 'not-mentioned',
        difficulty: 'Thông hiểu',
        prompt:
          'According to paragraph 2, which of the following is NOT mentioned as a function of sponge-city installations?',
        options: [
          'slowing down stormwater runoff',
          'cooling surrounding air via evaporation',
          'filtering pollutants before water reaches rivers',
          'generating renewable electricity for local grids',
        ],
        correctIndex: 3,
        evidenceParagraph: 2,
        explanation:
          'Đoạn 2 nêu các chức năng: làm chậm dòng chảy mưa (A), làm mát không khí nhờ bay hơi (B), bổ cập nước ngầm và lọc dầu mỡ, kim loại nặng để bảo vệ sông hạ lưu (C). Việc phát điện tái tạo cho lưới điện địa phương (D) không hề được nhắc tới.',
        distractorNotes:
          'A, B và C đều được diễn đạt rõ trong câu 3 và câu 4 của đoạn 2.',
      },
      {
        number: 5,
        questionType: 'paragraph-summary',
        difficulty: 'Vận dụng cao',
        prompt: 'Which of the following best summarises paragraph 3?',
        options: [
          'Despite encouraging results in pilot cities, expanding sponge-city designs faces technical, budgetary, and maintenance barriers.',
          'Pilot projects in Asia and Europe proved that sponge-city features fail to reduce flood damage in dense districts.',
          'Porous pavements are too expensive for modern cities to build, making road-widening projects a safer climate strategy.',
          'Once sponge-city corridors are installed, they operate automatically without requiring municipal funding or upkeep.',
        ],
        correctIndex: 0,
        evidenceParagraph: 3,
        explanation:
          'Đoạn 3 mở đầu bằng thành công bước đầu ở Vũ Hán, Singapore, Copenhagen rồi chuyển mạch bằng "Yet" để phân tích ba rào cản lớn khi nhân rộng: kỹ thuật cải tạo khu phố cổ phức tạp, ngân sách ngắn hạn và yêu cầu bảo trì chống tắc nghẽn bùn rác. Đáp án A bao quát trọn vẹn cả hai vế.',
        distractorNotes:
          'B sai thực tế (các dự án thí điểm đã chứng minh hiệu quả giảm ngập); C bóp méo thành ủng hộ mở rộng đường nhựa; D trái ngược với câu cuối đoạn 3 ("not self-sustaining").',
      },
      {
        number: 6,
        questionType: 'vocab-opposite',
        difficulty: 'Vận dụng',
        prompt:
          "The word 'formidable' in paragraph 3 is OPPOSITE in meaning to ______.",
        options: ['daunting', 'persistent', 'negligible', 'intricate'],
        correctIndex: 2,
        evidenceParagraph: 3,
        explanation:
          'Trong cụm "presents formidable obstacles", tính từ "formidable" mang nghĩa to lớn, khó vượt qua. Từ trái nghĩa chính xác nhất là "negligible" (không đáng kể, nhỏ nhặt).',
        distractorNotes:
          'Daunting (gây nản chí) gần nghĩa với formidable; intricate (phức tạp) và persistent (dai dẳng) không phải từ trái nghĩa về quy mô trở ngại.',
      },
      {
        number: 7,
        questionType: 'true-not-true',
        difficulty: 'Vận dụng',
        prompt: 'Which of the following is TRUE according to the passage?',
        options: [
          'Conventional concrete drainage systems treat rainwater as a valuable resource to be stored underground.',
          'Without regular maintenance, porous urban surfaces can become clogged and lose absorption capacity.',
          'Sponge-city pilots have only been tested in newly built suburbs with no historic infrastructure.',
          'Strict zoning laws have already eliminated construction across all urban floodplains worldwide.',
        ],
        correctIndex: 1,
        evidenceParagraph: 3,
        explanation:
          'Câu cuối đoạn 3 khẳng định rõ: "without routine cleaning, accumulated silt and urban litter can quickly clog their surfaces and erode their absorption capacity", trùng khớp hoàn toàn với B.',
        distractorNotes:
          'A ngược với đoạn 2 (đô thị truyền thống coi nước mưa là phiền toái cần đẩy đi nhanh); C và D đều đưa ra khẳng định cực đoan không có trong bài.',
      },
      {
        number: 8,
        questionType: 'paraphrase',
        difficulty: 'Vận dụng cao',
        prompt:
          'Which of the following best paraphrases the underlined sentence in paragraph 4?',
        options: [
          'Upgraded conventional sewers make nature-based drainage unnecessary during severe climate events.',
          'Nature-based drainage can completely prevent extreme storm damage once conventional sewers are removed.',
          'Neither nature-based drainage nor modernized sewers can improve urban resilience against climate shocks.',
          'While green drainage alone cannot fully remove extreme storm risks, combining it with modernized traditional sewers greatly boosts urban climate resilience.',
        ],
        correctIndex: 3,
        evidenceParagraph: 4,
        explanation:
          'Câu gạch chân ở đoạn 4 chứa quan hệ nhượng bộ: dù hệ thống thoát nước dựa vào thiên nhiên không thể tự mình xóa bỏ hoàn toàn nguy cơ bão cực đoan ("cannot single-handedly eliminate"), việc kết hợp nó với cống truyền thống được nâng cấp sẽ gia tăng mạnh mẽ sức chống chịu của đô thị ("dramatically strengthens a city\'s capacity"). Phương án D bảo toàn chính xác cả hai mệnh đề.',
        distractorNotes:
          'A và B đều sai lệch thành chỉ cần một trong hai hệ thống; C phủ định sai hiệu quả của cả hai giải pháp.',
      },
      {
        number: 9,
        questionType: 'inference',
        difficulty: 'Vận dụng cao',
        prompt: 'Which of the following can be inferred from the passage?',
        options: [
          'Building climate-resilient cities requires blending ecological design with policy reform and conventional engineering rather than relying on a single fix.',
          'Expanding asphalt road networks is the fastest way for aging cities to cool down during summer heatwaves.',
          'Urban residents generally prefer natural wetlands over parking spaces once municipal budgets are cut.',
          'Older historic districts are permanently incapable of adopting any form of green infrastructure.',
        ],
        correctIndex: 0,
        evidenceParagraph: 4,
        explanation:
          'Xuyên suốt đoạn 4, tác giả cảnh báo không coi hạ tầng bọt biển là "standalone cure-all", mà cần kết hợp với cống truyền thống nâng cấp, luật quy hoạch cấm xây dựng trên vùng thoát lũ và quản trị phối hợp. Từ đó suy ra giải pháp bền vững phải mang tính tổng hợp chứ không dựa vào một biện pháp đơn lẻ.',
        distractorNotes:
          'B trái ngược hoàn toàn với đoạn 1; C suy diễn vô căn cứ về sở thích cư dân khi cắt ngân sách; D cực đoan hóa ("permanently incapable") trong khi đoạn 3 chỉ nói cải tạo khu phố cổ khó và tốn kém.',
      },
      {
        number: 10,
        questionType: 'passage-summary',
        difficulty: 'Vận dụng cao',
        prompt: 'Which of the following best summarises the passage?',
        options: [
          'Urban heat islands have forced major cities to replace all concrete streets with wetlands despite widespread public opposition.',
          'Traditional grey drainage remains superior to green installations because porous surfaces require frequent cleaning and high budgets.',
          'To counter urban heat and flooding, cities are adopting sponge-city designs, though lasting climate resilience requires overcoming practical barriers and combining green, grey, and policy measures.',
          'Pilot projects in Wuhan, Singapore, and Copenhagen prove that stormwater recycling alone can solve summer electricity shortages worldwide.',
        ],
        correctIndex: 2,
        evidenceParagraph: 1,
        explanation:
          'Toàn bài đi theo mạch 4 đoạn chặt chẽ: (1) hai mối họa đảo nhiệt và ngập lụt đô thị; (2) cơ chế hoạt động của thành phố bọt biển; (3) rào cản kỹ thuật, ngân sách và bảo trì khi nhân rộng; (4) yêu cầu kết hợp hạ tầng xanh, hạ tầng truyền thống và chính sách quy hoạch. Phương án C tóm gọn cân đối cả bốn phần.',
        distractorNotes:
          'A sai ở chi tiết "replace all concrete" và "public opposition"; B thiên lệch sai về hạ tầng truyền thống; D thu hẹp bài đọc vào một chi tiết nhỏ và phóng đại thành giải quyết thiếu điện toàn cầu.',
      },
    ],
    vocab: [
      {
        match: 'metropolises',
        lemma: 'metropolis',
        pos: 'n',
        ipa: '/məˈtrɒp.əl.ɪs/',
        meaning: 'đại đô thị, thành phố lớn và đông đúc',
        note: 'Số nhiều chuẩn học thuật: metropolises.',
      },
      {
        match: 'prolonged',
        lemma: 'prolonged',
        pos: 'adj',
        ipa: '/prəˈlɒŋd/',
        meaning: 'kéo dài liên tục',
        note: 'Collocation: prolonged heatwaves / prolonged drought.',
      },
      {
        match: 'permeable',
        lemma: 'permeable',
        pos: 'adj',
        ipa: '/ˈpɜː.mi.ə.bəl/',
        meaning: 'có tính thấm (cho nước đi qua)',
        note: 'Trái nghĩa với impermeable (không thấm nước).',
      },
      {
        match: 'replenish',
        lemma: 'replenish',
        pos: 'v',
        ipa: '/rɪˈplen.ɪʃ/',
        meaning: 'bổ sung, làm đầy lại (tài nguyên, nguồn nước)',
        note: 'Collocation: replenish the underground water table.',
      },
      {
        match: 'discharge',
        lemma: 'discharge',
        pos: 'n',
        ipa: '/ˈdɪs.tʃɑːdʒ/',
        meaning: 'dòng thải, sự xả thải',
        note: 'Collocation: toxic urban discharge.',
      },
      {
        match: 'livability',
        lemma: 'livability',
        pos: 'n',
        ipa: '/ˌlɪv.əˈbɪl.ə.ti/',
        meaning: 'mức độ đáng sống của một khu đô thị',
        note: 'Danh từ phổ biến trong chủ đề quy hoạch đô thị.',
      },
      {
        match: 'Retrofitting',
        lemma: 'retrofit',
        pos: 'v',
        ipa: '/ˌret.rəʊˈfɪt/',
        meaning: 'cải tạo, lắp đặt bổ sung công nghệ mới vào công trình cũ',
        note: 'Hay gặp trong bài đọc kiến trúc xanh và năng lượng.',
      },
      {
        match: 'zoning',
        lemma: 'zoning',
        pos: 'n',
        ipa: '/ˈzəʊ.nɪŋ/',
        meaning: 'sự phân vùng quy hoạch sử dụng đất',
        note: 'Collocation: strict zoning laws.',
      },
      {
        match: 'coordinated',
        lemma: 'coordinated',
        pos: 'adj',
        ipa: '/kəʊˈɔː.dɪ.neɪ.tɪd/',
        meaning: 'được phối hợp đồng bộ',
        note: 'Collocation: coordinated governance / coordinated effort.',
      },
    ],
  },
  {
    id: 'reading-04',
    order: 4,
    title: 'Kinh tế Chú ý và Sức bền Đọc sâu trong Kỷ nguyên Số',
    theme: 'Giáo dục & Tâm lý',
    sourceTag: 'Form Sở Nghệ An & Chuyên Phan Bội Châu 2025-2026',
    headline: 'RECLAIMING DEEP READING IN AN ERA OF FRAGMENTED ATTENTION',
    format: '10-q',
    recommendedMinutes: 14,
    passage:
      '[I] Over the past two decades, smartphones and algorithmic feeds have transformed everyday reading from a sustained, [[immersive]] act into a rapid sequence of headlines, notifications, and sixty-second summaries. [II] Because digital platforms generate revenue by maximizing screen time, their interfaces are deliberately engineered to reward constant novelty, emotional clicks, and rapid scrolling. [III] Faced with this [[relentless]] stream of stimuli, even avid book lovers report losing patience when confronting dense chapters or multi-page arguments. [IV] Cognitive neuroscientists warn that such habits do not merely alter leisure preferences; they gradually reshape the neural circuitry required for patient analytical thought.\n\nDeep reading involves far more than decoding printed words at high speed. When readers slow down to absorb a sustained narrative or complex academic text, the brain activates deliberate processes that connect new claims to prior knowledge, test hidden assumptions, and foster genuine [[empathy]] for unfamiliar perspectives. In contrast, habitual skimming trains the mind to hunt exclusively for surface keywords while bypassing nuance and logical structure. Educators across secondary schools and universities observe that students who rely heavily on bite-sized digital summaries often struggle to [[synthesize]] competing viewpoints in long-form assessments. Once these shortcut habits take root, they quietly [[erode]] the cognitive stamina needed to evaluate ambiguous evidence or build coherent arguments.\n\nFortunately, neural [[plasticity]] means that fragmented reading habits are not irreversible. Schools in several countries are piloting "bi-literate" classrooms that pair online research training with distraction-free print sessions. Asking students to [[annotate]] physical pages, restate arguments in their own words, and debate contested ideas without screens has produced measurable improvements in comprehension and long-term memory retention. Outside school, psychologists recommend simple environmental friction, such as leaving phones in another room during quiet study blocks, to curb compulsive checking. Rather than rejecting modern tools, these practical interventions aim to help learners switch intentionally between rapid scanning and contemplative reading.\n\nThe stakes extend well beyond classroom grades or university entrance exams. Democratic societies and knowledge-driven economies depend on citizens who can weigh conflicting claims, spot subtle misinformation, and sustain concentration through [[intricate]] policy debates. {{If an entire generation grows accustomed to absorbing complex realities solely through algorithmic snippets, public discourse risks becoming shallower and far more vulnerable to manipulation.}} Protecting deep reading, therefore, is neither a [[nostalgic]] luxury nor an anti-technology crusade; it is a practical investment in independent judgment at a moment when automated content floods every screen.',
    questions: [
      {
        number: 1,
        questionType: 'sentence-insertion',
        difficulty: 'Vận dụng cao',
        prompt:
          'Where in paragraph 1 does the following sentence best fit?',
        insertSentence:
          'This shift is neither accidental nor simply a matter of weakened personal willpower.',
        options: ['[I]', '[II]', '[III]', '[IV]'],
        correctIndex: 1,
        evidenceParagraph: 1,
        explanation:
          'Cụm "This shift" quy chiếu trực tiếp về sự chuyển dịch thói quen đọc vừa được mô tả ở câu 1 (từ đọc sâu sang lướt tiêu đề và tóm tắt ngắn). Đồng thời, vế "neither accidental..." mở đường logic hoàn hảo cho câu giải thích nguyên nhân ngay sau [II] ("Because digital platforms generate revenue... their interfaces are deliberately engineered...").',
        distractorNotes:
          '[I] sai vì chưa có sự chuyển dịch nào được nhắc trước đó; [III] sai vì đặt sau câu đã giải thích "deliberately engineered" làm ngược mạch nhân quả và cắt đứt cụm "this relentless stream of stimuli"; [IV] cắt rời câu 3 với cụm "such habits" ở câu 4.',
      },
      {
        number: 2,
        questionType: 'vocab-closest',
        difficulty: 'Vận dụng',
        prompt:
          "The phrase 'take root' in paragraph 2 could be best replaced by ______.",
        options: [
          'fade away quickly',
          'spark public debate',
          'require expert guidance',
          'become firmly established',
        ],
        correctIndex: 3,
        evidenceParagraph: 2,
        explanation:
          'Thành ngữ "take root" (bén rễ, ăn sâu) trong câu "Once these shortcut habits take root" đồng nghĩa sát nhất với "become firmly established" (trở nên cố hữu, bám chắc).',
        distractorNotes:
          'Fade away quickly (phai nhạt nhanh) mang nghĩa trái ngược; spark public debate và require expert guidance không khớp ngữ cảnh hình thành thói quen nhận thức.',
      },
      {
        number: 3,
        questionType: 'reference',
        difficulty: 'Thông hiểu',
        prompt: "The word 'they' in paragraph 2 refers to ______.",
        options: [
          'digital summaries',
          'competing viewpoints',
          'shortcut habits',
          'long-form assessments',
        ],
        correctIndex: 2,
        evidenceParagraph: 2,
        explanation:
          'Trong câu "Once these shortcut habits take root, they quietly erode the cognitive stamina...", đại từ "they" đứng đầu mệnh đề chính và quy chiếu trực tiếp về chủ ngữ của mệnh đề trạng ngữ ngay trước nó là "shortcut habits".',
        distractorNotes:
          'Digital summaries (A), competing viewpoints (B) và long-form assessments (D) đều nằm ở câu trước và không phải chủ thể của mệnh đề "Once ... take root".',
      },
      {
        number: 4,
        questionType: 'not-mentioned',
        difficulty: 'Thông hiểu',
        prompt:
          'According to paragraph 2, which of the following is NOT mentioned as a mental process activated during deep reading?',
        options: [
          'memorizing numerical statistics word for word',
          'linking new claims to existing knowledge',
          'examining hidden assumptions in a text',
          'developing empathy for unfamiliar perspectives',
        ],
        correctIndex: 0,
        evidenceParagraph: 2,
        explanation:
          'Đoạn 2 liệt kê ba hoạt động tư duy của đọc sâu: "connect new claims to prior knowledge" (B), "test hidden assumptions" (C) và "foster genuine empathy for unfamiliar perspectives" (D). Ghi nhớ máy móc số liệu thống kê (A) không được đề cập.',
        distractorNotes:
          'B, C và D đều xuất hiện rõ ràng trong câu thứ hai của đoạn 2.',
      },
      {
        number: 5,
        questionType: 'paragraph-summary',
        difficulty: 'Vận dụng cao',
        prompt: 'Which of the following best summarises paragraph 3?',
        options: [
          'Once fragmented reading habits develop, neural pathways can no longer recover through classroom training.',
          'Schools should replace all digital research assignments with handwritten essays to improve test scores.',
          'Environmental friction alone is sufficient to eliminate distraction without any changes in school instruction.',
          'Because the brain remains adaptable, structured screen-free reading practices and simple habit barriers can help learners balance deep reading with digital skills.',
        ],
        correctIndex: 3,
        evidenceParagraph: 3,
        explanation:
          'Đoạn 3 nhấn mạnh tính dẻo thần kinh (não có thể phục hồi), đưa ra giải pháp lớp học song năng lực (bi-literate) kết hợp đọc in không xao nhãng cùng biện pháp tạo lực cản môi trường ngoài lớp học để người học chủ động chuyển đổi giữa đọc lướt và đọc suy ngẫm. Phương án D bao quát trọn vẹn.',
        distractorNotes:
          'A ngược với câu 1 ("not irreversible"); B cực đoan hóa thành bỏ hết công cụ số (trái với "Rather than rejecting modern tools"); C bỏ sót hoàn toàn vai trò của nhà trường.',
      },
      {
        number: 6,
        questionType: 'vocab-opposite',
        difficulty: 'Vận dụng',
        prompt:
          "The word 'curb' in paragraph 3 is OPPOSITE in meaning to ______.",
        options: ['restrain', 'encourage', 'monitor', 'delay'],
        correctIndex: 1,
        evidenceParagraph: 3,
        explanation:
          'Động từ "curb" trong cụm "curb compulsive checking" mang nghĩa kiềm chế, hạn chế hành vi kiểm tra điện thoại một cách bốc đồng. Từ trái nghĩa chính xác là "encourage" (khuyến khích, thúc đẩy).',
        distractorNotes:
          'Restrain (kiềm chế) là từ đồng nghĩa (bẫy quen thuộc); monitor (giám sát) và delay (trì hoãn) không đối lập trực tiếp với hành động kiềm chế.',
      },
      {
        number: 7,
        questionType: 'true-not-true',
        difficulty: 'Vận dụng',
        prompt: 'Which of the following is TRUE according to the passage?',
        options: [
          'Digital platforms intentionally design interfaces that reward continuous novelty to keep users engaged longer.',
          'Avid book lovers are unaffected by the rapid pace of algorithmic feeds and smartphone notifications.',
          'Habitual skimming trains readers to analyze logical structure more thoroughly than slow reading.',
          'Advocating for deep reading is primarily a nostalgic movement aimed at banning automated technology.',
        ],
        correctIndex: 0,
        evidenceParagraph: 1,
        explanation:
          'Câu thứ hai của đoạn 1 nêu trực tiếp: "Because digital platforms generate revenue by maximizing screen time, their interfaces are deliberately engineered to reward constant novelty and rapid scrolling."',
        distractorNotes:
          'B ngược với đoạn 1 ("even avid book lovers report losing patience"); C ngược với đoạn 2 (đọc lướt bỏ qua sắc thái và cấu trúc logic); D ngược với câu cuối đoạn 4 ("neither a nostalgic luxury nor an anti-technology crusade").',
      },
      {
        number: 8,
        questionType: 'paraphrase',
        difficulty: 'Vận dụng cao',
        prompt:
          'Which of the following best paraphrases the underlined sentence in paragraph 4?',
        options: [
          'Algorithmic snippets help young citizens understand intricate public debates without risking misinformation.',
          'Public debate becomes vulnerable to manipulation only when older generations stop using digital platforms.',
          'Relying exclusively on brief algorithmic excerpts to understand complex issues could make public debate less thoughtful and easier to manipulate.',
          'Even if people read full-length analyses regularly, public discourse will inevitably remain shallow in the digital age.',
        ],
        correctIndex: 2,
        evidenceParagraph: 4,
        explanation:
          'Câu gạch chân ở đoạn 4 nêu giả định điều kiện: nếu cả một thế hệ quen tiếp nhận thực tại phức tạp chỉ qua các mẩu tin thuật toán ("solely through algorithmic snippets"), thì diễn ngôn công cộng có nguy cơ trở nên nông cạn hơn và dễ bị thao túng hơn ("shallower and far more vulnerable to manipulation"). Phương án C diễn đạt chính xác cả điều kiện lẫn hệ quả.',
        distractorNotes:
          'A đảo ngược hoàn toàn kết luận thành tích cực; B gán sai đối tượng sang thế hệ lớn tuổi; D biến nguy cơ có điều kiện ("If... risks") thành hệ quả tất yếu bất kể thói quen đọc.',
      },
      {
        number: 9,
        questionType: 'inference',
        difficulty: 'Vận dụng cao',
        prompt: 'Which of the following can be inferred from the passage?',
        options: [
          'Speed-reading courses are the most reliable way to develop empathy and analytical rigor.',
          'Students who avoid physical textbooks outperform peers in synthesizing contradictory arguments.',
          'Automated content platforms will voluntarily redesign their algorithms once educators raise concerns.',
          'Effective modern education should cultivate flexibility between quick digital scanning and sustained analytical reading rather than banning technology.',
        ],
        correctIndex: 3,
        evidenceParagraph: 3,
        explanation:
          'Đoạn 3 chỉ ra các mô hình "bi-literate" kết hợp kỹ năng tra cứu trực tuyến với phiên đọc in tập trung, nhấn mạnh mục tiêu "Rather than rejecting modern tools... help learners switch intentionally between rapid scanning and contemplative reading". Từ đó suy ra D.',
        distractorNotes:
          'A trái với đoạn 2 ("far more than decoding printed words at high speed"); B trái với đoạn 2-3; C không có cơ sở suy luận nào trong bài vì nền tảng kiếm tiền từ thời gian xem màn hình.',
      },
      {
        number: 10,
        questionType: 'passage-summary',
        difficulty: 'Vận dụng cao',
        prompt: 'Which of the following best summarises the passage?',
        options: [
          'Smartphones have permanently destroyed human concentration, leaving modern schools unable to teach analytical writing.',
          'Attention-driven digital platforms erode deep reading and analytical stamina, yet deliberate educational and personal habits can restore bi-literate skills essential for informed citizenship.',
          'Bi-literate classrooms prove that print books are outdated unless paired with sixty-second summaries and smartphone apps.',
          'Deep reading is chiefly valuable for improving high school exam grades rather than shaping broader public life.',
        ],
        correctIndex: 1,
        evidenceParagraph: 1,
        explanation:
          'Phương án B tóm lược đầy đủ cả bốn đoạn: (1-2) nền tảng số tối ưu thời gian xem làm xói mòn đọc sâu và sức bền nhận thức; (3) giải pháp lớp học song năng lực và kỷ luật cá nhân có thể phục hồi thói quen đọc; (4) tầm quan trọng sống còn của đọc sâu đối với công dân và diễn ngôn xã hội.',
        distractorNotes:
          'A sai ở "permanently destroyed" (ngược với đoạn 3); C đảo ngược thông điệp của lớp học bi-literate; D trái ngược trực tiếp với câu đầu đoạn 4 ("extend well beyond classroom grades").',
      },
    ],
    vocab: [
      {
        match: 'immersive',
        lemma: 'immersive',
        pos: 'adj',
        ipa: '/ɪˈmɜː.sɪv/',
        meaning: 'đắm chìm, cuốn hút sâu sắc',
        note: 'Collocation: an immersive reading experience.',
      },
      {
        match: 'relentless',
        lemma: 'relentless',
        pos: 'adj',
        ipa: '/rɪˈlent.ləs/',
        meaning: 'không ngừng nghỉ, dồn dập liên tục',
        note: 'Collocation: a relentless stream of stimuli / notifications.',
      },
      {
        match: 'empathy',
        lemma: 'empathy',
        pos: 'n',
        ipa: '/ˈem.pə.θi/',
        meaning: 'sự thấu cảm, đồng cảm sâu sắc',
        note: 'Collocation: foster genuine empathy.',
      },
      {
        match: 'synthesize',
        lemma: 'synthesize',
        pos: 'v',
        ipa: '/ˈsɪn.θə.saɪz/',
        meaning: 'tổng hợp, kết nối các nguồn thông tin',
        note: 'Động từ tư duy bậc cao: synthesize competing viewpoints.',
      },
      {
        match: 'erode',
        lemma: 'erode',
        pos: 'v',
        ipa: '/ɪˈrəʊd/',
        meaning: 'làm xói mòn, bào mòn dần',
        note: 'Collocation: erode cognitive stamina / erode trust.',
      },
      {
        match: 'plasticity',
        lemma: 'plasticity',
        pos: 'n',
        ipa: '/plæˈstɪs.ə.ti/',
        meaning: 'tính dẻo, khả năng thích ứng và tái cấu trúc (của não bộ)',
        note: 'Collocation: neural / cognitive plasticity.',
      },
      {
        match: 'annotate',
        lemma: 'annotate',
        pos: 'v',
        ipa: '/ˈæn.ə.teɪt/',
        meaning: 'chú thích, ghi chú trực tiếp bên lề văn bản',
        note: 'Động từ học thuật chủ đề phương pháp đọc hiểu.',
      },
      {
        match: 'intricate',
        lemma: 'intricate',
        pos: 'adj',
        ipa: '/ˈɪn.trɪ.kət/',
        meaning: 'phức tạp, nhiều tầng lớp chi tiết',
        note: 'Collocation: intricate policy debates.',
      },
      {
        match: 'nostalgic',
        lemma: 'nostalgic',
        pos: 'adj',
        ipa: '/nɒsˈtæl.dʒɪk/',
        meaning: 'mang tính hoài niệm quá khứ',
        note: 'Collocation: a nostalgic luxury.',
      },
    ],
  },
];
