import type { ExamAnalyticsSummary, FrequencyStatItem } from '../types';

export const EXAM_ANALYTICS: ExamAnalyticsSummary = {
  totalExams: 3,
  semesterRange: 'HK202 – HK211',
  totalParts: 11,
  totalMcqs: 61,
  totalProblems: 9,
  keptFromDrive: [
    'Đề thi cuối kỳ chính thức: HK202 (IM1025 + Đáp án gốc), HK203 (qlda_final203), HK211 (IM2011 + giải).',
    'Đề cương chính thức IM1025 (xác định thời gian thi cuối kỳ 70 phút, cấu trúc L.O.1 + L.O.3).',
    'Slide bài giảng Ch.4, Ch.5, Ch.6, Ch.7, Ch.8 (khớp hoàn toàn phạm vi cuối kỳ).',
    'File ôn tập cuối kỳ 222 (Lương Hùng Cường) & Note cuối kỳ HCMUT (chỉ giữ phần Ch.4–Ch.8 + EVM).',
    'Bài tập thực hành đúng phạm vi: Ex_Topic4_PME (AON), Ex_PERT (PERT thuận/ngược).',
  ],
  excludedFromDrive: [
    {
      item: 'ÔN-TẬP-GK, qlda_mid211, qlda_mid212, QLDA_mid203',
      reason: 'Đề & tài liệu Giữa kỳ — nội dung Ch.1–Ch.3 không phải trọng tâm tính toán cuối kỳ.',
    },
    {
      item: 'Quiz C2 (pt1, pt2, pt4, pt5), Bài tập Quiz C2b, Multi-Criteria Selection',
      reason: 'Bài toán chọn dự án bằng NPV/IRR/Payback/ROI/đa tiêu chí thuộc phạm vi Giữa kỳ.',
    },
    {
      item: 'Quiz Cấu trúc tổ chức, Quiz 1_VIDEO, Quiz 1 Attempt review',
      reason: 'Nội dung kiểm tra thường xuyên Ch.1–Ch.3 đầu học kỳ.',
    },
    {
      item: 'Thư mục BTL / Báo cáo nhóm / Thuyết trình / MẪU BÁO CÁO.pptx',
      reason: 'Tài liệu Bài tập lớn (20%), không phục vụ trực tiếp cho bài thi cuối kỳ.',
    },
    {
      item: 'Vẽ tay sơ đồ mạng AOA phức tạp',
      reason: 'File ôn tập 222 xác nhận AOA đã giảm tải — chỉ giữ câu lý thuyết nhận diện công tác ảo/chờ.',
    },
  ],
  topMustKnowPillars: [
    {
      title: '1. PERT (tính t_e, σ², Z, P% & bài toán ngược D)',
      chapter: 'CH5',
      weightLabel: 'Xuất hiện 3/3 đề (100%)',
      description:
        'Dạng bài tập chắc chắn nhất trong đề cuối kỳ HCMUT. Bắt buộc thành thạo cả bài toán thuận ($D \\to Z \\to P\\%$) lẫn bài toán ngược ($P\\% \\to Z \\to D$) như HK211.',
      targetExamRefs: [
        { examId: 'hk211', shortCode: 'HK211', questionId: 'hk211-p2-pert', label: 'P2 · Q1–12' },
        { examId: 'hk203', shortCode: 'HK203', questionId: 'hk203-q26', label: 'Câu 26–27' },
        { examId: 'hk202', shortCode: 'HK202', questionId: 'hk202-bai3', label: 'Bài 3' },
      ],
    },
    {
      title: '2. EVM — Phương pháp giá trị làm ra (PV, AC, EV, CPI, SPI, ETC, EAC)',
      chapter: 'CH7',
      weightLabel: 'Xuất hiện 2/3 đề + File 222 gắn nhãn QUAN TRỌNG THI',
      description:
        'Xuất hiện ở 2 dạng: bảng **từng công tác** (HK202 Dự án Alpha) và bảng **tích lũy theo tuần** (HK211). Thuộc lòng dấu CV/SV và phân biệt CPI/SPI.',
      targetExamRefs: [
        { examId: 'hk211', shortCode: 'HK211', questionId: 'hk211-p2-evm', label: 'P2 · Q23–32' },
        { examId: 'hk202', shortCode: 'HK202', questionId: 'hk202-bai2', label: 'Bài 2' },
      ],
    },
    {
      title: '3. Rút ngắn tiến độ (Crashing) & Điểm tối ưu Chi phí–Thời gian',
      chapter: 'CH6',
      weightLabel: 'Xuất hiện 2/3 đề lớn + 3/3 phần LT',
      description:
        'Biết tính chi phí rút ngắn đơn vị, phát hiện **đường găng mới phát sinh**, rút đồng thời khi có ≥ 2 đường găng song song và cộng **chi phí gián tiếp** để tìm ngày tối ưu.',
      targetExamRefs: [
        { examId: 'hk211', shortCode: 'HK211', questionId: 'hk211-p2-crash', label: 'P2 · Q13–21' },
        { examId: 'hk203', shortCode: 'HK203', questionId: 'hk203-q28', label: 'Câu 28–29' },
      ],
    },
    {
      title: '4. Sơ đồ mạng AON / CPM (ES, EF, LS, LF, Dự trữ & Đường găng)',
      chapter: 'CH4',
      weightLabel: 'Nền tảng cho cả PERT, Crashing & Nguồn lực',
      description:
        'Dạng bài điền 12 ô AON (HK202 Bài 1 chiếm 30 điểm thang đề gốc). Chỉ cần sai 1 chỗ max/min ở nút hội tụ/phân tách là sai toàn bộ dây chuyền phía sau.',
      targetExamRefs: [
        { examId: 'hk202', shortCode: 'HK202', questionId: 'hk202-bai1', label: 'Bài 1' },
        { examId: 'hk211', shortCode: 'HK211', questionId: 'hk211-p2-pert', label: 'P2 · Q1–12' },
      ],
    },
    {
      title: '5. Lý thuyết L.O.1 lặp lại cao (SMART, WBS, Rủi ro, PP truyền thống, Kết thúc DA)',
      chapter: 'CH8',
      weightLabel: 'Xuất hiện 3/3 đề (~30–40% điểm)',
      description:
        'Các câu lý thuyết rất dễ ăn điểm nhanh: tiêu chuẩn SMART, công tác ảo/chờ, bảo hiểm = chuyển giao rủi ro, nhược điểm PP truyền thống, tâm lý kết thúc & kiểm toán vs thẩm định.',
      targetExamRefs: [
        { examId: 'hk211', shortCode: 'HK211', questionId: 'hk211-p1', label: 'P1 (16 câu)' },
        { examId: 'hk203', shortCode: 'HK203', questionId: 'hk203-p1', label: 'C1–25' },
        { examId: 'hk202', shortCode: 'HK202', questionId: 'hk202-p1', label: '20 câu TN' },
      ],
    },
  ],
  strategyNotes: [
    'Mỗi đề cuối kỳ đều có **1 phần lý thuyết nhanh (15 phút, 16–25 câu)** chiếm khoảng 30–40% tổng điểm — luyện kỹ ngân hàng 80 câu lý thuyết giúp chắc chắn ăn điểm phần này.',
    'Phần bài toán luôn xoay quanh **4 kỹ năng tính toán lõi**: AON/CPM, PERT (có cả bài toán ngược), Crashing (+ chi phí gián tiếp) và EVM (bảng từng công tác & bảng tích lũy).',
    'Khi tính PERT, **chỉ cộng phương sai của các công tác nằm trên đường găng**. Nếu có nhiều đường găng bằng nhau, thường xét đường có phương sai lớn hơn (an toàn hơn).',
    'Khi thi online hoặc có tham số $N$ (số cuối MSSV), luôn lập sẵn công thức trên nháp/Excel để không nhầm $4N0$ hay $10N0$.',
  ],
};

