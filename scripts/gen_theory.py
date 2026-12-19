"""Generate 80 Active Recall theory questions (src/data/theoryQuestions.ts)."""
import json
import os

PROJ = r"C:\Users\mkhoa\.gemini\antigravity\scratch\qlda-exam-prep"
OUT = os.path.join(PROJ, "src", "data", "theoryQuestions.ts")

questions = []
qid = 1


def rotate(opts, cidx, seed):
    n = len(opts)
    assert n in (2, 4) and len(set(opts)) == n, f"Invalid opts: {opts}"
    if n == 2:
        return opts, cidx
    val = opts[cidx]
    shift = seed % n
    rot = opts[shift:] + opts[:shift]
    return rot, rot.index(val)


def add(chapter, subtopic, freq, day, source, prompt, opts, cidx, explanation, tip, figure_id=None):
    global qid
    r_opts, r_cidx = rotate(opts, cidx, qid * 5 + 2)
    q = {
        "id": f"ql-lt-{qid:03d}",
        "syllabusCode": f"LT-{qid:03d}",
        "chapter": chapter,
        "subtopic": subtopic,
        "kind": "theory",
        "frequency": freq,
        "roadmapDay": day,
        "source": source,
        "prompt": prompt,
        "options": r_opts,
        "correctIndex": r_cidx,
        "explanation": explanation,
        "tip": tip,
    }
    if figure_id:
        q["figureId"] = figure_id
    questions.append(q)
    qid += 1


# =========================================================
# CH4 — Hoạch định, WBS, Gantt, AON/AOA, L.O.1 (24 questions)
# =========================================================
add("CH4", "Tiêu chuẩn SMART", "Rất hay ra", 1, "Đề HK202 Câu 1 / File 222",
    "Tiêu chuẩn **SMART** dùng để đánh giá mục tiêu của dự án trong giáo trình IM1025 HCMUT là:",
    [
        "Cụ thể (Specific) – Đo được (Measurable) – Phân công được (Assignable) – Thực tiễn (Realistic) – Hạn chế thời gian (Time-bound)",
        "Cụ thể (Specific) – Đo được (Measurable) – Có thể định giá (Assessable) – Thực tiễn (Realistic) – Hạn chế thời gian (Time-bound)",
        "Đặc biệt (Special) – Đo được (Measurable) – Phân công được (Assignable) – Thực tiễn (Realistic) – Hạn chế thời gian (Time-bound)",
        "Đặc biệt (Special) – Đo được (Measurable) – Có thể định giá (Assessable) – Thực tiễn (Realistic) – Hạn chế thời gian (Time-bound)",
    ], 0,
    "Trong slide Ch.4 & File ôn tập 222, SMART gồm: **S**pecific, **M**easurable, **A**ssignable, **R**ealistic, **T**ime-bound.",
    "Nhớ cặp bẫy kinh điển: `Specific` (không phải Special) và `Assignable` (không phải Assessable).")

add("CH4", "Bản chất hoạch định", "Rất hay ra", 1, "Đề HK202 C10 / HK211 P1 C1",
    "Hoạch định (lập kế hoạch) là sự kiện chỉ thực hiện **1 lần** trong suốt toàn bộ thời gian thực hiện dự án.",
    ["Đúng", "Sai"], 1,
    "**Sai.** Hoạch định được thực hiện trước khi triển khai và **luôn được cập nhật, điều chỉnh** trong suốt quá trình thực hiện dự án.",
    "Thấy chữ 'chỉ thực hiện 1 lần' đối với hoạch định ⇒ chọn **Sai** ngay!")

add("CH4", "Định nghĩa WBS", "Rất hay ra", 1, "Đề HK202 C8 / HK203 C14",
    "**WBS** (Cấu trúc phân việc) là phương pháp xác định có hệ thống các công việc của một dự án bằng cách:",
    [
        "Chia nhỏ dự án thành các công việc nhỏ dần, với mức độ chi tiết, cụ thể hơn",
        "Phân công công việc cho từng cá nhân nhờ vào ma trận trách nhiệm",
        "Áp dụng kỹ thuật phân tích CPM/PERT để xác định thời gian hoàn thành dự án",
        "Dùng tiêu chuẩn SMART đánh giá mục tiêu dự án",
    ], 0,
    "WBS (Work Breakdown Structure) phân rã phạm vi dự án thành các gói công việc nhỏ hơn, dễ ước lượng thời gian, chi phí và kiểm soát.",
    "WBS gắn với **công việc** (chia nhỏ công việc), không phải nhân sự hay CPM.", "fig_ch4_wbs")

add("CH4", "WBS vs Sơ đồ tổ chức", "Hay ra", 1, "File 222 Đề 2 C1",
    "Cấu trúc phân việc **WBS** thì tương tự như sơ đồ tổ chức của một dự án.",
    ["Đúng", "Sai"], 1,
    "**Sai.** WBS tổ chức và phân chia **công việc cần làm**, trong khi sơ đồ tổ chức tập trung vào **cơ cấu nhân sự và vai trò quản lý**.",
    "Đừng nhầm lẫn giữa WBS (công việc) và OBS (nhân sự).")

add("CH4", "Công tác ảo (Dummy)", "Rất hay ra", 1, "Đề HK202 C4 / File 222 Đề 1 C10",
    "Công tác ảo (công tác giả / dummy activity) **chỉ tồn tại** trong:",
    ["Sơ đồ mạng dạng AOA", "Sơ đồ mạng dạng AON", "Sơ đồ Gantt", "Tất cả các dạng sơ đồ"], 0,
    "Công tác ảo có thời gian $t=0$, không tốn tài nguyên, chỉ xuất hiện trong **AOA** để biểu diễn quan hệ phụ thuộc logic.",
    "Chính vì không cần công tác ảo nên **AON** được dùng phổ biến hơn trong phần mềm.")

add("CH4", "Ưu điểm AON so với AOA", "Rất hay ra", 1, "Đề HK203 C16",
    "Ưu điểm nổi bật của sơ đồ mạng **AON** so với **AOA** là:",
    [
        "Không cần sử dụng các công tác ảo",
        "Không cần xem xét thời gian dự trữ",
        "Không cần xem xét thứ tự trước sau",
        "Chỉ dùng cho dự án nhỏ và đơn giản",
    ], 0,
    "Trong AON, công tác đặt ở nút nên mối quan hệ trước–sau được nối thẳng bằng mũi tên, **không cần công tác ảo**.",
    "Nhắc tới phần mềm (MS Project, Primavera) ⇒ ưu tiên **AON**.")

add("CH4", "Phần mềm lập tiến độ", "Hay ra", 1, "Đề HK203 C15",
    "Ngày nay, các phần mềm quản lý dự án phổ biến thường sử dụng dạng sơ đồ mạng nào nhiều hơn?",
    ["AON (Activity-on-Node)", "AOA (Activity-on-Arrow)", "Cả hai như nhau", "Chỉ dùng biểu đồ mốc thời gian"], 0,
    "Hầu hết phần mềm (như Microsoft Project) dùng **AON** vì dễ vẽ, dễ thể hiện quan hệ FS/SS/FF/SF và không cần công tác ảo.",
    "File ôn tập 222 cũng ghi rõ AOA giảm tải, tập trung **AON**.")

add("CH4", "Công tác chờ", "Hay ra", 1, "File 222 Đề 1 C12",
    "______ là công tác **không cần tài nguyên** mà **chỉ cần thời gian**.",
    ["Công tác chờ", "Công tác ảo (giả)", "Công tác găng", "Công tác phụ"], 0,
    "Công tác chờ (ví dụ: chờ bê tông đông kết, chờ sơn khô) tốn thời gian nhưng không tiêu hao tài nguyên. Khác với công tác ảo (không tốn cả thời gian lẫn tài nguyên).",
    "Phân biệt: **Ảo** = 0 TG + 0 NL · **Chờ** = có TG + 0 NL.")

add("CH4", "Thời gian dự trữ công tác ảo", "Hay ra", 1, "File 222 Đề 1 C11 / HK203 C20",
    "Phát biểu nào đúng về **thời gian dự trữ của công tác ảo**?",
    [
        "Không có ý nghĩa vì công tác ảo không có thực trong thực tế",
        "Luôn luôn bằng 0",
        "Biểu diễn bằng mũi tên đỏ trong sơ đồ Gantt",
        "Bằng thời gian của công tác ngay trước nó",
    ], 0,
    "Công tác ảo chỉ mang tính logic kỹ thuật (vẽ nét đứt trong AOA), không tồn tại thực nên dự trữ của nó không có ý nghĩa quản lý.",
    "Đừng nhầm rằng công tác ảo luôn có dự trữ = 0!")

