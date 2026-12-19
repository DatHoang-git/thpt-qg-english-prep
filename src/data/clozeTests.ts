import type { ClozeTest } from '../types/quiz';

export const CLOZE_TESTS: ClozeTest[] = [
  {
    id: 'cloze-01',
    order: 1,
    title: 'Chiến dịch Trường học Không Rác Thải',
    genre: 'Leaflet',
    theme: 'Môi trường',
    headline: 'GREEN CAMPUS ZERO-WASTE WEEK',
    passage:
      'Every academic year, secondary schools generate tons of [[disposable]] plastics that quickly [[overwhelm]] local landfills. To reverse this alarming trend, the Student Eco-Council is launching ___(1)___ across all classrooms and cafeterias from April 14 to 19. Unchecked plastic consumption continues to ___(2)___ a serious threat to urban [[waterways]], making collective student action more urgent than ever.\n\nThroughout the week, volunteers ___(3)___ at canteen sorting booths will guide peers in separating organic scraps from clean recyclables. Students are encouraged to bring [[refillable]] bottles and lunchboxes, as every homeroom will track ___(4)___ single-use packaging discarded during daily meal breaks.\n\nParticipants can also attend lunchtime workshops to learn how to [[compost]] cafeteria food scraps and ___(5)___ unnecessary paper printing in study clubs. Every participating class will earn green credits toward our annual [[sustainability]] trophy, ___(6)___ inspiring lasting eco-friendly habits well beyond Earth Week.',
    recommendedMinutes: 8,
    questions: [
      {
        number: 1,
        grammarFocus: 'Trật tự tính từ & Cụm danh từ',
        difficulty: 'Thông hiểu',
        options: [
          'a highly ambitious recycling campaign',
          'an ambitious highly recycling campaign',
          'a recycling highly ambitious campaign',
          'a campaign highly ambitious recycling',
        ],
        correctIndex: 0,
        explanation:
          'Trật tự chuẩn của cụm danh từ là Mạo từ + Trạng từ bổ nghĩa (highly) + Tính từ (ambitious) + Danh từ phụ chỉ mục đích (recycling) + Danh từ chính (campaign).',
        distractorNotes:
          'Phương án B đặt trạng từ highly sau tính từ; C đưa danh từ phụ recycling ra trước tính từ; D đảo danh từ chính campaign lên đầu cụm.',
      },
      {
        number: 2,
        grammarFocus: 'Collocations trọng tâm',
        difficulty: 'Thông hiểu',
        options: ['make', 'raise', 'pose', 'lay'],
        correctIndex: 2,
        explanation:
          'Cụm từ cố định "pose a (serious) threat to sth" mang nghĩa gây ra mối đe dọa nghiêm trọng đối với điều gì.',
        distractorNotes:
          'Các động từ make, raise và lay không kết hợp tự nhiên với danh từ "a threat to" trong văn phong học thuật chuẩn.',
      },
      {
        number: 3,
        grammarFocus: 'Rút gọn MĐQH (Phân từ)',
        difficulty: 'Vận dụng',
        options: ['stationing', 'stationed', 'are stationed', 'to station'],
        correctIndex: 1,
        explanation:
          'Rút gọn mệnh đề quan hệ mang nghĩa bị động ("who are stationed at canteen sorting booths") dùng quá khứ phân từ V-ed (stationed).',
        distractorNotes:
          'A sai vì station là ngoại động từ nhưng không có tân ngữ; C tạo hai động từ chính trong cùng một mệnh đề (are stationed ... will guide); D không phù hợp nghĩa bị động.',
      },
      {
        number: 4,
        grammarFocus: 'Từ hạn định & Lượng từ',
        difficulty: 'Vận dụng',
        options: ['the number of', 'a few', 'many', 'the amount of'],
        correctIndex: 3,
        explanation:
          'Danh từ "single-use packaging" là danh từ không đếm được nên phải đi với "the amount of".',
        distractorNotes:
          'The number of, a few và many đều chỉ đi với danh từ đếm được số nhiều, không dùng trước danh từ không đếm được packaging.',
      },
      {
        number: 5,
        grammarFocus: 'Phrasal Verbs',
        difficulty: 'Thông hiểu',
        options: ['cut down on', 'put up with', 'come up with', 'look up to'],
        correctIndex: 0,
        explanation:
          'Cụm động từ "cut down on" (cắt giảm) phù hợp ngữ cảnh giảm thiểu việc in ấn giấy không cần thiết.',
        distractorNotes:
          'Put up with (chịu đựng), come up with (nghĩ ra ý tưởng) và look up to (kính trọng) đều lệch nghĩa hoàn toàn với tân ngữ paper printing.',
      },
      {
        number: 6,
        grammarFocus: 'Từ nối nâng cao',
        difficulty: 'Vận dụng cao',
        options: ['whereas', 'otherwise', 'thereby', 'albeit'],
        correctIndex: 2,
        explanation:
          'Trạng từ nối "thereby + V-ing" (qua đó, nhờ vậy) nối trực tiếp kết quả "inspiring lasting eco-friendly habits" sau dấu phẩy.',
        distractorNotes:
          'Whereas (trong khi đó) và otherwise (nếu không thì) đòi hỏi mệnh đề đầy đủ chủ-vị; albeit (mặc dù) dùng cho cụm tính từ/giới từ mang nghĩa nhượng bộ, không chỉ kết quả.',
      },
    ],
    vocab: [
      {
        match: 'disposable',
        lemma: 'disposable',
        pos: 'adj',
        ipa: '/dɪˈspəʊ.zə.bəl/',
        meaning: 'dùng một lần rồi bỏ',
        note: 'collocation: disposable plastics / packaging',
      },
      {
        match: 'overwhelm',
        lemma: 'overwhelm',
        pos: 'v',
        ipa: '/ˌəʊ.vəˈwelm/',
        meaning: 'làm quá tải, áp đảo',
        note: 'overwhelm local landfills',
      },
      {
        match: 'waterways',
        lemma: 'waterway',
        pos: 'n',
        ipa: '/ˈwɔː.tə.weɪ/',
        meaning: 'tuyến đường thủy, kênh rạch',
        note: 'urban waterways',
      },
      {
        match: 'refillable',
        lemma: 'refillable',
        pos: 'adj',
        ipa: '/ˌriːˈfɪl.ə.bəl/',
        meaning: 'có thể đổ đầy lại nhiều lần',
        note: 'refillable bottles',
      },
      {
        match: 'compost',
        lemma: 'compost',
        pos: 'v',
        ipa: '/ˈkɒm.pɒst/',
        meaning: 'ủ thành phân hữu cơ',
        note: 'compost food scraps',
      },
      {
        match: 'sustainability',
        lemma: 'sustainability',
        pos: 'n',
        ipa: '/səˌsteɪ.nəˈbɪl.ə.ti/',
        meaning: 'tính bền vững (môi trường)',
        note: 'environmental sustainability',
      },
    ],
  },
  {
    id: 'cloze-02',
    order: 2,
    title: 'Trại Hè AI & Năng lực Số cho Học sinh',
    genre: 'Advertisement',
    theme: 'Công nghệ',
    headline: 'FUTURE MINDS: AI & DIGITAL LITERACY BOOTCAMP',
    passage:
      'Are you ready to move beyond passive screen time and master the tools shaping tomorrow\'s workforce? Our two-week summer bootcamp equips high school students to evaluate [[generative]] algorithms ___(1)___ rather than relying blindly on automated answers. Led by university mentors, every [[cohort]] tackles ___(2)___ inside collaborative studio labs designed to mirror real engineering teams.\n\nUnlike traditional lecture courses, Future Minds is strictly committed to ___(3)___ independent problem-solving and [[ethical]] data habits. ___(4)___ participants build functional chatbot [[prototypes]], but they also audit open datasets for hidden [[algorithmic]] bias before presenting their conclusions to peers.\n\nAll [[capstone]] projects ___(5)___ during the closing Demo Day will receive written feedback from industry engineers and tech founders. Early-bird scholarships remain available for motivated applicants hoping to ___(6)___ the gap between classroom theory and real-world innovation. Visit our admissions portal and register online before May 20 to secure your seat.',
    recommendedMinutes: 8,
    questions: [
      {
        number: 1,
        grammarFocus: 'Từ loại (Word Form)',
        difficulty: 'Thông hiểu',
        options: ['critical', 'critically', 'criticism', 'critique'],
        correctIndex: 1,
        explanation:
          'Vị trí sau cụm động từ + tân ngữ "evaluate generative algorithms" cần trạng từ (critically) để bổ nghĩa cho động từ evaluate.',
        distractorNotes:
          'Critical là tính từ; criticism và critique là danh từ (critique cũng có thể là động từ) nên không bổ nghĩa được cho động từ evaluate.',
      },
      {
        number: 2,
        grammarFocus: 'Trật tự tính từ & Cụm danh từ',
        difficulty: 'Vận dụng',
        options: [
          'coding real-world practical challenges',
          'real-world practical challenges coding',
          'practical coding challenges real-world',
          'practical real-world coding challenges',
        ],
        correctIndex: 3,
        explanation:
          'Trật tự cụm danh từ chuẩn: Tính từ nhận định (practical) + Tính từ bổ ngữ ngữ cảnh (real-world) + Danh từ phụ chỉ lĩnh vực (coding) + Danh từ chính (challenges).',
        distractorNotes:
          'Các phương án A, B và C đều đặt danh từ chính challenges hoặc danh từ phụ coding sai trật tự bổ nghĩa.',
      },
      {
        number: 3,
        grammarFocus: 'Danh động từ & Nguyên mẫu',
        difficulty: 'Vận dụng',
        options: ['cultivating', 'cultivate', 'cultivated', 'be cultivated'],
        correctIndex: 0,
        explanation:
          'Trong cấu trúc "be committed to + V-ing" (cam kết làm gì), "to" là giới từ nên động từ theo sau bắt buộc chia dạng V-ing (cultivating).',
        distractorNotes:
          'Bẫy kinh điển là nhầm "to" thành to-infinitive nên chọn cultivate hoặc be cultivated; cultivated không làm tân ngữ sau giới từ to.',
      },
      {
        number: 4,
        grammarFocus: 'Liên từ tương quan & Đảo ngữ',
        difficulty: 'Vận dụng cao',
        options: ['Not only', 'Only when do', 'Not only do', 'Hardly do'],
        correctIndex: 2,
        explanation:
          'Cấu trúc tương quan "Not only ... but also ..." khi đặt "Not only" ở đầu câu bắt buộc đảo ngữ: Not only + trợ động từ (do) + S + V_bare.',
        distractorNotes:
          'A thiếu trợ động từ đảo ngữ do; B sai cấu trúc với vế sau "but they also"; D (Hardly) đi với when, không đi với "but ... also".',
      },
      {
        number: 5,
        grammarFocus: 'Rút gọn MĐQH (Phân từ)',
        difficulty: 'Vận dụng',
        options: ['showcasing', 'showcase', 'are showcased', 'showcased'],
        correctIndex: 3,
        explanation:
          'Dự án "được trưng bày" ("which are showcased during the closing Demo Day") rút gọn mệnh đề quan hệ bị động bằng V-ed (showcased).',
        distractorNotes:
          'Showcasing mang nghĩa chủ động nhưng thiếu tân ngữ; showcase và are showcased gây lỗi thừa động từ chia thì khi câu đã có động từ chính "will receive".',
      },
      {
        number: 6,
        grammarFocus: 'Collocations trọng tâm',
        difficulty: 'Thông hiểu',
        options: ['mend', 'bridge', 'tie', 'join'],
        correctIndex: 1,
        explanation:
          'Cụm cố định "bridge the gap between A and B" mang nghĩa thu hẹp khoảng cách giữa lý thuyết trên lớp và đổi mới thực tiễn.',
        distractorNotes:
          'Mend (sửa chữa), tie (buộc) và join (nối/tham gia) không đi thành collocation chuẩn với "the gap between".',
      },
    ],
    vocab: [
      {
        match: 'generative',
        lemma: 'generative',
        pos: 'adj',
        ipa: '/ˈdʒen.ər.ə.tɪv/',
        meaning: 'có khả năng tạo sinh (AI tạo sinh)',
        note: 'generative AI / algorithms',
      },
      {
        match: 'cohort',
        lemma: 'cohort',
        pos: 'n',
        ipa: '/ˈkəʊ.hɔːt/',
        meaning: 'nhóm học viên cùng khóa',
        note: 'student cohort',
      },
      {
        match: 'ethical',
        lemma: 'ethical',
        pos: 'adj',
        ipa: '/ˈeθ.ɪ.kəl/',
        meaning: 'thuộc đạo đức, có trách nhiệm',
        note: 'ethical data habits',
      },
      {
        match: 'prototypes',
        lemma: 'prototype',
        pos: 'n',
        ipa: '/ˈprəʊ.tə.taɪp/',
        meaning: 'nguyên mẫu thử nghiệm',
        note: 'build functional prototypes',
      },
      {
        match: 'algorithmic',
        lemma: 'algorithmic',
        pos: 'adj',
        ipa: '/ˌæl.ɡəˈrɪð.mɪk/',
        meaning: 'thuộc về thuật toán',
        note: 'algorithmic bias (thiên kiến thuật toán)',
      },
      {
        match: 'capstone',
        lemma: 'capstone',
        pos: 'n',
        ipa: '/ˈkæp.stəʊn/',
        meaning: 'dự án tổng kết cuối khóa',
        note: 'capstone project',
      },
    ],
  },
  {
    id: 'cloze-03',
    order: 3,
    title: 'Thông báo Mở rộng Tuyến Metro & Vé Thông minh',
    genre: 'Public Notice',
    theme: 'Đô thị',
    headline: 'MUNICIPAL TRANSIT NOTICE: NEW RIVERFRONT LINE',
    passage:
      'The Metropolitan Transport Authority wishes to inform daily [[commuters]] that the Riverfront Metro Extension ___(1)___ on Monday, May 5, at 06:00. This six-station corridor is designed to ease peak-hour [[congestion]] along Eastern Boulevard while allowing suburban buses to ___(2)___ several overlapping downtown routes.\n\nIn preparation for cashless boarding, contactless smartcards are now issued at station [[kiosks]] and via the CityRide mobile app. ___(3)___ any passenger encounter difficulties registering a student [[concession]] pass, uniformed attendants will provide on-site assistance throughout May. Please note that once your fare card is activated, you may transfer seamlessly onto ___(4)___ municipal feeder buses within 45 minutes at no extra cost.\n\nThe newly built Riverside Terminal, ___(5)___ real-time arrival screens and covered bicycle racks have been installed, will serve as the primary [[interchange]]. ___(6)___ [[projected]] opening-week crowds, residents are strongly advised to top up their transit balances in advance.',
    recommendedMinutes: 8,
    questions: [
      {
        number: 1,
        grammarFocus: 'Thì & Câu bị động',
        difficulty: 'Thông hiểu',
        options: [
          'inaugurates',
          'will inaugurate',
          'will be inaugurated',
          'has inaugurated',
        ],
        correctIndex: 2,
        explanation:
          'Mốc thời gian tương lai cụ thể ("on Monday, May 5, at 06:00") cùng chủ ngữ chỉ vật ("the Riverfront Metro Extension") chịu tác động đòi hỏi bị động tương lai đơn "will be inaugurated".',
        distractorNotes:
          'A, B và D đều chia ở thể chủ động, sai nghĩa vì tuyến metro phải "được khánh thành".',
      },
      {
        number: 2,
        grammarFocus: 'Phrasal Verbs',
        difficulty: 'Vận dụng',
        options: ['phase out', 'break down', 'turn up', 'carry on'],
        correctIndex: 0,
        explanation:
          'Cụm động từ "phase out" (loại bỏ dần theo lộ trình) phù hợp với việc dần bỏ các tuyến xe buýt trung tâm bị trùng lặp.',
        distractorNotes:
          'Break down (hỏng hóc), turn up (xuất hiện) và carry on (tiếp tục) không khớp ngữ nghĩa tối ưu hóa mạng lưới giao thông.',
      },
      {
        number: 3,
        grammarFocus: 'Đảo ngữ Câu điều kiện',
        difficulty: 'Vận dụng cao',
        options: ['Were', 'Had', 'Did', 'Should'],
        correctIndex: 3,
        explanation:
          'Đảo ngữ điều kiện loại 1 dùng "Should + S + V_bare (encounter), S + will + V" để diễn tả tình huống có thể xảy ra ở hiện tại/tương lai.',
        distractorNotes:
          'Were trong đảo ngữ loại 2 đòi hỏi "to encounter"; Had (loại 3) cần V3/ed "encountered"; Did không dùng để đảo ngữ câu điều kiện.',
      },
      {
        number: 4,
        grammarFocus: 'Từ hạn định (other / another)',
        difficulty: 'Thông hiểu',
        options: ['another', 'other', 'the others', 'others'],
        correctIndex: 1,
        explanation:
          'Trước cụm danh từ đếm được số nhiều "municipal feeder buses", dùng từ hạn định "other".',
        distractorNotes:
          'Another chỉ đi với danh từ đếm được số ít; others và the others là đại từ đứng độc lập, không đứng trước danh từ.',
      },
      {
        number: 5,
        grammarFocus: 'Mệnh đề quan hệ',
        difficulty: 'Vận dụng',
        options: ['where', 'which', 'that', 'whom'],
        correctIndex: 0,
        explanation:
          'Mệnh đề phía sau ("real-time arrival screens ... have been installed") đã đầy đủ cấu trúc bị động nên cần trạng từ quan hệ chỉ nơi chốn "where" (= in which).',
        distractorNotes:
          'Which và that là đại từ quan hệ không thể thay trạng ngữ chỉ nơi chốn nếu thiếu giới từ (hơn nữa that không đứng sau dấu phẩy); whom chỉ người.',
      },
      {
        number: 6,
        grammarFocus: 'Từ nối nâng cao',
        difficulty: 'Vận dụng',
        options: ['Regardless of', 'In light of', 'As opposed to', 'In spite of'],
        correctIndex: 1,
        explanation:
          'Cụm giới từ "In light of + N" (xét đến, căn cứ vào) diễn tả nguyên nhân/cơ sở cho lời khuyên nạp tiền vé trước.',
        distractorNotes:
          'Regardless of (bất kể), As opposed to (trái với) và In spite of (mặc dù) đều mang sắc thái tương phản/nhượng bộ, ngược logic của câu.',
      },
    ],
    vocab: [
      {
        match: 'commuters',
        lemma: 'commuter',
        pos: 'n',
        ipa: '/kəˈmjuː.tər/',
        meaning: 'người đi làm/đi học hằng ngày bằng phương tiện giao thông',
        note: 'daily commuters',
      },
      {
        match: 'congestion',
        lemma: 'congestion',
        pos: 'n',
        ipa: '/kənˈdʒes.tʃən/',
        meaning: 'tình trạng tắc nghẽn giao thông',
        note: 'ease peak-hour congestion',
      },
      {
        match: 'kiosks',
        lemma: 'kiosk',
        pos: 'n',
        ipa: '/ˈkiː.ɒsk/',
        meaning: 'quầy vé hoặc ki-ốt tự phục vụ',
        note: 'ticket / station kiosks',
      },
      {
        match: 'concession',
        lemma: 'concession',
        pos: 'n',
        ipa: '/kənˈseʃ.ən/',
        meaning: 'vé ưu đãi, mức giảm giá cho đối tượng đặc thù',
        note: 'student concession pass',
      },
      {
        match: 'interchange',
        lemma: 'interchange',
        pos: 'n',
        ipa: '/ˈɪn.tə.tʃeɪndʒ/',
        meaning: 'trạm trung chuyển giao thông',
        note: 'primary transit interchange',
      },
      {
        match: 'projected',
        lemma: 'projected',
        pos: 'adj',
        ipa: '/prəˈdʒek.tɪd/',
        meaning: 'được dự báo, ước tính trước',
        note: 'projected crowds / demand',
      },
    ],
  },
  {
    id: 'cloze-04',
    order: 4,
    title: 'Hội thảo Sức khỏe Tinh thần & Giải độc Số',
    genre: 'Leaflet',
    theme: 'Sức khỏe',
    headline: 'RECLAIM YOUR FOCUS: YOUTH DIGITAL DETOX',
    passage:
      'Constant notification alerts and endless late-night scrolling can quietly erode both academic concentration and emotional [[resilience]]. This Saturday, the Youth Wellness Center invites teenagers and parents to ___(1)___ focused on healthier screen boundaries and restorative daily habits. Recent school surveys indicate that the number of adolescents reporting chronic sleep [[deprivation]] ___(2)___ sharply over the past three years.\n\nDuring interactive small-group sessions, participants will practice ___(3)___ [[compulsive]] phone checks with intentional breathing and journaling routines. Clinical psychologists on our expert panel strongly recommend that every student ___(4)___ a strict device-free curfew at least forty minutes before bedtime.\n\nBy reclaiming quiet evenings away from [[curated]] social feeds, young people often feel remarkably ___(5)___ and better prepared for demanding exam schedules. The event is hosted in collaboration with local counselors ___(6)___ ongoing research highlights the link between digital [[fatigue]] and teen [[anxiety]]. Admission is free, and printed wellness toolkits will be distributed at check-in.',
    recommendedMinutes: 8,
    questions: [
      {
        number: 1,
        grammarFocus: 'Trật tự tính từ & Cụm danh từ',
        difficulty: 'Thông hiểu',
        options: [
          'a practical refreshingly mindfulness workshop',
          'a mindfulness refreshingly practical workshop',
          'a workshop refreshingly practical mindfulness',
          'a refreshingly practical mindfulness workshop',
        ],
        correctIndex: 3,
        explanation:
          'Trật tự chuẩn là Mạo từ (a) + Trạng từ (refreshingly) + Tính từ (practical) + Danh từ phụ (mindfulness) + Danh từ chính (workshop).',
        distractorNotes:
          'A đặt trạng từ sau tính từ; B đưa danh từ phụ mindfulness ra trước cụm trạng-tính từ; C đưa danh từ chính workshop lên đầu cụm.',
      },
      {
        number: 2,
        grammarFocus: 'Hòa hợp chủ - vị (The number of)',
        difficulty: 'Vận dụng',
        options: ['have risen', 'are rising', 'has risen', 'were rising'],
        correctIndex: 2,
        explanation:
          'Cấu trúc "The number of + N_số nhiều" luôn chia động từ số ít; kết hợp dấu hiệu "over the past three years" nên chia hiện tại hoàn thành "has risen".',
        distractorNotes:
          'Các phương án A, B và D đều chia động từ số nhiều theo danh từ gần nhất "adolescents", mắc bẫy hòa hợp chủ-vị kinh điển.',
      },
      {
        number: 3,
        grammarFocus: 'Danh động từ & Nguyên mẫu',
        difficulty: 'Thông hiểu',
        options: ['replacing', 'to replace', 'replace', 'replaced'],
        correctIndex: 0,
        explanation:
          'Động từ "practice" luôn theo sau bởi danh động từ V-ing ("practice replacing sth with sth").',
        distractorNotes:
          'To replace, replace và replaced đều sai dạng thức bắt buộc sau động từ practice.',
      },
      {
        number: 4,
        grammarFocus: 'Thức giả định (Subjunctive)',
        difficulty: 'Vận dụng cao',
        options: ['establishes', 'established', 'establishing', 'establish'],
        correctIndex: 3,
        explanation:
          'Sau cấu trúc kiến nghị "recommend that + S + (should) + V_bare", động từ luôn giữ nguyên mẫu không chia (establish) dù chủ ngữ "every student" là số ít.',
        distractorNotes:
          'Establishes là bẫy chia thì hiện tại đơn số ít rất hay gặp; established và establishing sai cấu trúc thức giả định.',
      },
      {
        number: 5,
        grammarFocus: 'Từ loại (Linking Verb)',
        difficulty: 'Thông hiểu',
        options: ['energy', 'energized', 'energetically', 'energize'],
        correctIndex: 1,
        explanation:
          'Sau động từ liên kết "feel" và trạng từ mức độ "remarkably", cần một tính từ (energized: tràn đầy năng lượng) để mô tả trạng thái chủ ngữ.',
        distractorNotes:
          'Energy là danh từ; energetically là trạng từ (không đứng làm bổ ngữ sau feel); energize là động từ.',
      },
      {
        number: 6,
        grammarFocus: 'Mệnh đề quan hệ',
        difficulty: 'Vận dụng',
        options: ['who', 'whom', 'whose', 'which'],
        correctIndex: 2,
        explanation:
          'Ngay sau chỗ trống là cụm danh từ "ongoing research" thuộc sở hữu của "local counselors", vì vậy phải dùng đại từ quan hệ sở hữu "whose".',
        distractorNotes:
          'Who, whom và which không thể đứng trực tiếp trước danh từ để biểu thị quan hệ sở hữu.',
      },
    ],
    vocab: [
      {
        match: 'resilience',
        lemma: 'resilience',
        pos: 'n',
        ipa: '/rɪˈzɪl.jəns/',
        meaning: 'khả năng phục hồi, sức bền tâm lý',
        note: 'emotional resilience',
      },
      {
        match: 'deprivation',
        lemma: 'deprivation',
        pos: 'n',
        ipa: '/ˌdep.rɪˈveɪ.ʃən/',
        meaning: 'sự thiếu hụt kéo dài',
        note: 'chronic sleep deprivation',
      },
      {
        match: 'compulsive',
        lemma: 'compulsive',
        pos: 'adj',
        ipa: '/kəmˈpʌl.sɪv/',
        meaning: 'mang tính thôi thúc khó kiểm soát',
        note: 'compulsive phone checks',
      },
      {
        match: 'curated',
        lemma: 'curated',
        pos: 'adj',
        ipa: '/kjʊəˈreɪ.tɪd/',
        meaning: 'được chọn lọc và dàn dựng kỹ',
        note: 'curated social feeds',
      },
      {
        match: 'fatigue',
        lemma: 'fatigue',
        pos: 'n',
        ipa: '/fəˈtiːɡ/',
        meaning: 'sự mệt mỏi kiệt sức',
        note: 'digital / mental fatigue',
      },
      {
        match: 'anxiety',
        lemma: 'anxiety',
        pos: 'n',
        ipa: '/æŋˈzaɪ.ə.ti/',
        meaning: 'chứng lo âu, bất an',
        note: 'teen anxiety',
      },
    ],
  },
  {
    id: 'cloze-05',
    order: 5,
    title: 'Du lịch Sinh thái Làng nghề Gốm Cổ truyền',
    genre: 'Advertisement',
    theme: 'Văn hóa',
    headline: 'DISCOVER LIVING HERITAGE: RED RIVER CRAFT TOUR',
    passage:
      'Escape the rush of the capital and spend an unforgettable weekend along the historic banks of the Red River. ___(1)___ in the fourteenth century by master [[kiln]] builders, our partner pottery village has preserved hand-thrown ceramic traditions for over six centuries. Every glaze pattern on display ___(2)___ exclusively from locally sourced clay and natural wood ash, reflecting generations of [[artisan]] mastery.\n\nOur small-group eco-tours are carefully structured to be ___(3)___ to genuine cultural exchange rather than hurried souvenir shopping. Guests travel in electric shuttle vans and stay at family-run homestays, ensuring that ___(4)___ environmental disruption occurs even during peak festival seasons.\n\nDuring the Sunday morning studio session, elderly potters will ___(5)___ centuries-old wheel-shaping techniques as visitors mold their own [[stoneware]] bowls. All tour revenues directly support youth [[apprenticeships]], enabling rural workshops to avoid ___(6)___ invaluable [[intangible]] heritage to rapid [[urbanization]].',
    recommendedMinutes: 8,
    questions: [
      {
        number: 1,
        grammarFocus: 'Phân từ đầu câu (Rút gọn MĐ)',
        difficulty: 'Vận dụng',
        options: ['Founded', 'Founding', 'Having founded', 'To found'],
        correctIndex: 0,
        explanation:
          'Chủ ngữ "our partner pottery village" chịu tác động của ngoại động từ "found" (được thành lập vào thế kỷ 14) nên rút gọn mệnh đề bị động đầu câu bằng V-ed (Founded).',
        distractorNotes:
          'Founding và Having founded mang nghĩa chủ động (làng tự thành lập ai đó); To found chỉ mục đích, không khớp dấu hiệu thời gian quá khứ "in the fourteenth century".',
      },
      {
        number: 2,
        grammarFocus: 'Thì & Câu bị động',
        difficulty: 'Thông hiểu',
        options: ['crafts', 'crafted', 'has crafted', 'is crafted'],
        correctIndex: 3,
        explanation:
          'Diễn tả quy trình sản xuất truyền thống luôn đúng ở hiện tại với chủ ngữ chỉ vật ("Every glaze pattern") chịu tác động nên dùng bị động hiện tại đơn "is crafted".',
        distractorNotes:
          'Crafts, crafted và has crafted đều ở thể chủ động, không phù hợp với chủ ngữ chỉ vật "Every glaze pattern".',
      },
      {
        number: 3,
        grammarFocus: 'Collocations & Giới từ trọng tâm',
        difficulty: 'Vận dụng cao',
        options: ['accustomed', 'vulnerable', 'conducive', 'prone'],
        correctIndex: 2,
        explanation:
          'Tính từ "conducive to sth" (tạo điều kiện thuận lợi cho điều gì) khớp hoàn toàn với mục đích thúc đẩy giao lưu văn hóa thực chất.',
        distractorNotes:
          'Accustomed to (quen với), vulnerable to (dễ bị tổn thương trước) và prone to (dễ mắc phải điều tiêu cực) đều sai sắc thái nghĩa.',
      },
      {
        number: 4,
        grammarFocus: 'Từ hạn định & Lượng từ',
        difficulty: 'Thông hiểu',
        options: ['few', 'little', 'many', 'several'],
        correctIndex: 1,
        explanation:
          'Danh từ "environmental disruption" ở đây là danh từ không đếm được (chia động từ số ít occurs) nên chỉ đi với "little" (hầu như không có).',
        distractorNotes:
          'Few, many và several đều bắt buộc đi với danh từ đếm được số nhiều.',
      },
      {
        number: 5,
        grammarFocus: 'Phrasal Verbs',
        difficulty: 'Thông hiểu',
        options: ['turn down', 'break into', 'take over', 'pass down'],
        correctIndex: 3,
        explanation:
          'Cụm động từ "pass down" (truyền lại kỹ năng/di sản qua các thế hệ) khớp với bối cảnh nghệ nhân cao tuổi truyền nghề gốm.',
        distractorNotes:
          'Turn down (từ chối), break into (đột nhập) và take over (tiếp quản) đều sai nghĩa hoàn toàn.',
      },
      {
        number: 6,
        grammarFocus: 'Danh động từ & Nguyên mẫu',
        difficulty: 'Thông hiểu',
        options: ['losing', 'to lose', 'lose', 'lost'],
        correctIndex: 0,
        explanation:
          'Động từ "avoid" bắt buộc đi kèm danh động từ V-ing ("avoid losing").',
        distractorNotes:
          'To lose, lose và lost đều vi phạm cấu trúc động từ cố định của avoid.',
      },
    ],
    vocab: [
      {
        match: 'kiln',
        lemma: 'kiln',
        pos: 'n',
        ipa: '/kɪln/',
        meaning: 'lò nung gốm hoặc gạch',
        note: 'pottery kiln',
      },
      {
        match: 'artisan',
        lemma: 'artisan',
        pos: 'n',
        ipa: '/ˌɑː.tɪˈzæn/',
        meaning: 'nghệ nhân thủ công lành nghề',
        note: 'artisan mastery / craft',
      },
      {
        match: 'stoneware',
        lemma: 'stoneware',
        pos: 'n',
        ipa: '/ˈstəʊn.weər/',
        meaning: 'đồ gốm sành nung ở nhiệt độ cao',
        note: 'hand-thrown stoneware',
      },
      {
        match: 'apprenticeships',
        lemma: 'apprenticeship',
        pos: 'n',
        ipa: '/əˈpren.tɪs.ʃɪp/',
        meaning: 'chương trình học nghề thực hành',
        note: 'youth apprenticeships',
      },
      {
        match: 'intangible',
        lemma: 'intangible',
        pos: 'adj',
        ipa: '/ɪnˈtæn.dʒə.bəl/',
        meaning: 'phi vật thể',
        note: 'intangible cultural heritage',
      },
      {
        match: 'urbanization',
        lemma: 'urbanization',
        pos: 'n',
        ipa: '/ˌɜː.bə.naɪˈzeɪ.ʃən/',
        meaning: 'quá trình đô thị hóa',
        note: 'rapid urbanization',
      },
    ],
  },
  {
    id: 'cloze-06',
    order: 6,
    title: 'Thể lệ Ngày hội Khoa học & Robotics Toàn quốc',
    genre: 'Public Notice',
    theme: 'Giáo dục',
    headline: 'NATIONAL YOUTH SCIENCE & ROBOTICS FAIR',
    passage:
      'The Ministry of Education hereby announces the official regulations for the 2026 National Youth Science and Robotics Fair, scheduled for August 12 to 14 in Da Nang. High school teams nationwide are invited to submit [[autonomous]] hardware designs addressing practical environmental or public-health challenges. All finalists must refrain from ___(1)___ pre-assembled commercial kits into their competition robots, as originality accounts for forty percent of the total score.\n\nStrict compliance with safety protocols is [[mandatory]] during live arena trials. Neither the team captain nor the supervising mentors ___(2)___ to enter the testing zone once the autonomous countdown begins. Technical judges will inspect every battery pack and wireless controller ___(3)___ before granting [[clearance]] for the opening round. ___(4)___ open-source [[citation]] rules, its project would face immediate [[disqualification]] by the ethics board.\n\nSchools ___(5)___ to request travel [[stipends]] must upload verified registration forms before June 30. Official blueprints will be archived publicly after the awards ceremony, ___(6)___ without exposing confidential source code developed by student finalists.',
    recommendedMinutes: 8,
    questions: [
      {
        number: 1,
        grammarFocus: 'Danh động từ & Giới từ',
        difficulty: 'Thông hiểu',
        options: ['incorporate', 'to incorporate', 'incorporating', 'incorporated'],
        correctIndex: 2,
        explanation:
          'Sau cụm động từ kèm giới từ "refrain from" (tránh, không làm gì), động từ phải chia dạng danh động từ V-ing (incorporating).',
        distractorNotes:
          'Incorporate, to incorporate và incorporated đều không thể đứng làm tân ngữ trực tiếp sau giới từ from.',
      },
      {
        number: 2,
        grammarFocus: 'Liên từ tương quan & Hòa hợp chủ - vị',
        difficulty: 'Vận dụng',
        options: ['is permitted', 'are permitted', 'permits', 'have permitted'],
        correctIndex: 1,
        explanation:
          'Với "Neither A nor B", động từ hòa hợp theo chủ ngữ đứng gần hơn là "the supervising mentors" (số nhiều) và mang nghĩa bị động ("được phép vào khu thử nghiệm") -> "are permitted".',
        distractorNotes:
          'A chia số ít theo "the team captain"; C và D chia thể chủ động, sai nghĩa vì đội trưởng và cố vấn không tự cấp phép.',
      },
      {
        number: 3,
        grammarFocus: 'Từ loại (Word Form)',
        difficulty: 'Thông hiểu',
        options: ['thoroughly', 'thorough', 'thoroughness', 'thoroughgoing'],
        correctIndex: 0,
        explanation:
          'Cần trạng từ (thoroughly: một cách kỹ lưỡng) đứng cuối cụm động từ + tân ngữ để bổ nghĩa cho động từ "inspect".',
        distractorNotes:
          'Thorough và thoroughgoing là tính từ; thoroughness là danh từ, không dùng để bổ nghĩa trực tiếp cho động từ inspect.',
      },
      {
        number: 4,
        grammarFocus: 'Đảo ngữ Câu điều kiện loại 2',
        difficulty: 'Vận dụng cao',
        options: [
          'Should a team violate',
          'Had a team violated',
          'If a team violates',
          'Were a team to violate',
        ],
        correctIndex: 3,
        explanation:
          'Mệnh đề chính dùng "would face" (điều kiện loại 2) nên mệnh đề điều kiện đảo ngữ phải dùng cấu trúc "Were + S + to V" (Were a team to violate).',
        distractorNotes:
          'Should... và If... violates thuộc điều kiện loại 1 (mệnh đề chính dùng will); Had... violated thuộc loại 3 (mệnh đề chính dùng would have faced).',
      },
      {
        number: 5,
        grammarFocus: 'Rút gọn MĐQH (Phân từ)',
        difficulty: 'Vận dụng',
        options: ['wished', 'wish', 'wishing', 'are wishing'],
        correctIndex: 2,
        explanation:
          'Rút gọn mệnh đề quan hệ chủ động ("Schools which wish to request...") bằng hiện tại phân từ V-ing (wishing).',
        distractorNotes:
          'Wished mang nghĩa bị động; wish và are wishing tạo hai động từ chính trong cùng một mệnh đề với "must upload".',
      },
      {
        number: 6,
        grammarFocus: 'Từ nối nâng cao',
        difficulty: 'Vận dụng cao',
        options: ['whereas', 'albeit', 'therefore', 'otherwise'],
        correctIndex: 1,
        explanation:
          'Liên từ "albeit" (mặc dù) có thể đi trực tiếp với cụm giới từ không có động từ chia thì ("albeit without exposing...") để nêu điều kiện hạn chế.',
        distractorNotes:
          'Whereas cần một mệnh đề đầy đủ; therefore (do đó) và otherwise (nếu không thì) sai cả quan hệ nghĩa lẫn cấu trúc trước cụm "without exposing".',
      },
    ],
    vocab: [
      {
        match: 'autonomous',
        lemma: 'autonomous',
        pos: 'adj',
        ipa: '/ɔːˈtɒn.ə.məs/',
        meaning: 'tự hành, tự động vận hành',
        note: 'autonomous robotics / hardware',
      },
      {
        match: 'mandatory',
        lemma: 'mandatory',
        pos: 'adj',
        ipa: '/ˈmæn.də.tər.i/',
        meaning: 'bắt buộc theo quy định',
        note: 'mandatory compliance',
      },
      {
        match: 'clearance',
        lemma: 'clearance',
        pos: 'n',
        ipa: '/ˈklɪə.rəns/',
        meaning: 'giấy phép thông qua, sự chấp thuận kỹ thuật',
        note: 'grant safety clearance',
      },
      {
        match: 'citation',
        lemma: 'citation',
        pos: 'n',
        ipa: '/saɪˈteɪ.ʃən/',
        meaning: 'trích dẫn nguồn hợp lệ',
        note: 'open-source citation rules',
      },
      {
        match: 'disqualification',
        lemma: 'disqualification',
        pos: 'n',
        ipa: '/dɪsˌkwɒl.ɪ.fɪˈkeɪ.ʃən/',
        meaning: 'việc bị loại khỏi cuộc thi',
        note: 'face immediate disqualification',
      },
      {
        match: 'stipends',
        lemma: 'stipend',
        pos: 'n',
        ipa: '/ˈstaɪ.pend/',
        meaning: 'khoản trợ cấp định mức',
        note: 'travel stipends',
      },
    ],
  },
  {
    id: 'cloze-07',
    order: 7,
    title: 'Tình nguyện Phục hồi Rừng ngập mặn Ven biển',
    genre: 'Leaflet',
    theme: 'Môi trường',
    headline: 'PROTECT OUR COAST: MANGROVE RESTORATION DRIVE',
    passage:
      'Across low-lying coastal provinces, rising tides and intensifying tropical storms have left rural fishing villages increasingly ___(1)___ to severe shoreline [[erosion]] and saltwater intrusion. Fortunately, healthy [[mangrove]] forests act as ___(2)___ capable of absorbing up to seventy percent of incoming wave energy while sheltering fragile nursery habitats.\n\nOver the past five years, our Coastal Conservation Network has coordinated monthly weekend planting drives ___(3)___ university students work alongside local aquaculture farmers and marine biologists. Since the initiative launched in 2021, more than 40,000 salt-tolerant [[saplings]] ___(4)___ along twelve kilometers of tidal [[mudflats]] across three coastal districts.\n\n___(5)___ these degraded [[estuaries]] can coastal communities safeguard both marine [[biodiversity]] and family livelihoods for future generations. Sign up before Friday to join our next Saturday field expedition, receive protective planting boots and refreshments, and help us ___(6)___ quarterly survival surveys across the southern river delta.',
    recommendedMinutes: 8,
    questions: [
      {
        number: 1,
        grammarFocus: 'Collocations & Giới từ trọng tâm',
        difficulty: 'Thông hiểu',
        options: ['capable', 'vulnerable', 'eligible', 'accustomed'],
        correctIndex: 1,
        explanation:
          'Cấu trúc "vulnerable to sth" (dễ bị tổn thương trước điều gì) kết hợp chính xác với mối nguy hại "severe shoreline erosion".',
        distractorNotes:
          'Capable đi với giới từ of; eligible đi với giới từ for; accustomed to (quen với) không diễn tả nguy cơ thiệt hại do xói lở.',
      },
      {
        number: 2,
        grammarFocus: 'Trật tự tính từ & Cụm danh từ',
        difficulty: 'Vận dụng',
        options: [
          'a remarkably resilient natural barrier',
          'a natural remarkably resilient barrier',
          'a resilient natural remarkably barrier',
          'a barrier remarkably resilient natural',
        ],
        correctIndex: 0,
        explanation:
          'Trật tự chuẩn: Mạo từ (a) + Trạng từ (remarkably) + Tính từ phẩm chất (resilient) + Tính từ phân loại (natural) + Danh từ chính (barrier).',
        distractorNotes:
          'B đặt tính từ phân loại natural trước trạng-tính từ nhận định; C đặt trạng từ remarkably sai vị trí sau tính từ; D đảo danh từ chính lên đầu.',
      },
      {
        number: 3,
        grammarFocus: 'Mệnh đề quan hệ (Giới từ + which)',
        difficulty: 'Vận dụng',
        options: ['in that', 'which', 'what', 'in which'],
        correctIndex: 3,
        explanation:
          'Mệnh đề phía sau ("university students work alongside local aquaculture farmers") đã đủ thành phần nên cần cụm "in which" (= where) thay cho "in these weekend planting drives".',
        distractorNotes:
          'In that là liên từ chỉ nguyên nhân (bởi vì), không thay cho danh từ đứng trước; which thiếu giới từ in; what không đi sau danh từ tiền ngữ drives.',
      },
      {
        number: 4,
        grammarFocus: 'Thì & Câu bị động',
        difficulty: 'Thông hiểu',
        options: [
          'were planted',
          'have planted',
          'have been planted',
          'are planting',
        ],
        correctIndex: 2,
        explanation:
          'Mệnh đề thời gian "Since the initiative launched in 2021" đòi hỏi thì hiện tại hoàn thành; chủ ngữ "saplings" (cây non) chịu tác động nên dùng bị động "have been planted".',
        distractorNotes:
          'Were planted sai thì so với "Since..."; have planted và are planting chia thể chủ động, sai nghĩa.',
      },
      {
        number: 5,
        grammarFocus: 'Đảo ngữ với Only by',
        difficulty: 'Vận dụng cao',
        options: [
          'Only by restoring',
          'By only restoring',
          'Only restoring',
          'Not only restoring',
        ],
        correctIndex: 0,
        explanation:
          'Cụm "Only by + V-ing" (chỉ bằng cách...) đặt ở đầu câu kích hoạt đảo ngữ ở mệnh đề chính ("can coastal communities safeguard").',
        distractorNotes:
          'By only restoring sai vị trí trạng từ only; Only restoring thiếu giới từ phương tiện by; Not only không phù hợp vì câu không có vế "but also".',
      },
      {
        number: 6,
        grammarFocus: 'Phrasal Verbs',
        difficulty: 'Thông hiểu',
        options: ['break out', 'give away', 'carry out', 'turn off'],
        correctIndex: 2,
        explanation:
          'Cụm động từ "carry out" (tiến hành, thực hiện) đi chuẩn với các danh từ nghiên cứu/khảo sát ("carry out surveys").',
        distractorNotes:
          'Break out (bùng phát), give away (cho đi/tiết lộ) và turn off (tắt) không kết hợp với "surveys".',
      },
    ],
    vocab: [
      {
        match: 'erosion',
        lemma: 'erosion',
        pos: 'n',
        ipa: '/ɪˈrəʊ.ʒən/',
        meaning: 'sự xói mòn, sạt lở bờ biển',
        note: 'shoreline / coastal erosion',
      },
      {
        match: 'mangrove',
        lemma: 'mangrove',
        pos: 'n',
        ipa: '/ˈmæŋ.ɡrəʊv/',
        meaning: 'cây đước, rừng ngập mặn',
        note: 'mangrove forests',
      },
      {
        match: 'saplings',
        lemma: 'sapling',
        pos: 'n',
        ipa: '/ˈsæp.lɪŋ/',
        meaning: 'cây non mới trồng',
        note: 'salt-tolerant saplings',
      },
      {
        match: 'mudflats',
        lemma: 'mudflat',
        pos: 'n',
        ipa: '/ˈmʌd.flæt/',
        meaning: 'bãi bồi bùn ven biển theo thủy triều',
        note: 'tidal mudflats',
      },
      {
        match: 'estuaries',
        lemma: 'estuary',
        pos: 'n',
        ipa: '/ˈes.tʃu.ə.ri/',
        meaning: 'cửa sông nơi giao thoa nước ngọt và biển',
        note: 'degraded estuaries',
      },
      {
        match: 'biodiversity',
        lemma: 'biodiversity',
        pos: 'n',
        ipa: '/ˌbaɪ.əʊ.daɪˈvɜː.sə.ti/',
        meaning: 'đa dạng sinh học',
        note: 'marine biodiversity',
      },
    ],
  },
  {
    id: 'cloze-08',
    order: 8,
    title: 'Diễn đàn Thực tập & Hướng nghiệp Thế hệ Mới',
    genre: 'Advertisement',
    theme: 'Nghề nghiệp',
    headline: 'LAUNCH YOUR CAREER: ANNUAL INTERNSHIP FORUM',
    passage:
      'Stepping from university lecture halls into a fast-evolving job market can feel [[daunting]] without practical mentorship. This October, the National Career Alliance hosts its Annual Internship Forum, where undergraduates across all majors are ___(1)___ for paid summer [[placements]] at over sixty leading enterprises. Every attendee will have the chance to speak directly with HR directors about ___(2)___ workplace [[adaptability]] and cross-functional collaboration.\n\nMany hiring managers now prioritize hands-on [[portfolios]] over exam scores alone, ___(3)___ explains why our forum features live resume clinics and mock technical interviews. Career coaches will show candidates how to present their academic projects ___(4)___ during ten-minute speed-networking rounds.\n\nBy the time the two-day expo concludes on Sunday afternoon, more than 1,500 one-on-one [[screening]] interviews ___(5)___ across four themed [[pavilions]]. Registration is completely free for full-time students, ___(6)___ they upload an updated CV through the official portal before September 25.',
    recommendedMinutes: 8,
    questions: [
      {
        number: 1,
        grammarFocus: 'Collocations & Giới từ trọng tâm',
        difficulty: 'Thông hiểu',
        options: ['capable', 'familiar', 'aware', 'eligible'],
        correctIndex: 3,
        explanation:
          'Tính từ "eligible for sth" (đủ điều kiện nhận/tham gia cái gì) kết hợp duy nhất với giới từ "for" trong 4 lựa chọn.',
        distractorNotes:
          'Capable và aware đi với giới từ of; familiar đi với giới từ with, không đi với for.',
      },
      {
        number: 2,
        grammarFocus: 'Mạo từ (Ø / the)',
        difficulty: 'Thông hiểu',
        options: ['a', 'Ø', 'an', 'the'],
        correctIndex: 1,
        explanation:
          'Cụm danh từ trừu tượng không đếm được "workplace adaptability and cross-functional collaboration" được dùng theo nghĩa khái quát chung nên dùng không mạo từ (Ø).',
        distractorNotes:
          'A và an không dùng trước danh từ không đếm được; the chỉ dùng khi khái niệm bị giới hạn xác định bởi cụm bổ ngữ phía sau.',
      },
      {
        number: 3,
        grammarFocus: 'Mệnh đề quan hệ thay cả mệnh đề',
        difficulty: 'Vận dụng',
        options: ['that', 'what', 'which', 'whom'],
        correctIndex: 2,
        explanation:
          'Sau dấu phẩy, dùng đại từ quan hệ "which" để thay thế cho toàn bộ mệnh đề đứng trước ("việc nhiều nhà tuyển dụng ưu tiên hồ sơ thực tế... điều này lý giải vì sao...").',
        distractorNotes:
          'That không bao giờ đứng sau dấu phẩy trong mệnh đề quan hệ không xác định; what không thay cho mệnh đề trước sau dấu phẩy; whom chỉ người.',
      },
      {
        number: 4,
        grammarFocus: 'Từ loại (Word Form)',
        difficulty: 'Thông hiểu',
        options: ['persuasively', 'persuasive', 'persuasion', 'persuade'],
        correctIndex: 0,
        explanation:
          'Cần trạng từ (persuasively: một cách thuyết phục) bổ nghĩa cho động từ "present" (trình bày dự án học thuật một cách thuyết phục).',
        distractorNotes:
          'Persuasive là tính từ; persuasion là danh từ; persuade là động từ nguyên mẫu, đều không bổ nghĩa cho động từ present.',
      },
      {
        number: 5,
        grammarFocus: 'Hòa hợp thì & Bị động (Tương lai hoàn thành)',
        difficulty: 'Vận dụng cao',
        options: [
          'will conduct',
          'will have been conducted',
          'have been conducted',
          'were conducted',
        ],
        correctIndex: 1,
        explanation:
          'Cấu trúc "By the time + S + V_hiện tại đơn (concludes), S + will have + V3/ed" kết hợp nghĩa bị động của chủ ngữ "interviews" tạo thành "will have been conducted".',
        distractorNotes:
          'Will conduct là tương lai đơn chủ động; have been conducted (hiện tại hoàn thành) và were conducted (quá khứ đơn) sai hòa hợp thì tương lai.',
      },
      {
        number: 6,
        grammarFocus: 'Từ nối nâng cao',
        difficulty: 'Vận dụng',
        options: ['notwithstanding', 'whereas', 'otherwise', 'provided that'],
        correctIndex: 3,
        explanation:
          'Liên từ điều kiện "provided that" (miễn là, với điều kiện là) nối chính xác điều kiện tải CV trước ngày 25/9 để được miễn phí.',
        distractorNotes:
          'Notwithstanding đi với cụm danh từ (bất chấp); whereas mang nghĩa tương phản; otherwise mang nghĩa "nếu không thì", sai logic điều kiện.',
      },
    ],
    vocab: [
      {
        match: 'daunting',
        lemma: 'daunting',
        pos: 'adj',
        ipa: '/ˈdɔːn.tɪŋ/',
        meaning: 'gây nản chí, đầy thử thách',
        note: 'feel daunting',
      },
      {
        match: 'placements',
        lemma: 'placement',
        pos: 'n',
        ipa: '/ˈpleɪs.mənt/',
        meaning: 'suất thực tập hoặc vị trí công tác ngắn hạn',
        note: 'paid summer placements',
      },
      {
        match: 'adaptability',
        lemma: 'adaptability',
        pos: 'n',
        ipa: '/əˌdæp.təˈbɪl.ə.ti/',
        meaning: 'khả năng thích ứng linh hoạt',
        note: 'workplace adaptability',
      },
      {
        match: 'portfolios',
        lemma: 'portfolio',
        pos: 'n',
        ipa: '/pɔːtˈfəʊ.li.əʊ/',
        meaning: 'hồ sơ năng lực tập hợp sản phẩm thực tế',
        note: 'hands-on portfolios',
      },
      {
        match: 'screening',
        lemma: 'screening',
        pos: 'n',
        ipa: '/ˈskriː.nɪŋ/',
        meaning: 'vòng sàng lọc ứng viên ban đầu',
        note: 'screening interviews',
      },
      {
        match: 'pavilions',
        lemma: 'pavilion',
        pos: 'n',
        ipa: '/pəˈvɪl.jən/',
        meaning: 'khu gian hàng triển lãm chuyên đề',
        note: 'themed exhibition pavilions',
      },
    ],
  },
  {
    id: 'cloze-09',
    order: 9,
    title: 'Báo cáo Nông nghiệp Thông minh Thích ứng Khí hậu',
    genre: 'Short Report',
    theme: 'Khoa học',
    headline: 'CLIMATE-RESILIENT FARMING: DELTA PILOT BRIEF',
    passage:
      '___(1)___ prolonged dry spells and rising [[salinity]] across the Mekong Delta, a twelve-month smart-agriculture pilot has delivered encouraging harvest data across four participating provinces. Automated soil-moisture sensors ___(2)___ across 120 smallholder rice paddies continuously transmit real-time water levels to farmers\' smartphones.\n\nEarly findings confirm that precision [[irrigation]] cuts freshwater consumption by thirty-five percent while keeping grain [[yields]] remarkably stable. However, ___(3)___ major hurdle remains: upfront hardware costs still deter small cooperatives from upgrading without affordable credit. Addressing this barrier, the agricultural institute, together with three provincial banks, ___(4)___ a micro-leasing model allowing growers to pay seasonal installments after each harvest.\n\n___(5)___ timely technical training from local extension officers, many first-time adopters would have struggled to [[calibrate]] the wireless valves accurately. Researchers conclude that scaling these climate-smart tools will play a decisive role in enabling delta communities ___(6)___ intensifying weather [[anomalies]] while steadily lowering [[methane]] emissions.',
    recommendedMinutes: 8,
    questions: [
      {
        number: 1,
        grammarFocus: 'Từ nối nâng cao',
        difficulty: 'Vận dụng',
        options: ['Notwithstanding', 'Although', 'Whereas', 'Because'],
        correctIndex: 0,
        explanation:
          'Phía sau chỗ trống là cụm danh từ ("prolonged dry spells and rising salinity"), không có động từ chia thì, nên dùng giới từ nhượng bộ "Notwithstanding" (= Despite: bất chấp).',
        distractorNotes:
          'Although, Whereas và Because đều là liên từ bắt buộc phải đi với một mệnh đề đầy đủ chủ ngữ và động từ.',
      },
      {
        number: 2,
        grammarFocus: 'Rút gọn MĐQH (Phân từ)',
        difficulty: 'Vận dụng',
        options: ['deploying', 'deploy', 'deployed', 'are deployed'],
        correctIndex: 2,
        explanation:
          'Rút gọn mệnh đề quan hệ mang nghĩa bị động ("which are deployed across 120 smallholder rice paddies") dùng quá khứ phân từ V-ed (deployed).',
        distractorNotes:
          'Deploying mang nghĩa chủ động nhưng thiếu tân ngữ; deploy và are deployed gây thừa động từ chính khi câu đã có động từ "continuously transmit".',
      },
      {
        number: 3,
        grammarFocus: 'Từ hạn định (another / other)',
        difficulty: 'Thông hiểu',
        options: ['other', 'another', 'others', 'the others'],
        correctIndex: 1,
        explanation:
          'Trước danh từ đếm được số ít "major hurdle" (một rào cản lớn khác), bắt buộc dùng "another".',
        distractorNotes:
          'Other đi với danh từ số nhiều hoặc không đếm được; others và the others là đại từ không đứng trước danh từ.',
      },
      {
        number: 4,
        grammarFocus: 'Hòa hợp chủ - vị (Together with)',
        difficulty: 'Vận dụng',
        options: [
          'has introduced',
          'have introduced',
          'are introducing',
          'were introducing',
        ],
        correctIndex: 0,
        explanation:
          'Khi hai danh từ nối nhau bằng "together with", động từ luôn hòa hợp với chủ ngữ thứ nhất ("the agricultural institute" - số ít) nên chọn "has introduced".',
        distractorNotes:
          'B, C và D đều chia động từ số nhiều theo cụm xen giữa "three provincial banks", mắc bẫy hòa hợp chủ-vị.',
      },
      {
        number: 5,
        grammarFocus: 'Đảo ngữ Câu điều kiện loại 3',
        difficulty: 'Vận dụng cao',
        options: [
          'Should it not be for',
          'Were it not for',
          'If it were not for',
          'Had it not been for',
        ],
        correctIndex: 3,
        explanation:
          'Mệnh đề chính dùng "would have struggled" (kết quả giả định trong quá khứ - điều kiện loại 3) nên vế điều kiện đảo ngữ phải dùng "Had it not been for + N".',
        distractorNotes:
          'Were it not for và If it were not for dùng cho điều kiện loại 2 (hiện tại); Should it not be for không tồn tại trong tiếng Anh chuẩn.',
      },
      {
        number: 6,
        grammarFocus: 'Danh động từ & Nguyên mẫu',
        difficulty: 'Thông hiểu',
        options: ['withstanding', 'to withstand', 'withstand', 'withstood'],
        correctIndex: 1,
        explanation:
          'Cấu trúc cố định "enable + O + to V" (giúp ai/cộng đồng có khả năng làm gì) đòi hỏi động từ nguyên mẫu có to (to withstand).',
        distractorNotes:
          'Withstanding, withstand và withstood đều sai dạng động từ sau cấu trúc enable + O.',
      },
    ],
    vocab: [
      {
        match: 'salinity',
        lemma: 'salinity',
        pos: 'n',
        ipa: '/səˈlɪn.ə.ti/',
        meaning: 'độ mặn, tình trạng xâm nhập mặn',
        note: 'rising salinity',
      },
      {
        match: 'irrigation',
        lemma: 'irrigation',
        pos: 'n',
        ipa: '/ˌɪr.ɪˈɡeɪ.ʃən/',
        meaning: 'hệ thống tưới tiêu nông nghiệp',
        note: 'precision irrigation',
      },
      {
        match: 'yields',
        lemma: 'yield',
        pos: 'n',
        ipa: '/jiːld/',
        meaning: 'sản lượng, năng suất mùa vụ',
        note: 'crop / grain yields',
      },
      {
        match: 'calibrate',
        lemma: 'calibrate',
        pos: 'v',
        ipa: '/ˈkæl.ɪ.breɪt/',
        meaning: 'hiệu chỉnh thiết bị cho chính xác',
        note: 'calibrate sensors / valves',
      },
      {
        match: 'anomalies',
        lemma: 'anomaly',
        pos: 'n',
        ipa: '/əˈnɒm.ə.li/',
        meaning: 'hiện tượng bất thường',
        note: 'weather anomalies',
      },
      {
        match: 'methane',
        lemma: 'methane',
        pos: 'n',
        ipa: '/ˈmiː.θeɪn/',
        meaning: 'khí mê-tan (khí nhà kính)',
        note: 'methane emissions',
      },
    ],
  },
  {
    id: 'cloze-10',
    order: 10,
    title: 'Sáng kiến Làn xe đạp & Phố đi bộ An toàn',
    genre: 'Public Notice',
    theme: 'Đô thị',
    headline: 'SAFE STREETS INITIATIVE: DOWNTOWN CYCLING NETWORK',
    passage:
      'In response to growing resident demand for cleaner neighborhoods, the Department of Urban Mobility announces that fourteen kilometers of protected bike lanes ___(1)___ across the historic city center this quarter. Once completed, the network will connect five public parks via ___(2)___ separated from motor traffic by landscaped [[curbs]].\n\nDuring phase-one paving works on Maple Avenue, temporary traffic [[diversions]] will remain in effect from 07:00 to 19:00 daily. Delivery drivers are kindly requested to ___(3)___ revised loading-zone hours so that [[pedestrian]] sidewalks stay clear during school rush periods. Weekend walking plazas will also open around Central Square, ___(4)___ local cafes and street musicians can operate free of [[exhaust]] fumes.\n\nCity engineers have upgraded smart [[crosswalk]] signals to detect slower walkers ___(5)___ and extend green crossing phases whenever needed. To ensure a smooth transition for every road user, it is [[imperative]] that every cyclist ___(6)___ to walkers at marked zebra crossings and activate front lights after dusk.',
    recommendedMinutes: 8,
    questions: [
      {
        number: 1,
        grammarFocus: 'Thì & Câu bị động',
        difficulty: 'Thông hiểu',
        options: [
          'are constructing',
          'constructed',
          'are being constructed',
          'have constructed',
        ],
        correctIndex: 2,
        explanation:
          'Dấu hiệu thời gian đang diễn ra "this quarter" kết hợp chủ ngữ chỉ vật ("fourteen kilometers of protected bike lanes") chịu tác động đòi hỏi bị động hiện tại tiếp diễn "are being constructed".',
        distractorNotes:
          'A, B và D đều chia ở thể chủ động, không phù hợp vì làn xe đạp phải "đang được xây dựng".',
      },
      {
        number: 2,
        grammarFocus: 'Trật tự tính từ & Cụm danh từ',
        difficulty: 'Vận dụng',
        options: [
          'dedicated brightly lit cycling corridors',
          'cycling brightly lit dedicated corridors',
          'brightly lit cycling dedicated corridors',
          'brightly lit dedicated cycling corridors',
        ],
        correctIndex: 3,
        explanation:
          'Trật tự cụm danh từ chuẩn: Tính từ ghép mô tả đặc điểm (brightly lit) + Tính từ phân loại chức năng (dedicated) + Danh từ phụ (cycling) + Danh từ chính (corridors).',
        distractorNotes:
          'A đảo tính từ phân loại dedicated ra trước tính từ mô tả; B và C đặt danh từ phụ cycling sai vị trí trước tính từ.',
      },
      {
        number: 3,
        grammarFocus: 'Phrasal Verbs',
        difficulty: 'Vận dụng',
        options: ['get over', 'abide by', 'fall behind', 'run into'],
        correctIndex: 1,
        explanation:
          'Cụm động từ "abide by" (tuân thủ quy định, khung giờ) khớp chính xác với tân ngữ "revised loading-zone hours".',
        distractorNotes:
          'Get over (vượt qua), fall behind (tụt lại phía sau) và run into (tình cờ gặp/vướng phải) đều không phù hợp nghĩa tuân thủ quy định.',
      },
      {
        number: 4,
        grammarFocus: 'Mệnh đề quan hệ',
        difficulty: 'Thông hiểu',
        options: ['which', 'that', 'where', 'when'],
        correctIndex: 2,
        explanation:
          'Mệnh đề phía sau ("local cafes and street musicians can operate free of exhaust fumes") đã hoàn chỉnh nên cần trạng từ quan hệ chỉ địa điểm "where" thay cho "Central Square".',
        distractorNotes:
          'Which và that là đại từ quan hệ không thể thay trạng ngữ nơi chốn khi thiếu giới từ (và that không đứng sau dấu phẩy); when chỉ thời gian.',
      },
      {
        number: 5,
        grammarFocus: 'Từ loại (Word Form)',
        difficulty: 'Thông hiểu',
        options: ['automatically', 'automatic', 'automation', 'automate'],
        correctIndex: 0,
        explanation:
          'Vị trí sau cụm "detect slower walkers" cần trạng từ (automatically: một cách tự động) bổ nghĩa cho động từ detect.',
        distractorNotes:
          'Automatic là tính từ; automation là danh từ; automate là động từ, không dùng để bổ nghĩa cho động từ detect.',
      },
      {
        number: 6,
        grammarFocus: 'Thức giả định (Subjunctive)',
        difficulty: 'Vận dụng cao',
        options: ['yields', 'yielded', 'yielding', 'yield'],
        correctIndex: 3,
        explanation:
          'Cấu trúc thức giả định "It is imperative that + S + (should) + V_bare" yêu cầu động từ nguyên mẫu không chia (yield: nhường đường), kể cả khi chủ ngữ "every cyclist" ở số ít.',
        distractorNotes:
          'Yields là bẫy chia hiện tại đơn số ít rất phổ biến; yielded và yielding sai cấu trúc thức giả định (đồng thời động từ song song phía sau cũng là nguyên mẫu "activate").',
      },
    ],
    vocab: [
      {
        match: 'curbs',
        lemma: 'curb',
        pos: 'n',
        ipa: '/kɜːb/',
        meaning: 'bó vỉa, gờ phân cách làn đường',
        note: 'landscaped curbs',
      },
      {
        match: 'diversions',
        lemma: 'diversion',
        pos: 'n',
        ipa: '/daɪˈvɜː.ʃən/',
        meaning: 'lộ trình phân luồng giao thông tạm thời',
        note: 'temporary traffic diversions',
      },
      {
        match: 'pedestrian',
        lemma: 'pedestrian',
        pos: 'adj',
        ipa: '/pəˈdes.tri.ən/',
        meaning: 'dành cho người đi bộ',
        note: 'pedestrian sidewalks / zones',
      },
      {
        match: 'exhaust',
        lemma: 'exhaust',
        pos: 'n',
        ipa: '/ɪɡˈzɔːst/',
        meaning: 'khí thải từ động cơ xe',
        note: 'exhaust fumes',
      },
      {
        match: 'crosswalk',
        lemma: 'crosswalk',
        pos: 'n',
        ipa: '/ˈkrɒs.wɔːk/',
        meaning: 'lối sang đường có vạch kẻ cho người đi bộ',
        note: 'smart crosswalk signals',
      },
      {
        match: 'imperative',
        lemma: 'imperative',
        pos: 'adj',
        ipa: '/ɪmˈper.ə.tɪv/',
        meaning: 'cấp thiết, bắt buộc phải thực hiện',
        note: 'it is imperative that S + V_bare',
      },
    ],
  },
];
