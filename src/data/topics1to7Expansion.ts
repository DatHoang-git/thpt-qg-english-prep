import type { TopicExpansion } from '../types/quiz';

export const topics1to7Expansion: TopicExpansion[] = [
  {
    topicId: 'adj-order',
    title: 'Trật tự từ, Tính từ & Cụm danh từ mở rộng',
    shortTitle: 'Trật tự từ & Cụm N',
    subtitle:
      'OSASCOMP, ADV+ADJ+N, tính từ ghép gạch nối, vị trí enough/so/such/too và bổ ngữ sau đại từ bất định.',
    theory: {
      summary:
        'Cụm danh từ học thuật trong đề THPT QG mở rộng từ trật tự OSASCOMP và ADV + ADJ + N sang tính từ ghép gạch nối, vị trí từ chỉ mức độ (enough, so, such, too, far more) và bổ ngữ đứng sau đại từ bất định.',
      rules: [
        {
          formula: 'OSASCOMP + Noun & ADV + ADJ + [Classifying ADJ] + Noun',
          explanation:
            'Tính từ đi theo thứ tự Opinion - Size - Age - Shape - Color - Origin - Material - Purpose; trạng từ bổ nghĩa tính từ đứng ngay trước tính từ, còn tính từ phân loại bám sát danh từ chính.',
          example: 'a surprisingly durable handmade Japanese oak bookshelf',
        },
        {
          formula: 'Compound Hyphenated Modifiers (Number-Unit số ít / N-ADJ / Phrase-with-hyphens)',
          explanation:
            'Tính từ ghép có gạch nối trước danh từ luôn giữ danh từ ở dạng số ít và đi thành một khối thống nhất (ten-minute, user-friendly, hand-painted, eco-conscious).',
          example: 'a ten-minute morning briefing; a user-friendly accounting tool',
        },
        {
          formula: 'so / too + ADJ + a/an + N(số ít) vs such + a/an + ADJ + N(số ít)',
          explanation:
            'Với so và too, tính từ đi trước mạo từ a/an rồi mới đến danh từ đếm được số ít; ngược lại such đứng trước cả cụm a/an + ADJ + N.',
          example: 'so fragile a porcelain vase; too lengthy a speech; such a cozy bakery',
        },
        {
          formula: 'ADJ / ADV + enough (+ to V) vs enough + (ADJ) + Noun',
          explanation:
            'enough luôn đứng sau tính từ hoặc trạng từ nhưng đứng trước danh từ (đếm được số nhiều hoặc không đếm được).',
          example: 'bright enough to read clearly; enough storage space',
        },
        {
          formula: 'something / someone / anyone / nothing + (ADV) + ADJ',
          explanation:
            'Tính từ bổ nghĩa cho đại từ bất định bắt buộc đặt ngay phía sau đại từ đó (post-positive modifier), không đặt phía trước.',
          example: 'something truly memorable for wedding guests',
        },
        {
          formula: 'far / much + more + ADJ + Noun',
          explanation:
            'Trạng từ nhấn mạnh so sánh (far, much, considerably) luôn đứng trước more/less rồi đến tính từ và cụm danh từ.',
          example: 'a much more reliable overnight delivery route',
        },
      ],
      traps: [
        {
          trap: 'Chèn tính từ miêu tả vào giữa cụm danh từ phân loại cố định hoặc dùng ADJ thay ADV trước tính từ (VD: surprising durable).',
          fix: 'Giữ nguyên khối danh từ phân loại (morning briefing, delivery route) và dùng ADV khi bổ nghĩa cho ADJ.',
        },
        {
          trap: 'Đặt enough trước tính từ (enough bright) hoặc chèn enough vào giữa cụm danh từ (storage enough space).',
          fix: 'Áp dụng cặp quy tắc cứng: ADJ + enough nhưng enough + Noun.',
        },
        {
          trap: 'Đặt mạo từ a/an trước so/too (a too lengthy speech) hoặc đặt tính từ trước a/an sau such (such cozy a bakery).',
          fix: 'Ghi nhớ hai khuôn chuẩn: so/too + ADJ + a/an + N và such + a/an + ADJ + N.',
        },
        {
          trap: 'Đặt tính từ trước đại từ bất định (memorable something) hoặc thêm -s vào danh từ trong tính từ ghép gạch nối (ten-minutes).',
          fix: 'Đưa tính từ ra sau something/anyone/nothing và giữ dạng số ít trong cụm gạch nối trước danh từ.',
        },
      ],
    },
    extraQuestions: [
      {
        id: 't1-q13',
        topicId: 'adj-order',
        level: 'warmup',
        difficulty: 'Thông hiểu',
        theme: 'Công nghệ',
        passage:
          'Engineers designed the portable water [[purifier]] to be ______ to fit inside a standard emergency [[backpack]].',
        options: [
          'compact enough',
          'enough compact',
          'compactness enough',
          'enough compactness',
        ],
        correctIndex: 0,
        explanation:
          'Cấu trúc ADJ + enough + to V đặt enough ngay sau tính từ compact ("đủ nhỏ gọn để vừa ba lô khẩn cấp").',
        distractorNotes:
          'enough compact sai vị trí enough trước tính từ; compactness là danh từ không phù hợp sau động từ nối to be.',
        vocab: [
          {
            match: 'purifier',
            lemma: 'purifier',
            pos: 'n',
            ipa: '/ˈpjʊə.rɪ.faɪ.ər/',
            meaning: 'thiết bị lọc sạch (nước, không khí)',
            note: 'Collocation: portable water purifier',
          },
          {
            match: 'backpack',
            lemma: 'backpack',
            pos: 'n',
            ipa: '/ˈbæk.pæk/',
            meaning: 'ba lô đeo vai',
          },
        ],
      },
      {
        id: 't1-q14',
        topicId: 'adj-order',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Đô thị',
        passage:
          'Passengers transferring at the central rail concourse often complain that decorative kiosks waste valuable walking space. Determined to improve daily comfort, transit architects asked commuters to suggest ______ that could occupy the mezzanine level instead. The winning [[proposal]] combines free phone-charging lockers with quiet reading alcoves and real-time platform [[monitors]]. Early trials indicate that travelers strongly favor functional [[amenities]] over flashy advertising screens.',
        options: [
          'practical something',
          'a practical something',
          'something genuinely practical',
          'genuinely practical something',
        ],
        correctIndex: 2,
        explanation:
          'Tính từ bổ nghĩa cho đại từ bất định (something, anyone, nothing) bắt buộc đứng phía sau: something + ADV + ADJ (something genuinely practical).',
        distractorNotes:
          'A, B và D đặt tính từ đứng trước đại từ bất định something; ngoài ra B còn thêm sai mạo từ a trước something.',
        vocab: [
          {
            match: 'proposal',
            lemma: 'proposal',
            pos: 'n',
            ipa: '/prəˈpəʊ.zəl/',
            meaning: 'bản đề xuất, phương án kiến nghị',
          },
          {
            match: 'monitors',
            lemma: 'monitor',
            pos: 'n',
            ipa: '/ˈmɒn.ɪ.tər/',
            meaning: 'màn hình hiển thị thông tin',
          },
          {
            match: 'amenities',
            lemma: 'amenity',
            pos: 'n',
            ipa: '/əˈmiː.nə.ti/',
            meaning: 'tiện ích công cộng',
            note: 'Thường dùng ở số nhiều: public / functional amenities',
          },
        ],
      },
      {
        id: 't1-q15',
        topicId: 'adj-order',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Khoa học',
        passage:
          'Studying melting ice shelves in the Antarctic requires ships capable of surviving sub-zero gales for months at a time. To replace its aging fleet, the oceanographic institute recently commissioned ______ equipped with autonomous underwater gliders. Onboard laboratories will process salinity readings immediately rather than shipping frozen [[specimens]] back to mainland ports. Climatologists expect the new [[craft]] to sharpen global sea-level [[forecasts]] dramatically.',
        options: [
          'a research state-of-the-art marine vessel',
          'a state-of-the-art marine research vessel',
          'a marine state-of-the-art research vessel',
          'a vessel state-of-the-art marine research',
        ],
        correctIndex: 1,
        explanation:
          'Tính từ ghép đánh giá state-of-the-art đứng trước cụm danh từ phân loại cố định marine research vessel (tàu nghiên cứu hải dương).',
        distractorNotes:
          'A và C tách rời khối phân loại marine research vessel; D đảo danh từ chính vessel lên đầu cụm.',
        vocab: [
          {
            match: 'specimens',
            lemma: 'specimen',
            pos: 'n',
            ipa: '/ˈspes.ɪ.mən/',
            meaning: 'mẫu vật nghiên cứu',
          },
          {
            match: 'craft',
            lemma: 'craft',
            pos: 'n',
            ipa: '/krɑːft/',
            meaning: 'tàu thuyền, phương tiện chuyên dụng',
          },
          {
            match: 'forecasts',
            lemma: 'forecast',
            pos: 'n',
            ipa: '/ˈfɔː.kɑːst/',
            meaning: 'bản dự báo',
            note: 'Collocation: sea-level / weather forecasts',
          },
        ],
      },
      {
        id: 't1-q16',
        topicId: 'adj-order',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Kinh tế',
        passage:
          'Smallholder coffee growers in the central highlands have spent five years refining slow-fermentation techniques for shade-grown beans. During last month\'s international cupping fair, one family cooperative presented ______ that specialty roasters from three continents reserved the entire harvest overnight. Buyers highlighted its bright citrus aroma and remarkably clean [[finish]]. Export associations now cite the cooperative as a [[blueprint]] for raising rural [[margins]].',
        options: [
          'so a distinctive roast',
          'such distinctive a roast',
          'a so distinctive roast',
          'so distinctive a roast',
        ],
        correctIndex: 3,
        explanation:
          'Cấu trúc nhấn mạnh trang trọng "so + ADJ + a/an + N(số ít) + that" yêu cầu trật tự chuẩn: so distinctive a roast.',
        distractorNotes:
          'A đặt mạo từ a ngay sau so; B đảo sai trật tự của such (đúng phải là such a distinctive roast); C đặt mạo từ a trước so.',
        vocab: [
          {
            match: 'finish',
            lemma: 'finish',
            pos: 'n',
            ipa: '/ˈfɪn.ɪʃ/',
            meaning: 'hậu vị (cà phê, trà)',
          },
          {
            match: 'blueprint',
            lemma: 'blueprint',
            pos: 'n',
            ipa: '/ˈbluː.prɪnt/',
            meaning: 'hình mẫu, bản thiết kế chuẩn mực',
          },
          {
            match: 'margins',
            lemma: 'margin',
            pos: 'n',
            ipa: '/ˈmɑː.dʒɪn/',
            meaning: 'biên lợi nhuận',
            note: 'Collocation: profit / rural margins',
          },
        ],
      },
      {
        id: 't1-q17',
        topicId: 'adj-order',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Môi trường',
        passage:
          'Wind turbines along the southern plains now produce record levels of clean electricity during breezy afternoons. Unfortunately, provincial substations still lack ______ to store surplus daytime output for calm evening hours. As a result, grid operators occasionally [[curtail]] turbine rotation to prevent voltage [[surges]]. Energy ministries are accelerating utility-scale storage tenders to eliminate this costly [[bottleneck]].',
        options: [
          'enough battery capacity',
          'battery enough capacity',
          'enough of battery capacity',
          'too enough battery capacity',
        ],
        correctIndex: 0,
        explanation:
          'enough đứng trước cụm danh từ không đếm được battery capacity ("đủ công suất lưu trữ pin").',
        distractorNotes:
          'B chèn enough vào giữa cụm danh từ ghép; C thừa giới từ of khi không có từ hạn định (the/their); D ghép sai too với enough.',
        vocab: [
          {
            match: 'curtail',
            lemma: 'curtail',
            pos: 'v',
            ipa: '/kɜːˈteɪl/',
            meaning: 'cắt giảm, hãm bớt',
          },
          {
            match: 'surges',
            lemma: 'surge',
            pos: 'n',
            ipa: '/sɜːdʒ/',
            meaning: 'sự tăng vọt đột ngột (điện áp)',
            note: 'Collocation: voltage surges',
          },
          {
            match: 'bottleneck',
            lemma: 'bottleneck',
            pos: 'n',
            ipa: '/ˈbɒt.əl.nek/',
            meaning: 'nút thắt cổ chai, điểm nghẽn',
          },
        ],
      },
      {
        id: 't1-q18',
        topicId: 'adj-order',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Sức khỏe',
        passage:
          'District hospitals in mountainous provinces have long sought modern magnetic imaging scanners to reduce patient referrals to major cities. However, replacing all diagnostic units simultaneously represented ______ for local health boards to approve without central treasury grants. Officials therefore [[devised]] a phased leasing scheme that spreads hardware fees over eight years. Physicians confirm that faster local imaging already shortens emergency [[triage]] and improves surgical [[outcomes]].',
        options: [
          'a too steep capital outlay',
          'too a steep capital outlay',
          'too steep a capital outlay',
          'so steep capital outlay',
        ],
        correctIndex: 2,
        explanation:
          'Cấu trúc "too + ADJ + a/an + N(số ít) + for O + to V" đặt tính từ steep trước mạo từ a và cụm danh từ capital outlay.',
        distractorNotes:
          'A đặt mạo từ a trước too; B tách too khỏi tính từ steep bằng a; D thiếu mạo từ a trước danh từ đếm được số ít outlay và không đi với for...to V.',
        vocab: [
          {
            match: 'devised',
            lemma: 'devise',
            pos: 'v',
            ipa: '/dɪˈvaɪz/',
            meaning: 'xây dựng, nghĩ ra (kế hoạch/cơ chế)',
          },
          {
            match: 'triage',
            lemma: 'triage',
            pos: 'n',
            ipa: '/ˈtriː.ɑːʒ/',
            meaning: 'quy trình phân loại bệnh nhân cấp cứu',
          },
          {
            match: 'outcomes',
            lemma: 'outcome',
            pos: 'n',
            ipa: '/ˈaʊt.kʌm/',
            meaning: 'kết quả điều trị',
            note: 'Collocation: surgical / clinical outcomes',
          },
        ],
      },
      {
        id: 't1-q19',
        topicId: 'adj-order',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Nghề nghiệp',
        passage:
          'Training aircraft maintenance technicians traditionally required grounding expensive commercial engines for hands-on disassembly drills. By introducing mixed-reality headsets with tactile feedback, the regional aviation academy established ______ for incoming apprentices. Trainees can rehearse complex turbine inspections repeatedly without risking accidental [[damage]] to real components. Airline recruiters report that graduates enter hangars with sharper [[troubleshooting]] instincts and higher [[confidence]].',
        options: [
          'a more far cost-effective training workflow',
          'a far more cost-effective training workflow',
          'a far cost-effective more training workflow',
          'a training far more cost-effective workflow',
        ],
        correctIndex: 1,
        explanation:
          'Trạng từ nhấn mạnh far đứng ngay trước more + tính từ ghép cost-effective, rồi đến cụm danh từ phân loại training workflow.',
        distractorNotes:
          'A đảo sai more trước far; C tách more ra sau tính từ; D xé lẻ cụm danh từ cố định training workflow.',
        vocab: [
          {
            match: 'damage',
            lemma: 'damage',
            pos: 'n',
            ipa: '/ˈdæm.ɪdʒ/',
            meaning: 'hư hại, tổn thất vật lý',
          },
          {
            match: 'troubleshooting',
            lemma: 'troubleshooting',
            pos: 'n',
            ipa: '/ˈtrʌb.əl.ʃuː.tɪŋ/',
            meaning: 'kỹ năng chẩn đoán và xử lý sự cố',
          },
          {
            match: 'confidence',
            lemma: 'confidence',
            pos: 'n',
            ipa: '/ˈkɒn.fɪ.dəns/',
            meaning: 'sự tự tin chuyên môn',
          },
        ],
      },
      {
        id: 't1-q20',
        topicId: 'adj-order',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Du lịch',
        passage:
          'Island tourism boards face growing scrutiny from conservationists worried about diesel generators and untreated sewage near coral reefs. Responding to stricter environmental charters, a hospitality consortium has teamed up with marine architects to construct ______ powered entirely by tidal micro-turbines. Guests will arrive via electric catamarans and dine on produce grown in vertical [[hydroponic]] gardens. Industry analysts view the project as a credible test of whether luxury travel can protect fragile marine [[ecosystems]] without sacrificing guest [[hospitality]].',
        options: [
          'a coastal carbon-neutral genuinely resort complex',
          'a resort genuinely carbon-neutral coastal complex',
          'a carbon-neutral coastal genuinely resort complex',
          'a genuinely carbon-neutral coastal resort complex',
        ],
        correctIndex: 3,
        explanation:
          'Trạng từ genuinely bổ nghĩa cho tính từ ghép carbon-neutral, đứng trước tính từ phân loại vị trí coastal và khối danh từ chính resort complex.',
        distractorNotes:
          'A và C đặt trạng từ genuinely sai vị trí sau tính từ; B tách rời danh từ ghép resort complex.',
        vocab: [
          {
            match: 'hydroponic',
            lemma: 'hydroponic',
            pos: 'adj',
            ipa: '/ˌhaɪ.drəˈpɒn.ɪk/',
            meaning: 'thủy canh (trồng cây không cần đất)',
          },
          {
            match: 'ecosystems',
            lemma: 'ecosystem',
            pos: 'n',
            ipa: '/ˈiː.kəʊ.sɪs.təm/',
            meaning: 'hệ sinh thái',
          },
          {
            match: 'hospitality',
            lemma: 'hospitality',
            pos: 'n',
            ipa: '/ˌhɒs.pɪˈtæl.ə.ti/',
            meaning: 'dịch vụ lưu trú và tiếp đón khách',
          },
        ],
      },
    ],
  },
  {
    topicId: 'articles',
    title: 'Mạo từ (Ø / the) & Từ hạn định',
    shortTitle: 'Mạo từ & Hạn định',
    subtitle:
      'Mạo từ Ø / the mở rộng kết hợp hệ thống từ hạn định và lượng từ trọng tâm: other/another, few/little, each/every, the number of vs a great deal of.',
    theory: {
      summary:
        'Ngoài phân biệt Ø (khái quát) và the (xác định), đề THPT QG khai thác sâu mạo từ với địa điểm chức năng (Ø hospital/college vs the), so sánh kép (the more..., the more...) và toàn bộ hệ từ hạn định, lượng từ theo tính đếm được và phạm vi đối tượng.',
      rules: [
        {
          formula: 'Ø (khái quát, đỉnh núi đơn, phương tiện sau by) vs the (có cụm giới hạn, sông/dãy núi, the + ADJ)',
          explanation:
            'Danh từ trừu tượng hoặc số nhiều nói chung dùng Ø; khi có cụm giới từ, mệnh đề quan hệ hoặc tên sông/dãy núi/nhóm người thì dùng the.',
          example: 'Ø Honesty earns trust vs the advice shared by my coach; Ø Mount Fuji vs the Danube River',
        },
        {
          formula: 'in / to Ø hospital / college / church (đúng chức năng) vs the + tòa nhà cụ thể',
          explanation:
            'Không dùng mạo từ khi nói đến mục đích chính của cơ sở (nhập viện, đi học đại học); dùng the khi đến thăm hoặc sửa chữa một tòa nhà cụ thể.',
          example: 'recovering in Ø hospital vs painting the hospital near the train station',
        },
        {
          formula: 'The + comparative ..., the + comparative ...',
          explanation:
            'Cấu trúc so sánh kép ("càng ... thì càng ...") bắt buộc có mạo từ the ở đầu cả hai vế.',
          example: 'The earlier students review their notes, the calmer they feel before exams.',
        },
        {
          formula: 'another + N(số ít) | other + N(số nhiều/KĐĐ) | the other (+ N) | others (đại từ số nhiều)',
          explanation:
            'another = một cái nữa bất kỳ; other đứng trước danh từ; others là đại từ đứng một mình thay cho other + N(số nhiều); the other chỉ phần còn lại xác định.',
          example: 'order another cup of tea; some cyclists ride solo, while others join weekend clubs',
        },
        {
          formula: 'few / a few + N(số nhiều) vs little / a little + N(không đếm được)',
          explanation:
            'few và little mang sắc thái phủ định (rất ít, không đủ); a few và a little mang sắc thái tích cực (có một ít đủ dùng).',
          example: 'had little patience left (hầu như không còn kiên nhẫn); shared a few helpful tips',
        },
        {
          formula: 'the number of + N(pl) + V(sg) | a large number of + N(pl) + V(pl) | a great deal of + N(KĐĐ) | each (2+) vs every (3+)',
          explanation:
            'Phân biệt chặt lượng từ đi với danh từ đếm được số nhiều (number of) và không đếm được (a great deal of); dùng each (không dùng every) trước of the two.',
          example: 'requires a good deal of patience; a large number of guests arrived early; each of the two twins won a medal',
        },
      ],
      traps: [
        {
          trap: 'Dùng "the" trước khái niệm chung (the honesty) hoặc dùng "a/an" trước danh từ không đếm được (an advice).',
          fix: 'Kiểm tra tính đếm được và xem danh từ có bị giới hạn ngữ cảnh hay không trước khi chọn Ø hay the.',
        },
        {
          trap: 'Nhầm other (tính từ hạn định, cần danh từ theo sau) với others (đại từ độc lập), hoặc dùng another với danh từ số nhiều.',
          fix: 'Nhìn ngay sau chỗ trống: có danh từ số ít chọn another; có danh từ số nhiều chọn other; không có danh từ và động từ số nhiều chọn others.',
        },
        {
          trap: 'Nhầm little/few (quá ít, gây hệ quả tiêu cực) với a little/a few, hoặc ghép a large number of với danh từ không đếm được.',
          fix: 'Đọc mạch nhân quả để phân biệt sắc thái tích cực/tiêu cực và kiểm tra danh từ sau chỗ trống đếm được hay không đếm được.',
        },
        {
          trap: 'Dùng "every of the two" hoặc chia động từ số nhiều cho "the number of + N(pl)".',
          fix: 'every KHÔNG bao giờ đứng trực tiếp trước "of"; còn "the number of" luôn đi với động từ chia số ít.',
        },
      ],
    },
    extraQuestions: [
      {
        id: 't2-q13',
        topicId: 'articles',
        level: 'warmup',
        difficulty: 'Thông hiểu',
        theme: 'Môi trường',
        passage:
          'After federal auditors uncovered years of illegal toxic [[dumping]], two factory executives were sentenced to ______ prison for environmental [[fraud]].',
        options: ['the', 'Ø', 'a', 'an'],
        correctIndex: 1,
        explanation:
          'Cụm cố định "sentenced to Ø prison" (bị kết án tù giam, đúng chức năng trừng phạt của nhà tù) không dùng mạo từ.',
        distractorNotes:
          'the prison chỉ dùng khi nói về tòa nhà nhà tù cụ thể (VD: visit the prison); a/an sai trong cụm cố định sentenced to prison.',
        vocab: [
          {
            match: 'dumping',
            lemma: 'dumping',
            pos: 'n',
            ipa: '/ˈdʌm.pɪŋ/',
            meaning: 'hành vi đổ thải trái phép',
            note: 'Collocation: illegal toxic dumping',
          },
          {
            match: 'fraud',
            lemma: 'fraud',
            pos: 'n',
            ipa: '/frɔːd/',
            meaning: 'hành vi gian lận, lừa đảo',
          },
        ],
      },
      {
        id: 't2-q14',
        topicId: 'articles',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Giáo dục',
        passage:
          'To encourage cross-disciplinary curiosity, the science high school has redesigned its Friday afternoon schedule. Students who complete their mandatory chemistry lab ahead of time may enroll in ______ elective workshop ranging from acoustic design to botanical sketching. Teachers notice that giving learners freedom to explore [[unfamiliar]] fields boosts classroom [[morale]]. By midterm, nearly seventy percent of tenth graders had earned an extra [[micro-credential]].',
        options: ['other', 'others', 'the others', 'another'],
        correctIndex: 3,
        explanation:
          'Trước danh từ đếm được số ít chưa xác định ("elective workshop") phải dùng từ hạn định another ("một hội thảo tự chọn khác").',
        distractorNotes:
          'other đi với danh từ số nhiều hoặc không đếm được; others và the others là đại từ đứng một mình, không đứng trước danh từ.',
        vocab: [
          {
            match: 'unfamiliar',
            lemma: 'unfamiliar',
            pos: 'adj',
            ipa: '/ˌʌn.fəˈmɪl.i.ər/',
            meaning: 'xa lạ, chưa quen thuộc',
          },
          {
            match: 'morale',
            lemma: 'morale',
            pos: 'n',
            ipa: '/məˈrɑːl/',
            meaning: 'tinh thần, sĩ khí học tập',
            note: 'Collocation: boost morale',
          },
          {
            match: 'micro-credential',
            lemma: 'micro-credential',
            pos: 'n',
            ipa: '/ˌmaɪ.krəʊ.krəˈden.ʃəl/',
            meaning: 'chứng chỉ kỹ năng ngắn hạn',
          },
        ],
      },
      {
        id: 't2-q15',
        topicId: 'articles',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Môi trường',
        passage:
          'For nearly five years, provincial authorities relied on voluntary corporate charters to clean up dyeing plants along the river basin. Because non-binding pledges produced ______ real improvement in water clarity, lawmakers finally abandoned soft recommendations and enacted mandatory discharge caps. Inspectors now conduct unannounced midnight checks using portable [[spectrometers]]. Plant owners who exceed legal thresholds face immediate operating [[suspensions]] and public [[disclosure]].',
        options: ['little', 'a little', 'few', 'a few'],
        correctIndex: 0,
        explanation:
          'improvement ở ngữ cảnh này là danh từ không đếm được và mạch nhân quả ("lawmakers finally abandoned soft recommendations") cần nghĩa phủ định "hầu như không có cải thiện thực chất" nên dùng little.',
        distractorNotes:
          'a little mang sắc thái tích cực (có cải thiện chút ít) lệch logic phải hủy bỏ cơ chế tự nguyện; few và a few chỉ đi với danh từ đếm được số nhiều.',
        vocab: [
          {
            match: 'spectrometers',
            lemma: 'spectrometer',
            pos: 'n',
            ipa: '/spekˈtrɒm.ɪ.tər/',
            meaning: 'máy quang phổ đo thành phần chất',
          },
          {
            match: 'suspensions',
            lemma: 'suspension',
            pos: 'n',
            ipa: '/səˈspen.ʃən/',
            meaning: 'lệnh đình chỉ hoạt động tạm thời',
          },
          {
            match: 'disclosure',
            lemma: 'disclosure',
            pos: 'n',
            ipa: '/dɪˈskləʊ.ʒər/',
            meaning: 'việc công khai thông tin vi phạm',
            note: 'Collocation: public disclosure',
          },
        ],
      },
      {
        id: 't2-q16',
        topicId: 'articles',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Kinh tế',
        passage:
          'Constructing a high-speed freight corridor across mountainous terrain involves far more than purchasing locomotives and steel rails. Project directors emphasize that tunneling safely through fractured limestone demands ______ specialized geotechnical expertise before a single track is laid. International consultants therefore spend months reviewing seismic [[surveys]] and groundwater drainage maps. Thorough upfront planning prevents costly structural [[revisions]] once heavy [[excavation]] begins.',
        options: [
          'a large number of',
          'several',
          'a great deal of',
          'many',
        ],
        correctIndex: 2,
        explanation:
          'expertise (chuyên môn) là danh từ không đếm được, nên chỉ lượng từ "a great deal of" kết hợp đúng ngữ pháp.',
        distractorNotes:
          'a large number of, several và many đều bắt buộc đi với danh từ đếm được số nhiều.',
        vocab: [
          {
            match: 'surveys',
            lemma: 'survey',
            pos: 'n',
            ipa: '/ˈsɜː.veɪ/',
            meaning: 'khảo sát địa chất, điều tra thực địa',
          },
          {
            match: 'revisions',
            lemma: 'revision',
            pos: 'n',
            ipa: '/rɪˈvɪʒ.ən/',
            meaning: 'sự chỉnh sửa, thay đổi thiết kế',
          },
          {
            match: 'excavation',
            lemma: 'excavation',
            pos: 'n',
            ipa: '/ˌek.skəˈveɪ.ʃən/',
            meaning: 'công tác đào hầm, khai quật',
          },
        ],
      },
      {
        id: 't2-q17',
        topicId: 'articles',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Công nghệ',
        passage:
          'Coastal municipalities are deploying dense networks of rooftop weather sensors to predict flash floods in real time. ______ accurate these hyperlocal rainfall models become, the more effectively rescue crews can pre-position drainage pumps before storms strike. Automated alerts also warn underground garage operators to seal floodgates thirty minutes ahead of peak [[runoff]]. Early data from three typhoon seasons confirms a dramatic drop in property [[claims]] and power [[outages]].',
        options: ['Ø More', 'The more', 'A more', 'Most'],
        correctIndex: 1,
        explanation:
          'Cấu trúc so sánh kép "The + so sánh hơn + S + V, the + so sánh hơn + S + V" bắt buộc dùng "The more" ở đầu vế thứ nhất để tương ứng với "the more effectively" ở vế sau.',
        distractorNotes:
          'Ø More thiếu mạo từ the bắt buộc; A more sai mạo từ bất định; Most là so sánh nhất không tạo cặp so sánh kép.',
        vocab: [
          {
            match: 'runoff',
            lemma: 'runoff',
            pos: 'n',
            ipa: '/ˈrʌn.ɒf/',
            meaning: 'dòng nước mưa chảy tràn trên bề mặt',
          },
          {
            match: 'claims',
            lemma: 'claim',
            pos: 'n',
            ipa: '/kleɪm/',
            meaning: 'hồ sơ yêu cầu bồi thường bảo hiểm',
            note: 'Collocation: property / insurance claims',
          },
          {
            match: 'outages',
            lemma: 'outage',
            pos: 'n',
            ipa: '/ˈaʊ.tɪdʒ/',
            meaning: 'sự cố mất điện',
            note: 'Collocation: power outages',
          },
        ],
      },
      {
        id: 't2-q18',
        topicId: 'articles',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Khoa học',
        passage:
          'Marine acousticians wanted to test whether commercial ferry noise disrupts whale communication across the narrow strait. Divers mounted synchronized hydrophones on ______ of the two opposing coral reefs to capture paired underwater recordings simultaneously. Comparing signal clarity between both stations revealed that slower vessel speeds cut low-frequency [[interference]] by half. Maritime agencies subsequently established voluntary [[slowdown]] zones during peak [[migration]] months.',
        options: ['every', 'whole', 'other', 'each'],
        correctIndex: 3,
        explanation:
          'Cấu trúc "each of the two + N(số nhiều)" dùng để chỉ từng đối tượng trong cặp hai rạn san hô đối diện nhau.',
        distractorNotes:
          'every không đứng trực tiếp trước giới từ of; whole và other không đi trong cấu trúc "of the two + N(số nhiều)" với nghĩa từng bên một.',
        vocab: [
          {
            match: 'interference',
            lemma: 'interference',
            pos: 'n',
            ipa: '/ˌɪn.təˈfɪə.rəns/',
            meaning: 'sự nhiễu sóng, cản trở tín hiệu âm thanh',
          },
          {
            match: 'slowdown',
            lemma: 'slowdown',
            pos: 'n',
            ipa: '/ˈsləʊ.daʊn/',
            meaning: 'sự giảm tốc độ bắt buộc hoặc tự nguyện',
          },
          {
            match: 'migration',
            lemma: 'migration',
            pos: 'n',
            ipa: '/maɪˈɡreɪ.ʃən/',
            meaning: 'mùa di cư của động vật',
          },
        ],
      },
      {
        id: 't2-q19',
        topicId: 'articles',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Đô thị',
        passage:
          'Dozens of neighborhood committees submitted competing priorities for how the city should repurpose vacant riverside plots. Some associations advocate converting the lots into shaded pocket parks, whereas ______ argue that community health clinics deserve top priority. Urban planners have scheduled open workshops to test hybrid designs that integrate green [[courtyards]] with ground-floor medical rooms. Civic leaders hope this [[inclusive]] dialogue will prevent prolonged [[disputes]] during zoning approval.',
        options: ['others', 'other', 'another', 'the other'],
        correctIndex: 0,
        explanation:
          'Cấu trúc đối chiếu nhóm không xác định trong số nhiều hội nhóm ("Dozens... Some ..., whereas others + V số nhiều: argue") đòi hỏi đại từ số nhiều others.',
        distractorNotes:
          'other cần danh từ theo sau; another và the other mang nghĩa số ít nên không hòa hợp với động từ số nhiều argue.',
        vocab: [
          {
            match: 'courtyards',
            lemma: 'courtyard',
            pos: 'n',
            ipa: '/ˈkɔːt.jɑːd/',
            meaning: 'khoảng sân trong có cây xanh',
          },
          {
            match: 'inclusive',
            lemma: 'inclusive',
            pos: 'adj',
            ipa: '/ɪnˈkluː.sɪv/',
            meaning: 'có tính bao trùm, lắng nghe mọi nhóm dân cư',
          },
          {
            match: 'disputes',
            lemma: 'dispute',
            pos: 'n',
            ipa: '/dɪˈspjuːt/',
            meaning: 'tranh chấp, bất đồng kéo dài',
          },
        ],
      },
      {
        id: 't2-q20',
        topicId: 'articles',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Văn hóa',
        passage:
          'Regional tourism statistics indicate a major shift toward slow cultural travel outside metropolitan hubs. According to museum attendance logs, ______ overseas visitors touring provincial lacquer workshops has doubled since direct regional flights opened last autumn. Local guilds have responded by training bilingual guides who explain traditional wood-curing methods in detail. Economists note that longer rural stays distribute tourism [[revenues]] more [[equitably]] across artisan [[households]].',
        options: [
          'a large number of',
          'a great deal of',
          'the number of',
          'the amount of',
        ],
        correctIndex: 2,
        explanation:
          'Chủ ngữ "the number of + danh từ đếm được số nhiều (overseas visitors)" đi với động từ chia số ít "has doubled" ("con số du khách quốc tế đã tăng gấp đôi").',
        distractorNotes:
          'a large number of đòi hỏi động từ số nhiều (have doubled); a great deal of và the amount of chỉ dùng cho danh từ không đếm được.',
        vocab: [
          {
            match: 'revenues',
            lemma: 'revenue',
            pos: 'n',
            ipa: '/ˈrev.ən.juː/',
            meaning: 'nguồn doanh thu',
          },
          {
            match: 'equitably',
            lemma: 'equitably',
            pos: 'adv',
            ipa: '/ˈek.wɪ.tə.bli/',
            meaning: 'một cách công bằng, đồng đều',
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
    ],
  },
  {
    topicId: 'noun-phrase-participle',
    title: 'Cụm danh từ, Phân từ & Mệnh đề phân từ',
    shortTitle: 'Phân từ & Rút gọn',
    subtitle:
      'Phân từ trước/sau danh từ, rút gọn mệnh đề quan hệ, mệnh đề phân từ đầu câu (V-ing / V-ed / Having V3 / Having been V3), cấu trúc With + O + Phân từ và lỗi phân từ treo.',
    theory: {
      summary:
        'Hệ thống phân từ không chỉ bổ nghĩa trong cụm danh từ và rút gọn mệnh đề quan hệ, mà còn tạo mệnh đề phân từ mở đầu câu để rút gọn mệnh đề trạng ngữ và cấu trúc With + O + V-ing/V-ed; điều kiện tiên quyết là chủ ngữ mệnh đề chính phải khớp với cụm phân từ.',
      rules: [
        {
          formula: 'V-ing / V-ed + Noun & Noun + V-ing / V-ed / to V (rút gọn MĐQH)',
          explanation:
            'V-ing chỉ chủ động hoặc gây cảm giác; V-ed/V3 chỉ bị động hoặc cảm nhận cảm giác; sau the first/last/only ưu tiên to V (chủ động) hoặc to be V3 (bị động).',
          example: 'a fascinating novel; hand-woven bamboo baskets; the first runner to cross the finish line',
        },
        {
          formula: 'V-ing, S + V (mệnh đề phân từ chủ động đồng thời / nguyên nhân)',
          explanation:
            'Đặt V-ing ở đầu câu khi hai hành động cùng chủ ngữ S diễn ra song song hoặc nối tiếp tức thời mang nghĩa chủ động.',
          example: 'Hearing thunder outside, Mai quickly closed all the balcony windows.',
        },
        {
          formula: 'V-ed / V3, S + V (mệnh đề phân từ bị động đầu câu)',
          explanation:
            'Dùng V-ed/V3 đầu câu khi chủ ngữ S chịu tác động hoặc ở trạng thái bị động.',
          example: 'Painted in deep indigo, the wooden gate stands out along the quiet lane.',
        },
        {
          formula: 'Having + V3, S + V (phân từ hoàn thành chủ động)',
          explanation:
            'Nhấn mạnh hành động chủ động đã hoàn tất TRƯỚC hành động ở mệnh đề chính cùng chủ ngữ S.',
          example: 'Having finished her violin recital, Lan bowed warmly to the hall.',
        },
        {
          formula: 'Having been + V3, S + V (phân từ hoàn thành bị động)',
          explanation:
            'Nhấn mạnh hành động bị động đã xảy ra và kết thúc TRƯỚC sự việc ở mệnh đề chính.',
          example: 'Having been postponed twice due to heavy rain, the concert finally took place on Sunday.',
        },
        {
          formula: 'With + Object + V-ing / V-ed & Quy tắc khớp chủ ngữ (tránh Dangling Participle)',
          explanation:
            'Cấu trúc With + O + V-ing (chủ động) / V-ed (bị động) diễn tả bối cảnh đi kèm. Mọi mệnh đề phân từ đầu câu đều bắt buộc có chủ ngữ chính sau dấu phẩy khớp trực tiếp với tác nhân/đối tượng của phân từ.',
          example: 'With autumn breezes blowing gently, kite flyers gathered on the hilltop.',
        },
      ],
      traps: [
        {
          trap: 'Chọn động từ chia thì cho vị trí rút gọn mệnh đề quan hệ hoặc dùng bị động cho nội động từ (VD: problems arisen overnight).',
          fix: 'Kiểm tra động từ chính của câu trước; nội động từ chỉ sự phát sinh luôn rút gọn bằng V-ing (arising overnight).',
        },
        {
          trap: 'Lỗi phân từ treo (dangling participle): viết "Having baked the sponge cake, the kitchen smelled wonderful".',
          fix: 'Hỏi ngay "Ai thực hiện hành động trong phân từ?" và đặt chính chủ thể đó ngay sau dấu phẩy ("the pastry chef set the table").',
        },
        {
          trap: 'Nhầm Having + V3 (chủ động) với Having been + V3 (bị động) khi chủ ngữ đứng sau là vật chịu tác động.',
          fix: 'Kiểm tra xem chủ ngữ sau dấu phẩy tự làm hay bị làm; nếu bị tác động trước đó thì phải có "been" (Having been + V3).',
        },
        {
          trap: 'Dùng động từ chia thì ngay sau cấu trúc "With + Object + ..." (VD: With breezes blow).',
          fix: 'Sau With + Object chỉ dùng phân từ (V-ing nếu chủ động, V-ed/V3 nếu bị động), không dùng động từ chia thì.',
        },
      ],
    },
    extraQuestions: [
      {
        id: 't3-q13',
        topicId: 'noun-phrase-participle',
        level: 'warmup',
        difficulty: 'Thông hiểu',
        theme: 'Du lịch',
        passage:
          '______ directly into a sandstone cliff overlooking the emerald bay, the historic [[monastery]] draws [[architects]] from across the region.',
        options: ['Carving', 'Having carved', 'Carved', 'To carve'],
        correctIndex: 2,
        explanation:
          'Chủ ngữ mệnh đề chính là "the historic monastery" (ngôi tu viện được chạm khắc vào vách đá, nghĩa bị động), nên mệnh đề phân từ đầu câu dùng quá khứ phân từ Carved.',
        distractorNotes:
          'Carving, Having carved và To carve đều mang nghĩa chủ động, khiến câu bị vô lý (tu viện tự chạm khắc).',
        vocab: [
          {
            match: 'monastery',
            lemma: 'monastery',
            pos: 'n',
            ipa: '/ˈmɒn.ə.stər.i/',
            meaning: 'tu viện',
          },
          {
            match: 'architects',
            lemma: 'architect',
            pos: 'n',
            ipa: '/ˈɑː.kɪ.tekt/',
            meaning: 'kiến trúc sư',
          },
        ],
      },
      {
        id: 't3-q14',
        topicId: 'noun-phrase-participle',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Công nghệ',
        passage:
          'Electric scooter batteries can overheat rapidly if a damaged cell begins to leak internal current. ______ subtle temperature spikes inside the lithium pack, the onboard [[microcontroller]] automatically isolates faulty modules before smoke can form. Manufacturers pair this smart cutoff with fire-resistant casing to protect urban [[commuters]]. Independent safety labs confirm that the [[layered]] defense slashes battery fire incidents dramatically.',
        options: ['Detecting', 'Detected', 'Been detecting', 'To be detected'],
        correctIndex: 0,
        explanation:
          'Chủ ngữ "the onboard microcontroller" chủ động phát hiện nhiệt độ tăng đột biến rồi lập tức ngắt mạch, nên dùng phân từ hiện tại chủ động Detecting.',
        distractorNotes:
          'Detected và To be detected mang nghĩa bị động (sai chủ thể); Been detecting sai cấu tạo ngữ pháp.',
        vocab: [
          {
            match: 'microcontroller',
            lemma: 'microcontroller',
            pos: 'n',
            ipa: '/ˌmaɪ.krəʊ.kənˈtrəʊ.lər/',
            meaning: 'vi điều khiển tích hợp',
          },
          {
            match: 'commuters',
            lemma: 'commuter',
            pos: 'n',
            ipa: '/kəˈmjuː.tər/',
            meaning: 'người đi làm hằng ngày',
          },
          {
            match: 'layered',
            lemma: 'layered',
            pos: 'adj',
            ipa: '/ˈleɪ.əd/',
            meaning: 'đa tầng, nhiều lớp bảo vệ',
          },
        ],
      },
      {
        id: 't3-q15',
        topicId: 'noun-phrase-participle',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Nghề nghiệp',
        passage:
          'International textile buyers now audit factories thoroughly to verify fair wages and safe chemical disposal. ______ six years inspecting garment supply chains across Southeast Asia, Minh felt ready to launch her own independent [[compliance]] consultancy. Within twelve months, her small agency had signed advisory contracts with four European apparel brands. She credits her rapid [[credibility]] to practical factory-floor experience rather than textbook [[theory]].',
        options: ['Spent', 'Having been spent', 'Being spent', 'Having spent'],
        correctIndex: 3,
        explanation:
          'Hành động dành 6 năm kiểm toán diễn ra và hoàn tất TRƯỚC thời điểm Minh tự tin mở công ty (chủ động, cùng chủ ngữ Minh), nên dùng phân từ hoàn thành Having spent.',
        distractorNotes:
          'Spent, Having been spent và Being spent đều là dạng bị động, không khớp với chủ ngữ người Minh.',
        vocab: [
          {
            match: 'compliance',
            lemma: 'compliance',
            pos: 'n',
            ipa: '/kəmˈplaɪ.əns/',
            meaning: 'sự tuân thủ tiêu chuẩn và quy định',
            note: 'Collocation: compliance consultancy / audit',
          },
          {
            match: 'credibility',
            lemma: 'credibility',
            pos: 'n',
            ipa: '/ˌkred.əˈbɪl.ə.ti/',
            meaning: 'uy tín chuyên môn',
          },
          {
            match: 'theory',
            lemma: 'theory',
            pos: 'n',
            ipa: '/ˈθɪə.ri/',
            meaning: 'lý thuyết suông',
          },
        ],
      },
      {
        id: 't3-q16',
        topicId: 'noun-phrase-participle',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Môi trường',
        passage:
          'Highland valleys fed by seasonal snowpack are experiencing unpredictable water swings as winter temperatures climb. With glacial meltwater ______ at nearly twice the pace recorded thirty years ago, downstream towns are rushing to build reinforced [[retention]] basins. Hydrologists warn that uncontained spring surges could wash out rural bridges and contaminate irrigation [[canals]]. Coordinated regional planning is therefore vital to safeguard mountain [[watersheds]].',
        options: ['rises', 'rising', 'risen', 'to rise'],
        correctIndex: 1,
        explanation:
          'Cấu trúc độc lập "With + Object (glacial meltwater) + V-ing (rising)" diễn tả hiện tượng chủ động đang diễn tiến làm nguyên nhân cho mệnh đề chính.',
        distractorNotes:
          'rises là động từ chia thì sai sau giới từ With; risen là phân từ bị động/hoàn tất không diễn tả tốc độ đang dâng lên; to rise chỉ mục đích tương lai.',
        vocab: [
          {
            match: 'retention',
            lemma: 'retention',
            pos: 'n',
            ipa: '/rɪˈten.ʃən/',
            meaning: 'hồ điều tiết giữ nước lũ',
            note: 'Collocation: retention basin',
          },
          {
            match: 'canals',
            lemma: 'canal',
            pos: 'n',
            ipa: '/kəˈnæl/',
            meaning: 'kênh dẫn nước tưới tiêu',
          },
          {
            match: 'watersheds',
            lemma: 'watershed',
            pos: 'n',
            ipa: '/ˈwɔː.tə.ʃed/',
            meaning: 'lưu vực sông suối',
          },
        ],
      },
      {
        id: 't3-q17',
        topicId: 'noun-phrase-participle',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Sức khỏe',
        passage:
          'Transporting biological tissue specimens from remote field clinics to central hospitals requires strict thermal control. With all clinical vials safely ______ inside nitrogen-cooled vaults, laboratory directors authorized the final genomic [[sequencing]] phase. Automated barcode scanners tracked every container from arrival to cold storage without a single temperature [[breach]]. Researchers anticipate that the resulting dataset will accelerate targeted [[therapies]] for rare tropical fevers.',
        options: ['securing', 'were secured', 'secured', 'to secure'],
        correctIndex: 2,
        explanation:
          'Cấu trúc "With + Object (all clinical vials) + V-ed/V3 (secured)" mang nghĩa bị động ("khi toàn bộ lọ mẫu đã được bảo quản an toàn trong kho lạnh").',
        distractorNotes:
          'securing mang nghĩa chủ động; were secured là động từ chia thì sai sau With; to secure sai sắc thái hoàn tất bị động.',
        vocab: [
          {
            match: 'sequencing',
            lemma: 'sequencing',
            pos: 'n',
            ipa: '/ˈsiː.kwən.sɪŋ/',
            meaning: 'quá trình giải trình tự gen',
            note: 'Collocation: genomic sequencing',
          },
          {
            match: 'breach',
            lemma: 'breach',
            pos: 'n',
            ipa: '/briːtʃ/',
            meaning: 'sự vi phạm, sai lệch ngưỡng an toàn',
          },
          {
            match: 'therapies',
            lemma: 'therapy',
            pos: 'n',
            ipa: '/ˈθer.ə.pi/',
            meaning: 'liệu pháp điều trị',
          },
        ],
      },
      {
        id: 't3-q18',
        topicId: 'noun-phrase-participle',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Giáo dục',
        passage:
          'Applications for the national STEM fellowship reached an all-time high this spring, forcing reviewers to work late into the evening. Having evaluated over three hundred research essays in a single week, ______. Successful nominees will receive full laboratory [[stipends]] alongside personalized mentorship from senior [[investigators]]. Unsuccessful candidates will still receive detailed written [[critiques]] to strengthen future submissions.',
        options: [
          'the admissions committee finally published the shortlist on Friday afternoon',
          'the shortlist was finally published by the admissions committee on Friday afternoon',
          'it took the admissions committee until Friday afternoon to publish the shortlist',
          'Friday afternoon saw the admissions committee finally publish the shortlist',
        ],
        correctIndex: 0,
        explanation:
          'Chủ thể thực hiện hành động "Having evaluated over three hundred research essays" là hội đồng tuyển sinh (the admissions committee), nên danh từ này bắt buộc làm chủ ngữ ngay sau dấu phẩy để tránh lỗi phân từ treo.',
        distractorNotes:
          'B, C và D lần lượt đưa the shortlist, chủ ngữ giả it và Friday afternoon lên đầu mệnh đề chính, gây lỗi phân từ treo (dangling participle).',
        vocab: [
          {
            match: 'stipends',
            lemma: 'stipend',
            pos: 'n',
            ipa: '/ˈstaɪ.pend/',
            meaning: 'khoản sinh hoạt phí nghiên cứu định kỳ',
          },
          {
            match: 'investigators',
            lemma: 'investigator',
            pos: 'n',
            ipa: '/ɪnˈves.tɪ.ɡeɪ.tər/',
            meaning: 'nhà nghiên cứu chính của đề tài',
          },
          {
            match: 'critiques',
            lemma: 'critique',
            pos: 'n',
            ipa: '/krɪˈtiːk/',
            meaning: 'bản nhận xét đánh giá chuyên sâu',
          },
        ],
      },
      {
        id: 't3-q19',
        topicId: 'noun-phrase-participle',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Văn hóa',
        passage:
          'Coastal heritage structures made of ironwood often suffer severe structural fatigue after decades of monsoon storms. ______ during a devastating typhoon in 1998, the seventeenth-century communal hall underwent a painstaking five-year [[restoration]] led by master carpenters. Artisans replaced rotted pillars using salvaged timber joined solely through traditional [[mortise]] fittings without modern steel nails. Today, the reopened landmark hosts seasonal folk [[performances]] and architectural study tours.',
        options: [
          'Having severely damaged',
          'Severely damaging',
          'To be severely damaged',
          'Having been severely damaged',
        ],
        correctIndex: 3,
        explanation:
          'Ngôi đình (the communal hall) chịu tác động bị động (bị hư hại nặng) trước khi trải qua quá trình trùng tu, nên phải dùng phân từ hoàn thành bị động: Having been severely damaged.',
        distractorNotes:
          'A và B mang nghĩa chủ động (ngôi đình tự gây thiệt hại); C (To be damaged) diễn tả mục đích tương lai, trái ngược mốc quá khứ 1998.',
        vocab: [
          {
            match: 'restoration',
            lemma: 'restoration',
            pos: 'n',
            ipa: '/ˌres.tərˈeɪ.ʃən/',
            meaning: 'công cuộc trùng tu, phục dựng di tích',
          },
          {
            match: 'mortise',
            lemma: 'mortise',
            pos: 'n',
            ipa: '/ˈmɔː.tɪs/',
            meaning: 'khớp mộng gỗ truyền thống',
          },
          {
            match: 'performances',
            lemma: 'performance',
            pos: 'n',
            ipa: '/pəˈfɔː.məns/',
            meaning: 'buổi biểu diễn nghệ thuật',
          },
        ],
      },
      {
        id: 't3-q20',
        topicId: 'noun-phrase-participle',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Khoa học',
        passage:
          'Exploring volcanic vents four kilometers beneath the ocean surface remains far too hazardous for crewed submersibles. Designed to operate autonomously under crushing deep-sea pressure, ______. Its high-definition sonar relays real-time mineral maps back to research vessels anchored above the [[trench]]. Oceanographers expect these extended dives to reveal [[microbial]] species capable of thriving without [[sunlight]].',
        options: [
          'marine geologists rely on the titanium probe to map hydrothermal vents continuously',
          'the titanium probe can map hydrothermal vents for up to forty hours without resurfacing',
          'mapping hydrothermal vents has become far safer thanks to the titanium probe',
          'there are now titanium probes capable of mapping hydrothermal vents continuously',
        ],
        correctIndex: 1,
        explanation:
          'Cụm phân từ bị động "Designed to operate autonomously..." mô tả đầu dò titan (the titanium probe), nên chỉ phương án B đặt đúng chủ ngữ tương ứng ngay sau dấu phẩy.',
        distractorNotes:
          'A, C và D đưa marine geologists, mapping và there lên làm chủ ngữ mệnh đề chính, tạo lỗi phân từ treo không khớp với "Designed to operate".',
        vocab: [
          {
            match: 'trench',
            lemma: 'trench',
            pos: 'n',
            ipa: '/trentʃ/',
            meaning: 'rãnh đại dương sâu',
          },
          {
            match: 'microbial',
            lemma: 'microbial',
            pos: 'adj',
            ipa: '/maɪˈkrəʊ.bi.əl/',
            meaning: 'thuộc vi sinh vật',
          },
          {
            match: 'sunlight',
            lemma: 'sunlight',
            pos: 'n',
            ipa: '/ˈsʌn.laɪt/',
            meaning: 'ánh sáng mặt trời',
          },
        ],
      },
    ],
  },
  {
    topicId: 'adv-v-vs-adj-n',
    title: 'Từ loại (ADV+V, ADJ+N), Linking Verbs & Word Form',
    shortTitle: 'Từ loại & Word Form',
    subtitle:
      'Phân biệt ADV+V, ADJ+N, linking verbs, bổ ngữ tân ngữ (find/deem/render + O + ADJ), tính từ đuôi -ly, cặp từ dễ nhầm nghĩa và hậu tố Word Form.',
    theory: {
      summary:
        'Chuyên đề từ loại THPT QG không chỉ kiểm tra ADV + V và ADJ + N mà còn khoét sâu vào động từ nối, cấu trúc bổ ngữ tân ngữ, tính từ đuôi -ly, vị trí trạng từ với động từ khuyết thiếu và các cặp tính từ/trạng từ dễ gây nhầm lẫn về nghĩa.',
      rules: [
        {
          formula: 'Aux / Modal + ADV + V & V + O + ADV vs ADJ + Noun',
          explanation:
            'Trạng từ thường đặt giữa trợ động từ/động từ khuyết thiếu và động từ chính hoặc sau động từ thường, còn tính từ đứng ngay trước danh từ.',
          example: 'can easily verify receipts; spoke calmly; a mild autumn breeze',
        },
        {
          formula: 'Linking Verbs (remain, prove, become, seem, appear, grow, taste) + ADJ',
          explanation:
            'Động từ nối mô tả trạng thái của chủ ngữ nên theo sau là tính từ, tuyệt đối không dùng trạng từ.',
          example: 'The soup tasted savory; the theater hall grew quiet.',
        },
        {
          formula: 'find / consider / deem / render / make / keep + Object + ADJ',
          explanation:
            'Các động từ nhận định và gây khiến đòi hỏi tính từ làm bổ ngữ cho tân ngữ đứng ngay trước nó.',
          example: 'The host kept the debate lively; readers found the guidebook clear.',
        },
        {
          formula: 'Tính từ đuôi -ly (friendly, lively, orderly, lonely, likely)',
          explanation:
            'Một số từ kết thúc bằng -ly là tính từ đích thực, dùng trước danh từ hoặc sau linking verbs chứ không phải trạng từ.',
          example: 'a friendly librarian; an orderly ticket queue',
        },
        {
          formula: 'Cặp trạng từ song sinh (không -ly vs có -ly khác nghĩa hoàn toàn)',
          explanation:
            'Nhiều trạng từ ngắn và dạng thêm -ly mang hai sắc thái nghĩa khác hẳn nhau; luôn đối chiếu ngữ cảnh thay vì chọn theo thói quen đuôi -ly.',
          example: 'dive deep (sâu vật lý) vs deeply grateful (rất biết ơn); live near vs nearly ready',
        },
        {
          formula: 'Cặp tính từ cùng gốc dễ nhầm hậu tố (Confusing Adjectives)',
          explanation:
            'Cùng một gốc từ nhưng khác hậu tố sẽ đổi hoàn toàn nghĩa; cần đọc sát văn cảnh để chọn đúng sắc thái học thuật.',
          example: 'classic novel (kinh điển) vs classical music (nhạc cổ điển); sensible plan (hợp lý) vs sensitive skin (nhạy cảm)',
        },
      ],
      traps: [
        {
          trap: 'Chọn trạng từ đuôi -ly ngay sau động từ nối (grew quietly) hoặc sau cấu trúc keep/find/render + O.',
          fix: 'Kiểm tra động từ đứng trước: nếu là linking verb hoặc find/keep/render/make + O thì bắt buộc chọn tính từ.',
        },
        {
          trap: 'Loại bỏ các tính từ đuôi -ly (friendly, lively, orderly, likely) khỏi đáp án tính từ chỉ vì thấy đuôi -ly.',
          fix: 'Kiểm tra gốc từ: Danh từ + ly thường tạo ra tính từ (friend -> friendly, order -> orderly), không phải trạng từ.',
        },
        {
          trap: 'Chọn nhầm cặp tính từ cùng gốc do chỉ nhìn mặt chữ (VD: imaginary vs imaginative; respectful vs respectable).',
          fix: 'Gắn mỗi hậu tố với một ví dụ ngắn (imaginative writer = sáng tạo; imaginary friend = tưởng tượng) rồi đối chiếu nghĩa câu.',
        },
        {
          trap: 'Nhầm cặp trạng từ không -ly và có -ly (VD: nearly = gần như, không phải khoảng cách vật lý near).',
          fix: 'Xác định chỗ trống cần nghĩa vật lý/mức độ hay nghĩa bóng/thời gian trước khi chọn dạng có -ly hay không.',
        },
      ],
    },
    extraQuestions: [
      {
        id: 't4-q13',
        topicId: 'adv-v-vs-adj-n',
        level: 'warmup',
        difficulty: 'Thông hiểu',
        theme: 'Sức khỏe',
        passage:
          'Thanks to the paramedics\' ______ [[intervention]], the marathon runner recovered fully without lasting cardiac [[complications]].',
        options: ['time', 'timing', 'timeliness', 'timely'],
        correctIndex: 3,
        explanation:
          'Trước danh từ intervention cần một tính từ; timely (kịp thời) là tính từ dù có đuôi -ly.',
        distractorNotes:
          'time, timing và timeliness đều là danh từ, không tạo cụm bổ nghĩa chuẩn xác cho "the paramedics\' ... intervention".',
        vocab: [
          {
            match: 'intervention',
            lemma: 'intervention',
            pos: 'n',
            ipa: '/ˌɪn.təˈven.ʃən/',
            meaning: 'sự can thiệp y tế kịp thời',
            note: 'Collocation: timely intervention',
          },
          {
            match: 'complications',
            lemma: 'complication',
            pos: 'n',
            ipa: '/ˌkɒm.plɪˈkeɪ.ʃən/',
            meaning: 'biến chứng y khoa',
          },
        ],
      },
      {
        id: 't4-q14',
        topicId: 'adv-v-vs-adj-n',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Môi trường',
        passage:
          'Regional parcel carriers have been testing electric delivery vans across hilly suburban routes for the past eighteen months. Fleet managers report that the electric models are significantly more ______ to operate than diesel trucks because regenerative braking cuts maintenance bills. Although upfront purchase prices remain steeper, lower electricity tariffs rapidly narrow the cost [[gap]]. Several logistics firms now plan to [[electrify]] half of their urban [[fleets]] by next year.',
        options: ['economic', 'economical', 'economy', 'economically'],
        correctIndex: 1,
        explanation:
          'Sau linking verb "are" và "significantly more" cần tính từ mang nghĩa tiết kiệm chi phí vận hành: economical.',
        distractorNotes:
          'economic nghĩa là thuộc nền kinh tế (sai sắc thái tiết kiệm); economy là danh từ; economically là trạng từ sai sau to be.',
        vocab: [
          {
            match: 'gap',
            lemma: 'gap',
            pos: 'n',
            ipa: '/ɡæp/',
            meaning: 'khoảng cách chênh lệch',
          },
          {
            match: 'electrify',
            lemma: 'electrify',
            pos: 'v',
            ipa: '/ɪˈlek.trɪ.faɪ/',
            meaning: 'điện khí hóa (đội xe, tuyến đường sắt)',
          },
          {
            match: 'fleets',
            lemma: 'fleet',
            pos: 'n',
            ipa: '/fliːt/',
            meaning: 'đội xe vận tải',
          },
        ],
      },
      {
        id: 't4-q15',
        topicId: 'adv-v-vs-adj-n',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Công nghệ',
        passage:
          'Cybersecurity inspectors recently audited network hardware across forty municipal offices following a wave of regional data breaches. Their confidential report warned that leaving legacy routers unpatched could render corporate databases ______ to automated ransomware attacks. Upgrading firmware takes less than an hour yet closes the most exploited remote [[backdoors]]. Chief information officers have therefore issued an urgent [[directive]] mandating weekend [[patching]].',
        options: ['vulnerable', 'vulnerably', 'vulnerability', 'invulnerably'],
        correctIndex: 0,
        explanation:
          'Cấu trúc "render + Object (corporate databases) + ADJ (vulnerable)" diễn tả việc khiến cơ sở dữ liệu trở nên dễ bị tấn công.',
        distractorNotes:
          'vulnerably và invulnerably là trạng từ sai cấu trúc render + O + ADJ; vulnerability là danh từ.',
        vocab: [
          {
            match: 'backdoors',
            lemma: 'backdoor',
            pos: 'n',
            ipa: '/ˌbækˈdɔːr/',
            meaning: 'cửa hậu bảo mật bị tin tặc khai thác',
          },
          {
            match: 'directive',
            lemma: 'directive',
            pos: 'n',
            ipa: '/daɪˈrek.tɪv/',
            meaning: 'chỉ thị chính thức bắt buộc',
          },
          {
            match: 'patching',
            lemma: 'patching',
            pos: 'n',
            ipa: '/ˈpætʃ.ɪŋ/',
            meaning: 'việc cập nhật bản vá lỗi phần mềm',
          },
        ],
      },
      {
        id: 't4-q16',
        topicId: 'adv-v-vs-adj-n',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Văn hóa',
        passage:
          'Maritime museums in central Vietnam have launched a joint project to map ancient merchant networks across the East Sea. Curators spent eighteen months cross-checking ______ trade manuscripts from the seventeenth century to verify port tariffs and cargo lists. Digital scans of the faded ledgers are now freely accessible to university scholars through an online [[portal]]. Historians hope the archive will illuminate overlooked commercial [[ties]] among coastal [[kingdoms]].',
        options: ['historic', 'historian', 'historical', 'historically'],
        correctIndex: 2,
        explanation:
          'Tính từ historical ("thuộc về lịch sử, có nguồn gốc từ quá khứ") bổ nghĩa chính xác cho trade manuscripts (bản chép tay thương mại lịch sử).',
        distractorNotes:
          'historic mang nghĩa mang tính bước ngoặt trọng đại (VD: a historic treaty); historian là danh từ chỉ người; historically là trạng từ.',
        vocab: [
          {
            match: 'portal',
            lemma: 'portal',
            pos: 'n',
            ipa: '/ˈpɔː.təl/',
            meaning: 'cổng thông tin trực tuyến',
          },
          {
            match: 'ties',
            lemma: 'tie',
            pos: 'n',
            ipa: '/taɪ/',
            meaning: 'mối liên hệ, quan hệ giao thương',
            note: 'Collocation: commercial / diplomatic ties',
          },
          {
            match: 'kingdoms',
            lemma: 'kingdom',
            pos: 'n',
            ipa: '/ˈkɪŋ.dəm/',
            meaning: 'vương quốc cổ',
          },
        ],
      },
      {
        id: 't4-q17',
        topicId: 'adv-v-vs-adj-n',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Giáo dục',
        passage:
          'Hospital discharge pamphlets often overwhelm families with dense Latin pharmacology terms and tiny printed tables. By replacing technical jargon with step-by-step icons, the regional clinic made post-surgery care instructions far more ______ to elderly patients. Follow-up phone checks showed a sharp decline in accidental dosage [[errors]] during the first fortnight at home. Public health educators now urge pharmacies to adopt plain-language [[templates]] nationwide to improve patient [[adherence]].',
        options: [
          'comprehensive',
          'comprehension',
          'comprehensively',
          'comprehensible',
        ],
        correctIndex: 3,
        explanation:
          'Cấu trúc "make + Object + ADJ" kết hợp ngữ cảnh thay thuật ngữ khó bằng biểu tượng minh họa đòi hỏi tính từ comprehensible ("dễ hiểu, có thể hiểu được").',
        distractorNotes:
          'comprehensive nghĩa là toàn diện/đầy đủ (lệch trọng tâm đơn giản hóa cho dễ hiểu); comprehension là danh từ; comprehensively là trạng từ.',
        vocab: [
          {
            match: 'errors',
            lemma: 'error',
            pos: 'n',
            ipa: '/ˈer.ər/',
            meaning: 'sai sót (liều lượng thuốc)',
          },
          {
            match: 'templates',
            lemma: 'template',
            pos: 'n',
            ipa: '/ˈtem.pleɪt/',
            meaning: 'biểu mẫu chuẩn hóa',
          },
          {
            match: 'adherence',
            lemma: 'adherence',
            pos: 'n',
            ipa: '/ədˈhɪə.rəns/',
            meaning: 'sự tuân thủ phác đồ điều trị',
            note: 'Collocation: patient / medication adherence',
          },
        ],
      },
      {
        id: 't4-q18',
        topicId: 'adv-v-vs-adj-n',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Kinh tế',
        passage:
          'Fruit growers in the southern delta previously lost nearly a quarter of their mango harvest to heat spoilage during summer transport. Upgrading rural cold-chain storage required ______ upfront capital, yet participating cooperatives recouped their outlay within three export seasons. Chilled packing hubs preserved crisp texture long enough for shipments to reach premium overseas [[supermarkets]]. Provincial banks now offer low-interest [[loans]] to help smaller orchards install solar [[chillers]].',
        options: [
          'considerate',
          'considerable',
          'considerably',
          'consideration',
        ],
        correctIndex: 1,
        explanation:
          'Trước cụm danh từ upfront capital cần tính từ mang nghĩa "đáng kể, lớn về quy mô": considerable.',
        distractorNotes:
          'considerate nghĩa là chu đáo, biết nghĩ cho người khác (dùng cho người/hành vi); considerably là trạng từ; consideration là danh từ.',
        vocab: [
          {
            match: 'supermarkets',
            lemma: 'supermarket',
            pos: 'n',
            ipa: '/ˈsuː.pə.mɑː.kɪt/',
            meaning: 'hệ thống siêu thị',
          },
          {
            match: 'loans',
            lemma: 'loan',
            pos: 'n',
            ipa: '/ləʊn/',
            meaning: 'khoản vay tín dụng',
          },
          {
            match: 'chillers',
            lemma: 'chiller',
            pos: 'n',
            ipa: '/ˈtʃɪl.ər/',
            meaning: 'hệ thống làm lạnh bảo quản nông sản',
          },
        ],
      },
      {
        id: 't4-q19',
        topicId: 'adv-v-vs-adj-n',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Nghề nghiệp',
        passage:
          'Precision shipbuilding yards compete fiercely to retain young welders capable of meeting maritime safety grades. Workshop supervisors praised the ______ apprentices who mastered underwater seam techniques months ahead of schedule and volunteered to mentor incoming trainees. Their disciplined work ethic cut rework rates across the dry dock by nearly eighteen percent. Human resource managers subsequently fast-tracked their [[certifications]] and awarded performance [[bonuses]] alongside leadership [[rotations]].',
        options: ['industrious', 'industrial', 'industry', 'industriously'],
        correctIndex: 0,
        explanation:
          'Trước danh từ apprentices cần tính từ khen ngợi đức tính chăm chỉ, cần cù: industrious (khớp chặt với "disciplined work ethic").',
        distractorNotes:
          'industrial nghĩa là thuộc về công nghiệp (sai sắc thái khen phẩm chất con người); industry là danh từ; industriously là trạng từ.',
        vocab: [
          {
            match: 'certifications',
            lemma: 'certification',
            pos: 'n',
            ipa: '/ˌsɜː.tɪ.fɪˈkeɪ.ʃən/',
            meaning: 'chứng chỉ tay nghề chuyên môn',
          },
          {
            match: 'bonuses',
            lemma: 'bonus',
            pos: 'n',
            ipa: '/ˈbəʊ.nəs/',
            meaning: 'khoản tiền thưởng hiệu suất',
          },
          {
            match: 'rotations',
            lemma: 'rotation',
            pos: 'n',
            ipa: '/rəʊˈteɪ.ʃən/',
            meaning: 'chương trình luân chuyển vị trí đào tạo',
          },
        ],
      },
      {
        id: 't4-q20',
        topicId: 'adv-v-vs-adj-n',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Khoa học',
        passage:
          'Tracking monsoon shifts across mainland Asia used to stall whenever national weather agencies kept raw station readings locked behind paywalls. Under the newly signed open-science charter, climate researchers at partner universities may ______ exchange atmospheric datasets without waiting for journal embargoes. Faster access allows cross-border modeling teams to validate typhoon tracks days earlier than before. Funding councils believe transparent collaboration will curb [[duplicated]] fieldwork and strengthen regional [[preparedness]] against extreme [[anomalies]].',
        options: ['free', 'freedom', 'freely', 'freeness'],
        correctIndex: 2,
        explanation:
          'Vị trí giữa động từ khuyết thiếu "may" và động từ chính "exchange" cần trạng từ freely ("một cách tự do, không bị rào cản").',
        distractorNotes:
          'free khi làm trạng từ mang nghĩa miễn phí (thường đứng sau động từ, không chèn giữa may và exchange với nghĩa tự do trao đổi); freedom và freeness là danh từ.',
        vocab: [
          {
            match: 'duplicated',
            lemma: 'duplicate',
            pos: 'adj',
            ipa: '/ˈdjuː.plɪ.keɪ.tɪd/',
            meaning: 'bị trùng lặp lãng phí',
          },
          {
            match: 'preparedness',
            lemma: 'preparedness',
            pos: 'n',
            ipa: '/prɪˈpeə.rəd.nəs/',
            meaning: 'mức độ sẵn sàng ứng phó',
          },
          {
            match: 'anomalies',
            lemma: 'anomaly',
            pos: 'n',
            ipa: '/əˈnɒm.ə.li/',
            meaning: 'hiện tượng dị thường (thời tiết, số liệu)',
          },
        ],
      },
    ],
  },
  {
    topicId: 'phrasal-verbs',
    title: 'Phrasal Verbs & Cụm động từ giới từ',
    shortTitle: 'Phrasal & Prep Verbs',
    subtitle:
      'Cụm động từ (phrasal verbs) 2-3 thành phần và cụm động từ đi kèm giới từ cố định (prepositional verbs) tần suất cao chuẩn B2-C1.',
    theory: {
      summary:
        'Đề THPT QG kiểm tra phrasal verbs 2-3 thành phần và cụm động từ giới từ học thuật hoàn toàn trong ngữ cảnh 3-4 câu. Chìa khóa làm bài là nắm nhóm nghĩa, phân biệt nội/ngoại động từ và đọc từ khóa đồng hướng hoặc tương phản quanh chỗ trống.',
      rules: [
        {
          formula: 'Nhóm triển khai, thay đổi & thu hẹp (Ngoại động từ + NP)',
          explanation:
            'Nhiều cụm động từ 2 thành phần mang nghĩa triển khai, vạch kế hoạch, thu hẹp hay loại bỏ và luôn cần tân ngữ trực tiếp phía sau.',
          example: 'The bakery rolled out a new menu and scaled back plastic wrapping.',
        },
        {
          formula: 'Phân biệt Ngoại động từ (có O) vs Nội động từ (không có O)',
          explanation:
            'Một số cụm như take off (phát triển nhanh), break down (hỏng hóc), back down (rút lui) không nhận tân ngữ trực tiếp; ngược lại result in hay spring from bắt buộc có tân ngữ.',
          example: 'Her calm style springs from daily rehearsal; the little café quickly took off.',
        },
        {
          formula: 'Cụm động từ 3 thành phần (Verb + Particle + Preposition + NP/V-ing)',
          explanation:
            'Cụm 3 thành phần luôn giữ nguyên trật tự (không tách được) và thành phần cuối là giới từ nên theo sau là danh từ hoặc V-ing.',
          example: 'The drama club came up against tight deadlines but stood up for fair rehearsals.',
        },
        {
          formula: 'Động từ giới từ trang trọng chỉ sự tuân thủ & ủng hộ (V + Preposition)',
          explanation:
            'Các động từ học thuật như conform to (tuân theo chuẩn mực), subscribe to (ủng hộ quan điểm), prevail over (vượt qua) luôn đi kèm giới từ cố định.',
          example: 'All wooden toys must conform to European safety standards before export.',
        },
        {
          formula: 'Động từ giới từ chỉ sự kiêng tránh & khởi đầu (V + Prep + V-ing / NP)',
          explanation:
            'Chú ý các giới từ from, on, to đi liền động từ: theo sau chúng bắt buộc là danh từ hoặc danh động từ (V-ing), không dùng V nguyên mẫu.',
          example: 'Swimmers abstain from heavy meals before races and embark on gentle stretches.',
        },
        {
          formula: 'Chiến lược giải nhanh bằng manh mối ngữ cảnh',
          explanation:
            'Không dịch rời từng từ (verb + giới từ); hãy xác định chiều nhân quả (Nguyên nhân -> Kết quả), thái độ câu (tích cực hay miễn cưỡng) và danh từ khóa đứng sau chỗ trống.',
          example: 'Cụm "gradually ... old methods and replace them" gợi ý ngay nghĩa loại bỏ dần.',
        },
      ],
      traps: [
        {
          trap: 'Đảo ngược chiều nhân quả giữa cụm chỉ "gây ra" (result in) và cụm chỉ "bắt nguồn từ" (spring from).',
          fix: 'Kiểm tra vế trước là Nguyên nhân hay Kết quả: Cause + result in + Effect; Effect + spring from + Cause.',
        },
        {
          trap: 'Chọn nội động từ (take off, break down) vào chỗ trống có cụm danh từ làm tân ngữ ngay phía sau.',
          fix: 'Nhìn ngay sau chỗ trống: nếu có tân ngữ trực tiếp không kèm giới từ, loại ngay các nội động từ.',
        },
        {
          trap: 'Dùng động từ nguyên mẫu sau các cụm động từ kết thúc bằng giới từ (from, to, on, with).',
          fix: 'Mọi giới từ (kể cả "to" trong cụm động từ giới từ) đều kéo theo danh từ hoặc V-ing.',
        },
        {
          trap: 'Chọn cụm mang sắc thái bất đắc dĩ/tiêu cực vào ngữ cảnh lựa chọn tích cực thông thường.',
          fix: 'Đọc trọn 3-4 câu để bắt tông giọng của đoạn văn (khuyến khích, cảnh báo hay bắt buộc miễn cưỡng).',
        },
      ],
    },
    extraQuestions: [
      {
        id: 't5-q13',
        topicId: 'phrasal-verbs',
        level: 'warmup',
        difficulty: 'Thông hiểu',
        theme: 'Du lịch',
        passage:
          'Despite months of heavy social media [[hype]], the newly opened highland cable car failed to ______ visitors\' lofty [[expectations]].',
        options: ['live up to', 'refrain from', 'resort to', 'keep up with'],
        correctIndex: 0,
        explanation:
          'Cụm "live up to expectations" là kết hợp cố định mang nghĩa đạt đúng như kỳ vọng.',
        distractorNotes:
          'refrain from (kiềm chế tránh), resort to (phải dùng đến cách bất đắc dĩ) và keep up with (bắt kịp tốc độ) không đi với "failed to ... expectations".',
        vocab: [
          {
            match: 'hype',
            lemma: 'hype',
            pos: 'n',
            ipa: '/haɪp/',
            meaning: 'sự quảng bá thổi phồng rầm rộ',
          },
          {
            match: 'expectations',
            lemma: 'expectation',
            pos: 'n',
            ipa: '/ˌek.spekˈteɪ.ʃən/',
            meaning: 'sự kỳ vọng, mong đợi',
            note: 'Collocation: live up to lofty expectations',
          },
        ],
      },
      {
        id: 't5-q14',
        topicId: 'phrasal-verbs',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Môi trường',
        passage:
          'Port cities across Asia are tightening air-quality standards to curb coastal haze caused by bunker fuel exhaust. Under the amended maritime code, cargo ships entering designated bays must ______ strict sulfur emission ceilings or face heavy docking penalties. Automated coastal drones now measure plume chemistry while vessels anchor offshore. Shipping associations report that most major carriers have already [[retrofitted]] scrubbers to avoid costly [[detentions]] and maintain clean [[ratings]].',
        options: ['resort to', 'make up for', 'comply with', 'cater to'],
        correctIndex: 2,
        explanation:
          'comply with + rules/limits/standards mang nghĩa tuân thủ quy định bắt buộc, khớp với "or face heavy docking penalties".',
        distractorNotes:
          'resort to (dùng đến cách cực chẳng đã), make up for (bù đắp) và cater to (phục vụ thị hiếu) đều không đi với "strict sulfur emission ceilings".',
        vocab: [
          {
            match: 'retrofitted',
            lemma: 'retrofit',
            pos: 'v',
            ipa: '/ˌret.rəʊˈfɪt/',
            meaning: 'lắp bổ sung thiết bị hiện đại vào máy cũ',
          },
          {
            match: 'detentions',
            lemma: 'detention',
            pos: 'n',
            ipa: '/dɪˈten.ʃən/',
            meaning: 'lệnh tạm giữ tàu tại cảng',
          },
          {
            match: 'ratings',
            lemma: 'rating',
            pos: 'n',
            ipa: '/ˈreɪ.tɪŋ/',
            meaning: 'xếp hạng tuân thủ môi trường',
          },
        ],
      },
      {
        id: 't5-q15',
        topicId: 'phrasal-verbs',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Kinh tế',
        passage:
          'Unseasonal frost swept across northern tea plantations last February, destroying nearly thirty percent of the spring leaf harvest. To ______ the lost bulk-export revenue, local cooperatives pivoted toward small-batch roasted blends packaged for specialty boutiques. Because artisanal tins fetch triple the wholesale price per kilogram, farm incomes stabilized faster than economists had feared. Agricultural officers now promote value-added [[processing]] to cushion [[smallholders]] against erratic weather [[shocks]].',
        options: ['live up to', 'make up for', 'refrain from', 'adhere to'],
        correctIndex: 1,
        explanation:
          'make up for + tổn thất/doanh thu bị mất mang nghĩa bù đắp cho khoản thiếu hụt, khớp với mạch chuyển sang trà đặc sản để gỡ lại doanh thu.',
        distractorNotes:
          'live up to (đáp ứng kỳ vọng), refrain from (kiềm chế tránh) và adhere to (tuân thủ) đều không diễn tả ý bù đắp thiệt hại tài chính.',
        vocab: [
          {
            match: 'processing',
            lemma: 'processing',
            pos: 'n',
            ipa: '/ˈprəʊ.ses.ɪŋ/',
            meaning: 'công đoạn chế biến sâu',
            note: 'Collocation: value-added processing',
          },
          {
            match: 'smallholders',
            lemma: 'smallholder',
            pos: 'n',
            ipa: '/ˈsmɔːlˌhəʊl.dər/',
            meaning: 'nông hộ quy mô nhỏ',
          },
          {
            match: 'shocks',
            lemma: 'shock',
            pos: 'n',
            ipa: '/ʃɒk/',
            meaning: 'cú sốc thời tiết hoặc thị trường',
          },
        ],
      },
      {
        id: 't5-q16',
        topicId: 'phrasal-verbs',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Công nghệ',
        passage:
          'Software engineering teams face relentless change as automated coding tools and cloud frameworks evolve almost every quarter. Mid-career developers increasingly enroll in intensive weekend labs so they can ______ emerging cybersecurity standards and deployment workflows. Companies that subsidize continuous upskilling enjoy higher product reliability and lower staff [[attrition]]. Career counselors emphasize that lifelong [[adaptability]] now outweighs static academic [[credentials]].',
        options: ['cater to', 'resort to', 'make up for', 'keep up with'],
        correctIndex: 3,
        explanation:
          'keep up with mang nghĩa theo kịp nhịp độ phát triển nhanh của công nghệ và tiêu chuẩn mới, khớp với "relentless change" và "evolve almost every quarter".',
        distractorNotes:
          'cater to (phục vụ nhóm khách hàng), resort to (bất đắc dĩ dùng đến) và make up for (bù đắp) đều lệch nghĩa học tập để bắt kịp công nghệ.',
        vocab: [
          {
            match: 'attrition',
            lemma: 'attrition',
            pos: 'n',
            ipa: '/əˈtrɪʃ.ən/',
            meaning: 'tỷ lệ nhân sự nghỉ việc dần',
            note: 'Collocation: staff attrition',
          },
          {
            match: 'adaptability',
            lemma: 'adaptability',
            pos: 'n',
            ipa: '/əˌdæp.təˈbɪl.ə.ti/',
            meaning: 'khả năng thích ứng linh hoạt',
          },
          {
            match: 'credentials',
            lemma: 'credential',
            pos: 'n',
            ipa: '/krəˈden.ʃəl/',
            meaning: 'bằng cấp, chứng chỉ chuyên môn',
          },
        ],
      },
      {
        id: 't5-q17',
        topicId: 'phrasal-verbs',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Đô thị',
        passage:
          'Older neighborhood plazas often sit empty at midday because flat concrete squares offer neither shade nor seating for diverse age groups. Rather than replicating uniform layouts, municipal landscape architects now design multi-zone parks that ______ both energetic toddlers and elderly walkers. Soft rubber playgrounds sit beside quiet bamboo-shaded benches and gentle exercise loops. Community surveys confirm that thoughtful [[zoning]] dramatically boosts daily [[footfall]] and intergenerational [[cohesion]].',
        options: ['cater to', 'comply with', 'refrain from', 'live up to'],
        correctIndex: 0,
        explanation:
          'cater to + nhóm đối tượng mang nghĩa đáp ứng nhu cầu chuyên biệt của từng nhóm người dùng ("both energetic toddlers and elderly walkers").',
        distractorNotes:
          'comply with (tuân thủ luật), refrain from (kiềm chế tránh) và live up to (đáp ứng kỳ vọng) đều sai ngữ nghĩa với hai nhóm tuổi.',
        vocab: [
          {
            match: 'zoning',
            lemma: 'zoning',
            pos: 'n',
            ipa: '/ˈzəʊ.nɪŋ/',
            meaning: 'sự phân khu chức năng không gian',
          },
          {
            match: 'footfall',
            lemma: 'footfall',
            pos: 'n',
            ipa: '/ˈfʊt.fɔːl/',
            meaning: 'lưu lượng người ghé qua khu vực',
          },
          {
            match: 'cohesion',
            lemma: 'cohesion',
            pos: 'n',
            ipa: '/kəʊˈhiː.ʒən/',
            meaning: 'sự gắn kết cộng đồng',
            note: 'Collocation: social / intergenerational cohesion',
          },
        ],
      },
      {
        id: 't5-q18',
        topicId: 'phrasal-verbs',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Sức khỏe',
        passage:
          'Accurate metabolic screening depends heavily on keeping blood chemistry stable during the overnight hours before a clinic visit. Nurses remind scheduled patients to ______ consuming sugary beverages, herbal teas, or caffeinated drinks for at least ten hours prior to blood collection. Even a small sweetened snack can skew glucose indicators and force doctors to order a repeat [[panel]]. Clear pre-appointment text reminders have halved the rate of [[invalidated]] laboratory [[appointments]].',
        options: ['adhere to', 'resort to', 'refrain from', 'make up for'],
        correctIndex: 2,
        explanation:
          'refrain from + V-ing ("consuming") có nghĩa là tự kiềm chế, tránh sử dụng đồ uống có đường/caffein trước khi lấy mẫu máu.',
        distractorNotes:
          'adhere to (tuân thủ), resort to (phải dùng đến biện pháp bất đắc dĩ) và make up for (bù đắp) đều ngược nghĩa với yêu cầu nhịn ăn uống.',
        vocab: [
          {
            match: 'panel',
            lemma: 'panel',
            pos: 'n',
            ipa: '/ˈpæn.əl/',
            meaning: 'gói xét nghiệm tổng hợp nhiều chỉ số',
          },
          {
            match: 'invalidated',
            lemma: 'invalidate',
            pos: 'adj',
            ipa: '/ɪnˈvæl.ɪ.deɪ.tɪd/',
            meaning: 'bị hủy giá trị, không còn hợp lệ',
          },
          {
            match: 'appointments',
            lemma: 'appointment',
            pos: 'n',
            ipa: '/əˈpɔɪnt.mənt/',
            meaning: 'lịch hẹn khám hoặc xét nghiệm',
          },
        ],
      },
      {
        id: 't5-q19',
        topicId: 'phrasal-verbs',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Giáo dục',
        passage:
          'Tight semester deadlines can place intense pressure on undergraduate teams conducting field surveys for their capstone projects. When unexpected monsoon storms ruined outdoor interviews, a handful of students felt tempted to ______ fabricated questionnaire responses rather than request an extension. Faculty mentors intervened early, stressing that falsified data permanently damages an academic [[record]]. By approving a ten-day grace window, the department preserved research [[integrity]] without penalizing honest [[setbacks]].',
        options: ['cater to', 'resort to', 'keep up with', 'live up to'],
        correctIndex: 1,
        explanation:
          'resort to + giải pháp tiêu cực/bất đắc dĩ ("fabricated questionnaire responses") mang nghĩa viện đến hoặc bất đắc dĩ làm liều khi gặp bế tắc.',
        distractorNotes:
          'cater to (phục vụ), keep up with (bắt kịp) và live up to (đạt kỳ vọng) không diễn tả hành vi gian lận bất đắc dĩ.',
        vocab: [
          {
            match: 'record',
            lemma: 'record',
            pos: 'n',
            ipa: '/ˈrek.ɔːd/',
            meaning: 'hồ sơ học thuật, lý lịch khoa học',
          },
          {
            match: 'integrity',
            lemma: 'integrity',
            pos: 'n',
            ipa: '/ɪnˈteɡ.rə.ti/',
            meaning: 'tính liêm chính trong nghiên cứu',
            note: 'Collocation: research / academic integrity',
          },
          {
            match: 'setbacks',
            lemma: 'setback',
            pos: 'n',
            ipa: '/ˈset.bæk/',
            meaning: 'trở ngại, sự cố ngoài ý muốn',
          },
        ],
      },
      {
        id: 't5-q20',
        topicId: 'phrasal-verbs',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Khoa học',
        passage:
          'Delivering heat-sensitive vaccines to outer island clinics demands seamless coordination across ferries, refrigerated trucks, and solar clinics. To safeguard biological potency, medical couriers must strictly ______ thermal-logging guidelines at every handoff point along the route. Any crate exposed to warmth above eight degrees Celsius triggers an instant wireless [[alert]] at central dispatch. Routine audits prove that disciplined handling protects public [[trust]] and prevents costly batch [[spoilage]].',
        options: ['refrain from', 'resort to', 'make up for', 'adhere to'],
        correctIndex: 3,
        explanation:
          'adhere to + guidelines/protocols mang nghĩa tuân thủ chặt chẽ quy trình kỹ thuật, khớp với "strictly ... thermal-logging guidelines".',
        distractorNotes:
          'refrain from (tránh làm), resort to (viện đến cách cực chẳng đã) và make up for (bù đắp) đều sai nghĩa tuân thủ quy chuẩn y tế.',
        vocab: [
          {
            match: 'alert',
            lemma: 'alert',
            pos: 'n',
            ipa: '/əˈlɜːt/',
            meaning: 'tín hiệu cảnh báo khẩn',
          },
          {
            match: 'trust',
            lemma: 'trust',
            pos: 'n',
            ipa: '/trʌst/',
            meaning: 'niềm tin của công chúng',
          },
          {
            match: 'spoilage',
            lemma: 'spoilage',
            pos: 'n',
            ipa: '/ˈspɔɪ.lɪdʒ/',
            meaning: 'sự hư hỏng, biến chất (thuốc, thực phẩm)',
          },
        ],
      },
    ],
  },
  {
    topicId: 'connectors',
    title: 'Từ nối nâng cao & Mệnh đề trạng ngữ',
    shortTitle: 'Từ nối & Trạng ngữ',
    subtitle:
      'Liên từ, trạng từ liên kết C1 và mệnh đề trạng ngữ chỉ căn cứ, đối chiếu, phạm vi, nhượng bộ và phòng ngừa (in light of, as opposed to, insofar as, no matter how, lest, even so, accordingly).',
    theory: {
      summary:
        'Chuyên đề từ nối mở rộng kết hợp chặt logic liên câu với cấu trúc cú pháp đi sau: cụm giới từ (dẫn cụm danh từ/V-ing), liên từ phụ thuộc (dẫn mệnh đề S + V hoặc thể giả định) và trạng từ liên kết (đứng độc lập nối giữa hai câu).',
      rules: [
        {
          formula: 'Clause, thereby + V-ing | Clause, hence + NP | Granted, S + V... Yet/However...',
          explanation:
            'thereby + V-ing và hence + NP nêu kết quả trực tiếp gọn gàng; Granted đứng đầu câu để thừa nhận một điểm trước khi phản biện bằng Yet/However.',
          example: 'The café switched to glass jars, thereby cutting waste; Granted, jars weigh more, yet customers love them.',
        },
        {
          formula: 'Cụm giới từ nối: in light of / notwithstanding + NP | as opposed to + NP / V-ing | albeit + ADJ / PP',
          explanation:
            'Nhóm này KHÔNG đi với mệnh đề chia thì đầy đủ (S + V); kiểm tra xem ngay sau chỗ trống là danh từ, V-ing hay cụm tính từ/giới từ.',
          example: 'In light of the sunny forecast, we chose hiking as opposed to indoor bowling, albeit along a muddy trail.',
        },
        {
          formula: 'Liên từ phụ thuộc: insofar as / given that / provided that / whereas + Clause',
          explanation:
            'Bắt buộc theo sau là một mệnh đề đầy đủ (S + V): nêu phạm vi đúng (insofar as), căn cứ sẵn có (given that), điều kiện (provided that) hoặc đối lập (whereas).',
          example: 'Flashcards are useful insofar as they speed up daily recall, whereas essays train deeper argument.',
        },
        {
          formula: 'No matter how + ADJ / ADV + S + V | No matter what / who + S + V',
          explanation:
            'Mệnh đề trạng ngữ nhượng bộ ("cho dù ... đến mức nào đi nữa"), bắt buộc kéo ADJ/ADV lên ngay sau No matter how.',
          example: 'No matter how steep the mountain trail looks, experienced hikers keep a steady pace.',
        },
        {
          formula: 'lest + S + (should) + V nguyên mẫu ("kẻo mà / phòng khi")',
          explanation:
            'Liên từ C1 chỉ mục đích phòng ngừa rủi ro; mệnh đề sau lest dùng thể giả định (động từ nguyên mẫu không chia -s kể cả với chủ ngữ số ít).',
          example: 'Store the wooden violin inside its case lest winter frost crack the varnish.',
        },
        {
          formula: 'Trạng từ liên kết giữa hai câu: Even so / By contrast / Conversely / Accordingly / Otherwise',
          explanation:
            'Đứng sau dấu chấm hoặc dấu chấm phẩy để mở ý mới: nhượng bộ (Even so), đối chiếu hai đối tượng (By contrast/Conversely), điều chỉnh tương ứng (Accordingly), hậu quả nếu không làm (Otherwise).',
          example: 'Concert bookings doubled overnight. The theater has accordingly added a Sunday matinee.',
        },
      ],
      traps: [
        {
          trap: 'Đặt mệnh đề S + V ngay sau cụm giới từ (in light of, as opposed to, notwithstanding) hoặc đặt cụm danh từ sau liên từ (insofar as, whereas).',
          fix: 'Phân loại ngay thành phần sau chỗ trống: NP/V-ing -> giới từ; S + V -> liên từ; câu độc lập có dấu phẩy -> trạng từ liên kết.',
        },
        {
          trap: 'Thấy chủ ngữ số ít đi cùng động từ nguyên mẫu (VD: winter frost crack) mà tưởng câu bị thiếu -s.',
          fix: 'Nhận diện ngay dấu hiệu thể giả định sau "lest" (lest + S + V_bare) để chọn đúng liên từ phòng ngừa.',
        },
        {
          trap: 'Tách tính từ khỏi "No matter how" (VD: No matter how the trail looks steep).',
          fix: 'Luôn kéo tính từ hoặc trạng từ lên sát sau "No matter how": No matter how + ADJ/ADV + S + V.',
        },
        {
          trap: 'Nhầm nhượng bộ đồng chủ đề (Even so) với so sánh hai đối tượng khác nhau (By contrast / Conversely) hay hành động tương ứng (Accordingly).',
          fix: 'Đối chiếu chủ ngữ hai câu: hai đối tượng trái ngược dùng By contrast/Conversely; thừa nhận rồi cảnh báo/đảo chiều dùng Even so; điều chỉnh theo tình hình dùng Accordingly.',
        },
      ],
    },
    extraQuestions: [
      {
        id: 't6-q13',
        topicId: 'connectors',
        level: 'warmup',
        difficulty: 'Thông hiểu',
        theme: 'Đô thị',
        passage:
          '______ updated coastal flood [[projections]], municipal engineers have elevated all downtown subway [[entrances]] by nearly one meter.',
        options: ['Insofar as', 'In light of', 'Even so', 'Provided that'],
        correctIndex: 1,
        explanation:
          'Cụm giới từ "In light of + cụm danh từ" ("xét theo các dự báo ngập lụt ven biển mới cập nhật") nêu căn cứ cho hành động nâng cao cửa ga tàu điện ngầm.',
        distractorNotes:
          'Insofar as và Provided that là liên từ cần mệnh đề S + V; Even so là trạng từ liên kết mang nghĩa nhượng bộ và cần dấu phẩy độc lập.',
        vocab: [
          {
            match: 'projections',
            lemma: 'projection',
            pos: 'n',
            ipa: '/prəˈdʒek.ʃən/',
            meaning: 'dự báo dựa trên số liệu mô hình',
            note: 'Collocation: flood / economic projections',
          },
          {
            match: 'entrances',
            lemma: 'entrance',
            pos: 'n',
            ipa: '/ˈen.trəns/',
            meaning: 'lối vào nhà ga, công trình',
          },
        ],
      },
      {
        id: 't6-q14',
        topicId: 'connectors',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Giáo dục',
        passage:
          'Language departments across upper secondary schools are revising how communicative competence is measured each term. Modern syllabi emphasize structured seminar debates and authentic listening tasks ______ isolated vocabulary drills memorized solely before written exams. Teachers observe that students retain idiomatic expressions far longer when they [[negotiate]] meaning with peers. Standardized rubrics now reward spontaneous [[fluency]] alongside grammatical [[precision]].',
        options: ['whereas', 'in light of', 'even so', 'as opposed to'],
        correctIndex: 3,
        explanation:
          'Sau chỗ trống là cụm danh từ ("isolated vocabulary drills...") đối lập với các bài tranh luận thực tế, nên cụm giới từ "as opposed to" ("thay vì / trái ngược với") là lựa chọn duy nhất chính xác.',
        distractorNotes:
          'whereas cần mệnh đề S + V; in light of (xét theo) sai nghĩa đối lập; even so là trạng từ liên kết không nối trực tiếp cụm danh từ.',
        vocab: [
          {
            match: 'negotiate',
            lemma: 'negotiate',
            pos: 'v',
            ipa: '/nɪˈɡəʊ.ʃi.eɪt/',
            meaning: 'thương lượng, trao đổi làm rõ nghĩa',
          },
          {
            match: 'fluency',
            lemma: 'fluency',
            pos: 'n',
            ipa: '/ˈfluː.ən.si/',
            meaning: 'sự trôi chảy khi diễn đạt',
          },
          {
            match: 'precision',
            lemma: 'precision',
            pos: 'n',
            ipa: '/prɪˈsɪʒ.ən/',
            meaning: 'độ chuẩn xác cao',
          },
        ],
      },
      {
        id: 't6-q15',
        topicId: 'connectors',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Môi trường',
        passage:
          'Satellite imagery released by the forestry institute revealed sharply divergent recovery rates across two major river basins. Northern watersheds have rebounded rapidly since industrial logging ceased and native bamboo belts were replanted five years ago. ______, southern river basins continue to lose wetland cover due to unregulated sand [[dredging]] and coastal land reclamation. Conservationists warn that uneven [[enforcement]] could undermine national [[biodiversity]] targets.',
        options: ['By contrast', 'Accordingly', 'Even so', 'Insofar as'],
        correctIndex: 0,
        explanation:
          'By contrast ("trái lại") đứng đầu câu để đối chiếu hai chủ thể ngược chiều nhau: lưu vực phía Bắc phục hồi nhanh và lưu vực phía Nam tiếp tục suy thoái.',
        distractorNotes:
          'Accordingly nêu hệ quả thuận chiều; Even so dùng để nhượng bộ trên cùng một đối tượng; Insofar as là liên từ không đứng độc lập trước dấu phẩy.',
        vocab: [
          {
            match: 'dredging',
            lemma: 'dredging',
            pos: 'n',
            ipa: '/ˈdredʒ.ɪŋ/',
            meaning: 'hoạt động nạo vét, hút cát lòng sông',
            note: 'Collocation: unregulated sand dredging',
          },
          {
            match: 'enforcement',
            lemma: 'enforcement',
            pos: 'n',
            ipa: '/ɪnˈfɔːs.mənt/',
            meaning: 'công tác thực thi pháp luật',
          },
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
        id: 't6-q16',
        topicId: 'connectors',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Kinh tế',
        passage:
          'Quarterly customs bulletins indicated a noticeable slowdown in container orders from major European retail hubs this spring. Maritime carriers have ______ adjusted their weekly sailing timetables and consolidated lightly booked regional loops to curb fuel waste. Port authorities note that flexible fleet [[redeployment]] helped shipping lines protect operating margins without raising domestic freight fees. Exporters expect transatlantic [[demand]] to stabilize once holiday [[inventories]] are replenished.',
        options: ['even so', 'by contrast', 'accordingly', 'otherwise'],
        correctIndex: 2,
        explanation:
          'Trạng từ accordingly ("theo đó, một cách tương ứng") đặt giữa trợ động từ have và phân từ adjusted để chỉ hành động điều chỉnh lịch tàu phù hợp với tình hình đơn hàng giảm.',
        distractorNotes:
          'even so (dẫu vậy), by contrast (trái lại) và otherwise (nếu không thì) đều mang sắc thái đối lập hoặc giả định, lệch mạch nhân quả trực tiếp.',
        vocab: [
          {
            match: 'redeployment',
            lemma: 'redeployment',
            pos: 'n',
            ipa: '/ˌriː.dɪˈplɔɪ.mənt/',
            meaning: 'sự điều phối, bố trí lại nguồn lực',
          },
          {
            match: 'demand',
            lemma: 'demand',
            pos: 'n',
            ipa: '/dɪˈmɑːnd/',
            meaning: 'nhu cầu thị trường',
          },
          {
            match: 'inventories',
            lemma: 'inventory',
            pos: 'n',
            ipa: '/ˈɪn.vən.tər.i/',
            meaning: 'lượng hàng tồn kho',
          },
        ],
      },
      {
        id: 't6-q17',
        topicId: 'connectors',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Sức khỏe',
        passage:
          'Wrist-worn blood-pressure monitors have grown remarkably popular among seniors managing hypertension at home. These lightweight bands sync smoothly with smartphone diaries and encourage patients to track daily [[fluctuations]]. ______, cardiologists still caution that consumer sensors cannot match calibrated clinical cuffs and should never guide dosage changes alone. Medical societies advise users to bring their home [[logs]] to quarterly [[consultations]] for proper verification.',
        options: ['Accordingly', 'Even so', 'In light of', 'As opposed to'],
        correctIndex: 1,
        explanation:
          'Even so ("dẫu vậy / tuy thế") mở đầu câu nhượng bộ, thừa nhận sự tiện lợi của vòng đeo tay nhưng vẫn lưu ý cảnh báo của bác sĩ tim mạch.',
        distractorNotes:
          'Accordingly chỉ hệ quả thuận chiều (sai nghĩa tương phản); In light of và As opposed to là cụm giới từ không đứng độc lập trước dấu phẩy.',
        vocab: [
          {
            match: 'fluctuations',
            lemma: 'fluctuation',
            pos: 'n',
            ipa: '/ˌflʌk.tʃuˈeɪ.ʃən/',
            meaning: 'sự dao động, biến động chỉ số',
          },
          {
            match: 'logs',
            lemma: 'log',
            pos: 'n',
            ipa: '/lɒɡ/',
            meaning: 'nhật ký ghi chép số đo',
          },
          {
            match: 'consultations',
            lemma: 'consultation',
            pos: 'n',
            ipa: '/ˌkɒn.sʌlˈteɪ.ʃən/',
            meaning: 'buổi thăm khám, tư vấn bác sĩ',
          },
        ],
      },
      {
        id: 't6-q18',
        topicId: 'connectors',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Nghề nghiệp',
        passage:
          'Digital portfolios allow aspiring software architects to present polished project dashboards to recruiters across the globe. ______ persuasive a candidate\'s online showcase may appear, senior engineering panels still require a live technical walkthrough before extending a contract offer. Real-time questioning quickly distinguishes genuine problem-solvers from applicants who merely copied open-source [[templates]]. Hiring leads maintain that structured dialogue ensures fair [[assessment]] and lasting team [[compatibility]].',
        options: ['Insofar as', 'As opposed to', 'In light of', 'No matter how'],
        correctIndex: 3,
        explanation:
          'Cấu trúc mệnh đề nhượng bộ "No matter how + ADJ (persuasive) + S + V" ("cho dù hồ sơ trực tuyến có thuyết phục đến đâu đi nữa") khớp trọn vẹn cả cú pháp lẫn nghĩa tương phản với "still require".',
        distractorNotes:
          'Insofar as không kéo tính từ persuasive lên trước chủ ngữ; As opposed to và In light of là cụm giới từ không dẫn mệnh đề.',
        vocab: [
          {
            match: 'templates',
            lemma: 'template',
            pos: 'n',
            ipa: '/ˈtem.pleɪt/',
            meaning: 'mã mẫu, khuôn thiết kế có sẵn',
          },
          {
            match: 'assessment',
            lemma: 'assessment',
            pos: 'n',
            ipa: '/əˈses.mənt/',
            meaning: 'sự đánh giá năng lực',
          },
          {
            match: 'compatibility',
            lemma: 'compatibility',
            pos: 'n',
            ipa: '/kəmˌpæt.əˈbɪl.ə.ti/',
            meaning: 'mức độ phù hợp khi làm việc nhóm',
          },
        ],
      },
      {
        id: 't6-q19',
        topicId: 'connectors',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Công nghệ',
        passage:
          'Universities piloting automated essay-feedback tools have sparked lively debate over the proper role of software in humanities courses. Senior lecturers acknowledge that digital assistants are helpful ______ they relieve instructors from repetitive mechanical checks, yet they cannot replace nuanced human mentorship. Students still rely on face-to-face seminars to refine original arguments and challenge weak [[assumptions]]. Deans therefore frame classroom automation as a [[supplementary]] aid rather than a [[substitute]] for faculty guidance.',
        options: ['insofar as', 'as opposed to', 'in light of', 'lest'],
        correctIndex: 0,
        explanation:
          'Liên từ "insofar as + mệnh đề" ("trong chừng mực mà / xét về khía cạnh") giới hạn đúng phạm vi hữu ích của trợ lý số trước vế phản biện "yet".',
        distractorNotes:
          'as opposed to và in light of là cụm giới từ không đứng trước mệnh đề S + V; lest mang nghĩa "kẻo mà" (ngược hoàn toàn ý tích cực của vế sau).',
        vocab: [
          {
            match: 'assumptions',
            lemma: 'assumption',
            pos: 'n',
            ipa: '/əˈsʌmp.ʃən/',
            meaning: 'giả định lập luận',
          },
          {
            match: 'supplementary',
            lemma: 'supplementary',
            pos: 'adj',
            ipa: '/ˌsʌp.lɪˈmen.tər.i/',
            meaning: 'bổ trợ, hỗ trợ thêm',
          },
          {
            match: 'substitute',
            lemma: 'substitute',
            pos: 'n',
            ipa: '/ˈsʌb.stɪ.tjuːt/',
            meaning: 'vật hoặc người thay thế',
          },
        ],
      },
      {
        id: 't6-q20',
        topicId: 'connectors',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Văn hóa',
        passage:
          'Imperial silk scrolls painted with natural mineral dyes deteriorate rapidly when exposed to tropical moisture and ultraviolet glare. Museum conservators now seal these fragile heirlooms inside nitrogen-filled glass cabinets ______ ambient humidity accelerate pigment decay over the coming decades. Visitors inspect high-resolution touchscreens nearby to examine microscopic brushwork without approaching the original [[textiles]]. Strict microclimate [[protocols]] allow future generations to admire the authentic [[pigments]] intact.',
        options: ['insofar as', 'provided that', 'lest', 'even so'],
        correctIndex: 2,
        explanation:
          'Liên từ trang trọng "lest + S (ambient humidity) + V nguyên mẫu (accelerate)" mang nghĩa "kẻo mà độ ẩm môi trường đẩy nhanh sự phai màu", khớp chặt cả thể giả định lẫn mục đích bảo quản.',
        distractorNotes:
          'insofar as và provided that không dùng thể giả định (sẽ phải chia accelerates) và sai nghĩa phòng ngừa; even so là trạng từ liên kết.',
        vocab: [
          {
            match: 'textiles',
            lemma: 'textile',
            pos: 'n',
            ipa: '/ˈtek.staɪl/',
            meaning: 'hiện vật dệt lụa cổ',
          },
          {
            match: 'protocols',
            lemma: 'protocol',
            pos: 'n',
            ipa: '/ˈprəʊ.tə.kɒl/',
            meaning: 'quy chuẩn bảo quản nghiêm ngặt',
          },
          {
            match: 'pigments',
            lemma: 'pigment',
            pos: 'n',
            ipa: '/ˈpɪɡ.mənt/',
            meaning: 'chất màu khoáng tự nhiên',
          },
        ],
      },
    ],
  },
  {
    topicId: 'correlatives',
    title: 'Neither/Either, Hòa hợp chủ vị & Đảo ngữ',
    shortTitle: 'Tương quan & Đảo ngữ',
    subtitle:
      'Liên từ tương quan, hòa hợp chủ vị mở rộng (as well as, the/a number of, V-ing) và toàn bộ đảo ngữ phủ định trọng tâm (Not only, Seldom, Little, Only after, No sooner...than).',
    theory: {
      summary:
        'Chuyên đề mở rộng từ liên từ tương quan neither...nor / either...or sang trọn bộ quy tắc hòa hợp chủ vị nâng cao và các cấu trúc đảo ngữ phủ định/giới hạn thường xuất hiện ở mức Vận dụng - Vận dụng cao trong đề THPT QG.',
      rules: [
        {
          formula: 'Neither A nor B / Either A or B + V(theo B) & Tránh phủ định kép (not ... either)',
          explanation:
            'Động từ chia theo chủ ngữ gần nhất (B); giữ cấu trúc song song hai vế và dùng either cuối câu phủ định, còn neither/nor + Aux + S + V khi đồng tình phủ định.',
          example: 'Neither the cups nor the teapot is cracked; the tray was not chipped either.',
        },
        {
          formula: 'A, as well as / along with / together with B, + V(theo A)',
          explanation:
            'Cụm phụ kèm theo sau as well as, along with, together with không làm thay đổi số của chủ ngữ chính A đứng đầu câu.',
          example: 'The head coach, along with six reserve players, is boarding the morning train.',
        },
        {
          formula: 'The number of + N(pl) + V(sg) vs A number of + N(pl) + V(pl) | V-ing Subject + V(sg)',
          explanation:
            'A number of ("nhiều") chia số nhiều; The number of ("con số") và chủ ngữ danh động từ (V-ing + tân ngữ số nhiều) luôn chia số ít.',
          example: 'A number of bakeries have opened early; Cycling steep hills builds stamina.',
        },
        {
          formula: 'Not only + Aux + S + V ... but (S) also ...',
          explanation:
            'Khi Not only đứng đầu câu, mệnh đề đầu bắt buộc đảo trợ động từ lên trước chủ ngữ rồi mới đến động từ nguyên mẫu/phân từ.',
          example: 'Not only did the choir sing flawlessly, but they also played acoustic guitars.',
        },
        {
          formula: 'Rarely / Seldom / Never / Little + Aux + S + V',
          explanation:
            'Các trạng từ phủ định hoặc bán phủ định đặt ở đầu câu luôn kích hoạt đảo ngữ trợ động từ lên trước chủ ngữ.',
          example: 'Rarely have hikers seen such clear skies; Little did Sam expect the farewell party.',
        },
        {
          formula: 'Only after / Only when + [Clause/Phrase] + Aux + S + V | No sooner had S V3 than ... / Hardly had S V3 when ...',
          explanation:
            'Với Only after/when, đảo ngữ diễn ra ở MỆNH ĐỀ CHÍNH phía sau; nhớ đúng cặp No sooner ... than và Hardly/Scarcely ... when.',
          example: 'Only after the final bell rang did students close their notebooks.',
        },
      ],
      traps: [
        {
          trap: 'Chia động từ số nhiều theo danh từ số nhiều đứng sau along with / as well as hoặc đứng sau chủ ngữ V-ing.',
          fix: 'Gạch bỏ tạm cụm phụ (along with...) và tân ngữ sau V-ing để nhìn thẳng vào chủ ngữ cốt lõi rồi mới chia động từ.',
        },
        {
          trap: 'Đảo ngữ nhưng vẫn chia đuôi -s/-ed cho động từ chính sau did/does (VD: did the choir sings / did students closed).',
          fix: 'Sau trợ động từ do/does/did luôn đưa động từ chính về dạng nguyên mẫu không chia.',
        },
        {
          trap: 'Quên đảo ngữ ở mệnh đề chính sau "Only after + Clause" hoặc đảo nhầm ngay trong mệnh đề phụ sau Only after.',
          fix: 'Mệnh đề ngay sau Only after giữ trật tự bình thường (S + V); đảo Aux + S + V ở mệnh đề chính theo sau.',
        },
        {
          trap: 'Ghép chéo cặp No sooner ... when hoặc Hardly/Scarcely ... than.',
          fix: 'Ghi nhớ mẹo so sánh hơn: sooner có đuôi -er nên đi với than; còn Hardly và Scarcely đi với when.',
        },
      ],
    },
    extraQuestions: [
      {
        id: 't7-q13',
        topicId: 'correlatives',
        level: 'warmup',
        difficulty: 'Thông hiểu',
        theme: 'Khoa học',
        passage:
          'The chief [[marine]] biologist, along with four graduate assistants, ______ preparing deep-water sampling gear for tomorrow\'s [[expedition]].',
        options: ['are', 'were', 'is', 'have been'],
        correctIndex: 2,
        explanation:
          'Với cấu trúc "A, along with B", động từ chia theo chủ ngữ chính A ("The chief marine biologist" - số ít) và khớp bối cảnh hiện tại tiếp diễn cho chuyến đi ngày mai, nên chọn "is".',
        distractorNotes:
          'are, were và have been đều chia số nhiều do bị đánh lạc hướng bởi cụm phụ "four graduate assistants".',
        vocab: [
          {
            match: 'marine',
            lemma: 'marine',
            pos: 'adj',
            ipa: '/məˈriːn/',
            meaning: 'thuộc về biển, đại dương',
            note: 'Collocation: marine biologist',
          },
          {
            match: 'expedition',
            lemma: 'expedition',
            pos: 'n',
            ipa: '/ˌek.spəˈdɪʃ.ən/',
            meaning: 'chuyến thám hiểm khoa học',
          },
        ],
      },
      {
        id: 't7-q14',
        topicId: 'correlatives',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Đô thị',
        passage:
          'Asphalt plazas trap rainwater and overwhelm underground pipes whenever tropical storms sweep over major cities. Integrating permeable stone pavements across dense commercial districts ______ municipal storm drains absorb intense downpours without street flooding. Porous paving blocks also filter oil residues before runoff reaches urban [[aquifers]]. City councils are now updating public tender rules to [[prioritize]] water-absorbing [[surfaces]] in plaza renovations.',
        options: ['helps', 'help', 'have helped', 'are helping'],
        correctIndex: 0,
        explanation:
          'Chủ ngữ của câu là cụm danh động từ "Integrating permeable stone pavements..." (luôn tính là chủ ngữ số ít), nên động từ chính phải chia số ít "helps".',
        distractorNotes:
          'help, have helped và are helping đều là dạng số nhiều (sai do chia nhầm theo danh từ số nhiều pavements hoặc districts).',
        vocab: [
          {
            match: 'aquifers',
            lemma: 'aquifer',
            pos: 'n',
            ipa: '/ˈæk.wɪ.fər/',
            meaning: 'tầng chứa nước ngầm',
          },
          {
            match: 'prioritize',
            lemma: 'prioritize',
            pos: 'v',
            ipa: '/praɪˈɒr.ə.taɪz/',
            meaning: 'ưu tiên hàng đầu',
          },
          {
            match: 'surfaces',
            lemma: 'surface',
            pos: 'n',
            ipa: '/ˈsɜː.fɪs/',
            meaning: 'bề mặt công trình, mặt đường',
          },
        ],
      },
      {
        id: 't7-q15',
        topicId: 'correlatives',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Môi trường',
        passage:
          'Dry-season water shortages have forced island hospitality boards to rethink how resorts manage daily laundry and garden irrigation. Over the past three years, a growing number of coastal hotels ______ graywater filtration loops to recycle shower water for landscaping. Participating properties report cutting municipal freshwater [[withdrawals]] by nearly thirty-five percent during peak summer bookings. Tourism associations plan to highlight certified water-saving resorts on official [[ecotourism]] [[directories]].',
        options: ['has installed', 'installs', 'was installing', 'have installed'],
        correctIndex: 3,
        explanation:
          'Cụm "a growing number of + N(số nhiều: coastal hotels)" mang nghĩa "ngày càng nhiều khách sạn" nên đi với động từ số nhiều, kết hợp dấu hiệu "Over the past three years" chọn "have installed".',
        distractorNotes:
          'has installed, installs và was installing đều chia số ít (nhầm với cấu trúc "the number of").',
        vocab: [
          {
            match: 'withdrawals',
            lemma: 'withdrawal',
            pos: 'n',
            ipa: '/wɪðˈdrɔː.əl/',
            meaning: 'lượng nước khai thác sử dụng',
          },
          {
            match: 'ecotourism',
            lemma: 'ecotourism',
            pos: 'n',
            ipa: '/ˈiː.kəʊˌtʊə.rɪ.zəm/',
            meaning: 'du lịch sinh thái bền vững',
          },
          {
            match: 'directories',
            lemma: 'directory',
            pos: 'n',
            ipa: '/daɪˈrek.tər.i/',
            meaning: 'danh bạ giới thiệu chính thức',
          },
        ],
      },
      {
        id: 't7-q16',
        topicId: 'correlatives',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Công nghệ',
        passage:
          'Server farms powering cloud artificial intelligence consume vast quantities of chilled air to keep processor racks below thermal limits. Not only ______ electricity demand across the regional data hub by thirty percent, but it also extended microchip lifespans by two years. Engineers achieved this leap by circulating dielectric fluid directly across high-density server blades. Utility planners now view liquid cooling as an essential [[benchmark]] for sustainable [[computing]] [[expansion]].',
        options: [
          'the liquid cooling array cut',
          'did the liquid cooling array cut',
          'did the liquid cooling array cuts',
          'cut the liquid cooling array',
        ],
        correctIndex: 1,
        explanation:
          'Khi "Not only" mở đầu câu, mệnh đề đầu bắt buộc đảo trợ động từ quá khứ đơn (khớp với "extended"): did + S (the liquid cooling array) + V nguyên mẫu (cut).',
        distractorNotes:
          'A thiếu đảo ngữ; C chia sai đuôi -s sau did; D đảo trực tiếp động từ thường cut mà thiếu trợ động từ did.',
        vocab: [
          {
            match: 'benchmark',
            lemma: 'benchmark',
            pos: 'n',
            ipa: '/ˈbentʃ.mɑːk/',
            meaning: 'tiêu chuẩn chuẩn mực của ngành',
          },
          {
            match: 'computing',
            lemma: 'computing',
            pos: 'n',
            ipa: '/kəmˈpjuː.tɪŋ/',
            meaning: 'hạ tầng điện toán',
          },
          {
            match: 'expansion',
            lemma: 'expansion',
            pos: 'n',
            ipa: '/ɪkˈspæn.ʃən/',
            meaning: 'sự mở rộng quy mô',
          },
        ],
      },
      {
        id: 't7-q17',
        topicId: 'correlatives',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Kinh tế',
        passage:
          'Small agricultural distributors in rural provinces traditionally kept paper receipts that delayed tax filings and bank loan reviews. Seldom ______ such rapid adoption of mobile electronic invoicing among family-owned farm suppliers. Within eighteen months of launching zero-fee accounting apps, over seventy percent of licensed wholesalers switched to digital ledgers. Credit officers report that verified transaction histories have shortened working-capital [[approvals]] and lowered borrowing [[friction]] for local [[enterprises]].',
        options: [
          'economists have observed',
          'did economists observed',
          'have economists observed',
          'economists observed',
        ],
        correctIndex: 2,
        explanation:
          'Trạng từ bán phủ định "Seldom" đặt đầu câu kích hoạt đảo ngữ hiện tại hoàn thành: have + S (economists) + V3 (observed).',
        distractorNotes:
          'A và D không đảo ngữ; B sai ngữ pháp vì giữ dạng quá khứ observed sau trợ động từ did.',
        vocab: [
          {
            match: 'approvals',
            lemma: 'approval',
            pos: 'n',
            ipa: '/əˈpruː.vəl/',
            meaning: 'quy trình phê duyệt tín dụng',
          },
          {
            match: 'friction',
            lemma: 'friction',
            pos: 'n',
            ipa: '/ˈfrɪk.ʃən/',
            meaning: 'trở ngại, rào cản thủ tục',
          },
          {
            match: 'enterprises',
            lemma: 'enterprise',
            pos: 'n',
            ipa: '/ˈen.tə.praɪz/',
            meaning: 'doanh nghiệp, cơ sở kinh doanh',
          },
        ],
      },
      {
        id: 't7-q18',
        topicId: 'correlatives',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Sức khỏe',
        passage:
          'A burst supply main near the northern waterworks temporarily forced downtown districts to boil tap water last weekend. Only after independent laboratories verified bacterial tests from thirty sampling sites ______ the precautionary advisory for households. Transparent hourly updates on the utility website helped curb rumor-driven panic buying at local groceries. Public health directors praised the swift [[containment]] and transparent [[communication]] throughout the [[incident]].',
        options: [
          'did municipal officials lift',
          'municipal officials lifted',
          'did municipal officials lifted',
          'lifted municipal officials',
        ],
        correctIndex: 0,
        explanation:
          'Cấu trúc "Only after + mệnh đề phụ" yêu cầu đảo ngữ ở mệnh đề chính phía sau: did + S (municipal officials) + V nguyên mẫu (lift).',
        distractorNotes:
          'B quên đảo ngữ ở mệnh đề chính; C chia thừa đuôi -ed sau did; D đảo trực tiếp động từ thường mà thiếu trợ động từ.',
        vocab: [
          {
            match: 'containment',
            lemma: 'containment',
            pos: 'n',
            ipa: '/kənˈteɪn.mənt/',
            meaning: 'sự khoanh vùng kiểm soát sự cố',
          },
          {
            match: 'communication',
            lemma: 'communication',
            pos: 'n',
            ipa: '/kəˌmjuː.nɪˈkeɪ.ʃən/',
            meaning: 'công tác truyền thông thông tin',
          },
          {
            match: 'incident',
            lemma: 'incident',
            pos: 'n',
            ipa: '/ˈɪn.sɪ.dənt/',
            meaning: 'sự cố kỹ thuật xảy ra đột xuất',
          },
        ],
      },
      {
        id: 't7-q19',
        topicId: 'correlatives',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Du lịch',
        passage:
          'For years, weekend travelers heading to the coastal archipelago endured forty-minute ticket bottlenecks every Saturday morning. ______ the ferry terminal activated its automated QR boarding gates than peak departure queues vanished along the pier. Passengers now clear security checks in under ninety seconds using synced smartphone passes. Port operators estimate that faster [[turnaround]] will allow two extra daily [[crossings]] during summer [[holidays]].',
        options: [
          'Hardly had',
          'Scarcely had',
          'Not only had',
          'No sooner had',
        ],
        correctIndex: 3,
        explanation:
          'Liên từ "than" ở vế sau là dấu hiệu bắt buộc của cấu trúc đảo ngữ "No sooner + had + S + V3 + than + S + V2" ("vừa mới kích hoạt cổng tự động thì hàng dài đã biến mất").',
        distractorNotes:
          'Hardly had và Scarcely had phải đi với liên từ "when" thay vì "than"; Not only had đi với cặp "but also".',
        vocab: [
          {
            match: 'turnaround',
            lemma: 'turnaround',
            pos: 'n',
            ipa: '/ˈtɜːn.ə.raʊnd/',
            meaning: 'thời gian quay vòng chuyến tàu/phà',
          },
          {
            match: 'crossings',
            lemma: 'crossing',
            pos: 'n',
            ipa: '/ˈkrɒs.ɪŋ/',
            meaning: 'chuyến phà vượt biển',
          },
          {
            match: 'holidays',
            lemma: 'holiday',
            pos: 'n',
            ipa: '/ˈhɒl.ə.deɪ/',
            meaning: 'kỳ nghỉ lễ cao điểm',
          },
        ],
      },
      {
        id: 't7-q20',
        topicId: 'correlatives',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Giáo dục',
        passage:
          'A provincial high school invited local geologists to test soil drainage before breaking ground on a new athletics track. Little ______ that a routine trench survey behind the gymnasium would uncover glazed ceramic kilns dating back six centuries. Construction crews immediately halted excavation while university historians cordoned off the heritage zone. Students now assist visiting curators by cataloging pottery [[fragments]] during weekly field [[workshops]], turning an unexpected delay into a living [[classroom]].',
        options: [
          'the engineers suspected',
          'did the engineers suspect',
          'had the engineers suspect',
          'suspected the engineers',
        ],
        correctIndex: 1,
        explanation:
          'Trạng từ phủ định "Little" đứng đầu câu yêu cầu đảo ngữ ở quá khứ đơn: Little + did + S (the engineers) + V nguyên mẫu (suspect) ("các kỹ sư chẳng hề ngờ rằng...").',
        distractorNotes:
          'A không đảo ngữ; C dùng trợ động từ had nhưng thiếu phân từ suspected; D đảo trực tiếp động từ thường mà không mượn trợ động từ did.',
        vocab: [
          {
            match: 'fragments',
            lemma: 'fragment',
            pos: 'n',
            ipa: '/ˈfræɡ.mənt/',
            meaning: 'mảnh vỡ gốm cổ khảo cổ',
          },
          {
            match: 'workshops',
            lemma: 'workshop',
            pos: 'n',
            ipa: '/ˈwɜːk.ʃɒp/',
            meaning: 'buổi thực hành chuyên đề',
          },
          {
            match: 'classroom',
            lemma: 'classroom',
            pos: 'n',
            ipa: '/ˈklɑːs.ruːm/',
            meaning: 'lớp học thực tế sống động',
          },
        ],
      },
    ],
  },
];