add("CH4", "Sơ đồ Gantt — Chọn công cụ", "Rất hay ra", 1, "File 222 Đề 1 C1",
    "Đối với một dự án mà các công tác thực hiện **đơn giản và dễ hiểu**, ta NÊN sử dụng công cụ hoạch định nào?",
    ["Sơ đồ thanh ngang (Sơ đồ Gantt)", "Sơ đồ mạng AOA phức tạp", "Mô phỏng PERT Monte Carlo", "Kiểm toán sau dự án"], 0,
    "Sơ đồ Gantt trực quan, dễ đọc, phù hợp dự án đơn giản. Với dự án lớn phức tạp nên dùng sơ đồ mạng (AON/CPM/PERT).",
    "Đơn giản ⇒ **Gantt** · Phức tạp ⇒ **Mạng** · Nhiều rủi ro ⇒ **PERT**.")

add("CH4", "Sơ đồ Gantt — Quy ước trục", "Rất hay ra", 1, "Đề HK202 C18 / File 222 Đề 3 C5",
    "Trên sơ đồ Gantt của một dự án, phát biểu nào dưới đây là ĐÚNG?",
    [
        "Tất cả các phát biểu còn lại đều sai",
        "Các công việc được biểu diễn trên trục hoành",
        "Thời gian thực hiện các công việc được biểu diễn trên trục tung",
        "Không cho thấy rõ tổng thời gian thực hiện các công việc",
    ], 0,
    "Trên sơ đồ Gantt: **trục tung** là công việc, **trục hoành** là thời gian, và nó **cho thấy rõ** tổng thời gian thực hiện dự án.",
    "Bẫy đảo trục rất hay ra! Hãy nhớ trực quan: thanh ngang nằm ngang theo **thời gian**.", "fig_ch4_gantt")

add("CH4", "Sơ đồ Gantt — Triển khai sớm/trễ", "Hay ra", 1, "File 222 Đề 3 C27",
    "Sơ đồ Gantt có thể được biểu diễn theo 2 phương thức: **triển khai sớm** và **triển khai chậm (trễ)**.",
    ["Đúng", "Sai"], 0,
    "**Đúng.** Chênh lệch giữa thanh triển khai sớm và trễ giúp nhìn thấy trực quan thời gian dự trữ của từng công tác.",
    "Công tác không dịch chuyển được giữa sớm và trễ chính là công tác găng.")

add("CH4", "Dự trữ tổng (Total Float)", "Rất hay ra", 1, "Đề HK211 P1 C2",
    "Thời gian mà một công tác có thể bị trễ nhưng **không làm ảnh hưởng đến thời gian hoàn thành dự án** được gọi là:",
    ["Thời gian dự trữ tổng", "Thời gian dự trữ tự do", "Thời gian dự trữ độc lập", "Thời gian dự trữ găng"], 0,
    "Dự trữ tổng $TF = LS - ES = LF - EF$ là khoảng trễ tối đa của một công tác mà không làm lùi ngày kết thúc toàn dự án.",
    "Liên quan **toàn dự án** ⇒ Dự trữ **tổng**. Chỉ liên quan **ES công tác sau** ⇒ Dự trữ **tự do**.")

add("CH4", "Nhiều đường găng", "Rất hay ra", 1, "Đề HK202 C16 / HK203 C8",
    "Một dự án có thể có **nhiều hơn 1 đường găng** (đường Gantt).",
    ["Đúng", "Sai"], 0,
    "**Đúng.** Khi có ≥ 2 chuỗi công tác từ đầu đến cuối cùng đạt độ dài lớn nhất $T_E$, tất cả đều là đường găng.",
    "Ví dụ thực tế: HK202 (n=6) có 2 đường găng ACDFH & BDFH; HK203 có 2 đường ACE & ABDE.")

add("CH4", "Dự trữ các công tác nối tiếp", "Hay ra", 1, "File 222 Đề 1 C9",
    "\"Trong sơ đồ mạng, thời gian dự trữ của các công tác nối tiếp nhau là **độc lập** với nhau.\" Phát biểu này là:",
    ["Đúng", "Sai"], 1,
    "**Sai.** Nếu công tác trước dùng hết thời gian dự trữ của nó thì công tác sau sẽ **mất luôn phần dự trữ dùng chung đó**.",
    "Các công tác trên cùng một đường phụ **chia sẻ** chung thời gian dự trữ tổng!")

add("CH4", "4 tiêu chuẩn hoạch định thành công", "Rất hay ra", 1, "File 222 Đề 1 C14 / Slide Ch.4",
    "Bốn tiêu chuẩn chính đánh giá việc hoạch định dự án thành công gồm:",
    [
        "Nội dung – Có thể hiểu được – Có thể thay đổi được – Có thể sử dụng được",
        "Cụ thể – Đo được – Thực tiễn – Hạn chế thời gian",
        "Chi phí – Tiến độ – Chất lượng – Nhân sự",
        "Khởi đầu – Hoạch định – Thực hiện – Kết thúc",
    ], 0,
    "Theo Slide Ch.4: một kế hoạch tốt phải đảm bảo đủ **Nội dung**, **Dễ hiểu**, **Linh hoạt thay đổi**, và **Dùng được trong thực tế**.",
    "Đừng nhầm với SMART (đánh giá mục tiêu) hay 4 giai đoạn vòng đời!")

add("CH4", "Biểu đồ trách nhiệm", "Hay ra", 1, "Đề HK203 C17 / File 222 Đề 1 C20",
    "Công cụ nào sau đây cho thấy sự liên kết giữa **con người (các bên liên quan)** và **nhiệm vụ** trong dự án?",
    ["Biểu đồ / Ma trận trách nhiệm", "Cấu trúc phân việc (WBS)", "Sơ đồ Gantt", "Biểu đồ mốc thời gian"], 0,
    "Biểu đồ/Ma trận trách nhiệm (Responsibility Matrix) ánh xạ từng gói công việc WBS với người/nhóm chịu trách nhiệm.",
    "Nhắc tới liên kết người ↔ việc ⇒ chọn **Ma trận trách nhiệm**.")

add("CH4", "Bước đầu tiên hoạch định", "Hay ra", 1, "Đề HK211 P1 C4 & C10",
    "Bước đầu tiên trong quá trình định nghĩa và hoạch định dự án là:",
    [
        "Xác định phạm vi / mục tiêu sẽ chuyển giao cho khách hàng",
        "Thiết lập đường ngân sách cơ sở",
        "Xây dựng cấu trúc phân việc WBS",
        "Lập biểu đồ phụ tải nguồn lực",
    ], 0,
    "Luôn phải xác định rõ **mục tiêu & phạm vi dự án** trước khi chia nhỏ WBS, ước lượng ngân sách hay phân bổ nguồn lực.",
    "Mục tiêu/Phạm vi → WBS → Ước lượng → Lịch biểu → Ngân sách.")

add("CH4", "Tư duy hệ thống — Phản hồi", "Rất hay ra", 1, "Đề HK202 C15 / File 222 Đề 3 C6",
    "Theo tác giả James Lewis, tư duy hệ thống (Systems Thinking) **PHẢI** bao gồm các phản hồi (feedback) để tạo thành vòng tuần hoàn.",
    ["Đúng", "Sai"], 0,
    "**Đúng.** Đặc trưng cốt lõi của tư duy hệ thống là vòng lặp phản hồi (feedback loop) giữa các thành phần.",
    "Tư duy hệ thống = **có phản hồi** · Tư duy tuyến tính = **không có phản hồi**.")

add("CH4", "Tư duy hệ thống vs tuyến tính", "Rất hay ra", 1, "Đề HK202 C11 / File 222 Đề 3 C10",
    "Điểm **giống nhau** giữa tư duy hệ thống (Systems Thinking) và tư duy tuyến tính (Linear Thinking) là tính chất phản hồi.",
    ["Đúng", "Sai"], 1,
    "**Sai.** Tính phản hồi là điểm **khác nhau** cơ bản nhất: tư duy hệ thống có phản hồi, tư duy tuyến tính không có.",
    "Đề rất hay tráo chữ 'khác nhau' thành 'giống nhau'!")

