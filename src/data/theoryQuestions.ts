import type { Question } from '../types';

export const THEORY_QUESTIONS: Question[] = [
  {
    "id": "ql-lt-001",
    "syllabusCode": "LT-001",
    "chapter": "CH4",
    "subtopic": "Tiêu chuẩn SMART",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 1,
    "source": "Đề HK202 Câu 1 / File 222",
    "prompt": "Tiêu chuẩn **SMART** dùng để đánh giá mục tiêu của dự án trong giáo trình IM1025 HCMUT là:",
    "options": [
      "Đặc biệt (Special) – Đo được (Measurable) – Có thể định giá (Assessable) – Thực tiễn (Realistic) – Hạn chế thời gian (Time-bound)",
      "Cụ thể (Specific) – Đo được (Measurable) – Phân công được (Assignable) – Thực tiễn (Realistic) – Hạn chế thời gian (Time-bound)",
      "Cụ thể (Specific) – Đo được (Measurable) – Có thể định giá (Assessable) – Thực tiễn (Realistic) – Hạn chế thời gian (Time-bound)",
      "Đặc biệt (Special) – Đo được (Measurable) – Phân công được (Assignable) – Thực tiễn (Realistic) – Hạn chế thời gian (Time-bound)"
    ],
    "correctIndex": 1,
    "explanation": "Trong slide Ch.4 & File ôn tập 222, SMART gồm: **S**pecific, **M**easurable, **A**ssignable, **R**ealistic, **T**ime-bound.",
    "tip": "Nhớ cặp bẫy kinh điển: `Specific` (không phải Special) và `Assignable` (không phải Assessable)."
  },
  {
    "id": "ql-lt-002",
    "syllabusCode": "LT-002",
    "chapter": "CH4",
    "subtopic": "Bản chất hoạch định",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 1,
    "source": "Đề HK202 C10 / HK211 P1 C1",
    "prompt": "Hoạch định (lập kế hoạch) là sự kiện chỉ thực hiện **1 lần** trong suốt toàn bộ thời gian thực hiện dự án.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correctIndex": 1,
    "explanation": "**Sai.** Hoạch định được thực hiện trước khi triển khai và **luôn được cập nhật, điều chỉnh** trong suốt quá trình thực hiện dự án.",
    "tip": "Thấy chữ 'chỉ thực hiện 1 lần' đối với hoạch định ⇒ chọn **Sai** ngay!"
  },
  {
    "id": "ql-lt-003",
    "syllabusCode": "LT-003",
    "chapter": "CH4",
    "subtopic": "Định nghĩa WBS",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 1,
    "source": "Đề HK202 C8 / HK203 C14",
    "prompt": "**WBS** (Cấu trúc phân việc) là phương pháp xác định có hệ thống các công việc của một dự án bằng cách:",
    "options": [
      "Phân công công việc cho từng cá nhân nhờ vào ma trận trách nhiệm",
      "Áp dụng kỹ thuật phân tích CPM/PERT để xác định thời gian hoàn thành dự án",
      "Dùng tiêu chuẩn SMART đánh giá mục tiêu dự án",
      "Chia nhỏ dự án thành các công việc nhỏ dần, với mức độ chi tiết, cụ thể hơn"
    ],
    "correctIndex": 3,
    "explanation": "WBS (Work Breakdown Structure) phân rã phạm vi dự án thành các gói công việc nhỏ hơn, dễ ước lượng thời gian, chi phí và kiểm soát.",
    "tip": "WBS gắn với **công việc** (chia nhỏ công việc), không phải nhân sự hay CPM.",
    "figureId": "fig_ch4_wbs"
  },
  {
    "id": "ql-lt-004",
    "syllabusCode": "LT-004",
    "chapter": "CH4",
    "subtopic": "WBS vs Sơ đồ tổ chức",
    "kind": "theory",
    "frequency": "Hay ra",
    "roadmapDay": 1,
    "source": "File 222 Đề 2 C1",
    "prompt": "Cấu trúc phân việc **WBS** thì tương tự như sơ đồ tổ chức của một dự án.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correctIndex": 1,
    "explanation": "**Sai.** WBS tổ chức và phân chia **công việc cần làm**, trong khi sơ đồ tổ chức tập trung vào **cơ cấu nhân sự và vai trò quản lý**.",
    "tip": "Đừng nhầm lẫn giữa WBS (công việc) và OBS (nhân sự)."
  },
  {
    "id": "ql-lt-005",
    "syllabusCode": "LT-005",
    "chapter": "CH4",
    "subtopic": "Công tác ảo (Dummy)",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 1,
    "source": "Đề HK202 C4 / File 222 Đề 1 C10",
    "prompt": "Công tác ảo (công tác giả / dummy activity) **chỉ tồn tại** trong:",
    "options": [
      "Tất cả các dạng sơ đồ",
      "Sơ đồ mạng dạng AOA",
      "Sơ đồ mạng dạng AON",
      "Sơ đồ Gantt"
    ],
    "correctIndex": 1,
    "explanation": "Công tác ảo có thời gian $t=0$, không tốn tài nguyên, chỉ xuất hiện trong **AOA** để biểu diễn quan hệ phụ thuộc logic.",
    "tip": "Chính vì không cần công tác ảo nên **AON** được dùng phổ biến hơn trong phần mềm."
  },
  {
    "id": "ql-lt-006",
    "syllabusCode": "LT-006",
    "chapter": "CH4",
    "subtopic": "Ưu điểm AON so với AOA",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 1,
    "source": "Đề HK203 C16",
    "prompt": "Ưu điểm nổi bật của sơ đồ mạng **AON** so với **AOA** là:",
    "options": [
      "Không cần sử dụng các công tác ảo",
      "Không cần xem xét thời gian dự trữ",
      "Không cần xem xét thứ tự trước sau",
      "Chỉ dùng cho dự án nhỏ và đơn giản"
    ],
    "correctIndex": 0,
    "explanation": "Trong AON, công tác đặt ở nút nên mối quan hệ trước–sau được nối thẳng bằng mũi tên, **không cần công tác ảo**.",
    "tip": "Nhắc tới phần mềm (MS Project, Primavera) ⇒ ưu tiên **AON**."
  },
  {
    "id": "ql-lt-007",
    "syllabusCode": "LT-007",
    "chapter": "CH4",
    "subtopic": "Phần mềm lập tiến độ",
    "kind": "theory",
    "frequency": "Hay ra",
    "roadmapDay": 1,
    "source": "Đề HK203 C15",
    "prompt": "Ngày nay, các phần mềm quản lý dự án phổ biến thường sử dụng dạng sơ đồ mạng nào nhiều hơn?",
    "options": [
      "AOA (Activity-on-Arrow)",
      "Cả hai như nhau",
      "Chỉ dùng biểu đồ mốc thời gian",
      "AON (Activity-on-Node)"
    ],
    "correctIndex": 3,
    "explanation": "Hầu hết phần mềm (như Microsoft Project) dùng **AON** vì dễ vẽ, dễ thể hiện quan hệ FS/SS/FF/SF và không cần công tác ảo.",
    "tip": "File ôn tập 222 cũng ghi rõ AOA giảm tải, tập trung **AON**."
  },
  {
    "id": "ql-lt-008",
    "syllabusCode": "LT-008",
    "chapter": "CH4",
    "subtopic": "Công tác chờ",
    "kind": "theory",
    "frequency": "Hay ra",
    "roadmapDay": 1,
    "source": "File 222 Đề 1 C12",
    "prompt": "______ là công tác **không cần tài nguyên** mà **chỉ cần thời gian**.",
    "options": [
      "Công tác găng",
      "Công tác phụ",
      "Công tác chờ",
      "Công tác ảo (giả)"
    ],
    "correctIndex": 2,
    "explanation": "Công tác chờ (ví dụ: chờ bê tông đông kết, chờ sơn khô) tốn thời gian nhưng không tiêu hao tài nguyên. Khác với công tác ảo (không tốn cả thời gian lẫn tài nguyên).",
    "tip": "Phân biệt: **Ảo** = 0 TG + 0 NL · **Chờ** = có TG + 0 NL."
  },
  {
    "id": "ql-lt-009",
    "syllabusCode": "LT-009",
    "chapter": "CH4",
    "subtopic": "Thời gian dự trữ công tác ảo",
    "kind": "theory",
    "frequency": "Hay ra",
    "roadmapDay": 1,
    "source": "File 222 Đề 1 C11 / HK203 C20",
    "prompt": "Phát biểu nào đúng về **thời gian dự trữ của công tác ảo**?",
    "options": [
      "Bằng thời gian của công tác ngay trước nó",
      "Không có ý nghĩa vì công tác ảo không có thực trong thực tế",
      "Luôn luôn bằng 0",
      "Biểu diễn bằng mũi tên đỏ trong sơ đồ Gantt"
    ],
    "correctIndex": 1,
    "explanation": "Công tác ảo chỉ mang tính logic kỹ thuật (vẽ nét đứt trong AOA), không tồn tại thực nên dự trữ của nó không có ý nghĩa quản lý.",
    "tip": "Đừng nhầm rằng công tác ảo luôn có dự trữ = 0!"
  },
  {
    "id": "ql-lt-010",
    "syllabusCode": "LT-010",
    "chapter": "CH4",
    "subtopic": "Sơ đồ Gantt — Chọn công cụ",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 1,
    "source": "File 222 Đề 1 C1",
    "prompt": "Đối với một dự án mà các công tác thực hiện **đơn giản và dễ hiểu**, ta NÊN sử dụng công cụ hoạch định nào?",
    "options": [
      "Sơ đồ thanh ngang (Sơ đồ Gantt)",
      "Sơ đồ mạng AOA phức tạp",
      "Mô phỏng PERT Monte Carlo",
      "Kiểm toán sau dự án"
    ],
    "correctIndex": 0,
    "explanation": "Sơ đồ Gantt trực quan, dễ đọc, phù hợp dự án đơn giản. Với dự án lớn phức tạp nên dùng sơ đồ mạng (AON/CPM/PERT).",
    "tip": "Đơn giản ⇒ **Gantt** · Phức tạp ⇒ **Mạng** · Nhiều rủi ro ⇒ **PERT**."
  },
  {
    "id": "ql-lt-011",
    "syllabusCode": "LT-011",
    "chapter": "CH4",
    "subtopic": "Sơ đồ Gantt — Quy ước trục",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 1,
    "source": "Đề HK202 C18 / File 222 Đề 3 C5",
    "prompt": "Trên sơ đồ Gantt của một dự án, phát biểu nào dưới đây là ĐÚNG?",
    "options": [
      "Các công việc được biểu diễn trên trục hoành",
      "Thời gian thực hiện các công việc được biểu diễn trên trục tung",
      "Không cho thấy rõ tổng thời gian thực hiện các công việc",
      "Tất cả các phát biểu còn lại đều sai"
    ],
    "correctIndex": 3,
    "explanation": "Trên sơ đồ Gantt: **trục tung** là công việc, **trục hoành** là thời gian, và nó **cho thấy rõ** tổng thời gian thực hiện dự án.",
    "tip": "Bẫy đảo trục rất hay ra! Hãy nhớ trực quan: thanh ngang nằm ngang theo **thời gian**.",
    "figureId": "fig_ch4_gantt"
  },
  {
    "id": "ql-lt-012",
    "syllabusCode": "LT-012",
    "chapter": "CH4",
    "subtopic": "Sơ đồ Gantt — Triển khai sớm/trễ",
    "kind": "theory",
    "frequency": "Hay ra",
    "roadmapDay": 1,
    "source": "File 222 Đề 3 C27",
    "prompt": "Sơ đồ Gantt có thể được biểu diễn theo 2 phương thức: **triển khai sớm** và **triển khai chậm (trễ)**.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correctIndex": 0,
    "explanation": "**Đúng.** Chênh lệch giữa thanh triển khai sớm và trễ giúp nhìn thấy trực quan thời gian dự trữ của từng công tác.",
    "tip": "Công tác không dịch chuyển được giữa sớm và trễ chính là công tác găng."
  },
  {
    "id": "ql-lt-013",
    "syllabusCode": "LT-013",
    "chapter": "CH4",
    "subtopic": "Dự trữ tổng (Total Float)",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 1,
    "source": "Đề HK211 P1 C2",
    "prompt": "Thời gian mà một công tác có thể bị trễ nhưng **không làm ảnh hưởng đến thời gian hoàn thành dự án** được gọi là:",
    "options": [
      "Thời gian dự trữ găng",
      "Thời gian dự trữ tổng",
      "Thời gian dự trữ tự do",
      "Thời gian dự trữ độc lập"
    ],
    "correctIndex": 1,
    "explanation": "Dự trữ tổng $TF = LS - ES = LF - EF$ là khoảng trễ tối đa của một công tác mà không làm lùi ngày kết thúc toàn dự án.",
    "tip": "Liên quan **toàn dự án** ⇒ Dự trữ **tổng**. Chỉ liên quan **ES công tác sau** ⇒ Dự trữ **tự do**."
  },
  {
    "id": "ql-lt-014",
    "syllabusCode": "LT-014",
    "chapter": "CH4",
    "subtopic": "Nhiều đường găng",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 1,
    "source": "Đề HK202 C16 / HK203 C8",
    "prompt": "Một dự án có thể có **nhiều hơn 1 đường găng** (đường Gantt).",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correctIndex": 0,
    "explanation": "**Đúng.** Khi có ≥ 2 chuỗi công tác từ đầu đến cuối cùng đạt độ dài lớn nhất $T_E$, tất cả đều là đường găng.",
    "tip": "Ví dụ thực tế: HK202 (n=6) có 2 đường găng ACDFH & BDFH; HK203 có 2 đường ACE & ABDE."
  },
  {
    "id": "ql-lt-015",
    "syllabusCode": "LT-015",
    "chapter": "CH4",
    "subtopic": "Dự trữ các công tác nối tiếp",
    "kind": "theory",
    "frequency": "Hay ra",
    "roadmapDay": 1,
    "source": "File 222 Đề 1 C9",
    "prompt": "\"Trong sơ đồ mạng, thời gian dự trữ của các công tác nối tiếp nhau là **độc lập** với nhau.\" Phát biểu này là:",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correctIndex": 1,
    "explanation": "**Sai.** Nếu công tác trước dùng hết thời gian dự trữ của nó thì công tác sau sẽ **mất luôn phần dự trữ dùng chung đó**.",
    "tip": "Các công tác trên cùng một đường phụ **chia sẻ** chung thời gian dự trữ tổng!"
  },
  {
    "id": "ql-lt-016",
    "syllabusCode": "LT-016",
    "chapter": "CH4",
    "subtopic": "4 tiêu chuẩn hoạch định thành công",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 1,
    "source": "File 222 Đề 1 C14 / Slide Ch.4",
    "prompt": "Bốn tiêu chuẩn chính đánh giá việc hoạch định dự án thành công gồm:",
    "options": [
      "Chi phí – Tiến độ – Chất lượng – Nhân sự",
      "Khởi đầu – Hoạch định – Thực hiện – Kết thúc",
      "Nội dung – Có thể hiểu được – Có thể thay đổi được – Có thể sử dụng được",
      "Cụ thể – Đo được – Thực tiễn – Hạn chế thời gian"
    ],
    "correctIndex": 2,
    "explanation": "Theo Slide Ch.4: một kế hoạch tốt phải đảm bảo đủ **Nội dung**, **Dễ hiểu**, **Linh hoạt thay đổi**, và **Dùng được trong thực tế**.",
    "tip": "Đừng nhầm với SMART (đánh giá mục tiêu) hay 4 giai đoạn vòng đời!"
  },
  {
    "id": "ql-lt-017",
    "syllabusCode": "LT-017",
    "chapter": "CH4",
    "subtopic": "Biểu đồ trách nhiệm",
    "kind": "theory",
    "frequency": "Hay ra",
    "roadmapDay": 1,
    "source": "Đề HK203 C17 / File 222 Đề 1 C20",
    "prompt": "Công cụ nào sau đây cho thấy sự liên kết giữa **con người (các bên liên quan)** và **nhiệm vụ** trong dự án?",
    "options": [
      "Biểu đồ mốc thời gian",
      "Biểu đồ / Ma trận trách nhiệm",
      "Cấu trúc phân việc (WBS)",
      "Sơ đồ Gantt"
    ],
    "correctIndex": 1,
    "explanation": "Biểu đồ/Ma trận trách nhiệm (Responsibility Matrix) ánh xạ từng gói công việc WBS với người/nhóm chịu trách nhiệm.",
    "tip": "Nhắc tới liên kết người ↔ việc ⇒ chọn **Ma trận trách nhiệm**."
  },
  {
    "id": "ql-lt-018",
    "syllabusCode": "LT-018",
    "chapter": "CH4",
    "subtopic": "Bước đầu tiên hoạch định",
    "kind": "theory",
    "frequency": "Hay ra",
    "roadmapDay": 1,
    "source": "Đề HK211 P1 C4 & C10",
    "prompt": "Bước đầu tiên trong quá trình định nghĩa và hoạch định dự án là:",
    "options": [
      "Xác định phạm vi / mục tiêu sẽ chuyển giao cho khách hàng",
      "Thiết lập đường ngân sách cơ sở",
      "Xây dựng cấu trúc phân việc WBS",
      "Lập biểu đồ phụ tải nguồn lực"
    ],
    "correctIndex": 0,
    "explanation": "Luôn phải xác định rõ **mục tiêu & phạm vi dự án** trước khi chia nhỏ WBS, ước lượng ngân sách hay phân bổ nguồn lực.",
    "tip": "Mục tiêu/Phạm vi → WBS → Ước lượng → Lịch biểu → Ngân sách."
  },
  {
    "id": "ql-lt-019",
    "syllabusCode": "LT-019",
    "chapter": "CH4",
    "subtopic": "Tư duy hệ thống — Phản hồi",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 1,
    "source": "Đề HK202 C15 / File 222 Đề 3 C6",
    "prompt": "Theo tác giả James Lewis, tư duy hệ thống (Systems Thinking) **PHẢI** bao gồm các phản hồi (feedback) để tạo thành vòng tuần hoàn.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correctIndex": 0,
    "explanation": "**Đúng.** Đặc trưng cốt lõi của tư duy hệ thống là vòng lặp phản hồi (feedback loop) giữa các thành phần.",
    "tip": "Tư duy hệ thống = **có phản hồi** · Tư duy tuyến tính = **không có phản hồi**."
  },
  {
    "id": "ql-lt-020",
    "syllabusCode": "LT-020",
    "chapter": "CH4",
    "subtopic": "Tư duy hệ thống vs tuyến tính",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 1,
    "source": "Đề HK202 C11 / File 222 Đề 3 C10",
    "prompt": "Điểm **giống nhau** giữa tư duy hệ thống (Systems Thinking) và tư duy tuyến tính (Linear Thinking) là tính chất phản hồi.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correctIndex": 1,
    "explanation": "**Sai.** Tính phản hồi là điểm **khác nhau** cơ bản nhất: tư duy hệ thống có phản hồi, tư duy tuyến tính không có.",
    "tip": "Đề rất hay tráo chữ 'khác nhau' thành 'giống nhau'!"
  },
  {
    "id": "ql-lt-021",
    "syllabusCode": "LT-021",
    "chapter": "CH4",
    "subtopic": "Thông tin đầu vào lập tiến độ",
    "kind": "theory",
    "frequency": "Hay ra",
    "roadmapDay": 1,
    "source": "File 222 Đề 3 C26 / Slide Ch.4",
    "prompt": "Các thông tin **đầu vào** cho quá trình lập tiến độ dự án bao gồm:",
    "options": [
      "Báo cáo tài chính và hồ sơ thanh lý hợp đồng",
      "Cấu trúc phân việc (WBS), mối quan hệ giữa các công tác, thời gian thực hiện các công tác",
      "Đường găng, biểu đồ nguồn lực, báo cáo kiểm toán",
      "Chỉ cần tổng ngân sách và ngày kết thúc dự kiến"
    ],
    "correctIndex": 1,
    "explanation": "Theo Slide Ch.4 (slide 45): đầu vào lập tiến độ gồm danh sách công tác (WBS), quan hệ logic, thời gian và nguồn lực mỗi công tác.",
    "tip": "Đường găng & tổng thời gian là **đầu ra**, không phải đầu vào."
  },
  {
    "id": "ql-lt-022",
    "syllabusCode": "LT-022",
    "chapter": "CH4",
    "subtopic": "4 phương pháp hoạch định",
    "kind": "theory",
    "frequency": "Hay ra",
    "roadmapDay": 1,
    "source": "File 222 Đề 1 C15",
    "prompt": "Bốn phương pháp/công cụ phổ biến được sử dụng trong hoạch định dự án là:",
    "options": [
      "Biểu đồ mốc thời gian, sơ đồ Gantt, cấu trúc phân việc (WBS), sơ đồ mạng",
      "Đấu thầu, hợp đồng, tuyển dụng, quảng bá",
      "Kiểm toán, thẩm định, thanh lý, chuyển giao",
      "FMEA, EV, AC, PV"
    ],
    "correctIndex": 0,
    "explanation": "Đây là 4 công cụ hoạch định cốt lõi trong Chương 4 (Milestone, Gantt, WBS, Network).",
    "tip": "Nhớ đủ 4 công cụ: **Mốc – Gantt – WBS – Mạng**."
  },
  {
    "id": "ql-lt-023",
    "syllabusCode": "LT-023",
    "chapter": "CH4",
    "subtopic": "4 chức năng quản lý",
    "kind": "theory",
    "frequency": "Đã ra",
    "roadmapDay": 1,
    "source": "File 222 Đề 3 C23",
    "prompt": "Bốn chức năng cơ bản của quản lý là:",
    "options": [
      "Thiết kế, thi công, nghiệm thu, bảo trì",
      "Mua sắm, sản xuất, bán hàng, kế toán",
      "Ý tưởng, chọn dự án, lập lịch, thanh lý",
      "Hoạch định, tổ chức, lãnh đạo, kiểm tra"
    ],
    "correctIndex": 3,
    "explanation": "Chu trình quản lý kinh điển: Planning – Organizing – Leading – Controlling (POLC).",
    "tip": "Ghi nhớ: **Hoạch – Tổ – Lãnh – Kiểm**."
  },
  {
    "id": "ql-lt-024",
    "syllabusCode": "LT-024",
    "chapter": "CH4",
    "subtopic": "Cấu trúc dự án quy mô lớn",
    "kind": "theory",
    "frequency": "Đã ra",
    "roadmapDay": 1,
    "source": "File 222 Đề 1 C6",
    "prompt": "Đối với các dự án có **quy mô lớn, độ phức tạp cao** và ý nghĩa quan trọng đối với tổ chức, loại hình tổ chức nào thích hợp nhất?",
    "options": [
      "Không cần cơ cấu tổ chức",
      "Thuê ngoài toàn bộ việc quản lý",
      "Cấu trúc dự án (chuyên trách)",
      "Cấu trúc chức năng thuần túy"
    ],
    "correctIndex": 2,
    "explanation": "Cấu trúc chuyên trách (Projectized) trao quyền tập trung cho PM và nhân sự toàn thời gian, phù hợp dự án lớn, phức tạp, ưu tiên cao.",
    "tip": "Dự án lớn, phức tạp, cấp bách ⇒ **Cấu trúc dự án**."
  },
  {
    "id": "ql-lt-025",
    "syllabusCode": "LT-025",
    "chapter": "CH5",
    "subtopic": "Bảo hiểm & Chuyển giao rủi ro",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 2,
    "source": "Đề HK202 C17 / HK203 C22",
    "prompt": "Việc ký hợp đồng với các công ty **bảo hiểm** là giải pháp để:",
    "options": [
      "Giảm thiểu rủi ro",
      "Chuyển giao rủi ro",
      "Tránh rủi ro",
      "Chấp nhận rủi ro"
    ],
    "correctIndex": 1,
    "explanation": "Ký bảo hiểm hoặc chuyển trách nhiệm cho bên thứ ba (thầu phụ, hợp đồng giá cố định) là chiến lược **Chuyển giao rủi ro (Transfer)**.",
    "tip": "Bảo hiểm / thầu phụ ⇒ **Chuyển giao**!"
  },
  {
    "id": "ql-lt-026",
    "syllabusCode": "LT-026",
    "chapter": "CH5",
    "subtopic": "Bản chất PERT",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 2,
    "source": "Đề HK202 C14 / HK203 C12",
    "prompt": "Trong phương pháp phân tích và đánh giá tổng quan **PERT**, thời gian thực hiện các công tác:",
    "options": [
      "Tuân theo hàm phân phối xác suất",
      "Là một hằng số tất định duy nhất",
      "Luôn bằng thời gian bi quan b",
      "Không thể ước tính trước"
    ],
    "correctIndex": 0,
    "explanation": "PERT là mô hình **xác suất** (thời gian tuân theo phân phối Beta dựa trên 3 ước lượng a, m, b), khác với CPM là mô hình tất định.",
    "tip": "CPM = **hằng số (tất định)** · PERT = **xác suất**."
  },
  {
    "id": "ql-lt-027",
    "syllabusCode": "LT-027",
    "chapter": "CH5",
    "subtopic": "PERT khi D = S",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 2,
    "source": "Đề HK202 C7 / HK203 C1",
    "prompt": "Gọi $S$ là thời gian kỳ vọng hoàn thành dự án (đường găng), $D$ là thời gian mong muốn. Nếu **$D = S$** thì xác suất hoàn thành dự án bằng:",
    "options": [
      "100%",
      "30%",
      "Chưa đủ thông tin để kết luận",
      "50%"
    ],
    "correctIndex": 3,
    "explanation": "Khi $D = S$, ta có $Z = (D - S)/\\sigma = 0 \\Rightarrow P(Z \\le 0) = 50\\%$.",
    "tip": "Không cần biết $\\sigma$ — hễ $D = S$ thì xác suất luôn đúng **50%**!"
  },
  {
    "id": "ql-lt-028",
    "syllabusCode": "LT-028",
    "chapter": "CH5",
    "subtopic": "Điều kiện rủi ro chọn PERT",
    "kind": "theory",
    "frequency": "Hay ra",
    "roadmapDay": 2,
    "source": "Đề HK203 C13",
    "prompt": "Khi thực hiện dự án mới trong điều kiện **rủi ro và bất định cao** về thời gian, ta nên sử dụng phương pháp nào?",
    "options": [
      "Sơ đồ thanh ngang Gantt",
      "Biểu đồ mốc thời gian",
      "PERT",
      "CPM"
    ],
    "correctIndex": 2,
    "explanation": "PERT sinh ra để xử lý sự không chắc chắn về thời lượng công tác nhờ 3 ước lượng lạc quan – thường gặp – bi quan.",
    "tip": "Từ khóa 'rủi ro / bất định cao' ⇒ **PERT**."
  },
  {
    "id": "ql-lt-029",
    "syllabusCode": "LT-029",
    "chapter": "CH5",
    "subtopic": "Khả năng xuất hiện rủi ro",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 2,
    "source": "Đề HK211 P1 C14",
    "prompt": "Theo vòng đời dự án, khả năng xuất hiện các sự kiện rủi ro sẽ:",
    "options": [
      "Giảm đột ngột ngay sau khi lập kế hoạch",
      "Giảm dần theo thời gian",
      "Tăng dần theo thời gian",
      "Gần như giữ nguyên"
    ],
    "correctIndex": 1,
    "explanation": "Càng về sau, phạm vi và thông tin kỹ thuật càng rõ ràng nên **xác suất xảy ra rủi ro giảm dần** (dù chi phí khắc phục nếu xảy ra lại tăng).",
    "tip": "Đừng nhầm **xác suất** (giảm dần) với **tác động tài chính** (tăng dần)!"
  },
  {
    "id": "ql-lt-030",
    "syllabusCode": "LT-030",
    "chapter": "CH5",
    "subtopic": "Rủi ro rất hiếm xảy ra",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 2,
    "source": "Đề HK211 P1 C15",
    "prompt": "Nếu một sự kiện rủi ro **rất hiếm khi xuất hiện** và chi phí phòng ngừa cao, người quản lý thường chọn chiến lược:",
    "options": [
      "Giữ lại (chấp nhận rủi ro)",
      "Tránh rủi ro",
      "Chuyển giao rủi ro",
      "Tăng cường rủi ro"
    ],
    "correctIndex": 0,
    "explanation": "Với rủi ro tần suất rất thấp và thiệt hại chấp nhận được, chiến lược hiệu quả nhất là **Giữ lại / Chấp nhận (Retain / Accept)**.",
    "tip": "Hiếm + thiệt hại nhỏ ⇒ **Chấp nhận**. Lớn + xác suất cao ⇒ **Tránh/Giảm thiểu**."
  },
  {
    "id": "ql-lt-031",
    "syllabusCode": "LT-031",
    "chapter": "CH5",
    "subtopic": "Định nghĩa quản lý rủi ro",
    "kind": "theory",
    "frequency": "Hay ra",
    "roadmapDay": 2,
    "source": "Đề HK211 P1 C3",
    "prompt": "Nỗ lực chủ động nhận ra và quản lý các vấn đề tiềm ẩn có thể xuất hiện khi triển khai dự án được gọi là:",
    "options": [
      "Phân tích tình huống",
      "Kế hoạch dự phòng",
      "Kiểm soát chi phí",
      "Quản lý rủi ro"
    ],
    "correctIndex": 3,
    "explanation": "Đó là định nghĩa chuẩn của **Quản lý rủi ro (Risk Management)** — quá trình chủ động xuyên suốt dự án.",
    "tip": "Phân tích tình huống hay kế hoạch dự phòng chỉ là **một bước con** trong quản lý rủi ro."
  },
  {
    "id": "ql-lt-032",
    "syllabusCode": "LT-032",
    "chapter": "CH5",
    "subtopic": "4 bước quản lý rủi ro",
    "kind": "theory",
    "frequency": "Hay ra",
    "roadmapDay": 2,
    "source": "Slide Ch.5 (tr.1)",
    "prompt": "Thứ tự đúng của **4 bước** trong quy trình quản lý rủi ro dự án là:",
    "options": [
      "Tránh rủi ro → Chấp nhận → Đánh giá → Nhận diện",
      "Nhận diện → Lập WBS → Đánh giá → Đóng dự án",
      "Nhận diện → Đánh giá → Lập kế hoạch phản ứng → Kiểm soát phản ứng",
      "Đánh giá → Nhận diện → Chuyển giao → Kiểm toán"
    ],
    "correctIndex": 2,
    "explanation": "Quy trình chuẩn Ch.5: B1 Nhận diện → B2 Đánh giá → B3 Phát triển kế hoạch phản ứng → B4 Kiểm soát & quản lý thay đổi.",
    "tip": "Nhớ chuỗi: **Nhận → Đánh → Ứng → Soát**."
  },
  {
    "id": "ql-lt-033",
    "syllabusCode": "LT-033",
    "chapter": "CH5",
    "subtopic": "Ma trận mức độ nghiêm trọng",
    "kind": "theory",
    "frequency": "Hay ra",
    "roadmapDay": 2,
    "source": "Slide Ch.5 (tr.3)",
    "prompt": "Trên ma trận đánh giá rủi ro (Risk Severity Matrix), **vùng màu đỏ** thể hiện:",
    "options": [
      "Cơ hội tích cực của dự án",
      "Rủi ro nghiêm trọng (xác suất & tác động cao, cần ưu tiên xử lý)",
      "Rủi ro nhỏ có thể chấp nhận",
      "Rủi ro trung bình cần theo dõi định kỳ"
    ],
    "correctIndex": 1,
    "explanation": "Đỏ = nghiêm trọng · Vàng = trung bình · Xanh = nhỏ.",
    "tip": "Xem hình ma trận 5×5: càng về góc trên bên phải càng đỏ.",
    "figureId": "fig_ch5_risk_matrix"
  },
  {
    "id": "ql-lt-034",
    "syllabusCode": "LT-034",
    "chapter": "CH5",
    "subtopic": "Công thức FMEA",
    "kind": "theory",
    "frequency": "Hay ra",
    "roadmapDay": 2,
    "source": "Slide Ch.5 (tr.3)",
    "prompt": "Trong phương pháp **FMEA**, yếu tố **D (Detection)** trong công thức `Risk Value = I × P × D` mang ý nghĩa:",
    "options": [
      "Độ khó/dễ được phát hiện của rủi ro",
      "Thời gian trễ dự kiến (Duration)",
      "Chi phí trực tiếp (Direct cost)",
      "Số ngày dự phòng (Delay)"
    ],
    "correctIndex": 0,
    "explanation": "FMEA đánh giá 3 chiều: **I** (Impact — mức nghiêm trọng), **P** (Probability — tần suất), **D** (Detection — mức độ khó phát hiện).",
    "tip": "Rủi ro càng **khó phát hiện**, điểm D càng lớn ⇒ Risk Value càng cao."
  },
  {
    "id": "ql-lt-035",
    "syllabusCode": "LT-035",
    "chapter": "CH5",
    "subtopic": "Kế hoạch dự phòng",
    "kind": "theory",
    "frequency": "Đã ra",
    "roadmapDay": 2,
    "source": "Slide Ch.5 (tr.4)",
    "prompt": "Một **kế hoạch dự phòng (Contingency Plan)** hoàn chỉnh cần trả lời 4 câu hỏi nào?",
    "options": [
      "Đường găng? Dự trữ tự do? Dự trữ tổng? Tổng thời gian?",
      "Ai chịu trách nhiệm? Điểm FMEA? Biểu đồ Gantt? Ngày kiểm toán?",
      "Chỉ cần ghi 'tùy tình hình mà xử lý'",
      "Làm gì? Ở đâu? Khi nào? Ai thực hiện và chi phí bao nhiêu?"
    ],
    "correctIndex": 3,
    "explanation": "Theo Slide Ch.5, kế hoạch dự phòng bắt buộc xác định rõ What/Where/When/Who+How much cùng **tín hiệu kích hoạt (trigger)** bằng văn bản.",
    "tip": "Thiếu **trigger kích hoạt** thì kế hoạch dự phòng dễ bị kích hoạt quá muộn."
  },
  {
    "id": "ql-lt-036",
    "syllabusCode": "LT-036",
    "chapter": "CH5",
    "subtopic": "Tránh rủi ro (Avoid)",
    "kind": "theory",
    "frequency": "Đã ra",
    "roadmapDay": 2,
    "source": "Slide Ch.5 (tr.4)",
    "prompt": "Việc thay đổi hoàn toàn phương án thiết kế kỹ thuật để loại bỏ hẳn một nguy cơ hỏng hóc thuộc chiến lược:",
    "options": [
      "Chuyển giao rủi ro (Transfer)",
      "Bỏ qua rủi ro",
      "Tránh rủi ro (Avoid)",
      "Chấp nhận rủi ro (Accept)"
    ],
    "correctIndex": 2,
    "explanation": "**Tránh rủi ro** là thay đổi kế hoạch dự án nhằm loại bỏ hoàn toàn nguyên nhân hoặc đưa xác suất xảy ra về 0.",
    "tip": "Loại bỏ hoàn toàn = **Tránh** · Hạ xác suất/tác động = **Giảm thiểu**."
  },
  {
    "id": "ql-lt-037",
    "syllabusCode": "LT-037",
    "chapter": "CH5",
    "subtopic": "Cấu trúc RBS",
    "kind": "theory",
    "frequency": "Đã ra",
    "roadmapDay": 2,
    "source": "Slide Ch.5 (tr.2)",
    "prompt": "Công cụ **RBS (Risk Breakdown Structure)** được sử dụng ở bước nào của quy trình quản lý rủi ro?",
    "options": [
      "Bước 4: Kiểm soát thay đổi",
      "Bước 1: Nhận diện rủi ro",
      "Bước 2: Đánh giá rủi ro",
      "Bước 3: Kế hoạch phản ứng"
    ],
    "correctIndex": 1,
    "explanation": "RBS phân loại rủi ro theo nhóm (kỹ thuật, bên ngoài, tổ chức, QLDA...) giúp brainstorm có hệ thống ở **Bước 1**.",
    "tip": "WBS chia công việc · RBS chia **nguồn rủi ro**."
  },
  {
    "id": "ql-lt-038",
    "syllabusCode": "LT-038",
    "chapter": "CH5",
    "subtopic": "Nguyên tắc cộng phương sai PERT",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 2,
    "source": "File 222 Ch.4 (tr.15)",
    "prompt": "Khi tính phương sai của tổng thời gian hoàn thành dự án trong phương pháp PERT, ta cộng phương sai của:",
    "options": [
      "Chỉ các công tác nằm trên đường găng",
      "Tất cả các công tác trong toàn bộ dự án",
      "Chỉ các công tác không nằm trên đường găng",
      "Công tác đầu tiên và công tác cuối cùng"
    ],
    "correctIndex": 0,
    "explanation": "Thời gian hoàn thành dự án được quyết định bởi đường găng nên $\\sigma_{DA}^2 = \\sum_{i \\in CP} \\sigma_i^2$.",
    "tip": "Đây là lỗi tính toán số 1 sinh viên hay mắc trong phòng thi PERT!"
  },
  {
    "id": "ql-lt-039",
    "syllabusCode": "LT-039",
    "chapter": "CH6",
    "subtopic": "Nguyên tắc rút ngắn tiến độ",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 2,
    "source": "Đề HK202 C3 / HK203 C21 / HK211 P1 C6",
    "prompt": "Khi phải rút ngắn tiến độ dự án (Crashing), trước tiên ta NÊN chọn rút ngắn công tác:",
    "options": [
      "Không nằm trên đường găng, có chi phí rút ngắn đơn vị nhỏ nhất",
      "Nằm trên đường găng, có chi phí rút ngắn đơn vị lớn nhất",
      "Không nằm trên đường găng, có chi phí rút ngắn đơn vị lớn nhất",
      "Nằm trên đường găng, có chi phí rút ngắn đơn vị nhỏ nhất"
    ],
    "correctIndex": 3,
    "explanation": "Chỉ rút công tác trên **đường găng** mới thực sự giảm thời gian hoàn thành dự án; chọn **độ dốc nhỏ nhất** để tối thiểu hóa chi phí tăng thêm.",
    "tip": "Xuất hiện ở **3/3 đề thi chính thức** — thuộc lòng 100%!"
  },
  {
    "id": "ql-lt-040",
    "syllabusCode": "LT-040",
    "chapter": "CH6",
    "subtopic": "Mục đích cân bằng nguồn lực",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 2,
    "source": "Đề HK202 C2 / File 222 Đề 3 C3",
    "prompt": "Trong các phát biểu sau, phát biểu nào **KHÔNG PHẢI** là mục đích của việc cân bằng nguồn lực trong dự án?",
    "options": [
      "Tăng cường sự ổn định trong việc triển khai",
      "Có thể giúp giảm chi phí thực hiện dự án",
      "Tạo thêm việc làm cho xã hội từ việc thực hiện dự án",
      "Giảm bớt công sức / nỗ lực quản lý dự án"
    ],
    "correctIndex": 2,
    "explanation": "Cân bằng nguồn lực tối ưu việc sử dụng nguồn lực nội bộ (giảm dao động đỉnh–đáy), **không** nhằm mục đích tạo thêm việc làm cho xã hội.",
    "tip": "Câu hỏi siêu quen của IM1025 HCMUT!"
  },
  {
    "id": "ql-lt-041",
    "syllabusCode": "LT-041",
    "chapter": "CH6",
    "subtopic": "Kéo dài tiến độ — Chọn công tác",
    "kind": "theory",
    "frequency": "Hay ra",
    "roadmapDay": 2,
    "source": "Đề HK203 C7 / Slide Ch.6 (slide 8)",
    "prompt": "Khi **kéo dài** tiến độ dự án (từ trạng thái đang bị nén), ta nên kéo dài các công tác **nằm trên đường găng** trước.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correctIndex": 1,
    "explanation": "**Sai.** Quy trình slide Ch.6 nêu rõ: ưu tiên kéo dài công tác **KHÔNG nằm trên đường găng** có chi phí kéo dài đơn vị **lớn nhất** trước để không làm tăng thời gian dự án.",
    "tip": "Ngược lại hoàn toàn với Crashing: **Crashing** = Găng + nhỏ nhất · **Lengthening** = Không găng + lớn nhất."
  },
  {
    "id": "ql-lt-042",
    "syllabusCode": "LT-042",
    "chapter": "CH6",
    "subtopic": "Chi phí gián tiếp",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 2,
    "source": "Đề HK211 P1 C7",
    "prompt": "Chi phí **gián tiếp** của dự án bao gồm:",
    "options": [
      "Tất cả các phát biểu trên đều đúng",
      "Chi phí quản lý",
      "Chi phí giám sát",
      "Chi phí tư vấn"
    ],
    "correctIndex": 0,
    "explanation": "Chi phí quản lý, giám sát, tư vấn, thuê mặt bằng... không gắn trực tiếp với từng gói công việc riêng lẻ nên đều là chi phí gián tiếp (tăng theo thời gian dự án).",
    "tip": "Đọc kỹ đề: có cả quản lý, giám sát, tư vấn ⇒ chọn **Tất cả đều đúng**."
  },
  {
    "id": "ql-lt-043",
    "syllabusCode": "LT-043",
    "chapter": "CH6",
    "subtopic": "Lợi ích sơ đồ thời gian–chi phí",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 2,
    "source": "Đề HK211 P1 C12",
    "prompt": "Lợi ích của việc sử dụng **sơ đồ thời gian – chi phí** trong việc rút ngắn tiến độ dự án là:",
    "options": [
      "Thể hiện được thời gian hoàn thành từng công tác",
      "Thể hiện được các công tác ảo",
      "Thay thế hoàn toàn cấu trúc phân việc WBS",
      "Trình bày cả chi phí trực tiếp và chi phí gián tiếp"
    ],
    "correctIndex": 3,
    "explanation": "Đồ thị thời gian–chi phí vẽ chung đường CP trực tiếp (giảm theo T), CP gián tiếp (tăng theo T) và Tổng CP để xác định **điểm tối ưu chi phí–thời gian**.",
    "tip": "Mục đích cuối cùng là tìm **tổng chi phí thấp nhất** (điểm đáy chữ U)."
  },
  {
    "id": "ql-lt-044",
    "syllabusCode": "LT-044",
    "chapter": "CH6",
    "subtopic": "Cách thức cân bằng nguồn lực",
    "kind": "theory",
    "frequency": "Hay ra",
    "roadmapDay": 2,
    "source": "Đề HK203 C18 / Slide Ch.6 (slide 13)",
    "prompt": "Việc cân bằng (điều hòa) nguồn lực được thực hiện bằng cách **dịch chuyển các công tác trong thời gian dự trữ** cho phép của chúng.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correctIndex": 0,
    "explanation": "**Đúng.** Dịch chuyển trong khoảng $TF$ giúp làm phẳng biểu đồ phụ tải nguồn lực mà không làm trễ ngày kết thúc dự án.",
    "tip": "Đó là bài toán **hạn chế thời gian** (time-constrained)."
  },
  {
    "id": "ql-lt-045",
    "syllabusCode": "LT-045",
    "chapter": "CH6",
    "subtopic": "Ràng buộc thời gian vs nguồn lực",
    "kind": "theory",
    "frequency": "Hay ra",
    "roadmapDay": 2,
    "source": "Slide Ch.6 (slide 12)",
    "prompt": "Trong bài toán **hạn chế nguồn lực (Resource-constrained)**, nếu nguồn lực tối đa bị giới hạn thấp hơn nhu cầu đỉnh thì ta sẽ:",
    "options": [
      "Giữ nguyên thời gian dự án bằng cách bỏ qua giới hạn nguồn lực",
      "Chấp nhận kéo dài thời gian hoàn thành dự án",
      "Bắt buộc tuyển thêm nhân sự không giới hạn",
      "Hủy bỏ các công tác không thích hợp"
    ],
    "correctIndex": 1,
    "explanation": "Khi nguồn lực là cố định (không được vượt trần), hệ quả tất yếu là kéo dài thời gian hoàn thành dự án.",
    "tip": "Hạn chế **thời gian** ⇒ thêm nguồn lực · Hạn chế **nguồn lực** ⇒ kéo dài thời gian.",
    "figureId": "fig_ch6_constraints"
  },
  {
    "id": "ql-lt-046",
    "syllabusCode": "LT-046",
    "chapter": "CH6",
    "subtopic": "Chi phí khi kéo dài công tác nén",
    "kind": "theory",
    "frequency": "Hay ra",
    "roadmapDay": 2,
    "source": "Đề HK203 C9 & C23",
    "prompt": "Việc kéo dài tiến độ của một dự án đang bị rút ngắn (nén) sẽ luôn làm tổng chi phí **trực tiếp** tăng lên.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correctIndex": 1,
    "explanation": "**Sai.** Kéo dài công tác từ mức bị nén về mức bình thường sẽ **giảm** chi phí trực tiếp (tiết kiệm phụ phí tăng ca/rút ngắn).",
    "tip": "Lưu ý: kéo dài lại làm **tăng** chi phí gián tiếp, nhưng giảm chi phí trực tiếp."
  },
  {
    "id": "ql-lt-047",
    "syllabusCode": "LT-047",
    "chapter": "CH6",
    "subtopic": "Phát sinh nhiều đường găng khi rút ngắn",
    "kind": "theory",
    "frequency": "Hay ra",
    "roadmapDay": 2,
    "source": "Slide Ch.6 (slide 4)",
    "prompt": "Sau mỗi bước rút ngắn tiến độ dự án, việc **bắt buộc** phải làm tiếp theo là:",
    "options": [
      "Dừng lại ngay lập tức",
      "Xóa bỏ các công tác có dự trữ lớn",
      "Chuyển sang sơ đồ AOA",
      "Cập nhật thời gian và kiểm tra lại tất cả các đường găng mới phát sinh"
    ],
    "correctIndex": 3,
    "explanation": "Khi rút đường găng cũ, một nhánh phụ có thể trở thành **đường găng mới** (song song). Nếu không kiểm tra lại, các bước sau sẽ tính sai.",
    "tip": "Đây là bước dễ quên nhất trong đề tự luận Crashing!"
  },
  {
    "id": "ql-lt-048",
    "syllabusCode": "LT-048",
    "chapter": "CH6",
    "subtopic": "Thời gian mong muốn D vs S",
    "kind": "theory",
    "frequency": "Đã ra",
    "roadmapDay": 2,
    "source": "Slide Ch.6 (slide 2)",
    "prompt": "Ta cần thực hiện biện pháp **cắt giảm độ dài (rút ngắn tiến độ)** của dự án khi:",
    "options": [
      "Mọi công tác đều có dự trữ bằng nhau",
      "Dự án không có chi phí trực tiếp",
      "Thời gian mong muốn $D$ nhỏ hơn thời gian dự kiến đường găng $S$ ($D < S$)",
      "Thời gian mong muốn $D$ lớn hơn $S$ ($D > S$)"
    ],
    "correctIndex": 2,
    "explanation": "Chỉ khi khách hàng yêu cầu xong sớm hơn lịch bình thường ($D < S$) mới cần rút ngắn tiến độ (Crashing).",
    "tip": "Khi $D > S$ ta không cần rút ngắn mà có thể xem xét kéo dài để tiết kiệm."
  },
  {
    "id": "ql-lt-049",
    "syllabusCode": "LT-049",
    "chapter": "CH6",
    "subtopic": "Đồ thị điều hòa nguồn lực",
    "kind": "theory",
    "frequency": "Đã ra",
    "roadmapDay": 2,
    "source": "Slide Ch.6 (slide 11)",
    "prompt": "Trên biểu đồ khối lượng nguồn lực theo thời gian, trạng thái được xem là **tốt hơn** sau khi điều hòa là:",
    "options": [
      "Các công tác không găng đều bị loại bỏ",
      "Đỉnh và đáy san phẳng hơn, ít dao động giữa các tuần",
      "Tất cả nguồn lực dồn hết vào tuần đầu tiên",
      "Tổng số công-tuần giảm về 0"
    ],
    "correctIndex": 1,
    "explanation": "Điều hòa giúp nhu cầu nguồn lực đều đặn, tránh tuyển/sa thải nhân công liên tục giữa các tuần.",
    "tip": "Tổng diện tích (công-tuần) **không đổi**, chỉ phân bố đều hơn.",
    "figureId": "fig_ch6_leveling_concept"
  },
  {
    "id": "ql-lt-050",
    "syllabusCode": "LT-050",
    "chapter": "CH6",
    "subtopic": "Công tác có chi phí rút bằng nhau",
    "kind": "theory",
    "frequency": "Đã ra",
    "roadmapDay": 2,
    "source": "Slide Ch.6 (slide 6)",
    "prompt": "Nếu trên đường găng có nhiều công tác cùng có chi phí rút ngắn đơn vị nhỏ nhất, quy tắc ưu tiên thường dùng trong bài mẫu slide Ch.6 là:",
    "options": [
      "Ưu tiên công tác thực hiện sớm hơn (hoặc dùng chung cho nhiều đường)",
      "Chọn công tác cuối cùng của dự án",
      "Bỏ qua không rút công tác nào",
      "Chọn công tác có chi phí chuẩn lớn nhất"
    ],
    "correctIndex": 0,
    "explanation": "Trong bài mẫu slide Ch.6 (A–H), A, C, E đều có độ dốc 1,000 USD/tuần ⇒ ưu tiên rút **A** trước (sớm hơn).",
    "tip": "Rút sớm giúp giữ độ linh hoạt cho phần còn lại của dự án."
  },
  {
    "id": "ql-lt-051",
    "syllabusCode": "LT-051",
    "chapter": "CH7",
    "subtopic": "Nhược điểm PP truyền thống",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 3,
    "source": "Đề HK202 C13 / File 222 Đề 1 C3",
    "prompt": "Nhược điểm lớn nhất của phương pháp **kiểm soát chi phí truyền thống** là:",
    "options": [
      "Không phản ánh được chi phí thực tế của dự án",
      "Cách tính toán quá phức tạp, phải dùng phần mềm chuyên dụng",
      "Không cho biết thời gian đã trôi qua",
      "Không phản ánh được tiến độ (% khối lượng hoàn thành) ứng với chi phí của dự án"
    ],
    "correctIndex": 3,
    "explanation": "PP truyền thống chỉ so sánh kế hoạch và thực chi (PV vs AC), **không biết** đã làm xong bao nhiêu % việc và **không dự báo** được chi phí tương lai.",
    "tip": "Đáp án luôn xoay quanh: **thiếu thông tin tiến độ / % hoàn thành**."
  },
  {
    "id": "ql-lt-052",
    "syllabusCode": "LT-052",
    "chapter": "CH7",
    "subtopic": "PP truyền thống trình bày gì?",
    "kind": "theory",
    "frequency": "Hay ra",
    "roadmapDay": 3,
    "source": "Đề HK203 C3",
    "prompt": "Phương pháp truyền thống cho việc kiểm soát chi phí dự án trình bày nội dung nào sau đây?",
    "options": [
      "Chi phí trong tương lai nếu muốn hoàn thành dự án",
      "Tất cả đều đúng",
      "Phân tích khác biệt về chi phí giữa kế hoạch và thực tế",
      "% khối lượng công việc đã thực sự hoàn thành"
    ],
    "correctIndex": 2,
    "explanation": "Nó CHỈ thể hiện chênh lệch tiền theo kế hoạch vs tiền đã chi, hoàn toàn không có EV (% hoàn thành) hay EAC (tương lai).",
    "tip": "Câu này là mặt đối xứng của câu 'nhược điểm PP truyền thống'."
  },
  {
    "id": "ql-lt-053",
    "syllabusCode": "LT-053",
    "chapter": "CH7",
    "subtopic": "Chỉ số SPI > 1",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 3,
    "source": "Đề HK211 P1 C5 / HK203 C4",
    "prompt": "Chỉ số **SPI = 1.22** thể hiện dự án đang:",
    "options": [
      "Dưới chi phí",
      "Vượt tiến độ (nhanh hơn kế hoạch)",
      "Trễ tiến độ",
      "Vượt chi phí"
    ],
    "correctIndex": 1,
    "explanation": "$SPI = EV / PV$. Khi $SPI > 1$, giá trị làm ra lớn hơn kế hoạch ⇒ **vượt tiến độ** (tốt). SPI không đánh giá chi phí.",
    "tip": "Mẹo nhớ: **S**chedule = **T**iến độ · $>1$ luôn là **TỐT**."
  },
  {
    "id": "ql-lt-054",
    "syllabusCode": "LT-054",
    "chapter": "CH7",
    "subtopic": "Đánh giá tốt về chi phí",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 3,
    "source": "Đề HK203 C5",
    "prompt": "Trong phương pháp EVM, công việc được đánh giá là **tốt về mặt chi phí** nếu:",
    "options": [
      "Cả CV > 0 và CPI > 1",
      "Chỉ số CV > 0 (sai)",
      "Chỉ số SPI > 1",
      "Chỉ số AV < 0"
    ],
    "correctIndex": 0,
    "explanation": "$CV = EV - AC > 0$ tương đương với $CPI = EV/AC > 1$ — cả hai đều cho thấy giá trị làm ra lớn hơn tiền thực chi (dưới ngân sách).",
    "tip": "Đọc kỹ có đáp án **Cả hai đúng** — đừng dừng sớm ở đáp án đầu tiên!"
  },
  {
    "id": "ql-lt-055",
    "syllabusCode": "LT-055",
    "chapter": "CH7",
    "subtopic": "SPI & CPI đo lường gì?",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 3,
    "source": "Đề HK211 P1 C13",
    "prompt": "Hai chỉ số **SPI** và **CPI** đo lường ______ của dự án:",
    "options": [
      "Sự ưu tiên",
      "Phạm vi",
      "Số lượng nhân sự",
      "Hiệu quả thực hiện (Performance)"
    ],
    "correctIndex": 3,
    "explanation": "SPI (Schedule Performance Index) và CPI (Cost Performance Index) thuộc nhóm **Chỉ số kết quả / hiệu quả thực hiện**.",
    "tip": "Chữ **P** giữa S**P**I và C**P**I chính là **Performance**."
  },
  {
    "id": "ql-lt-056",
    "syllabusCode": "LT-056",
    "chapter": "CH7",
    "subtopic": "Định nghĩa EV (BCWP)",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 3,
    "source": "File 222 Đề 1 C17",
    "prompt": "______ là chi phí dự tính của phần công việc **đã được thực hiện**.",
    "options": [
      "ACWP (sách mới là AC)",
      "BAC",
      "BCWP (sách mới là EV)",
      "BCWS (sách mới là PV)"
    ],
    "correctIndex": 2,
    "explanation": "**BCWP = Budgeted Cost of Work Performed = EV (Earned Value)**: giá trị làm ra dựa trên ngân sách chuẩn nhân % thực tế đã làm.",
    "tip": "Mẹo nhớ: `BCWS` = Scheduled (**PV**) · `BCWP` = Performed (**EV**) · `ACWP` = Actual (**AC**)."
  },
  {
    "id": "ql-lt-057",
    "syllabusCode": "LT-057",
    "chapter": "CH7",
    "subtopic": "Thông số xác định trước từ kế hoạch",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 3,
    "source": "Đề HK203 C25",
    "prompt": "Một thông số cơ bản của phương pháp giá trị làm ra có thể được **xác định trước từ bản kế hoạch dự án** là:",
    "options": [
      "ACWP (AC) — chi phí thực tế",
      "BCWS (PV) — dự chi cho công việc theo kế hoạch",
      "BCWP (EV) — dự chi cho công việc đã thực hiện",
      "CV — sai lệch về chi phí"
    ],
    "correctIndex": 1,
    "explanation": "Chỉ có **PV (BCWS)** và **BAC** được lập sẵn ngay từ giai đoạn kế hoạch. EV, AC, CV chỉ có khi dự án đã chạy.",
    "tip": "Chữ **S** cuối BCW**S** = Scheduled (kế hoạch sẵn từ đầu)."
  },
  {
    "id": "ql-lt-058",
    "syllabusCode": "LT-058",
    "chapter": "CH7",
    "subtopic": "Không thể dùng để đánh giá cả T & C",
    "kind": "theory",
    "frequency": "Hay ra",
    "roadmapDay": 3,
    "source": "File 222 Đề 1 C18",
    "prompt": "Để đánh giá đầy đủ **cả tiến độ lẫn chi phí** của dự án tại một thời điểm, cặp thông số nào **KHÔNG ĐỦ**?",
    "options": [
      "Chỉ EV và AC",
      "EV, PV và AC",
      "SPI và CPI",
      "SV và CV"
    ],
    "correctIndex": 0,
    "explanation": "Chỉ có EV và AC thì chỉ đánh giá được chi phí (CV, CPI). Muốn đánh giá **tiến độ** bắt buộc phải có thêm **PV (BCWS)**.",
    "tip": "Thiếu **PV** ⇒ mù tiến độ! Thiếu **AC** ⇒ mù chi phí! Thiếu **EV** ⇒ về lại PP truyền thống!"
  },
  {
    "id": "ql-lt-059",
    "syllabusCode": "LT-059",
    "chapter": "CH7",
    "subtopic": "Chi tiêu thấp hơn kế hoạch",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 3,
    "source": "File 222 Đề 2 C3",
    "prompt": "Tại một thời điểm nào đó, mức chi tiêu thực tế **thấp hơn** kế hoạch ($AC < PV$) thì đó luôn luôn là dấu hiệu tốt.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correctIndex": 1,
    "explanation": "**Sai.** Chi tiêu ít hơn kế hoạch có thể là do dự án đang **trễ tiến độ** (chưa làm xong việc nên chưa tiêu hết tiền), giống ví dụ làm đường 1,000 m ở slide Ch.7!",
    "tip": "Đừng bao giờ đánh giá dự án chỉ bằng việc so $AC$ với $PV$."
  },
  {
    "id": "ql-lt-060",
    "syllabusCode": "LT-060",
    "chapter": "CH7",
    "subtopic": "Quy trình kiểm soát dự án",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 3,
    "source": "Đề HK203 C24 / File 222 Đề 1 C16",
    "prompt": "Quá trình **kiểm soát dự án** bao gồm:",
    "options": [
      "So sánh các thông tin thu thập với kế hoạch và yêu cầu đề ra",
      "Thực hiện các biện pháp sửa đổi, hiệu chỉnh khi có sai lệch",
      "Tất cả các quá trình trên",
      "Giám sát, thu thập thông tin về tiến độ, chi phí, thành quả"
    ],
    "correctIndex": 2,
    "explanation": "3 bước cốt lõi của Control: **Thu thập thông tin → So sánh với kế hoạch → Hiệu chỉnh**.",
    "tip": "Nhớ vòng lặp khép kín trong Slide Ch.7 (slide 25)."
  },
  {
    "id": "ql-lt-061",
    "syllabusCode": "LT-061",
    "chapter": "CH7",
    "subtopic": "Phân biệt Giám sát vs Đánh giá",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 3,
    "source": "Đề HK203 C6 / Slide Ch.7",
    "prompt": "Chọn phát biểu **ĐÚNG** về sự khác biệt giữa **Đánh giá (Evaluation)** và **Giám sát (Monitoring)**:",
    "options": [
      "Cả giám sát và đánh giá đều hoàn toàn giống nhau",
      "Đánh giá dự án được thực hiện không thường xuyên nhưng mang tính toàn diện",
      "Đánh giá dự án được thực hiện thường xuyên mỗi ngày",
      "Giám sát dự án thường do chuyên gia độc lập bên ngoài thực hiện"
    ],
    "correctIndex": 1,
    "explanation": "**Giám sát** làm thường xuyên (cung cấp thông tin nhanh cho QLDA); **Đánh giá** làm không thường xuyên nhưng toàn diện (thường có chuyên gia độc lập).",
    "tip": "Thường xuyên = **Giám sát** · Toàn diện = **Đánh giá**."
  },
  {
    "id": "ql-lt-062",
    "syllabusCode": "LT-062",
    "chapter": "CH7",
    "subtopic": "Bước đầu hệ thống giám sát",
    "kind": "theory",
    "frequency": "Hay ra",
    "roadmapDay": 3,
    "source": "Đề HK211 P1 C16",
    "prompt": "Bước đầu tiên khi thiết kế hệ thống **giám sát dự án** là:",
    "options": [
      "Xác định dữ liệu nào cần được thu thập",
      "Xác định ai là người thu thập dữ liệu",
      "Xác định cách thức thu thập dữ liệu",
      "Phân tích dữ liệu"
    ],
    "correctIndex": 0,
    "explanation": "Phải biết **cần thu thập thông tin gì (What)** trước rồi mới xác định ai thu thập, cách thu thập và cách phân tích.",
    "tip": "Logic tự nhiên: Cái gì? → Ai? → Bằng cách nào? → Phân tích."
  },
  {
    "id": "ql-lt-063",
    "syllabusCode": "LT-063",
    "chapter": "CH7",
    "subtopic": "3 trụ cột phạm vi kiểm soát",
    "kind": "theory",
    "frequency": "Hay ra",
    "roadmapDay": 3,
    "source": "Slide Ch.7 (tr.3)",
    "prompt": "Ba trụ cột cốt lõi trong phạm vi kiểm soát dự án là:",
    "options": [
      "Tiếp thị, Bán hàng, Hậu mãi",
      "Tuyển dụng, Đào tạo, Sa thải",
      "Thẩm định, Bảo hiểm, Thanh lý",
      "Kỹ thuật (chất lượng), Thời gian (tiến độ), Chi phí"
    ],
    "correctIndex": 3,
    "explanation": "Kiểm soát dự án luôn xoay quanh tam giác ràng buộc: **Chất lượng/Kỹ thuật – Thời gian – Chi phí**.",
    "tip": "Bất cứ khía cạnh nào lệch cũng kéo 2 khía cạnh còn lại lệch theo."
  },
  {
    "id": "ql-lt-064",
    "syllabusCode": "LT-064",
    "chapter": "CH7",
    "subtopic": "Nguồn gốc hệ thống EVM",
    "kind": "theory",
    "frequency": "Đã ra",
    "roadmapDay": 3,
    "source": "Slide Ch.7 (slide 38)",
    "prompt": "Phương pháp giá trị làm ra (EVM) phát triển từ hệ thống tiêu chí kiểm soát tiến độ/chi phí **C/SCSC** do Bộ Quốc phòng Mỹ & NASA giới thiệu vào năm:",
    "options": [
      "2005",
      "1945",
      "1967",
      "1995"
    ],
    "correctIndex": 2,
    "explanation": "C/SCSC (Cost/Schedule Control System Criteria) ra đời năm **1967**, phát triển từ PERT/COST.",
    "tip": "Chi tiết dễ gặp ở câu hỏi đọc hiểu slide Ch.7."
  },
  {
    "id": "ql-lt-065",
    "syllabusCode": "LT-065",
    "chapter": "CH7",
    "subtopic": "Ý nghĩa của VACf",
    "kind": "theory",
    "frequency": "Đã ra",
    "roadmapDay": 3,
    "source": "Slide Ch.7 (slide 46)",
    "prompt": "Trong dự báo EVM, công thức $VAC_f = BAC - EAC_f$. Nếu **$VAC_f < 0$** thì điều đó có nghĩa là:",
    "options": [
      "Dự án đang vượt tiến độ",
      "Khi kết thúc, dự án dự kiến sẽ vượt ngân sách ban đầu",
      "Dự án dự kiến tiết kiệm được tiền",
      "Dự án sẽ hoàn thành đúng ngân sách"
    ],
    "correctIndex": 1,
    "explanation": "$VAC_f = BAC - EAC_f < 0 \\Leftrightarrow EAC_f > BAC$, tức tổng chi phí dự báo lớn hơn ngân sách được duyệt.",
    "tip": "Cũng như CV và SV, mọi `Variance` trong EVM **> 0 là TỐT, < 0 là XẤU**."
  },
  {
    "id": "ql-lt-066",
    "syllabusCode": "LT-066",
    "chapter": "CH7",
    "subtopic": "Đọc đường cong chữ S",
    "kind": "theory",
    "frequency": "Đã ra",
    "roadmapDay": 3,
    "source": "Slide Ch.7 (slide 42)",
    "prompt": "Trên đường cong chữ S (slide 42) khi đường **BCWP (EV)** nằm **dưới** cả BCWS (PV) và ACWP (AC), ta kết luận dự án đang:",
    "options": [
      "Trễ tiến độ và vượt chi phí",
      "Vượt tiến độ và dưới chi phí",
      "Đúng tiến độ và vượt chi phí",
      "Trễ tiến độ và tiết kiệm chi phí"
    ],
    "correctIndex": 0,
    "explanation": "EV thấp hơn PV ⇒ trễ tiến độ ($SV < 0$). EV thấp hơn AC ⇒ vượt chi phí ($CV < 0$).",
    "tip": "Mẹo nhìn đồ thị S-curve: đường **EV (làm ra)** càng nằm **cao** càng tốt!",
    "figureId": "fig_ch7_evm_scurve"
  },
  {
    "id": "ql-lt-067",
    "syllabusCode": "LT-067",
    "chapter": "CH8",
    "subtopic": "4 vấn đề kết thúc dự án",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 3,
    "source": "File 222 Đề 1 C19 / Slide Ch.8",
    "prompt": "Bốn vấn đề cốt lõi cần quản lý ở giai đoạn kết thúc dự án bao gồm:",
    "options": [
      "Thiết kế – Thi công – Kiểm toán – Thanh lý",
      "Phạm vi – Tiến độ – Chi phí – Chất lượng",
      "Lập kế hoạch – Tổ chức – Lãnh đạo – Kiểm tra",
      "Con người – Truyền thông – Thông tin – Quyền lực"
    ],
    "correctIndex": 3,
    "explanation": "Bốn chương mục lớn trong Slide Ch.8 là quản lý về: **Con người (nhân sự), Truyền thông, Thông tin, Quyền lực**.",
    "tip": "Nhìn ngay hình tổng quan Ch.8 để ghi nhớ 4 từ khóa!",
    "figureId": "fig_ch8_closure_issues"
  },
  {
    "id": "ql-lt-068",
    "syllabusCode": "LT-068",
    "chapter": "CH8",
    "subtopic": "Tâm lý nhân sự khi kết thúc",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 3,
    "source": "File 222 Đề 1 C5 / Slide Ch.8",
    "prompt": "Tâm lý của nhân viên trong tổ dự án ở giai đoạn kết thúc thường **lo lắng nhất** về:",
    "options": [
      "Màu sắc của báo cáo tổng kết",
      "Việc tính lại chỉ số SPI đầu dự án",
      "Công việc tương lai sau khi dự án kết thúc",
      "Quy trình lập sơ đồ Gantt"
    ],
    "correctIndex": 2,
    "explanation": "Khi dự án sắp đóng, thành viên lo lắng về vị trí tiếp theo nên dễ giảm động lực, lơ là công việc còn lại hoặc sớm đi tìm việc mới.",
    "tip": "Giải pháp: truyền thông kế hoạch kết thúc **sớm** và định hướng công việc kế tiếp."
  },
  {
    "id": "ql-lt-069",
    "syllabusCode": "LT-069",
    "chapter": "CH8",
    "subtopic": "Kết thúc khó hơn khởi đầu",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 3,
    "source": "File 222 Đề 1 C4 & Đề 2 C4",
    "prompt": "Thông thường việc **kết thúc dự án**:",
    "options": [
      "Không ảnh hưởng tới uy tín của tổ chức",
      "Khó khăn hơn so với giai đoạn khởi đầu dự án",
      "Dễ dàng hơn so với giai đoạn khởi đầu dự án",
      "Không cần lập kế hoạch riêng"
    ],
    "correctIndex": 1,
    "explanation": "Giai đoạn cuối dễ phát sinh tồn đọng, giảm nhiệt huyết nhân sự, xung đột nghiệm thu và áp lực tài chính nên **khó khăn hơn khởi đầu**.",
    "tip": "Nhớ câu Đ/S ngược lại: 'Kết thúc dễ hơn khởi đầu' ⇒ **SAI**!"
  },
  {
    "id": "ql-lt-070",
    "syllabusCode": "LT-070",
    "chapter": "CH8",
    "subtopic": "Trường hợp thường thấy khi kết thúc",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 3,
    "source": "Đề HK202 C20 / File 222 Đề 3 C9",
    "prompt": "Một trong các trường hợp thường thấy nhất khi kết thúc dự án là dự án ______.",
    "options": [
      "Bị kéo dài",
      "Hoàn tất sớm hơn kế hoạch",
      "Không tốn chi phí đóng",
      "Không cần nghiệm thu"
    ],
    "correctIndex": 0,
    "explanation": "Các công việc tồn đọng, nhân sự phân tán và thiếu động lực khiến giai đoạn kết thúc rất hay **bị kéo dài (drag on)**.",
    "tip": "Câu này xuất hiện nguyên văn trong đề HK202 C20!"
  },
  {
    "id": "ql-lt-071",
    "syllabusCode": "LT-071",
    "chapter": "CH8",
    "subtopic": "Đánh giá hiệu suất cá nhân",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 3,
    "source": "Đề HK202 C6 / File 222 Đề 3 C4",
    "prompt": "Khi thực hiện **đánh giá hiệu suất** ở giai đoạn kết thúc dự án, **KHÔNG NÊN**:",
    "options": [
      "Khởi đầu bằng việc để cá nhân tự đánh giá hiệu suất của mình",
      "Nhất quán và công bằng đối với tất cả thành viên",
      "Dựa trên mục tiêu và tiêu chí rõ ràng",
      "So sánh hiệu suất giữa các cá nhân trong nhóm dự án với nhau"
    ],
    "correctIndex": 3,
    "explanation": "So sánh giữa các thành viên gây mâu thuẫn, mất đoàn kết và phá hỏng tinh thần làm việc nhóm.",
    "tip": "Nguyên tắc nhân sự: đánh giá **theo tiêu chí công việc**, không xếp hạng so sánh người này với người kia."
  },
  {
    "id": "ql-lt-072",
    "syllabusCode": "LT-072",
    "chapter": "CH8",
    "subtopic": "Hoạt động chính khi kết thúc (loại trừ)",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 3,
    "source": "Đề HK211 P1 C8",
    "prompt": "Việc thực hiện kết thúc dự án bao gồm 5 hoạt động chính sau, **NGOẠI TRỪ**:",
    "options": [
      "Khóa nguồn lực và chuyển sang các mục đích sử dụng khác",
      "Đóng các tài khoản và thanh toán hết các hóa đơn",
      "Gửi email thông báo chung cho đội dự án rằng dự án đã hoàn tất",
      "Làm cho khách hàng chấp nhận kết quả dự án (nghiệm thu)"
    ],
    "correctIndex": 2,
    "explanation": "5 công việc chính slide Ch.8: (1) Khách hàng chấp nhận sản phẩm, (2) Khóa/chuyển nguồn lực, (3) Tái phân công nhân sự, (4) Đóng tài khoản/hóa đơn, (5) Đánh giá đội/PM. Chỉ gửi email thông báo là chưa đủ và không thuộc 5 bước chuẩn.",
    "tip": "Xem hình 5 công việc thực thi kế hoạch kết thúc!",
    "figureId": "fig_ch8_closure_tasks"
  },
  {
    "id": "ql-lt-073",
    "syllabusCode": "LT-073",
    "chapter": "CH8",
    "subtopic": "Vận hành & bảo trì (loại trừ)",
    "kind": "theory",
    "frequency": "Rất hay ra",
    "roadmapDay": 3,
    "source": "Đề HK211 P1 C9",
    "prompt": "Tất cả những công việc sau đều thuộc giai đoạn kết thúc dự án, **NGOẠI TRỪ**:",
    "options": [
      "Tập hợp các báo cáo tổng kết",
      "Phối hợp các hoạt động vận hành và bảo trì thường xuyên",
      "Phân tích hiệu quả và thành công của dự án",
      "Lưu trữ các thông tin hồ sơ của dự án"
    ],
    "correctIndex": 1,
    "explanation": "Vận hành và bảo trì diễn ra **sau khi** dự án đã kết thúc và bàn giao quyền lực cho đơn vị vận hành.",
    "tip": "Dự án = tạm thời · Vận hành & bảo trì = lặp lại thường xuyên sau bàn giao."
  },
  {
    "id": "ql-lt-074",
    "syllabusCode": "LT-074",
    "chapter": "CH8",
    "subtopic": "Phần trong bài học kinh nghiệm",
    "kind": "theory",
    "frequency": "Hay ra",
    "roadmapDay": 3,
    "source": "Đề HK211 P1 C11",
    "prompt": "Phần ______ trong báo cáo bài học kinh nghiệm (Lessons Learned) được thiết kế để cải thiện hiệu suất của dự án hiện tại và tương lai.",
    "options": [
      "Kế hoạch hành động hiệu chỉnh",
      "Tư vấn cá nhân",
      "Hồi tưởng lại toàn bộ câu chuyện",
      "Danh sách lỗi cá nhân"
    ],
    "correctIndex": 0,
    "explanation": "Theo Larson & Gray, bài học kinh nghiệm có giá trị thực tiễn nhờ **kế hoạch hành động / khuyến nghị hiệu chỉnh** để dự án sau không lặp lỗi.",
    "tip": "Nhắc tới cải thiện hiệu suất tương lai ⇒ **Kế hoạch hành động hiệu chỉnh**."
  },
  {
    "id": "ql-lt-075",
    "syllabusCode": "LT-075",
    "chapter": "CH8",
    "subtopic": "Kiểm toán sau dự án",
    "kind": "theory",
    "frequency": "Hay ra",
    "roadmapDay": 3,
    "source": "Slide Ch.8 (tr.6) / File 222",
    "prompt": "Phát biểu nào **ĐÚNG** về báo cáo **Kiểm toán sau dự án (Post-project Audit)**?",
    "options": [
      "Chỉ là bảng kê hóa đơn kế toán chi tiết",
      "Chỉ thực hiện khi dự án bị hủy bỏ giữa chừng",
      "Do đối thủ cạnh tranh thực hiện",
      "Không phải là báo cáo kế toán chi phí; là cơ sở pháp lý và tham chiếu cho dự án tương lai"
    ],
    "correctIndex": 3,
    "explanation": "Kiểm toán sau dự án do khách hàng & tổ dự án thực hiện để kiểm tra mức độ hoàn thành, chi phí, kỹ thuật quản lý — **không phải báo cáo kế toán chi phí**.",
    "tip": "Bẫy hay ra: 'Kiểm toán sau dự án là báo cáo kế toán' ⇒ **SAI**!"
  },
  {
    "id": "ql-lt-076",
    "syllabusCode": "LT-076",
    "chapter": "CH8",
    "subtopic": "Thẩm định sau dự án",
    "kind": "theory",
    "frequency": "Hay ra",
    "roadmapDay": 3,
    "source": "Slide Ch.8 (tr.6) / File 222",
    "prompt": "Khảo sát toàn bộ dự án từ giai đoạn hình thành ý tưởng đầu tiên cho đến **2–3 năm sau khi kết thúc** là đặc trưng của:",
    "options": [
      "Họp khởi động (Kick-off)",
      "Lập kế hoạch WBS",
      "Thẩm định sau dự án (Post-project Appraisal)",
      "Kiểm toán sau dự án (Audit)"
    ],
    "correctIndex": 2,
    "explanation": "**Thẩm định sau dự án** do khách hàng hoặc bên thứ 3 độc lập thực hiện, kéo dài 2–3 năm sau bàn giao để đánh giá lợi ích thực sự.",
    "tip": "Từ khóa: **bên thứ 3 độc lập / 2–3 năm sau** ⇒ **Thẩm định**."
  },
  {
    "id": "ql-lt-077",
    "syllabusCode": "LT-077",
    "chapter": "CH8",
    "subtopic": "Họp với khách hàng khi kết thúc",
    "kind": "theory",
    "frequency": "Hay ra",
    "roadmapDay": 3,
    "source": "Đề HK203 C2 / Slide Ch.8 (tr.3)",
    "prompt": "Trong giai đoạn kết thúc dự án, các cuộc họp trao đổi về mục tiêu, yêu cầu và phản hồi kết quả giữa khách hàng và nhóm dự án được tổ chức thường xuyên hơn.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "correctIndex": 0,
    "explanation": "**Đúng.** Đáp án đề HK203 C2 là **Đúng** — giai đoạn cuối cần tăng cường truyền thông 2 chiều và họp mở rộng với khách hàng để chốt nghiệm thu dứt điểm.",
    "tip": "Phân biệt: khách hàng có thể giảm quan tâm tổng thể, nhưng lại **tăng** quan tâm chi tiết kết quả bàn giao."
  },
  {
    "id": "ql-lt-078",
    "syllabusCode": "LT-078",
    "chapter": "CH8",
    "subtopic": "Chuyển giao quyền lực",
    "kind": "theory",
    "frequency": "Đã ra",
    "roadmapDay": 3,
    "source": "Slide Ch.8 (tr.7)",
    "prompt": "Bản chất của **quản lý chuyển giao quyền lực** trong giai đoạn kết thúc dự án là:",
    "options": [
      "Chuyển giao quyền lực từ người quản lý dự án sang người vận hành dự án",
      "Thu hồi toàn bộ tài liệu không giao cho khách hàng",
      "Giữ lại quyền điều hành mãi mãi cho nhóm dự án",
      "Chuyển toàn bộ trách nhiệm cho nhà cung cấp cũ"
    ],
    "correctIndex": 0,
    "explanation": "Khi hoàn tất bàn giao, nhà QLDA phải chuyển quyền điều hành & quản lý sản phẩm sang đơn vị **vận hành / chủ đầu tư** một cách trang trọng.",
    "tip": "Nên có nghi lễ bàn giao chính thức để xác lập rõ ranh giới trách nhiệm."
  },
  {
    "id": "ql-lt-079",
    "syllabusCode": "LT-079",
    "chapter": "CH8",
    "subtopic": "Dự án chấm dứt đột ngột",
    "kind": "theory",
    "frequency": "Đã ra",
    "roadmapDay": 3,
    "source": "Slide Ch.8 (tr.8)",
    "prompt": "Theo Slide Ch.8, nếu một dự án bị **chấm dứt đột ngột** (thất bại/hủy bỏ), giải pháp nhân sự tốt nhất để thực hiện việc đóng dự án là:",
    "options": [
      "Để mặc không cần làm thủ tục đóng",
      "Bắt buộc PM cũ ở lại vô thời hạn dù xung đột",
      "Xóa bỏ toàn bộ hồ sơ dự án",
      "Nên tìm một người khác (quản lý đóng dự án) để kết thúc dự án"
    ],
    "correctIndex": 3,
    "explanation": "Khi dự án chấm dứt đột ngột, cảm xúc đội ngũ bị ảnh hưởng mạnh nên việc giao cho **người khác (Project Closure Manager)** đóng dự án sẽ khách quan và hiệu quả hơn.",
    "tip": "Còn nếu kết thúc thành công, nên báo trước **dự án tiếp theo** để giữ nhiệt huyết PM."
  },
  {
    "id": "ql-lt-080",
    "syllabusCode": "LT-080",
    "chapter": "CH8",
    "subtopic": "4 câu hỏi lập kế hoạch kết thúc",
    "kind": "theory",
    "frequency": "Đã ra",
    "roadmapDay": 3,
    "source": "Slide Ch.8 (tr.8)",
    "prompt": "Kế hoạch kết thúc dự án phải trả lời được 4 câu hỏi cốt lõi nào?",
    "options": [
      "a – m – b – Z",
      "I – P – D – FMEA",
      "WHAT (việc gì) – WHO (ai chịu trách nhiệm) – WHEN (khi nào) – HOW (bàn giao thế nào)",
      "PV – AC – EV – BAC"
    ],
    "correctIndex": 2,
    "explanation": "Kế hoạch kết thúc cần rõ ràng 4 yếu tố: **What – Who – When – How** để tránh bỏ sót đầu việc bàn giao hay thanh toán.",
    "tip": "Thiếu 1 trong 4 yếu tố này sẽ làm dự án kéo dài dai dẳng ở khâu đóng."
  }
];
