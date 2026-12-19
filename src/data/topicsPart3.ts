import type { Topic } from '../types/quiz';

export const topicsPart3: Topic[] = [
  {
    id: 'tenses-passive',
    order: 8,
    category: 'extended',
    accent: 'indigo',
    title: 'Thì, Hòa hợp thì & Câu bị động',
    shortTitle: 'Thì & Bị động',
    subtitle:
      'Hòa hợp thì trong mệnh đề thời gian, hoàn thành và các dạng bị động học thuật.',
    theory: {
      summary:
        'Trong đề THPT QG, câu hỏi về thì và bị động hiếm khi kiểm tra chia động từ đơn lẻ mà tập trung vào trục thời gian giữa hai hành động (hòa hợp thì), mệnh đề thời gian tương lai (không dùng will) và các cấu trúc bị động học thuật như bị động tường thuật, bị động tiếp diễn, sai khiến và bẫy nội động từ.',
      rules: [
        {
          formula: 'S + have/has + V3  <->  over the past few years / since + mốc quá khứ',
          explanation:
            'Hiện tại hoàn thành diễn tả hành động bắt đầu trong quá khứ và kéo dài hoặc còn kết quả tới hiện tại; quá khứ đơn dùng với mốc đã khép lại (in 2019, last spring).',
          example:
            'The town library has doubled its audio collection over the past five years.',
        },
        {
          formula: 'By the time + S + V(past), S + had + V3  |  By + mốc tương lai, S + will have + V3',
          explanation:
            'Quá khứ hoàn thành nhấn mạnh hành động xảy ra trước một mốc quá khứ; tương lai hoàn thành nhấn mạnh hành động hoàn tất trước một mốc tương lai (by Friday, by next autumn).',
          example:
            'By midnight, the bakers had frosted every cake; by Friday, we will have painted the studio.',
        },
        {
          formula: 'Once / As soon as / Until + S + V(present simple / present perfect), S + will + V',
          explanation:
            'Trong mệnh đề trạng ngữ chỉ thời gian hướng về tương lai, không dùng will/would; phải lùi về hiện tại đơn hoặc hiện tại hoàn thành.',
          example:
            'The orchestra will begin playing once the conductor steps onto the podium.',
        },
        {
          formula: 'Passive: be + being + V3  |  modal + be + V3  |  will have been + V3',
          explanation:
            'Xác định chủ ngữ chịu tác động và thì/động từ khuyết thiếu của câu để giữ đúng trợ động từ bị động (đang diễn ra, bắt buộc, hoàn thành).',
          example:
            'The wooden footbridge is being repainted this week and must be checked before reopening.',
        },
        {
          formula: 'S + be + thought / said / estimated + to V / to have V3 / to have been V3',
          explanation:
            'Bị động tường thuật dùng to V cho hành động hiện tại/tương lai, và to have V3 (hoặc to have been V3 nếu bị động) khi hành động xảy ra trước thời điểm tường thuật.',
          example:
            'An early frost is thought to have spoiled the orchard blossoms last month.',
        },
        {
          formula: 'have / get + Object (vật) + V3 (Causative Passive)',
          explanation:
            'Cấu trúc nhờ/thuê ai làm gì lên một đối tượng dùng phân từ quá khứ V3 sau tân ngữ chỉ vật hoặc đối tượng chịu tác động.',
          example:
            'Minh had his bicycle brakes adjusted at the corner repair shop yesterday.',
        },
      ],
      traps: [
        {
          trap: 'Dùng "will" trong mệnh đề thời gian có once, as soon as, until, before, after khi mệnh đề chính ở tương lai.',
          fix: 'Thay will bằng hiện tại đơn (hoặc hiện tại hoàn thành để nhấn mạnh sự hoàn tất trước khi hành động chính diễn ra).',
        },
        {
          trap: 'Chia bị động cho nội động từ hoặc động từ trạng thái như happen, disappear, belong to, emerge.',
          fix: 'Các động từ không có tân ngữ trực tiếp tuyệt đối không có dạng bị động; luôn giữ thể chủ động (happened, belongs to, disappeared).',
        },
        {
          trap: 'Nhầm to V và to have V3 trong câu bị động tường thuật (is thought to spoil vs to have spoiled).',
          fix: 'Đối chiếu thời gian: nếu sự việc đã xảy ra trước lúc được tường thuật, bắt buộc dùng to have V3 (hoặc to have been V3).',
        },
        {
          trap: 'Dùng thì quá khứ đơn khi có cụm "over the past few years / since + S + V2" hoặc dùng hiện tại hoàn thành khi có mốc quá khứ xác định.',
          fix: 'Đọc kỹ dấu hiệu thời gian ở cả câu chứa chỗ trống lẫn các câu lân cận để chốt trục thời gian.',
        },
      ],
    },
    questions: [
      {
        id: 't8-q1',
        topicId: 'tenses-passive',
        level: 'warmup',
        difficulty: 'Nhận biết',
        theme: 'Công nghệ',
        passage:
          'Cloud computing ______ the way small enterprises store [[proprietary]] records since the platform launched in 2016.',
        options: [
          'has transformed',
          'transformed',
          'transforms',
          'will transform',
        ],
        correctIndex: 0,
        explanation:
          'Mệnh đề "since the platform launched in 2016" chỉ mốc bắt đầu trong quá khứ kéo dài đến hiện tại, nên mệnh đề chính dùng thì hiện tại hoàn thành "has transformed".',
        distractorNotes:
          'B sai vì quá khứ đơn không đi với mệnh đề chính của "since"; C chỉ thói quen hiện tại; D chỉ tương lai.',
        vocab: [
          {
            match: 'proprietary',
            lemma: 'proprietary',
            pos: 'adj',
            ipa: '/prəˈpraɪ.ə.tər.i/',
            meaning: 'độc quyền, thuộc quyền sở hữu riêng',
            note: 'proprietary data / software: dữ liệu / phần mềm độc quyền',
          },
        ],
      },
      {
        id: 't8-q2',
        topicId: 'tenses-passive',
        level: 'warmup',
        difficulty: 'Nhận biết',
        theme: 'Đô thị',
        passage:
          'Commuters are advised to take [[alternate]] routes while the northern subway terminal ______ this month.',
        options: [
          'is upgrading',
          'is being upgraded',
          'has upgraded',
          'upgraded',
        ],
        correctIndex: 1,
        explanation:
          'Chủ ngữ "the northern subway terminal" chịu tác động và có ngữ cảnh đang diễn ra ("are advised", "while", "this month"), nên dùng bị động hiện tại tiếp diễn "is being upgraded".',
        distractorNotes:
          'A, C và D đều ở thể chủ động, sai nghĩa vì nhà ga được nâng cấp chứ không tự nâng cấp.',
        vocab: [
          {
            match: 'alternate',
            lemma: 'alternate',
            pos: 'adj',
            ipa: '/ˈɔːl.tə.nət/',
            meaning: 'thay thế, dự phòng',
            note: 'alternate routes: các tuyến đường thay thế',
          },
        ],
      },
      {
        id: 't8-q3',
        topicId: 'tenses-passive',
        level: 'warmup',
        difficulty: 'Thông hiểu',
        theme: 'Môi trường',
        passage:
          'The coastal [[reservoir]] will automatically open its floodgates once the water level ______ the safety threshold.',
        options: [
          'will reach',
          'reached',
          'reaches',
          'is reached',
        ],
        correctIndex: 2,
        explanation:
          'Sau liên từ thời gian "once" hướng về tương lai, không dùng "will" mà dùng thì hiện tại đơn "reaches" với chủ ngữ số ít "the water level".',
        distractorNotes:
          'A sai quy tắc dùng "will" trong mệnh đề thời gian; B sai hòa hợp thì với "will open"; D sai thể bị động.',
        vocab: [
          {
            match: 'reservoir',
            lemma: 'reservoir',
            pos: 'n',
            ipa: '/ˈrez.ə.vwɑːr/',
            meaning: 'hồ chứa nước',
            note: 'water reservoir: hồ chứa nước ngọt',
          },
        ],
      },
      {
        id: 't8-q4',
        topicId: 'tenses-passive',
        level: 'warmup',
        difficulty: 'Thông hiểu',
        theme: 'Sức khỏe',
        passage:
          'Every batch of pediatric medicine ______ by an independent laboratory before it enters [[circulation]].',
        options: [
          'must verify',
          'must be verifying',
          'has verified',
          'must be verified',
        ],
        correctIndex: 3,
        explanation:
          'Chủ ngữ "Every batch of pediatric medicine" chịu tác động của "by an independent laboratory", nên dùng bị động với động từ khuyết thiếu "must be verified".',
        distractorNotes:
          'A, B và C đều ở thể chủ động, không tương thích với tác nhân "by an independent laboratory".',
        vocab: [
          {
            match: 'circulation',
            lemma: 'circulation',
            pos: 'n',
            ipa: '/ˌsɜː.kjəˈleɪ.ʃən/',
            meaning: 'sự lưu hành, phân phối',
            note: 'enter circulation: đi vào lưu hành',
          },
        ],
      },
      {
        id: 't8-q5',
        topicId: 'tenses-passive',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Khoa học',
        passage:
          'Glaciologists monitoring the Antarctic peninsula rely on satellite radar to measure ice loss with millimeter [[precision]]. Over the past decade, international teams ______ a steady thinning of coastal shelves that once acted as natural barriers. These findings have [[prompted]] climate agencies to revise sea-level projections for low-lying deltas. Policymakers now treat the polar data as an urgent [[benchmark]] for coastal defense.',
        options: [
          'documented',
          'have documented',
          'will document',
          'were documenting',
        ],
        correctIndex: 1,
        explanation:
          'Cụm trạng ngữ "Over the past decade" gắn với hiện tại (câu sau dùng "have prompted", "now treat"), yêu cầu thì hiện tại hoàn thành "have documented".',
        distractorNotes:
          'A (quá khứ đơn) cắt đứt liên hệ với hiện tại; C sai mốc thời gian sang tương lai; D diễn tả hành động đang diễn ra tại một thời điểm quá khứ cụ thể.',
        vocab: [
          {
            match: 'precision',
            lemma: 'precision',
            pos: 'n',
            ipa: '/prɪˈsɪʒ.ən/',
            meaning: 'độ chính xác cao',
            note: 'with millimeter precision: với độ chính xác từng milimet',
          },
          {
            match: 'prompted',
            lemma: 'prompt',
            pos: 'v',
            ipa: '/prɒmpt/',
            meaning: 'thúc đẩy, khiến ai hành động',
            note: 'prompt sb to do sth: khiến ai phải làm gì',
          },
          {
            match: 'benchmark',
            lemma: 'benchmark',
            pos: 'n',
            ipa: '/ˈbentʃ.mɑːk/',
            meaning: 'chuẩn mực đối chiếu',
            note: 'serve as a benchmark: đóng vai trò chuẩn mực',
          },
        ],
      },
      {
        id: 't8-q6',
        topicId: 'tenses-passive',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Văn hóa',
        passage:
          'Conservation work on the imperial citadel demanded extreme patience because centuries of humidity had weakened the lime mortar. Artisans ______ the outer courtyard murals when a routine probe [[uncovered]] a sealed ceramic vault beneath the flagstones. Inside lay bronze ceremonial vessels bearing inscriptions from an earlier [[dynasty]]. Historians immediately paused the masonry schedule so specialists could [[catalogue]] every artifact.',
        options: [
          'were restoring',
          'have restored',
          'restore',
          'will be restoring',
        ],
        correctIndex: 0,
        explanation:
          'Hành động đang diễn ra trong quá khứ (phục chế tranh tường) thì bị hành động khác xen vào ("when a routine probe uncovered..."), nên dùng quá khứ tiếp diễn "were restoring".',
        distractorNotes:
          'B (hiện tại hoàn thành), C (hiện tại đơn) và D (tương lai tiếp diễn) đều lệch trục thời gian quá khứ của toàn đoạn văn.',
        vocab: [
          {
            match: 'uncovered',
            lemma: 'uncover',
            pos: 'v',
            ipa: '/ʌnˈkʌv.ər/',
            meaning: 'phát lộ, khám phá ra',
            note: 'uncover evidence / a vault: phát hiện chứng cứ / hầm chứa',
          },
          {
            match: 'dynasty',
            lemma: 'dynasty',
            pos: 'n',
            ipa: '/ˈdɪn.ə.sti/',
            meaning: 'triều đại',
            note: 'an earlier dynasty: một triều đại trước đó',
          },
          {
            match: 'catalogue',
            lemma: 'catalogue',
            pos: 'v',
            ipa: '/ˈkæt.əl.ɒɡ/',
            meaning: 'lập danh mục, phân loại lưu trữ',
            note: 'catalogue artifacts: lập danh mục hiện vật',
          },
        ],
      },
      {
        id: 't8-q7',
        topicId: 'tenses-passive',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Đô thị',
        passage:
          'Severe monsoon rain flooded several eastern districts last November and disrupted rail services for two days. By the time emergency pumps reached the main underpass, maintenance crews ______ the [[evacuation]] of all stranded buses. Local dispatchers praised the rapid [[coordination]] between transit drivers and neighborhood volunteers. Afterward, city engineers drafted a [[comprehensive]] drainage review to prevent similar bottlenecks.',
        options: [
          'have completed',
          'were completing',
          'complete',
          'had already completed',
        ],
        correctIndex: 3,
        explanation:
          'Cấu trúc "By the time + S + V(quá khứ đơn), S + had + V3" diễn tả việc sơ tán đã hoàn tất trước thời điểm máy bơm khẩn cấp tới nơi.',
        distractorNotes:
          'A dùng sai hiện tại hoàn thành trong ngữ cảnh quá khứ xác định ("last November"); B diễn tả hành động chưa xong lúc đó; C sai thì hiện tại.',
        vocab: [
          {
            match: 'evacuation',
            lemma: 'evacuation',
            pos: 'n',
            ipa: '/ɪˌvæk.juˈeɪ.ʃən/',
            meaning: 'sự sơ tán',
            note: 'complete an evacuation: hoàn tất việc sơ tán',
          },
          {
            match: 'coordination',
            lemma: 'coordination',
            pos: 'n',
            ipa: '/kəʊˌɔː.dɪˈneɪ.ʃən/',
            meaning: 'sự phối hợp nhịp nhàng',
            note: 'rapid coordination: sự phối hợp nhanh chóng',
          },
          {
            match: 'comprehensive',
            lemma: 'comprehensive',
            pos: 'adj',
            ipa: '/ˌkɒm.prɪˈhen.sɪv/',
            meaning: 'toàn diện, bao quát',
            note: 'a comprehensive review: cuộc rà soát toàn diện',
          },
        ],
      },
      {
        id: 't8-q8',
        topicId: 'tenses-passive',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Môi trường',
        passage:
          'Industrial parks across the delta are phasing out coal boilers in favor of rooftop solar arrays and biomass heat. According to the ministry roadmap, participating factories ______ their combined carbon output by forty percent by 2030. To keep smaller suppliers on track, provincial banks offer low-interest green loans for equipment [[retrofits]]. Auditors will verify annual emissions through [[transparent]] digital meters rather than self-reported [[ledgers]].',
        options: [
          'reduced',
          'have reduced',
          'will have reduced',
          'will be reducing',
        ],
        correctIndex: 2,
        explanation:
          'Mốc "by 2030" chỉ hạn chót trong tương lai mà kết quả ("by forty percent") sẽ hoàn tất trước mốc đó, nên bắt buộc dùng tương lai hoàn thành "will have reduced".',
        distractorNotes:
          'A (quá khứ đơn) và B (hiện tại hoàn thành) mâu thuẫn với mốc tương lai "by 2030"; D không diễn đạt sự hoàn tất định lượng trước mốc thời gian.',
        vocab: [
          {
            match: 'retrofits',
            lemma: 'retrofit',
            pos: 'n',
            ipa: '/ˈret.rəʊ.fɪt/',
            meaning: 'việc cải tạo, nâng cấp thiết bị cũ',
            note: 'equipment retrofit: cải tạo thiết bị hiện có',
          },
          {
            match: 'transparent',
            lemma: 'transparent',
            pos: 'adj',
            ipa: '/trænˈspær.ənt/',
            meaning: 'minh bạch, rõ ràng',
            note: 'transparent reporting: báo cáo minh bạch',
          },
          {
            match: 'ledgers',
            lemma: 'ledger',
            pos: 'n',
            ipa: '/ˈledʒ.ər/',
            meaning: 'sổ sách ghi chép',
            note: 'self-reported ledger: sổ ghi chép tự khai báo',
          },
        ],
      },
      {
        id: 't8-q9',
        topicId: 'tenses-passive',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Công nghệ',
        passage:
          'Autonomous delivery vans face strict municipal [[oversight]] before they can operate near school zones. City regulators have announced that commercial [[deployment]] will remain suspended until the navigation software ______ every winter weather simulation. Engineers are currently feeding thousands of low-visibility road recordings into the testing cluster. Once cleared, the fleet will operate under a strict daytime speed [[ceiling]].',
        options: [
          'has passed',
          'will pass',
          'will have passed',
          'passed',
        ],
        correctIndex: 0,
        explanation:
          'Trong mệnh đề thời gian bắt đầu bằng "until" đi với mệnh đề chính tương lai ("will remain"), không dùng "will"; dùng hiện tại hoàn thành "has passed" để nhấn mạnh phần mềm phải vượt qua trọn vẹn bài kiểm tra trước khi lệnh đình chỉ được gỡ.',
        distractorNotes:
          'B và C sai quy tắc cấm dùng "will" trong mệnh đề thời gian; D (quá khứ đơn) không hòa hợp với "will remain suspended".',
        vocab: [
          {
            match: 'oversight',
            lemma: 'oversight',
            pos: 'n',
            ipa: '/ˈəʊ.və.saɪt/',
            meaning: 'sự giám sát quản lý',
            note: 'regulatory oversight: sự giám sát của cơ quan quản lý',
          },
          {
            match: 'deployment',
            lemma: 'deployment',
            pos: 'n',
            ipa: '/dɪˈplɔɪ.mənt/',
            meaning: 'sự triển khai đưa vào hoạt động',
            note: 'commercial deployment: triển khai thương mại',
          },
          {
            match: 'ceiling',
            lemma: 'ceiling',
            pos: 'n',
            ipa: '/ˈsiː.lɪŋ/',
            meaning: 'mức trần, giới hạn tối đa',
            note: 'speed / price ceiling: giới hạn tốc độ / giá trần',
          },
        ],
      },
      {
        id: 't8-q10',
        topicId: 'tenses-passive',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Kinh tế',
        passage:
          'Shareholders grew alarmed last quarter when an external audit uncovered serious [[discrepancies]] in the logistics division. Investigators soon established that substantial maintenance funds ______ to unrelated subsidiaries long before the chief accountant resigned. As a consequence, the board froze discretionary bonuses and hired a forensic team to trace each [[transaction]]. Updated governance rules now require dual authorization for every major [[expenditure]].',
        options: [
          'have been diverted',
          'had been diverted',
          'were diverting',
          'had diverted',
        ],
        correctIndex: 1,
        explanation:
          'Quỹ bảo trì ("substantial maintenance funds") chịu tác động chuyển hướng và hành động đó xảy ra trước thời điểm quá khứ "long before the chief accountant resigned", nên dùng bị động quá khứ hoàn thành "had been diverted".',
        distractorNotes:
          'A sai thì hiện tại hoàn thành trong mạch kể quá khứ; C và D sai thể chủ động vì quỹ không thể tự chuyển hướng.',
        vocab: [
          {
            match: 'discrepancies',
            lemma: 'discrepancy',
            pos: 'n',
            ipa: '/dɪˈskrep.ən.si/',
            meaning: 'sự sai lệch, bất nhất',
            note: 'financial discrepancies: sai lệch tài chính',
          },
          {
            match: 'transaction',
            lemma: 'transaction',
            pos: 'n',
            ipa: '/trænˈzæk.ʃən/',
            meaning: 'giao dịch',
            note: 'trace a transaction: truy vết giao dịch',
          },
          {
            match: 'expenditure',
            lemma: 'expenditure',
            pos: 'n',
            ipa: '/ɪkˈspen.dɪ.tʃər/',
            meaning: 'khoản chi tiêu',
            note: 'major expenditure: khoản chi lớn',
          },
        ],
      },
      {
        id: 't8-q11',
        topicId: 'tenses-passive',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Sức khỏe',
        passage:
          'Rising [[contamination]] concerns prompted several rural clinics to review their diagnostic supply chains this spring. Rather than relying on internal checks, the regional hospital network had all stored blood-testing reagents ______ by a national reference center. The outside review detected two temperature-sensitive crates that had lost [[potency]] during transit. Clinic directors subsequently installed continuous thermal sensors inside every [[refrigerated]] cabinet.',
        options: [
          'reassess',
          'to reassess',
          'reassessing',
          'reassessed',
        ],
        correctIndex: 3,
        explanation:
          'Cấu trúc sai khiến bị động "have + Object (vật) + V3": mạng lưới bệnh viện nhờ trung tâm kiểm chuẩn đánh giá lại các thuốc thử ("all stored blood-testing reagents"), nên dùng V3 "reassessed".',
        distractorNotes:
          'A (V nguyên mẫu) chỉ dùng với cấu trúc "have + sb + V"; B sai dạng to-V sau "have"; C (V-ing) mang nghĩa chủ động, sai khi có "by a national reference center".',
        vocab: [
          {
            match: 'contamination',
            lemma: 'contamination',
            pos: 'n',
            ipa: '/kənˌtæm.ɪˈneɪ.ʃən/',
            meaning: 'sự nhiễm bẩn, tạp nhiễm',
            note: 'contamination concerns: lo ngại nhiễm tạp chất',
          },
          {
            match: 'potency',
            lemma: 'potency',
            pos: 'n',
            ipa: '/ˈpəʊ.tən.si/',
            meaning: 'hiệu lực, dược lực',
            note: 'lose potency: mất hiệu lực',
          },
          {
            match: 'refrigerated',
            lemma: 'refrigerated',
            pos: 'adj',
            ipa: '/rɪˈfrɪdʒ.ə.reɪ.tɪd/',
            meaning: 'được làm lạnh, bảo quản lạnh',
            note: 'refrigerated cabinet: tủ bảo quản lạnh',
          },
        ],
      },
      {
        id: 't8-q12',
        topicId: 'tenses-passive',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Du lịch',
        passage:
          'Heritage towns often struggle to balance booming seasonal visitor numbers with fragile historic [[infrastructure]]. A sharp surge in weekend congestion ______ shortly after budget airlines introduced direct flights to the highland valley last year. Residents complained that narrow cobbled alleys could no longer accommodate oversized tour coaches. Local authorities later introduced timed entry permits to restore a [[sustainable]] pace of [[visitation]].',
        options: [
          'was occurred',
          'has been occurred',
          'occurred',
          'was occurring',
        ],
        correctIndex: 2,
        explanation:
          'Động từ "occur" là nội động từ nên tuyệt đối không chia bị động; với mốc thời gian quá khứ xác định "shortly after ... last year", đáp án đúng là quá khứ đơn chủ động "occurred".',
        distractorNotes:
          'A và B mắc bẫy chia bị động cho nội động từ "occur"; D (quá khứ tiếp diễn) không phù hợp với hành động xảy ra đột ngột ngay sau một sự kiện quá khứ.',
        vocab: [
          {
            match: 'infrastructure',
            lemma: 'infrastructure',
            pos: 'n',
            ipa: '/ˈɪn.frə.strʌk.tʃər/',
            meaning: 'cơ sở hạ tầng',
            note: 'fragile infrastructure: hạ tầng dễ tổn thương',
          },
          {
            match: 'sustainable',
            lemma: 'sustainable',
            pos: 'adj',
            ipa: '/səˈsteɪ.nə.bəl/',
            meaning: 'bền vững',
            note: 'sustainable tourism: du lịch bền vững',
          },
          {
            match: 'visitation',
            lemma: 'visitation',
            pos: 'n',
            ipa: '/ˌvɪz.ɪˈteɪ.ʃən/',
            meaning: 'lượng khách tham quan, sự ghé thăm',
            note: 'pace of visitation: nhịp độ đón khách tham quan',
          },
        ],
      },
      {
        id: 't8-q13',
        topicId: 'tenses-passive',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Giáo dục',
        passage:
          'University libraries are redesigning study halls to support [[collaborative]] data projects alongside quiet reading rooms. Students will receive access to the expanded archival portal as soon as the final privacy policy ______ by the academic senate. Until then, research assistants can request digitized journals through the temporary campus helpdesk. Administrators expect the phased rollout to prevent the login crashes that [[plagued]] previous [[semesters]].',
        options: [
          'is approved',
          'will be approved',
          'was approved',
          'approves',
        ],
        correctIndex: 0,
        explanation:
          'Mệnh đề thời gian bắt đầu bằng "as soon as" đi với tương lai ("will receive") phải chia ở hiện tại (không dùng will); chủ ngữ "the final privacy policy" chịu tác động bởi "by the academic senate", nên dùng bị động hiện tại đơn "is approved".',
        distractorNotes:
          'B sai vì dùng "will" sau "as soon as"; C sai thì quá khứ trái với "Until then"; D sai thể chủ động.',
        vocab: [
          {
            match: 'collaborative',
            lemma: 'collaborative',
            pos: 'adj',
            ipa: '/kəˈlæb.ə.rə.tɪv/',
            meaning: 'mang tính hợp tác, làm việc nhóm',
            note: 'collaborative projects: các dự án hợp tác',
          },
          {
            match: 'plagued',
            lemma: 'plague',
            pos: 'v',
            ipa: '/pleɪɡ/',
            meaning: 'gây phiền toái kéo dài, làm khổ sở',
            note: 'be plagued by glitches: bị lỗi kỹ thuật đeo bám',
          },
          {
            match: 'semesters',
            lemma: 'semester',
            pos: 'n',
            ipa: '/sɪˈmes.tər/',
            meaning: 'học kỳ',
            note: 'previous semesters: các học kỳ trước',
          },
        ],
      },
      {
        id: 't8-q14',
        topicId: 'tenses-passive',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Khoa học',
        passage:
          'Next-generation battery factories rely heavily on refined lithium and nickel sourced from specialized mining corridors. Global demand for grid-scale storage cells ______ sharply over the next five years as utilities expand wind and solar capacity. To curb raw material bottlenecks, chemists are accelerating trials on sodium-ion [[alternatives]] that use abundant salt reserves. Several pilot plants have already begun [[calibrating]] assembly lines for these lower-cost [[compounds]].',
        options: [
          'expects to rise',
          'is expected to rise',
          'is expected rising',
          'is expecting to be risen',
        ],
        correctIndex: 1,
        explanation:
          'Bị động tường thuật cho dự báo tương lai: "S + is expected + to V". Chủ ngữ "Global demand" được dự báo tăng ("to rise"), nên chọn "is expected to rise".',
        distractorNotes:
          'A sai thể chủ động (nhu cầu không tự kỳ vọng); C sai cấu trúc "expect + V-ing"; D sai thể chủ động và dùng sai bị động cho nội động từ "rise".',
        vocab: [
          {
            match: 'alternatives',
            lemma: 'alternative',
            pos: 'n',
            ipa: '/ɔːlˈtɜː.nə.tɪv/',
            meaning: 'giải pháp / vật liệu thay thế',
            note: 'viable alternatives: các phương án thay thế khả thi',
          },
          {
            match: 'calibrating',
            lemma: 'calibrate',
            pos: 'v',
            ipa: '/ˈkæl.ɪ.breɪt/',
            meaning: 'hiệu chuẩn, cân chỉnh chính xác',
            note: 'calibrate assembly lines: hiệu chuẩn dây chuyền lắp ráp',
          },
          {
            match: 'compounds',
            lemma: 'compound',
            pos: 'n',
            ipa: '/ˈkɒm.paʊnd/',
            meaning: 'hợp chất',
            note: 'chemical compounds: hợp chất hóa học',
          },
        ],
      },
      {
        id: 't8-q15',
        topicId: 'tenses-passive',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Môi trường',
        passage:
          'Marine biologists investigating last summer\'s mass coral bleaching initially suspected industrial runoff near the harbor. Based on buoy temperature logs, however, an unusual shift in deep ocean currents ______ the sudden thermal spike across the [[archipelago]]. The prolonged heat stressed reef ecosystems for nearly six weeks before cooler autumn winds arrived. Conservationists now [[advocate]] expanding no-fishing buffer zones to help damaged reefs [[regenerate]].',
        options: [
          'is widely believed to trigger',
          'widely believes to have triggered',
          'is widely believing to trigger',
          'is widely believed to have triggered',
        ],
        correctIndex: 3,
        explanation:
          'Bị động tường thuật chỉ hành động đã xảy ra trong quá khứ ("last summer") trước thời điểm nhận định hiện tại ("is widely believed"), nên phải dùng nguyên mẫu hoàn thành "to have triggered".',
        distractorNotes:
          'A dùng "to trigger" cho hành động hiện tại/tương lai, sai mốc quá khứ; B và C chia sai thể chủ động cho chủ ngữ vật "an unusual shift".',
        vocab: [
          {
            match: 'archipelago',
            lemma: 'archipelago',
            pos: 'n',
            ipa: '/ˌɑː.kɪˈpel.ə.ɡəʊ/',
            meaning: 'quần đảo',
            note: 'across the archipelago: khắp quần đảo',
          },
          {
            match: 'advocate',
            lemma: 'advocate',
            pos: 'v',
            ipa: '/ˈæd.və.keɪt/',
            meaning: 'ủng hộ, kêu gọi công khai',
            note: 'advocate + V-ing: ủng hộ việc làm gì',
          },
          {
            match: 'regenerate',
            lemma: 'regenerate',
            pos: 'v',
            ipa: '/rɪˈdʒen.ə.reɪt/',
            meaning: 'tái sinh, phục hồi tự nhiên',
            note: 'reefs regenerate: rạn san hô tự phục hồi',
          },
        ],
      },
      {
        id: 't8-q16',
        topicId: 'tenses-passive',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Công nghệ',
        passage:
          'Modern cybersecurity drills go far beyond routine password reminders for office staff. The latest [[curriculum]] adopted by regional banks ______ three simulated phishing waves, a live server containment exercise, and a legal debriefing. Each module measures how rapidly employees [[escalate]] suspicious alerts without interrupting customer payments. Trainers report that realistic rehearsals sharply reduce costly human errors during actual [[breaches]].',
        options: [
          'is consisted of',
          'is consisting of',
          'consists of',
          'has been consisted of',
        ],
        correctIndex: 2,
        explanation:
          'Cụm động từ trạng thái "consist of" (bao gồm) không dùng ở thể bị động và không dùng ở thì tiếp diễn; với chủ ngữ số ít "The latest curriculum", đáp án duy nhất đúng là "consists of".',
        distractorNotes:
          'A và D sai nghiêm trọng vì chia bị động cho "consist of"; B sai vì động từ trạng thái "consist of" không chia tiếp diễn.',
        vocab: [
          {
            match: 'curriculum',
            lemma: 'curriculum',
            pos: 'n',
            ipa: '/kəˈrɪk.jə.ləm/',
            meaning: 'chương trình đào tạo',
            note: 'training curriculum: chương trình huấn luyện',
          },
          {
            match: 'escalate',
            lemma: 'escalate',
            pos: 'v',
            ipa: '/ˈes.kə.leɪt/',
            meaning: 'báo cáo lên cấp trên, nâng mức xử lý',
            note: 'escalate an alert: chuyển cảnh báo lên cấp cao hơn',
          },
          {
            match: 'breaches',
            lemma: 'breach',
            pos: 'n',
            ipa: '/briːtʃ/',
            meaning: 'vụ xâm nhập, vi phạm bảo mật',
            note: 'data / security breach: sự cố rò rỉ / xâm nhập dữ liệu',
          },
        ],
      },
      {
        id: 't8-q17',
        topicId: 'tenses-passive',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Kinh tế',
        passage:
          'Maritime insurers closely monitor geopolitical flashpoints along major container shipping lanes. Almost forty percent of regional freight contracts ______ temporarily before port authorities negotiated an escorted corridor last winter. The sudden rerouting around southern capes added nearly two weeks to electronics delivery schedules and [[inflated]] warehouse costs. Even after normal schedules resumed, exporters kept [[diversified]] [[contingency]] suppliers on standby.',
        options: [
          'had been suspended',
          'were suspending',
          'have been suspended',
          'had suspended',
        ],
        correctIndex: 0,
        explanation:
          'Chủ ngữ "Almost forty percent of regional freight contracts" chịu tác động bị đình chỉ, và việc này xảy ra trước mốc quá khứ "before port authorities negotiated ... last winter", nên cần bị động quá khứ hoàn thành "had been suspended".',
        distractorNotes:
          'B và D sai thể chủ động (hợp đồng không thể tự đình chỉ); C dùng sai hiện tại hoàn thành trong chuỗi sự kiện quá khứ đã kết thúc.',
        vocab: [
          {
            match: 'inflated',
            lemma: 'inflate',
            pos: 'v',
            ipa: '/ɪnˈfleɪt/',
            meaning: 'đẩy tăng vọt, thổi phồng',
            note: 'inflate costs: đẩy chi phí tăng cao',
          },
          {
            match: 'diversified',
            lemma: 'diversified',
            pos: 'adj',
            ipa: '/daɪˈvɜː.sɪ.faɪd/',
            meaning: 'được đa dạng hóa',
            note: 'diversified suppliers: nguồn cung đa dạng hóa',
          },
          {
            match: 'contingency',
            lemma: 'contingency',
            pos: 'n',
            ipa: '/kənˈtɪn.dʒən.si/',
            meaning: 'phương án dự phòng rủi ro',
            note: 'contingency plan / supplier: kế hoạch / nhà cung cấp dự phòng',
          },
        ],
      },
      {
        id: 't8-q18',
        topicId: 'tenses-passive',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Sức khỏe',
        passage:
          'Post-market surveillance plays a decisive role in protecting consumers from defective medical devices. Within twenty-four hours of detecting a faulty pressure valve, the manufacturer got all affected inhalers ______ from pharmacies nationwide. Pharmacists contacted registered patients directly to arrange free [[replacements]] and verify proper dosage settings. Health inspectors commended the firm for acting with [[candor]] instead of delaying public [[disclosure]].',
        options: [
          'to recall',
          'recalled',
          'recalling',
          'being recalled',
        ],
        correctIndex: 1,
        explanation:
          'Cấu trúc sai khiến bị động với "get": "get + Object (vật) + V3". Hãng sản xuất cho thu hồi toàn bộ ống hít bị lỗi ("all affected inhalers"), nên chọn phân từ quá khứ "recalled".',
        distractorNotes:
          'A ("to recall") chỉ dùng với "get + sb + to V"; C mang nghĩa chủ động; D thừa "being" trong cấu trúc chuẩn "get sth done".',
        vocab: [
          {
            match: 'replacements',
            lemma: 'replacement',
            pos: 'n',
            ipa: '/rɪˈpleɪs.mənt/',
            meaning: 'sản phẩm thay thế',
            note: 'free replacement: đổi mới miễn phí',
          },
          {
            match: 'candor',
            lemma: 'candor',
            pos: 'n',
            ipa: '/ˈkæn.dər/',
            meaning: 'sự thẳng thắn, minh bạch',
            note: 'act with candor: hành động thẳng thắn, không che giấu',
          },
          {
            match: 'disclosure',
            lemma: 'disclosure',
            pos: 'n',
            ipa: '/dɪˈskləʊ.ʒər/',
            meaning: 'sự công bố thông tin',
            note: 'public disclosure: công bố công khai',
          },
        ],
      },
      {
        id: 't8-q19',
        topicId: 'tenses-passive',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Văn hóa',
        passage:
          'Fragile palm-leaf manuscripts stored in highland monasteries face steady deterioration from tropical [[fluctuations]] in humidity. Under a joint preservation grant, more than twelve thousand rare folios ______ into a searchable open archive by the end of next year. High-resolution spectral scanners capture faded ink strokes without flattening delicate [[bindings]]. Once uploaded, the digital collection will allow scholars worldwide to study centuries-old botanical [[treatises]].',
        options: [
          'will digitize',
          'have been digitized',
          'will have been digitized',
          'are being digitized',
        ],
        correctIndex: 2,
        explanation:
          'Mốc hạn chót tương lai "by the end of next year" kết hợp chủ ngữ vật chịu tác động ("more than twelve thousand rare folios") yêu cầu bị động tương lai hoàn thành "will have been digitized".',
        distractorNotes:
          'A sai thể chủ động; B (hiện tại hoàn thành) và D (hiện tại tiếp diễn) không diễn đạt sự hoàn tất trước mốc tương lai "by the end of next year".',
        vocab: [
          {
            match: 'fluctuations',
            lemma: 'fluctuation',
            pos: 'n',
            ipa: '/ˌflʌk.tʃuˈeɪ.ʃən/',
            meaning: 'sự biến động lên xuống',
            note: 'humidity fluctuations: sự biến động độ ẩm',
          },
          {
            match: 'bindings',
            lemma: 'binding',
            pos: 'n',
            ipa: '/ˈbaɪn.dɪŋ/',
            meaning: 'gáy sách, phần đóng bìa',
            note: 'delicate bindings: phần đóng gáy mỏng manh',
          },
          {
            match: 'treatises',
            lemma: 'treatise',
            pos: 'n',
            ipa: '/ˈtriː.tɪs/',
            meaning: 'chuyên luận học thuật',
            note: 'botanical treatise: chuyên luận thực vật học',
          },
        ],
      },
      {
        id: 't8-q20',
        topicId: 'tenses-passive',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Nghề nghiệp',
        passage:
          'Labor economists studying remote hiring patterns noticed an unexpected dip in entry-level postings across software firms. Several early [[drafts]] of the corporate restructuring memo ______ anonymously months before executives confirmed the layoffs publicly. Although the company refused to identify the source, recruitment agencies quickly adjusted their [[projections]] for graduating engineers. Career counselors now advise students to pair coding fluency with [[interdisciplinary]] domain skills.',
        options: [
          'are reported to leak',
          'are reported to have leaked',
          'report to have been leaked',
          'are reported to have been leaked',
        ],
        correctIndex: 3,
        explanation:
          'Bị động tường thuật kép (bị động ở cả hai vế + mốc quá khứ trước lúc tường thuật): các bản nháp ("Several early drafts") được cho là đã bị rò rỉ ("to have been leaked") nhiều tháng trước khi lãnh đạo xác nhận.',
        distractorNotes:
          'A sai cả mốc thời gian lẫn thể; B thiếu bị động ở động từ "leak" (khi có trạng từ "anonymously" ngầm chỉ người tiết lộ); C sai thể chủ động ở "report".',
        vocab: [
          {
            match: 'drafts',
            lemma: 'draft',
            pos: 'n',
            ipa: '/drɑːft/',
            meaning: 'bản thảo, bản nháp',
            note: 'early drafts: các bản thảo ban đầu',
          },
          {
            match: 'projections',
            lemma: 'projection',
            pos: 'n',
            ipa: '/prəˈdʒek.ʃən/',
            meaning: 'dự báo, ước tính tương lai',
            note: 'hiring projections: dự báo tuyển dụng',
          },
          {
            match: 'interdisciplinary',
            lemma: 'interdisciplinary',
            pos: 'adj',
            ipa: '/ˌɪn.tə.dɪs.əˈplɪn.ər.i/',
            meaning: 'liên ngành',
            note: 'interdisciplinary skills: kỹ năng liên ngành',
          },
        ],
      },
    ],
  },
  {
    id: 'relative-noun-clauses',
    order: 9,
    category: 'extended',
    accent: 'teal',
    title: 'Mệnh đề quan hệ & Mệnh đề danh ngữ',
    shortTitle: 'MĐQH & MĐ Danh ngữ',
    subtitle:
      'Đại từ quan hệ, giới từ + which/whom, mệnh đề nối cả câu và what / that / whether.',
    theory: {
      summary:
        'Mệnh đề quan hệ bổ nghĩa cho danh từ đứng trước (hoặc cả mệnh đề trước), trong khi mệnh đề danh ngữ đóng vai trò như một danh từ (chủ ngữ, tân ngữ, đồng vị ngữ). Điểm ăn điểm cao trong đề THPT QG nằm ở việc phân biệt where/when với which, dùng giới từ + which/whom, lượng từ + of whom/of which, và phân biệt what với that.',
      rules: [
        {
          formula: 'N(person/thing), who / whom / whose / which ... (NO "that" after comma or preposition)',
          explanation:
            'Trong mệnh đề quan hệ không xác định (có dấu phẩy) hoặc ngay sau giới từ, tuyệt đối không dùng "that"; dùng "whose + N" để chỉ sở hữu cho cả người và vật.',
          example:
            'The bakery, which opened last autumn, sells loaves whose crusts stay crisp.',
        },
        {
          formula: 'N(place) + where + [S + V + O đầy đủ]  vs  N(place) + which/that + [thiếu S hoặc O]',
          explanation:
            'Không nhìn thấy danh từ chỉ nơi chốn là chọn ngay "where". Nếu mệnh đề sau còn thiếu chủ ngữ hoặc tân ngữ trực tiếp của ngoại động từ, phải dùng "which/that".',
          example:
            'The studio where she paints portraits / The studio which she rented last spring.',
        },
        {
          formula: 'N + prep + which / whom  (on whom, by which, with which, for which)',
          explanation:
            'Khi giới từ đi kèm động từ, tính từ hoặc danh từ được đưa lên trước đại từ quan hệ, chỉ dùng "which" (cho vật) hoặc "whom" (cho người).',
          example:
            'The shelter relies on neighborhood volunteers on whom elderly residents can depend.',
        },
        {
          formula: 'Clause, quantifier + of whom / of which + V',
          explanation:
            'Để nối hai mệnh đề bằng dấu phẩy mà không mắc lỗi comma splice, phải dùng "half/both/some/none + of whom/of which", không dùng "of them".',
          example:
            'The wooden shelf holds twelve mystery novels, half of which belong to my cousin.',
        },
        {
          formula: 'Main Clause, which + V(singular)',
          explanation:
            'Mệnh đề quan hệ nối cả câu dùng dấu phẩy + "which" (không dùng "that" hay "what") và động từ phía sau luôn chia số ít.',
          example:
            'The ferry arrived thirty minutes early, which delighted all the tired hikers.',
        },
        {
          formula: 'Noun Clauses: What (= the thing that)  |  That / The belief that + full clause  |  Whether (subject)  |  Whoever / Whatever',
          explanation:
            'Dùng "what" khi mệnh đề danh ngữ thiếu S/O và không có tiền ngữ; dùng "that" (liên từ) khi mệnh đề sau đã đủ thành phần; đầu câu làm chủ ngữ chỉ dùng "Whether" (không dùng "If").',
          example:
            'What amazed visitors was the belief that old bronze bells still chime at noon.',
        },
      ],
      traps: [
        {
          trap: 'Thấy danh từ chỉ địa điểm (studio, village, park) là chọn "where" ngay mà không kiểm tra xem động từ sau có thiếu tân ngữ không.',
          fix: 'Thử đặt lại danh từ sau động từ: "rented the studio" (tân ngữ trực tiếp -> dùng which/that), "paints IN the studio" (cần giới từ -> dùng where / in which).',
        },
        {
          trap: 'Dùng "half of them / both of them" sau dấu phẩy để nối hai mệnh đề độc lập (lỗi comma splice).',
          fix: 'Nếu giữa hai mệnh đề chỉ có dấu phẩy (không có and/but hoặc dấu chấm phẩy), bắt buộc dùng "of whom" hoặc "of which".',
        },
        {
          trap: 'Nhầm mệnh đề đồng vị danh ngữ (the belief/rumor that + mệnh đề đủ) với mệnh đề quan hệ (which).',
          fix: 'Sau các danh từ trừu tượng (belief, rumor, claim, assumption), nếu vế sau đã đủ chủ-vị-tân ngữ thì dùng liên từ "that", không dùng "which".',
        },
        {
          trap: 'Dùng "No matter what" làm chủ ngữ/tân ngữ thay vì "Whatever", hoặc dùng "If" đầu câu làm chủ ngữ thay vì "Whether".',
          fix: '"No matter what" chỉ làm trạng ngữ nhượng bộ; cần chủ ngữ/tân ngữ phải dùng "Whatever / Whoever" và "Whether".',
        },
      ],
    },
    questions: [
      {
        id: 't9-q1',
        topicId: 'relative-noun-clauses',
        level: 'warmup',
        difficulty: 'Nhận biết',
        theme: 'Giáo dục',
        passage:
          'The scholarship prioritizes [[undergraduate]] applicants ______ research proposals address rural healthcare gaps.',
        options: [
          'who',
          'whom',
          'whose',
          'which',
        ],
        correctIndex: 2,
        explanation:
          'Danh từ "research proposals" đứng ngay sau chỗ trống thuộc quyền sở hữu của "undergraduate applicants", nên cần đại từ quan hệ sở hữu "whose".',
        distractorNotes:
          'A (who), B (whom) và D (which) không thể đứng trực tiếp trước danh từ để biểu thị quan hệ sở hữu.',
        vocab: [
          {
            match: 'undergraduate',
            lemma: 'undergraduate',
            pos: 'adj',
            ipa: '/ˌʌn.dəˈɡrædʒ.u.ət/',
            meaning: 'bậc đại học',
            note: 'undergraduate applicants: ứng viên bậc đại học',
          },
        ],
      },
      {
        id: 't9-q2',
        topicId: 'relative-noun-clauses',
        level: 'warmup',
        difficulty: 'Nhận biết',
        theme: 'Công nghệ',
        passage:
          'The observatory installed an [[optical]] sensor, ______ detects subtle atmospheric distortions in real time.',
        options: [
          'which',
          'that',
          'what',
          'where',
        ],
        correctIndex: 0,
        explanation:
          'Sau dấu phẩy của mệnh đề quan hệ không xác định bổ nghĩa cho danh từ vật "an optical sensor" và làm chủ ngữ cho "detects", bắt buộc dùng "which".',
        distractorNotes:
          'B sai vì không dùng "that" sau dấu phẩy; C không làm đại từ quan hệ khi đã có tiền ngữ; D sai vì mệnh đề sau thiếu chủ ngữ.',
        vocab: [
          {
            match: 'optical',
            lemma: 'optical',
            pos: 'adj',
            ipa: '/ˈɒp.tɪ.kəl/',
            meaning: 'thuộc quang học',
            note: 'optical sensor: cảm biến quang học',
          },
        ],
      },
      {
        id: 't9-q3',
        topicId: 'relative-noun-clauses',
        level: 'warmup',
        difficulty: 'Thông hiểu',
        theme: 'Đô thị',
        passage:
          'Planners visited the [[decommissioned]] rail yard ______ community groups now operate a weekend farmers market.',
        options: [
          'which',
          'that',
          'what',
          'where',
        ],
        correctIndex: 3,
        explanation:
          'Mệnh đề phía sau đã đầy đủ chủ ngữ ("community groups"), động từ ("operate") và tân ngữ ("a weekend farmers market"), chỉ còn thiếu trạng ngữ chỉ nơi chốn ("in the rail yard"), nên dùng "where".',
        distractorNotes:
          'A và B (which/that) chỉ dùng khi mệnh đề thiếu chủ ngữ hoặc tân ngữ (trừ khi có giới từ đi kèm); C không có chức năng quan hệ.',
        vocab: [
          {
            match: 'decommissioned',
            lemma: 'decommissioned',
            pos: 'adj',
            ipa: '/ˌdiː.kəˈmɪʃ.ənd/',
            meaning: 'đã ngừng khai thác, giải thể',
            note: 'decommissioned facility: cơ sở đã ngừng vận hành',
          },
        ],
      },
      {
        id: 't9-q4',
        topicId: 'relative-noun-clauses',
        level: 'warmup',
        difficulty: 'Thông hiểu',
        theme: 'Khoa học',
        passage:
          'The forensic report failed to explain ______ caused the sudden [[fracture]] in the titanium alloy.',
        options: [
          'that',
          'what',
          'which',
          'whether',
        ],
        correctIndex: 1,
        explanation:
          'Sau động từ "explain" không có tiền ngữ và mệnh đề danh ngữ thiếu chủ ngữ cho "caused", nên dùng "what" (mang nghĩa "điều gì đã gây ra").',
        distractorNotes:
          'A (that) và D (whether) đòi hỏi mệnh đề sau đầy đủ chủ ngữ; C (which) chỉ dùng khi có nhóm lựa chọn xác định trước đó.',
        vocab: [
          {
            match: 'fracture',
            lemma: 'fracture',
            pos: 'n',
            ipa: '/ˈfræk.tʃər/',
            meaning: 'vết nứt, sự gãy vỡ',
            note: 'structural fracture: vết nứt kết cấu',
          },
        ],
      },
      {
        id: 't9-q5',
        topicId: 'relative-noun-clauses',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Môi trường',
        passage:
          'Coastal wetlands absorb storm surges far more effectively than concrete seawalls alone. Botanists recently inspected the mangrove reserve ______ local volunteers [[rehabilitated]] after the 2021 typhoon. Sapling survival rates exceeded eighty percent thanks to careful tidal monitoring during the first dry season. Provincial planners now cite the site as a [[blueprint]] for [[resilient]] shoreline protection.',
        options: [
          'which',
          'where',
          'when',
          'what',
        ],
        correctIndex: 0,
        explanation:
          'Động từ "rehabilitated" là ngoại động từ đang thiếu tân ngữ trực tiếp (rehabilitated the mangrove reserve), nên dù tiền ngữ là nơi chốn vẫn phải dùng đại từ quan hệ "which", không dùng "where".',
        distractorNotes:
          'B là bẫy kinh điển: "where" chỉ dùng khi mệnh đề sau đã đủ tân ngữ; C chỉ thời gian; D không đi sau tiền ngữ danh từ.',
        vocab: [
          {
            match: 'rehabilitated',
            lemma: 'rehabilitate',
            pos: 'v',
            ipa: '/ˌriː.həˈbɪl.ɪ.teɪt/',
            meaning: 'phục hồi nguyên trạng',
            note: 'rehabilitate a wetland: phục hồi vùng đất ngập nước',
          },
          {
            match: 'blueprint',
            lemma: 'blueprint',
            pos: 'n',
            ipa: '/ˈbluː.prɪnt/',
            meaning: 'khuôn mẫu, bản thiết kế mẫu',
            note: 'a blueprint for sth: mô hình mẫu cho điều gì',
          },
          {
            match: 'resilient',
            lemma: 'resilient',
            pos: 'adj',
            ipa: '/rɪˈzɪl.jənt/',
            meaning: 'có sức chống chịu và phục hồi tốt',
            note: 'resilient shoreline: đường bờ biển chống chịu tốt',
          },
        ],
      },
      {
        id: 't9-q6',
        topicId: 'relative-noun-clauses',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Sức khỏe',
        passage:
          'Circadian biology examines how internal body clocks regulate hormone secretion and immune repair. Sleep specialists warn that late-night screen exposure disrupts the [[crucial]] window ______ the brain clears metabolic waste from neural tissue. Over several months, fragmented rest can impair glucose [[regulation]] and elevate cardiovascular strain. Simple adjustments such as dimming household lighting an hour before bed yield [[measurable]] gains in alertness.',
        options: [
          'which',
          'when',
          'where',
          'whom',
        ],
        correctIndex: 1,
        explanation:
          'Tiền ngữ "the crucial window" chỉ khoảng thời gian và mệnh đề sau đã đầy đủ S-V-O ("the brain clears metabolic waste..."), nên cần trạng từ quan hệ chỉ thời gian "when" (= during which).',
        distractorNotes:
          'A thiếu giới từ (nếu dùng which phải là "during which"); C chỉ nơi chốn; D chỉ người làm tân ngữ.',
        vocab: [
          {
            match: 'crucial',
            lemma: 'crucial',
            pos: 'adj',
            ipa: '/ˈkruː.ʃəl/',
            meaning: 'mang tính quyết định, tối quan trọng',
            note: 'crucial window: khoảng thời gian vàng quyết định',
          },
          {
            match: 'regulation',
            lemma: 'regulation',
            pos: 'n',
            ipa: '/ˌreɡ.jəˈleɪ.ʃən/',
            meaning: 'sự điều hòa, điều tiết',
            note: 'glucose regulation: sự điều hòa đường huyết',
          },
          {
            match: 'measurable',
            lemma: 'measurable',
            pos: 'adj',
            ipa: '/ˈmeʒ.ər.ə.bəl/',
            meaning: 'có thể đo lường thấy rõ',
            note: 'measurable gains: cải thiện rõ rệt có thể đo đếm',
          },
        ],
      },
      {
        id: 't9-q7',
        topicId: 'relative-noun-clauses',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Văn hóa',
        passage:
          'Traditional lacquerware studios spend months layering tree resin and mineral pigments onto wooden cores. Museum visitors rarely witness the humid drying chamber ______ each coated panel cures slowly to achieve its signature [[luster]]. If the air becomes too dry, the surface hardens unevenly and loses its [[mirror-like]] finish. Master craftsmen therefore check moisture readings several times a day to preserve [[authentic]] texture.',
        options: [
          'in that',
          'in where',
          'in which',
          'of which',
        ],
        correctIndex: 2,
        explanation:
          'Kết cấu giới từ + đại từ quan hệ thay cho "where": mỗi tấm sơn mài khô chậm "in the humid drying chamber", nên dùng "in which".',
        distractorNotes:
          'A sai vì không bao giờ dùng "that" sau giới từ; B thừa giới từ vì "where" đã bao hàm giới từ; D sai nghĩa giới từ "of".',
        vocab: [
          {
            match: 'luster',
            lemma: 'luster',
            pos: 'n',
            ipa: '/ˈlʌs.tər/',
            meaning: 'độ bóng mịn, ánh sắc',
            note: 'signature luster: độ bóng đặc trưng',
          },
          {
            match: 'mirror-like',
            lemma: 'mirror-like',
            pos: 'adj',
            ipa: '/ˈmɪr.ə.laɪk/',
            meaning: 'phẳng bóng như gương',
            note: 'mirror-like finish: bề mặt hoàn thiện bóng như gương',
          },
          {
            match: 'authentic',
            lemma: 'authentic',
            pos: 'adj',
            ipa: '/ɔːˈθen.tɪk/',
            meaning: 'nguyên bản, đích thực',
            note: 'authentic texture: kết cấu nguyên bản',
          },
        ],
      },
      {
        id: 't9-q8',
        topicId: 'relative-noun-clauses',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Kinh tế',
        passage:
          'Small coffee cooperatives in the central highlands have invested heavily in traceable specialty roasting. Export buyers now pay a steady [[premium]] for single-origin beans, ______ rural cooperatives to fund better irrigation systems. Higher household earnings have also encouraged younger graduates to return and manage digital marketing channels. Analysts note that value-added processing shields growers from the sharp [[volatility]] of raw [[commodity]] markets.',
        options: [
          'that has enabled',
          'which have enabled',
          'what has enabled',
          'which has enabled',
        ],
        correctIndex: 3,
        explanation:
          'Mệnh đề quan hệ nối cả mệnh đề trước (việc người mua trả giá cao ổn định) phải dùng dấu phẩy + "which" và động từ chia số ít "has enabled".',
        distractorNotes:
          'A sai vì không dùng "that" sau dấu phẩy; B chia sai động từ số nhiều "have enabled"; C sai vì "what" không thay thế cho cả mệnh đề đi trước.',
        vocab: [
          {
            match: 'premium',
            lemma: 'premium',
            pos: 'n',
            ipa: '/ˈpriː.mi.əm/',
            meaning: 'mức giá cao hơn mặt bằng chung',
            note: 'pay a premium for sth: trả giá cao hơn cho thứ gì',
          },
          {
            match: 'volatility',
            lemma: 'volatility',
            pos: 'n',
            ipa: '/ˌvɒl.əˈtɪl.ə.ti/',
            meaning: 'sự biến động thất thường',
            note: 'market volatility: sự biến động thị trường',
          },
          {
            match: 'commodity',
            lemma: 'commodity',
            pos: 'n',
            ipa: '/kəˈmɒd.ə.ti/',
            meaning: 'hàng hóa thô / thương phẩm',
            note: 'raw commodity markets: thị trường hàng hóa thô',
          },
        ],
      },
      {
        id: 't9-q9',
        topicId: 'relative-noun-clauses',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Nghề nghiệp',
        passage:
          'Vocational colleges are partnering with semiconductor plants to shorten the transition from classroom labs to cleanrooms. Last autumn, the regional [[consortium]] graduated three hundred technicians, ______ already hold international safety [[certifications]]. Employers report that hands-on [[apprenticeships]] cut onboarding time nearly in half compared with conventional lectures. The ministry plans to replicate this dual-training structure in renewable energy maintenance next year.',
        options: [
          'many of them',
          'many of whom',
          'many of who',
          'many of which',
        ],
        correctIndex: 1,
        explanation:
          'Giữa hai mệnh đề chỉ có dấu phẩy và tiền ngữ là người ("three hundred technicians"), nên phải dùng lượng từ + "of whom" để nối câu hợp lệ.',
        distractorNotes:
          'A gây lỗi nối câu sai bằng dấu phẩy (comma splice); C sai vì sau giới từ "of" phải dùng "whom", không dùng "who"; D dùng cho vật.',
        vocab: [
          {
            match: 'consortium',
            lemma: 'consortium',
            pos: 'n',
            ipa: '/kənˈsɔː.ti.əm/',
            meaning: 'liên minh, hiệp hội hợp tác',
            note: 'regional consortium: liên minh khu vực',
          },
          {
            match: 'certifications',
            lemma: 'certification',
            pos: 'n',
            ipa: '/ˌsɜː.tɪ.fɪˈkeɪ.ʃən/',
            meaning: 'chứng chỉ hành nghề',
            note: 'safety certification: chứng chỉ an toàn',
          },
          {
            match: 'apprenticeships',
            lemma: 'apprenticeship',
            pos: 'n',
            ipa: '/əˈpren.tɪs.ʃɪp/',
            meaning: 'chương trình học việc thực tế',
            note: 'hands-on apprenticeship: học việc thực hành trực tiếp',
          },
        ],
      },
      {
        id: 't9-q10',
        topicId: 'relative-noun-clauses',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Công nghệ',
        passage:
          'Open-source software powers critical banking networks, yet many foundational libraries rely on tiny volunteer teams. Industry foundations are now redesigning the funding [[mechanism]] ______ corporate users support security audits and bug fixes. Rather than making sporadic donations, major cloud providers pledge annual [[stipends]] tied to software usage. Maintainers say predictable income drastically lowers the risk of [[burnout]] across core engineering groups.',
        options: [
          'through which',
          'through that',
          'through what',
          'whereby which',
        ],
        correctIndex: 0,
        explanation:
          'Giới từ "through" đi cùng đại từ quan hệ "which" (thông qua cơ chế đó: through the funding mechanism) nối chính xác với mệnh đề đủ phía sau.',
        distractorNotes:
          'B sai vì cấm dùng "that" sau giới từ; C sai vì "what" không thay cho tiền ngữ "mechanism"; D sai cấu trúc vì "whereby" tự nó đã bằng "by which".',
        vocab: [
          {
            match: 'mechanism',
            lemma: 'mechanism',
            pos: 'n',
            ipa: '/ˈmek.ə.nɪ.zəm/',
            meaning: 'cơ chế vận hành',
            note: 'funding mechanism: cơ chế tài trợ',
          },
          {
            match: 'stipends',
            lemma: 'stipend',
            pos: 'n',
            ipa: '/ˈstaɪ.pend/',
            meaning: 'khoản trợ cấp định kỳ',
            note: 'annual stipend: khoản trợ cấp thường niên',
          },
          {
            match: 'burnout',
            lemma: 'burnout',
            pos: 'n',
            ipa: '/ˈbɜːn.aʊt/',
            meaning: 'tình trạng kiệt sức nghề nghiệp',
            note: 'risk of burnout: nguy cơ kiệt sức',
          },
        ],
      },
      {
        id: 't9-q11',
        topicId: 'relative-noun-clauses',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Du lịch',
        passage:
          'Ecotourism operators along the southern peninsula emphasize low-impact kayaking over motorized speedboat excursions. Marine rangers recently mapped the secluded [[estuary]] ______ conservationists hope to [[designate]] as a quiet wildlife sanctuary. Under the draft charter, only paddle craft and electric research boats would enter the inner lagoon. Local guesthouses back the proposal because pristine habitats attract longer-staying, higher-spending [[travelers]].',
        options: [
          'where',
          'in which',
          'which',
          'what',
        ],
        correctIndex: 2,
        explanation:
          'Ngoại động từ "designate" đang thiếu tân ngữ trực tiếp ("designate the secluded estuary as a quiet wildlife sanctuary"), nên bắt buộc dùng đại từ quan hệ "which".',
        distractorNotes:
          'A (where) và B (in which) đều mang chức năng trạng ngữ nơi chốn nên làm động từ "designate" bị thiếu tân ngữ trực tiếp; D không đi sau tiền ngữ.',
        vocab: [
          {
            match: 'estuary',
            lemma: 'estuary',
            pos: 'n',
            ipa: '/ˈes.tʃu.ə.ri/',
            meaning: 'cửa sông đổ ra biển',
            note: 'secluded estuary: vùng cửa sông biệt lập',
          },
          {
            match: 'designate',
            lemma: 'designate',
            pos: 'v',
            ipa: '/ˈdez.ɪɡ.neɪt/',
            meaning: 'chỉ định, công nhận chính thức',
            note: 'designate sth as sth: chỉ định nơi nào làm khu vực gì',
          },
          {
            match: 'travelers',
            lemma: 'traveler',
            pos: 'n',
            ipa: '/ˈtræv.əl.ər/',
            meaning: 'du khách',
            note: 'higher-spending travelers: du khách chi tiêu cao',
          },
        ],
      },
      {
        id: 't9-q12',
        topicId: 'relative-noun-clauses',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Giáo dục',
        passage:
          'High schools across the province are debating how to assess oral reasoning alongside standardized written exams. ______ rural campuses can recruit enough trained examiners before autumn remains the ministry\'s primary [[hurdle]]. Pilot districts have tested encrypted video interviews to reduce travel expenses for remote candidates. Teachers generally welcome the shift toward authentic communication, provided grading [[rubrics]] remain [[consistent]] across regions.',
        options: [
          'If',
          'That',
          'What',
          'Whether',
        ],
        correctIndex: 3,
        explanation:
          'Mệnh đề danh ngữ làm chủ ngữ đứng đầu câu diễn đạt sự phân vân/chưa chắc chắn ("remains the primary hurdle") phải dùng "Whether", không dùng "If" ở vị trí chủ ngữ đầu câu.',
        distractorNotes:
          'A ("If") không được đứng đầu câu làm chủ ngữ của mệnh đề danh ngữ; B ("That") khẳng định sự việc là chắc chắn, trái nghĩa với câu hỏi năng lực; C ("What") sai vì mệnh đề sau đã đủ S-V-O.',
        vocab: [
          {
            match: 'hurdle',
            lemma: 'hurdle',
            pos: 'n',
            ipa: '/ˈhɜː.dəl/',
            meaning: 'rào cản, trở ngại',
            note: 'primary hurdle: trở ngại chính',
          },
          {
            match: 'rubrics',
            lemma: 'rubric',
            pos: 'n',
            ipa: '/ˈruː.brɪk/',
            meaning: 'bảng tiêu chí chấm điểm',
            note: 'grading rubric: tiêu chí chấm điểm',
          },
          {
            match: 'consistent',
            lemma: 'consistent',
            pos: 'adj',
            ipa: '/kənˈsɪs.tənt/',
            meaning: 'nhất quán, đồng đều',
            note: 'remain consistent: duy trì tính nhất quán',
          },
        ],
      },
      {
        id: 't9-q13',
        topicId: 'relative-noun-clauses',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Khoa học',
        passage:
          'Reproducibility sits at the heart of credible laboratory science, yet raw datasets are still occasionally withheld. The fact that three independent teams failed to [[replicate]] the initial catalyst yield ______ widespread caution among journal editors. In response, several chemistry publishers now require authors to deposit unprocessed instrument logs prior to peer review. Young researchers view the stricter policy as a [[safeguard]] against premature [[publicity]].',
        options: [
          'has sparked',
          'have sparked',
          'sparking',
          'are sparking',
        ],
        correctIndex: 0,
        explanation:
          'Chủ ngữ chính của câu là cụm danh từ số ít "The fact" (đi kèm mệnh đề đồng vị "that three independent teams failed..."), nên động từ chính phải chia ở số ít "has sparked".',
        distractorNotes:
          'B và D chia sai số nhiều do bị đánh lạc hướng bởi "three independent teams"; C thiếu động từ chia thì cho mệnh đề chính.',
        vocab: [
          {
            match: 'replicate',
            lemma: 'replicate',
            pos: 'v',
            ipa: '/ˈrep.lɪ.keɪt/',
            meaning: 'tái lập, lặp lại kết quả thí nghiệm',
            note: 'replicate a study / yield: tái lập nghiên cứu / hiệu suất',
          },
          {
            match: 'safeguard',
            lemma: 'safeguard',
            pos: 'n',
            ipa: '/ˈseɪf.ɡɑːd/',
            meaning: 'biện pháp bảo vệ, chốt chặn an toàn',
            note: 'a safeguard against sth: chốt chặn ngừa rủi ro gì',
          },
          {
            match: 'publicity',
            lemma: 'publicity',
            pos: 'n',
            ipa: '/pʌbˈlɪs.ə.ti/',
            meaning: 'sự quảng bá, đưa tin rầm rộ',
            note: 'premature publicity: công bố rầm rộ quá sớm',
          },
        ],
      },
      {
        id: 't9-q14',
        topicId: 'relative-noun-clauses',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Môi trường',
        passage:
          'Urban heat islands intensify evening discomfort in neighborhoods with sparse tree cover and dark asphalt streets. A recent satellite study measured the [[extent]] ______ reflective roof coatings lower indoor temperatures during prolonged July heatwaves. Buildings painted with specialized white pigments required significantly less evening air conditioning than adjacent untreated blocks. Municipal engineers are now weighing subsidies to make reflective [[coatings]] [[affordable]] for older apartment cooperatives.',
        options: [
          'in which',
          'to which',
          'at which',
          'for which',
        ],
        correctIndex: 1,
        explanation:
          'Danh từ "extent" đi cố định với giới từ "to" (to an extent -> the extent to which: mức độ mà...), nên cụm chính xác là "to which".',
        distractorNotes:
          'A, C và D đều ghép sai giới từ với danh từ "extent" trong tiếng Anh học thuật.',
        vocab: [
          {
            match: 'extent',
            lemma: 'extent',
            pos: 'n',
            ipa: '/ɪkˈstent/',
            meaning: 'mức độ, phạm vi',
            note: 'the extent to which: mức độ mà',
          },
          {
            match: 'coatings',
            lemma: 'coating',
            pos: 'n',
            ipa: '/ˈkəʊ.tɪŋ/',
            meaning: 'lớp sơn phủ bề mặt',
            note: 'reflective coating: lớp phủ phản xạ nhiệt',
          },
          {
            match: 'affordable',
            lemma: 'affordable',
            pos: 'adj',
            ipa: '/əˈfɔː.də.bəl/',
            meaning: 'có giá phải chăng, vừa túi tiền',
            note: 'make sth affordable: giúp thứ gì có giá phải chăng',
          },
        ],
      },
      {
        id: 't9-q15',
        topicId: 'relative-noun-clauses',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Kinh tế',
        passage:
          'Cross-border digital trade relies on harmonized customs forms that clear small parcels within hours rather than weeks. Regional ministries recently signed twelve interoperability protocols, ______ simplify electronic origin [[verification]] for textile exporters. Logistics firms estimate that faster border [[clearance]] could trim overhead expenses by nearly ten percent for mid-sized factories. Trade lawyers nevertheless caution that uniform [[enforcement]] across provincial ports will take sustained training.',
        options: [
          'several of them',
          'several of that',
          'several of which',
          'several of whom',
        ],
        correctIndex: 2,
        explanation:
          'Tiền ngữ là vật ("twelve interoperability protocols") và hai mệnh đề nối nhau bằng dấu phẩy, nên cần "several of which" để tránh lỗi comma splice.',
        distractorNotes:
          'A mắc lỗi comma splice (hai mệnh đề độc lập nối bằng dấu phẩy); B cấm dùng "that" sau giới từ; D chỉ dùng cho người.',
        vocab: [
          {
            match: 'verification',
            lemma: 'verification',
            pos: 'n',
            ipa: '/ˌver.ɪ.fɪˈkeɪ.ʃən/',
            meaning: 'sự xác minh nguồn gốc / tính xác thực',
            note: 'origin verification: xác minh xuất xứ',
          },
          {
            match: 'clearance',
            lemma: 'clearance',
            pos: 'n',
            ipa: '/ˈklɪə.rəns/',
            meaning: 'thủ tục thông quan',
            note: 'border / customs clearance: thông quan biên giới / hải quan',
          },
          {
            match: 'enforcement',
            lemma: 'enforcement',
            pos: 'n',
            ipa: '/ɪnˈfɔːs.mənt/',
            meaning: 'sự thực thi quy định',
            note: 'uniform enforcement: sự thực thi đồng bộ',
          },
        ],
      },
      {
        id: 't9-q16',
        topicId: 'relative-noun-clauses',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Sức khỏe',
        passage:
          'Immunologists have long searched for cold-chain innovations that keep vaccines stable in remote tropical clinics. ______ [[distinguishes]] this freeze-dried formulation from earlier doses is its ability to survive three weeks without refrigeration. Field trials in mountainous districts recorded almost zero spoilage despite [[intermittent]] electricity supply. Public health agencies believe the breakthrough could dramatically lower rural [[immunization]] costs.',
        options: [
          'That',
          'Which',
          'Whether',
          'What',
        ],
        correctIndex: 3,
        explanation:
          'Mệnh đề danh ngữ làm chủ ngữ cho động từ "is" và bản thân nó đang thiếu chủ ngữ của động từ "distinguishes", nên dùng "What" (= The thing that).',
        distractorNotes:
          'A (That) và C (Whether) đòi hỏi mệnh đề đi sau phải đầy đủ chủ ngữ; B (Which) cần một tập hợp lựa chọn cụ thể đã nêu rõ.',
        vocab: [
          {
            match: 'distinguishes',
            lemma: 'distinguish',
            pos: 'v',
            ipa: '/dɪˈstɪŋ.ɡwɪʃ/',
            meaning: 'tạo nên sự khác biệt, phân biệt',
            note: 'distinguish A from B: phân biệt A với B',
          },
          {
            match: 'intermittent',
            lemma: 'intermittent',
            pos: 'adj',
            ipa: '/ˌɪn.təˈmɪt.ənt/',
            meaning: 'gián đoạn, chập chờn không liên tục',
            note: 'intermittent power supply: nguồn điện chập chờn',
          },
          {
            match: 'immunization',
            lemma: 'immunization',
            pos: 'n',
            ipa: '/ˌɪm.jʊ.naɪˈzeɪ.ʃən/',
            meaning: 'sự tiêm chủng tạo miễn dịch',
            note: 'rural immunization: tiêm chủng vùng nông thôn',
          },
        ],
      },
      {
        id: 't9-q17',
        topicId: 'relative-noun-clauses',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Đô thị',
        passage:
          'City councils increasingly crowdsource neighborhood micro-grants to revitalize neglected pocket parks and pedestrian lanes. ______ submits a [[feasible]] community design with verified resident signatures will receive seed funding from the civic trust. Review panels evaluate each pitch on accessibility, native planting, and low ongoing maintenance costs. Past winning teams have transformed dusty vacant lots into shaded reading corners within a single [[quarter]], fostering deeper local [[stewardship]].',
        options: [
          'Whoever',
          'Whomever',
          'Whatever',
          'Whichever',
        ],
        correctIndex: 0,
        explanation:
          'Chỗ trống cần một đại từ đứng đầu mệnh đề danh ngữ làm chủ ngữ cho "will receive" và đồng thời làm chủ ngữ chỉ người cho động từ "submits", nên chọn "Whoever" (= Anyone who).',
        distractorNotes:
          'B ("Whomever") chỉ dùng ở vị trí tân ngữ; C ("Whatever") chỉ vật; D ("Whichever") đòi hỏi phạm vi lựa chọn giới hạn hoặc danh từ theo sau.',
        vocab: [
          {
            match: 'feasible',
            lemma: 'feasible',
            pos: 'adj',
            ipa: '/ˈfiː.zə.bəl/',
            meaning: 'khả thi, thực hiện được',
            note: 'a feasible design: thiết kế khả thi',
          },
          {
            match: 'quarter',
            lemma: 'quarter',
            pos: 'n',
            ipa: '/ˈkwɔː.tər/',
            meaning: 'một quý (ba tháng)',
            note: 'within a single quarter: trong vòng một quý',
          },
          {
            match: 'stewardship',
            lemma: 'stewardship',
            pos: 'n',
            ipa: '/ˈstjuː.əd.ʃɪp/',
            meaning: 'ý thức trông nom, gìn giữ chung',
            note: 'local stewardship: ý thức cùng chăm lo của cộng đồng',
          },
        ],
      },
      {
        id: 't9-q18',
        topicId: 'relative-noun-clauses',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Văn hóa',
        passage:
          'Oral history archives preserve regional dialects and folk melodies that rarely appear in printed [[chronicles]]. Field linguists carefully credit the village elders ______ they recorded seasonal harvest chants during the highland [[expedition]]. Each audio file is paired with translated annotations so younger listeners can grasp historical idioms. Cultural foundations stress that transparent [[attribution]] builds lasting trust between researchers and indigenous storytellers.',
        options: [
          'from who',
          'from whom',
          'from that',
          'from which',
        ],
        correctIndex: 1,
        explanation:
          'Cấu trúc "record sth from sb" kết hợp tiền ngữ chỉ người ("the village elders"): khi đưa giới từ "from" lên trước đại từ quan hệ, bắt buộc dùng "from whom".',
        distractorNotes:
          'A sai vì không dùng "who" ngay sau giới từ; C sai vì cấm dùng "that" sau giới từ; D ("which") chỉ dùng cho vật.',
        vocab: [
          {
            match: 'chronicles',
            lemma: 'chronicle',
            pos: 'n',
            ipa: '/ˈkrɒn.ɪ.kəl/',
            meaning: 'biên niên sử, sử ký',
            note: 'printed chronicles: sử ký in ấn',
          },
          {
            match: 'expedition',
            lemma: 'expedition',
            pos: 'n',
            ipa: '/ˌek.spəˈdɪʃ.ən/',
            meaning: 'chuyến điền dã, thám hiểm',
            note: 'field expedition: chuyến khảo sát điền dã',
          },
          {
            match: 'attribution',
            lemma: 'attribution',
            pos: 'n',
            ipa: '/ˌæt.rɪˈbjuː.ʃən/',
            meaning: 'sự ghi nhận đúng nguồn / tác giả',
            note: 'transparent attribution: ghi nguồn minh bạch',
          },
        ],
      },
      {
        id: 't9-q19',
        topicId: 'relative-noun-clauses',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Khoa học',
        passage:
          'Microplastic particles have been detected in alpine snow, bottled drinking water, and deep marine sediments. Environmental toxicologists are currently testing the [[hypothesis]] ______ airborne synthetic fibers impair lung tissue repair over decades of low-level exposure. Controlled cell cultures already display subtle inflammatory markers when exposed to weathered polymer dust. Long-term [[epidemiological]] studies will be essential to separate plastic risks from other urban [[pollutants]].',
        options: [
          'which',
          'what',
          'that',
          'where',
        ],
        correctIndex: 2,
        explanation:
          'Mệnh đề phía sau ("airborne synthetic fibers impair lung tissue repair...") đã đầy đủ chủ ngữ, động từ và tân ngữ, giải thích trực tiếp nội dung của danh từ trừu tượng "hypothesis". Đây là mệnh đề danh ngữ đồng vị nên bắt buộc dùng liên từ "that".',
        distractorNotes:
          'A ("which") là bẫy lớn: mệnh đề quan hệ cần chỗ trống thiếu S hoặc O, trong khi vế sau đã hoàn chỉnh; B và D đều sai chức năng ngữ pháp.',
        vocab: [
          {
            match: 'hypothesis',
            lemma: 'hypothesis',
            pos: 'n',
            ipa: '/haɪˈpɒθ.ə.sɪs/',
            meaning: 'giả thuyết khoa học',
            note: 'test a hypothesis: kiểm chứng giả thuyết',
          },
          {
            match: 'epidemiological',
            lemma: 'epidemiological',
            pos: 'adj',
            ipa: '/ˌep.ɪˌdiː.mi.əˈlɒdʒ.ɪ.kəl/',
            meaning: 'thuộc dịch tễ học',
            note: 'epidemiological studies: nghiên cứu dịch tễ học',
          },
          {
            match: 'pollutants',
            lemma: 'pollutant',
            pos: 'n',
            ipa: '/pəˈluː.tənt/',
            meaning: 'chất gây ô nhiễm',
            note: 'urban pollutants: các chất ô nhiễm đô thị',
          },
        ],
      },
      {
        id: 't9-q20',
        topicId: 'relative-noun-clauses',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Công nghệ',
        passage:
          'Automated compliance tools now scan thousands of financial filings every evening to detect accounting [[anomalies]]. ______ remains unverified after the initial algorithmic sweep must be [[flagged]] for manual review by senior auditors before markets open. This hybrid workflow combines machine speed with human judgment on ambiguous edge cases. Regulators emphasize that automated screening assists oversight without replacing legal [[accountability]].',
        options: [
          'No matter what',
          'However',
          'Whoever',
          'Whatever',
        ],
        correctIndex: 3,
        explanation:
          'Đầu câu cần một mệnh đề danh ngữ đóng vai trò chủ ngữ cho động từ chính "must be flagged" và làm chủ ngữ chỉ vật cho "remains unverified", nên phải dùng "Whatever" (= Anything that).',
        distractorNotes:
          'A ("No matter what") chỉ tạo mệnh đề trạng ngữ nhượng bộ, tuyệt đối không làm chủ ngữ của động từ "must be flagged"; B là trạng từ; C chỉ người.',
        vocab: [
          {
            match: 'anomalies',
            lemma: 'anomaly',
            pos: 'n',
            ipa: '/əˈnɒm.ə.li/',
            meaning: 'điểm bất thường, ngoại lệ',
            note: 'accounting anomalies: bất thường kế toán',
          },
          {
            match: 'flagged',
            lemma: 'flag',
            pos: 'v',
            ipa: '/flæɡ/',
            meaning: 'gắn cờ cảnh báo, đánh dấu cần kiểm tra',
            note: 'flag for manual review: đánh dấu để rà soát thủ công',
          },
          {
            match: 'accountability',
            lemma: 'accountability',
            pos: 'n',
            ipa: '/əˌkaʊn.təˈbɪl.ə.ti/',
            meaning: 'trách nhiệm giải trình',
            note: 'legal accountability: trách nhiệm giải trình pháp lý',
          },
        ],
      },
    ],
  },
  {
    id: 'conditionals-subjunctive',
    order: 10,
    category: 'extended',
    accent: 'amber',
    title: 'Câu điều kiện, Giả định & Đảo ngữ',
    shortTitle: 'Điều kiện & Giả định',
    subtitle:
      'Điều kiện hỗn hợp, đảo ngữ Should/Were/Had, thức giả định và wish / would rather.',
    theory: {
      summary:
        'Chuyên đề này gom toàn bộ cấu trúc giả định học thuật hay ra ở mức Vận dụng và Vận dụng cao: điều kiện hỗn hợp (nguyên nhân quá khứ -> kết quả hiện tại), đảo ngữ điều kiện bỏ If, cụm giới từ But for/Without, thức giả định (Mandative Subjunctive) và các cấu trúc hối tiếc/mong muốn (wish, if only, would rather, it is high time).',
      rules: [
        {
          formula: 'Mixed Conditional: If + S + had V3, S + would/could + V_bare (+ now / today)',
          explanation:
            'Điều kiện hỗn hợp diễn tả giả thiết trái quá khứ (loại 3) dẫn tới kết quả trái hiện tại (loại 2), thường có dấu hiệu hiện tại như now, today, still.',
          example:
            'If Mai had studied French in college, she could translate this novel smoothly today.',
        },
        {
          formula: 'Inversion: Should + S + V  |  Were + S + (to V)  |  Had + S + (not) + V3',
          explanation:
            'Đảo ngữ điều kiện lược bỏ "if" và đưa trợ động từ lên đầu câu. Ở dạng phủ định đảo ngữ, "not" đứng sau chủ ngữ, không viết tắt thành Hadn\'t / Weren\'t.',
          example:
            'Had the goalkeeper not dived left, the visiting team would have scored.',
        },
        {
          formula: 'But for / Without + Noun Phrase, S + would + V_bare / would have + V3',
          explanation:
            '"But for" và "Without" (nếu không có...) đứng trước cụm danh từ để thay thế mệnh đề điều kiện loại 2, loại 3 hoặc hỗn hợp.',
          example:
            'Without my neighbor\'s tall ladder, we could not clean the roof gutter today.',
        },
        {
          formula: 'insist / recommend / urge / propose / vital / imperative + that + S + (should) + (not) + V_bare / be V3',
          explanation:
            'Thức giả định bắt buộc (Mandative Subjunctive) giữ động từ ở dạng nguyên mẫu không chia thì/ngôi (dù chủ ngữ là số ít hay câu ở quá khứ); bị động dùng "be + V3".',
          example:
            'The referee insisted that every player remain seated and that all phones be muted.',
        },
        {
          formula: 'It is (high/about) time + S + V2/ed  |  would rather + S + V2 (hiện tại/tương lai) / had V3 (quá khứ)',
          explanation:
            'Khi có chủ ngữ thứ hai sau "It is high time" hoặc "would rather", động từ phải lùi thì (V2 cho hiện tại/tương lai; had V3 cho sự việc đã qua).',
          example:
            'It is about time we painted the wooden fence; I would rather you had called yesterday.',
        },
        {
          formula: 'wish / If only + S + V2/were (trái hiện tại)  |  S + had V3 (hối tiếc quá khứ)',
          explanation:
            'Cấu trúc ước muốn trái thực tế luôn lùi một thì so với mốc thời gian được nhắc tới trong ngữ cảnh.',
          example:
            'If only we had packed raincoats before hiking up the windy ridge last Sunday.',
        },
      ],
      traps: [
        {
          trap: 'Viết tắt phủ định trong đảo ngữ câu điều kiện (VD: Hadn\'t the goalkeeper dived...).',
          fix: 'Trong đảo ngữ điều kiện, tuyệt đối tách riêng "not" sau chủ ngữ: "Had the goalkeeper not dived...".',
        },
        {
          trap: 'Chia động từ có -s hoặc quá khứ trong thức giả định (VD: insisted that he remains / remained).',
          fix: 'Sau insist/recommend/urge/imperative that..., động từ luôn là V_bare (remain, be muted, not be shared) bất kể ngôi hay thì phía trước.',
        },
        {
          trap: 'Nhầm điều kiện loại 3 thuần với điều kiện hỗn hợp khi thấy "If + had V3" mà bỏ qua trạng từ hiện tại "today / now / still".',
          fix: 'Đọc đến cuối câu: nếu kết quả có mốc hiện tại (now, today), vế chính dùng "would + V_bare", không dùng "would have V3".',
        },
        {
          trap: 'Dùng "But for / Without" trước một mệnh đề đầy đủ (S + V) hoặc dùng "Unless" trước cụm danh từ.',
          fix: 'But for / Without + Cụm danh từ; Unless / As long as / Supposing + Mệnh đề (S + V).',
        },
      ],
    },
    questions: [
      {
        id: 't10-q1',
        topicId: 'conditionals-subjunctive',
        level: 'warmup',
        difficulty: 'Nhận biết',
        theme: 'Môi trường',
        passage:
          '______ coastal factories upgrade their wastewater filters this year, toxic [[runoff]] will continue damaging estuary fisheries.',
        options: [
          'If',
          'Unless',
          'Without',
          'Otherwise',
        ],
        correctIndex: 1,
        explanation:
          'Vế sau là hậu quả tiêu cực ("will continue damaging"), nên mệnh đề điều kiện cần nghĩa phủ định "trừ khi / nếu không" đi với mệnh đề S + V -> chọn "Unless".',
        distractorNotes:
          'A ("If") ngược nghĩa; C ("Without") chỉ đứng trước cụm danh từ; D ("Otherwise") là trạng từ nối đứng sau dấu chấm hoặc dấu chấm phẩy.',
        vocab: [
          {
            match: 'runoff',
            lemma: 'runoff',
            pos: 'n',
            ipa: '/ˈrʌn.ɒf/',
            meaning: 'nước thải / dòng chảy tràn mặt đất',
            note: 'toxic runoff: dòng thải độc hại',
          },
        ],
      },
      {
        id: 't10-q2',
        topicId: 'conditionals-subjunctive',
        level: 'warmup',
        difficulty: 'Nhận biết',
        theme: 'Giáo dục',
        passage:
          'It is high time secondary schools ______ their laboratory safety [[protocols]] to match modern chemical standards.',
        options: [
          'revise',
          'revises',
          'will revise',
          'revised',
        ],
        correctIndex: 3,
        explanation:
          'Cấu trúc "It is high time + S + V2/ed" diễn tả việc đã đến lúc phải làm ngay, nên dùng quá khứ giả định "revised".',
        distractorNotes:
          'A, B và C sai cấu trúc vì không lùi thì về quá khứ giả định sau "It is high time + S".',
        vocab: [
          {
            match: 'protocols',
            lemma: 'protocol',
            pos: 'n',
            ipa: '/ˈprəʊ.tə.kɒl/',
            meaning: 'quy trình, quy tắc chuẩn',
            note: 'safety protocols: quy trình an toàn',
          },
        ],
      },
      {
        id: 't10-q3',
        topicId: 'conditionals-subjunctive',
        level: 'warmup',
        difficulty: 'Thông hiểu',
        theme: 'Công nghệ',
        passage:
          'The security committee recommended that every remote contractor ______ hardware encryption keys before accessing client [[repositories]].',
        options: [
          'use',
          'uses',
          'used',
          'will use',
        ],
        correctIndex: 0,
        explanation:
          'Thức giả định bắt buộc sau "recommended that + S": động từ luôn giữ nguyên mẫu không chia ngôi/thì -> "use".',
        distractorNotes:
          'B chia ngôi số ít (-s), C chia quá khứ và D dùng "will" đều vi phạm cấu trúc Mandative Subjunctive.',
        vocab: [
          {
            match: 'repositories',
            lemma: 'repository',
            pos: 'n',
            ipa: '/rɪˈpɒz.ɪ.tər.i/',
            meaning: 'kho lưu trữ mã nguồn / dữ liệu',
            note: 'code repository: kho mã nguồn',
          },
        ],
      },
      {
        id: 't10-q4',
        topicId: 'conditionals-subjunctive',
        level: 'warmup',
        difficulty: 'Thông hiểu',
        theme: 'Sức khỏe',
        passage:
          'If rural clinics received steady [[telemedicine]] subsidies, specialists ______ remote diagnostic support to highland villages every week.',
        options: [
          'will provide',
          'provided',
          'would provide',
          'would have provided',
        ],
        correctIndex: 2,
        explanation:
          'Mệnh đề If chia quá khứ đơn ("received") diễn tả giả thiết trái hiện tại (điều kiện loại 2), nên mệnh đề chính dùng "would + V_bare" -> "would provide".',
        distractorNotes:
          'A thuộc điều kiện loại 1; B thiếu trợ động từ "would"; D thuộc điều kiện loại 3 (trái quá khứ).',
        vocab: [
          {
            match: 'telemedicine',
            lemma: 'telemedicine',
            pos: 'n',
            ipa: '/ˌtel.ɪˈmed.ɪ.sən/',
            meaning: 'y tế khám chữa bệnh từ xa',
            note: 'telemedicine subsidies: trợ cấp y tế từ xa',
          },
        ],
      },
      {
        id: 't10-q5',
        topicId: 'conditionals-subjunctive',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Đô thị',
        passage:
          'Heavy autumn landslides damaged a vital mountain highway and cut off freight deliveries for four days last year. An engineering inquiry concluded that if contractors had reinforced the retaining wall with deeper steel anchors, the outer lane ______ during the storm. Repairs eventually cost three times the original stabilization estimate and delayed regional farm shipments. Transport officials now mandate [[geotechnical]] audits before approving any slope [[excavation]] along [[arterial]] roads.',
        options: [
          'would not have collapsed',
          'would not collapse',
          'will not collapse',
          'had not collapsed',
        ],
        correctIndex: 0,
        explanation:
          'Câu điều kiện loại 3 mô tả giả thiết và kết quả đều trái thực tế trong quá khứ ("last year", "during the storm"): "If + had V3, S + would not have V3".',
        distractorNotes:
          'B là vế chính loại 2 (kết quả hiện tại, mâu thuẫn với "during the storm"); C thuộc loại 1; D sai cấu trúc vế chính câu điều kiện.',
        vocab: [
          {
            match: 'geotechnical',
            lemma: 'geotechnical',
            pos: 'adj',
            ipa: '/ˌdʒiː.əʊˈtek.nɪ.kəl/',
            meaning: 'thuộc địa kỹ thuật',
            note: 'geotechnical audit: thẩm định địa kỹ thuật',
          },
          {
            match: 'excavation',
            lemma: 'excavation',
            pos: 'n',
            ipa: '/ˌek.skəˈveɪ.ʃən/',
            meaning: 'việc đào đắp, khai quật',
            note: 'slope excavation: đào cắt taluy sườn dốc',
          },
          {
            match: 'arterial',
            lemma: 'arterial',
            pos: 'adj',
            ipa: '/ɑːˈtɪə.ri.əl/',
            meaning: 'huyết mạch, trục chính',
            note: 'arterial roads: các tuyến đường huyết mạch',
          },
        ],
      },
      {
        id: 't10-q6',
        topicId: 'conditionals-subjunctive',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Du lịch',
        passage:
          'National park authorities are testing a digital booking pass to limit overcrowding along alpine trekking trails. Rangers announced that day hikers will retain year-round access to the summit ridge ______ they remain on marked boardwalks and pack out all litter. Fragile moss carpets take decades to recover from stray boot prints beside the path. Conservationists hope the clear [[stipulations]] will preserve scenic vistas without requiring a complete seasonal [[moratorium]] on [[recreation]].',
        options: [
          'unless',
          'without',
          'as long as',
          'otherwise',
        ],
        correctIndex: 2,
        explanation:
          'Mệnh đề điều kiện nêu yêu cầu cần đáp ứng để giữ quyền tiếp cận ("miễn là họ đi đúng lối và mang rác về"), đi kèm mệnh đề S + V nên chọn "as long as".',
        distractorNotes:
          'A ("unless") ngược nghĩa hoàn toàn; B ("without") không đứng trước mệnh đề S + V; D ("otherwise") là trạng từ nối, không nối hai mệnh đề trong cùng câu không dấu chấm phẩy.',
        vocab: [
          {
            match: 'stipulations',
            lemma: 'stipulation',
            pos: 'n',
            ipa: '/ˌstɪp.jəˈleɪ.ʃən/',
            meaning: 'điều khoản, quy định ràng buộc',
            note: 'clear stipulations: các quy định rõ ràng',
          },
          {
            match: 'moratorium',
            lemma: 'moratorium',
            pos: 'n',
            ipa: '/ˌmɒr.əˈtɔː.ri.əm/',
            meaning: 'lệnh tạm đình chỉ, tạm cấm',
            note: 'seasonal moratorium: lệnh tạm đóng cửa theo mùa',
          },
          {
            match: 'recreation',
            lemma: 'recreation',
            pos: 'n',
            ipa: '/ˌrek.riˈeɪ.ʃən/',
            meaning: 'hoạt động giải trí, dã ngoại',
            note: 'outdoor recreation: hoạt động dã ngoại ngoài trời',
          },
        ],
      },
      {
        id: 't10-q7',
        topicId: 'conditionals-subjunctive',
        level: 'context',
        difficulty: 'Thông hiểu',
        theme: 'Văn hóa',
        passage:
          'Rapid commercial redevelopment in the 1990s erased dozens of wooden merchant shophouses near the old river quay. Architectural historians now wish municipal leaders ______ those timber facades before concrete warehouses replaced them. Today, only a handful of archival photographs document the carved balconies that once defined the district skyline. City planners cite that loss whenever they defend stricter [[zoning]] rules around [[surviving]] heritage [[precincts]].',
        options: [
          'preserved',
          'would preserve',
          'have preserved',
          'had preserved',
        ],
        correctIndex: 3,
        explanation:
          'Ước muốn hối tiếc về một sự việc đã xảy ra trong quá khứ ("in the 1990s", "before concrete warehouses replaced them"): "wish + S + had + V3" -> "had preserved".',
        distractorNotes:
          'A (quá khứ đơn) dùng cho ước muốn trái hiện tại; B dùng cho mong muốn tương lai; C sai vì không dùng hiện tại hoàn thành sau "wish".',
        vocab: [
          {
            match: 'zoning',
            lemma: 'zoning',
            pos: 'n',
            ipa: '/ˈzəʊ.nɪŋ/',
            meaning: 'quy hoạch phân khu chức năng',
            note: 'zoning rules: quy định phân khu quy hoạch',
          },
          {
            match: 'surviving',
            lemma: 'surviving',
            pos: 'adj',
            ipa: '/səˈvaɪ.vɪŋ/',
            meaning: 'còn sót lại, còn tồn tại',
            note: 'surviving heritage: di sản còn sót lại',
          },
          {
            match: 'precincts',
            lemma: 'precinct',
            pos: 'n',
            ipa: '/ˈpriː.sɪŋkt/',
            meaning: 'khu vực nội khu, khu phố quy hoạch',
            note: 'heritage precinct: khu phố di sản',
          },
        ],
      },
      {
        id: 't10-q8',
        topicId: 'conditionals-subjunctive',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Kinh tế',
        passage:
          'Exporters are closely watching upcoming policy meetings as inflation cools unevenly across major trading partners. ______ the central bank raise benchmark lending rates again next month, mid-sized manufacturers will likely postpone factory [[expansions]]. Financial advisers have already urged borrowers to refinance floating-rate debt before credit conditions tighten further. Stable borrowing costs remain essential for sustaining [[momentum]] across regional [[supply]] chains.',
        options: [
          'Were',
          'Should',
          'Had',
          'Would',
        ],
        correctIndex: 1,
        explanation:
          'Đảo ngữ câu điều kiện loại 1 ("Should + S + V_bare, S + will + V"): động từ "raise" ở dạng nguyên mẫu và vế chính có "will likely postpone", nên đứng đầu câu phải là "Should".',
        distractorNotes:
          'A ("Were") cần "to raise" và vế chính dùng "would"; C ("Had") cần V3 ("raised") và vế chính dùng "would have"; D ("Would") không dùng đảo ngữ điều kiện.',
        vocab: [
          {
            match: 'expansions',
            lemma: 'expansion',
            pos: 'n',
            ipa: '/ɪkˈspæn.ʃən/',
            meaning: 'sự mở rộng quy mô',
            note: 'factory expansion: mở rộng nhà máy',
          },
          {
            match: 'momentum',
            lemma: 'momentum',
            pos: 'n',
            ipa: '/məʊˈmen.təm/',
            meaning: 'đà tăng trưởng, động lực phát triển',
            note: 'sustain momentum: duy trì đà tăng trưởng',
          },
          {
            match: 'supply',
            lemma: 'supply',
            pos: 'n',
            ipa: '/səˈplaɪ/',
            meaning: 'nguồn cung, chuỗi cung ứng',
            note: 'supply chain: chuỗi cung ứng',
          },
        ],
      },
      {
        id: 't10-q9',
        topicId: 'conditionals-subjunctive',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Khoa học',
        passage:
          'Clinical transparency standards have tightened considerably after several high-profile drug trials omitted negative side effects. Medical journal editors now declare it [[imperative]] that all anonymized trial data ______ in a public registry before manuscript acceptance. Open datasets allow independent biostatisticians to check whether subtle [[anomalies]] were overlooked during initial screening. Pharmaceutical sponsors initially resisted the rule but now concede it strengthens public [[trust]] in approved therapies.',
        options: [
          'be disclosed',
          'is disclosed',
          'was disclosed',
          'disclose',
        ],
        correctIndex: 0,
        explanation:
          'Thức giả định bắt buộc ở thể bị động sau "imperative that + S": chủ ngữ "all anonymized trial data" chịu tác động công bố, nên dùng "be + V3" -> "be disclosed".',
        distractorNotes:
          'B và C chia thì thông thường (is/was) thay vì dùng nguyên mẫu "be" của thức giả định; D sai thể chủ động.',
        vocab: [
          {
            match: 'imperative',
            lemma: 'imperative',
            pos: 'adj',
            ipa: '/ɪmˈper.ə.tɪv/',
            meaning: 'tối cần thiết, bắt buộc',
            note: 'it is imperative that + S + (should) + V_bare',
          },
          {
            match: 'anomalies',
            lemma: 'anomaly',
            pos: 'n',
            ipa: '/əˈnɒm.ə.li/',
            meaning: 'điểm bất thường',
            note: 'subtle anomalies: những bất thường khó thấy',
          },
          {
            match: 'trust',
            lemma: 'trust',
            pos: 'n',
            ipa: '/trʌst/',
            meaning: 'niềm tin',
            note: 'strengthen public trust: củng cố niềm tin công chúng',
          },
        ],
      },
      {
        id: 't10-q10',
        topicId: 'conditionals-subjunctive',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Môi trường',
        passage:
          'Early warning buoys anchored along the offshore shelf transmit real-time wave pressure alerts to coastal stations. ______ the rapid [[deployment]] of mobile flood barriers last October, storm waves would have [[inundated]] three thousand hectares of aquaculture ponds. Local cooperatives credited joint evacuation drills with saving both equipment and seasonal shrimp harvests. Provincial officials now plan to double sensor coverage before the next [[cyclone]] season begins.',
        options: [
          'Unless',
          'Despite',
          'But for',
          'If not',
        ],
        correctIndex: 2,
        explanation:
          'Đứng trước cụm danh từ ("the rapid deployment...") và đi với vế chính câu điều kiện loại 3 ("would have inundated"), cần giới từ điều kiện "But for" (= Nếu không có...).',
        distractorNotes:
          'A ("Unless") cần mệnh đề S + V; B ("Despite") chỉ sự nhượng bộ (mặc dù), sai nghĩa nhân quả điều kiện; D ("If not") không đứng trước cụm danh từ.',
        vocab: [
          {
            match: 'deployment',
            lemma: 'deployment',
            pos: 'n',
            ipa: '/dɪˈplɔɪ.mənt/',
            meaning: 'sự triển khai lắp đặt',
            note: 'rapid deployment: triển khai thần tốc',
          },
          {
            match: 'inundated',
            lemma: 'inundate',
            pos: 'v',
            ipa: '/ˈɪn.ʌn.deɪt/',
            meaning: 'làm ngập lụt, nhấn chìm',
            note: 'inundate low-lying areas: nhấn chìm vùng trũng thấp',
          },
          {
            match: 'cyclone',
            lemma: 'cyclone',
            pos: 'n',
            ipa: '/ˈsaɪ.kləʊn/',
            meaning: 'bão xoáy nhiệt đới',
            note: 'cyclone season: mùa bão',
          },
        ],
      },
      {
        id: 't10-q11',
        topicId: 'conditionals-subjunctive',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Sức khỏe',
        passage:
          'Community health centers often face tough trade-offs when allocating limited municipal [[budgets]] across competing services. Many neighborhood residents would rather the district clinic ______ preventive pediatric screenings than build another administrative wing next year. Surveys show that early vision and dental checkups sharply reduce emergency referrals later in primary school. Hospital trustees have scheduled a town hall to gather public [[input]] before finalizing capital [[allocations]].',
        options: [
          'prioritize',
          'prioritizes',
          'will prioritize',
          'prioritized',
        ],
        correctIndex: 3,
        explanation:
          'Cấu trúc "would rather + S2 + V2/ed" khi mong muốn một chủ thể khác ("the district clinic") làm điều gì ở hiện tại hoặc tương lai ("next year"), nên động từ phải lùi về quá khứ đơn "prioritized".',
        distractorNotes:
          'A ("prioritize") chỉ dùng khi cùng một chủ ngữ (would rather + V_bare); B và C sai cấu trúc lùi thì sau "would rather + S2".',
        vocab: [
          {
            match: 'budgets',
            lemma: 'budget',
            pos: 'n',
            ipa: '/ˈbʌdʒ.ɪt/',
            meaning: 'ngân sách',
            note: 'municipal budget: ngân sách đô thị',
          },
          {
            match: 'input',
            lemma: 'input',
            pos: 'n',
            ipa: '/ˈɪn.pʊt/',
            meaning: 'ý kiến đóng góp',
            note: 'gather public input: thu thập ý kiến người dân',
          },
          {
            match: 'allocations',
            lemma: 'allocation',
            pos: 'n',
            ipa: '/ˌæl.əˈkeɪ.ʃən/',
            meaning: 'khoản phân bổ ngân sách / nguồn lực',
            note: 'capital allocation: phân bổ vốn đầu tư',
          },
        ],
      },
      {
        id: 't10-q12',
        topicId: 'conditionals-subjunctive',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Công nghệ',
        passage:
          'Hardware startups rarely survive if they lose key semiconductor fabrication partners midway through product testing. ______ its open-standard charging design, several European automakers would immediately withdraw their [[pre-orders]]. Engineers therefore treat backward compatibility as a non-negotiable requirement during firmware revisions. Clear technical commitments also reassure venture funds evaluating the company\'s next [[milestone]] for Series B [[financing]].',
        options: [
          'Should the startup abandon',
          'Were the startup to abandon',
          'Had the startup abandoned',
          'Were the startup abandoning',
        ],
        correctIndex: 1,
        explanation:
          'Vế chính dùng "would immediately withdraw" (điều kiện loại 2 chỉ giả thiết khó xảy ra ở hiện tại/tương lai), nên đảo ngữ loại 2 dùng cấu trúc chuẩn "Were + S + to V_bare" -> "Were ... to abandon".',
        distractorNotes:
          'A là đảo ngữ loại 1 (đi với will); C là đảo ngữ loại 3 (trái quá khứ); D ("Were + S + V-ing") không chuẩn bằng "Were + S + to V" cho hành động giả thiết quyết định từ bỏ.',
        vocab: [
          {
            match: 'pre-orders',
            lemma: 'pre-order',
            pos: 'n',
            ipa: '/ˌpriːˈɔː.dər/',
            meaning: 'đơn đặt hàng trước',
            note: 'withdraw pre-orders: rút lại đơn đặt trước',
          },
          {
            match: 'milestone',
            lemma: 'milestone',
            pos: 'n',
            ipa: '/ˈmaɪl.stəʊn/',
            meaning: 'cột mốc quan trọng',
            note: 'funding milestone: cột mốc gọi vốn',
          },
          {
            match: 'financing',
            lemma: 'financing',
            pos: 'n',
            ipa: '/ˈfaɪ.næn.sɪŋ/',
            meaning: 'nguồn tài trợ vốn',
            note: 'Series B financing: gọi vốn vòng B',
          },
        ],
      },
      {
        id: 't10-q13',
        topicId: 'conditionals-subjunctive',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Nghề nghiệp',
        passage:
          'Corporate acquisitions often trigger months of [[uncertainty]] for overlapping legal, finance, and human resources teams. ______ the proposed airline merger fell through at the regulatory stage, how would regional staff protect their seniority benefits? Union representatives have already drafted a portable contract framework to address that exact [[scenario]]. Transparent transition terms help retain experienced mechanics who might otherwise seek [[rival]] offers.',
        options: [
          'Supposing',
          'Unless',
          'Without',
          'In case of',
        ],
        correctIndex: 0,
        explanation:
          '"Supposing" (= Giả sử như / Nếu như) đứng đầu câu hỏi giả định điều kiện loại 2 ("fell through ... would protect") đi kèm mệnh đề S + V.',
        distractorNotes:
          'B ("Unless") sai nghĩa phủ định; C ("Without") và D ("In case of") đều là giới từ chỉ đứng trước cụm danh từ, không đứng trước mệnh đề S + V.',
        vocab: [
          {
            match: 'uncertainty',
            lemma: 'uncertainty',
            pos: 'n',
            ipa: '/ʌnˈsɜː.tən.ti/',
            meaning: 'sự bất định, thiếu chắc chắn',
            note: 'months of uncertainty: nhiều tháng bất định',
          },
          {
            match: 'scenario',
            lemma: 'scenario',
            pos: 'n',
            ipa: '/sɪˈnɑː.ri.əʊ/',
            meaning: 'kịch bản, tình huống giả định',
            note: 'address a scenario: ứng phó với một kịch bản',
          },
          {
            match: 'rival',
            lemma: 'rival',
            pos: 'adj',
            ipa: '/ˈraɪ.vəl/',
            meaning: 'đối thủ cạnh tranh',
            note: 'rival offers: lời mời từ đối thủ cạnh tranh',
          },
        ],
      },
      {
        id: 't10-q14',
        topicId: 'conditionals-subjunctive',
        level: 'context',
        difficulty: 'Vận dụng',
        theme: 'Giáo dục',
        passage:
          'Science teachers in mountainous districts frequently improvise physics demonstrations using recycled bottles and household magnets. If only every remote secondary school ______ reliable high-speed broadband today, students could join live university laboratory sessions without traveling hours to provincial towns. Education charities have donated solar routers to twelve [[isolated]] communes as a temporary bridge. Policymakers agree that closing the digital [[divide]] requires sustained public [[investment]] rather than isolated pilot projects.',
        options: [
          'has',
          'will have',
          'had',
          'had had',
        ],
        correctIndex: 2,
        explanation:
          'Cấu trúc "If only + S + V2" diễn tả ước muốn trái thực tế ở hiện tại (có dấu hiệu "today" và câu sau "could join"), nên chọn quá khứ đơn giả định "had".',
        distractorNotes:
          'A (hiện tại đơn) và B (tương lai) không dùng sau "If only"; D (quá khứ hoàn thành) dùng cho hối tiếc quá khứ, trái với trạng từ "today".',
        vocab: [
          {
            match: 'isolated',
            lemma: 'isolated',
            pos: 'adj',
            ipa: '/ˈaɪ.sə.leɪ.tɪd/',
            meaning: 'biệt lập, xa xôi hẻo lánh',
            note: 'isolated communes: các xã vùng sâu biệt lập',
          },
          {
            match: 'divide',
            lemma: 'divide',
            pos: 'n',
            ipa: '/dɪˈvaɪd/',
            meaning: 'khoảng cách chênh lệch',
            note: 'digital divide: khoảng cách số',
          },
          {
            match: 'investment',
            lemma: 'investment',
            pos: 'n',
            ipa: '/ɪnˈvest.mənt/',
            meaning: 'sự đầu tư',
            note: 'sustained public investment: đầu tư công bền vững',
          },
        ],
      },
      {
        id: 't10-q15',
        topicId: 'conditionals-subjunctive',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Đô thị',
        passage:
          'Low-lying coastal cities face compounding flood risks whenever high tides coincide with intense monsoon downpours. Hydrologists argue that if urban planners had upgraded the underground stormwater tunnels twenty years ago, downtown commuters ______ chronic street flooding today. Retrofitting dense commercial avenues now costs dramatically more and forces prolonged traffic [[diversions]]. Even so, council engineers insist that delaying green sponge parks any longer would prove [[fiscally]] [[reckless]].',
        options: [
          'would not have faced',
          'will not face',
          'did not face',
          'would not face',
        ],
        correctIndex: 3,
        explanation:
          'Câu điều kiện hỗn hợp (nguyên nhân trái quá khứ "had upgraded ... twenty years ago" -> kết quả trái hiện tại có trạng từ "today"), nên vế chính dùng "would not + V_bare" -> "would not face".',
        distractorNotes:
          'A là vế chính loại 3 (chỉ kết quả quá khứ, sai vì có "today"); B thuộc loại 1; C thiếu "would".',
        vocab: [
          {
            match: 'diversions',
            lemma: 'diversion',
            pos: 'n',
            ipa: '/daɪˈvɜː.ʃən/',
            meaning: 'sự phân luồng, chuyển hướng giao thông',
            note: 'traffic diversion: phân luồng chuyển hướng xe',
          },
          {
            match: 'fiscally',
            lemma: 'fiscally',
            pos: 'adv',
            ipa: '/ˈfɪs.kəl.i/',
            meaning: 'về mặt tài khóa, ngân sách',
            note: 'fiscally reckless: liều lĩnh về mặt tài chính',
          },
          {
            match: 'reckless',
            lemma: 'reckless',
            pos: 'adj',
            ipa: '/ˈrek.ləs/',
            meaning: 'liều lĩnh, thiếu cân nhắc hậu quả',
            note: 'reckless delay: sự trì hoãn thiếu cân nhắc',
          },
        ],
      },
      {
        id: 't10-q16',
        topicId: 'conditionals-subjunctive',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Kinh tế',
        passage:
          'Sudden liquidity freezes can topple even solvent regional lenders within days if depositor panic spreads online. ______ with an emergency credit line last spring, three agricultural cooperatives would have [[defaulted]] on seasonal supplier payments. Central regulators subsequently tightened stress-testing ratios so local banks hold larger liquid cash [[reserves]]. Economists warn that rapid crisis communication is just as vital as [[capital]] cushions in calming markets.',
        options: [
          'Hadn\'t the board intervened',
          'Had the board not intervened',
          'Were the board not intervened',
          'Should the board not intervene',
        ],
        correctIndex: 1,
        explanation:
          'Đảo ngữ điều kiện loại 3 phủ định ("would have defaulted ... last spring"): phải đặt "not" sau chủ ngữ, không viết tắt -> "Had the board not intervened".',
        distractorNotes:
          'A mắc lỗi viết tắt "Hadn\'t" cấm dùng trong đảo ngữ điều kiện; C sai cả loại câu lẫn thể bị động; D là đảo ngữ loại 1.',
        vocab: [
          {
            match: 'defaulted',
            lemma: 'default',
            pos: 'v',
            ipa: '/dɪˈfɔːlt/',
            meaning: 'vỡ nợ, mất khả năng thanh toán đúng hạn',
            note: 'default on payments: mất khả năng trả nợ đúng hạn',
          },
          {
            match: 'reserves',
            lemma: 'reserve',
            pos: 'n',
            ipa: '/rɪˈzɜːv/',
            meaning: 'quỹ dự trữ',
            note: 'cash reserves: dự trữ tiền mặt',
          },
          {
            match: 'capital',
            lemma: 'capital',
            pos: 'n',
            ipa: '/ˈkæp.ɪ.təl/',
            meaning: 'vốn, nguồn vốn dự phòng',
            note: 'capital cushion: bộ đệm vốn',
          },
        ],
      },
      {
        id: 't10-q17',
        topicId: 'conditionals-subjunctive',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Khoa học',
        passage:
          'Long-term astronomical surveys depend on multi-year maintenance grants that rarely capture headlines. Without the emergency endowment secured in 2022, the highland radio observatory ______ [[operational]] today. Its continuous sky logs have since enabled graduate teams to detect faint pulsars obscured by cosmic dust. Directors are now negotiating an international [[consortium]] agreement to guarantee stable [[upkeep]] through the next decade.',
        options: [
          'would not be',
          'would not have been',
          'will not be',
          'is not',
        ],
        correctIndex: 0,
        explanation:
          '"Without the emergency endowment secured in 2022" tương đương điều kiện trái quá khứ, kết hợp trạng từ hiện tại "today" tạo điều kiện hỗn hợp -> vế chính dùng "would not be".',
        distractorNotes:
          'B là vế chính loại 3 (mâu thuẫn với "today"); C và D không thể hiện kết quả giả định trái thực tế sau "Without".',
        vocab: [
          {
            match: 'operational',
            lemma: 'operational',
            pos: 'adj',
            ipa: '/ˌɒp.əˈreɪ.ʃən.əl/',
            meaning: 'đang vận hành, hoạt động được',
            note: 'remain operational: tiếp tục vận hành',
          },
          {
            match: 'consortium',
            lemma: 'consortium',
            pos: 'n',
            ipa: '/kənˈsɔː.ti.əm/',
            meaning: 'liên minh nghiên cứu quốc tế',
            note: 'international consortium: liên minh quốc tế',
          },
          {
            match: 'upkeep',
            lemma: 'upkeep',
            pos: 'n',
            ipa: '/ˈʌp.kiːp/',
            meaning: 'chi phí duy tu, bảo trì',
            note: 'stable upkeep: nguồn bảo trì ổn định',
          },
        ],
      },
      {
        id: 't10-q18',
        topicId: 'conditionals-subjunctive',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Sức khỏe',
        passage:
          'Independent ethics boards review adverse-event logs before any experimental therapy moves into wider outpatient trials. Last week, senior pharmacologists urged that the untested metabolic compound ______ for commercial [[distribution]] until long-term liver data are verified. Preliminary animal tests showed promising weight reduction yet raised questions about elevated enzyme levels. Regulators stressed that rigorous [[precaution]] protects both patient safety and scientific [[credibility]].',
        options: [
          'was not released',
          'not release',
          'not be released',
          'should not release',
        ],
        correctIndex: 2,
        explanation:
          'Thức giả định phủ định ở thể bị động sau "urged that + S": dùng "(should) + not + be + V3". Chủ ngữ vật "the untested metabolic compound" chịu tác động, nên chọn "not be released".',
        distractorNotes:
          'A chia thì quá khứ thông thường, sai Mandative Subjunctive; B và D đều ở thể chủ động, sai với chủ ngữ chỉ hợp chất.',
        vocab: [
          {
            match: 'distribution',
            lemma: 'distribution',
            pos: 'n',
            ipa: '/ˌdɪs.trɪˈbjuː.ʃən/',
            meaning: 'sự phân phối thương mại',
            note: 'commercial distribution: phân phối thương mại',
          },
          {
            match: 'precaution',
            lemma: 'precaution',
            pos: 'n',
            ipa: '/prɪˈkɔː.ʃən/',
            meaning: 'biện pháp phòng ngừa thận trọng',
            note: 'rigorous precaution: sự thận trọng nghiêm ngặt',
          },
          {
            match: 'credibility',
            lemma: 'credibility',
            pos: 'n',
            ipa: '/ˌkred.əˈbɪl.ə.ti/',
            meaning: 'uy tín, độ tin cậy',
            note: 'scientific credibility: uy tín khoa học',
          },
        ],
      },
      {
        id: 't10-q19',
        topicId: 'conditionals-subjunctive',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Môi trường',
        passage:
          'Dredging projects near coastal lagoons can alter tidal salinity and disrupt traditional shellfish beds for years. Local fishing cooperatives said they would rather the port council ______ coastal households before signing the [[dredging]] contract last winter. Community leaders felt blindsided when barges arrived without any public briefing on sediment [[disposal]]. Following the backlash, provincial officials adopted a mandatory thirty-day consultation period for future [[maritime]] works.',
        options: [
          'consult',
          'consulted',
          'would consult',
          'had consulted',
        ],
        correctIndex: 3,
        explanation:
          'Cấu trúc "would rather + S2 + had + V3" diễn tả mong muốn trái thực tế về hành động của người khác đã xảy ra trong quá khứ ("before signing ... last winter"), nên chọn "had consulted".',
        distractorNotes:
          'A sai vì có chủ ngữ thứ hai "the port council"; B (quá khứ đơn) dùng cho mong muốn hiện tại/tương lai; C không dùng "would" sau "would rather + S2".',
        vocab: [
          {
            match: 'dredging',
            lemma: 'dredging',
            pos: 'n',
            ipa: '/ˈdredʒ.ɪŋ/',
            meaning: 'việc nạo vét luồng lạch',
            note: 'dredging contract: hợp đồng nạo vét',
          },
          {
            match: 'disposal',
            lemma: 'disposal',
            pos: 'n',
            ipa: '/dɪˈspəʊ.zəl/',
            meaning: 'việc xử lý, đổ thải',
            note: 'sediment disposal: xử lý bùn nạo vét',
          },
          {
            match: 'maritime',
            lemma: 'maritime',
            pos: 'adj',
            ipa: '/ˈmær.ɪ.taɪm/',
            meaning: 'thuộc hàng hải, ven biển',
            note: 'maritime works: công trình hàng hải',
          },
        ],
      },
      {
        id: 't10-q20',
        topicId: 'conditionals-subjunctive',
        level: 'context',
        difficulty: 'Vận dụng cao',
        theme: 'Văn hóa',
        passage:
          'Cellulose film reels degrade rapidly when exposed to tropical heat, turning irreplaceable mid-century newsreels into brittle vinegar-scented strips. Had the regional archive stored those early documentaries in [[climate-controlled]] vaults during the 1980s, film historians ______ able to restore them with full audio clarity today. Specialists are still salvaging fragments using laser scanners, though several reels suffered [[irreversible]] [[emulsion]] decay. The experience prompted national ministries to fund dedicated cold-storage bunkers for contemporary cinema.',
        options: [
          'would have been',
          'would be',
          'will be',
          'were',
        ],
        correctIndex: 1,
        explanation:
          'Đảo ngữ điều kiện hỗn hợp: vế điều kiện trái quá khứ ("Had the regional archive stored ... during the 1980s") kết hợp trạng từ hiện tại "today" ở vế chính -> dùng "would be".',
        distractorNotes:
          'A ("would have been") là kết quả quá khứ (loại 3 thuần), mâu thuẫn với trạng từ "today"; C thuộc loại 1; D thiếu trợ động từ giả định "would".',
        vocab: [
          {
            match: 'climate-controlled',
            lemma: 'climate-controlled',
            pos: 'adj',
            ipa: '/ˌklaɪ.mət.kənˈtrəʊld/',
            meaning: 'được kiểm soát nhiệt độ và độ ẩm',
            note: 'climate-controlled vault: kho lưu trữ kiểm soát khí hậu',
          },
          {
            match: 'irreversible',
            lemma: 'irreversible',
            pos: 'adj',
            ipa: '/ˌɪr.ɪˈvɜː.sə.bəl/',
            meaning: 'không thể đảo ngược, không cứu vãn được',
            note: 'irreversible decay: sự phân hủy không thể phục hồi',
          },
          {
            match: 'emulsion',
            lemma: 'emulsion',
            pos: 'n',
            ipa: '/ɪˈmʌl.ʃən/',
            meaning: 'lớp nhũ tương phủ phim',
            note: 'emulsion decay: phân hủy lớp nhũ tương phim',
          },
        ],
      },
    ],
  },
];