add("CH4", "Thông tin đầu vào lập tiến độ", "Hay ra", 1, "File 222 Đề 3 C26 / Slide Ch.4",
    "Các thông tin **đầu vào** cho quá trình lập tiến độ dự án bao gồm:",
    [
        "Cấu trúc phân việc (WBS), mối quan hệ giữa các công tác, thời gian thực hiện các công tác",
        "Đường găng, biểu đồ nguồn lực, báo cáo kiểm toán",
        "Chỉ cần tổng ngân sách và ngày kết thúc dự kiến",
        "Báo cáo tài chính và hồ sơ thanh lý hợp đồng",
    ], 0,
    "Theo Slide Ch.4 (slide 45): đầu vào lập tiến độ gồm danh sách công tác (WBS), quan hệ logic, thời gian và nguồn lực mỗi công tác.",
    "Đường găng & tổng thời gian là **đầu ra**, không phải đầu vào.")

add("CH4", "4 phương pháp hoạch định", "Hay ra", 1, "File 222 Đề 1 C15",
    "Bốn phương pháp/công cụ phổ biến được sử dụng trong hoạch định dự án là:",
    [
        "Biểu đồ mốc thời gian, sơ đồ Gantt, cấu trúc phân việc (WBS), sơ đồ mạng",
        "Đấu thầu, hợp đồng, tuyển dụng, quảng bá",
        "Kiểm toán, thẩm định, thanh lý, chuyển giao",
        "FMEA, EV, AC, PV",
    ], 0,
    "Đây là 4 công cụ hoạch định cốt lõi trong Chương 4 (Milestone, Gantt, WBS, Network).",
    "Nhớ đủ 4 công cụ: **Mốc – Gantt – WBS – Mạng**.")

add("CH4", "4 chức năng quản lý", "Đã ra", 1, "File 222 Đề 3 C23",
    "Bốn chức năng cơ bản của quản lý là:",
    ["Hoạch định, tổ chức, lãnh đạo, kiểm tra", "Thiết kế, thi công, nghiệm thu, bảo trì", "Mua sắm, sản xuất, bán hàng, kế toán", "Ý tưởng, chọn dự án, lập lịch, thanh lý"], 0,
    "Chu trình quản lý kinh điển: Planning – Organizing – Leading – Controlling (POLC).",
    "Ghi nhớ: **Hoạch – Tổ – Lãnh – Kiểm**.")

add("CH4", "Cấu trúc dự án quy mô lớn", "Đã ra", 1, "File 222 Đề 1 C6",
    "Đối với các dự án có **quy mô lớn, độ phức tạp cao** và ý nghĩa quan trọng đối với tổ chức, loại hình tổ chức nào thích hợp nhất?",
    ["Cấu trúc dự án (chuyên trách)", "Cấu trúc chức năng thuần túy", "Không cần cơ cấu tổ chức", "Thuê ngoài toàn bộ việc quản lý"], 0,
    "Cấu trúc chuyên trách (Projectized) trao quyền tập trung cho PM và nhân sự toàn thời gian, phù hợp dự án lớn, phức tạp, ưu tiên cao.",
    "Dự án lớn, phức tạp, cấp bách ⇒ **Cấu trúc dự án**.")

# =========================================================
# CH5 — Quản lý rủi ro, FMEA & PERT (14 questions)
# =========================================================
add("CH5", "Bảo hiểm & Chuyển giao rủi ro", "Rất hay ra", 2, "Đề HK202 C17 / HK203 C22",
    "Việc ký hợp đồng với các công ty **bảo hiểm** là giải pháp để:",
    ["Chuyển giao rủi ro", "Tránh rủi ro", "Chấp nhận rủi ro", "Giảm thiểu rủi ro"], 0,
    "Ký bảo hiểm hoặc chuyển trách nhiệm cho bên thứ ba (thầu phụ, hợp đồng giá cố định) là chiến lược **Chuyển giao rủi ro (Transfer)**.",
    "Bảo hiểm / thầu phụ ⇒ **Chuyển giao**!")

add("CH5", "Bản chất PERT", "Rất hay ra", 2, "Đề HK202 C14 / HK203 C12",
    "Trong phương pháp phân tích và đánh giá tổng quan **PERT**, thời gian thực hiện các công tác:",
    [
        "Tuân theo hàm phân phối xác suất",
        "Là một hằng số tất định duy nhất",
        "Luôn bằng thời gian bi quan b",
        "Không thể ước tính trước",
    ], 0,
    "PERT là mô hình **xác suất** (thời gian tuân theo phân phối Beta dựa trên 3 ước lượng a, m, b), khác với CPM là mô hình tất định.",
    "CPM = **hằng số (tất định)** · PERT = **xác suất**.")

add("CH5", "PERT khi D = S", "Rất hay ra", 2, "Đề HK202 C7 / HK203 C1",
    "Gọi $S$ là thời gian kỳ vọng hoàn thành dự án (đường găng), $D$ là thời gian mong muốn. Nếu **$D = S$** thì xác suất hoàn thành dự án bằng:",
    ["50%", "100%", "30%", "Chưa đủ thông tin để kết luận"], 0,
    "Khi $D = S$, ta có $Z = (D - S)/\\sigma = 0 \\Rightarrow P(Z \\le 0) = 50\\%$.",
    "Không cần biết $\\sigma$ — hễ $D = S$ thì xác suất luôn đúng **50%**!")

add("CH5", "Điều kiện rủi ro chọn PERT", "Hay ra", 2, "Đề HK203 C13",
    "Khi thực hiện dự án mới trong điều kiện **rủi ro và bất định cao** về thời gian, ta nên sử dụng phương pháp nào?",
    ["PERT", "CPM", "Sơ đồ thanh ngang Gantt", "Biểu đồ mốc thời gian"], 0,
    "PERT sinh ra để xử lý sự không chắc chắn về thời lượng công tác nhờ 3 ước lượng lạc quan – thường gặp – bi quan.",
    "Từ khóa 'rủi ro / bất định cao' ⇒ **PERT**.")

add("CH5", "Khả năng xuất hiện rủi ro", "Rất hay ra", 2, "Đề HK211 P1 C14",
    "Theo vòng đời dự án, khả năng xuất hiện các sự kiện rủi ro sẽ:",
    ["Giảm dần theo thời gian", "Tăng dần theo thời gian", "Gần như giữ nguyên", "Giảm đột ngột ngay sau khi lập kế hoạch"], 0,
    "Càng về sau, phạm vi và thông tin kỹ thuật càng rõ ràng nên **xác suất xảy ra rủi ro giảm dần** (dù chi phí khắc phục nếu xảy ra lại tăng).",
    "Đừng nhầm **xác suất** (giảm dần) với **tác động tài chính** (tăng dần)!")

add("CH5", "Rủi ro rất hiếm xảy ra", "Rất hay ra", 2, "Đề HK211 P1 C15",
    "Nếu một sự kiện rủi ro **rất hiếm khi xuất hiện** và chi phí phòng ngừa cao, người quản lý thường chọn chiến lược:",
    ["Giữ lại (chấp nhận rủi ro)", "Tránh rủi ro", "Chuyển giao rủi ro", "Tăng cường rủi ro"], 0,
    "Với rủi ro tần suất rất thấp và thiệt hại chấp nhận được, chiến lược hiệu quả nhất là **Giữ lại / Chấp nhận (Retain / Accept)**.",
    "Hiếm + thiệt hại nhỏ ⇒ **Chấp nhận**. Lớn + xác suất cao ⇒ **Tránh/Giảm thiểu**.")

add("CH5", "Định nghĩa quản lý rủi ro", "Hay ra", 2, "Đề HK211 P1 C3",
    "Nỗ lực chủ động nhận ra và quản lý các vấn đề tiềm ẩn có thể xuất hiện khi triển khai dự án được gọi là:",
    ["Quản lý rủi ro", "Phân tích tình huống", "Kế hoạch dự phòng", "Kiểm soát chi phí"], 0,
    "Đó là định nghĩa chuẩn của **Quản lý rủi ro (Risk Management)** — quá trình chủ động xuyên suốt dự án.",
    "Phân tích tình huống hay kế hoạch dự phòng chỉ là **một bước con** trong quản lý rủi ro.")

