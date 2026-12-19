import type { PastExam } from '../types';

export const PAST_EXAMS: PastExam[] = [
  {
    id: 'de-lt1',
    semester: 'Đề luyện tập số 1 — 50 câu chuẩn cuối kỳ',
    shortCode: 'LT1',
    courseCode: 'IM1025',
    examDate: 'Cập nhật mới (bản PDF đính kèm)',
    durationMinutes: 50,
    hasOfficialKey: true,
    sourceFiles: ['de1.pdf'],
    headerNotes: [
      'Thời gian làm bài: 50 phút (Phần 1: Lý thuyết 20 câu / 15 phút; Phần 2: Bài tập 30 câu / 35 phút).',
      'Tra bảng phân phối chuẩn với Z làm tròn 2 chữ số thập phân; Z(90%) = 1.28. Dấu chấm là thập phân, dấu phẩy ngăn nghìn.',
      'Toàn bộ đáp án số học Phần 2 (Camera PERT, Delta Crashing, Omega EVM) đã được kiểm chứng độc lập bằng Python. Bạn có thể làm trực tiếp dạng trắc nghiệm tại tab Phòng Thi → "Đề luyện tập số 1 (50 phút)".',
    ],
    questions: [
      {
        id: 'lt1-p1',
        numberLabel: 'Phần 1 (20 câu LT)',
        points: 4.0,
        chapterTag: 'L.O.1 Tổng hợp',
        inCurrentSyllabus: true,
        topicTag: 'Lý thuyết Ch.4–Ch.8 (L.O.1.1)',
        prompt:
          'Phần 1 gồm **20 câu trắc nghiệm lý thuyết** (15 phút) bao phủ đều Ch.4 (Câu 1–7), Ch.5 (Câu 8–11), Ch.6 (Câu 12–14), Ch.7 (Câu 15–18) và Ch.8 (Câu 19–20).',
        figures: [],
        subQuestions: [
          {
            label: 'Câu 1',
            points: 0.2,
            prompt: 'Trong tiêu chuẩn SMART dùng để đánh giá mục tiêu dự án, chữ A là viết tắt của: (A) Phân công được (Assignable) · (B) Có thể đạt được (Achievable) · (C) Chính xác (Accurate) · (D) Có thể định giá (Assessable).',
            answer: '**A. Phân công được (Assignable).** Theo chuẩn bài giảng Ch.4 HCMUT.',
          },
          {
            label: 'Câu 2',
            points: 0.2,
            prompt: 'Bước đầu tiên khi hoạch định dự án là: (A) Lập kế hoạch nguồn lực và tài chính · (B) Lập WBS · (C) Lập tiến độ bằng sơ đồ mạng · (D) Xác định mục tiêu của dự án.',
            answer: '**D. Xác định mục tiêu của dự án.**',
          },
          {
            label: 'Câu 3',
            points: 0.2,
            prompt: 'Phát biểu nào đúng về kế hoạch dự án? (A) Chỉ thực hiện 1 lần · (B) Phải dễ sửa đổi, cập nhật khi giải pháp, công nghệ hoặc môi trường thay đổi · (C) Càng chi tiết càng không cần kiểm soát · (D) Không cần hoạch định với dự án nhỏ.',
            answer: '**B. Kế hoạch phải dễ sửa đổi, cập nhật khi giải pháp, công nghệ hoặc môi trường thay đổi.**',
          },
          {
            label: 'Câu 4',
            points: 0.2,
            prompt: 'Đơn vị công việc ở cấp thấp nhất của WBS, dùng để giao trách nhiệm và ước tính thời gian, nguồn lực, được gọi là: (A) Công tác ảo · (B) Gói công việc · (C) Công tác găng · (D) Cột mốc.',
            answer: '**B. Gói công việc (Work Package).**',
          },
          {
            label: 'Câu 5',
            points: 0.2,
            prompt: 'Công cụ hoạch định cho biết với mỗi công việc ai thực hiện, ai phê duyệt, ai cần được thông báo là: (A) Ma trận (biểu đồ) trách nhiệm · (B) Sơ đồ Gantt · (C) WBS · (D) Sơ đồ mạng AON.',
            answer: '**A. Ma trận (biểu đồ) trách nhiệm.**',
          },
          {
            label: 'Câu 6',
            points: 0.2,
            prompt: 'Phát biểu nào SAI về công tác ảo? (A) Thể hiện đúng quan hệ trước sau · (B) Không tốn thời gian nhưng có sử dụng nguồn lực · (C) Vẽ bằng mũi tên nét đứt · (D) Chỉ xuất hiện trong sơ đồ mạng AOA.',
            answer: '**B. SAI.** Công tác ảo vừa không tốn thời gian vừa **không** sử dụng nguồn lực.',
          },
          {
            label: 'Câu 7',
            points: 0.2,
            prompt: 'Nhược điểm của sơ đồ Gantt so với sơ đồ mạng là: (A) Không thể hiện mối quan hệ giữa các công việc · (B) Không thấy tổng thời gian · (C) Khó xây dựng, kém trực quan · (D) Không biểu diễn thời gian từng công tác.',
            answer: '**A. Không thể hiện mối quan hệ giữa các công việc.**',
          },
          {
            label: 'Câu 8',
            points: 0.2,
            prompt: 'Gọi $S$ là thời gian kỳ vọng hoàn thành dự án theo PERT và $D$ là thời gian mong muốn. Nếu $D < S$ thì xác suất hoàn thành trong $D$: (A) Chưa đủ thông tin · (B) 50% · (C) > 50% · (D) < 50%.',
            answer: '**D. Nhỏ hơn 50%** (do $Z = (D - S)/\\sigma < 0$).',
          },
          {
            label: 'Câu 9',
            points: 0.2,
            prompt: 'Chủ đầu tư thuê nhà thầu phụ theo hợp đồng giá cố định cho phần việc nhiều rủi ro kỹ thuật. Đây là đối sách: (A) Tránh · (B) Chuyển giao · (C) Giảm nhẹ · (D) Chấp nhận.',
            answer: '**B. Chuyển giao rủi ro.**',
          },
          {
            label: 'Câu 10',
            points: 0.2,
            prompt: 'Trong phương pháp FMEA, chỉ số rủi ro (Risk Value) được tính bằng: (A) $I+P+D$ · (B) $I\\times P\\times D$ ($D$: thời gian kéo dài) · (C) $I\\times P\\times D$ ($D$: độ khó/dễ phát hiện) · (D) $I\\times P$.',
            answer: '**C. $I \\times P \\times D$, với $D$ là độ khó hay dễ phát hiện rủi ro.**',
          },
          {
            label: 'Câu 11',
            points: 0.2,
            prompt: 'Phát biểu nào đúng về kế hoạch dự phòng (contingency plan)? (A) Không cần đánh giá rủi ro · (B) Chỉ lập sau khi rủi ro xảy ra · (C) Chỉ trả lời khi nào kích hoạt · (D) Điều kiện kích hoạt cần xác định rõ bằng văn bản.',
            answer: '**D. Điều kiện kích hoạt kế hoạch dự phòng cần được xác định rõ bằng văn bản.**',
          },
          {
            label: 'Câu 12',
            points: 0.2,
            prompt: 'Khi cần kéo dài thời gian hoàn thành dự án để giảm chi phí, trước tiên ta kéo dài công tác: (A) Không găng, CP kéo dài đơn vị nhỏ nhất · (B) Găng, CP rút ngắn nhỏ nhất · (C) Không găng, CP kéo dài đơn vị lớn nhất · (D) Găng, CP kéo dài lớn nhất.',
            answer: '**C. Không nằm trên đường găng, có chi phí kéo dài đơn vị lớn nhất.**',
          },
          {
            label: 'Câu 13',
            points: 0.2,
            prompt: 'Chi phí rút ngắn đơn vị của một công tác được tính bằng: (A) $\\frac{T_n - T_c}{CP_c - CP_n}$ · (B) $\\frac{CP_c}{T_n - T_c}$ · (C) $\\frac{CP_c - CP_n}{T_n - T_c}$ · (D) $\\frac{CP_c - CP_n}{T_n}$.',
            answer: '**C. $\\dfrac{CP_{\\text{rút ngắn}} - CP_{\\text{chuẩn}}}{T_{\\text{chuẩn}} - T_{\\text{rút ngắn}}}$.**',
          },
          {
            label: 'Câu 14',
            points: 0.2,
            prompt: 'Phát biểu nào KHÔNG phải mục đích của việc cân bằng nguồn lực? (A) Giảm dao động huy động · (B) Triển khai ổn định hơn · (C) Rút ngắn thời gian hoàn thành dự án · (D) Giảm công sức quản lý.',
            answer: '**C. Rút ngắn thời gian hoàn thành dự án.**',
          },
          {
            label: 'Câu 15',
            points: 0.2,
            prompt: 'Nhược điểm của phương pháp kiểm soát chi phí truyền thống là: (A) Tính toán quá phức tạp · (B) Không biết AC · (C) Không so sánh AC với PV · (D) Không cho biết bao nhiêu khối lượng công việc đã hoàn thành.',
            answer: '**D. Không cho biết bao nhiêu khối lượng công việc đã được hoàn thành.**',
          },
          {
            label: 'Câu 16',
            points: 0.2,
            prompt: 'Chỉ số CPI = 0.9 có nghĩa là: (A) Trễ tiến độ · (B) Vượt chi phí: mỗi 1 đồng chi ra chỉ tạo được 0.9 đồng giá trị · (C) Dưới chi phí 10% · (D) Hoàn thành 90%.',
            answer: '**B. Dự án vượt chi phí: mỗi 1 đồng chi ra chỉ tạo được 0.9 đồng giá trị.**',
          },
          {
            label: 'Câu 17',
            points: 0.2,
            prompt: 'Một dự án có SV = −2,000 và CV = +1,500. Nhận xét đúng là: (A) Vượt tiến độ, vượt CP · (B) Trễ tiến độ, dưới CP · (C) Trễ tiến độ, vượt CP · (D) Vượt tiến độ, dưới CP.',
            answer: '**B. Trễ tiến độ ($SV < 0$), dưới chi phí ($CV > 0$).**',
          },
          {
            label: 'Câu 18',
            points: 0.2,
            prompt: 'So với kiểm soát dự án, việc đánh giá dự án: (A) Chỉ xem chi phí · (B) Thường xuyên hơn, chỉ nội bộ · (C) Không thường xuyên bằng nhưng toàn diện hơn, thường có chuyên gia bên ngoài · (D) Chỉ thực hiện 1 lần khi kết thúc.',
            answer: '**C. Thực hiện không thường xuyên bằng nhưng toàn diện hơn, thường có chuyên gia bên ngoài tham gia.**',
          },
          {
            label: 'Câu 19',
            points: 0.2,
            prompt: 'Ở giai đoạn kết thúc dự án, khách hàng thường: (A) Quan tâm tổng thể · (B) Gia tăng sự quan tâm về các chi tiết và kết quả của dự án · (C) Lo lắng công việc tiếp theo · (D) Họp nhiều hơn.',
            answer: '**B. Gia tăng sự quan tâm về các chi tiết và kết quả của dự án.**',
          },
          {
            label: 'Câu 20',
            points: 0.2,
            prompt: 'Phát biểu nào SAI về kiểm toán sau dự án (post project audit)? (A) Chính là báo cáo kế toán chi phí · (B) Cơ sở cho ước lượng tương lai · (C) Xem xét đến 2–3 năm sau khi hoàn thành · (D) Ở tổ chức lớn do bộ phận độc lập thực hiện.',
            answer: '**A. SAI.** Báo cáo kiểm toán sau dự án **không** phải báo cáo kế toán chi phí.',
          },
        ],
      },
      {
        id: 'lt1-b1',
        numberLabel: 'Bài 1 · Câu 21–32',
        points: 2.4,
        chapterTag: 'CH5',
        inCurrentSyllabus: true,
        topicTag: 'PERT (Dự án lắp đặt hệ thống camera)',
        prompt:
          'Dữ kiện dùng cho **câu 21 đến câu 32**. Dự án lắp đặt hệ thống camera (đơn vị: ngày). Đọc bảng gốc từ PDF bên dưới để tính toán toàn bộ mạng PERT.',
        figures: [
          {
            filename: 'fig_lt1_camera.png',
            caption: 'Bảng số liệu gốc Dự án lắp đặt hệ thống camera (A–G) — Đề luyện tập số 1.',
          },
        ],
        subQuestions: [
          { label: 'Câu 21', points: 0.2, prompt: 'Thời gian kỳ vọng $t_e$ của công tác B là?', answer: '**C. 5.83 ngày** ($\\frac{2+4\\times 5+13}{6} = 35/6$).' },
          { label: 'Câu 22', points: 0.2, prompt: 'Thời gian bắt đầu sớm nhất $ES$ của công tác E là?', answer: '**A. 6 ngày** ($\\max(EF_B=5.83,\\; EF_D=6)$).' },
          { label: 'Câu 23', points: 0.2, prompt: 'Thời gian bắt đầu trễ nhất $LS$ của công tác B là?', answer: '**D. 2.17 ngày** ($LF_B = LS_E = 8 \\Rightarrow 8 - 5.8333$).' },
          { label: 'Câu 24', points: 0.2, prompt: 'Thời gian kỳ vọng hoàn thành dự án là?', answer: '**A. 18 ngày** (đường A–C–F–G: $4+6+3+5$).' },
          { label: 'Câu 25', points: 0.2, prompt: 'Đường găng của dự án là?', answer: '**A. A–C–F–G.**' },
          { label: 'Câu 26', points: 0.2, prompt: 'Thời gian dự trữ tổng của công tác D là?', answer: '**B. 2 ngày** ($LS_D - ES_D = 6 - 4$).' },
          { label: 'Câu 27', points: 0.2, prompt: 'Phương sai của thời gian hoàn thành dự án là?', answer: '**C. 1.11** ($\\frac{16+16+4+4}{36} = 40/36$ trên đường găng A–C–F–G).' },
          { label: 'Câu 28', points: 0.2, prompt: 'Giá trị $Z$ ứng với thời gian mong muốn $D = 20$ ngày là?', answer: '**A. 1.90** ($(20-18)/1.0541$).' },
          { label: 'Câu 29', points: 0.2, prompt: 'Xác suất hoàn thành dự án trong 20 ngày là?', answer: '**A. 97.13%** ($\\Phi(1.90)$).' },
          { label: 'Câu 30', points: 0.2, prompt: 'Để xác suất hoàn thành dự án là 90%, thời gian yêu cầu là?', answer: '**B. 19.35 ngày** ($18 + 1.28 \\times 1.0541$).' },
          { label: 'Câu 31', points: 0.2, prompt: 'Xác suất hoàn thành dự án trong 17 ngày là?', answer: '**B. 17.11%** ($Z = -0.95 \\Rightarrow 1 - \\Phi(0.95)$).' },
          { label: 'Câu 32', points: 0.2, prompt: 'Trong điều kiện trung bình, công tác có thời gian dự trữ tổng lớn nhất là?', answer: '**D. B** ($TF_B = 2.17 > TF_D = TF_E = 2$).' },
        ],
      },
      {
        id: 'lt1-b2',
        numberLabel: 'Bài 2 · Câu 33–41',
        points: 1.8,
        chapterTag: 'CH6',
        inCurrentSyllabus: true,
        topicTag: 'Crashing & CP gián tiếp (Dự án Delta)',
        prompt:
          'Dữ kiện dùng cho **câu 33 đến câu 41**. Dự án Delta (thời gian: ngày, chi phí: USD). Chi phí gián tiếp là **700 USD/ngày**.',
        figures: [
          {
            filename: 'fig_lt1_delta.png',
            caption: 'Bảng số liệu gốc Dự án Delta (A–E) — Đề luyện tập số 1.',
          },
        ],
        subQuestions: [
          { label: 'Câu 33', points: 0.2, prompt: 'Trong điều kiện bình thường, thời gian hoàn thành dự án là?', answer: '**A. 14 ngày** (A–C–D–E = 14, A–B–E = 13).' },
          { label: 'Câu 34', points: 0.2, prompt: 'Chi phí rút ngắn đơn vị của công tác E là?', answer: '**D. 600 USD/ngày** ($(3{,}700 - 2{,}500)/(4 - 2)$).' },
          { label: 'Câu 35', points: 0.2, prompt: 'Nếu muốn giảm thời gian dự án 1 ngày so với bình thường, công tác được rút ngắn là?', answer: '**C. C** (độ dốc 300 USD/ngày — rẻ nhất trên đường găng).' },
          { label: 'Câu 36', points: 0.2, prompt: 'Nếu muốn giảm thời gian dự án 2 ngày, chi phí tăng thêm là?', answer: '**D. 850 USD** (C: +300 và A: +550).' },
          { label: 'Câu 37', points: 0.2, prompt: 'Các công tác được rút ngắn để giảm 2 ngày là?', answer: '**B. Rút ngắn C 1 ngày và A 1 ngày.**' },
          { label: 'Câu 38', points: 0.2, prompt: 'Thời gian ngắn nhất dự án có thể hoàn thành là?', answer: '**A. 9 ngày** (A–C–D–E tối đa còn 9, A–B–E còn 8).' },
          { label: 'Câu 39', points: 0.2, prompt: 'Chi phí trực tiếp nhỏ nhất tại 9 ngày là?', answer: '**B. 13,950 USD** (11,000 + C:300 + A:550 + E×2:1,200 + B(1)+D(1):900).' },
          { label: 'Câu 40', points: 0.2, prompt: 'Với chi phí gián tiếp 700 USD/ngày, thời gian hoàn thành tối ưu là?', answer: '**C. 10 ngày** (dừng trước bước 10→9 vì 900 > 700).' },
          { label: 'Câu 41', points: 0.2, prompt: 'Tổng chi phí dự án tại thời gian tối ưu là?', answer: '**D. 20,050 USD** (DC = 13,050 + IC = 10 × 700).' },
        ],
      },
      {
        id: 'lt1-b3',
        numberLabel: 'Bài 3 · Câu 42–50',
        points: 1.8,
        chapterTag: 'CH7',
        inCurrentSyllabus: true,
        topicTag: 'EVM tích lũy (Dự án Omega — Tuần 6)',
        prompt:
          'Dữ kiện dùng cho **câu 42 đến câu 50**. Dự án Omega có ngân sách phân bố đều theo thời gian mỗi công tác. Báo cáo cuối tuần 6 (chi phí: USD).',
        figures: [
          {
            filename: 'fig_lt1_omega.png',
            caption: 'Bảng số liệu gốc Dự án Omega (EVM cuối tuần 6) — Đề luyện tập số 1.',
          },
        ],
        subQuestions: [
          { label: 'Câu 42', points: 0.2, prompt: 'Giá trị $PV$ tại cuối tuần 6 là?', answer: '**A. 18,000 USD** (4,000 + 8,000 + 3,000 + 3,000).' },
          { label: 'Câu 43', points: 0.2, prompt: 'Giá trị $EV$ tại cuối tuần 6 là?', answer: '**C. 14,800 USD** (4,000 + 6,000 + 3,000 + 1,800).' },
          { label: 'Câu 44', points: 0.2, prompt: 'Sai lệch chi phí $CV$ tại cuối tuần 6 là?', answer: '**D. −700 USD** ($14{,}800 - 15{,}500$).' },
          { label: 'Câu 45', points: 0.2, prompt: 'Sai lệch tiến độ $SV$ tại cuối tuần 6 là?', answer: '**D. −3,200 USD** ($14{,}800 - 18{,}000$).' },
          { label: 'Câu 46', points: 0.2, prompt: 'Nhận xét về dự án tại cuối tuần 6?', answer: '**C. Vượt chi phí, trễ tiến độ** ($CV < 0, SV < 0$).' },
          { label: 'Câu 47', points: 0.2, prompt: 'Chỉ số $CPI$ tại cuối tuần 6 là?', answer: '**D. 0.955** ($14{,}800 / 15{,}500 = 0.9548$).' },
          { label: 'Câu 48', points: 0.2, prompt: 'Chỉ số $SPI$ tại cuối tuần 6 là?', answer: '**B. 0.822** ($14{,}800 / 18{,}000 = 0.8222$).' },
          { label: 'Câu 49', points: 0.2, prompt: 'Chi phí để hoàn thành phần việc còn lại ($ETC$) là?', answer: '**A. 15,919 USD** ($(30{,}000 - 14{,}800) / CPI = 15{,}918.92$).' },
          { label: 'Câu 50', points: 0.2, prompt: 'Ước tính tổng chi phí hoàn thành ($EAC$) là?', answer: '**C. 31,419 USD** ($15{,}500 + 15{,}918.92 = 31{,}418.92$).' },
        ],
      },
    ],
  },
  {
    id: 'hk211',
    semester: 'Học kỳ 1 năm học 2021–2022 (HK211)',
    shortCode: 'HK211',
    courseCode: 'IM2011',
    examDate: '29/11/2021 (07:00)',
    durationMinutes: 50,
    hasOfficialKey: false,
    sourceFiles: ['QLDAKS_IM2011_Final211.pdf', 'Giai_CHK211.pdf'],
    headerNotes: [
      'Cấu trúc gồm 2 phần tách biệt: Phần 1 — Lý thuyết (16 câu, 15 phút) và Phần 2 — Toán (32 câu trắc nghiệm tính toán, 35 phút).',
      'Được tham khảo tài liệu in/PDF sẵn và 1 file Excel không cài sẵn công thức; không tra cứu Internet.',
      'Toàn bộ đáp án số học Phần 2 đã được kiểm chứng độc lập bằng script Python (scripts/verify_math.py).',
    ],
    questions: [
      {
        id: 'hk211-p1',
        numberLabel: 'Phần 1 (16 câu LT)',
        points: 3.3,
        chapterTag: 'L.O.1 Tổng hợp',
        inCurrentSyllabus: true,
        topicTag: 'Lý thuyết Ch.4–Ch.8',
        prompt:
          'Phần 1 gồm **16 câu hỏi trắc nghiệm & Đúng/Sai** (15 phút, chuẩn đầu ra L.O.1.1) bao quát toàn bộ 5 chương cuối kỳ: Hoạch định & Gantt/AON, Rủi ro, Crashing, Kiểm soát & EVM, Kết thúc dự án.',
        figures: [],
        subQuestions: [
          {
            label: 'Câu 1',
            points: 0.2,
            prompt: 'Hoạch định (lập kế hoạch) là sự kiện chỉ thực hiện 1 lần trong suốt toàn bộ thời gian thực hiện dự án.',
            answer: '**Sai.** Hoạch định là quá trình liên tục: thực hiện trước khi triển khai và luôn được cập nhật, điều chỉnh trong suốt quá trình thực hiện dự án.',
          },
          {
            label: 'Câu 2',
            points: 0.2,
            prompt: 'Thời gian mà một công tác có thể bị trễ nhưng không làm ảnh hưởng đến thời gian hoàn thành dự án được gọi là: (A) Tự do · (B) Độc lập · (C) Tổng · (D) Găng.',
            answer: '**C. Thời gian dự trữ tổng (Total Float).** Dự trữ tự do chỉ xét việc không ảnh hưởng đến ES của công tác kế tiếp; còn không ảnh hưởng ngày hoàn thành dự án là dự trữ tổng ($TF = LS - ES$).',
          },
          {
            label: 'Câu 3',
            points: 0.2,
            prompt: 'Nỗ lực nhận ra và quản lý các vấn đề tiềm ẩn có thể xuất hiện khi triển khai dự án được gọi là: (A) Dự báo rủi ro · (B) Kế hoạch dự phòng · (C) Phân tích tình huống · (D) Quản lý rủi ro.',
            answer: '**D. Quản lý rủi ro.**',
          },
          {
            label: 'Câu 4',
            points: 0.2,
            prompt: 'Bước đầu tiên trong việc hoạch định dự án là: (A) Xác định phạm vi dự án · (B) Thiết lập ngân sách cơ sở · (C) Xây dựng WBS · (D) Thiết lập ma trận ưu tiên.',
            answer: '**A. Xác định phạm vi dự án** (trong 4 lựa chọn trên — xác định phạm vi/mục tiêu luôn đi trước WBS và ngân sách).',
          },
          {
            label: 'Câu 5',
            points: 0.2,
            prompt: 'Chỉ số SPI là 1.22 thể hiện là dự án: (A) Vượt chi phí · (B) Dưới chi phí · (C) Vượt tiến độ · (D) Trễ tiến độ.',
            answer: '**C. Vượt tiến độ.** Vì $SPI = EV/PV = 1.22 > 1$ (SPI đo tiến độ, CPI mới đo chi phí).',
          },
          {
            label: 'Câu 6',
            points: 0.2,
            prompt: 'Khi thực hiện rút ngắn tiến độ dự án, ta chọn rút ngắn công tác: (A) Không găng, CP đơn vị lớn nhất · (B) Găng, CP đơn vị lớn nhất · (C) Không găng, CP đơn vị nhỏ nhất · (D) Găng, CP đơn vị nhỏ nhất.',
            answer: '**D. Nằm trên đường găng, có chi phí rút ngắn đơn vị nhỏ nhất.**',
          },
          {
            label: 'Câu 7',
            points: 0.2,
            prompt: 'Chi phí gián tiếp của dự án là: (A) Chi phí quản lý · (B) Chi phí giám sát · (C) Chi phí tư vấn · (D) Tất cả các phát biểu trên đều đúng.',
            answer: '**D. Tất cả các phát biểu trên đều đúng.**',
          },
          {
            label: 'Câu 8',
            points: 0.2,
            prompt: 'Việc thực hiện kết thúc dự án bao gồm những hoạt động chính sau, NGOẠI TRỪ: (A) Khách hàng chấp nhận kết quả · (B) Email cho đội dự án thông báo hoàn tất · (C) Đóng nguồn lực chuyển mục đích khác · (D) Viết báo cáo cuối cùng · (E) Đóng tài khoản, chi trả hóa đơn.',
            answer: '**B. Email cho đội dự án, thông báo rằng dự án đã hoàn tất.** Đây chỉ là một thông báo hành chính lẻ, không phải hoạt động trọng tâm trong 5 công việc kết thúc chuẩn (chấp nhận sản phẩm, khóa/chuyển nguồn lực, tái phân công, đóng tài khoản/hóa đơn, báo cáo & đánh giá).',
          },
          {
            label: 'Câu 9',
            points: 0.2,
            prompt: 'Tất cả những phần sau đều thuộc giai đoạn kết thúc dự án, NGOẠI TRỪ: (A) Phân tích hiệu quả và thành công · (B) Phối hợp hoạt động vận hành và bảo trì · (C) Lưu trữ thông tin · (D) Tập hợp các báo cáo.',
            answer: '**B. Phối hợp các hoạt động vận hành và bảo trì.** Vận hành & bảo trì thuộc giai đoạn SAU khi dự án kết thúc (đã chuyển giao cho người vận hành).',
          },
          {
            label: 'Câu 10',
            points: 0.2,
            prompt: 'Mục đích chính của bước đầu tiên trong quá trình định nghĩa dự án là: (A) Định hướng ưu tiên rủi ro · (B) Không bỏ lỡ gói công việc · (C) Xác định mục tiêu sẽ chuyển giao cho khách hàng · (D) Thiết lập tiêu chuẩn đánh giá.',
            answer: '**C. Xác định mục tiêu sẽ chuyển giao cho khách hàng.**',
          },
          {
            label: 'Câu 11',
            points: 0.2,
            prompt: 'Phần ______ trong bài học kinh nghiệm được thiết kế để cải thiện hiệu suất của dự án hiện tại và tương lai: (A) Kế hoạch hành động hiệu chỉnh · (B) Tư vấn · (C) Hồi tưởng lại những gì đã làm · (D) Tất cả đúng.',
            answer: '**A. Kế hoạch hành động hiệu chỉnh** (Action plan / corrective recommendations theo Larson & Gray).',
          },
          {
            label: 'Câu 12',
            points: 0.2,
            prompt: 'Lợi ích của việc sử dụng sơ đồ thời gian – chi phí dự án trong việc rút ngắn tiến độ là: (A) Trình bày cả chi phí trực tiếp và gián tiếp · (B) Thể hiện thời gian công tác · (C) Phù hợp dự án phức tạp · (D) Thể hiện đường găng.',
            answer: '**A. Trình bày cả chi phí trực tiếp và chi phí gián tiếp** (nhờ đó tìm được điểm tổng chi phí tối ưu).',
          },
          {
            label: 'Câu 13',
            points: 0.2,
            prompt: 'Hai chỉ số SPI và CPI đo lường ______ của dự án: (A) Sự ưu tiên · (B) Dự báo · (C) Hiệu quả thực hiện · (D) Phạm vi.',
            answer: '**C. Hiệu quả thực hiện (Performance Indexes).**',
          },
          {
            label: 'Câu 14',
            points: 0.2,
            prompt: 'Khả năng sự kiện rủi ro xuất hiện theo thời gian thực hiện dự án sẽ: (A) Giảm đột ngột · (B) Tăng dần · (C) Gần như giữ nguyên · (D) Giảm dần.',
            answer: '**D. Giảm dần.**',
          },
          {
            label: 'Câu 15',
            points: 0.2,
            prompt: 'Nếu một sự kiện rủi ro rất hiếm khi xuất hiện, người chủ dự án có khả năng sẽ lựa chọn chiến lược ______ đối với rủi ro: (A) Giữ lại (chấp nhận) · (B) Tăng cường · (C) Tránh · (D) Chuyển giao.',
            answer: '**A. Giữ lại (chấp nhận — Retain/Accept).**',
          },
          {
            label: 'Câu 16',
            points: 0.2,
            prompt: 'Bước đầu tiên của hệ thống giám sát dự án là: (A) Xác định dữ liệu nào cần được thu thập · (B) Xác định ai thu thập · (C) Xác định cách thức thu thập · (D) Phân tích dữ liệu.',
            answer: '**A. Xác định dữ liệu nào cần được thu thập.**',
          },
        ],
      },
      {
        id: 'hk211-p2-pert',
        numberLabel: 'Phần 2 · Bài 1 (Q1–Q12)',
        points: 2.5,
        chapterTag: 'CH5',
        inCurrentSyllabus: true,
        topicTag: 'PERT (Thuận & Ngược) + AON',
        prompt:
          'Thông tin của một dự án **thiết kế kệ bếp** được cho trong bảng (đơn vị: ngày). Dữ kiện này dùng chung cho **Câu 1 đến Câu 12** của Phần 2.',
        figures: [
          {
            filename: 'p2_pert_table.png',
            caption: 'Bảng số liệu gốc Phần 2 Q1–Q12 (Dự án thiết kế kệ bếp A–F) — Đề HK211.',
          },
        ],
        subQuestions: [
          {
            label: 'Tổng hợp $t_e$ & $\\sigma_i^2$',
            prompt: 'Tính thời gian kỳ vọng $t_e = (a+4m+b)/6$, phương sai $\\sigma_i^2 = ((b-a)/6)^2$, ES/EF/LS/LF và đường găng.',
            answer:
              '• **A**: $t_e=10$, $\\sigma^2=4/9\\approx 0.444$, ES=0, EF=10, LS=0, LF=10, TF=0 (Găng)\n• **B**: $t_e=2$, $\\sigma^2=1/9\\approx 0.111$, ES=0, EF=2, LS=7, LF=9, TF=7\n• **C**: $t_e=3$, $\\sigma^2=4/9\\approx 0.444$, ES=2, EF=5, LS=9, LF=12, TF=7\n• **D**: $t_e=6$, $\\sigma^2=16/9\\approx 1.778$, ES=10, EF=16, LS=10, LF=16, TF=0 (Găng)\n• **E**: $t_e=6$, $\\sigma^2=1/9\\approx 0.111$, ES=16, EF=22, LS=16, LF=22, TF=0 (Găng)\n• **F**: $t_e=10$, $\\sigma^2=1.000$, ES=10, EF=20, LS=12, LF=22, TF=2\n⇒ **Đường găng:** $A–D–E$, $T_E = 22$ ngày.',
          },
          {
            label: 'Q1–Q4, Q8–Q9, Q11–Q12',
            prompt: 'Các câu hỏi thông số AON trung bình: LS(F), ES(F), ES(E), ES(D), TF(B), $T_E$, TF(E) & Thời gian ứng với P=70%.',
            answer:
              '• **Q1 (LS của F):** **12** (đáp án D)\n• **Q2 (D khi P = 70%):** $Z_{0.70} \\approx 0.5244 \\Rightarrow D = 22 + 0.5244 \\times 1.5275 = 22.80 \\approx$ **23 ngày** (đáp án A)\n• **Q3 (ES của F):** $\\max(EF_A, EF_C) = \\max(10, 5) =$ **10** (đáp án A)\n• **Q4 (ES của E):** **16** (đáp án D)\n• **Q8 (ES của D):** **10** (đáp án B)\n• **Q9 (TF của B):** **7 ngày** (đáp án D)\n• **Q11 ($T_E$ dự án):** **22 ngày** (đáp án B)\n• **Q12 (TF của E):** **0 vì E thuộc đường găng** (đáp án C).',
          },
          {
            label: 'Q5–Q7, Q10',
            prompt: 'Sơ đồ AOA có công tác ảo không? Phương sai dự án? P(T ≤ 21 ngày)? D khi P = 90%?',
            answer:
              '• **Q5 (AOA có công tác ảo không?):** **Có** — vì A nối vào cả D và F trong khi C chỉ nối vào F, nên trong AOA cần 1 đường ảo từ đỉnh kết thúc A đến sự kiện đầu của F.\n• **Q6 ($P(T \\le 21)$):** $Z = (21 - 22)/\\sqrt{2.3333} = -0.6547 \\Rightarrow P \\approx 25.63\\% \\approx$ **26%** (đáp án C).\n• **Q7 ($D$ khi $P = 90\\%$):** $Z_{0.90} = 1.2816 \\Rightarrow D = 22 + 1.2816 \\times 1.5275 = 23.96 \\approx$ **24 ngày** (đáp án A).\n• **Q10 (Phương sai dự án):** $\\sigma_{DA}^2 = \\sigma_A^2 + \\sigma_D^2 + \\sigma_E^2 = \\frac{4+16+1}{9} = \\frac{21}{9} =$ **2.33** (đáp án A).',
          },
        ],
      },
      {
        id: 'hk211-p2-crash',
        numberLabel: 'Phần 2 · Bài 2 (Q13–Q21)',
        points: 2.1,
        chapterTag: 'CH6',
        inCurrentSyllabus: true,
        topicTag: 'Crashing & Chi phí gián tiếp tối ưu',
        prompt:
          'Thông tin về thời gian và chi phí của dự án **Greendale** (đơn vị: ngày, USD). Chi phí gián tiếp của dự án là **10,000 USD cho 10 ngày**, và mỗi ngày thêm vào dự án thì chi phí gián tiếp tăng thêm **700 USD**. (Dùng chung cho **Câu 13 đến Câu 21**.)',
        figures: [
          {
            filename: 'p2_crash_table.png',
            caption: 'Bảng thời gian & chi phí dự án Greendale (A–G) — Đề HK211.',
          },
        ],
        subQuestions: [
          {
            label: 'Chi phí rút ngắn đơn vị',
            prompt: 'Tính độ dốc (unit crash cost) của từng công tác và đường găng bình thường.',
            answer:
              '• A: không rút được (0d) · B: 700 USD/d (1d) · C: 500 USD/d (2d) · D: 1,000 USD/d (1d) · E: 100 USD/d (2d) · F: 400 USD/d (2d) · G: 400 USD/d (2d).\n• **Chi phí trực tiếp chuẩn:** $3{,}000 + 2{,}000 + 1{,}500 + 2{,}500 + 1{,}000 + 3{,}000 + 6{,}000 = 19{,}000\\text{ USD}$.\n• Các nhánh: A–C–D–G = **18 ngày** (Găng), A–B–D–G = 17 ngày, E–F–G = 14 ngày.',
          },
          {
            label: 'Q13, Q19, Q20',
            prompt: 'Thời gian bình thường (Q19)? Thời gian ngắn nhất có thể (Q13)? Rút 1 ngày chọn công tác nào (Q20)?',
            answer:
              '• **Q19 (Bình thường):** **18 ngày** (đáp án B).\n• **Q13 (Rút tối đa):** $A(3)+\\max(B(2),C(2))+D(4)+G(4) = 3+2+4+4 =$ **13 ngày** (đáp án B).\n• **Q20 (Giảm 1 ngày):** rút **G** (400 USD/ngày — rẻ nhất trên đường găng A–C–D–G, đáp án A).',
          },
          {
            label: 'Q14, Q17, Q18, Q21',
            prompt: 'Giảm 2 ngày rút công tác nào (Q17)? Tăng chi phí khi giảm 3 ngày (Q14) & 4 ngày (Q21)? Tổng CP trực tiếp khi giảm 3 ngày (Q18)?',
            answer:
              '• **Q17 (Giảm 2 ngày → 16d):** rút **G 2 ngày** (+800 USD, đáp án B).\n• **Q14 (Giảm 3 ngày → 15d):** rút thêm **C 1 ngày** (+500 USD) ⇒ chi phí trực tiếp **tăng thêm $800+500 = 1{,}300$ USD** (đáp án A). Lúc này xuất hiện 2 đường găng song song: A–C–D–G (15) và A–B–D–G (15).\n• **Q18 (Tổng CP trực tiếp khi giảm 3 ngày):** $19{,}000 + 1{,}300 =$ **20,300 USD** (đáp án D).\n• **Q21 (Giảm 4 ngày → 14d):** so sánh rút **D (1,000 USD)** vs rút **B+C (700+500 = 1,200 USD)** ⇒ chọn **D** ⇒ tăng thêm $1{,}300 + 1{,}000 =$ **2,300 USD** (đáp án A).',
          },
          {
            label: 'Q15 & Q16 (Tối ưu)',
            prompt: 'Thời gian hoàn thành tối ưu (Q16) và Tổng chi phí tại điểm tối ưu (Q15)?',
            answer:
              'So sánh Tổng CP = CP trực tiếp + CP gián tiếp $[10{,}000 + 700(T - 10)]$:\n• $T = 18$: $19{,}000 + 15{,}600 = 34{,}600$ USD\n• $T = 17$: $19{,}400 + 14{,}900 = 34{,}300$ USD\n• $T = 16$: $19{,}800 + 14{,}200 = 34{,}000$ USD\n• **$T = 15$**: $20{,}300 + 13{,}500 =$ **33,800 USD (NHỎ NHẤT)**\n• $T = 14$: $21{,}300 + 12{,}800 = 34{,}100$ USD\n• $T = 13$: $22{,}500 + 12{,}100 = 34{,}600$ USD\n⇒ **Q16:** **15 ngày** (C) · **Q15:** **33,800 USD** (C).',
          },
        ],
      },
      {
        id: 'hk211-p2-evm',
        numberLabel: 'Phần 2 · Bài 3 (Q23–Q32)',
        points: 2.1,
        chapterTag: 'CH7',
        inCurrentSyllabus: true,
        topicTag: 'EVM tích lũy 8 tuần',
        prompt:
          'Một nhà QLDA sử dụng phương pháp kiểm soát dự án theo giá trị làm ra (EVM). Kế hoạch hoàn thành trong 8 tuần; số liệu **tích lũy** 4 tuần đầu được cho trong bảng. (Dùng chung cho **Câu 23 đến Câu 32**.)',
        figures: [
          {
            filename: 'p2_evm_table.png',
            caption: 'Bảng PV, AC, EV tích lũy 8 tuần — Đề HK211 Phần 2.',
          },
        ],
        subQuestions: [
          {
            label: 'Q23, Q25, Q29, Q31 (Tuần 2 & 3)',
            prompt: 'SV tuần 2 (Q25)? SPI tuần 3 (Q23)? CPI tuần 3 (Q31)? ETC tuần 3 (Q29)?',
            answer:
              '• **Q25 (SV tuần 2):** $EV_2 - PV_2 = 2{,}500 - 3{,}000 =$ **−500** (đáp án A).\n• **Q23 (SPI tuần 3):** $EV_3 / PV_3 = 6{,}000 / 5{,}000 =$ **1.200** (đáp án B).\n• **Q31 (CPI tuần 3):** $EV_3 / AC_3 = 6{,}000 / 5{,}000 =$ **1.200** (đáp án C).\n• **Q29 (ETC tuần 3):** $(BAC - EV_3)/CPI_3 = (20{,}000 - 6{,}000)/1.2 =$ **11,666.67 ≈ 11,667** (đáp án A).',
          },
          {
            label: 'Q24, Q26, Q27, Q28, Q30, Q32 (Tuần 4)',
            prompt: 'CPI, SPI, EAC, CV, BAC và Đánh giá dự án tại cuối tuần 4?',
            answer:
              '• **Q32 (BAC):** giá trị PV tích lũy cuối cùng (tuần 8) = **20,000** (đáp án D).\n• **Q30 (CV tuần 4):** $EV_4 - AC_4 = 7{,}000 - 9{,}000 =$ **−2,000** (đáp án A).\n• **Q24 & Q26 (CPI & SPI tuần 4):** $CPI_4 = 7{,}000/9{,}000 =$ **0.778 (≈ 0.777, A)** · $SPI_4 = 7{,}000/7{,}000 =$ **1.000 (A)**.\n• **Q27 (EAC tuần 4):** $BAC / CPI_4 = 20{,}000 / (7/9) =$ **25,714.29 ≈ 25,714** (đáp án B).\n• **Q28 (Đánh giá tuần 4):** $CPI_4 < 1$ và $SPI_4 = 1 \\Rightarrow$ **Vượt chi phí, đúng tiến độ** (đáp án B).',
          },
        ],
      },
    ],
  },
  {
    id: 'hk203',
    semester: 'Học kỳ hè năm học 2020–2021 (HK203)',
    shortCode: 'HK203',
    courseCode: 'IM1025',
    examDate: 'HK203 (70 phút)',
    durationMinutes: 70,
    hasOfficialKey: false,
    sourceFiles: ['qlda_final203.pdf'],
    headerNotes: [
      'Gồm 25 câu trắc nghiệm lý thuyết (Câu 1–25) và 2 bài toán lớn (Câu 26–27 PERT, Câu 28–29 Crashing).',
      'Các bài toán sử dụng chữ số cuối MSSV ký hiệu $N$; lời giải dưới đây minh họa và kiểm chứng bằng Python cho $N = 0, 1, 5$.',
    ],
    questions: [
      {
        id: 'hk203-p1',
        numberLabel: 'Câu 1 – 25 (Lý thuyết)',
        points: 4.0,
        chapterTag: 'L.O.1 Tổng hợp',
        inCurrentSyllabus: true,
        topicTag: 'Trắc nghiệm & Đúng/Sai',
        prompt:
          '25 câu hỏi lý thuyết tổng hợp Ch.4–Ch.8 (mỗi câu 1 điểm thang đề gốc; đặc biệt có câu kéo dài tiến độ và câu phân biệt Giám sát / Đánh giá / Kiểm soát).',
        figures: [],
        subQuestions: [
          {
            label: 'Câu 1–5',
            prompt: 'PERT ($D=S$?), họp giai đoạn kết thúc, PP truyền thống, điều kiện tốt tiến độ (SPI), điều kiện tốt chi phí (CV & CPI).',
            answer:
              '• **C1:** $D = S \\Rightarrow P =$ **50%** (B).\n• **C2:** Giai đoạn kết thúc họp với khách hàng thường xuyên hơn? **Đúng** (B) — cần tăng cường truyền thông/nghiệm thu.\n• **C3:** PP truyền thống trình bày **A. Phân tích khác biệt chi phí giữa kế hoạch và thực tế**.\n• **C4:** Tốt tiến độ khi **B. SPI > 1**.\n• **C5:** Tốt chi phí khi **D. Cả CV > 0 và CPI > 1**.',
          },
          {
            label: 'Câu 6–10',
            prompt: 'Đánh giá dự án, kéo dài công tác đường găng, nhiều đường găng, chi phí khi kéo dài 1 đơn vị, Gantt vs Sơ đồ mạng.',
            answer:
              '• **C6:** **C. Đánh giá dự án được thực hiện không thường xuyên nhưng toàn diện.**\n• **C7:** Khi kéo dài tiến độ nên kéo dài công tác trên đường găng trước? **Sai** (A) — phải kéo dài công tác KHÔNG găng có chi phí kéo dài lớn nhất trước.\n• **C8:** **A. Có thể có nhiều hơn một đường Gantt (găng).**\n• **C9:** Kéo dài dự án thêm 1 đv thời gian (chi phí kéo dài 100 USD từ 1,800 USD) ⇒ **B. 1,700 USD** (kéo dài làm giảm chi phí trực tiếp!).\n• **C10:** Cả Gantt và sơ đồ mạng đều xác định được thời gian hoàn thành và dự trữ? **Đúng** (A).',
          },
          {
            label: 'Câu 11–15',
            prompt: 'Dự án lớn dùng Gantt?, bản chất PERT, điều kiện rủi ro chọn CPM hay PERT, định nghĩa WBS, phần mềm dùng AON hay AOA.',
            answer:
              '• **C11:** Dự án lớn nên dùng Gantt hơn sơ đồ mạng? **Sai** (B) — dự án lớn phức tạp nên dùng sơ đồ mạng.\n• **C12:** PERT là **B. Mô hình xác suất, thời gian công việc mô tả bằng hàm phân phối xác suất.**\n• **C13:** Điều kiện rủi ro cao nên dùng **B. PERT**.\n• **C14:** WBS là **B. Chia nhỏ dự án thành các công việc nhỏ dần, chi tiết hơn.**\n• **C15:** Phần mềm hiện nay thường dùng **A. AON**.',
          },
          {
            label: 'Câu 16–20',
            prompt: 'Ưu điểm AON so với AOA, biểu đồ trách nhiệm, cân bằng nguồn lực, mục đích hoạch định, công tác ảo/giả.',
            answer:
              '• **C16:** **A. Không cần các công tác ảo.**\n• **C17:** Biểu đồ trách nhiệm mô tả **B. Trách nhiệm của những người liên quan ứng với các hoạt động dự án.**\n• **C18:** Cân bằng nguồn lực thực hiện bằng cách dịch chuyển trong thời gian dự trữ? **Đúng** (A).\n• **C19:** Mục đích hoạch định: **E. Cả 3 câu trên đều đúng** (ước tính & kiểm soát, huy động vốn, khuyến khích động viên).\n• **C20:** Công tác ảo/giả: **D. Tất cả đều sai** (chỉ có trong AOA, vẽ nét đứt, không phải luôn có dự trữ = 0).',
          },
          {
            label: 'Câu 21–25',
            prompt: 'Rút ngắn tiến độ, hợp đồng bảo hiểm, chọn phát biểu SAI, định nghĩa kiểm soát dự án, thông số EVM xác định trước từ kế hoạch.',
            answer:
              '• **C21:** **A. Rút ngắn công tác trên đường găng có chi phí rút ngắn đơn vị nhỏ nhất.**\n• **C22:** Bảo hiểm là **B. Chuyển giao rủi ro.**\n• **C23 (phát biểu SAI):** **C. Việc kéo dài tiến độ dự án sẽ làm tổng chi phí tăng lên** (không luôn đúng — kéo dài từ trạng thái bị nén sẽ giảm chi phí trực tiếp; câu D mâu thuẫn cũng cần lưu ý nhưng theo slide mục tiêu cân bằng, tính độc đáo & mâu thuẫn các bên đều là đặc trưng).\n• **C24:** Kiểm soát dự án là **B. Thu thập thông tin → so sánh kế hoạch → đưa ra hiệu chỉnh.**\n• **C25:** Thông số xác định trước từ bản kế hoạch: **C. BCWS (PV) — dự chi cho công việc theo kế hoạch.**',
          },
        ],
      },
      {
        id: 'hk203-q26',
        numberLabel: 'Câu 26 – 27 (Bài toán 1 & 2)',
        points: 3.0,
        chapterTag: 'CH5',
        inCurrentSyllabus: true,
        topicTag: 'PERT 11 công tác A–K',
        prompt:
          'Cho dự án gồm 11 công tác $A$–$K$ (đơn vị: ngày). $N$ là chữ số cuối cùng trong MSSV (vd: $N=1 \\Rightarrow 1N=11$, $3N=31$). Tính thời gian hoàn thành kỳ vọng, đường găng (Câu 26) và xác suất hoàn thành trong $3N$ ngày (Câu 27).',
        figures: [
          {
            filename: 'q26_pert_table.png',
            caption: 'Bảng số liệu gốc Câu 26–27 (11 công tác A–K) — Đề HK203.',
          },
        ],
        subQuestions: [
          {
            label: 'Thời gian kỳ vọng $t_e$ & Phương sai',
            prompt: 'Chuyển đổi $(a, m, b) \\to t_e$ và $\\sigma_i^2$ cho toàn bộ 11 công tác.',
            answer:
              '• A: $t_e=13, \\sigma^2=25/9$ · B: $t_e=(66+14N)/6$, với $N\\le 9$ tối đa 32? Kiểm tra $N=1$: $B(6,11,31) \\Rightarrow t_e=13.5$ · C: $t_e=5, \\sigma^2=1$ · D: $t_e=2, \\sigma^2=1/9$ · E: $t_e=10, \\sigma^2=16/9$ · F: $t_e=7, \\sigma^2=4/9$ · G: $t_e=12, \\sigma^2=9$ · H: $t_e=4, \\sigma^2=1/9$ · I: $t_e=5, \\sigma^2=16/9$ · J: $t_e=5, \\sigma^2=16/9$ · K: $t_e=4, \\sigma^2=1$.\n• Các đường chính ($N=0,1,5$): **A–F–I–K = $13+7+5+4 = 29$ ngày** (Găng); A–E–J = 28 ngày; D–G–H–I–K = 27 ngày; B–K = $17.5$ ngày (khi $N=1$).',
          },
          {
            label: 'Kết quả Câu 26 & 27 ($N = 0, 1, 5$)',
            prompt: 'Tính $T_E$, đường găng và $P(T \\le 3N)$ cho các giá trị $N$ đại diện.',
            answer:
              '• **Phương sai đường găng A–F–I–K:** $\\sigma^2 = \\frac{25}{9} + \\frac{4}{9} + \\frac{16}{9} + 1 = 6.00 \\Rightarrow \\sigma = \\sqrt{6} \\approx 2.4495$ ngày.\n• **$N=0$ ($D=30$):** $Z = (30-29)/2.4495 = 0.408 \\Rightarrow P \\approx$ **65.85%**.\n• **$N=1$ ($D=31$):** $Z = (31-29)/2.4495 = 0.816 \\Rightarrow P \\approx$ **79.29%**.\n• **$N=5$ ($D=35$):** $Z = (35-29)/2.4495 = 2.449 \\Rightarrow P \\approx$ **99.28%**.',
          },
        ],
      },
      {
        id: 'hk203-q28',
        numberLabel: 'Câu 28 – 29 (Bài toán 3 & 4)',
        points: 3.0,
        chapterTag: 'CH6',
        inCurrentSyllabus: true,
        topicTag: 'Crashing 5 công tác A–E',
        prompt:
          'Cho dự án gồm 5 công tác $A$–$E$ (đơn vị: tuần, USD). Chi phí bình thường của A là $10N0$ (vd $N=1 \\Rightarrow 1{,}010$ USD). Rút ngắn xuống **14 tuần** (Câu 28) và rút ngắn tối đa (Câu 29).',
        figures: [
          {
            filename: 'q28_crash_table.png',
            caption: 'Bảng số liệu gốc Câu 28–29 (Crashing A–E) — Đề HK203.',
          },
        ],
        subQuestions: [
          {
            label: 'Đường găng ban đầu & Độ dốc',
            prompt: 'Xác định đường găng và chi phí rút ngắn đơn vị (unit crash cost).',
            answer:
              '• Có **2 đường găng song song**: **A–C–E = $4+5+6=15$ tuần** và **A–B–D–E = $4+3+2+6=15$ tuần**.\n• Độ dốc (USD/tuần): B = **50**, E = **80**, C = **200**, D = không rút được, A = $1{,}190 - (1{,}000 + 10N) = 190 - 10N$ (với $N=1 \\Rightarrow 180$ USD/tuần).',
          },
          {
            label: 'Câu 28 ($D = 14$ tuần)',
            prompt: 'Cần rút ngắn công tác nào và tổng chi phí là bao nhiêu?',
            answer:
              'Vì cả 2 đường găng đều đi qua **E** (80 USD/tuần) và **A** ($190-10N$ USD/tuần) mà $80 < 100 \\le 190-10N$ với mọi $N=0..9$ ⇒ **Rút ngắn E xuống 1 tuần** (chi phí tăng thêm 80 USD).\n• $N=0$: Tổng CP = **5,580 USD** · $N=1$: **5,590 USD** · $N=5$: **5,630 USD**.',
          },
          {
            label: 'Câu 29 (Rút ngắn tối đa)',
            prompt: 'Thời gian ngắn nhất có thể và tổng chi phí lúc đó?',
            answer:
              'Rút tối đa: E (1 tuần, +80), A (1 tuần, $190-10N$), đồng thời rút B (2 tuần, +100) & C (2 tuần, +400).\n• **Thời gian ngắn nhất:** $3+3+5 =$ **11 tuần** (2 đường găng đều còn 11 tuần).\n• **Tổng chi phí tại 11 tuần:** **6,270 USD** (giống nhau với mọi $N$, vì toàn bộ công tác có thể rút đều được rút hết!).',
          },
        ],
      },
    ],
  },
  {
    id: 'hk202',
    semester: 'Học kỳ 2 năm học 2020–2021 (HK202)',
    shortCode: 'HK202',
    courseCode: 'IM1025',
    examDate: '16/08/2021 (13:00)',
    durationMinutes: 60,
    hasOfficialKey: true,
    sourceFiles: ['IM1025_Cuoiki_HK202.pdf', 'DapAn_HK202_CuoiKy.pdf'],
    headerNotes: [
      'Gồm 20 câu trắc nghiệm lý thuyết (15 phút) + 4 bài toán tự luận điền bảng (45 phút): AON (30đ), EVM (20đ), PERT (15đ), Nguồn lực (20đ).',
      'Có ĐÁP ÁN CHÍNH THỨC của khoa Quản lý Công nghiệp (`DapAn_HK202_CuoiKy.pdf`) — đã đối chiếu khớp 100% bằng Python!',
    ],
    questions: [
      {
        id: 'hk202-p1',
        numberLabel: 'Phần Trắc nghiệm (20 câu)',
        points: 1.5,
        chapterTag: 'L.O.1 Tổng hợp',
        inCurrentSyllabus: true,
        topicTag: '20 câu L.O.1.1 chính thức',
        prompt:
          '20 câu trắc nghiệm & Đúng/Sai trong phần thi 15 phút đầu giờ HK202 (mẫu đề xuất hiện lặp lại rất nhiều trong các kỳ sau).',
        figures: [],
        subQuestions: [
          {
            label: 'Câu 1–5',
            prompt: 'SMART, mục đích cân bằng nguồn lực, chọn công tác rút ngắn, công tác ảo, James Lewis (symmetrical system).',
            answer:
              '• **C1 (SMART):** **b.** Cụ thể (Specific) – Đo được (Measurable) – Phân công được (Assignable) – Thực tiễn (Realistic) – Hạn chế thời gian (Time-bound).\n• **C2 (KHÔNG phải mục đích cân bằng NL):** **a.** Tạo thêm việc làm cho xã hội từ việc thực hiện dự án.\n• **C3 (Rút ngắn):** **a.** Nằm trên đường găng, có chi phí rút ngắn đơn vị nhỏ nhất.\n• **C4 (Công tác ảo):** **c.** Chỉ tồn tại trong sơ đồ mạng dạng AOA.\n• **C5 (Lewis: hệ thống đối xứng ổn định nhất):** **Đúng** (theo *Mastering Project Management*, Lewis nhấn mạnh cân bằng giữa kỹ thuật và con người / đối xứng).',
          },
          {
            label: 'Câu 6–10',
            prompt: 'Đánh giá hiệu suất kết thúc, PERT (D=S), định nghĩa WBS, sơ đồ AOA, hoạch định chỉ làm 1 lần?',
            answer:
              '• **C6 (KHÔNG nên khi đánh giá hiệu suất):** **b.** So sánh hiệu suất giữa các cá nhân trong nhóm dự án với nhau.\n• **C7 (D = S):** **b.** Xác suất hoàn thành dự án = 50%.\n• **C8 (WBS):** **b.** Chia nhỏ dự án thành các công việc nhỏ dần, với mức độ chi tiết, cụ thể hơn.\n• **C9 (Sơ đồ AOA):** **a.** Có thể có nhiều đường găng.\n• **C10 (Hoạch định chỉ 1 lần):** **b. Sai.**',
          },
          {
            label: 'Câu 11–15',
            prompt: 'Tư duy hệ thống vs tuyến tính, tiêu chí PTSC của Lewis, nhược điểm PP truyền thống, thời gian trong PERT, phản hồi tư duy hệ thống.',
            answer:
              '• **C11 (Giống nhau là tính phản hồi):** **b. Sai** (phản hồi là điểm khác biệt cốt lõi).\n• **C12 (Lewis: PTSC không đạt chắc chắn thất bại):** **a. Sai** (dự án cần cân bằng đánh đổi P-T-S-C theo thỏa thuận khách hàng; theo note biên soạn đề thi gốc, câu này được ghi chú cẩn thận để tránh hiểu sai tuyệt đối).\n• **C13 (Nhược điểm PP truyền thống):** **a.** Không phản ánh được tiến độ ứng với chi phí của dự án.\n• **C14 (Thời gian trong PERT):** **a.** Tuân theo hàm phân phối xác suất.\n• **C15 (Tư duy hệ thống PHẢI có phản hồi):** **a. Đúng.**',
          },
          {
            label: 'Câu 16–20',
            prompt: 'Nhiều đường găng?, bảo hiểm rủi ro, sơ đồ Gantt, đánh giá hiệu suất chính xác, trường hợp thường thấy khi kết thúc dự án.',
            answer:
              '• **C16 (Nhiều hơn 1 đường găng):** **a. Đúng.**\n• **C17 (Bảo hiểm):** **b. Chuyển giao rủi ro.**\n• **C18 (Sơ đồ Gantt):** **c. Các phát biểu đều sai** (vì A và D đảo trục, B sai vì Gantt thấy rõ tổng thời gian).\n• **C19 (Đánh giá hiệu suất):** **d.** Thời gian, chi phí, tiêu chuẩn kỹ thuật là 3 khía cạnh đo lường hiệu suất nhóm (lưu ý File 222 chép nhầm nhưng đáp án chuẩn từ slides nhấn mạnh 3 trụ cột T-C-Q).\n• **C20 (Kết thúc dự án thường thấy):** **d. Bị kéo dài.**',
          },
        ],
      },
      {
        id: 'hk202-bai1',
        numberLabel: 'Bài toán 1 (30đ thang đề)',
        points: 3.0,
        chapterTag: 'CH4',
        inCurrentSyllabus: true,
        topicTag: 'Sơ đồ mạng AON / CPM',
        prompt:
          'Cho sơ đồ mạng AON của một dự án như hình vẽ. Với $n = 6$ nếu số cuối MSSV chẵn ($0,2,4,6,8$) và $n = 7$ nếu số cuối MSSV lẻ ($1,3,5,7,9$).',
        figures: [
          {
            filename: 'bai1_aon.png',
            caption: 'Sơ đồ mạng AON gốc Bài toán 1 — Đề HK202.',
          },
        ],
        subQuestions: [
          {
            label: 'Điền bảng 12 câu (n = 6 chẵn)',
            points: 1.5,
            prompt: 'ES(D), ES(C), ES(F), ES(G), LF(C), LF(E), LF(A), SL(A), SL(G), SL(H), Đường găng, Tổng thời gian.',
            answer:
              '• ES(D) = **6** · ES(C) = **4** · ES(F) = **9** · ES(G) = **11**\n• LF(C) = **6** · LF(E) = **12** · LF(A) = **4**\n• SL(A) = **0** · SL(G) = **1** · SL(H) = **0**\n• **Đường găng:** **ACDFH** và **BDFH** (2 đường găng!) · **Tổng thời gian:** **16 ngày**.',
          },
          {
            label: 'Điền bảng 12 câu (n = 7 lẻ)',
            points: 1.5,
            prompt: 'ES(D), ES(C), ES(F), ES(G), LF(C), LF(E), LF(A), SL(A), SL(G), SL(H), Đường găng, Tổng thời gian.',
            answer:
              '• ES(D) = **7** · ES(C) = **4** · ES(F) = **10** · ES(G) = **12**\n• LF(C) = **7** · LF(E) = **13** · LF(A) = **5**\n• SL(A) = **1** · SL(G) = **1** · SL(H) = **0**\n• **Đường găng:** **BDFH** (duy nhất) · **Tổng thời gian:** **17 ngày**.',
          },
        ],
      },
      {
        id: 'hk202-bai2',
        numberLabel: 'Bài toán 2 (20đ thang đề)',
        points: 2.0,
        chapterTag: 'CH7',
        inCurrentSyllabus: true,
        topicTag: 'EVM theo từng công tác (Dự án Alpha)',
        prompt:
          'Cho thông tin dự án **Alpha** tại thời điểm báo cáo **tuần 4** (như hình). $N$ là chữ số cuối trong MSSV ($PV_A = 4N0 = 400 + 10N$).',
        figures: [
          {
            filename: 'bai2_evm_table.png',
            caption: 'Bảng số liệu gốc Dự án Alpha (EVM) — Đề HK202.',
          },
        ],
        subQuestions: [
          {
            label: 'Câu 1–4 (Riêng công tác A & C)',
            points: 0.8,
            prompt: 'Sai lệch chi phí của A ($CV_A$), nhận xét; sai lệch tiến độ của C ($SV_C$), nhận xét tại tuần 4.',
            answer:
              '• **$CV_A = EV_A - AC_A = (400+10N) - 450 = 10N - 50$:**\n  - $N=0..4$: âm (vượt chi phí)\n  - $N=5$: **0** (đúng chi phí)\n  - $N=6..9$: dương (dưới mức chi phí).\n• **$SV_C = EV_C - PV_C = 700(0.75) - 700(4/7) = 525 - 400 = +125$ USD** (không phụ thuộc $N$) ⇒ **Vượt tiến độ.**',
          },
          {
            label: 'Câu 5–8 (Toàn dự án tại tuần 4)',
            points: 0.6,
            prompt: 'CV, SV toàn dự án và nhận xét (chú ý công tác E phụ thuộc A dài 3 tuần nên đến tuần 4 kế hoạch của E đạt 1/3).',
            answer:
              '• $PV_{\\text{tổng}} = (400+10N) + 240 + 400 + 0 + 200 + 1000 = 2{,}240 + 10N$\n• $EV_{\\text{tổng}} = (400+10N) + 240 + 525 + 0 + 0 + 800 = 1{,}965 + 10N$\n• $AC_{\\text{tổng}} = 450 + 250 + 700 + 0 + 0 + 1000 = 2{,}400$\n• **$CV = EV - AC = -435 + 10N$** (vd: $N=0 \\to -435$, $N=4 \\to -395$, $N=9 \\to -345$) ⇒ **Vượt chi phí (mọi $N$)**.\n• **$SV = EV - PV = -275$** (mọi $N$) ⇒ **Trễ tiến độ (mọi $N$)**.',
          },
          {
            label: 'Câu 9–10 (ETC & EACf)',
            points: 0.6,
            prompt: 'Tính ETC và EACf cho toàn dự án (đối chiếu đáp án chính thức).',
            answer:
              'Với $BAC = 3{,}340 + 10N$, $CPI = EV/2400$:\n• **$N=0$:** $ETC = 1{,}679.39$ · $EAC = 4{,}079.39$\n• **$N=4$:** $ETC = 1{,}645.89$ · $EAC = 4{,}045.89$\n• **$N=5$:** $ETC = 1{,}637.72$ · $EAC = 4{,}037.72$\n• **$N=9$:** $ETC = 1{,}605.84$ · $EAC = 4{,}005.84$.\n*(Khớp chính xác 100% với bảng đáp án `DapAn_HK202_CuoiKy.pdf`.)*',
          },
        ],
      },
      {
        id: 'hk202-bai3',
        numberLabel: 'Bài toán 3 (15đ thang đề)',
        points: 1.5,
        chapterTag: 'CH5',
        inCurrentSyllabus: true,
        topicTag: 'PERT (Dự án Beta)',
        prompt:
          'Cho dự án **Beta** như bảng. $n=2$ nếu số cuối MSSV chẵn ($0,2,4,6,8$), $n=4$ nếu số cuối MSSV lẻ ($1,3,5,7,9$). Tính $T_E$, $Z$ và xác suất hoàn thành trong $1n$ ngày.',
        figures: [
          {
            filename: 'bai3_pert_table.png',
            caption: 'Bảng số liệu gốc Dự án Beta (PERT) — Đề HK202.',
          },
        ],
        subQuestions: [
          {
            label: 'Kết quả chính thức (Bài 3)',
            prompt: 'Tính $T_E$, $\\sigma_{DA}$, $Z$ và $P(T \\le 1n)$ cho cả hai trường hợp chẵn/lẻ.',
            answer:
              '• $t_e$: A=2, B=5, C=3, D=4, E=8, F=6. **Đường găng:** A–C–E ⇒ **$T_E = 13$ ngày**.\n• Phương sai đường găng: $\\sigma_{DA}^2 = 0 + (2/6)^2 + (4/6)^2 = 20/36 = 5/9 \\approx 0.5556 \\Rightarrow \\sigma_{DA} \\approx 0.7454$ ngày.\n• **Chẵn ($n=2, D=12$):** $Z = (12-13)/0.7454 =$ **−1.34** ⇒ $P \\approx$ **9%**.\n• **Lẻ ($n=4, D=14$):** $Z = (14-13)/0.7454 =$ **+1.34** ⇒ $P \\approx$ **91%**.',
          },
        ],
      },
      {
        id: 'hk202-bai4',
        numberLabel: 'Bài toán 4 (20đ thang đề)',
        points: 2.0,
        chapterTag: 'CH6',
        inCurrentSyllabus: true,
        topicTag: 'Biểu đồ phụ tải nguồn lực (Dự án Alpha)',
        prompt:
          'Cho dự án Alpha với thời gian (tuần) và số công lao động/tuần như bảng. Xác định đường găng, thời gian dự án, nhu cầu nguồn lực cao nhất & thấp nhất khi chưa điều hòa.',
        figures: [
          {
            filename: 'bai4_resource_table.png',
            caption: 'Bảng số liệu gốc Dự án Alpha (Nguồn lực) — Đề HK202.',
          },
        ],
        subQuestions: [
          {
            label: 'Lời giải chính thức (4 ý)',
            prompt: 'Đường găng, tổng thời gian, đỉnh cao nhất & đáy thấp nhất trước khi điều hòa.',
            answer:
              '• **1. Đường găng:** **C–D**\n• **2. Tổng thời gian:** **9 tuần**\n• Phụ tải triển khai sớm theo từng tuần:\n  - Tuần 1–2: A(5)+B(2)+C(4)+F(3) = **14 công/tuần**\n  - Tuần 3: A(5)+C(4)+F(3) = 12\n  - Tuần 4: E(4)+C(4)+F(3) = 11\n  - Tuần 5–6: E(4)+C(4) = 8\n  - Tuần 7: C(4) = 4\n  - Tuần 8–9: D(3) = **3 công/tuần**\n• **3. Cao nhất:** **14 công (Tuần 1 & 2)**.\n• **4. Thấp nhất:** **3 công (Tuần 8 & 9)**.',
          },
        ],
      },
    ],
  },
];