export const EXERCISE_FREQUENCY_STATS: FrequencyStatItem[] = [
  {
    id: 'stat-ex-pert',
    category: 'exercise',
    chapter: 'CH5',
    title: 'PERT: Thời gian kỳ vọng, Phương sai, Xác suất Z & Bài toán ngược D',
    appearances: 3,
    totalExams: 3,
    avgPointsLabel: '1.5 – 3.0đ / đề',
    priority: 'Cực kỳ hay ra',
    coreTakeaway:
      'Cả 3 đề chính thức đều ra PERT. Học thuộc $t_e = (a+4m+b)/6$, $\\sigma^2 = ((b-a)/6)^2$, $Z = (D - T_E)/\\sigma_{DA}$ và các mốc $Z_{70\\%} \\approx 0.524$, $Z_{90\\%} \\approx 1.282$.',
    examRefs: [
      { examId: 'hk211', shortCode: 'HK211', questionId: 'hk211-p2-pert', label: 'P2 Q1–12' },
      { examId: 'hk203', shortCode: 'HK203', questionId: 'hk203-q26', label: 'C26–27' },
      { examId: 'hk202', shortCode: 'HK202', questionId: 'hk202-bai3', label: 'Bài 3' },
    ],
  },
  {
    id: 'stat-ex-crash',
    category: 'exercise',
    chapter: 'CH6',
    title: 'Crashing (Rút ngắn tiến độ) & Điểm tối ưu chi phí gián tiếp',
    appearances: 2,
    totalExams: 3,
    avgPointsLabel: '2.1 – 3.0đ / đề',
    priority: 'Cực kỳ hay ra',
    coreTakeaway:
      'Chú ý luôn kiểm tra **tất cả các nhánh** sau mỗi bước rút ngắn. Khi có 2 đường găng song song phải rút chung công tác giao nhau hoặc rút tổ hợp 2 công tác rẻ nhất.',
    examRefs: [
      { examId: 'hk211', shortCode: 'HK211', questionId: 'hk211-p2-crash', label: 'P2 Q13–21' },
      { examId: 'hk203', shortCode: 'HK203', questionId: 'hk203-q28', label: 'C28–29' },
    ],
  },
  {
    id: 'stat-ex-evm',
    category: 'exercise',
    chapter: 'CH7',
    title: 'EVM (Earned Value Management): PV, AC, EV, CV, SV, CPI, SPI, ETC, EAC',
    appearances: 2,
    totalExams: 3,
    avgPointsLabel: '2.0 – 2.1đ / đề',
    priority: 'Cực kỳ hay ra',
    coreTakeaway:
      'Đọc kỹ đề là **bảng từng công tác tại tuần t** (phải tự nhân % kế hoạch để ra PV) hay **bảng tích lũy** (lấy trực tiếp dòng tuần t, BAC là dòng cuối).',
    examRefs: [
      { examId: 'hk211', shortCode: 'HK211', questionId: 'hk211-p2-evm', label: 'P2 Q23–32' },
      { examId: 'hk202', shortCode: 'HK202', questionId: 'hk202-bai2', label: 'Bài 2' },
    ],
  },
  {
    id: 'stat-ex-aon',
    category: 'exercise',
    chapter: 'CH4',
    title: 'Sơ đồ mạng AON / CPM: ES, EF, LS, LF, Dự trữ & Đường găng',
    appearances: 2,
    totalExams: 3,
    avgPointsLabel: '2.5 – 3.0đ / đề',
    priority: 'Cực kỳ hay ra',
    coreTakeaway:
      'Đi xuôi lấy **MAX**, đi ngược lấy **MIN**. Không thể làm đúng PERT hay Crashing nếu còn tính sai ES/EF/LS/LF.',
    examRefs: [
      { examId: 'hk202', shortCode: 'HK202', questionId: 'hk202-bai1', label: 'Bài 1' },
      { examId: 'hk211', shortCode: 'HK211', questionId: 'hk211-p2-pert', label: 'P2 Q1–12' },
    ],
  },
  {
    id: 'stat-ex-resource',
    category: 'exercise',
    chapter: 'CH6',
    title: 'Biểu đồ phụ tải & Điều hòa nguồn lực theo từng tuần',
    appearances: 1,
    totalExams: 3,
    avgPointsLabel: '2.0đ / đề',
    priority: 'Hay ra',
    coreTakeaway:
      'Lập lịch triển khai sớm trước, cộng tổng công lao động từng tuần để xác định đỉnh/đáy, sau đó dịch chuyển công tác không găng trong khoảng thời gian dự trữ.',
    examRefs: [
      { examId: 'hk202', shortCode: 'HK202', questionId: 'hk202-bai4', label: 'Bài 4' },
    ],
  },
];