add("CH5", "4 bước quản lý rủi ro", "Hay ra", 2, "Slide Ch.5 (tr.1)",
    "Thứ tự đúng của **4 bước** trong quy trình quản lý rủi ro dự án là:",
    [
        "Nhận diện → Đánh giá → Lập kế hoạch phản ứng → Kiểm soát phản ứng",
        "Đánh giá → Nhận diện → Chuyển giao → Kiểm toán",
        "Tránh rủi ro → Chấp nhận → Đánh giá → Nhận diện",
        "Nhận diện → Lập WBS → Đánh giá → Đóng dự án",
    ], 0,
    "Quy trình chuẩn Ch.5: B1 Nhận diện → B2 Đánh giá → B3 Phát triển kế hoạch phản ứng → B4 Kiểm soát & quản lý thay đổi.",
    "Nhớ chuỗi: **Nhận → Đánh → Ứng → Soát**.")

add("CH5", "Ma trận mức độ nghiêm trọng", "Hay ra", 2, "Slide Ch.5 (tr.3)",
    "Trên ma trận đánh giá rủi ro (Risk Severity Matrix), **vùng màu đỏ** thể hiện:",
    [
        "Rủi ro nghiêm trọng (xác suất & tác động cao, cần ưu tiên xử lý)",
        "Rủi ro nhỏ có thể chấp nhận",
        "Rủi ro trung bình cần theo dõi định kỳ",
        "Cơ hội tích cực của dự án",
    ], 0,
    "Đỏ = nghiêm trọng · Vàng = trung bình · Xanh = nhỏ.",
    "Xem hình ma trận 5×5: càng về góc trên bên phải càng đỏ.", "fig_ch5_risk_matrix")

add("CH5", "Công thức FMEA", "Hay ra", 2, "Slide Ch.5 (tr.3)",
    "Trong phương pháp **FMEA**, yếu tố **D (Detection)** trong công thức `Risk Value = I × P × D` mang ý nghĩa:",
    [
        "Độ khó/dễ được phát hiện của rủi ro",
        "Thời gian trễ dự kiến (Duration)",
        "Chi phí trực tiếp (Direct cost)",
        "Số ngày dự phòng (Delay)",
    ], 0,
    "FMEA đánh giá 3 chiều: **I** (Impact — mức nghiêm trọng), **P** (Probability — tần suất), **D** (Detection — mức độ khó phát hiện).",
    "Rủi ro càng **khó phát hiện**, điểm D càng lớn ⇒ Risk Value càng cao.")

add("CH5", "Kế hoạch dự phòng", "Đã ra", 2, "Slide Ch.5 (tr.4)",
    "Một **kế hoạch dự phòng (Contingency Plan)** hoàn chỉnh cần trả lời 4 câu hỏi nào?",
    [
        "Làm gì? Ở đâu? Khi nào? Ai thực hiện và chi phí bao nhiêu?",
        "Đường găng? Dự trữ tự do? Dự trữ tổng? Tổng thời gian?",
        "Ai chịu trách nhiệm? Điểm FMEA? Biểu đồ Gantt? Ngày kiểm toán?",
        "Chỉ cần ghi 'tùy tình hình mà xử lý'",
    ], 0,
    "Theo Slide Ch.5, kế hoạch dự phòng bắt buộc xác định rõ What/Where/When/Who+How much cùng **tín hiệu kích hoạt (trigger)** bằng văn bản.",
    "Thiếu **trigger kích hoạt** thì kế hoạch dự phòng dễ bị kích hoạt quá muộn.")

add("CH5", "Tránh rủi ro (Avoid)", "Đã ra", 2, "Slide Ch.5 (tr.4)",
    "Việc thay đổi hoàn toàn phương án thiết kế kỹ thuật để loại bỏ hẳn một nguy cơ hỏng hóc thuộc chiến lược:",
    ["Tránh rủi ro (Avoid)", "Chấp nhận rủi ro (Accept)", "Chuyển giao rủi ro (Transfer)", "Bỏ qua rủi ro"], 0,
    "**Tránh rủi ro** là thay đổi kế hoạch dự án nhằm loại bỏ hoàn toàn nguyên nhân hoặc đưa xác suất xảy ra về 0.",
    "Loại bỏ hoàn toàn = **Tránh** · Hạ xác suất/tác động = **Giảm thiểu**.")

add("CH5", "Cấu trúc RBS", "Đã ra", 2, "Slide Ch.5 (tr.2)",
    "Công cụ **RBS (Risk Breakdown Structure)** được sử dụng ở bước nào của quy trình quản lý rủi ro?",
    ["Bước 1: Nhận diện rủi ro", "Bước 2: Đánh giá rủi ro", "Bước 3: Kế hoạch phản ứng", "Bước 4: Kiểm soát thay đổi"], 0,
    "RBS phân loại rủi ro theo nhóm (kỹ thuật, bên ngoài, tổ chức, QLDA...) giúp brainstorm có hệ thống ở **Bước 1**.",
    "WBS chia công việc · RBS chia **nguồn rủi ro**.")

add("CH5", "Nguyên tắc cộng phương sai PERT", "Rất hay ra", 2, "File 222 Ch.4 (tr.15)",
    "Khi tính phương sai của tổng thời gian hoàn thành dự án trong phương pháp PERT, ta cộng phương sai của:",
    [
        "Chỉ các công tác nằm trên đường găng",
        "Tất cả các công tác trong toàn bộ dự án",
        "Chỉ các công tác không nằm trên đường găng",
        "Công tác đầu tiên và công tác cuối cùng",
    ], 0,
    "Thời gian hoàn thành dự án được quyết định bởi đường găng nên $\\sigma_{DA}^2 = \\sum_{i \\in CP} \\sigma_i^2$.",
    "Đây là lỗi tính toán số 1 sinh viên hay mắc trong phòng thi PERT!")

# =========================================================
# CH6 — Rút ngắn tiến độ & Điều hòa nguồn lực (12 questions)
# =========================================================
add("CH6", "Nguyên tắc rút ngắn tiến độ", "Rất hay ra", 2, "Đề HK202 C3 / HK203 C21 / HK211 P1 C6",
    "Khi phải rút ngắn tiến độ dự án (Crashing), trước tiên ta NÊN chọn rút ngắn công tác:",
    [
        "Nằm trên đường găng, có chi phí rút ngắn đơn vị nhỏ nhất",
        "Không nằm trên đường găng, có chi phí rút ngắn đơn vị nhỏ nhất",
        "Nằm trên đường găng, có chi phí rút ngắn đơn vị lớn nhất",
        "Không nằm trên đường găng, có chi phí rút ngắn đơn vị lớn nhất",
    ], 0,
    "Chỉ rút công tác trên **đường găng** mới thực sự giảm thời gian hoàn thành dự án; chọn **độ dốc nhỏ nhất** để tối thiểu hóa chi phí tăng thêm.",
    "Xuất hiện ở **3/3 đề thi chính thức** — thuộc lòng 100%!")

add("CH6", "Mục đích cân bằng nguồn lực", "Rất hay ra", 2, "Đề HK202 C2 / File 222 Đề 3 C3",
    "Trong các phát biểu sau, phát biểu nào **KHÔNG PHẢI** là mục đích của việc cân bằng nguồn lực trong dự án?",
    [
        "Tạo thêm việc làm cho xã hội từ việc thực hiện dự án",
        "Giảm bớt công sức / nỗ lực quản lý dự án",
        "Tăng cường sự ổn định trong việc triển khai",
        "Có thể giúp giảm chi phí thực hiện dự án",
    ], 0,
    "Cân bằng nguồn lực tối ưu việc sử dụng nguồn lực nội bộ (giảm dao động đỉnh–đáy), **không** nhằm mục đích tạo thêm việc làm cho xã hội.",
    "Câu hỏi siêu quen của IM1025 HCMUT!")

