import type { EssayModel } from '../types';

export const ESSAY_MODELS: EssayModel[] = [
  {
    id: 'essay-01-aon-hk202',
    syllabusCode: 'TL-01',
    chapter: 'CH4',
    subtopic: 'Sơ đồ mạng AON / CPM',
    title: 'Bài giải mẫu AON / CPM đầy đủ (Đề HK202 Bài 1 — cả n=6 và n=7)',
    frequency: 'Rất hay ra',
    roadmapDay: 1,
    problemStatement:
      'Cho mạng AON gồm 8 công tác (đơn vị: ngày): A(4), B($n$), C(2, sau A), D(3, sau B & C), E(2, sau D), F(5, sau D), G(2, sau E), H(2, sau G & F). Với $n=6$ (chẵn) và $n=7$ (lẻ), hãy tính ES, EF, LS, LF, thời gian dự trữ TF, đường găng và tổng thời gian hoàn thành dự án.',
    figureIds: ['fig_ch4_aon_node'],
    steps: [
      {
        stepTitle: 'Lượt đi xuôi (Forward Pass) tính ES và EF',
        points: 3.0,
        content:
          'Áp dụng $ES_{\\text{đầu}} = 0$, $EF = ES + t$, và tại nút hội tụ lấy **MAX**:\n' +
          '• **Trường hợp $n=6$:** A(0,4) · B(0,6) · C(4,6) · D($\\max(6,6)=6$, 9) · E(9,11) · F(9,14) · G(11,13) · H($\\max(13,14)=14$, 16).\n' +
          '• **Trường hợp $n=7$:** A(0,4) · B(0,7) · C(4,6) · D($\\max(7,6)=7$, 10) · E(10,12) · F(10,15) · G(12,14) · H($\\max(14,15)=15$, 17).',
      },
      {
        stepTitle: 'Lượt đi ngược (Backward Pass) tính LF và LS',
        points: 3.0,
        content:
          'Áp dụng $LF_{\\text{cuối}} = EF_{\\text{cuối}}$, $LS = LF - t$, và tại nút phân tách lấy **MIN**:\n' +
          '• **Trường hợp $n=6$ ($T=16$):** H(14,16) · G(12,14) · F(9,14) · E(10,12) · D($\\min(10,9)=9$, 6) · C(4,6) · B(0,6) · A(0,4).\n' +
          '• **Trường hợp $n=7$ ($T=17$):** H(15,17) · G(13,15) · F(10,15) · E(11,13) · D($\\min(11,10)=10$, 7) · C(5,7) · B(0,7) · A(1,5).',
      },
      {
        stepTitle: 'Tính thời gian dự trữ TF = LS − ES',
        points: 2.0,
        content:
          '• **$n=6$:** $TF_E = 1$, $TF_G = 1$; các công tác A, B, C, D, F, H đều có $TF = 0$.\n' +
          '• **$n=7$:** $TF_A = 1$, $TF_C = 1$, $TF_E = 1$, $TF_G = 1$; chỉ B, D, F, H có $TF = 0$.',
      },
      {
        stepTitle: 'Kết luận đường găng & tổng thời gian',
        points: 2.0,
        content:
          'Đường găng đi qua các công tác $TF = 0$ nối liền từ đầu đến cuối:\n' +
          '• **$n=6$:** **2 đường găng** là A–C–D–F–H và B–D–F–H; $T_E = 16$ ngày.\n' +
          '• **$n=7$:** **1 đường găng** là B–D–F–H; $T_E = 17$ ngày.',
      },
    ],
    finalAnswer:
      'n=6: T=16 ngày, đường găng ACDFH & BDFH, TF(G)=1. n=7: T=17 ngày, đường găng BDFH, TF(A)=1, TF(G)=1.',
    commonMistakes: [
      'Nhầm MAX thành MIN khi đi xuôi tại nút D hoặc H.',
      'Bỏ sót 1 trong 2 đường găng song song khi $n=6$.',
      'Quên kiểm tra kép $TF = LF - EF = LS - ES$.',
    ],
  },
  {
    id: 'essay-02-aon-lags',
    syllabusCode: 'TL-02',
    chapter: 'CH4',
    subtopic: 'AON với độ trễ (FS, SS, FF)',
    title: 'Bài giải mẫu tính lịch AON có mối quan hệ FS/SS/FF',
    frequency: 'Hay ra',
    roadmapDay: 1,
    problemStatement:
      'Phân tích chuỗi 4 công tác xây dựng (ngày): A (Đào móng, 6 ngày), B (Đổ bê tông, 4 ngày, **SS=4** sau A), C (Bảo dưỡng, 6 ngày, **FS=0** sau B), D (Hoàn thiện, 4 ngày, **FF=5** sau A). Hãy xác định ES, EF của từng công tác và thời gian hoàn thành dự án.',
    figureIds: ['fig_ch4_fs_relation'],
    steps: [
      {
        stepTitle: 'Xác định ES/EF công tác khởi đầu A',
        points: 1.5,
        content: '$ES_A = 0$, $EF_A = 0 + 6 = 6$ ngày.',
      },
      {
        stepTitle: 'Áp dụng quan hệ SS=4 cho công tác B',
        points: 2.5,
        content:
          'Quan hệ Start-to-Start ($SS=4$) nghĩa là B chỉ bắt đầu sau khi A đã bắt đầu 4 ngày:\n' +
          '$ES_B = ES_A + 4 = 0 + 4 = 4$ ngày · $EF_B = 4 + 4 = 8$ ngày.',
      },
      {
        stepTitle: 'Áp dụng quan hệ FS=0 cho công tác C',
        points: 2.5,
        content:
          'C bắt đầu ngay khi B kết thúc: $ES_C = EF_B = 8$ ngày · $EF_C = 8 + 6 = 14$ ngày.',
      },
      {
        stepTitle: 'Áp dụng quan hệ FF=5 cho công tác D & kết luận',
        points: 3.5,
        content:
          'Quan hệ Finish-to-Finish ($FF=5$) ràng buộc thời điểm **kết thúc** của D:\n' +
          '$EF_D = EF_A + 5 = 6 + 5 = 11$ ngày $\\Rightarrow ES_D = EF_D - t_D = 11 - 4 = 7$ ngày.\n' +
          'Tổng thời gian dự án: $T_E = \\max(EF_C, EF_D) = \\max(14, 11) = 14$ ngày.',
      },
    ],
    finalAnswer: 'A(0,6) · B(4,8) · C(8,14) · D(7,11) · Tổng thời gian hoàn thành = 14 ngày.',
    commonMistakes: [
      'Nhầm quan hệ SS thành lấy $EF_A + 4$ thay vì $ES_A + 4$.',
      'Với FF, quên trừ lại thời lượng $t_D$ để suy ra $ES_D$.',
    ],
  },
  {
    id: 'essay-03-pert-hk211',
    syllabusCode: 'TL-03',
    chapter: 'CH5',
    subtopic: 'PERT Thuận & Ngược',
    title: 'Bài giải mẫu PERT đầy đủ: cả bài toán thuận P(T≤D) và ngược (Đề HK211)',
    frequency: 'Rất hay ra',
    roadmapDay: 2,
    problemStatement:
      'Dự án thiết kế kệ bếp (đơn vị: ngày): A(8,10,12), B(1,2,3), C(1,3,5 sau B), D(2,6,10 sau A), E(5,6,7 sau D), F(7,10,13 sau A & C). Hãy: (a) tìm $t_e, \\sigma^2$, đường găng và $T_E$; (b) tính xác suất hoàn thành trong 21 ngày; (c) xác định thời gian cần cam kết để đạt xác suất 70% và 90%.',
    figureIds: ['fig_ch5_pert_formulas'],
    steps: [
      {
        stepTitle: 'Tính thời gian kỳ vọng t_e và phương sai từng công tác',
        points: 3.0,
        content:
          'Dùng $t_e = (a+4m+b)/6$ và $\\sigma_i^2 = ((b-a)/6)^2$:\n' +
          '• A: $t_e=10, \\sigma^2=4/9\\approx 0.444$\n' +
          '• B: $t_e=2, \\sigma^2=1/9\\approx 0.111$\n' +
          '• C: $t_e=3, \\sigma^2=4/9\\approx 0.444$\n' +
          '• D: $t_e=6, \\sigma^2=16/9\\approx 1.778$\n' +
          '• E: $t_e=6, \\sigma^2=1/9\\approx 0.111$\n' +
          '• F: $t_e=10, \\sigma^2=1.000$.',
      },
      {
        stepTitle: 'Tìm đường găng, T_E và phương sai dự án',
        points: 2.5,
        content:
          'Các đường: **A–D–E = 10+6+6 = 22 ngày (Găng)**; A–F = 20; B–C–F = 15.\n' +
          'Chỉ cộng phương sai trên đường găng:\n' +
          '$\\sigma_{DA}^2 = \\sigma_A^2 + \\sigma_D^2 + \\sigma_E^2 = \\frac{4+16+1}{9} = \\frac{21}{9} \\approx 2.333 \\Rightarrow \\sigma_{DA} = \\sqrt{2.333} \\approx 1.5275$ ngày.',
      },
      {
        stepTitle: 'Bài toán thuận: tính P(T ≤ 21 ngày)',
        points: 2.0,
        content:
          '$Z = \\frac{D - T_E}{\\sigma_{DA}} = \\frac{21 - 22}{1.5275} = -0.6547$.\n' +
          'Tra bảng phân phối chuẩn: $P(Z \\le -0.65) \\approx 25.63\\% \\approx 26\\%$.',
      },
      {
        stepTitle: 'Bài toán ngược: tìm D ứng với P = 70% và P = 90%',
        points: 2.5,
        content:
          'Dùng $D = T_E + Z \\cdot \\sigma_{DA}$:\n' +
          '• $P = 70\\% \\Rightarrow Z_{0.70} = 0.5244 \\Rightarrow D = 22 + 0.5244 \\times 1.5275 = 22.80 \\approx$ **23 ngày**.\n' +
          '• $P = 90\\% \\Rightarrow Z_{0.90} = 1.2816 \\Rightarrow D = 22 + 1.2816 \\times 1.5275 = 23.96 \\approx$ **24 ngày**.',
      },
    ],
    finalAnswer: 'T_E = 22 ngày (CP: A–D–E); σ² = 2.33; P(T≤21) ≈ 25.6%; D(70%) ≈ 23 ngày; D(90%) ≈ 24 ngày.',
    commonMistakes: [
      'Cộng nhầm phương sai của tất cả 6 công tác thay vì chỉ A, D, E.',
      'Quên khai căn $\\sigma_{DA}^2$ trước khi chia trong công thức $Z$.',
      'Làm tròn xuống ở bài toán ngược làm xác suất thực tế tụt dưới mức cam kết.',
    ],
  },
  {
    id: 'essay-04-risk-fmea',
    syllabusCode: 'TL-04',
    chapter: 'CH5',
    subtopic: 'Quản lý rủi ro & FMEA',
    title: 'Phân tích & xếp hạng rủi ro bằng FMEA kết hợp Kế hoạch phản ứng',
    frequency: 'Hay ra',
    roadmapDay: 2,
    problemStatement:
      'Một dự án phần mềm ghi nhận 3 rủi ro sau (thang điểm 1–5): R1 — Lỗi tích hợp cổng thanh toán ($I=5, P=4, D=4$); R2 — Mất điện cục bộ văn phòng ($I=2, P=2, D=1$); R3 — Chậm giao máy chủ từ nhà cung cấp ($I=4, P=3, D=3$). Hãy tính Risk Value theo FMEA, xếp hạng ưu tiên và đề xuất chiến lược phản ứng + kế hoạch dự phòng.',
    figureIds: ['fig_ch5_risk_matrix', 'fig_ch5_fmea'],
    steps: [
      {
        stepTitle: 'Tính chỉ số rủi ro FMEA cho từng sự kiện',
        points: 3.0,
        content:
          'Dùng $\\text{Risk Value} = I \\times P \\times D$:\n' +
          '• **R1:** $5 \\times 4 \\times 4 = 80$ (cao nhất — vùng đỏ).\n' +
          '• **R3:** $4 \\times 3 \\times 3 = 36$ (mức trung bình cao).\n' +
          '• **R2:** $2 \\times 2 \\times 1 = 4$ (thấp — vùng xanh).',
      },
      {
        stepTitle: 'Xếp hạng ưu tiên theo Risk Value',
        points: 1.5,
        content: 'Thứ tự ưu tiên xử lý: **R1 (80) > R3 (36) > R2 (4)**.',
      },
      {
        stepTitle: 'Đề xuất chiến lược phản ứng phù hợp',
        points: 3.0,
        content:
          '• **R1 (80):** **Giảm thiểu (Mitigate)** — kiểm thử tích hợp sớm ở môi trường sandbox và thuê kiểm tra bảo mật độc lập.\n' +
          '• **R3 (36):** **Chuyển giao (Transfer)** — ký hợp đồng ràng buộc tiến độ phạt trễ/bảo hiểm, đồng thời chuẩn bị nhà cung cấp dự phòng.\n' +
          '• **R2 (4):** **Chấp nhận (Accept/Retain)** — rủi ro hiếm và thiệt hại nhỏ, chi phí lắp máy phát dự phòng riêng quá tốn kém.',
      },
      {
        stepTitle: 'Lập kế hoạch dự phòng (4 câu hỏi + trigger) cho R1',
        points: 2.5,
        content:
          '• **Trigger kích hoạt:** phát hiện ≥ 2 lỗi nghiêm trọng trong vòng UAT trước ngày go-live 7 ngày.\n' +
          '• **What:** chuyển sang cổng thanh toán dự phòng.\n' +
          '• **Who:** Trưởng nhóm Backend & QA.\n' +
          '• **When/Where:** triển khai ngay trong 48 giờ trên môi trường staging trước khi cắt chuyển production.',
      },
    ],
    finalAnswer: 'Risk Value: R1 = 80 (ưu tiên 1, Giảm thiểu), R3 = 36 (ưu tiên 2, Chuyển giao), R2 = 4 (ưu tiên 3, Chấp nhận).',
    commonMistakes: [
      'Nhầm điểm Detection (D) thấp nghĩa là khó phát hiện (đúng: **càng khó phát hiện thì điểm D càng cao**).',
      'Xây dựng kế hoạch dự phòng nhưng không ghi rõ **trigger kích hoạt** bằng văn bản.',
    ],
  },
  {
    id: 'essay-05-crash-hk211',
    syllabusCode: 'TL-05',
    chapter: 'CH6',
    subtopic: 'Crashing & CP gián tiếp tối ưu',
    title: 'Bài giải mẫu Crashing có Chi phí gián tiếp — Dự án Greendale (Đề HK211)',
    frequency: 'Rất hay ra',
    roadmapDay: 2,
    problemStatement:
      'Dự án Greendale (HK211): A(3→3, 3000→3000), B(3→2, 2000→2700, sau A), C(4→2, 1500→2500, sau A), D(5→4, 2500→3500, sau B,C), E(4→2, 1000→1200), F(4→2, 3000→3800, sau E), G(6→4, 6000→6800, sau D,F). Biết chi phí gián tiếp là **10,000 USD cho 10 ngày + 700 USD cho mỗi ngày thêm**. Tìm lịch trình rút ngắn từng ngày và điểm tối ưu chi phí–thời gian.',
    steps: [
      {
        stepTitle: 'Tính độ dốc, CP trực tiếp chuẩn & đường găng ban đầu',
        points: 2.5,
        content:
          '• Độ dốc (USD/ngày): A(không rút được), B(700, max 1), C(500, max 2), D(1,000, max 1), E(100, max 2), F(400, max 2), G(400, max 2).\n' +
          '• $DC_{\\text{chuẩn}} = 19{,}000$ USD.\n' +
          '• Nhánh: **A–C–D–G = 18 ngày (Găng)**, A–B–D–G = 17 ngày, E–F–G = 14 ngày.',
      },
      {
        stepTitle: 'Thực hiện rút ngắn từng bước từ 18 ngày xuống 13 ngày',
        points: 3.5,
        content:
          '• **18 → 17 ngày:** rút **G** 1 ngày (+400) ⇒ DC = 19,400 USD.\n' +
          '• **17 → 16 ngày:** rút **G** thêm 1 ngày (+400, G hết hạn) ⇒ DC = 19,800 USD.\n' +
          '• **16 → 15 ngày:** rút **C** 1 ngày (+500) ⇒ DC = 20,300 USD. Lúc này xuất hiện **2 đường găng song song**: A–C–D–G (15) và A–B–D–G (15).\n' +
          '• **15 → 14 ngày:** so sánh D chung (1,000) vs B+C (700+500 = 1,200) ⇒ rút **D** 1 ngày (+1,000) ⇒ DC = 21,300 USD.\n' +
          '• **14 → 13 ngày:** D hết hạn ⇒ rút **B + C** cùng 1 ngày (+1,200) ⇒ DC = 22,500 USD (chạm giới hạn rút tối đa).',
      },
      {
        stepTitle: 'Lập bảng Tổng chi phí = Trực tiếp + Gián tiếp',
        points: 2.5,
        content:
          'Dùng $IC(T) = 10{,}000 + 700(T - 10)$:\n' +
          '• $T=18$: $19{,}000 + 15{,}600 = 34{,}600$ USD\n' +
          '• $T=17$: $19{,}400 + 14{,}900 = 34{,}300$ USD\n' +
          '• $T=16$: $19{,}800 + 14{,}200 = 34{,}000$ USD\n' +
          '• **$T=15$**: $20{,}300 + 13{,}500 =$ **33,800 USD**\n' +
          '• $T=14$: $21{,}300 + 12{,}800 = 34{,}100$ USD\n' +
          '• $T=13$: $22{,}500 + 12{,}100 = 34{,}600$ USD.',
      },
      {
        stepTitle: 'Kết luận điểm tối ưu chi phí–thời gian',
        points: 1.5,
        content:
          'Tại $T = 15$ ngày, tổng chi phí đạt cực tiểu **33,800 USD** (vì sang ngày 14 chi phí rút biên 1,000 > chi phí gián tiếp 700 USD/ngày).',
      },
    ],
    finalAnswer: 'Thời gian tối ưu = 15 ngày (rút G 2 ngày, C 1 ngày); Tổng chi phí tối thiểu = 33,800 USD.',
    commonMistakes: [
      'Chọn rút công tác E (100 USD/ngày) ở bước đầu dù E không nằm trên đường găng.',
      'Quên rút song song ở bước 14 ngày hoặc cộng thiếu 10,000 USD cố định vào chi phí gián tiếp.',
    ],
  },
  {
    id: 'essay-06-crash-parallel',
    syllabusCode: 'TL-06',
    chapter: 'CH6',
    subtopic: 'Crashing khi có 2 đường găng từ đầu',
    title: 'Bài giải mẫu Crashing có 2 đường găng song song (Đề HK203 & VD 4.5)',
    frequency: 'Hay ra',
    roadmapDay: 2,
    problemStatement:
      'Giải bài toán Crashing HK203 ($N=1$): A(4→3, 1010→1190), B(3→1, 1200→1300, sau A), C(5→3, 2000→2400, sau A), D(2→2, 600→600, sau B), E(6→5, 700→780, sau C,D). Tìm phương án giảm xuống 14 tuần và phương án rút ngắn tối đa.',
    steps: [
      {
        stepTitle: 'Tính độ dốc và liệt kê tất cả đường từ đầu đến cuối',
        points: 2.5,
        content:
          '• Độ dốc (USD/tuần): A = 180 (max 1), B = 50 (max 2), C = 200 (max 2), D = không rút được, E = 80 (max 1).\n' +
          '• $DC_{\\text{chuẩn}} = 1{,}010 + 1{,}200 + 2{,}000 + 600 + 700 = 5{,}510$ USD.\n' +
          '• Có **2 đường găng song song**: A–C–E = 15 tuần và A–B–D–E = 15 tuần.',
      },
      {
        stepTitle: 'Giảm từ 15 tuần xuống 14 tuần',
        points: 3.0,
        content:
          'So sánh các phương án cùng cắt cả 2 đường:\n' +
          '• Rút chung **E**: 80 USD/tuần (rẻ nhất!)\n' +
          '• Rút chung **A**: 180 USD/tuần\n' +
          '• Rút cặp **B + C**: $50 + 200 = 250$ USD/tuần.\n' +
          '⇒ Chọn **rút E 1 tuần**. Tổng chi phí = $5{,}510 + 80 =$ **5,590 USD**.',
      },
      {
        stepTitle: 'Tiếp tục rút đến thời gian ngắn nhất có thể',
        points: 3.0,
        content:
          '• **14 → 13 tuần:** E hết hạn ⇒ rút **A** 1 tuần (+180 USD, rẻ hơn B+C=250) ⇒ DC = 5,770 USD.\n' +
          '• **13 → 11 tuần:** A hết hạn ⇒ rút đồng thời **B + C** 2 tuần ($2 \\times 250 = +500$ USD) ⇒ DC = 6,270 USD.',
      },
      {
        stepTitle: 'Kiểm tra giới hạn cuối & kết luận',
        points: 1.5,
        content:
          'Sau khi rút E(1), A(1), B(2), C(2): cả A–C–E và A–B–D–E đều bằng **11 tuần** và hết khả năng rút tiếp.',
      },
    ],
    finalAnswer: 'D = 14 tuần: rút E 1 tuần (5,590 USD). Rút tối đa: 11 tuần (6,270 USD).',
    commonMistakes: [
      'Chọn rút B (50 USD/tuần) một mình mà quên rằng nhánh A–C–E vẫn dài 15 tuần.',
      'Tính sai chi phí bình thường của A khi thay tham số $N$.',
    ],
  },
  {
    id: 'essay-07-resource-leveling',
    syllabusCode: 'TL-07',
    chapter: 'CH6',
    subtopic: 'Điều hòa nguồn lực',
    title: 'Bài giải mẫu Biểu đồ phụ tải & Điều hòa nguồn lực (Slide Ch.6 A–G)',
    frequency: 'Hay ra',
    roadmapDay: 2,
    problemStatement:
      'Cho dự án gồm 7 công tác (tuần, công lao động/tuần): A(5t, 8c), B(3t, 4c), C(8t, 3c, sau A), D(7t, 2c, sau A,B), E(7t, 5c), F(4t, 9c, sau C,D,E), G(5t, 7c, sau F). Hãy: (a) tìm đường găng và T; (b) xác định đỉnh phụ tải trước & sau điều hòa (giữ nguyên T=22); (c) nêu kết quả khi trần nguồn lực là 11, 10, 9 công/tuần.',
    figureIds: ['fig_ch6_hist_before', 'fig_ch6_hist_after', 'fig_ch6_rc_10'],
    steps: [
      {
        stepTitle: 'Xác định lịch sớm & đường găng',
        points: 2.5,
        content:
          '• **Đường găng:** A–C–F–G = $5+8+4+5 =$ **22 tuần**.\n' +
          '• Khoảng dự trữ: $TF_B = 3$ (chạy được trong [0,6]), $TF_D = 1$ (chạy trong [5,13]), $TF_E = 6$ (chạy trong [0,13]).',
      },
      {
        stepTitle: 'Vẽ biểu đồ phụ tải TRƯỚC khi điều hòa',
        points: 2.5,
        content:
          'Cộng công lao động từng tuần khi triển khai sớm:\n' +
          '• Tuần 1–3: A(8)+B(4)+E(5) = **17 công/tuần (đỉnh ban đầu)**\n' +
          '• Tuần 4–5: A(8)+E(5) = 13\n' +
          '• Tuần 6–7: C(3)+D(2)+E(5) = 10\n' +
          '• Tuần 8–12: C(3)+D(2) = 5 · Tuần 13: C(3) = 3 · Tuần 14–17: F(9) = 9 · Tuần 18–22: G(7) = 7.',
      },
      {
        stepTitle: 'Điều hòa giữ nguyên T = 22 tuần',
        points: 2.5,
        content:
          'Dịch chuyển E (bắt đầu từ tuần 6 thay vì tuần 0, dùng hết dự trữ 6 tuần) và dịch B sang tuần 4–6:\n' +
          '• Đỉnh mới giảm từ **17** xuống còn **12 công/tuần** (ở tuần 4–5: A(8)+B(4)=12) mà **không kéo dài dự án** ($T = 22$ tuần).',
      },
      {
        stepTitle: 'Giới hạn nguồn lực (Resource-constrained)',
        points: 2.5,
        content:
          'Theo kết quả bài mẫu Slide Ch.6 (tr.6):\n' +
          '• Trần **11 công/tuần** ⇒ dự án kéo dài lên **24 tuần**.\n' +
          '• Trần **10 công/tuần** ⇒ dự án kéo dài lên **24 tuần**.\n' +
          '• Trần **9 công/tuần** ⇒ dự án kéo dài lên **29 tuần**.',
      },
    ],
    finalAnswer: 'Đường găng A–C–F–G (22 tuần). Đỉnh trước = 17, sau điều hòa = 12. Trần 11→24t, 10→24t, 9→29t.',
    commonMistakes: [
      'Dịch chuyển công tác vượt quá giới hạn dự trữ $TF$ khi đề yêu cầu giữ nguyên $T=22$.',
      'Cộng nhầm tổng công lao động trước và sau điều hòa (tổng diện tích phải luôn bảo toàn).',
    ],
  },
  {
    id: 'essay-08-evm-hk202',
    syllabusCode: 'TL-08',
    chapter: 'CH7',
    subtopic: 'EVM theo từng công tác',
    title: 'Bài giải mẫu EVM Dự án Alpha — Đề chính thức HK202 (N=4)',
    frequency: 'Rất hay ra',
    roadmapDay: 3,
    problemStatement:
      'Dự án Alpha (HK202, chọn $N=4 \\Rightarrow PV_A = 440$ USD) tại thời điểm kiểm tra **tuần 4**: A(3t, - , BAC=440, AC=450, 100%); B(2t, - , BAC=240, AC=250, 100%); C(7t, - , BAC=700, AC=700, 75%); D(2t, sau C, BAC=400, AC=0, 0%); E(3t, sau A, BAC=600, AC=0, 0%); F(4t, - , BAC=1000, AC=1000, 80%). Tính CV(A), SV(C), CV & SV toàn dự án, ETC, EACf và nhận xét.',
    steps: [
      {
        stepTitle: 'Tính chỉ số riêng cho công tác A và công tác C',
        points: 2.5,
        content:
          '• **Công tác A:** $EV_A = 440 \\times 100\\% = 440$. $CV_A = 440 - 450 = -10$ USD ($<0 \\Rightarrow$ **vượt chi phí**).\n' +
          '• **Công tác C (dài 7 tuần):** tại tuần 4 kế hoạch xong $4/7$, nên $PV_C = 700 \\times 4/7 = 400$. Thực tế $EV_C = 700 \\times 75\\% = 525$. $SV_C = 525 - 400 = +125$ USD ($>0 \\Rightarrow$ **vượt tiến độ**).',
      },
      {
        stepTitle: 'Tổng hợp PV, AC, EV toàn dự án tại tuần 4',
        points: 3.0,
        content:
          'Chú ý **công tác E** bắt đầu sau A (sau tuần 3), nên đến tuần 4 kế hoạch của E phải xong $1/3$:\n' +
          '• $BAC = 440+240+700+400+600+1{,}000 = 3{,}380$ USD.\n' +
          '• $PV = 440 + 240 + 400 + 0 + 200 + 1{,}000 = 2{,}280$ USD.\n' +
          '• $EV = 440 + 240 + 525 + 0 + 0 + 800 = 2{,}005$ USD.\n' +
          '• $AC = 450 + 250 + 700 + 0 + 0 + 1{,}000 = 2{,}400$ USD.',
      },
      {
        stepTitle: 'Tính CV, SV toàn dự án & nhận xét',
        points: 2.0,
        content:
          '• $CV = EV - AC = 2{,}005 - 2{,}400 = -395$ USD $\\Rightarrow$ **Vượt chi phí**.\n' +
          '• $SV = EV - PV = 2{,}005 - 2{,}280 = -275$ USD $\\Rightarrow$ **Trễ tiến độ**.',
      },
      {
        stepTitle: 'Dự báo chi phí còn lại ETC & tổng EACf',
        points: 2.5,
        content:
          '• $CPI = EV/AC = 2{,}005/2{,}400 \\approx 0.8354$.\n' +
          '• $ETC = (BAC - EV)/CPI = (3{,}380 - 2{,}005)/0.8354 = 1{,}645.89$ USD.\n' +
          '• $EAC_f = AC + ETC = 2{,}400 + 1{,}645.89 = 4{,}045.89$ USD (khớp chính xác 100% đáp án khoa HK202!).',
      },
    ],
    finalAnswer: 'CV(A) = −10 USD; SV(C) = +125 USD; Toàn DA: CV = −395 (vượt CP), SV = −275 (trễ TĐ); ETC = 1,645.89 USD; EAC = 4,045.89 USD.',
    commonMistakes: [
      'Bỏ quên phần kế hoạch tuần 4 của công tác E ($600 \\times 1/3 = 200$ USD) do không kiểm tra quan hệ "E sau A".',
      'Dùng `EV` trừ `PV` khi tính `CV` (đúng phải là `EV − AC`).',
    ],
  },
  {
    id: 'essay-09-evm-hk211',
    syllabusCode: 'TL-09',
    chapter: 'CH7',
    subtopic: 'EVM bảng tích lũy & Đường cong S',
    title: 'Bài giải mẫu EVM tích lũy 8 tuần (Đề HK211) & đọc đường cong chữ S',
    frequency: 'Rất hay ra',
    roadmapDay: 3,
    problemStatement:
      'Số liệu **tích lũy** (đề HK211): Tuần 1–8 có PV = [1000, 3000, 5000, 7000, 13000, 17000, 19000, 20000]. Bốn tuần đầu có AC = [1000, 2000, 5000, 9000] và EV = [1000, 2500, 6000, 7000]. Tính đầy đủ SV, CV, SPI, CPI, ETC, EAC, VAC, PCIB tại cuối tuần 3 và cuối tuần 4, đồng thời đánh giá tiến triển dự án.',
    figureIds: ['fig_ch7_evm_scurve'],
    steps: [
      {
        stepTitle: 'Xác định BAC từ dòng kế hoạch cuối cùng',
        points: 1.0,
        content: 'Do bảng ghi số liệu **tích lũy**, $BAC = PV_{\\text{tuần 8}} = 20{,}000$.',
      },
      {
        stepTitle: 'Đánh giá tại cuối tuần 3',
        points: 3.5,
        content:
          '$PV_3 = 5{,}000, AC_3 = 5{,}000, EV_3 = 6{,}000$:\n' +
          '• $SV_3 = +1{,}000$, $CV_3 = +1{,}000$\n' +
          '• $SPI_3 = 6{,}000/5{,}000 = 1.200$, $CPI_3 = 6{,}000/5{,}000 = 1.200$\n' +
          '• $ETC_3 = (20{,}000 - 6{,}000)/1.2 = 11{,}666.67 \\approx 11{,}667$\n' +
          '• $EAC_3 = 5{,}000 + 11{,}666.67 = 16{,}666.67$.\n' +
          '⇒ Cuối tuần 3: **Vượt tiến độ & Dưới chi phí (rất tốt)**.',
      },
      {
        stepTitle: 'Đánh giá tại cuối tuần 4',
        points: 3.5,
        content:
          '$PV_4 = 7{,}000, AC_4 = 9{,}000, EV_4 = 7{,}000$:\n' +
          '• $SV_4 = 0$, $CV_4 = -2{,}000$\n' +
          '• $SPI_4 = 1.000$, $CPI_4 = 7{,}000/9{,}000 \\approx 0.778$\n' +
          '• $EAC_4 = 20{,}000 / (7/9) = 25{,}714.29 \\approx 25{,}714$\n' +
          '• $VAC_4 = 20{,}000 - 25{,}714.29 = -5{,}714.29$; $PCIB_4 = 7{,}000/20{,}000 = 35\\%$.',
      },
      {
        stepTitle: 'Nhận xét xu hướng cảnh báo',
        points: 2.0,
        content:
          'Từ tuần 3 sang tuần 4, dự án **suy giảm mạnh hiệu quả chi phí** ($CPI: 1.20 \\to 0.778$). Dù tiến độ vẫn giữ đúng kế hoạch ($SPI = 1.00$), chi phí đang vượt ngân sách và nếu không can thiệp, khi kết thúc sẽ vượt 5,714 so với BAC.',
      },
    ],
    finalAnswer: 'Tuần 3: SPI=CPI=1.20, ETC=11,667. Tuần 4: SPI=1.00, CPI=0.778, EAC=25,714, vượt CP nhưng đúng tiến độ.',
    commonMistakes: [
      'Cộng dồn thêm các tuần trước khi đề đã ghi sẵn bảng **tích lũy**.',
      'Lấy `PV4` thay vì `PV8` làm giá trị `BAC`.',
    ],
  },
  {
    id: 'essay-10-closure-audit',
    syllabusCode: 'TL-10',
    chapter: 'CH8',
    subtopic: 'Kết thúc dự án, Kiểm toán & Thẩm định',
    title: 'Khung trình bày tự luận lý thuyết: Quy trình kết thúc, Kiểm toán & Thẩm định sau DA',
    frequency: 'Hay ra',
    roadmapDay: 3,
    problemStatement:
      'Một dự án xây dựng hệ thống tự động hóa vừa hoàn thành 95% khối lượng nhưng có nguy cơ bị kéo dài ở giai đoạn đóng. Hãy trình bày: (a) 4 vấn đề cốt lõi cần quản lý khi kết thúc; (b) 5 công việc thực thi kế hoạch kết thúc; (c) phân biệt Kiểm toán sau dự án và Thẩm định sau dự án.',
    figureIds: ['fig_ch8_closure_issues', 'fig_ch8_closure_tasks'],
    steps: [
      {
        stepTitle: 'Nhận diện 4 vấn đề cốt lõi khi kết thúc',
        points: 3.0,
        content:
          '1. **Con người (Nhân sự):** lo lắng công việc tương lai, giảm động lực; không so sánh hiệu suất cá nhân lẫn nhau.\n' +
          '2. **Truyền thông:** thông báo kế hoạch đóng sớm, duy trì họp mở rộng 2 chiều với khách hàng và họp riêng với nhóm.\n' +
          '3. **Thông tin:** lưu trữ hồ sơ, kiểm soát thay đổi (Who/What/Why), hoàn tất checklist 8 mục.\n' +
          '4. **Quyền lực:** chuyển giao trang trọng từ PM sang đơn vị vận hành.',
      },
      {
        stepTitle: 'Trình bày 5 công việc chính khi áp dụng kế hoạch kết thúc',
        points: 3.5,
        content:
          '1. Nghiệm thu — đảm bảo khách hàng chấp nhận sản phẩm.\n' +
          '2. Khóa/giải phóng nguồn lực để chuyển sang dự án khác.\n' +
          '3. Tái phân công các thành viên dự án.\n' +
          '4. Đóng các tài khoản và thanh toán đầy đủ hóa đơn.\n' +
          '5. Đánh giá đội dự án, thành viên, PM và tổ chức lễ tổng kết, khen thưởng.',
      },
      {
        stepTitle: 'So sánh Kiểm toán sau dự án vs Thẩm định sau dự án',
        points: 3.5,
        content:
          '• **Kiểm toán sau DA (Audit):** do khách hàng & tổ dự án thực hiện; xem xét mức độ hoàn thành, chi phí, kỹ thuật quản lý; **không phải báo cáo kế toán chi phí**; làm cơ sở pháp lý & ước lượng cho dự án tương lai.\n' +
          '• **Thẩm định sau DA (Appraisal):** do khách hàng hoặc bên thứ 3 độc lập thực hiện; khảo sát từ lúc hình thành ý tưởng cho đến **2–3 năm sau khi kết thúc**.',
      },
    ],
    finalAnswer: '4 vấn đề (Con người – Truyền thông – Thông tin – Quyền lực) · 5 việc đóng chuẩn · Phân biệt rõ Audit vs Appraisal.',
    commonMistakes: [
      'Nhầm lẫn Kiểm toán sau dự án là báo cáo kế toán thu chi.',
      'Đưa hoạt động vận hành & bảo trì vào danh sách việc của giai đoạn kết thúc dự án.',
    ],
  },
];