export const THEORY_FREQUENCY_STATS: FrequencyStatItem[] = [
  {
    id: 'stat-th-crash-rule',
    category: 'theory',
    chapter: 'CH6',
    title: 'Nguyên tắc rút ngắn tiến độ, chi phí gián tiếp & mục đích cân bằng NL',
    appearances: 3,
    totalExams: 3,
    avgPointsLabel: '1–3 câu LT / đề',
    priority: 'Cực kỳ hay ra',
    coreTakeaway:
      'Rút công tác **trên đường găng có CP rút ngắn đơn vị nhỏ nhất**; kéo dài thì ưu tiên **không găng có CP kéo dài lớn nhất**; biểu đồ thời gian–chi phí cho thấy cả CP trực tiếp & gián tiếp.',
    examRefs: [
      { examId: 'hk211', shortCode: 'HK211', questionId: 'hk211-p1', label: 'C6, C7, C12' },
      { examId: 'hk203', shortCode: 'HK203', questionId: 'hk203-p1', label: 'C7, C9, C21, C23' },
      { examId: 'hk202', shortCode: 'HK202', questionId: 'hk202-p1', label: 'C2, C3' },
    ],
  },
  {
    id: 'stat-th-evm',
    category: 'theory',
    chapter: 'CH7',
    title: 'Nhược điểm PP truyền thống & diễn giải chỉ số EVM (SPI, CPI, CV, BCWS)',
    appearances: 3,
    totalExams: 3,
    avgPointsLabel: '1–4 câu LT / đề',
    priority: 'Cực kỳ hay ra',
    coreTakeaway:
      'PP truyền thống không phản ánh % hoàn thành & chi phí tương lai. $SPI > 1$ là vượt tiến độ; $CPI > 1$ và $CV > 0$ là dưới chi phí; $BCWS (PV)$ xác định trước từ kế hoạch.',
    examRefs: [
      { examId: 'hk211', shortCode: 'HK211', questionId: 'hk211-p1', label: 'C5, C13, C16' },
      { examId: 'hk203', shortCode: 'HK203', questionId: 'hk203-p1', label: 'C3–6, C24–25' },
      { examId: 'hk202', shortCode: 'HK202', questionId: 'hk202-p1', label: 'C13' },
    ],
  },
  {
    id: 'stat-th-planning',
    category: 'theory',
    chapter: 'CH4',
    title: 'Hoạch định liên tục, SMART, WBS, Gantt & AON/AOA (công tác ảo)',
    appearances: 3,
    totalExams: 3,
    avgPointsLabel: '3–6 câu LT / đề',
    priority: 'Cực kỳ hay ra',
    coreTakeaway:
      'Hoạch định thực hiện **xuyên suốt** (không phải 1 lần). AON không cần công tác ảo. Gantt có trục tung = công việc, trục hoành = thời gian.',
    examRefs: [
      { examId: 'hk211', shortCode: 'HK211', questionId: 'hk211-p1', label: 'C1, C2, C4, C10' },
      { examId: 'hk203', shortCode: 'HK203', questionId: 'hk203-p1', label: 'C8, C10–20' },
      { examId: 'hk202', shortCode: 'HK202', questionId: 'hk202-p1', label: 'C1, C4, C8–10, C16, C18' },
    ],
  },
  {
    id: 'stat-th-risk',
    category: 'theory',
    chapter: 'CH5',
    title: 'Quản lý rủi ro (Bảo hiểm = Chuyển giao, xu hướng giảm dần, giữ lại rủi ro hiếm)',
    appearances: 3,
    totalExams: 3,
    avgPointsLabel: '1–2 câu LT / đề',
    priority: 'Hay ra',
    coreTakeaway:
      'Hợp đồng bảo hiểm = **Chuyển giao rủi ro**. Xác suất rủi ro **giảm dần** theo thời gian. Rủi ro rất hiếm xảy ra ⇒ **Giữ lại (chấp nhận)**.',
    examRefs: [
      { examId: 'hk211', shortCode: 'HK211', questionId: 'hk211-p1', label: 'C3, C14, C15' },
      { examId: 'hk203', shortCode: 'HK203', questionId: 'hk203-p1', label: 'C1, C12, C13, C22' },
      { examId: 'hk202', shortCode: 'HK202', questionId: 'hk202-p1', label: 'C7, C14, C17' },
    ],
  },
  {
    id: 'stat-th-closure',
    category: 'theory',
    chapter: 'CH8',
    title: 'Kết thúc dự án (Hoạt động chính, đánh giá hiệu suất, bài học kinh nghiệm)',
    appearances: 3,
    totalExams: 3,
    avgPointsLabel: '1–3 câu LT / đề',
    priority: 'Hay ra',
    coreTakeaway:
      'Kết thúc dự án thường **bị kéo dài** và **khó hơn khởi đầu**. Không so sánh hiệu suất giữa các cá nhân; vận hành/bảo trì nằm ngoài giai đoạn kết thúc.',
    examRefs: [
      { examId: 'hk211', shortCode: 'HK211', questionId: 'hk211-p1', label: 'C8, C9, C11' },
      { examId: 'hk203', shortCode: 'HK203', questionId: 'hk203-p1', label: 'C2' },
      { examId: 'hk202', shortCode: 'HK202', questionId: 'hk202-p1', label: 'C6, C19, C20' },
    ],
  },
];