add("CH6", "Kéo dài tiến độ — Chọn công tác", "Hay ra", 2, "Đề HK203 C7 / Slide Ch.6 (slide 8)",
    "Khi **kéo dài** tiến độ dự án (từ trạng thái đang bị nén), ta nên kéo dài các công tác **nằm trên đường găng** trước.",
    ["Đúng", "Sai"], 1,
    "**Sai.** Quy trình slide Ch.6 nêu rõ: ưu tiên kéo dài công tác **KHÔNG nằm trên đường găng** có chi phí kéo dài đơn vị **lớn nhất** trước để không làm tăng thời gian dự án.",
    "Ngược lại hoàn toàn với Crashing: **Crashing** = Găng + nhỏ nhất · **Lengthening** = Không găng + lớn nhất.")

add("CH6", "Chi phí gián tiếp", "Rất hay ra", 2, "Đề HK211 P1 C7",
    "Chi phí **gián tiếp** của dự án bao gồm:",
    ["Tất cả các phát biểu trên đều đúng", "Chi phí quản lý", "Chi phí giám sát", "Chi phí tư vấn"], 0,
    "Chi phí quản lý, giám sát, tư vấn, thuê mặt bằng... không gắn trực tiếp với từng gói công việc riêng lẻ nên đều là chi phí gián tiếp (tăng theo thời gian dự án).",
    "Đọc kỹ đề: có cả quản lý, giám sát, tư vấn ⇒ chọn **Tất cả đều đúng**.")

add("CH6", "Lợi ích sơ đồ thời gian–chi phí", "Rất hay ra", 2, "Đề HK211 P1 C12",
    "Lợi ích của việc sử dụng **sơ đồ thời gian – chi phí** trong việc rút ngắn tiến độ dự án là:",
    [
        "Trình bày cả chi phí trực tiếp và chi phí gián tiếp",
        "Thể hiện được thời gian hoàn thành từng công tác",
        "Thể hiện được các công tác ảo",
        "Thay thế hoàn toàn cấu trúc phân việc WBS",
    ], 0,
    "Đồ thị thời gian–chi phí vẽ chung đường CP trực tiếp (giảm theo T), CP gián tiếp (tăng theo T) và Tổng CP để xác định **điểm tối ưu chi phí–thời gian**.",
    "Mục đích cuối cùng là tìm **tổng chi phí thấp nhất** (điểm đáy chữ U).")

add("CH6", "Cách thức cân bằng nguồn lực", "Hay ra", 2, "Đề HK203 C18 / Slide Ch.6 (slide 13)",
    "Việc cân bằng (điều hòa) nguồn lực được thực hiện bằng cách **dịch chuyển các công tác trong thời gian dự trữ** cho phép của chúng.",
    ["Đúng", "Sai"], 0,
    "**Đúng.** Dịch chuyển trong khoảng $TF$ giúp làm phẳng biểu đồ phụ tải nguồn lực mà không làm trễ ngày kết thúc dự án.",
    "Đó là bài toán **hạn chế thời gian** (time-constrained).")

add("CH6", "Ràng buộc thời gian vs nguồn lực", "Hay ra", 2, "Slide Ch.6 (slide 12)",
    "Trong bài toán **hạn chế nguồn lực (Resource-constrained)**, nếu nguồn lực tối đa bị giới hạn thấp hơn nhu cầu đỉnh thì ta sẽ:",
    [
        "Chấp nhận kéo dài thời gian hoàn thành dự án",
        "Bắt buộc tuyển thêm nhân sự không giới hạn",
        "Hủy bỏ các công tác không thích hợp",
        "Giữ nguyên thời gian dự án bằng cách bỏ qua giới hạn nguồn lực",
    ], 0,
    "Khi nguồn lực là cố định (không được vượt trần), hệ quả tất yếu là kéo dài thời gian hoàn thành dự án.",
    "Hạn chế **thời gian** ⇒ thêm nguồn lực · Hạn chế **nguồn lực** ⇒ kéo dài thời gian.", "fig_ch6_constraints")

add("CH6", "Chi phí khi kéo dài công tác nén", "Hay ra", 2, "Đề HK203 C9 & C23",
    "Việc kéo dài tiến độ của một dự án đang bị rút ngắn (nén) sẽ luôn làm tổng chi phí **trực tiếp** tăng lên.",
    ["Đúng", "Sai"], 1,
    "**Sai.** Kéo dài công tác từ mức bị nén về mức bình thường sẽ **giảm** chi phí trực tiếp (tiết kiệm phụ phí tăng ca/rút ngắn).",
    "Lưu ý: kéo dài lại làm **tăng** chi phí gián tiếp, nhưng giảm chi phí trực tiếp.")

add("CH6", "Phát sinh nhiều đường găng khi rút ngắn", "Hay ra", 2, "Slide Ch.6 (slide 4)",
    "Sau mỗi bước rút ngắn tiến độ dự án, việc **bắt buộc** phải làm tiếp theo là:",
    [
        "Cập nhật thời gian và kiểm tra lại tất cả các đường găng mới phát sinh",
        "Dừng lại ngay lập tức",
        "Xóa bỏ các công tác có dự trữ lớn",
        "Chuyển sang sơ đồ AOA",
    ], 0,
    "Khi rút đường găng cũ, một nhánh phụ có thể trở thành **đường găng mới** (song song). Nếu không kiểm tra lại, các bước sau sẽ tính sai.",
    "Đây là bước dễ quên nhất trong đề tự luận Crashing!")

add("CH6", "Thời gian mong muốn D vs S", "Đã ra", 2, "Slide Ch.6 (slide 2)",
    "Ta cần thực hiện biện pháp **cắt giảm độ dài (rút ngắn tiến độ)** của dự án khi:",
    [
        "Thời gian mong muốn $D$ nhỏ hơn thời gian dự kiến đường găng $S$ ($D < S$)",
        "Thời gian mong muốn $D$ lớn hơn $S$ ($D > S$)",
        "Mọi công tác đều có dự trữ bằng nhau",
        "Dự án không có chi phí trực tiếp",
    ], 0,
    "Chỉ khi khách hàng yêu cầu xong sớm hơn lịch bình thường ($D < S$) mới cần rút ngắn tiến độ (Crashing).",
    "Khi $D > S$ ta không cần rút ngắn mà có thể xem xét kéo dài để tiết kiệm.")

add("CH6", "Đồ thị điều hòa nguồn lực", "Đã ra", 2, "Slide Ch.6 (slide 11)",
    "Trên biểu đồ khối lượng nguồn lực theo thời gian, trạng thái được xem là **tốt hơn** sau khi điều hòa là:",
    [
        "Đỉnh và đáy san phẳng hơn, ít dao động giữa các tuần",
        "Tất cả nguồn lực dồn hết vào tuần đầu tiên",
        "Tổng số công-tuần giảm về 0",
        "Các công tác không găng đều bị loại bỏ",
    ], 0,
    "Điều hòa giúp nhu cầu nguồn lực đều đặn, tránh tuyển/sa thải nhân công liên tục giữa các tuần.",
    "Tổng diện tích (công-tuần) **không đổi**, chỉ phân bố đều hơn.", "fig_ch6_leveling_concept")

add("CH6", "Công tác có chi phí rút bằng nhau", "Đã ra", 2, "Slide Ch.6 (slide 6)",
    "Nếu trên đường găng có nhiều công tác cùng có chi phí rút ngắn đơn vị nhỏ nhất, quy tắc ưu tiên thường dùng trong bài mẫu slide Ch.6 là:",
    [
        "Ưu tiên công tác thực hiện sớm hơn (hoặc dùng chung cho nhiều đường)",
        "Chọn công tác cuối cùng của dự án",
        "Bỏ qua không rút công tác nào",
        "Chọn công tác có chi phí chuẩn lớn nhất",
    ], 0,
    "Trong bài mẫu slide Ch.6 (A–H), A, C, E đều có độ dốc 1,000 USD/tuần ⇒ ưu tiên rút **A** trước (sớm hơn).",
    "Rút sớm giúp giữ độ linh hoạt cho phần còn lại của dự án.")

# =========================================================
# CH7 — Kiểm soát dự án & EVM (16 questions)
# =========================================================
add("CH7", "Nhược điểm PP truyền thống", "Rất hay ra", 3, "Đề HK202 C13 / File 222 Đề 1 C3",
    "Nhược điểm lớn nhất của phương pháp **kiểm soát chi phí truyền thống** là:",
    [
        "Không phản ánh được tiến độ (% khối lượng hoàn thành) ứng với chi phí của dự án",
        "Không phản ánh được chi phí thực tế của dự án",
        "Cách tính toán quá phức tạp, phải dùng phần mềm chuyên dụng",
        "Không cho biết thời gian đã trôi qua",
    ], 0,
    "PP truyền thống chỉ so sánh kế hoạch và thực chi (PV vs AC), **không biết** đã làm xong bao nhiêu % việc và **không dự báo** được chi phí tương lai.",
    "Đáp án luôn xoay quanh: **thiếu thông tin tiến độ / % hoàn thành**.")

