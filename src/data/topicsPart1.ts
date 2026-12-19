import type { Topic } from '../types/quiz';

export const topicsPart1: Topic[] = [
  {
    id: 'adj-order',
    order: 1,
    title: 'Trật tự tính từ & ADV + ADJ + N',
    shortTitle: 'ADV + ADJ + N',
    subtitle:
      'Trật tự OSASCOMP, trạng từ bổ nghĩa tính từ trước danh từ và cụm danh từ ghép.',
    accent: 'indigo',
    theory: {
      summary:
        'Khi nhiều từ bổ nghĩa đứng trước danh từ, tiếng Anh đi từ cảm quan (ý kiến) đến đặc tính cố hữu (chất liệu, phân loại) rồi mới tới danh từ chính. Trạng từ bổ nghĩa cho tính từ phải đứng ngay trước tính từ đó.',
      rules: [
        {
          formula: 'OSASCOMP + Noun',
          explanation:
            'Thứ tự chuẩn của tính từ: Opinion (ý kiến) - Size (kích cỡ) - Age (tuổi) - Shape (hình dáng) - Color (màu sắc) - Origin (nguồn gốc) - Material (chất liệu) - Purpose (mục đích).',
          example: 'stunning red Vietnamese silk tapestries',
        },
        {
          formula: 'ADV + ADJ + Noun',
          explanation:
            'Khi một từ chỉ mức độ hoặc cách thức cho tính từ đứng sau, từ đó phải là trạng từ và đặt ngay trước tính từ.',
          example: 'an environmentally friendly packaging solution',
        },
        {
          formula: 'ADJ + [Classifying ADJ / Noun Adjunct + Head Noun]',
          explanation:
            'Tính từ phân loại hoặc danh từ định loại (solar, medical, ceramic) luôn bám sát danh từ chính nhất, không bị tách rời.',
          example: 'a massive new solar power station',
        },
        {
          formula: 'Number-Unit (số ít) + Classifying ADJ + Noun',
          explanation:
            'Tính từ ghép số đếm nối bằng gạch nối luôn giữ danh từ ở dạng số ít và đứng trước tính từ phân loại/nguồn gốc.',
          example: 'a three-day international conference',
        },
        {
          formula: 'ADV + ADJ + Classifying ADJ + Noun',
          explanation:
            'Cụm trạng từ + tính từ đánh giá đứng phía trước, còn tính từ phân loại chuyên ngành đứng ngay sát danh từ chính.',
          example: 'seriously flawed statistical data',
        },
      ],
      traps: [
        {
          trap: 'Chèn tính từ miêu tả vào giữa cụm danh từ ghép cố định (VD: solar massive power station).',
          fix: 'Giữ nguyên khối danh từ ghép (solar power station, renewable energy grid) và đặt tính từ miêu tả ra trước.',
        },
        {
          trap: 'Dùng tính từ thay vì trạng từ khi bổ nghĩa cho tính từ đứng sau (VD: environmental friendly, serious flawed).',
          fix: 'Kiểm tra từ đứng trước bổ nghĩa cho danh từ hay cho tính từ; nếu bổ nghĩa cho tính từ thì bắt buộc dùng ADV.',
        },
        {
          trap: 'Thêm "s" vào danh từ trong tính từ ghép gạch nối (VD: a five-years urban plan).',
          fix: 'Danh từ trong cụm số đếm gạch nối trước danh từ chính luôn ở dạng số ít (a five-year urban plan).',
        },
      ],
    },
    questions: [
      {
        id: 't1-q1',
        topicId: 'adj-order',
        level: 'warmup',
        difficulty: 'Nhận biết',
        theme: 'Văn hóa',
        passage:
          'The museum [[curators]] recently unveiled a collection of ______ bowls from the sixteenth century.',
        options: [
          'antique ceramic delicate',
          'delicate antique ceramic',
          'ceramic delicate antique',
          'delicate ceramic antique',
        ],
        correctIndex: 1,
        explanation:
          'Áp dụng OSASCOMP: delicate (Opinion: tinh xảo) đứng trước antique (Age: cổ), và ceramic (Material: gốm) đứng sát danh từ chính bowls nhất.',
        distractorNotes:
          'A, C và D đảo sai trật tự OSASCOMP khi đẩy chất liệu ceramic hoặc tuổi antique lên trước tính từ ý kiến delicate.',
        vocab: [
          {
            match: 'curators',
            lemma: 'curator',
            pos: 'n',
            ipa: '/kjʊəˈreɪ.tər/',
            meaning: 'người phụ trách bảo tàng / triển lãm',
            note: 'museum curator: giám tuyển bảo tàng',
          },
        ],
      },
      {
        id: 't1-q2',
        topicId: 'adj-order',
        level: 'warmup',
        difficulty: 'Nhận biết',
        theme: 'Môi trường',
        passage:
          'Consumers are increasingly switching to ______ alternatives to [[curb]] plastic waste.',
        options: [
          'friendly environmentally',
          'environmental friendly',
          'environmentally friendly',
          'environment friendliness',
        ],
        correctIndex: 2,
        explanation:
          'Cấu trúc ADV + ADJ + N: trạng từ environmentally bổ nghĩa cho tính từ friendly trước danh từ alternatives.',
        distractorNotes:
          'A sai trật tự ADV sau ADJ; B dùng nhầm tính từ environmental để bổ nghĩa cho tính từ friendly; D là hai danh từ không tạo cụm bổ nghĩa chuẩn.',
        vocab: [
          {
            match: 'curb',
            lemma: 'curb',
            pos: 'v',
            ipa: '/kɜːb/',
            meaning: 'kiềm chế, hạn chế',
            note: 'curb waste / emissions: hạn chế rác thải / khí thải',
          },
        ],
      },
      {
        id: 't1-q3',
        topicId: 'adj-order',
        level: 'warmup',
        difficulty: 'Thông hiểu',
        theme: 'Giáo dục',
        passage:
          'The university will [[host]] ______ on artificial intelligence next month.',
        options: [
          'a three-day international conference',
          'an international three-day conference',
          'a three-days international conference',
          'a conference three-day international',
        ],
        correctIndex: 0,
        explanation:
          'Tính từ ghép chỉ thời lượng three-day (danh từ số ít) đứng trước tính từ phân loại international và danh từ chính conference.',
        distractorNotes:
          'B đặt nguồn gốc/phân loại international trước kích thước/thời lượng three-day; C sai vì thêm s vào day; D đặt danh từ chính lên đầu.',
        vocab: [
          {
            match: 'host',
            lemma: 'host',
            pos: 'v',
            ipa: '/həʊst/',
            meaning: 'đăng cai tổ chức',
            note: 'host a conference / summit: đăng cai hội nghị',
          },
        ],
      },
      {
        id: 't1-q4',
        topicId: 'adj-order',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Môi trường',
        passage:
          'To meet rising electricity demand without burning coal, coastal provinces are investing heavily in [[renewable]] infrastructure. Next quarter, engineers will finish building a ______ along the southern peninsula. Once [[operational]], the facility is expected to supply clean power to over fifty thousand [[households]].',
        options: [
          'solar massive new power station',
          'massive solar new power station',
          'new massive solar power station',
          'massive new solar power station',
        ],
        correctIndex: 3,
        explanation:
          'Theo OSASCOMP: massive (Size) đứng trước new (Age), còn cụm danh từ ghép solar power station được giữ nguyên vẹn ở cuối.',
        distractorNotes:
          'A và B tách rời khối solar power station; C đảo tuổi (new) lên trước kích cỡ (massive).',
        vocab: [
          {
            match: 'renewable',
            lemma: 'renewable',
            pos: 'adj',
            ipa: '/rɪˈnjuː.ə.bəl/',
            meaning: 'có thể tái tạo',
            note: 'renewable energy / infrastructure',
          },
          {
            match: 'operational',
            lemma: 'operational',
            pos: 'adj',
            ipa: '/ˌɒp.ərˈeɪ.ʃən.əl/',
            meaning: 'đi vào hoạt động, vận hành',
            note: 'become operational: bắt đầu vận hành',
          },
          {
            match: 'households',
            lemma: 'household',
            pos: 'n',
            ipa: '/ˈhaʊs.həʊld/',
            meaning: 'hộ gia đình',
          },
        ],
      },
      {
        id: 't1-q5',
        topicId: 'adj-order',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Công nghệ',
        passage:
          'Small enterprises often struggle to defend their networks against [[sophisticated]] phishing attacks. Because hiring full-time specialists exceeds their budgets, many owners look for automated [[safeguards]]. Our lab has just released ______ tailored specifically for retail shops. It monitors suspicious logins in real time and [[notifies]] staff immediately.',
        options: [
          'a remarkable effective security system',
          'a remarkably effective security system',
          'an effective remarkably security system',
          'a security system remarkably effective',
        ],
        correctIndex: 1,
        explanation:
          'Trạng từ remarkably bổ nghĩa cho tính từ effective, đặt ngay trước cụm danh từ ghép security system.',
        distractorNotes:
          'A dùng nhầm tính từ remarkable trước tính từ effective; C đảo trạng từ ra sau tính từ; D sai trật tự danh từ chính trước cụm bổ nghĩa khi có mạo từ a.',
        vocab: [
          {
            match: 'sophisticated',
            lemma: 'sophisticated',
            pos: 'adj',
            ipa: '/səˈfɪs.tɪ.keɪ.tɪd/',
            meaning: 'tinh vi, phức tạp',
          },
          {
            match: 'safeguards',
            lemma: 'safeguard',
            pos: 'n',
            ipa: '/ˈseɪf.ɡɑːd/',
            meaning: 'biện pháp bảo vệ',
          },
          {
            match: 'notifies',
            lemma: 'notify',
            pos: 'v',
            ipa: '/ˈnəʊ.tɪ.faɪ/',
            meaning: 'thông báo chính thức',
            note: 'notify someone of something',
          },
        ],
      },
      {
        id: 't1-q6',
        topicId: 'adj-order',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Văn hóa',
        passage:
          'Every autumn, artisans from northern craft villages gather at the heritage fair to [[showcase]] their finest textiles. Visitors are immediately drawn to the ______ hanging above the main courtyard. Each piece requires weeks of [[meticulous]] weaving and reflects centuries of local [[symbolism]].',
        options: [
          'stunning red Vietnamese silk tapestries',
          'red stunning Vietnamese silk tapestries',
          'stunning Vietnamese red silk tapestries',
          'Vietnamese stunning silk red tapestries',
        ],
        correctIndex: 0,
        explanation:
          'Đúng chuẩn OSASCOMP: stunning (Opinion) - red (Color) - Vietnamese (Origin) - silk (Material) - tapestries (Noun).',
        distractorNotes:
          'B đặt màu sắc trước ý kiến; C đặt nguồn gốc trước màu sắc; D đảo lộn cả nguồn gốc, ý kiến và chất liệu.',
        vocab: [
          {
            match: 'showcase',
            lemma: 'showcase',
            pos: 'v',
            ipa: '/ˈʃəʊ.keɪs/',
            meaning: 'trưng bày, giới thiệu nổi bật',
          },
          {
            match: 'meticulous',
            lemma: 'meticulous',
            pos: 'adj',
            ipa: '/məˈtɪk.jʊ.ləs/',
            meaning: 'tỉ mỉ, cực kỳ cẩn thận',
          },
          {
            match: 'symbolism',
            lemma: 'symbolism',
            pos: 'n',
            ipa: '/ˈsɪm.bəl.ɪ.zəm/',
            meaning: 'tính biểu tượng',
          },
        ],
      },
      {
        id: 't1-q7',
        topicId: 'adj-order',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Sức khỏe',
        passage:
          'Early detection plays a [[decisive]] role in improving survival rates for chronic lung disorders. Unfortunately, rural clinics rarely possess the advanced imaging equipment found in urban hospitals. Researchers have now developed ______ that operates on a standard tablet. Field trials confirm that the device reduces screening times while maintaining [[clinical]] [[reliability]].',
        options: [
          'a high accurate diagnostic tool',
          'a diagnostic highly accurate tool',
          'a highly accurate diagnostic tool',
          'an accurate highly diagnostic tool',
        ],
        correctIndex: 2,
        explanation:
          'Cụm ADV + ADJ (highly accurate) đứng trước tính từ phân loại (diagnostic) và danh từ chính (tool).',
        distractorNotes:
          'A sai vì dùng tính từ high thay cho trạng từ mức độ highly; B tách diagnostic ra trước cụm đánh giá; D đảo trạng từ ra sau tính từ.',
        vocab: [
          {
            match: 'decisive',
            lemma: 'decisive',
            pos: 'adj',
            ipa: '/dɪˈsaɪ.sɪv/',
            meaning: 'mang tính quyết định',
            note: 'play a decisive role in something',
          },
          {
            match: 'clinical',
            lemma: 'clinical',
            pos: 'adj',
            ipa: '/ˈklɪn.ɪ.kəl/',
            meaning: 'thuộc lâm sàng',
          },
          {
            match: 'reliability',
            lemma: 'reliability',
            pos: 'n',
            ipa: '/rɪˌlaɪ.əˈbɪl.ə.ti/',
            meaning: 'độ tin cậy',
          },
        ],
      },
      {
        id: 't1-q8',
        topicId: 'adj-order',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Đô thị',
        passage:
          'Severe rush-hour [[congestion]] has slowed economic growth across the metropolitan area for nearly a decade. In response, municipal authorities have finally approved ______ to expand bus lanes and commuter rail lines. Planners estimate that the upgrades will cut average daily [[commutes]] by twenty percent once [[implemented]].',
        options: [
          'an urban ambitious five-year transit plan',
          'a five-year ambitious urban transit plan',
          'an ambitious five-years urban transit plan',
          'an ambitious five-year urban transit plan',
        ],
        correctIndex: 3,
        explanation:
          'Trật tự chuẩn: ambitious (Opinion) - five-year (Size/Duration, số ít) - urban transit plan (cụm danh từ phân loại cố định).',
        distractorNotes:
          'A tách cụm urban transit plan và đặt urban trước ambitious; B đặt thời lượng trước ý kiến; C sai số nhiều five-years.',
        vocab: [
          {
            match: 'congestion',
            lemma: 'congestion',
            pos: 'n',
            ipa: '/kənˈdʒes.tʃən/',
            meaning: 'sự ùn tắc giao thông',
            note: 'traffic / rush-hour congestion',
          },
          {
            match: 'commutes',
            lemma: 'commute',
            pos: 'n',
            ipa: '/kəˈmjuːt/',
            meaning: 'quãng đường / thời gian đi làm hằng ngày',
          },
          {
            match: 'implemented',
            lemma: 'implement',
            pos: 'v',
            ipa: '/ˈɪm.plɪ.ment/',
            meaning: 'triển khai, thực thi',
          },
        ],
      },
      {
        id: 't1-q9',
        topicId: 'adj-order',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Kinh tế',
        passage:
          'Domestic coffee exporters face mounting pressure as international buyers demand stricter [[sustainability]] certificates. Simply offering low prices is no longer sufficient to secure long-term contracts. To survive in today\'s ______, producers must invest in traceability and specialty roasting. Those who adapt early can [[command]] higher margins and build [[resilient]] brands.',
        options: [
          'fiercely competitive global market',
          'fierce competitive global market',
          'global fiercely competitive market',
          'competitive fiercely global market',
        ],
        correctIndex: 0,
        explanation:
          'Trạng từ fiercely bổ nghĩa cho tính từ competitive (cạnh tranh khốc liệt), rồi tới tính từ phân loại global và danh từ chính market.',
        distractorNotes:
          'B dùng tính từ fierce sai chức năng bổ nghĩa cho competitive; C đẩy tính từ phân loại global lên đầu; D đảo sai vị trí trạng từ.',
        vocab: [
          {
            match: 'sustainability',
            lemma: 'sustainability',
            pos: 'n',
            ipa: '/səˌsteɪ.nəˈbɪl.ə.ti/',
            meaning: 'tính bền vững',
          },
          {
            match: 'command',
            lemma: 'command',
            pos: 'v',
            ipa: '/kəˈmɑːnd/',
            meaning: 'thu được, đòi hỏi xứng đáng (mức giá / lợi nhuận)',
            note: 'command higher prices / margins',
          },
          {
            match: 'resilient',
            lemma: 'resilient',
            pos: 'adj',
            ipa: '/rɪˈzɪl.jənt/',
            meaning: 'kiên cường, chống chịu tốt',
          },
        ],
      },
      {
        id: 't1-q10',
        topicId: 'adj-order',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Khoa học',
        passage:
          'An independent audit recently examined three widely cited studies on coastal erosion. Reviewers discovered that the original surveys had [[omitted]] seasonal tidal records from several monitoring stations. Consequently, the final policy brief relied on ______ that underestimated flood risks. Officials have now [[suspended]] the seawall tender pending a [[comprehensive]] reassessment.',
        options: [
          'statistical seriously flawed data',
          'serious flawed statistical data',
          'seriously flawed statistical data',
          'flawed seriously statistical data',
        ],
        correctIndex: 2,
        explanation:
          'Cụm đánh giá ADV + ADJ (seriously flawed: sai lệch nghiêm trọng) đứng trước tính từ phân loại statistical và danh từ chính data.',
        distractorNotes:
          'A đẩy tính từ phân loại statistical lên trước đánh giá; B dùng tính từ serious thay vì trạng từ seriously; D đảo sai thứ tự trạng từ.',
        vocab: [
          {
            match: 'omitted',
            lemma: 'omit',
            pos: 'v',
            ipa: '/əˈmɪt/',
            meaning: 'bỏ sót, lược bỏ',
          },
          {
            match: 'suspended',
            lemma: 'suspend',
            pos: 'v',
            ipa: '/səˈspend/',
            meaning: 'tạm đình chỉ',
          },
          {
            match: 'comprehensive',
            lemma: 'comprehensive',
            pos: 'adj',
            ipa: '/ˌkɒm.prɪˈhen.sɪv/',
            meaning: 'toàn diện, đầy đủ',
          },
        ],
      },
      {
        id: 't1-q11',
        topicId: 'adj-order',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Giáo dục',
        passage:
          'Students in remote mountainous districts frequently lack access to qualified foreign-language teachers and up-to-date textbooks. Seeking to bridge this [[persistent]] gap, a nonprofit coalition launched ______ that functions smoothly even on low-bandwidth connections. Within six months, active [[enrollment]] tripled and rural test scores showed [[measurable]] improvement.',
        options: [
          'an online broadly accessible learning platform',
          'a broadly accessible online learning platform',
          'a broad accessible online learning platform',
          'an accessible broadly online learning platform',
        ],
        correctIndex: 1,
        explanation:
          'Trạng từ broadly bổ nghĩa cho tính từ accessible, đứng trước khối danh từ phân loại online learning platform.',
        distractorNotes:
          'A tách rời khối online learning platform; C dùng tính từ broad thay cho trạng từ broadly; D đảo trạng từ ra sau tính từ.',
        vocab: [
          {
            match: 'persistent',
            lemma: 'persistent',
            pos: 'adj',
            ipa: '/pəˈsɪs.tənt/',
            meaning: 'dai dẳng, kéo dài',
          },
          {
            match: 'enrollment',
            lemma: 'enrollment',
            pos: 'n',
            ipa: '/ɪnˈrəʊl.mənt/',
            meaning: 'lượt đăng ký theo học, tuyển sinh',
          },
          {
            match: 'measurable',
            lemma: 'measurable',
            pos: 'adj',
            ipa: '/ˈmeʒ.ər.ə.bəl/',
            meaning: 'có thể đo lường được, rõ rệt',
          },
        ],
      },
      {
        id: 't1-q12',
        topicId: 'adj-order',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Công nghệ',
        passage:
          'Transitioning away from fossil fuels requires more than installing wind turbines along windy coastlines. Grid operators must also balance [[intermittent]] supply with peak evening consumption across industrial zones. Recent breakthroughs in battery chemistry have finally made ______ achievable within this decade. Energy analysts view this [[milestone]] as a turning point for regional [[decarbonization]].',
        options: [
          'an economic viable renewable energy grid',
          'a renewable economically viable energy grid',
          'a viable economically renewable energy grid',
          'an economically viable renewable energy grid',
        ],
        correctIndex: 3,
        explanation:
          'Cụm ADV + ADJ (economically viable: khả thi về mặt kinh tế) đứng ngay trước cụm danh từ ghép renewable energy grid.',
        distractorNotes:
          'A sai loại từ (economic là tính từ, không bổ nghĩa cho viable); B chẻ đôi cụm renewable energy grid; C đặt trạng từ sau tính từ.',
        vocab: [
          {
            match: 'intermittent',
            lemma: 'intermittent',
            pos: 'adj',
            ipa: '/ˌɪn.təˈmɪt.ənt/',
            meaning: 'gián đoạn, không liên tục',
          },
          {
            match: 'milestone',
            lemma: 'milestone',
            pos: 'n',
            ipa: '/ˈmaɪl.stəʊn/',
            meaning: 'cột mốc quan trọng',
          },
          {
            match: 'decarbonization',
            lemma: 'decarbonization',
            pos: 'n',
            ipa: '/diːˌkɑː.bə.naɪˈzeɪ.ʃən/',
            meaning: 'quá trình khử phát thải carbon',
          },
        ],
      },
    ],
  },
  {
    id: 'articles',
    order: 2,
    title: 'Mạo từ (Ø / the)',
    shortTitle: 'Mạo từ Ø / the',
    subtitle:
      'Phân biệt không mạo từ (Ø) và the trong khái niệm chung, địa danh, học thuật.',
    accent: 'teal',
    theory: {
      summary:
        'Không mạo từ (Ø) dùng cho danh từ không đếm được hoặc danh từ số nhiều mang nghĩa khái quát; mạo từ xác định (the) dùng khi danh từ được giới hạn bởi cụm of, mệnh đề quan hệ, ngữ cảnh cụ thể hoặc chỉ đối tượng duy nhất.',
      rules: [
        {
          formula: 'Ø + Uncountable / Plural Noun (nghĩa khái quát)',
          explanation:
            'Không dùng the khi nói chung về khái niệm trừu tượng, vật chất, ngôn ngữ (không kèm từ language), bữa ăn hoặc môn thể thao.',
          example: 'Ø Biodiversity is essential for ocean stability.',
        },
        {
          formula: 'the + Noun + of-phrase / Relative Clause',
          explanation:
            'Danh từ dù không đếm được hay số nhiều nhưng có thành phần giới hạn phía sau bắt buộc phải dùng the.',
          example: 'the empirical evidence gathered by longitudinal studies',
        },
        {
          formula: 'Địa danh: the (sông, biển, dãy núi, sa mạc) vs Ø (đỉnh đơn, hồ đơn)',
          explanation:
            'Dùng the trước tên sông, đại dương, dãy núi, quần đảo; dùng Ø trước tên đỉnh núi đơn, hồ đơn và đa số quốc gia.',
          example: 'the Mekong River, the Himalayas vs Ø Mount Fansipan',
        },
        {
          formula: 'the + ADJ (nhóm người) / Phát minh / the + [Language] language',
          explanation:
            'Dùng the trước tính từ chỉ tập hợp người (the elderly), tên phát minh đại diện (the printing press) và tên ngôn ngữ có từ language đi kèm.',
          example: 'the elderly, the printing press, the Cham language',
        },
        {
          formula: 'Cụm cố định: by Ø public transport, in Ø nature vs the environment',
          explanation:
            'Sau giới từ by + phương tiện đi lại và cụm in nature (tự nhiên nói chung) không dùng mạo từ; trái lại environment luôn đi với the.',
          example: 'commute by Ø public transport; occur in Ø nature',
        },
      ],
      traps: [
        {
          trap: 'Thêm "the" trước danh từ trừu tượng nói chung (VD: the financial literacy is vital).',
          fix: 'Bỏ mạo từ khi câu phát biểu quy luật chung; chỉ dùng the khi có cụm giới hạn rõ đối tượng cụ thể.',
        },
        {
          trap: 'Dùng "in the nature" do suy luận tương tự "in the environment".',
          fix: 'Luôn nhớ cặp đối lập cố định: in Ø nature (tự nhiên nói chung) nhưng protect the environment.',
        },
        {
          trap: 'Thêm "the" trước tên đỉnh núi đơn hoặc bỏ "the" khi có từ "language" đi sau tên ngôn ngữ.',
          fix: 'Đỉnh núi đơn dùng Ø (Ø Mount Fansipan); có từ language đi sau bắt buộc dùng the (the Cham language).',
        },
      ],
    },
    questions: [
      {
        id: 't2-q1',
        topicId: 'articles',
        level: 'warmup',
        difficulty: 'Nhận biết',
        theme: 'Môi trường',
        passage:
          'Marine biologists warn that ______ [[biodiversity]] is essential for keeping ocean ecosystems stable.',
        options: ['Ø', 'the', 'a', 'an'],
        correctIndex: 0,
        explanation:
          'Biodiversity là danh từ không đếm được mang nghĩa khái quát chung, không có mệnh đề giới hạn nên dùng không mạo từ (Ø).',
        distractorNotes:
          'the sai vì không chỉ đa dạng sinh học của một vùng cụ thể nào; a/an không đi với danh từ không đếm được.',
        vocab: [
          {
            match: 'biodiversity',
            lemma: 'biodiversity',
            pos: 'n',
            ipa: '/ˌbaɪ.əʊ.daɪˈvɜː.sə.ti/',
            meaning: 'đa dạng sinh học',
          },
        ],
      },
      {
        id: 't2-q2',
        topicId: 'articles',
        level: 'warmup',
        difficulty: 'Nhận biết',
        theme: 'Môi trường',
        passage:
          'Engineers are closely monitoring ______ quality of the drinking water [[supplied]] to coastal towns.',
        options: ['Ø', 'a', 'an', 'the'],
        correctIndex: 3,
        explanation:
          'Danh từ quality đã được xác định rõ bằng cụm giới từ phía sau (of the drinking water...) nên bắt buộc dùng the.',
        distractorNotes:
          'Ø sai vì đây không phải khái niệm chất lượng nói chung; a/an sai vì quality đang được xác định duy nhất của nguồn nước này.',
        vocab: [
          {
            match: 'supplied',
            lemma: 'supply',
            pos: 'v',
            ipa: '/səˈplaɪ/',
            meaning: 'cung cấp',
          },
        ],
      },
      {
        id: 't2-q3',
        topicId: 'articles',
        level: 'warmup',
        difficulty: 'Thông hiểu',
        theme: 'Đô thị',
        passage:
          'New low-floor buses have been introduced to make public transit more [[accessible]] for ______ elderly.',
        options: ['Ø', 'the', 'a', 'an'],
        correctIndex: 1,
        explanation:
          'Cấu trúc the + ADJ (the elderly) dùng để chỉ một nhóm người trong xã hội (người cao tuổi nói chung).',
        distractorNotes:
          'Ø, a và an không kết hợp trực tiếp với tính từ elderly khi không có danh từ đứng sau.',
        vocab: [
          {
            match: 'accessible',
            lemma: 'accessible',
            pos: 'adj',
            ipa: '/əkˈses.ə.bəl/',
            meaning: 'dễ tiếp cận, thuận tiện sử dụng',
          },
        ],
      },
      {
        id: 't2-q4',
        topicId: 'articles',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Giáo dục',
        passage:
          'Before the new semester begins, municipal technicians always inspect public classrooms for structural damage. Yesterday morning, a team of electricians drove to ______ school on Maple Street to replace its outdated lighting fixtures. Thanks to their [[prompt]] work, teachers will enjoy a brighter and more [[energy-efficient]] [[facility]].',
        options: ['Ø', 'a', 'the', 'an'],
        correctIndex: 2,
        explanation:
          'Đội thợ điện đến trường với tư cách tòa nhà cụ thể để sửa chữa (không phải đi học theo chức năng chính) và có cụm xác định on Maple Street nên dùng the.',
        distractorNotes:
          'Ø chỉ dùng khi học sinh đi học (go to school); a/an sai vì ngôi trường đã xác định rõ trên đường Maple.',
        vocab: [
          {
            match: 'prompt',
            lemma: 'prompt',
            pos: 'adj',
            ipa: '/prɒmpt/',
            meaning: 'nhanh chóng, kịp thời',
          },
          {
            match: 'energy-efficient',
            lemma: 'energy-efficient',
            pos: 'adj',
            ipa: '/ˈen.ə.dʒi ɪˌfɪʃ.ənt/',
            meaning: 'tiết kiệm năng lượng',
          },
          {
            match: 'facility',
            lemma: 'facility',
            pos: 'n',
            ipa: '/fəˈsɪl.ə.ti/',
            meaning: 'cơ sở vật chất, công trình',
          },
        ],
      },
      {
        id: 't2-q5',
        topicId: 'articles',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Du lịch',
        passage:
          'Adventure tourism in northern Vietnam has expanded rapidly over the past decade. Every spring, thousands of hikers gather in Sa Pa to prepare for the challenging climb up ______ Mount Fansipan. Local guides remind travelers to pack thermal layers because summit temperatures can [[plummet]] unexpectedly. Along the trail, visitors are rewarded with [[panoramic]] views of terraced valleys and [[misty]] ridges.',
        options: ['Ø', 'the', 'a', 'an'],
        correctIndex: 0,
        explanation:
          'Tên một đỉnh núi đơn (Mount Fansipan, Mount Everest) không dùng mạo từ (Ø).',
        distractorNotes:
          'the chỉ dùng cho dãy núi (the Himalayas, the Alps), không dùng cho đỉnh núi đơn; a/an không đi với tên riêng địa danh.',
        vocab: [
          {
            match: 'plummet',
            lemma: 'plummet',
            pos: 'v',
            ipa: '/ˈplʌm.ɪt/',
            meaning: 'giảm mạnh đột ngột',
          },
          {
            match: 'panoramic',
            lemma: 'panoramic',
            pos: 'adj',
            ipa: '/ˌpæn.əˈræm.ɪk/',
            meaning: 'toàn cảnh',
          },
          {
            match: 'misty',
            lemma: 'misty',
            pos: 'adj',
            ipa: '/ˈmɪs.ti/',
            meaning: 'phủ sương mù',
          },
        ],
      },
      {
        id: 't2-q6',
        topicId: 'articles',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Môi trường',
        passage:
          'Rising sea levels and upstream dams are altering sediment flows across mainland Southeast Asia. Hydrologists tracking salinity along ______ Mekong River warn that seasonal droughts now reach farther inland than before. In response, provincial planners are helping rice farmers adopt [[salt-tolerant]] crop [[varieties]] to protect rural [[livelihoods]].',
        options: ['Ø', 'a', 'an', 'the'],
        correctIndex: 3,
        explanation:
          'Tên các con sông, đại dương, kênh đào trong tiếng Anh luôn đi với mạo từ xác định the (the Mekong River).',
        distractorNotes:
          'Ø sai quy tắc mạo từ với tên sông; a/an không dùng cho tên địa danh duy nhất.',
        vocab: [
          {
            match: 'salt-tolerant',
            lemma: 'salt-tolerant',
            pos: 'adj',
            ipa: '/ˌsɔːlt ˈtɒl.ər.ənt/',
            meaning: 'chịu mặn tốt',
          },
          {
            match: 'varieties',
            lemma: 'variety',
            pos: 'n',
            ipa: '/vəˈraɪ.ə.ti/',
            meaning: 'giống cây trồng, chủng loại',
          },
          {
            match: 'livelihoods',
            lemma: 'livelihood',
            pos: 'n',
            ipa: '/ˈlaɪv.li.hʊd/',
            meaning: 'sinh kế',
          },
        ],
      },
      {
        id: 't2-q7',
        topicId: 'articles',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Đô thị',
        passage:
          'Air pollution in major capitals tends to spike during weekday morning rush hours. To reduce tailpipe [[emissions]], city planners have subsidized metro passes and expanded dedicated bus corridors. A recent survey shows that residents who commute daily by ______ public transport report lower stress levels than solo drivers. Authorities hope this [[encouraging]] trend will persuade more households to [[abandon]] private cars.',
        options: ['the', 'Ø', 'a', 'an'],
        correctIndex: 1,
        explanation:
          'Cụm cố định by + phương tiện giao thông nói chung (by public transport, by rail, by bus) luôn dùng không mạo từ (Ø).',
        distractorNotes:
          'the sai vì sau by chỉ phương thức đi lại không thêm mạo từ; a/an sai vì transport là danh từ không đếm được.',
        vocab: [
          {
            match: 'emissions',
            lemma: 'emission',
            pos: 'n',
            ipa: '/ɪˈmɪʃ.ən/',
            meaning: 'khí thải',
          },
          {
            match: 'encouraging',
            lemma: 'encouraging',
            pos: 'adj',
            ipa: '/ɪnˈkʌr.ɪ.dʒɪŋ/',
            meaning: 'đáng khích lệ, tích cực',
          },
          {
            match: 'abandon',
            lemma: 'abandon',
            pos: 'v',
            ipa: '/əˈbæn.dən/',
            meaning: 'từ bỏ',
          },
        ],
      },
      {
        id: 't2-q8',
        topicId: 'articles',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Khoa học',
        passage:
          'Biomimicry encourages engineers to solve industrial design problems by studying living organisms that protect the environment. Because few surfaces in ______ nature are completely flat, researchers examined lotus leaves to create self-cleaning solar panels. This [[ingenious]] approach minimizes chemical [[detergents]] and extends the [[lifespan]] of outdoor equipment.',
        options: ['the', 'a', 'Ø', 'an'],
        correctIndex: 2,
        explanation:
          'Danh từ nature mang nghĩa giới tự nhiên nói chung không dùng mạo từ (in Ø nature), khác với the environment.',
        distractorNotes:
          'the là bẫy quen thuộc do nhầm với cụm in the environment; a/an không dùng cho nature với nghĩa thế giới tự nhiên.',
        vocab: [
          {
            match: 'ingenious',
            lemma: 'ingenious',
            pos: 'adj',
            ipa: '/ɪnˈdʒiː.ni.əs/',
            meaning: 'tài tình, sáng tạo độc đáo',
          },
          {
            match: 'detergents',
            lemma: 'detergent',
            pos: 'n',
            ipa: '/dɪˈtɜː.dʒənt/',
            meaning: 'chất tẩy rửa',
          },
          {
            match: 'lifespan',
            lemma: 'lifespan',
            pos: 'n',
            ipa: '/ˈlaɪf.spæn/',
            meaning: 'tuổi thọ, vòng đời sử dụng',
          },
        ],
      },
      {
        id: 't2-q9',
        topicId: 'articles',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Công nghệ',
        passage:
          'Throughout history, breakthroughs in communication have repeatedly transformed how societies store and share knowledge. Before the invention of ______ printing press in fifteenth-century Europe, scholars had to copy manuscripts painstakingly by hand. Once books became affordable, literacy rates surged and scientific ideas began to [[circulate]] across borders. Historians often compare that [[upheaval]] to the rapid rise of [[digital]] publishing today.',
        options: ['Ø', 'a', 'an', 'the'],
        correctIndex: 3,
        explanation:
          'Dùng mạo từ the trước danh từ đếm được số ít đại diện cho một phát minh mang tính lịch sử (the invention of the printing press).',
        distractorNotes:
          'Ø sai vì printing press là danh từ đếm được số ít; a/an sai vì ở đây chỉ phát minh đại diện chung, không phải một chiếc máy bất kỳ.',
        vocab: [
          {
            match: 'circulate',
            lemma: 'circulate',
            pos: 'v',
            ipa: '/ˈsɜː.kjʊ.leɪt/',
            meaning: 'lan truyền, lưu thông',
          },
          {
            match: 'upheaval',
            lemma: 'upheaval',
            pos: 'n',
            ipa: '/ʌpˈhiː.vəl/',
            meaning: 'sự biến động lớn, bước ngoặt dữ dội',
          },
          {
            match: 'digital',
            lemma: 'digital',
            pos: 'adj',
            ipa: '/ˈdɪdʒ.ɪ.təl/',
            meaning: 'kỹ thuật số',
          },
        ],
      },
      {
        id: 't2-q10',
        topicId: 'articles',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Kinh tế',
        passage:
          'Young adults entering the workforce often struggle to manage credit cards, student loans, and emergency savings. Educators argue that ______ financial literacy should be taught alongside mathematics in every secondary school. Without early guidance, graduates may fall into [[predatory]] debt traps that delay homeownership for years. Several ministries have therefore [[integrated]] practical budgeting workshops into the national [[curriculum]].',
        options: ['Ø', 'the', 'a', 'an'],
        correctIndex: 0,
        explanation:
          'Financial literacy là danh từ không đếm được chỉ khái niệm học thuật nói chung, không có mệnh đề giới hạn phía sau nên dùng Ø.',
        distractorNotes:
          'the sai vì không giới hạn kiến thức tài chính của nhóm cụ thể nào; a/an sai vì literacy không đếm được và an sai phụ âm đầu f.',
        vocab: [
          {
            match: 'predatory',
            lemma: 'predatory',
            pos: 'adj',
            ipa: '/ˈpred.ə.tər.i/',
            meaning: 'mang tính bóc lột, trục lợi (tín dụng nặng lãi)',
          },
          {
            match: 'integrated',
            lemma: 'integrate',
            pos: 'v',
            ipa: '/ˈɪn.tɪ.ɡreɪt/',
            meaning: 'tích hợp, lồng ghép',
          },
          {
            match: 'curriculum',
            lemma: 'curriculum',
            pos: 'n',
            ipa: '/kəˈrɪk.jʊ.ləm/',
            meaning: 'chương trình giảng dạy',
          },
        ],
      },
      {
        id: 't2-q11',
        topicId: 'articles',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Sức khỏe',
        passage:
          'Public debate over ultra-processed foods has intensified as obesity rates climb among adolescents. While general nutritional advice often sounds repetitive, ______ empirical evidence gathered by longitudinal studies over the past decade is remarkably consistent. Diets high in refined sugars correlate strongly with [[metabolic]] disorders and chronic [[fatigue]]. Health agencies are now urging manufacturers to place clearer front-of-pack [[labels]] on packaged snacks.',
        options: ['Ø', 'an', 'the', 'a'],
        correctIndex: 2,
        explanation:
          'Tuy evidence là danh từ không đếm được, cụm phân từ giới hạn phía sau (gathered by longitudinal studies over the past decade) biến nó thành đối tượng xác định nên bắt buộc dùng the.',
        distractorNotes:
          'Ø sai vì bằng chứng đã bị giới hạn phạm vi cụ thể; a/an sai hoàn toàn vì evidence không đếm được.',
        vocab: [
          {
            match: 'metabolic',
            lemma: 'metabolic',
            pos: 'adj',
            ipa: '/ˌmet.əˈbɒl.ɪk/',
            meaning: 'thuộc quá trình trao đổi chất',
          },
          {
            match: 'fatigue',
            lemma: 'fatigue',
            pos: 'n',
            ipa: '/fəˈtiːɡ/',
            meaning: 'sự mệt mỏi kéo dài',
          },
          {
            match: 'labels',
            lemma: 'label',
            pos: 'n',
            ipa: '/ˈleɪ.bəl/',
            meaning: 'nhãn mác thông tin',
          },
        ],
      },
      {
        id: 't2-q12',
        topicId: 'articles',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Văn hóa',
        passage:
          'Globalization has accelerated the decline of dozens of minority tongues spoken in highland communities. Concerned about this cultural loss, local scholars are recording elders who remain fluent in ______ Cham language. Their digital archive preserves folk songs, proverbs, and [[oral]] histories that might otherwise [[vanish]] within two generations. Community centers also run weekend classes to spark [[enthusiasm]] among younger learners.',
        options: ['Ø', 'the', 'a', 'an'],
        correctIndex: 1,
        explanation:
          'Tên ngôn ngữ đứng một mình không dùng mạo từ (fluent in Ø Cham), nhưng khi có danh từ language đứng sau thì bắt buộc dùng the (the Cham language).',
        distractorNotes:
          'Ø là bẫy rất phổ biến do nhớ quy tắc chung về tên ngôn ngữ mà bỏ sót từ language ở cuối cụm; a/an sai vì chỉ một ngôn ngữ xác định duy nhất.',
        vocab: [
          {
            match: 'oral',
            lemma: 'oral',
            pos: 'adj',
            ipa: '/ˈɔː.rəl/',
            meaning: 'truyền miệng',
            note: 'oral history / tradition: lịch sử / truyền thống truyền miệng',
          },
          {
            match: 'vanish',
            lemma: 'vanish',
            pos: 'v',
            ipa: '/ˈvæn.ɪʃ/',
            meaning: 'biến mất hoàn toàn',
          },
          {
            match: 'enthusiasm',
            lemma: 'enthusiasm',
            pos: 'n',
            ipa: '/ɪnˈθjuː.zi.æz.əm/',
            meaning: 'niềm say mê, sự hào hứng',
          },
        ],
      },
    ],
  },
  {
    id: 'noun-phrase-participle',
    order: 3,
    title: 'Cụm danh từ (V-ing / V-ed)',
    shortTitle: 'Cụm N (V-ing/-ed)',
    subtitle:
      'Phân từ V-ing / V-ed bổ nghĩa trước danh từ và rút gọn mệnh đề quan hệ sau danh từ.',
    accent: 'amber',
    theory: {
      summary:
        'Phân từ V-ing mang nghĩa chủ động hoặc gây ra tác động, còn V-ed/V3 mang nghĩa bị động hoặc chịu tác động. Phân từ có thể đứng trước danh từ như tính từ hoặc đứng sau danh từ để rút gọn mệnh đề quan hệ.',
      rules: [
        {
          formula: 'V-ing + Noun (chủ động / đang diễn ra / gây cảm giác)',
          explanation:
            'Dùng V-ing trước danh từ khi danh từ tự thực hiện hành động, đang diễn tiến hoặc gây ra cảm giác cho người khác.',
          example: 'rising electricity costs, an alarming trend',
        },
        {
          formula: 'V-ed/V3 + Noun (bị động / đã hoàn tất / cảm nhận cảm giác)',
          explanation:
            'Dùng V-ed/V3 trước danh từ khi danh từ chịu tác động của hành động hoặc diễn tả cảm xúc của người trải nghiệm.',
          example: 'newly adopted regulations, alarmed residents',
        },
        {
          formula: 'Noun + V-ing (rút gọn mệnh đề quan hệ chủ động)',
          explanation:
            'Đứng sau danh từ thay cho đại từ quan hệ + động từ chủ động (kể cả nội động từ như stem from).',
          example: 'commuters traveling through downtown; emissions stemming from farming',
        },
        {
          formula: 'Noun + V-ed/V3 (rút gọn mệnh đề quan hệ bị động)',
          explanation:
            'Đứng sau danh từ thay cho đại từ quan hệ + be + V3; không chia thì vì câu đã có động từ chính khác.',
          example: 'fellowships funded by international foundations',
        },
        {
          formula: 'the first / last / only + N + to V (hoặc to be V3) & Phân từ ghép',
          explanation:
            'Sau số thứ tự và the only ưu tiên rút gọn bằng to V (chủ động) hoặc to be V3 (bị động). Cụm ghép ADV + V-ed hoặc N-V-ing đứng trước danh từ.',
          example: 'the first nation to deploy...; locally sourced ingredients; time-consuming process',
        },
      ],
      traps: [
        {
          trap: 'Chọn động từ chia thì (were funded, was endorsed) cho vị trí rút gọn mệnh đề quan hệ.',
          fix: 'Luôn tìm động từ chính của câu trước; nếu câu đã có động từ chính, chỗ trống bổ nghĩa cho danh từ chỉ dùng V-ing, V-ed/V3 hoặc to V.',
        },
        {
          trap: 'Dùng V-ed cho nội động từ không có dạng bị động (VD: emissions stemmed from...).',
          fix: 'Các nội động từ như stem from, arise from, result from luôn rút gọn ở dạng chủ động V-ing (stemming from).',
        },
        {
          trap: 'Dùng V-ing thay cho to V / to be V3 ngay sau the first / the last / the only + N.',
          fix: 'Khi thấy the first, the last, the only hoặc so sánh nhất trước danh từ, kiểm tra ngay cấu trúc to V (chủ động) hoặc to be V3 (bị động).',
        },
      ],
    },
    questions: [
      {
        id: 't3-q1',
        topicId: 'noun-phrase-participle',
        level: 'warmup',
        difficulty: 'Nhận biết',
        theme: 'Kinh tế',
        passage:
          'Many small factories are installing rooftop solar panels to [[offset]] ______ electricity costs.',
        options: ['risen', 'rose', 'rising', 'rise'],
        correctIndex: 2,
        explanation:
          'Dùng phân từ hiện tại rising đứng trước danh từ electricity costs để diễn tả chi phí điện đang tăng (chủ động, đang diễn ra).',
        distractorNotes:
          'risen không dùng làm tính từ đứng trước costs; rose và rise là động từ nguyên thể/chia thì, không bổ nghĩa trước danh từ.',
        vocab: [
          {
            match: 'offset',
            lemma: 'offset',
            pos: 'v',
            ipa: '/ˌɒfˈset/',
            meaning: 'bù đắp, cân bằng chi phí',
          },
        ],
      },
      {
        id: 't3-q2',
        topicId: 'noun-phrase-participle',
        level: 'warmup',
        difficulty: 'Nhận biết',
        theme: 'Môi trường',
        passage:
          'Under the ______ regulations, coastal resorts must [[ban]] single-use plastic straws.',
        options: [
          'newly adopted',
          'newly adopting',
          'adopt newly',
          'newly adoption',
        ],
        correctIndex: 0,
        explanation:
          'Quy định (regulations) được thông qua (nghĩa bị động) nên dùng phân từ quá khứ adopted có trạng từ newly bổ nghĩa phía trước.',
        distractorNotes:
          'newly adopting sai nghĩa chủ động; adopt newly sai trật tự và dạng từ; newly adoption sai loại từ vì trạng từ không bổ nghĩa danh từ.',
        vocab: [
          {
            match: 'ban',
            lemma: 'ban',
            pos: 'v',
            ipa: '/bæn/',
            meaning: 'cấm',
          },
        ],
      },
      {
        id: 't3-q3',
        topicId: 'noun-phrase-participle',
        level: 'warmup',
        difficulty: 'Thông hiểu',
        theme: 'Công nghệ',
        passage:
          'The weather forecast relies on satellite data ______ from three orbital [[sensors]].',
        options: ['collecting', 'which collected', 'collects', 'collected'],
        correctIndex: 3,
        explanation:
          'Rút gọn mệnh đề quan hệ bị động cho satellite data (= which is collected) bằng quá khứ phân từ collected.',
        distractorNotes:
          'collecting và which collected mang nghĩa chủ động nên sai; collects chia thì sai vì câu đã có động từ chính relies.',
        vocab: [
          {
            match: 'sensors',
            lemma: 'sensor',
            pos: 'n',
            ipa: '/ˈsen.sər/',
            meaning: 'cảm biến',
          },
        ],
      },
      {
        id: 't3-q4',
        topicId: 'noun-phrase-participle',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Môi trường',
        passage:
          'An unusual chemical odor drifted across the riverside district shortly after dawn yesterday. Hundreds of ______ residents called the municipal hotline to ask whether the tap water remained safe to drink. Environmental officers quickly arrived on site to [[sample]] the air and trace the leak to a nearby [[storage]] [[depot]].',
        options: ['alarming', 'alarmed', 'alarm', 'alarmingly'],
        correctIndex: 1,
        explanation:
          'Cư dân (residents) là đối tượng cảm thấy hoảng hốt trước mùi hóa chất nên dùng phân từ quá khứ alarmed.',
        distractorNotes:
          'alarming dùng cho sự việc gây lo ngại (VD: an alarming smell); alarm và alarmingly sai loại từ bổ nghĩa cho danh từ.',
        vocab: [
          {
            match: 'sample',
            lemma: 'sample',
            pos: 'v',
            ipa: '/ˈsɑːm.pəl/',
            meaning: 'lấy mẫu kiểm nghiệm',
          },
          {
            match: 'storage',
            lemma: 'storage',
            pos: 'n',
            ipa: '/ˈstɔː.rɪdʒ/',
            meaning: 'sự lưu trữ, kho chứa',
          },
          {
            match: 'depot',
            lemma: 'depot',
            pos: 'n',
            ipa: '/ˈdep.əʊ/',
            meaning: 'kho hàng, bãi tập kết',
          },
        ],
      },
      {
        id: 't3-q5',
        topicId: 'noun-phrase-participle',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Đô thị',
        passage:
          'City officials have begun testing smart traffic lights at twenty major intersections downtown. The upgraded signals automatically adjust green-light intervals based on real-time vehicle density. As a result, commuters ______ through the business district during peak hours experience fewer sudden stops. Transport engineers plan to [[evaluate]] fuel savings before [[expanding]] the [[network]] citywide.',
        options: ['traveled', 'travel', 'traveling', 'who traveling'],
        correctIndex: 2,
        explanation:
          'Động từ chính của câu là experience, nên chỗ trống rút gọn mệnh đề quan hệ chủ động cho commuters (= who travel) bằng V-ing: traveling.',
        distractorNotes:
          'traveled mang nghĩa bị động/quá khứ sai; travel tạo ra hai động từ chính không có từ nối; who traveling thiếu trợ động từ are.',
        vocab: [
          {
            match: 'evaluate',
            lemma: 'evaluate',
            pos: 'v',
            ipa: '/ɪˈvæl.ju.eɪt/',
            meaning: 'đánh giá',
          },
          {
            match: 'expanding',
            lemma: 'expand',
            pos: 'v',
            ipa: '/ɪkˈspænd/',
            meaning: 'mở rộng',
          },
          {
            match: 'network',
            lemma: 'network',
            pos: 'n',
            ipa: '/ˈnet.wɜːk/',
            meaning: 'mạng lưới',
          },
        ],
      },
      {
        id: 't3-q6',
        topicId: 'noun-phrase-participle',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Sức khỏe',
        passage:
          'Hospital cafeterias across the province are redesigning their menus to support faster patient recovery. Nutritionists now prioritize ______ ingredients purchased directly from certified organic cooperatives. Beyond improving meal freshness, this procurement shift cuts refrigerated transport [[mileage]] and strengthens [[regional]] [[agriculture]].',
        options: [
          'locally sourced',
          'locally sourcing',
          'local sourcing',
          'sourced locally',
        ],
        correctIndex: 0,
        explanation:
          'Nguyên liệu (ingredients) được thu mua tại địa phương (bị động), nên cụm bổ nghĩa ghép trước danh từ là ADV + V-ed: locally sourced.',
        distractorNotes:
          'locally sourcing mang nghĩa chủ động; local sourcing dùng sai loại từ local; sourced locally không đặt ngược như vậy trước danh từ.',
        vocab: [
          {
            match: 'mileage',
            lemma: 'mileage',
            pos: 'n',
            ipa: '/ˈmaɪ.lɪdʒ/',
            meaning: 'quãng đường di chuyển tính bằng dặm',
          },
          {
            match: 'regional',
            lemma: 'regional',
            pos: 'adj',
            ipa: '/ˈriː.dʒən.əl/',
            meaning: 'thuộc khu vực, cấp vùng',
          },
          {
            match: 'agriculture',
            lemma: 'agriculture',
            pos: 'n',
            ipa: '/ˈæɡ.rɪ.kʌl.tʃər/',
            meaning: 'nông nghiệp',
          },
        ],
      },
      {
        id: 't3-q7',
        topicId: 'noun-phrase-participle',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Công nghệ',
        passage:
          'Sorting recyclable plastics by resin type used to require large teams working along noisy conveyor belts. Because manual inspection was such a ______ process, many facilities sent mixed batches straight to landfills. Modern optical scanners can now identify polymer signatures in milliseconds with minimal human [[oversight]]. Consequently, recycling plants achieve higher [[purity]] rates and lower [[operating]] costs.',
        options: [
          'time-consumed',
          'consuming-time',
          'consumed-time',
          'time-consuming',
        ],
        correctIndex: 3,
        explanation:
          'Tính từ phân từ ghép dạng N-V-ing (time-consuming: tốn nhiều thời gian) mang nghĩa chủ động bổ nghĩa cho danh từ process.',
        distractorNotes:
          'time-consumed sai vì quy trình chủ động tiêu tốn thời gian; consuming-time và consumed-time sai cấu tạo từ ghép tiếng Anh.',
        vocab: [
          {
            match: 'oversight',
            lemma: 'oversight',
            pos: 'n',
            ipa: '/ˈəʊ.və.saɪt/',
            meaning: 'sự giám sát',
          },
          {
            match: 'purity',
            lemma: 'purity',
            pos: 'n',
            ipa: '/ˈpjʊə.rə.ti/',
            meaning: 'độ tinh khiết',
          },
          {
            match: 'operating',
            lemma: 'operating',
            pos: 'adj',
            ipa: '/ˈɒp.ər.eɪ.tɪŋ/',
            meaning: 'thuộc về vận hành',
            note: 'operating costs: chi phí vận hành',
          },
        ],
      },
      {
        id: 't3-q8',
        topicId: 'noun-phrase-participle',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Khoa học',
        passage:
          'Deep-sea earthquakes often trigger destructive waves that reach neighboring coastlines within minutes. By installing seabed pressure gauges across the trench, Japan became the first nation ______ an automated nationwide tsunami warning grid. The system transmits alerts to mobile phones within seconds, giving coastal families [[precious]] time to [[evacuate]] to higher [[elevation]].',
        options: ['deployed', 'to deploy', 'deploying', 'to be deployed'],
        correctIndex: 1,
        explanation:
          'Sau cụm số thứ tự the first nation, mệnh đề quan hệ chủ động (Nhật Bản triển khai mạng lưới) được rút gọn thành động từ nguyên mẫu có to: to deploy.',
        distractorNotes:
          'deployed và to be deployed mang nghĩa bị động nên sai; deploying không chuẩn bằng to V sau the first + N.',
        vocab: [
          {
            match: 'precious',
            lemma: 'precious',
            pos: 'adj',
            ipa: '/ˈpreʃ.əs/',
            meaning: 'quý giá',
          },
          {
            match: 'evacuate',
            lemma: 'evacuate',
            pos: 'v',
            ipa: '/ɪˈvæk.ju.eɪt/',
            meaning: 'sơ tán',
          },
          {
            match: 'elevation',
            lemma: 'elevation',
            pos: 'n',
            ipa: '/ˌel.ɪˈveɪ.ʃən/',
            meaning: 'độ cao so với mực nước biển',
          },
        ],
      },
      {
        id: 't3-q9',
        topicId: 'noun-phrase-participle',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Giáo dục',
        passage:
          'Tuition hikes have made postgraduate study increasingly difficult for talented applicants from low-income households. Fortunately, fellowships ______ by international research foundations now cover both living stipends and laboratory fees. Recipients are also paired with senior mentors who guide them through [[peer-reviewed]] publication. Such targeted support widens [[academic]] diversity and fosters [[groundbreaking]] discoveries.',
        options: ['funding', 'funded', 'were funded', 'which funded'],
        correctIndex: 1,
        explanation:
          'Động từ chính của câu là cover, còn fellowships chịu tác động bị động (được tài trợ bởi các quỹ) nên rút gọn mệnh đề quan hệ thành funded.',
        distractorNotes:
          'were funded gây lỗi hai động từ chính trong cùng một mệnh đề; funding và which funded sai nghĩa chủ động.',
        vocab: [
          {
            match: 'peer-reviewed',
            lemma: 'peer-reviewed',
            pos: 'adj',
            ipa: '/ˌpɪə rɪˈvjuːd/',
            meaning: 'được bình duyệt khoa học',
          },
          {
            match: 'academic',
            lemma: 'academic',
            pos: 'adj',
            ipa: '/ˌæk.əˈdem.ɪk/',
            meaning: 'thuộc học thuật',
          },
          {
            match: 'groundbreaking',
            lemma: 'groundbreaking',
            pos: 'adj',
            ipa: '/ˈɡraʊndˌbreɪ.kɪŋ/',
            meaning: 'mang tính đột phá',
          },
        ],
      },
      {
        id: 't3-q10',
        topicId: 'noun-phrase-participle',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Văn hóa',
        passage:
          'Preserving historic wooden bridges requires specialized carpentry skills that are becoming scarce in modern cities. After a decade of careful [[restoration]], the riverside pavilion has become a ______ landmark attracting architectural historians worldwide. Local authorities restrict heavy tour buses near the structure to prevent ground vibrations from weakening its foundations. Ticket revenues are reinvested directly into [[apprenticeship]] programs for young [[artisans]].',
        options: [
          'wide recognizing',
          'widely recognizing',
          'recognized widely',
          'widely recognized',
        ],
        correctIndex: 3,
        explanation:
          'Địa danh (landmark) được công nhận rộng rãi (nghĩa bị động), nên dùng cụm trạng từ + quá khứ phân từ: widely recognized.',
        distractorNotes:
          'wide recognizing và widely recognizing sai nghĩa chủ động; recognized widely đặt ngược vị trí trạng từ khi bổ nghĩa trước danh từ.',
        vocab: [
          {
            match: 'restoration',
            lemma: 'restoration',
            pos: 'n',
            ipa: '/ˌres.tərˈeɪ.ʃən/',
            meaning: 'sự trùng tu, phục dựng',
          },
          {
            match: 'apprenticeship',
            lemma: 'apprenticeship',
            pos: 'n',
            ipa: '/əˈpren.tɪs.ʃɪp/',
            meaning: 'chương trình học nghề, thực tập nghề',
          },
          {
            match: 'artisans',
            lemma: 'artisan',
            pos: 'n',
            ipa: '/ˌɑː.tɪˈzæn/',
            meaning: 'nghệ nhân thủ công',
          },
        ],
      },
      {
        id: 't3-q11',
        topicId: 'noun-phrase-participle',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Đô thị',
        passage:
          'Fourteen engineering consortia submitted detailed blueprints for the zero-emission ferry terminal last spring. Following three rounds of rigorous technical review, our team\'s design was the only proposal ______ by the maritime safety board. Judges praised its modular flood barriers and [[seamless]] integration with existing commuter rail [[corridors]], setting a new [[benchmark]] for coastal transit.',
        options: ['to be endorsed', 'to endorse', 'endorsing', 'was endorsed'],
        correctIndex: 0,
        explanation:
          'Sau the only proposal, mệnh đề quan hệ mang nghĩa bị động (được hội đồng phê duyệt) nên phải rút gọn thành to be V3: to be endorsed.',
        distractorNotes:
          'to endorse và endorsing mang nghĩa chủ động nên sai; was endorsed gây lỗi thiếu đại từ quan hệ khi câu đã có động từ chính was.',
        vocab: [
          {
            match: 'seamless',
            lemma: 'seamless',
            pos: 'adj',
            ipa: '/ˈsiːm.ləs/',
            meaning: 'liền mạch, trơn tru',
          },
          {
            match: 'corridors',
            lemma: 'corridor',
            pos: 'n',
            ipa: '/ˈkɒr.ɪ.dɔːr/',
            meaning: 'hành lang giao thông',
          },
          {
            match: 'benchmark',
            lemma: 'benchmark',
            pos: 'n',
            ipa: '/ˈbentʃ.mɑːk/',
            meaning: 'chuẩn mực, tiêu chuẩn đối chiếu',
          },
        ],
      },
      {
        id: 't3-q12',
        topicId: 'noun-phrase-participle',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Môi trường',
        passage:
          'Industrial agriculture accounts for a substantial share of global methane output each year. Policy researchers examining emissions ______ from livestock farming note that simple feed additives can cut digestive methane sharply. However, widespread adoption remains slow because smallholders lack upfront capital to purchase certified supplements. Governments are therefore [[drafting]] targeted subsidies to [[accelerate]] cleaner farming [[practices]].',
        options: ['stemmed', 'stem', 'stemming', 'which stemming'],
        correctIndex: 2,
        explanation:
          'Động từ stem from (bắt nguồn từ) là nội động từ không có dạng bị động, nên rút gọn mệnh đề quan hệ cho emissions bắt buộc dùng V-ing: stemming.',
        distractorNotes:
          'stemmed sai vì nội động từ không dùng dạng bị động; stem gây lỗi chia động từ chính thứ hai; which stemming thiếu trợ động từ.',
        vocab: [
          {
            match: 'drafting',
            lemma: 'draft',
            pos: 'v',
            ipa: '/drɑːft/',
            meaning: 'soạn thảo dự thảo',
          },
          {
            match: 'accelerate',
            lemma: 'accelerate',
            pos: 'v',
            ipa: '/əkˈsel.ə.reɪt/',
            meaning: 'đẩy nhanh, thúc đẩy',
          },
          {
            match: 'practices',
            lemma: 'practice',
            pos: 'n',
            ipa: '/ˈpræk.tɪs/',
            meaning: 'phương thức, tập quán canh tác',
          },
        ],
      },
    ],
  },
  {
    id: 'adv-v-vs-adj-n',
    order: 4,
    title: 'ADV + V và ADJ + N',
    shortTitle: 'ADV+V & ADJ+N',
    subtitle:
      'Phân biệt trạng từ bổ nghĩa động từ, tính từ bổ nghĩa danh từ và bẫy linking verbs.',
    accent: 'rose',
    theory: {
      summary:
        'Trạng từ (ADV) bổ nghĩa cho động từ thường hoặc tính từ, còn tính từ (ADJ) bổ nghĩa cho danh từ và đứng sau động từ nối (linking verbs). Cần đặc biệt cảnh giác với tính từ đuôi -ly và các cặp trạng từ khác nghĩa hoàn toàn.',
      rules: [
        {
          formula: 'ADV + V / V + O + ADV',
          explanation:
            'Dùng trạng từ để mô tả cách thức hoặc mức độ của động từ thường.',
          example: 'dramatically improved employability; resolve the outage efficiently',
        },
        {
          formula: 'ADJ + Noun',
          explanation:
            'Dùng tính từ ngay trước danh từ để miêu tả tính chất của danh từ đó.',
          example: 'a sharp drop in retail sales',
        },
        {
          formula: 'Linking Verbs (remain, prove, become, seem, grow, appear) + ADJ',
          explanation:
            'Động từ nối liên kết chủ ngữ với trạng thái của nó nên theo sau là tính từ, không dùng trạng từ.',
          example: 'remain skeptical; proved remarkably beneficial',
        },
        {
          formula: 'make / find / keep / render + Object + ADJ',
          explanation:
            'Các động từ gây khiến hoặc nhận định cần tính từ làm bổ ngữ mô tả trạng thái của tân ngữ.',
          example: 'make inner-city housing unaffordable',
        },
        {
          formula: 'Tính từ đuôi -ly & Cặp trạng từ dễ nhầm nghĩa',
          explanation:
            'costly, timely, friendly, likely là tính từ. Phân biệt hard (chăm chỉ) vs hardly (hầu như không), close (gần) vs closely (sát sao), high (cao vật lý) vs highly (rất/cao độ), wide (rộng mở) vs widely (rộng rãi), late (muộn) vs lately (gần đây).',
          example: 'proved costly; work hard; monitor closely; widely adopted',
        },
      ],
      traps: [
        {
          trap: 'Chọn trạng từ đuôi -ly ngay sau linking verbs như remain, prove, become (VD: remain skeptically).',
          fix: 'Nhận diện nhóm linking verbs và kiểm tra xem từ cần điền mô tả chủ ngữ hay không; nếu có thì bắt buộc dùng ADJ.',
        },
        {
          trap: 'Loại bỏ costly, timely, friendly ở vị trí tính từ vì nhầm đuôi -ly là trạng từ.',
          fix: 'Ghi nhớ costly (đắt đỏ), timely (kịp thời), friendly (thân thiện), likely (có khả năng) là tính từ đích thực.',
        },
        {
          trap: 'Nhầm nghĩa cặp trạng từ gần mặt chữ (work hardly thay vì work hard; monitor close thay vì monitor closely).',
          fix: 'Học theo cụm cố định: work hard, monitor closely, highly specialized, widely adopted, noticed ... lately.',
        },
      ],
    },
    questions: [
      {
        id: 't4-q1',
        topicId: 'adv-v-vs-adj-n',
        level: 'warmup',
        difficulty: 'Nhận biết',
        theme: 'Công nghệ',
        passage:
          'The cybersecurity team worked overnight to [[resolve]] the server outage ______.',
        options: ['efficiency', 'efficient', 'inefficient', 'efficiently'],
        correctIndex: 3,
        explanation:
          'Cần trạng từ efficiently để bổ nghĩa cho động từ thường resolve (khắc phục sự cố một cách hiệu quả).',
        distractorNotes:
          'efficiency là danh từ; efficient và inefficient là tính từ nên không bổ nghĩa trực tiếp cho động từ resolve.',
        vocab: [
          {
            match: 'resolve',
            lemma: 'resolve',
            pos: 'v',
            ipa: '/rɪˈzɒlv/',
            meaning: 'giải quyết, khắc phục',
          },
        ],
      },
      {
        id: 't4-q2',
        topicId: 'adv-v-vs-adj-n',
        level: 'warmup',
        difficulty: 'Nhận biết',
        theme: 'Kinh tế',
        passage:
          'Analysts recorded a ______ drop in retail sales after fuel prices [[surged]].',
        options: ['sharply', 'sharp', 'sharpen', 'sharpness'],
        correctIndex: 1,
        explanation:
          'Trước danh từ drop cần một tính từ (a sharp drop: sự sụt giảm mạnh).',
        distractorNotes:
          'sharply là trạng từ không đứng trực tiếp bổ nghĩa cho danh từ; sharpen là động từ; sharpness là danh từ.',
        vocab: [
          {
            match: 'surged',
            lemma: 'surge',
            pos: 'v',
            ipa: '/sɜːdʒ/',
            meaning: 'tăng vọt',
          },
        ],
      },
      {
        id: 't4-q3',
        topicId: 'adv-v-vs-adj-n',
        level: 'warmup',
        difficulty: 'Thông hiểu',
        theme: 'Khoa học',
        passage:
          'Despite several promising [[prototypes]], many battery engineers remain ______ about solid-state timelines.',
        options: ['skepticism', 'skeptically', 'skeptical', 'skeptic'],
        correctIndex: 2,
        explanation:
          'Remain là linking verb (động từ nối) nên theo sau phải là tính từ skeptical để mô tả thái độ của chủ ngữ engineers.',
        distractorNotes:
          'skeptically là bẫy trạng từ sau động từ nối; skepticism và skeptic là danh từ không phù hợp cấu trúc remain + ADJ about.',
        vocab: [
          {
            match: 'prototypes',
            lemma: 'prototype',
            pos: 'n',
            ipa: '/ˈprəʊ.tə.taɪp/',
            meaning: 'nguyên mẫu thử nghiệm',
          },
        ],
      },
      {
        id: 't4-q4',
        topicId: 'adv-v-vs-adj-n',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Giáo dục',
        passage:
          'Over the past five years, vocational colleges have partnered with local manufacturers to modernize workshop training. By combining classroom theory with paid factory placements, these programs have ______ improved graduate employability. Employers report that new hires now require far less [[supervision]] and adapt faster to [[automated]] [[machinery]].',
        options: ['dramatically', 'dramatic', 'drama', 'dramatize'],
        correctIndex: 0,
        explanation:
          'Vị trí giữa trợ động từ have và động từ chính improved cần trạng từ dramatically để bổ nghĩa cho động từ improved.',
        distractorNotes:
          'dramatic là tính từ; drama là danh từ; dramatize là động từ nên đều sai chức năng ngữ pháp.',
        vocab: [
          {
            match: 'supervision',
            lemma: 'supervision',
            pos: 'n',
            ipa: '/ˌsuː.pəˈvɪʒ.ən/',
            meaning: 'sự giám sát, hướng dẫn',
          },
          {
            match: 'automated',
            lemma: 'automated',
            pos: 'adj',
            ipa: '/ˈɔː.tə.meɪ.tɪd/',
            meaning: 'tự động hóa',
          },
          {
            match: 'machinery',
            lemma: 'machinery',
            pos: 'n',
            ipa: '/məˈʃiː.nər.i/',
            meaning: 'máy móc thiết bị (không đếm được)',
          },
        ],
      },
      {
        id: 't4-q5',
        topicId: 'adv-v-vs-adj-n',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Sức khỏe',
        passage:
          'Chronic sleep deprivation affects memory, concentration, and emotional balance among high school students. Seeking a practical solution, several districts delayed morning bell times by forty-five minutes last autumn. Preliminary surveys show that the schedule change proved remarkably ______ for both attendance and academic focus. School boards are now reviewing transport [[logistics]] before making the shift [[permanent]] across the [[province]].',
        options: ['beneficially', 'benefit', 'beneficiary', 'beneficial'],
        correctIndex: 3,
        explanation:
          'Động từ nối prove (tỏ ra, chứng tỏ là) đi với tính từ beneficial, có trạng từ remarkably bổ nghĩa phía trước.',
        distractorNotes:
          'beneficially là bẫy trạng từ sau linking verb; benefit và beneficiary là danh từ không phù hợp sau remarkably.',
        vocab: [
          {
            match: 'logistics',
            lemma: 'logistics',
            pos: 'n',
            ipa: '/ləˈdʒɪs.tɪks/',
            meaning: 'khâu hậu cần, điều phối vận chuyển',
          },
          {
            match: 'permanent',
            lemma: 'permanent',
            pos: 'adj',
            ipa: '/ˈpɜː.mə.nənt/',
            meaning: 'lâu dài, vĩnh viễn',
          },
          {
            match: 'province',
            lemma: 'province',
            pos: 'n',
            ipa: '/ˈprɒv.ɪns/',
            meaning: 'tỉnh thành',
          },
        ],
      },
      {
        id: 't4-q6',
        topicId: 'adv-v-vs-adj-n',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Đô thị',
        passage:
          'Rapid urban expansion has pushed residential rents far beyond the budget of entry-level workers in major hubs. Without stronger zoning reforms, speculative investment will continue to make inner-city housing ______ for young families. Municipal leaders are therefore exploring cooperative land trusts to [[curtail]] price spikes and preserve [[diverse]] [[neighborhoods]].',
        options: ['unaffordably', 'unaffordable', 'affordability', 'afford'],
        correctIndex: 1,
        explanation:
          'Cấu trúc make + Object (inner-city housing) + ADJ (unaffordable) diễn tả việc làm cho nhà ở nội đô trở nên quá đắt đỏ.',
        distractorNotes:
          'unaffordably là trạng từ sai cấu trúc make + O + ADJ; affordability là danh từ; afford là động từ.',
        vocab: [
          {
            match: 'curtail',
            lemma: 'curtail',
            pos: 'v',
            ipa: '/kɜːˈteɪl/',
            meaning: 'cắt giảm, kìm hãm',
          },
          {
            match: 'diverse',
            lemma: 'diverse',
            pos: 'adj',
            ipa: '/daɪˈvɜːs/',
            meaning: 'đa dạng',
          },
          {
            match: 'neighborhoods',
            lemma: 'neighborhood',
            pos: 'n',
            ipa: '/ˈneɪ.bə.hʊd/',
            meaning: 'khu dân cư',
          },
        ],
      },
      {
        id: 't4-q7',
        topicId: 'adv-v-vs-adj-n',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Nghề nghiệp',
        passage:
          'Securing funding for independent documentary films requires patience and persuasive storytelling. Although the young director worked ______ for three years to interview coastal fishermen, several broadcasters initially rejected her pitch. She eventually won a regional arts grant that allowed the crew to complete [[post-production]]. The finished film later earned [[acclaim]] at international festivals for its [[unflinching]] portrayal of climate migration.',
        options: ['hard', 'hardly', 'hardship', 'harden'],
        correctIndex: 0,
        explanation:
          'Trạng từ hard (chăm chỉ, nỗ lực) bổ nghĩa cho động từ worked, khớp với mệnh đề tương phản Although và khoảng thời gian ba năm.',
        distractorNotes:
          'hardly nghĩa là hầu như không (trái ngược hoàn toàn ngữ cảnh); hardship là danh từ; harden là động từ.',
        vocab: [
          {
            match: 'post-production',
            lemma: 'post-production',
            pos: 'n',
            ipa: '/ˌpəʊst.prəˈdʌk.ʃən/',
            meaning: 'giai đoạn hậu kỳ (phim ảnh)',
          },
          {
            match: 'acclaim',
            lemma: 'acclaim',
            pos: 'n',
            ipa: '/əˈkleɪm/',
            meaning: 'sự ca ngợi, tán dương',
          },
          {
            match: 'unflinching',
            lemma: 'unflinching',
            pos: 'adj',
            ipa: '/ʌnˈflɪn.tʃɪŋ/',
            meaning: 'thẳng thắn, không né tránh',
          },
        ],
      },
      {
        id: 't4-q8',
        topicId: 'adv-v-vs-adj-n',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Đô thị',
        passage:
          'Ignoring routine bridge inspections might save municipal departments small sums in the short term. However, postponing minor structural repairs almost always proves far more ______ once steel cables begin to corrode. Recent audits revealed that emergency reconstructions cost nearly four times as much as [[preventive]] maintenance. Transport ministries are now [[mandating]] annual sensor checks to [[safeguard]] aging infrastructure.',
        options: ['cost', 'costliness', 'costly', 'costing'],
        correctIndex: 2,
        explanation:
          'Sau linking verb proves và cụm so sánh far more cần một tính từ: costly (tốn kém) là tính từ dù có đuôi -ly.',
        distractorNotes:
          'cost là danh từ/động từ; costliness là danh từ; costing là phân từ không dùng sau far more trong cấu trúc proves + ADJ.',
        vocab: [
          {
            match: 'preventive',
            lemma: 'preventive',
            pos: 'adj',
            ipa: '/prɪˈven.tɪv/',
            meaning: 'mang tính phòng ngừa',
            note: 'preventive maintenance: bảo trì phòng ngừa',
          },
          {
            match: 'mandating',
            lemma: 'mandate',
            pos: 'v',
            ipa: '/mænˈdeɪt/',
            meaning: 'quy định bắt buộc',
          },
          {
            match: 'safeguard',
            lemma: 'safeguard',
            pos: 'v',
            ipa: '/ˈseɪf.ɡɑːd/',
            meaning: 'bảo vệ an toàn',
          },
        ],
      },
      {
        id: 't4-q9',
        topicId: 'adv-v-vs-adj-n',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Khoa học',
        passage:
          'Volcanologists station thermal cameras and gas spectrometers around active craters months before an eruption occurs. By monitoring seismic tremors ______, specialists can detect subtle shifts in underground magma pressure. Early anomalies allow civil defense agencies to issue [[evacuation]] advisories well ahead of ashfall. This [[vigilant]] approach has saved countless lives across densely populated Pacific [[archipelagos]].',
        options: ['close', 'closeness', 'closely', 'closed'],
        correctIndex: 2,
        explanation:
          'Cụm động từ cố định monitor closely (theo dõi sát sao, cẩn trọng) cần trạng từ closely.',
        distractorNotes:
          'close khi làm trạng từ chỉ khoảng cách vật lý gần (VD: stand close), không mang nghĩa theo dõi cẩn mật; closeness là danh từ; closed là tính từ.',
        vocab: [
          {
            match: 'evacuation',
            lemma: 'evacuation',
            pos: 'n',
            ipa: '/ɪˌvæk.juˈeɪ.ʃən/',
            meaning: 'cuộc sơ tán',
          },
          {
            match: 'vigilant',
            lemma: 'vigilant',
            pos: 'adj',
            ipa: '/ˈvɪdʒ.ɪ.lənt/',
            meaning: 'cảnh giác cao độ',
          },
          {
            match: 'archipelagos',
            lemma: 'archipelago',
            pos: 'n',
            ipa: '/ˌɑː.kɪˈpel.ə.ɡəʊ/',
            meaning: 'quần đảo',
          },
        ],
      },
      {
        id: 't4-q10',
        topicId: 'adv-v-vs-adj-n',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Công nghệ',
        passage:
          'Semiconductor fabrication plants depend on ultra-clean rooms where even microscopic dust particles can ruin silicon wafers. Operating lithographic equipment therefore demands ______ specialized technicians trained in precision optics and chemical safety. Universities have begun co-designing laboratory modules with chipmakers to close the national talent [[shortage]]. Graduates who master these [[stringent]] protocols often receive multiple job offers before [[commencement]].',
        options: ['high', 'highly', 'height', 'heighten'],
        correctIndex: 1,
        explanation:
          'Trạng từ mức độ highly (rất, ở trình độ cao) bổ nghĩa cho tính từ phân từ specialized (highly specialized technicians).',
        distractorNotes:
          'high chỉ độ cao vật lý (fly high) chứ không bổ nghĩa mức độ cho tính từ; height là danh từ; heighten là động từ.',
        vocab: [
          {
            match: 'shortage',
            lemma: 'shortage',
            pos: 'n',
            ipa: '/ˈʃɔː.tɪdʒ/',
            meaning: 'sự thiếu hụt',
          },
          {
            match: 'stringent',
            lemma: 'stringent',
            pos: 'adj',
            ipa: '/ˈstrɪn.dʒənt/',
            meaning: 'nghiêm ngặt, khắt khe',
          },
          {
            match: 'commencement',
            lemma: 'commencement',
            pos: 'n',
            ipa: '/kəˈmens.mənt/',
            meaning: 'lễ tốt nghiệp (hoặc sự khởi đầu)',
          },
        ],
      },
      {
        id: 't4-q11',
        topicId: 'adv-v-vs-adj-n',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Môi trường',
        passage:
          'Plastic bottle deposit schemes encourage shoppers to return empty containers to automated kiosks for instant refunds. Although the policy has been ______ adopted across northern Europe, several developing cities still hesitate due to initial setup costs. Pilot projects in coastal tourist towns, however, achieved an eighty-percent collection rate within their first summer. Environmental groups view these results as [[compelling]] proof that financial [[incentives]] outperform voluntary [[pledges]].',
        options: ['wide', 'width', 'widen', 'widely'],
        correctIndex: 3,
        explanation:
          'Trạng từ widely (rộng rãi, phổ biến) bổ nghĩa cho động từ phân từ adopted (has been widely adopted).',
        distractorNotes:
          'wide khi làm trạng từ chỉ dùng trong cụm cố định như wide open, wide awake; width là danh từ; widen là động từ.',
        vocab: [
          {
            match: 'compelling',
            lemma: 'compelling',
            pos: 'adj',
            ipa: '/kəmˈpel.ɪŋ/',
            meaning: 'đầy sức thuyết phục',
          },
          {
            match: 'incentives',
            lemma: 'incentive',
            pos: 'n',
            ipa: '/ɪnˈsen.tɪv/',
            meaning: 'động lực, chính sách khuyến khích',
          },
          {
            match: 'pledges',
            lemma: 'pledge',
            pos: 'n',
            ipa: '/pledʒ/',
            meaning: 'lời cam kết',
          },
        ],
      },
      {
        id: 't4-q12',
        topicId: 'adv-v-vs-adj-n',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Văn hóa',
        passage:
          'Traditional vinyl records were once dismissed as an outdated format destined to disappear alongside cassette tapes. Yet independent music shops have noticed a surprising surge in teenage buyers ______. Many young listeners say that holding physical album sleeves encourages deeper concentration than streaming playlists in the background. Record labels have responded by [[reissuing]] classic albums and investing in [[boutique]] pressing [[plants]].',
        options: ['lately', 'late', 'later', 'lateness'],
        correctIndex: 0,
        explanation:
          'Trạng từ lately (gần đây) đi rất tự nhiên với thì hiện tại hoàn thành have noticed để chỉ xu hướng mới nổi gần đây.',
        distractorNotes:
          'late nghĩa là muộn/trễ (sai nghĩa); later nghĩa là sau đó (không khớp thì hiện tại hoàn thành); lateness là danh từ.',
        vocab: [
          {
            match: 'reissuing',
            lemma: 'reissue',
            pos: 'v',
            ipa: '/ˌriːˈɪʃ.uː/',
            meaning: 'tái bản, phát hành lại',
          },
          {
            match: 'boutique',
            lemma: 'boutique',
            pos: 'adj',
            ipa: '/buːˈtiːk/',
            meaning: 'quy mô nhỏ nhưng chuyên biệt, cao cấp',
          },
          {
            match: 'plants',
            lemma: 'plant',
            pos: 'n',
            ipa: '/plɑːnt/',
            meaning: 'nhà máy, xưởng sản xuất',
            note: 'pressing plant: xưởng ép đĩa than',
          },
        ],
      },
    ],
  },
];