add("CH7", "PP truyền thống trình bày gì?", "Hay ra", 3, "Đề HK203 C3",
    "Phương pháp truyền thống cho việc kiểm soát chi phí dự án trình bày nội dung nào sau đây?",
    [
        "Phân tích khác biệt về chi phí giữa kế hoạch và thực tế",
        "% khối lượng công việc đã thực sự hoàn thành",
        "Chi phí trong tương lai nếu muốn hoàn thành dự án",
        "Tất cả đều đúng",
    ], 0,
    "Nó CHỈ thể hiện chênh lệch tiền theo kế hoạch vs tiền đã chi, hoàn toàn không có EV (% hoàn thành) hay EAC (tương lai).",
    "Câu này là mặt đối xứng của câu 'nhược điểm PP truyền thống'.")

add("CH7", "Chỉ số SPI > 1", "Rất hay ra", 3, "Đề HK211 P1 C5 / HK203 C4",
    "Chỉ số **SPI = 1.22** thể hiện dự án đang:",
    ["Vượt tiến độ (nhanh hơn kế hoạch)", "Trễ tiến độ", "Vượt chi phí", "Dưới chi phí"], 0,
    "$SPI = EV / PV$. Khi $SPI > 1$, giá trị làm ra lớn hơn kế hoạch ⇒ **vượt tiến độ** (tốt). SPI không đánh giá chi phí.",
    "Mẹo nhớ: **S**chedule = **T**iến độ · $>1$ luôn là **TỐT**.")

add("CH7", "Đánh giá tốt về chi phí", "Rất hay ra", 3, "Đề HK203 C5",
    "Trong phương pháp EVM, công việc được đánh giá là **tốt về mặt chi phí** nếu:",
    ["Cả CV > 0 và CPI > 1", "Chỉ số CV > 0 (sai)", "Chỉ số SPI > 1", "Chỉ số AV < 0"], 0,
    "$CV = EV - AC > 0$ tương đương với $CPI = EV/AC > 1$ — cả hai đều cho thấy giá trị làm ra lớn hơn tiền thực chi (dưới ngân sách).",
    "Đọc kỹ có đáp án **Cả hai đúng** — đừng dừng sớm ở đáp án đầu tiên!")

add("CH7", "SPI & CPI đo lường gì?", "Rất hay ra", 3, "Đề HK211 P1 C13",
    "Hai chỉ số **SPI** và **CPI** đo lường ______ của dự án:",
    ["Hiệu quả thực hiện (Performance)", "Sự ưu tiên", "Phạm vi", "Số lượng nhân sự"], 0,
    "SPI (Schedule Performance Index) và CPI (Cost Performance Index) thuộc nhóm **Chỉ số kết quả / hiệu quả thực hiện**.",
    "Chữ **P** giữa S**P**I và C**P**I chính là **Performance**.")

add("CH7", "Định nghĩa EV (BCWP)", "Rất hay ra", 3, "File 222 Đề 1 C17",
    "______ là chi phí dự tính của phần công việc **đã được thực hiện**.",
    ["BCWP (sách mới là EV)", "BCWS (sách mới là PV)", "ACWP (sách mới là AC)", "BAC"], 0,
    "**BCWP = Budgeted Cost of Work Performed = EV (Earned Value)**: giá trị làm ra dựa trên ngân sách chuẩn nhân % thực tế đã làm.",
    "Mẹo nhớ: `BCWS` = Scheduled (**PV**) · `BCWP` = Performed (**EV**) · `ACWP` = Actual (**AC**).")

add("CH7", "Thông số xác định trước từ kế hoạch", "Rất hay ra", 3, "Đề HK203 C25",
    "Một thông số cơ bản của phương pháp giá trị làm ra có thể được **xác định trước từ bản kế hoạch dự án** là:",
    ["BCWS (PV) — dự chi cho công việc theo kế hoạch", "BCWP (EV) — dự chi cho công việc đã thực hiện", "CV — sai lệch về chi phí", "ACWP (AC) — chi phí thực tế"], 0,
    "Chỉ có **PV (BCWS)** và **BAC** được lập sẵn ngay từ giai đoạn kế hoạch. EV, AC, CV chỉ có khi dự án đã chạy.",
    "Chữ **S** cuối BCW**S** = Scheduled (kế hoạch sẵn từ đầu).")

add("CH7", "Không thể dùng để đánh giá cả T & C", "Hay ra", 3, "File 222 Đề 1 C18",
    "Để đánh giá đầy đủ **cả tiến độ lẫn chi phí** của dự án tại một thời điểm, cặp thông số nào **KHÔNG ĐỦ**?",
    ["Chỉ EV và AC", "EV, PV và AC", "SPI và CPI", "SV và CV"], 0,
    "Chỉ có EV và AC thì chỉ đánh giá được chi phí (CV, CPI). Muốn đánh giá **tiến độ** bắt buộc phải có thêm **PV (BCWS)**.",
    "Thiếu **PV** ⇒ mù tiến độ! Thiếu **AC** ⇒ mù chi phí! Thiếu **EV** ⇒ về lại PP truyền thống!")

add("CH7", "Chi tiêu thấp hơn kế hoạch", "Rất hay ra", 3, "File 222 Đề 2 C3",
    "Tại một thời điểm nào đó, mức chi tiêu thực tế **thấp hơn** kế hoạch ($AC < PV$) thì đó luôn luôn là dấu hiệu tốt.",
    ["Đúng", "Sai"], 1,
    "**Sai.** Chi tiêu ít hơn kế hoạch có thể là do dự án đang **trễ tiến độ** (chưa làm xong việc nên chưa tiêu hết tiền), giống ví dụ làm đường 1,000 m ở slide Ch.7!",
    "Đừng bao giờ đánh giá dự án chỉ bằng việc so $AC$ với $PV$.")

add("CH7", "Quy trình kiểm soát dự án", "Rất hay ra", 3, "Đề HK203 C24 / File 222 Đề 1 C16",
    "Quá trình **kiểm soát dự án** bao gồm:",
    [
        "Tất cả các quá trình trên",
        "Giám sát, thu thập thông tin về tiến độ, chi phí, thành quả",
        "So sánh các thông tin thu thập với kế hoạch và yêu cầu đề ra",
        "Thực hiện các biện pháp sửa đổi, hiệu chỉnh khi có sai lệch",
    ], 0,
    "3 bước cốt lõi của Control: **Thu thập thông tin → So sánh với kế hoạch → Hiệu chỉnh**.",
    "Nhớ vòng lặp khép kín trong Slide Ch.7 (slide 25).")

add("CH7", "Phân biệt Giám sát vs Đánh giá", "Rất hay ra", 3, "Đề HK203 C6 / Slide Ch.7",
    "Chọn phát biểu **ĐÚNG** về sự khác biệt giữa **Đánh giá (Evaluation)** và **Giám sát (Monitoring)**:",
    [
        "Đánh giá dự án được thực hiện không thường xuyên nhưng mang tính toàn diện",
        "Đánh giá dự án được thực hiện thường xuyên mỗi ngày",
        "Giám sát dự án thường do chuyên gia độc lập bên ngoài thực hiện",
        "Cả giám sát và đánh giá đều hoàn toàn giống nhau",
    ], 0,
    "**Giám sát** làm thường xuyên (cung cấp thông tin nhanh cho QLDA); **Đánh giá** làm không thường xuyên nhưng toàn diện (thường có chuyên gia độc lập).",
    "Thường xuyên = **Giám sát** · Toàn diện = **Đánh giá**.")

add("CH7", "Bước đầu hệ thống giám sát", "Hay ra", 3, "Đề HK211 P1 C16",
    "Bước đầu tiên khi thiết kế hệ thống **giám sát dự án** là:",
    [
        "Xác định dữ liệu nào cần được thu thập",
        "Xác định ai là người thu thập dữ liệu",
        "Xác định cách thức thu thập dữ liệu",
        "Phân tích dữ liệu",
    ], 0,
    "Phải biết **cần thu thập thông tin gì (What)** trước rồi mới xác định ai thu thập, cách thu thập và cách phân tích.",
    "Logic tự nhiên: Cái gì? → Ai? → Bằng cách nào? → Phân tích.")

add("CH7", "3 trụ cột phạm vi kiểm soát", "Hay ra", 3, "Slide Ch.7 (tr.3)",
    "Ba trụ cột cốt lõi trong phạm vi kiểm soát dự án là:",
    [
        "Kỹ thuật (chất lượng), Thời gian (tiến độ), Chi phí",
        "Tiếp thị, Bán hàng, Hậu mãi",
        "Tuyển dụng, Đào tạo, Sa thải",
        "Thẩm định, Bảo hiểm, Thanh lý",
    ], 0,
    "Kiểm soát dự án luôn xoay quanh tam giác ràng buộc: **Chất lượng/Kỹ thuật – Thời gian – Chi phí**.",
    "Bất cứ khía cạnh nào lệch cũng kéo 2 khía cạnh còn lại lệch theo.")

add("CH7", "Nguồn gốc hệ thống EVM", "Đã ra", 3, "Slide Ch.7 (slide 38)",
    "Phương pháp giá trị làm ra (EVM) phát triển từ hệ thống tiêu chí kiểm soát tiến độ/chi phí **C/SCSC** do Bộ Quốc phòng Mỹ & NASA giới thiệu vào năm:",
    ["1967", "1995", "2005", "1945"], 0,
    "C/SCSC (Cost/Schedule Control System Criteria) ra đời năm **1967**, phát triển từ PERT/COST.",
    "Chi tiết dễ gặp ở câu hỏi đọc hiểu slide Ch.7.")

add("CH7", "Ý nghĩa của VACf", "Đã ra", 3, "Slide Ch.7 (slide 46)",
    "Trong dự báo EVM, công thức $VAC_f = BAC - EAC_f$. Nếu **$VAC_f < 0$** thì điều đó có nghĩa là:",
    [
        "Khi kết thúc, dự án dự kiến sẽ vượt ngân sách ban đầu",
        "Dự án dự kiến tiết kiệm được tiền",
        "Dự án sẽ hoàn thành đúng ngân sách",
        "Dự án đang vượt tiến độ",
    ], 0,
    "$VAC_f = BAC - EAC_f < 0 \\Leftrightarrow EAC_f > BAC$, tức tổng chi phí dự báo lớn hơn ngân sách được duyệt.",
    "Cũng như CV và SV, mọi `Variance` trong EVM **> 0 là TỐT, < 0 là XẤU**.")

add("CH7", "Đọc đường cong chữ S", "Đã ra", 3, "Slide Ch.7 (slide 42)",
    "Trên đường cong chữ S (slide 42) khi đường **BCWP (EV)** nằm **dưới** cả BCWS (PV) và ACWP (AC), ta kết luận dự án đang:",
    ["Trễ tiến độ và vượt chi phí", "Vượt tiến độ và dưới chi phí", "Đúng tiến độ và vượt chi phí", "Trễ tiến độ và tiết kiệm chi phí"], 0,
    "EV thấp hơn PV ⇒ trễ tiến độ ($SV < 0$). EV thấp hơn AC ⇒ vượt chi phí ($CV < 0$).",
    "Mẹo nhìn đồ thị S-curve: đường **EV (làm ra)** càng nằm **cao** càng tốt!", "fig_ch7_evm_scurve")

# =========================================================
# CH8 — Kết thúc dự án (14 questions)
# =========================================================
add("CH8", "4 vấn đề kết thúc dự án", "Rất hay ra", 3, "File 222 Đề 1 C19 / Slide Ch.8",
    "Bốn vấn đề cốt lõi cần quản lý ở giai đoạn kết thúc dự án bao gồm:",
    [
        "Con người – Truyền thông – Thông tin – Quyền lực",
        "Thiết kế – Thi công – Kiểm toán – Thanh lý",
        "Phạm vi – Tiến độ – Chi phí – Chất lượng",
        "Lập kế hoạch – Tổ chức – Lãnh đạo – Kiểm tra",
    ], 0,
    "Bốn chương mục lớn trong Slide Ch.8 là quản lý về: **Con người (nhân sự), Truyền thông, Thông tin, Quyền lực**.",
    "Nhìn ngay hình tổng quan Ch.8 để ghi nhớ 4 từ khóa!", "fig_ch8_closure_issues")

add("CH8", "Tâm lý nhân sự khi kết thúc", "Rất hay ra", 3, "File 222 Đề 1 C5 / Slide Ch.8",
    "Tâm lý của nhân viên trong tổ dự án ở giai đoạn kết thúc thường **lo lắng nhất** về:",
    [
        "Công việc tương lai sau khi dự án kết thúc",
        "Quy trình lập sơ đồ Gantt",
        "Màu sắc của báo cáo tổng kết",
        "Việc tính lại chỉ số SPI đầu dự án",
    ], 0,
    "Khi dự án sắp đóng, thành viên lo lắng về vị trí tiếp theo nên dễ giảm động lực, lơ là công việc còn lại hoặc sớm đi tìm việc mới.",
    "Giải pháp: truyền thông kế hoạch kết thúc **sớm** và định hướng công việc kế tiếp.")

add("CH8", "Kết thúc khó hơn khởi đầu", "Rất hay ra", 3, "File 222 Đề 1 C4 & Đề 2 C4",
    "Thông thường việc **kết thúc dự án**:",
    [
        "Khó khăn hơn so với giai đoạn khởi đầu dự án",
        "Dễ dàng hơn so với giai đoạn khởi đầu dự án",
        "Không cần lập kế hoạch riêng",
        "Không ảnh hưởng tới uy tín của tổ chức",
    ], 0,
    "Giai đoạn cuối dễ phát sinh tồn đọng, giảm nhiệt huyết nhân sự, xung đột nghiệm thu và áp lực tài chính nên **khó khăn hơn khởi đầu**.",
    "Nhớ câu Đ/S ngược lại: 'Kết thúc dễ hơn khởi đầu' ⇒ **SAI**!")

add("CH8", "Trường hợp thường thấy khi kết thúc", "Rất hay ra", 3, "Đề HK202 C20 / File 222 Đề 3 C9",
    "Một trong các trường hợp thường thấy nhất khi kết thúc dự án là dự án ______.",
    ["Bị kéo dài", "Hoàn tất sớm hơn kế hoạch", "Không tốn chi phí đóng", "Không cần nghiệm thu"], 0,
    "Các công việc tồn đọng, nhân sự phân tán và thiếu động lực khiến giai đoạn kết thúc rất hay **bị kéo dài (drag on)**.",
    "Câu này xuất hiện nguyên văn trong đề HK202 C20!")

add("CH8", "Đánh giá hiệu suất cá nhân", "Rất hay ra", 3, "Đề HK202 C6 / File 222 Đề 3 C4",
    "Khi thực hiện **đánh giá hiệu suất** ở giai đoạn kết thúc dự án, **KHÔNG NÊN**:",
    [
        "So sánh hiệu suất giữa các cá nhân trong nhóm dự án với nhau",
        "Khởi đầu bằng việc để cá nhân tự đánh giá hiệu suất của mình",
        "Nhất quán và công bằng đối với tất cả thành viên",
        "Dựa trên mục tiêu và tiêu chí rõ ràng",
    ], 0,
    "So sánh giữa các thành viên gây mâu thuẫn, mất đoàn kết và phá hỏng tinh thần làm việc nhóm.",
    "Nguyên tắc nhân sự: đánh giá **theo tiêu chí công việc**, không xếp hạng so sánh người này với người kia.")

add("CH8", "Hoạt động chính khi kết thúc (loại trừ)", "Rất hay ra", 3, "Đề HK211 P1 C8",
    "Việc thực hiện kết thúc dự án bao gồm 5 hoạt động chính sau, **NGOẠI TRỪ**:",
    [
        "Gửi email thông báo chung cho đội dự án rằng dự án đã hoàn tất",
        "Làm cho khách hàng chấp nhận kết quả dự án (nghiệm thu)",
        "Khóa nguồn lực và chuyển sang các mục đích sử dụng khác",
        "Đóng các tài khoản và thanh toán hết các hóa đơn",
    ], 0,
    "5 công việc chính slide Ch.8: (1) Khách hàng chấp nhận sản phẩm, (2) Khóa/chuyển nguồn lực, (3) Tái phân công nhân sự, (4) Đóng tài khoản/hóa đơn, (5) Đánh giá đội/PM. Chỉ gửi email thông báo là chưa đủ và không thuộc 5 bước chuẩn.",
    "Xem hình 5 công việc thực thi kế hoạch kết thúc!", "fig_ch8_closure_tasks")

add("CH8", "Vận hành & bảo trì (loại trừ)", "Rất hay ra", 3, "Đề HK211 P1 C9",
    "Tất cả những công việc sau đều thuộc giai đoạn kết thúc dự án, **NGOẠI TRỪ**:",
    [
        "Phối hợp các hoạt động vận hành và bảo trì thường xuyên",
        "Phân tích hiệu quả và thành công của dự án",
        "Lưu trữ các thông tin hồ sơ của dự án",
        "Tập hợp các báo cáo tổng kết",
    ], 0,
    "Vận hành và bảo trì diễn ra **sau khi** dự án đã kết thúc và bàn giao quyền lực cho đơn vị vận hành.",
    "Dự án = tạm thời · Vận hành & bảo trì = lặp lại thường xuyên sau bàn giao.")

add("CH8", "Phần trong bài học kinh nghiệm", "Hay ra", 3, "Đề HK211 P1 C11",
    "Phần ______ trong báo cáo bài học kinh nghiệm (Lessons Learned) được thiết kế để cải thiện hiệu suất của dự án hiện tại và tương lai.",
    ["Kế hoạch hành động hiệu chỉnh", "Tư vấn cá nhân", "Hồi tưởng lại toàn bộ câu chuyện", "Danh sách lỗi cá nhân"], 0,
    "Theo Larson & Gray, bài học kinh nghiệm có giá trị thực tiễn nhờ **kế hoạch hành động / khuyến nghị hiệu chỉnh** để dự án sau không lặp lỗi.",
    "Nhắc tới cải thiện hiệu suất tương lai ⇒ **Kế hoạch hành động hiệu chỉnh**.")

add("CH8", "Kiểm toán sau dự án", "Hay ra", 3, "Slide Ch.8 (tr.6) / File 222",
    "Phát biểu nào **ĐÚNG** về báo cáo **Kiểm toán sau dự án (Post-project Audit)**?",
    [
        "Không phải là báo cáo kế toán chi phí; là cơ sở pháp lý và tham chiếu cho dự án tương lai",
        "Chỉ là bảng kê hóa đơn kế toán chi tiết",
        "Chỉ thực hiện khi dự án bị hủy bỏ giữa chừng",
        "Do đối thủ cạnh tranh thực hiện",
    ], 0,
    "Kiểm toán sau dự án do khách hàng & tổ dự án thực hiện để kiểm tra mức độ hoàn thành, chi phí, kỹ thuật quản lý — **không phải báo cáo kế toán chi phí**.",
    "Bẫy hay ra: 'Kiểm toán sau dự án là báo cáo kế toán' ⇒ **SAI**!")

add("CH8", "Thẩm định sau dự án", "Hay ra", 3, "Slide Ch.8 (tr.6) / File 222",
    "Khảo sát toàn bộ dự án từ giai đoạn hình thành ý tưởng đầu tiên cho đến **2–3 năm sau khi kết thúc** là đặc trưng của:",
    ["Thẩm định sau dự án (Post-project Appraisal)", "Kiểm toán sau dự án (Audit)", "Họp khởi động (Kick-off)", "Lập kế hoạch WBS"], 0,
    "**Thẩm định sau dự án** do khách hàng hoặc bên thứ 3 độc lập thực hiện, kéo dài 2–3 năm sau bàn giao để đánh giá lợi ích thực sự.",
    "Từ khóa: **bên thứ 3 độc lập / 2–3 năm sau** ⇒ **Thẩm định**.")

add("CH8", "Họp với khách hàng khi kết thúc", "Hay ra", 3, "Đề HK203 C2 / Slide Ch.8 (tr.3)",
    "Trong giai đoạn kết thúc dự án, các cuộc họp trao đổi về mục tiêu, yêu cầu và phản hồi kết quả giữa khách hàng và nhóm dự án được tổ chức thường xuyên hơn.",
    ["Đúng", "Sai"], 0,
    "**Đúng.** Đáp án đề HK203 C2 là **Đúng** — giai đoạn cuối cần tăng cường truyền thông 2 chiều và họp mở rộng với khách hàng để chốt nghiệm thu dứt điểm.",
    "Phân biệt: khách hàng có thể giảm quan tâm tổng thể, nhưng lại **tăng** quan tâm chi tiết kết quả bàn giao.")

add("CH8", "Chuyển giao quyền lực", "Đã ra", 3, "Slide Ch.8 (tr.7)",
    "Bản chất của **quản lý chuyển giao quyền lực** trong giai đoạn kết thúc dự án là:",
    [
        "Chuyển giao quyền lực từ người quản lý dự án sang người vận hành dự án",
        "Thu hồi toàn bộ tài liệu không giao cho khách hàng",
        "Giữ lại quyền điều hành mãi mãi cho nhóm dự án",
        "Chuyển toàn bộ trách nhiệm cho nhà cung cấp cũ",
    ], 0,
    "Khi hoàn tất bàn giao, nhà QLDA phải chuyển quyền điều hành & quản lý sản phẩm sang đơn vị **vận hành / chủ đầu tư** một cách trang trọng.",
    "Nên có nghi lễ bàn giao chính thức để xác lập rõ ranh giới trách nhiệm.")

add("CH8", "Dự án chấm dứt đột ngột", "Đã ra", 3, "Slide Ch.8 (tr.8)",
    "Theo Slide Ch.8, nếu một dự án bị **chấm dứt đột ngột** (thất bại/hủy bỏ), giải pháp nhân sự tốt nhất để thực hiện việc đóng dự án là:",
    [
        "Nên tìm một người khác (quản lý đóng dự án) để kết thúc dự án",
        "Để mặc không cần làm thủ tục đóng",
        "Bắt buộc PM cũ ở lại vô thời hạn dù xung đột",
        "Xóa bỏ toàn bộ hồ sơ dự án",
    ], 0,
    "Khi dự án chấm dứt đột ngột, cảm xúc đội ngũ bị ảnh hưởng mạnh nên việc giao cho **người khác (Project Closure Manager)** đóng dự án sẽ khách quan và hiệu quả hơn.",
    "Còn nếu kết thúc thành công, nên báo trước **dự án tiếp theo** để giữ nhiệt huyết PM.")

add("CH8", "4 câu hỏi lập kế hoạch kết thúc", "Đã ra", 3, "Slide Ch.8 (tr.8)",
    "Kế hoạch kết thúc dự án phải trả lời được 4 câu hỏi cốt lõi nào?",
    [
        "WHAT (việc gì) – WHO (ai chịu trách nhiệm) – WHEN (khi nào) – HOW (bàn giao thế nào)",
        "PV – AC – EV – BAC",
        "a – m – b – Z",
        "I – P – D – FMEA",
    ], 0,
    "Kế hoạch kết thúc cần rõ ràng 4 yếu tố: **What – Who – When – How** để tránh bỏ sót đầu việc bàn giao hay thanh toán.",
    "Thiếu 1 trong 4 yếu tố này sẽ làm dự án kéo dài dai dẳng ở khâu đóng.")

assert len(questions) == 80, f"Expected 80 theory questions, got {len(questions)}"

from collections import Counter
cnt = Counter(q["chapter"] for q in questions)
print("Theory counts by chapter:", dict(cnt))
assert cnt == {"CH4": 24, "CH5": 14, "CH6": 12, "CH7": 16, "CH8": 14}, f"Unexpected: {cnt}"

ts = "import type { Question } from '../types';\n\nexport const THEORY_QUESTIONS: Question[] = " + json.dumps(questions, ensure_ascii=False, indent=2) + ";\n"
with open(OUT, "w", encoding="utf-8") as f:
    f.write(ts)

print(f"Wrote {len(questions)} theory questions to {OUT}")
