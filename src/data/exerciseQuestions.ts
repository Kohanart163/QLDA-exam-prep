import type { Question } from '../types';

export const EXERCISE_QUESTIONS: Question[] = [
  {
    "id": "ql-bt-001",
    "syllabusCode": "BT-001",
    "chapter": "CH4",
    "subtopic": "AON/CPM · Tính ES",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 1,
    "source": "Đề HK202 Bài 1 (n=6)",
    "prompt": "Cho mạng AON (đơn vị: ngày): A(4), B(6), C(2, sau A), D(3, sau B & C), E(2, sau D), F(5, sau D), G(2, sau E), H(2, sau G & F). Thời điểm bắt đầu sớm nhất $ES_D$ bằng:",
    "options": [
      "6 ngày",
      "4 ngày",
      "5 ngày",
      "7 ngày"
    ],
    "correctIndex": 0,
    "explanation": "$EF_A=4 \\Rightarrow EF_C=6$; $EF_B=6$. Do D hội tụ từ B và C nên $ES_D = \\max(EF_B, EF_C) = \\max(6, 6) = 6$ ngày.",
    "tip": "Đi xuôi tại nút hội tụ luôn chọn giá trị **MAX** của $EF$ các công tác trước.",
    "figureId": "fig_ch4_aon_node"
  },
  {
    "id": "ql-bt-002",
    "syllabusCode": "BT-002",
    "chapter": "CH4",
    "subtopic": "AON/CPM · Thời gian hoàn thành",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 1,
    "source": "Đề HK202 Bài 1 (n=6)",
    "prompt": "Cho mạng AON (đơn vị: ngày): A(4), B(6), C(2, sau A), D(3, sau B & C), E(2, sau D), F(5, sau D), G(2, sau E), H(2, sau G & F). Tổng thời gian hoàn thành dự án sớm nhất là:",
    "options": [
      "17 ngày",
      "16 ngày",
      "14 ngày",
      "15 ngày"
    ],
    "correctIndex": 1,
    "explanation": "Các đường: A–C–D–F–H = 4+2+3+5+2 = 16; B–D–F–H = 6+3+5+2 = 16; A–C–D–E–G–H = 15. Vậy $T_E = 16$ ngày.",
    "tip": "Liệt kê đủ mọi nhánh từ đầu đến cuối để đối chiếu nhanh với thuật toán đi xuôi."
  },
  {
    "id": "ql-bt-003",
    "syllabusCode": "BT-003",
    "chapter": "CH4",
    "subtopic": "AON/CPM · Đường găng",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 1,
    "source": "Đề HK202 Bài 1 (n=6)",
    "prompt": "Cho mạng AON (đơn vị: ngày): A(4), B(6), C(2, sau A), D(3, sau B & C), E(2, sau D), F(5, sau D), G(2, sau E), H(2, sau G & F). (Các) đường găng của dự án là:",
    "options": [
      "Chỉ duy nhất A–C–D–F–H",
      "A–C–D–E–G–H",
      "A–C–D–F–H và B–D–F–H",
      "Chỉ duy nhất B–D–F–H"
    ],
    "correctIndex": 2,
    "explanation": "Cả A–C–D–F–H và B–D–F–H đều có tổng độ dài bằng 16 ngày (bằng $T_E$).",
    "tip": "Một dự án hoàn toàn có thể có **2 đường găng song song** cùng độ dài."
  },
  {
    "id": "ql-bt-004",
    "syllabusCode": "BT-004",
    "chapter": "CH4",
    "subtopic": "AON/CPM · Dự trữ tổng",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 1,
    "source": "Đề HK202 Bài 1 (n=6)",
    "prompt": "Cho mạng AON (đơn vị: ngày): A(4), B(6), C(2, sau A), D(3, sau B & C), E(2, sau D), F(5, sau D), G(2, sau E), H(2, sau G & F). Thời gian dự trữ tổng ($TF$) của công tác G là:",
    "options": [
      "0 ngày",
      "2 ngày",
      "3 ngày",
      "1 ngày"
    ],
    "correctIndex": 3,
    "explanation": "$ES_G = EF_E = 9+2 = 11$, $EF_G = 13$. $LF_G = LS_H = 14$, $LS_G = 12$. Vậy $TF_G = 14 - 13 = 1$ ngày.",
    "tip": "Nhớ công thức kiểm tra kép: $TF = LS - ES = LF - EF$."
  },
  {
    "id": "ql-bt-005",
    "syllabusCode": "BT-005",
    "chapter": "CH4",
    "subtopic": "AON/CPM · Tính LF",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 1,
    "source": "Đề HK202 Bài 1 (n=7)",
    "prompt": "Với cùng sơ đồ mạng A–H như HK202 nhưng **B = 7 ngày** (thay vì 6 ngày; A=4, C=2, D=3, E=2, F=5, G=2, H=2). Thời điểm kết thúc trễ nhất $LF_A$ bằng:",
    "options": [
      "5 ngày",
      "4 ngày",
      "6 ngày",
      "7 ngày"
    ],
    "correctIndex": 0,
    "explanation": "$T_E = 17$ (đường B–D–F–H). Đi ngược: $LS_D = 7 \\Rightarrow LF_C = 7 \\Rightarrow LS_C = 5 \\Rightarrow LF_A = 5$ ngày.",
    "tip": "Đi ngược tại nút phân tách luôn lấy **MIN** của $LS$ các công tác sau."
  },
  {
    "id": "ql-bt-006",
    "syllabusCode": "BT-006",
    "chapter": "CH4",
    "subtopic": "AON/CPM · Dự trữ tổng",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 1,
    "source": "Đề HK202 Bài 1 (n=7)",
    "prompt": "Với cùng sơ đồ mạng A–H như HK202 nhưng **B = 7 ngày** (thay vì 6 ngày; A=4, C=2, D=3, E=2, F=5, G=2, H=2). Thời gian dự trữ tổng $TF_A$ và tổng thời gian dự án lần lượt là:",
    "options": [
      "TF(A) = 2 ngày; T = 18 ngày",
      "TF(A) = 1 ngày; T = 17 ngày",
      "TF(A) = 0 ngày; T = 17 ngày",
      "TF(A) = 1 ngày; T = 16 ngày"
    ],
    "correctIndex": 1,
    "explanation": "$ES_A=0, EF_A=4, LF_A=5, LS_A=1 \\Rightarrow TF_A = 1$ ngày. Đường găng duy nhất là B–D–F–H dài $7+3+5+2=17$ ngày.",
    "tip": "Khi B tăng từ 6 lên 7, nhánh A–C mất vai trò găng và có dư 1 ngày."
  },
  {
    "id": "ql-bt-007",
    "syllabusCode": "BT-007",
    "chapter": "CH4",
    "subtopic": "AON/CPM · Thời gian hoàn thành",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 1,
    "source": "Slide Ch.4 (slide 85)",
    "prompt": "Cho dự án 8 công tác (tuần): A(2), B(3), C(5, sau A), D(3, sau B), E(4, sau C), F(4, sau C), G(5, sau D & E), H(2, sau F & G). Thời gian hoàn thành dự án là:",
    "options": [
      "16 tuần",
      "20 tuần",
      "18 tuần",
      "15 tuần"
    ],
    "correctIndex": 2,
    "explanation": "Đường găng A–C–E–G–H có tổng thời gian $2+5+4+5+2 = 18$ tuần.",
    "tip": "Kiểm tra nhanh nhánh phụ: B–D–G–H = 13 tuần; A–C–F–H = 13 tuần."
  },
  {
    "id": "ql-bt-008",
    "syllabusCode": "BT-008",
    "chapter": "CH4",
    "subtopic": "AON/CPM · Dự trữ tổng",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 1,
    "source": "Slide Ch.4 (slide 85)",
    "prompt": "Cho dự án 8 công tác (tuần): A(2), B(3), C(5, sau A), D(3, sau B), E(4, sau C), F(4, sau C), G(5, sau D & E), H(2, sau F & G). Thời gian dự trữ tổng của công tác B và công tác F lần lượt là:",
    "options": [
      "TF(B) = 3 tuần; TF(F) = 5 tuần",
      "TF(B) = 5 tuần; TF(F) = 4 tuần",
      "TF(B) = 2 tuần; TF(F) = 5 tuần",
      "TF(B) = 5 tuần; TF(F) = 5 tuần"
    ],
    "correctIndex": 3,
    "explanation": "$ES_G = \\max(EF_D, EF_E) = \\max(6, 11) = 11 \\Rightarrow LF_D = 11 \\Rightarrow LS_D = 8 \\Rightarrow LF_B = 8 \\Rightarrow TF_B = 8 - 3 = 5$. Tương tự $LF_F = LS_H = 16$, $EF_F = 11 \\Rightarrow TF_F = 5$ tuần.",
    "tip": "Cả B và F đều nằm trên các nhánh phụ ngắn hơn đường găng 5 tuần."
  },
  {
    "id": "ql-bt-009",
    "syllabusCode": "BT-009",
    "chapter": "CH4",
    "subtopic": "AON/CPM · Dự trữ tự do vs tổng",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 1,
    "source": "Slide Ch.4 (slide 85)",
    "prompt": "Cho dự án 8 công tác (tuần): A(2), B(3), C(5, sau A), D(3, sau B), E(4, sau C), F(4, sau C), G(5, sau D & E), H(2, sau F & G). Thời gian dự trữ **tự do** ($FF$) của công tác D là:",
    "options": [
      "5 tuần",
      "0 tuần",
      "3 tuần",
      "4 tuần"
    ],
    "correctIndex": 0,
    "explanation": "$EF_D = 3+3 = 6$. Công tác sau duy nhất là G có $ES_G = 11$. Vậy $FF_D = ES_G - EF_D = 11 - 6 = 5$ tuần.",
    "tip": "Khác với $TF$ dùng $LS_{sau}$, $FF$ luôn dùng **$ES_{sau} - EF$**."
  },
  {
    "id": "ql-bt-010",
    "syllabusCode": "BT-010",
    "chapter": "CH4",
    "subtopic": "AON/CPM · Thời gian hoàn thành",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 1,
    "source": "Bài tập tổng hợp Ch.4",
    "prompt": "Dự án A–G (ngày): A(4), B(2), C(5, sau A), D(3, sau A), E(6, sau B & D), F(4, sau C), G(3, sau E & F). Thời gian hoàn thành dự án và đường găng là:",
    "options": [
      "T = 14 ngày; B–E–G",
      "T = 16 ngày; A–C–F–G và A–D–E–G",
      "T = 15 ngày; A–D–E–G",
      "T = 16 ngày; Chỉ A–C–F–G"
    ],
    "correctIndex": 1,
    "explanation": "A–C–F–G = 4+5+4+3 = 16; A–D–E–G = 4+3+6+3 = 16; B–E–G = 2+6+3 = 11. Có 2 đường găng cùng dài 16 ngày.",
    "tip": "Đừng vội dừng khi tìm được 1 đường găng — hãy kiểm tra mọi nhánh có cùng độ dài."
  },
  {
    "id": "ql-bt-011",
    "syllabusCode": "BT-011",
    "chapter": "CH4",
    "subtopic": "AON/CPM · Tính ES",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 1,
    "source": "Bài tập tổng hợp Ch.4",
    "prompt": "Dự án A–G (ngày): A(4), B(2), C(5, sau A), D(3, sau A), E(6, sau B & D), F(4, sau C), G(3, sau E & F). Giá trị $ES_E$ và $TF_B$ lần lượt là:",
    "options": [
      "ES(E) = 7; TF(B) = 4",
      "ES(E) = 6; TF(B) = 3",
      "ES(E) = 7; TF(B) = 5",
      "ES(E) = 2; TF(B) = 5"
    ],
    "correctIndex": 2,
    "explanation": "$EF_B = 2$, $EF_D = 4+3 = 7 \\Rightarrow ES_E = \\max(2, 7) = 7$. $LF_B = LS_E = 7 \\Rightarrow TF_B = 7 - 2 = 5$ ngày.",
    "tip": "Nhánh B không phải găng vì bị công tác D (kết thúc ngày 7) chặn ở nút E."
  },
  {
    "id": "ql-bt-012",
    "syllabusCode": "BT-012",
    "chapter": "CH4",
    "subtopic": "AON/CPM · Đọc hình & tính ES",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 1,
    "source": "Slide Ch.4 (slide 92)",
    "prompt": "Cho mạng AON như hình: A(2), B(4), C(4, sau A & B), D(1, sau C), E(12, sau B). Giá trị $ES_C$, $TF_D$ và tổng thời gian dự án lần lượt là:",
    "options": [
      "ES(C) = 2; TF(D) = 7; T = 16",
      "ES(C) = 4; TF(D) = 6; T = 15",
      "ES(C) = 4; TF(D) = 0; T = 16",
      "ES(C) = 4; TF(D) = 7; T = 16"
    ],
    "correctIndex": 3,
    "explanation": "$ES_C = \\max(EF_A, EF_B) = \\max(2, 4) = 4$. $EF_D = 4+4+1 = 9$. Nhánh B–E dài $4+12 = 16$ nên $T = 16$, $TF_D = 16 - 9 = 7$.",
    "tip": "Công tác kết thúc không phải lúc nào cũng găng — nhánh E dài hơn nhánh C–D!",
    "figureId": "fig_ch4_aon_example"
  },
  {
    "id": "ql-bt-013",
    "syllabusCode": "BT-013",
    "chapter": "CH4",
    "subtopic": "AON · Quan hệ có độ trễ FS",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 1,
    "source": "Slide Ch.4 (slide 88)",
    "prompt": "Hai công tác nối tiếp qua quan hệ **FS = 6**: A có $ES=0, t=2, EF=2$; B có $t=10$. Giá trị $ES_B$ và $EF_B$ lần lượt là:",
    "options": [
      "ES(B) = 8; EF(B) = 18",
      "ES(B) = 2; EF(B) = 12",
      "ES(B) = 6; EF(B) = 16",
      "ES(B) = 10; EF(B) = 20"
    ],
    "correctIndex": 0,
    "explanation": "Quan hệ FS=6 nghĩa là B bắt đầu sau khi A kết thúc 6 đơn vị: $ES_B = EF_A + 6 = 2 + 6 = 8$, $EF_B = 8 + 10 = 18$.",
    "tip": "Với FS = L, ta luôn cộng thêm độ trễ: $ES_{sau} = EF_{trước} + L$.",
    "figureId": "fig_ch4_fs_relation"
  },
  {
    "id": "ql-bt-014",
    "syllabusCode": "BT-014",
    "chapter": "CH4",
    "subtopic": "AON · Quan hệ SS",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 1,
    "source": "Slide Ch.4 (slide 89)",
    "prompt": "Công tác A ($ES=0, t=6, EF=6$) liên kết với công tác B ($t=4$) bằng quan hệ **SS = 4**. Giá trị $ES_B$ và $EF_B$ lần lượt là:",
    "options": [
      "ES(B) = 2; EF(B) = 6",
      "ES(B) = 4; EF(B) = 8",
      "ES(B) = 10; EF(B) = 14",
      "ES(B) = 6; EF(B) = 10"
    ],
    "correctIndex": 1,
    "explanation": "SS=4 nghĩa là B bắt đầu sau khi A **bắt đầu** 4 đơn vị: $ES_B = ES_A + 4 = 0 + 4 = 4$, $EF_B = 4 + 4 = 8$.",
    "tip": "SS so **Start với Start**, không lấy $EF_A$."
  },
  {
    "id": "ql-bt-015",
    "syllabusCode": "BT-015",
    "chapter": "CH4",
    "subtopic": "AON · Quan hệ FF",
    "kind": "exercise",
    "frequency": "Đã ra",
    "roadmapDay": 1,
    "source": "Slide Ch.4 (slide 90)",
    "prompt": "Công tác A ($ES=0, t=6, EF=6$) liên kết với công tác B ($t=4$) bằng quan hệ **FF = 5**. Giá trị $EF_B$ và $ES_B$ lần lượt là:",
    "options": [
      "EF(B) = 9; ES(B) = 5",
      "EF(B) = 12; ES(B) = 8",
      "EF(B) = 11; ES(B) = 7",
      "EF(B) = 10; ES(B) = 6"
    ],
    "correctIndex": 2,
    "explanation": "FF=5 nghĩa là B kết thúc sau khi A **kết thúc** 5 đơn vị: $EF_B = EF_A + 5 = 6 + 5 = 11 \\Rightarrow ES_B = 11 - 4 = 7$.",
    "tip": "Với FF = L, tính **$EF_B$ trước**, rồi trừ thời lượng $t_B$ để ra $ES_B$."
  },
  {
    "id": "ql-bt-016",
    "syllabusCode": "BT-016",
    "chapter": "CH4",
    "subtopic": "AON/CPM · Ứng dụng thưởng/phạt",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 1,
    "source": "Bài tập Ex_Topic4 (Larson & Gray)",
    "prompt": "Hợp đồng quy định xong trong **17 ngày** thưởng 500 USD, trễ mỗi ngày phạt 100 USD. Các công tác: A(3), B(5), C(4, sau A), D(6, sau A & B), E(4, sau C & D), F(3, sau E). Kết quả tài chính dự kiến là:",
    "options": [
      "Thưởng 500 USD (hoàn thành 16 ngày)",
      "Hòa vốn (hoàn thành đúng 17 ngày)",
      "Phạt 200 USD (hoàn thành 19 ngày)",
      "Phạt 100 USD (hoàn thành 18 ngày)"
    ],
    "correctIndex": 3,
    "explanation": "Đường găng B–D–E–F = 5+6+4+3 = 18 ngày. Trễ 1 ngày so với mốc 17 ⇒ bị phạt $1 \\times 100 = 100$ USD.",
    "tip": "So sánh $T_E$ với mốc hợp đồng để xác định số ngày thưởng hay phạt."
  },
  {
    "id": "ql-bt-017",
    "syllabusCode": "BT-017",
    "chapter": "CH4",
    "subtopic": "AON/CPM · Free Float vs Total Float",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 1,
    "source": "Bài tập Ex_Topic4",
    "prompt": "Hợp đồng quy định xong trong **17 ngày** thưởng 500 USD, trễ mỗi ngày phạt 100 USD. Các công tác: A(3), B(5), C(4, sau A), D(6, sau A & B), E(4, sau C & D), F(3, sau E). Thời gian dự trữ tổng $TF_C$ và $ES_E$ lần lượt là:",
    "options": [
      "TF(C) = 4 ngày; ES(E) = 11 ngày",
      "TF(C) = 2 ngày; ES(E) = 11 ngày",
      "TF(C) = 0 ngày; ES(E) = 11 ngày",
      "TF(C) = 4 ngày; ES(E) = 9 ngày"
    ],
    "correctIndex": 0,
    "explanation": "$EF_C = 3+4 = 7$; $EF_D = \\max(3,5)+6 = 11 \\Rightarrow ES_E = \\max(7,11) = 11$. $LF_C = LS_E = 11 \\Rightarrow TF_C = 11 - 7 = 4$ ngày.",
    "tip": "Đường găng là B–D–E–F nên mọi công tác nằm hoàn toàn trên nhánh A–C đều có dự trữ dương."
  },
  {
    "id": "ql-bt-018",
    "syllabusCode": "BT-018",
    "chapter": "CH4",
    "subtopic": "Sơ đồ Gantt · Đọc tổng thời gian",
    "kind": "exercise",
    "frequency": "Đã ra",
    "roadmapDay": 1,
    "source": "Slide Ch.4 (slide 53)",
    "prompt": "Trên sơ đồ Gantt ở hình dưới, nếu công tác C kéo dài thêm 2 tuần thì thời gian hoàn thành dự án tăng từ 22 tuần lên:",
    "options": [
      "26 tuần",
      "24 tuần",
      "22 tuần",
      "23 tuần"
    ],
    "correctIndex": 1,
    "explanation": "Công tác C nằm trên đường găng A–C–F–G ($T = 22$ tuần, $TF_C = 0$). Kéo dài C thêm 2 tuần làm toàn bộ dự án trễ thêm 2 tuần ⇒ 24 tuần.",
    "tip": "Công tác nằm trên đường găng trễ bao nhiêu thì toàn dự án trễ ít nhất bấy nhiêu.",
    "figureId": "fig_ch4_gantt"
  },
  {
    "id": "ql-bt-019",
    "syllabusCode": "BT-019",
    "chapter": "CH5",
    "subtopic": "PERT · Thời gian kỳ vọng t_e",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 2,
    "source": "File ôn tập 222 Ch.4",
    "prompt": "Một công tác có thời gian lạc quan $a = 2$, thường gặp $m = 3$, bi quan $b = 10$ (ngày). Thời gian kỳ vọng $t_e$ và phương sai $\\sigma^2$ là:",
    "options": [
      "t_e = 4 ngày; σ² = 4/3 ≈ 1.33",
      "t_e = 4.5 ngày; σ² = 1.00",
      "t_e = 4 ngày; σ² = 16/9 ≈ 1.78",
      "t_e = 5 ngày; σ² = 16/9 ≈ 1.78"
    ],
    "correctIndex": 2,
    "explanation": "$t_e = (2 + 4\\cdot 3 + 10)/6 = 24/6 = 4$ ngày. $\\sigma^2 = ((10 - 2)/6)^2 = (8/6)^2 = 16/9 \\approx 1.78$.",
    "tip": "Cẩn thận đừng quên **bình phương** khi tính phương sai $\\sigma^2$!",
    "figureId": "fig_ch5_pert_formulas"
  },
  {
    "id": "ql-bt-020",
    "syllabusCode": "BT-020",
    "chapter": "CH5",
    "subtopic": "PERT · Trường hợp thiếu m",
    "kind": "exercise",
    "frequency": "Đã ra",
    "roadmapDay": 2,
    "source": "Slide Ch.5 / File ôn tập 222",
    "prompt": "Theo công thức slide HCMUT, nếu không thể xác định thời gian thường gặp $m$, công tác có $a = 3$ ngày và $b = 7$ ngày sẽ có $t_e$ bằng:",
    "options": [
      "5.0 ngày",
      "4.0 ngày",
      "5.5 ngày",
      "4.5 ngày"
    ],
    "correctIndex": 3,
    "explanation": "Theo slide/File ôn tập 222: $t_e = (2a + 3b)/6 = (6 + 21)/6 = 27/6 = 4.5$ ngày.",
    "tip": "Ghi nhớ công thức đặc biệt khi thiếu $m$: $t_e = (2a + 3b)/6$ (khác trung bình cộng $(a+b)/2$)."
  },
  {
    "id": "ql-bt-021",
    "syllabusCode": "BT-021",
    "chapter": "CH5",
    "subtopic": "PERT · Phương sai dự án",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 2,
    "source": "Đề HK211 P2 Q10",
    "prompt": "Dự án thiết kế kệ bếp (HK211): A(8,10,12), B(1,2,3), C(1,3,5 sau B), D(2,6,10 sau A), E(5,6,7 sau D), F(7,10,13 sau A & C). Phương sai của dự án $\\sigma_{DA}^2$ bằng:",
    "options": [
      "2.33",
      "3.69",
      "1.53",
      "2.89"
    ],
    "correctIndex": 0,
    "explanation": "Đường găng A–D–E ($t_e = 10+6+6 = 22$ ngày). $\\sigma_{DA}^2 = \\sigma_A^2 + \\sigma_D^2 + \\sigma_E^2 = \\frac{4+16+1}{9} = \\frac{21}{9} \\approx 2.33$.",
    "tip": "TUYỆT ĐỐI KHÔNG cộng phương sai của B, C, F vì chúng không nằm trên đường găng!"
  },
  {
    "id": "ql-bt-022",
    "syllabusCode": "BT-022",
    "chapter": "CH5",
    "subtopic": "PERT · Xác suất thuận P(T≤D)",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 2,
    "source": "Đề HK211 P2 Q6",
    "prompt": "Dự án thiết kế kệ bếp (HK211): A(8,10,12), B(1,2,3), C(1,3,5 sau B), D(2,6,10 sau A), E(5,6,7 sau D), F(7,10,13 sau A & C). Xác suất hoàn thành dự án trong **21 ngày** xấp xỉ:",
    "options": [
      "84%",
      "26%",
      "45%",
      "67%"
    ],
    "correctIndex": 1,
    "explanation": "$T_E = 22$, $\\sigma = \\sqrt{2.3333} \\approx 1.5275$. $Z = (21 - 22)/1.5275 \\approx -0.655 \\Rightarrow P \\approx 25.6\\% \\approx 26\\%$.",
    "tip": "Vì $D = 21 < T_E = 22$ nên $Z < 0$, xác suất bắt buộc **nhỏ hơn 50%**."
  },
  {
    "id": "ql-bt-023",
    "syllabusCode": "BT-023",
    "chapter": "CH5",
    "subtopic": "PERT · Bài toán ngược (P=70%)",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 2,
    "source": "Đề HK211 P2 Q2",
    "prompt": "Dự án thiết kế kệ bếp (HK211): A(8,10,12), B(1,2,3), C(1,3,5 sau B), D(2,6,10 sau A), E(5,6,7 sau D), F(7,10,13 sau A & C). Nếu muốn xác suất hoàn thành đạt **70%** ($Z_0.7 \\approx 0.524$), thời gian yêu cầu gần nhất là:",
    "options": [
      "19 ngày",
      "21 ngày",
      "23 ngày",
      "22 ngày"
    ],
    "correctIndex": 2,
    "explanation": "$D = T_E + Z\\cdot\\sigma = 22 + 0.5244 \\times 1.5275 = 22.80 \\approx 23$ ngày.",
    "tip": "Nhớ làm tròn lên khi cam kết tiến độ để đảm bảo xác suất đạt ≥ 70%."
  },
  {
    "id": "ql-bt-024",
    "syllabusCode": "BT-024",
    "chapter": "CH5",
    "subtopic": "PERT · Bài toán ngược (P=90%)",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 2,
    "source": "Đề HK211 P2 Q7",
    "prompt": "Dự án thiết kế kệ bếp (HK211): A(8,10,12), B(1,2,3), C(1,3,5 sau B), D(2,6,10 sau A), E(5,6,7 sau D), F(7,10,13 sau A & C). Nếu muốn xác suất hoàn thành đạt **90%** ($Z_0.9 \\approx 1.282$), thời gian yêu cầu gần nhất là:",
    "options": [
      "22 ngày",
      "20 ngày",
      "26 ngày",
      "24 ngày"
    ],
    "correctIndex": 3,
    "explanation": "$D = 22 + 1.2816 \\times 1.5275 = 23.96 \\approx 24$ ngày.",
    "tip": "Mốc vàng nên thuộc: $Z_{80\\%}=0.84$, $Z_{85\\%}=1.04$, $Z_{90\\%}=1.28$, $Z_{95\\%}=1.645$."
  },
  {
    "id": "ql-bt-025",
    "syllabusCode": "BT-025",
    "chapter": "CH5",
    "subtopic": "PERT · Thông số AON trung bình",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 2,
    "source": "Đề HK211 P2 Q1",
    "prompt": "Dự án thiết kế kệ bếp (HK211): A(8,10,12), B(1,2,3), C(1,3,5 sau B), D(2,6,10 sau A), E(5,6,7 sau D), F(7,10,13 sau A & C). Ở điều kiện trung bình, giá trị $LS_F$ và $TF_F$ lần lượt là:",
    "options": [
      "LS(F) = 12; TF(F) = 2",
      "LS(F) = 10; TF(F) = 0",
      "LS(F) = 14; TF(F) = 4",
      "LS(F) = 16; TF(F) = 6"
    ],
    "correctIndex": 0,
    "explanation": "$ES_F = \\max(10, 5) = 10$, $EF_F = 20$. Do $T_E = 22$ nên $LF_F = 22$, $LS_F = 12$, $TF_F = 2$ ngày.",
    "tip": "F có độ dài $t_e = 10$ nên không thuộc đường găng A–D–E (22 ngày)."
  },
  {
    "id": "ql-bt-026",
    "syllabusCode": "BT-026",
    "chapter": "CH5",
    "subtopic": "PERT · Dự án Beta (Chẵn)",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 2,
    "source": "Đề HK202 Bài 3 (n=2)",
    "prompt": "Dự án Beta (HK202) có đường găng A–C–E với $A(2,2,2)$, $C(2,3,4)$, $E(6,8,10)$. Với $D = 12$ ngày, giá trị $Z$ và xác suất $P(T \\le 12)$ là:",
    "options": [
      "Z = −2.00; P ≈ 2.3%",
      "Z = −1.34; P ≈ 9%",
      "Z = +1.34; P ≈ 91%",
      "Z = −0.75; P ≈ 23%"
    ],
    "correctIndex": 1,
    "explanation": "$T_E = 2+3+8 = 13$. $\\sigma^2 = 0 + 1/9 + 4/9 = 5/9 \\Rightarrow \\sigma \\approx 0.7454$. $Z = (12-13)/0.7454 = -1.34 \\Rightarrow P \\approx 9\\%$.",
    "tip": "Hai giá trị đối xứng $D = T_E \\pm 1$ luôn có $Z$ đối nhau và tổng xác suất = 100%."
  },
  {
    "id": "ql-bt-027",
    "syllabusCode": "BT-027",
    "chapter": "CH5",
    "subtopic": "PERT · Dự án Beta (Lẻ)",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 2,
    "source": "Đề HK202 Bài 3 (n=4)",
    "prompt": "Cùng dự án Beta ($T_E = 13$, $\\sigma \\approx 0.7454$ ngày), nếu thời gian mong muốn là $D = 14$ ngày thì xác suất hoàn thành xấp xỉ:",
    "options": [
      "84%",
      "75%",
      "91%",
      "9%"
    ],
    "correctIndex": 2,
    "explanation": "$Z = (14 - 13)/0.7454 = +1.34 \\Rightarrow P(Z \\le 1.34) = 1 - 0.09 = 91\\%$.",
    "tip": "Dùng tính đối xứng bảng chuẩn: $P(Z \\le z) = 1 - P(Z \\le -z)$."
  },
  {
    "id": "ql-bt-028",
    "syllabusCode": "BT-028",
    "chapter": "CH5",
    "subtopic": "PERT · Mạng lớn 11 công tác",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 2,
    "source": "Đề HK203 Câu 26–27 (N=1)",
    "prompt": "Trong đề HK203 (N=1), đường găng là A–F–I–K với $A(6,14,16)$, $F(5,7,9)$, $I(1,5,9)$, $K(1,4,7)$. Thời gian kỳ vọng $T_E$ và phương sai $\\sigma_{DA}^2$ là:",
    "options": [
      "T_E = 28 ngày; σ² = 5.33",
      "T_E = 30 ngày; σ² = 6.50",
      "T_E = 29 ngày; σ² = 4.67",
      "T_E = 29 ngày; σ² = 6.00"
    ],
    "correctIndex": 3,
    "explanation": "$t_e$: A=13, F=7, I=5, K=4 $\\Rightarrow T_E = 29$. Phương sai: $(10/6)^2 + (4/6)^2 + (8/6)^2 + (6/6)^2 = (100+16+64+36)/36 = 216/36 = 6.00$.",
    "tip": "Mẹo tính nhanh: gom cùng mẫu số **36** rồi cộng tử số $(b-a)^2$ trước khi chia!"
  },
  {
    "id": "ql-bt-029",
    "syllabusCode": "BT-029",
    "chapter": "CH5",
    "subtopic": "PERT · Xác suất D=31 (HK203)",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 2,
    "source": "Đề HK203 Câu 27 (N=1)",
    "prompt": "Tiếp tục dự án HK203 ($T_E = 29$ ngày, $\\sigma_{DA}^2 = 6$), xác suất hoàn thành trong $D = 31$ ngày là:",
    "options": [
      "79.3%",
      "65.9%",
      "84.1%",
      "72.6%"
    ],
    "correctIndex": 0,
    "explanation": "$\\sigma = \\sqrt{6} \\approx 2.4495$, $Z = (31 - 29)/2.4495 = 0.816 \\Rightarrow P \\approx 79.29\\% \\approx 79.3\\%$.",
    "tip": "Ghi nhớ: $\\sqrt{6} \\approx 2.45$ nên $2/2.45 \\approx 0.82$."
  },
  {
    "id": "ql-bt-030",
    "syllabusCode": "BT-030",
    "chapter": "CH5",
    "subtopic": "PERT · Xác suất trễ P(T > D)",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 2,
    "source": "Bài tập Ex_PERT",
    "prompt": "Một dự án có $T_E = 24$ tuần và độ lệch chuẩn đường găng $\\sigma = 2$ tuần. Xác suất dự án **kéo dài hơn 28 tuần** là:",
    "options": [
      "15.87%",
      "2.28%",
      "97.72%",
      "4.56%"
    ],
    "correctIndex": 1,
    "explanation": "$Z = (28 - 24)/2 = +2.00$. $P(T \\le 28) = 97.72\\% \\Rightarrow P(T > 28) = 1 - 0.9772 = 2.28\\%$.",
    "tip": "Đọc kỹ đề hỏi **trong vòng** ($\\le$) hay **kéo dài hơn / trễ hơn** ($>$)!"
  },
  {
    "id": "ql-bt-031",
    "syllabusCode": "BT-031",
    "chapter": "CH5",
    "subtopic": "PERT · Hai mốc xác suất đối xứng",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 2,
    "source": "Bài tập ôn Ch.5",
    "prompt": "Dự án có $T_E = 30$ ngày và $\\sigma = 3$ ngày. Khoảng thời gian để xác suất hoàn thành nằm trong khoảng $P = 84.13\\%$ ($Z = 1.0$) là:",
    "options": [
      "36 ngày",
      "27 ngày",
      "33 ngày",
      "31.5 ngày"
    ],
    "correctIndex": 2,
    "explanation": "$D = T_E + Z\\cdot\\sigma = 30 + 1.0 \\times 3 = 33$ ngày.",
    "tip": "Quy tắc 68–95–99.7: $Z=1 \\Rightarrow 84.13\\%$, $Z=2 \\Rightarrow 97.72\\%$, $Z=3 \\Rightarrow 99.87\\%$."
  },
  {
    "id": "ql-bt-032",
    "syllabusCode": "BT-032",
    "chapter": "CH5",
    "subtopic": "PERT · Trường hợp D = T_E",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 2,
    "source": "Đề HK202 & HK203",
    "prompt": "Một dự án có 4 công tác găng nối tiếp với $T_E = 45$ ngày và $\\sigma^2 = 16$. Xác suất hoàn thành đúng hoặc sớm hơn 45 ngày là:",
    "options": [
      "68%",
      "45%",
      "Chưa đủ dữ kiện",
      "50%"
    ],
    "correctIndex": 3,
    "explanation": "Khi $D = T_E = 45$, $Z = (45 - 45)/4 = 0 \\Rightarrow P(Z \\le 0) = 50\\%$ (phân phối chuẩn đối xứng quanh trung bình).",
    "tip": "Mọi dự án PERT khi $D = T_E$ đều có xác suất đúng **50%**, không phụ thuộc độ lớn phương sai."
  },
  {
    "id": "ql-bt-033",
    "syllabusCode": "BT-033",
    "chapter": "CH5",
    "subtopic": "FMEA · Tính chỉ số rủi ro",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 2,
    "source": "Slide Ch.5 (tr.3)",
    "prompt": "Trong phân tích FMEA, một rủi ro có mức nghiêm trọng $I = 5$, tần suất $P = 4$, độ khó phát hiện $D = 3$. Giá trị rủi ro (**Risk Value**) là:",
    "options": [
      "60",
      "12",
      "20",
      "45"
    ],
    "correctIndex": 0,
    "explanation": "$\\text{Risk Value} = I \\times P \\times D = 5 \\times 4 \\times 3 = 60$.",
    "tip": "FMEA nhân cả 3 yếu tố — không phải chỉ $P \\times I$ như ma trận 2 chiều!",
    "figureId": "fig_ch5_fmea"
  },
  {
    "id": "ql-bt-034",
    "syllabusCode": "BT-034",
    "chapter": "CH5",
    "subtopic": "PERT · So sánh 2 đường găng",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 2,
    "source": "File ôn tập 222 Ch.4",
    "prompt": "Nếu dự án có 2 đường cùng độ dài kỳ vọng $T_E = 20$ ngày: đường 1 có $\\sigma_1^2 = 4$, đường 2 có $\\sigma_2^2 = 9$. Với $D = 23$ ngày, xét theo đường nào cho đánh giá **thận trọng hơn (xác suất hoàn thành thấp hơn)**?",
    "options": [
      "Cộng cả hai phương sai (σ² = 13)",
      "Đường 2 (σ = 3, P = 84.1%)",
      "Đường 1 (σ = 2, P = 93.3%)",
      "Hai đường như nhau"
    ],
    "correctIndex": 1,
    "explanation": "Với $D > T_E$, phương sai lớn hơn làm $Z$ nhỏ hơn: $Z_2 = 3/3 = 1.0 \\Rightarrow 84.1\\% < Z_1 = 3/2 = 1.5 \\Rightarrow 93.3\\%$.",
    "tip": "Khi $D > T_E$: đường có **phương sai LỚN hơn** cho xác suất thấp hơn (rủi ro trễ cao hơn) — không cộng phương sai 2 đường song song!"
  },
  {
    "id": "ql-bt-035",
    "syllabusCode": "BT-035",
    "chapter": "CH6",
    "subtopic": "Crashing · Chi phí rút ngắn đơn vị",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 2,
    "source": "Đề HK211 P2",
    "prompt": "Trong dự án Greendale, công tác **C** có thời gian chuẩn 4 ngày (1,500 USD) và rút ngắn 2 ngày (2,500 USD). Chi phí rút ngắn đơn vị của C là:",
    "options": [
      "250 USD/ngày",
      "750 USD/ngày",
      "500 USD/ngày",
      "1,000 USD/ngày"
    ],
    "correctIndex": 2,
    "explanation": "$c_C = (2{,}500 - 1{,}500)/(4 - 2) = 1{,}000/2 = 500$ USD/ngày.",
    "tip": "Công thức độ dốc luôn chia cho **số ngày rút được** $(t_{\\text{chuẩn}} - t_{\\text{rút}})$."
  },
  {
    "id": "ql-bt-036",
    "syllabusCode": "BT-036",
    "chapter": "CH6",
    "subtopic": "Crashing · Thời gian ngắn nhất",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 2,
    "source": "Đề HK211 P2 Q13",
    "prompt": "Dự án Greendale (HK211): A(3→3, 3000→3000), B(3→2, 2000→2700, sau A), C(4→2, 1500→2500, sau A), D(5→4, 2500→3500, sau B,C), E(4→2, 1000→1200), F(4→2, 3000→3800, sau E), G(6→4, 6000→6800, sau D,F). CP gián tiếp: 10,000 USD cho 10 ngày + 700 USD/ngày thêm. Nếu không quan tâm chi phí, thời gian ngắn nhất để hoàn thành dự án là:",
    "options": [
      "11 ngày",
      "8 ngày",
      "14 ngày",
      "13 ngày"
    ],
    "correctIndex": 3,
    "explanation": "Rút tối đa tất cả: A–C–D–G = 3+2+4+4 = 13; A–B–D–G = 3+2+4+4 = 13; E–F–G = 2+2+4 = 8. Thời gian ngắn nhất là **13 ngày**.",
    "tip": "Thời gian ngắn nhất bằng **độ dài đường dài nhất** khi mọi công tác đã rút tối đa."
  },
  {
    "id": "ql-bt-037",
    "syllabusCode": "BT-037",
    "chapter": "CH6",
    "subtopic": "Crashing · Rút 1 ngày đầu tiên",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 2,
    "source": "Đề HK211 P2 Q20",
    "prompt": "Dự án Greendale (HK211): A(3→3, 3000→3000), B(3→2, 2000→2700, sau A), C(4→2, 1500→2500, sau A), D(5→4, 2500→3500, sau B,C), E(4→2, 1000→1200), F(4→2, 3000→3800, sau E), G(6→4, 6000→6800, sau D,F). CP gián tiếp: 10,000 USD cho 10 ngày + 700 USD/ngày thêm. Để giảm **1 ngày** (từ 18 xuống 17 ngày) với chi phí tăng ít nhất, chọn rút:",
    "options": [
      "Công tác G (+400 USD)",
      "Công tác E (+100 USD)",
      "Công tác C (+500 USD)",
      "Công tác B & C (+1,200 USD)"
    ],
    "correctIndex": 0,
    "explanation": "Đường găng ban đầu A–C–D–G (18 ngày). Dù E rẻ nhất (100 USD/d) nhưng E không nằm trên đường găng! Trên đường găng, G rẻ nhất (400 USD/ngày).",
    "tip": "Bẫy kinh điển: KHÔNG bao giờ chọn công tác rẻ nhất nếu nó không nằm trên đường găng!"
  },
  {
    "id": "ql-bt-038",
    "syllabusCode": "BT-038",
    "chapter": "CH6",
    "subtopic": "Crashing · Giảm 3 ngày & CP tăng thêm",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 2,
    "source": "Đề HK211 P2 Q14 & Q18",
    "prompt": "Dự án Greendale (HK211): A(3→3, 3000→3000), B(3→2, 2000→2700, sau A), C(4→2, 1500→2500, sau A), D(5→4, 2500→3500, sau B,C), E(4→2, 1000→1200), F(4→2, 3000→3800, sau E), G(6→4, 6000→6800, sau D,F). CP gián tiếp: 10,000 USD cho 10 ngày + 700 USD/ngày thêm. Nếu giảm thời gian từ 18 xuống **15 ngày** (-3 ngày), chi phí trực tiếp **tăng thêm** và **tổng CP trực tiếp mới** là:",
    "options": [
      "Tăng 900 USD; Tổng 19,900 USD",
      "Tăng 1,300 USD; Tổng 20,300 USD",
      "Tăng 1,200 USD; Tổng 20,200 USD",
      "Tăng 2,100 USD; Tổng 21,100 USD"
    ],
    "correctIndex": 1,
    "explanation": "Bước 1–2: rút G 2 ngày (+800 USD → 16d). Bước 3: rút C 1 ngày (+500 USD → 15d). Tăng thêm $800+500 = 1{,}300$ USD; tổng CP trực tiếp = $19{,}000 + 1{,}300 = 20{,}300$ USD.",
    "tip": "Sau khi rút C 1 ngày, **2 đường găng song song** A–C–D–G và A–B–D–G cùng bằng 15 ngày!"
  },
  {
    "id": "ql-bt-039",
    "syllabusCode": "BT-039",
    "chapter": "CH6",
    "subtopic": "Crashing · Hai đường găng song song",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 2,
    "source": "Đề HK211 P2 Q21",
    "prompt": "Dự án Greendale (HK211): A(3→3, 3000→3000), B(3→2, 2000→2700, sau A), C(4→2, 1500→2500, sau A), D(5→4, 2500→3500, sau B,C), E(4→2, 1000→1200), F(4→2, 3000→3800, sau E), G(6→4, 6000→6800, sau D,F). CP gián tiếp: 10,000 USD cho 10 ngày + 700 USD/ngày thêm. Sau khi giảm còn 15 ngày (2 đường găng A–C–D–G và A–B–D–G), để giảm thêm **1 ngày xuống 14 ngày**, nên chọn phương án nào?",
    "options": [
      "Rút C (+500 USD) ⇒ Tổng tăng +1,800 USD",
      "Rút F (+400 USD) ⇒ Tổng tăng +1,700 USD",
      "Rút D (+1,000 USD) ⇒ Tổng tăng +2,300 USD",
      "Rút B & C (+1,200 USD) ⇒ Tổng tăng +2,500 USD"
    ],
    "correctIndex": 2,
    "explanation": "Để cả 2 đường găng giảm 1 ngày, so sánh: D chung (1,000 USD) vs tổ hợp B+C (700+500 = 1,200 USD). Chọn D ⇒ tăng tích lũy $1{,}300 + 1{,}000 = 2{,}300$ USD.",
    "tip": "Rút riêng C không giảm được thời gian dự án vì nhánh A–B–D–G vẫn dài 15 ngày."
  },
  {
    "id": "ql-bt-040",
    "syllabusCode": "BT-040",
    "chapter": "CH6",
    "subtopic": "Crashing · Điểm tối ưu chi phí–thời gian",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 2,
    "source": "Đề HK211 P2 Q15 & Q16",
    "prompt": "Dự án Greendale (HK211): A(3→3, 3000→3000), B(3→2, 2000→2700, sau A), C(4→2, 1500→2500, sau A), D(5→4, 2500→3500, sau B,C), E(4→2, 1000→1200), F(4→2, 3000→3800, sau E), G(6→4, 6000→6800, sau D,F). CP gián tiếp: 10,000 USD cho 10 ngày + 700 USD/ngày thêm. Thời gian hoàn thành **tối ưu** và **tổng chi phí thấp nhất** (gồm trực tiếp + gián tiếp) là:",
    "options": [
      "14 ngày; 34,100 USD",
      "16 ngày; 34,000 USD",
      "18 ngày; 34,600 USD",
      "15 ngày; 33,800 USD"
    ],
    "correctIndex": 3,
    "explanation": "18d: 19,000+15,600=34,600 · 17d: 34,300 · 16d: 34,000 · **15d: 20,300+13,500=33,800** · 14d: 21,300+12,800=34,100 · 13d: 34,600. Đáy tối ưu là 15 ngày!",
    "tip": "Mẹo dừng nhanh: tiếp tục rút chừng nào **chi phí rút biên < chi phí gián tiếp/ngày (700 USD)**."
  },
  {
    "id": "ql-bt-041",
    "syllabusCode": "BT-041",
    "chapter": "CH6",
    "subtopic": "Crashing · Hai đường găng từ đầu",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 2,
    "source": "Đề HK203 Câu 28 (N=1)",
    "prompt": "Dự án HK203 (N=1): A(4→3, 1010→1190), B(3→1, 1200→1300, sau A), C(5→3, 2000→2400, sau A), D(2→2, 600→600, sau B), E(6→5, 700→780, sau C,D). Giảm xuống **14 tuần** (từ 15) chọn rút:",
    "options": [
      "E 1 tuần; Tổng CP = 5,590 USD",
      "B 1 tuần; Tổng CP = 5,560 USD",
      "A 1 tuần; Tổng CP = 5,690 USD",
      "B & C 1 tuần; Tổng CP = 5,760 USD"
    ],
    "correctIndex": 0,
    "explanation": "Cả A–C–E và A–B–D–E đều dài 15 tuần. Độ dốc: E=80, A=180, B=50, C=200. Hai công tác chung cả 2 nhánh là A (180) và E (80) ⇒ chọn E (80 USD). Tổng CP = 5,510 + 80 = 5,590 USD.",
    "tip": "Tìm công tác nằm **giao nhau** trên tất cả các đường găng trước khi xét tổ hợp cặp."
  },
  {
    "id": "ql-bt-042",
    "syllabusCode": "BT-042",
    "chapter": "CH6",
    "subtopic": "Crashing · Rút ngắn tối đa HK203",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 2,
    "source": "Đề HK203 Câu 29",
    "prompt": "Với cùng dữ liệu HK203 (A–E), thời gian ngắn nhất khi rút tối đa và tổng chi phí lúc đó là:",
    "options": [
      "10 tuần; 6,350 USD",
      "11 tuần; 6,270 USD",
      "12 tuần; 6,020 USD",
      "11 tuần; 6,190 USD"
    ],
    "correctIndex": 1,
    "explanation": "Rút E(1), A(1), B(2) & C(2): 2 nhánh cùng còn $3+3+5 = 11$ tuần. Tổng chi phí = $1{,}190+1{,}300+2{,}400+600+780 = 6{,}270$ USD.",
    "tip": "Lưu ý: chi phí tại điểm rút tối đa **không phụ thuộc $N$** vì $C_{\\text{rút}}(A) = 1{,}190$ cố định."
  },
  {
    "id": "ql-bt-043",
    "syllabusCode": "BT-043",
    "chapter": "CH6",
    "subtopic": "Crashing · Slide Ch.6 (D=14)",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 2,
    "source": "Slide Ch.6 (slide 5–6)",
    "prompt": "Bài toán mẫu slide Ch.6 (CP chuẩn 308,000 USD, đường găng A–C–E–G–H = 15 tuần). Độ dốc: A=1,000; C=1,000; E=1,000; D=1,000; G=2,000; H=3,000; F=500 (không găng). Để giảm xuống **14 tuần** (ưu tiên công tác sớm hơn):",
    "options": [
      "Rút G 1 tuần; Tổng = 310,000 USD",
      "Rút H 1 tuần; Tổng = 311,000 USD",
      "Rút A 1 tuần; Tổng = 309,000 USD",
      "Rút F 1 tuần; Tổng = 308,500 USD"
    ],
    "correctIndex": 2,
    "explanation": "Trên đường găng, A, C, E đều rẻ nhất (1,000 USD/tuần). Ưu tiên công tác sớm hơn ⇒ chọn **A** (+1,000 USD ⇒ 309,000 USD).",
    "tip": "Khi nhiều công tác găng có **cùng độ dốc nhỏ nhất**, ưu tiên công tác thực hiện sớm hơn hoặc dùng chung cho nhiều đường."
  },
  {
    "id": "ql-bt-044",
    "syllabusCode": "BT-044",
    "chapter": "CH6",
    "subtopic": "Crashing · Slide Ch.6 (D=13)",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 2,
    "source": "Slide Ch.6 (slide 6)",
    "prompt": "Tiếp nối ví dụ trên ở mốc **14 tuần** (309,000 USD), xuất hiện 2 đường găng song song A–C–E–G–H và B–D–G–H (A đã hết hạn rút). Để giảm tiếp xuống **13 tuần**, tổ hợp rẻ nhất (ưu tiên sớm hơn) là:",
    "options": [
      "Rút G 1 tuần (+2,000 USD ⇒ 311,000 USD)",
      "Rút H 1 tuần (+3,000 USD ⇒ 312,000 USD)",
      "Rút C 1 tuần (+1,000 USD ⇒ 310,000 USD)",
      "Rút C & D mỗi việc 1 tuần (+2,000 USD ⇒ 311,000 USD)"
    ],
    "correctIndex": 3,
    "explanation": "Các phương án: (C+D)=2,000; (E+D)=2,000; G=2,000; H=3,000. Ưu tiên công tác sớm hơn ⇒ chọn **C & D**, tổng = 311,000 USD.",
    "tip": "Nhớ kiểm tra công tác A đã rút hết giới hạn ở bước trước chưa!"
  },
  {
    "id": "ql-bt-045",
    "syllabusCode": "BT-045",
    "chapter": "CH6",
    "subtopic": "Crashing · VD 4.5 (D=10 ngày)",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 2,
    "source": "Slide Ch.6 (slide 7)",
    "prompt": "VD 4.5: A(7→4, 500→800), B(3→2, 200→350, sau A), C(6→4, 500→900), D(3→1, 200→500, sau C), E(2→1, 300→550, sau B,D). Tổng chi phí nhỏ nhất để xong trong **10 ngày** là:",
    "options": [
      "2,050 USD",
      "1,950 USD",
      "2,100 USD",
      "1,900 USD"
    ],
    "correctIndex": 0,
    "explanation": "Chuẩn: A–B–E=12 (1,700 USD), C–D–E=11. Độ dốc: A=100, B=150, C=200, D=150, E=250. Bước 1 (12→11): rút A (+100). Bước 2 (11→10): rút E (+250) hoặc A+D (+250). Tổng = 1,700 + 350 = **2,050 USD**.",
    "tip": "Luôn kiểm tra cả **tổ hợp cặp** lẫn **công tác chung** — ở đây E = A+D = 250 USD!"
  },
  {
    "id": "ql-bt-046",
    "syllabusCode": "BT-046",
    "chapter": "CH6",
    "subtopic": "Crashing · Giới hạn không thể rút",
    "kind": "exercise",
    "frequency": "Đã ra",
    "roadmapDay": 2,
    "source": "Bài tập ôn Ch.6",
    "prompt": "Công tác X có $t_{\\text{chuẩn}} = 5$ ngày, $t_{\\text{rút}} = 5$ ngày, $C_{\\text{chuẩn}} = C_{\\text{rút}} = 800$ USD. Khi lập bảng Crashing, ta ghi độ dốc của X là:",
    "options": [
      "160 USD/ngày",
      "Không thể rút ngắn (bỏ qua khi chọn)",
      "0 USD/ngày (ưu tiên rút đầu tiên)",
      "800 USD/ngày"
    ],
    "correctIndex": 1,
    "explanation": "Vì $t_{\\text{chuẩn}} - t_{\\text{rút}} = 0$, công tác X không thể nén thời gian thêm được nữa (tránh lỗi chia cho 0 và không được chọn rút).",
    "tip": "Nếu lỡ gán độ dốc = 0 sẽ bị bẫy chọn nhầm công tác không thể rút!"
  },
  {
    "id": "ql-bt-047",
    "syllabusCode": "BT-047",
    "chapter": "CH6",
    "subtopic": "Crashing · Kéo dài tiến độ",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 2,
    "source": "Đề HK203 Câu 9",
    "prompt": "Một dự án đang bị nén có chi phí trực tiếp **1,800 USD**. Khi kéo dài một công tác **không găng** thêm 1 đơn vị thời gian với chi phí kéo dài đơn vị là **100 USD**, chi phí trực tiếp mới bằng:",
    "options": [
      "1,800 USD",
      "2,000 USD",
      "1,700 USD",
      "1,900 USD"
    ],
    "correctIndex": 2,
    "explanation": "Kéo dài (giãn) công tác từ trạng thái nén giúp **tiết kiệm chi phí trực tiếp**: $1{,}800 - 100 = 1{,}700$ USD.",
    "tip": "Khác với Crashing (+chi phí), Lengthening ưu tiên kéo dài công tác không găng có chi phí **lớn nhất** để tiết kiệm nhiều nhất!"
  },
  {
    "id": "ql-bt-048",
    "syllabusCode": "BT-048",
    "chapter": "CH6",
    "subtopic": "Crashing · Tìm độ dốc biên",
    "kind": "exercise",
    "frequency": "Đã ra",
    "roadmapDay": 2,
    "source": "Bài tập ôn Ch.6",
    "prompt": "Dự án có 2 công tác trên đường găng: P (CP chuẩn 1,200 → rút 1,800, giảm 3 tuần) và Q (CP chuẩn 900 → rút 1,200, giảm 1 tuần). Nên chọn rút công tác nào trước?",
    "options": [
      "Q (300 USD/tuần)",
      "Chọn Q vì chênh lệch tổng chỉ 300 USD",
      "Rút đồng thời cả P và Q",
      "P (200 USD/tuần)"
    ],
    "correctIndex": 3,
    "explanation": "$c_P = 600/3 = 200$ USD/tuần < $c_Q = 300/1 = 300$ USD/tuần ⇒ ưu tiên rút P trước.",
    "tip": "Luôn so sánh **chi phí trên 1 đơn vị thời gian**, không so tổng chi phí chênh lệch!"
  },
  {
    "id": "ql-bt-049",
    "syllabusCode": "BT-049",
    "chapter": "CH6",
    "subtopic": "Crashing · Kiểm tra CP gián tiếp",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 2,
    "source": "Đề HK211 P2 style",
    "prompt": "Một dự án đang ở mốc 16 ngày (tổng CP = 25,000 USD). Chi phí gián tiếp là **600 USD/ngày**. Nếu rút đường găng 1 ngày tốn thêm **450 USD** chi phí trực tiếp, tổng chi phí mới sẽ:",
    "options": [
      "Giảm 150 USD (còn 24,850 USD)",
      "Tăng 450 USD (lên 25,450 USD)",
      "Giảm 600 USD (còn 24,400 USD)",
      "Không đổi"
    ],
    "correctIndex": 0,
    "explanation": "Thay đổi tổng CP = $+450 - 600 = -150$ USD ⇒ tổng chi phí giảm xuống còn **24,850 USD**.",
    "tip": "Quy tắc biên: **rút có lợi** khi `Chi phí rút/ngày < Chi phí gián tiếp/ngày`."
  },
  {
    "id": "ql-bt-050",
    "syllabusCode": "BT-050",
    "chapter": "CH6",
    "subtopic": "Crashing · Dừng đúng điểm tối ưu",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 2,
    "source": "Đề HK211 P2 style",
    "prompt": "Tiếp tục dự án có chi phí gián tiếp **600 USD/ngày**: để rút từ 15 xuống 14 ngày cần chi phí trực tiếp thêm **750 USD/ngày**. Có nên rút thêm 1 ngày để tối ưu tổng chi phí không?",
    "options": [
      "Không thể kết luận",
      "Không, vì 750 > 600 làm tổng chi phí tăng 150 USD",
      "Có, vì càng ngắn càng tiết kiệm",
      "Có, vì chi phí trực tiếp không ảnh hưởng tối ưu"
    ],
    "correctIndex": 1,
    "explanation": "Rút thêm tốn +750 USD trực tiếp nhưng chỉ tiết kiệm −600 USD gián tiếp ⇒ lỗ ròng +150 USD. Điểm tối ưu là **15 ngày**.",
    "tip": "Đây là lý do tồn tại chữ U (đáy tối ưu) trên đồ thị Tổng chi phí theo thời gian!"
  },
  {
    "id": "ql-bt-051",
    "syllabusCode": "BT-051",
    "chapter": "CH6",
    "subtopic": "Nguồn lực · Đỉnh phụ tải HK202",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 2,
    "source": "Đề HK202 Bài 4",
    "prompt": "Dự án Alpha (HK202): A(3t, 5c), B(2t, 2c), C(7t, 4c), D(2t, 3c, sau C), E(3t, 4c, sau A), F(4t, 3c). Khi **chưa điều hòa** (triển khai sớm), đỉnh nguồn lực cao nhất và thời điểm là:",
    "options": [
      "11 công/tuần (Tuần 4)",
      "16 công/tuần (Tuần 1)",
      "14 công/tuần (Tuần 1 & 2)",
      "12 công/tuần (Tuần 3)"
    ],
    "correctIndex": 2,
    "explanation": "Tuần 1–2 chạy đồng thời A(5)+B(2)+C(4)+F(3) = **14 công/tuần**. Đường găng C–D (9 tuần).",
    "tip": "Lập bảng Gantt nhanh từng tuần rồi cộng dọc theo cột để không bao giờ đếm sót công tác."
  },
  {
    "id": "ql-bt-052",
    "syllabusCode": "BT-052",
    "chapter": "CH6",
    "subtopic": "Nguồn lực · Đáy phụ tải HK202",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 2,
    "source": "Đề HK202 Bài 4",
    "prompt": "Cùng dự án Alpha (HK202) như trên, nhu cầu nguồn lực **thấp nhất** khi chưa điều hòa là:",
    "options": [
      "4 công/tuần (Tuần 7)",
      "2 công/tuần (Tuần 2)",
      "5 công/tuần (Tuần 5)",
      "3 công/tuần (Tuần 8 & 9)"
    ],
    "correctIndex": 3,
    "explanation": "Tuần 7 chỉ còn C(4); Tuần 8–9 chỉ còn D(3) ⇒ thấp nhất là **3 công/tuần** ở Tuần 8 & 9.",
    "tip": "Độ chênh lệch đỉnh–đáy lớn (14 − 3 = 11) chính là lý do cần điều hòa nguồn lực."
  },
  {
    "id": "ql-bt-053",
    "syllabusCode": "BT-053",
    "chapter": "CH6",
    "subtopic": "Nguồn lực · Điều hòa bài Alpha",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 2,
    "source": "Đề HK202 Bài 4 mở rộng",
    "prompt": "Trong dự án Alpha (HK202, T = 9 tuần), công tác B(2t, 2c) có dự trữ $TF_B = 7$ tuần. Nếu dời B sang Tuần 8–9 (không vượt T=9), đỉnh nguồn lực toàn dự án giảm từ 14 xuống:",
    "options": [
      "12 công/tuần",
      "10 công/tuần",
      "11 công/tuần",
      "9 công/tuần"
    ],
    "correctIndex": 0,
    "explanation": "Dời B(2) khỏi Tuần 1–2 sang Tuần 8–9: Tuần 1–2 còn 5+4+3=12; Tuần 3 = 5+4+3=12; Tuần 4 = 11; Tuần 8–9 = 3+2=5. Đỉnh mới = **12 công/tuần**.",
    "tip": "Hạn chế thời gian = chỉ dịch chuyển trong $TF$ để giữ nguyên ngày hoàn thành 9 tuần!"
  },
  {
    "id": "ql-bt-054",
    "syllabusCode": "BT-054",
    "chapter": "CH6",
    "subtopic": "Nguồn lực · Bài mẫu Slide Ch.6 (Trước)",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 2,
    "source": "Slide Ch.6 (slide 19)",
    "prompt": "Quan sát biểu đồ phụ tải A–G ở slide Ch.6 (T = 22 tuần) **trước khi điều hòa**. Đỉnh nguồn lực ban đầu là bao nhiêu?",
    "options": [
      "20 công lao động/tuần",
      "17 công lao động/tuần",
      "12 công lao động/tuần",
      "15 công lao động/tuần"
    ],
    "correctIndex": 1,
    "explanation": "Trong 3 tuần đầu, A(8) + B(4) + E(5) cùng chạy nên đỉnh = **17 công/tuần**.",
    "tip": "Xem hình: vạch ngang đỉnh nằm ở mức 17.",
    "figureId": "fig_ch6_hist_before"
  },
  {
    "id": "ql-bt-055",
    "syllabusCode": "BT-055",
    "chapter": "CH6",
    "subtopic": "Nguồn lực · Bài mẫu Slide Ch.6 (Sau)",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 2,
    "source": "Slide Ch.6 (slide 20)",
    "prompt": "Sau khi điều hòa bài toán A–G **giữ nguyên thời gian T = 22 tuần**, đỉnh nguồn lực giảm xuống còn:",
    "options": [
      "11 công lao động/tuần",
      "9 công lao động/tuần",
      "12 công lao động/tuần",
      "10 công lao động/tuần"
    ],
    "correctIndex": 2,
    "explanation": "Dịch chuyển B và E trong thời gian dự trữ giúp hạ đỉnh từ 17 xuống **12 công/tuần** mà không kéo dài dự án.",
    "tip": "Nếu hạ thấp hơn 12 (xuống 11, 10, 9), dự án sẽ phải **kéo dài** vượt 22 tuần!",
    "figureId": "fig_ch6_hist_after"
  },
  {
    "id": "ql-bt-056",
    "syllabusCode": "BT-056",
    "chapter": "CH6",
    "subtopic": "Nguồn lực · Giới hạn 10 công/tuần",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 2,
    "source": "Slide Ch.6 (slide 21)",
    "prompt": "Trong bài toán A–G trên slide Ch.6, nếu giới hạn nguồn lực tối đa là **10 công lao động/tuần**, thời gian hoàn thành dự án tương ứng là:",
    "options": [
      "22 tuần",
      "26 tuần",
      "29 tuần",
      "24 tuần"
    ],
    "correctIndex": 3,
    "explanation": "Theo biểu đồ slide 21, khi trần nguồn lực là 10 công/tuần, F phải lùi đến sau tuần 15 ⇒ dự án kéo dài từ 22 lên **24 tuần**.",
    "tip": "Tổng công lao động không đổi, nhưng trần nguồn lực thấp làm tăng tổng thời gian.",
    "figureId": "fig_ch6_rc_10"
  },
  {
    "id": "ql-bt-057",
    "syllabusCode": "BT-057",
    "chapter": "CH6",
    "subtopic": "Nguồn lực · Giới hạn 9 công/tuần",
    "kind": "exercise",
    "frequency": "Đã ra",
    "roadmapDay": 2,
    "source": "Slide Ch.6 (slide 22–23)",
    "prompt": "Vẫn bài toán A–G (slide Ch.6), nếu nguồn lực bị siết tối đa xuống **9 công lao động/tuần**, thời gian hoàn thành dự án là:",
    "options": [
      "29 tuần",
      "24 tuần",
      "25 tuần",
      "22 tuần"
    ],
    "correctIndex": 0,
    "explanation": "Với trần 9 công/tuần, E buộc phải tách/lùi hoàn toàn khỏi F(9) và G(7) ⇒ tổng thời gian kéo dài tới **29 tuần**.",
    "tip": "Nhớ 3 mốc kinh điển của bài mẫu A–G: trần 11 → 24t; trần 10 → 24t; trần 9 → 29t."
  },
  {
    "id": "ql-bt-058",
    "syllabusCode": "BT-058",
    "chapter": "CH6",
    "subtopic": "Nguồn lực · Tính tổng công lao động",
    "kind": "exercise",
    "frequency": "Đã ra",
    "roadmapDay": 2,
    "source": "Slide Ch.6 (slide 23)",
    "prompt": "Công tác C kéo dài 8 tuần cần 3 công/tuần; công tác F kéo dài 4 tuần cần 9 công/tuần. Tổng công lao động (man-weeks) của riêng C và F là:",
    "options": [
      "24 công-tuần",
      "60 công-tuần",
      "48 công-tuần",
      "36 công-tuần"
    ],
    "correctIndex": 1,
    "explanation": "$8 \\times 3 + 4 \\times 9 = 24 + 36 = 60$ công-tuần.",
    "tip": "Tổng diện tích biểu đồ phụ tải nguồn lực **bảo toàn** trước và sau khi điều hòa!"
  },
  {
    "id": "ql-bt-059",
    "syllabusCode": "BT-059",
    "chapter": "CH6",
    "subtopic": "Nguồn lực · Dịch chuyển công tác",
    "kind": "exercise",
    "frequency": "Đã ra",
    "roadmapDay": 2,
    "source": "Bài tập ôn Ch.6",
    "prompt": "Công tác M có $ES=0, EF=3, LF=8$, cần 4 thợ/tuần. Ta có thể dời M bắt đầu muộn nhất vào đầu tuần nào (không làm trễ dự án)?",
    "options": [
      "Bắt đầu sau mốc t=3 (tức Tuần 4)",
      "Không thể dời",
      "Bắt đầu sau mốc t=5 (tức Tuần 6)",
      "Bắt đầu sau mốc t=8 (tức Tuần 9)"
    ],
    "correctIndex": 2,
    "explanation": "$LS_M = LF_M - t_M = 8 - 3 = 5$ ⇒ có thể bắt đầu tại $t=5$ (tuần thứ 6) và kết thúc đúng $t=8$.",
    "tip": "Thời gian dự trữ $TF_M = 5$ cho phép dời tối đa 5 đơn vị thời gian."
  },
  {
    "id": "ql-bt-060",
    "syllabusCode": "BT-060",
    "chapter": "CH6",
    "subtopic": "Nguồn lực · Kiểm tra trần nguồn lực",
    "kind": "exercise",
    "frequency": "Đã ra",
    "roadmapDay": 2,
    "source": "Bài tập ôn Ch.6",
    "prompt": "Trong tuần 4, công tác A (3 người), B (4 người), C (2 người) cùng chạy nhưng công ty chỉ có tối đa **6 người**. Nếu ưu tiên giữ A (đường găng) và B (ít dự trữ hơn C), hành động hợp lý là:",
    "options": [
      "Cho cả 3 chạy vì chỉ thiếu 3 người",
      "Tự ý bỏ bớt công tác C",
      "Giảm số người của A trên đường găng mà không xét ảnh hưởng",
      "Trì hoãn C vì A+B = 7 > 6, cần xem xét dời cả B hoặc C"
    ],
    "correctIndex": 3,
    "explanation": "Với A(3)+B(4) = 7 > 6, thậm chí chỉ 2 công tác cũng đã vượt trần 6 người ⇒ phải giữ A (găng) và lùi B hoặc C (ưu tiên lùi công tác có dự trữ lớn hơn).",
    "tip": "Phương pháp song song luôn kiểm tra `tổng NL <= trần` tại **mọi thời điểm**."
  },
  {
    "id": "ql-bt-061",
    "syllabusCode": "BT-061",
    "chapter": "CH7",
    "subtopic": "EVM · Sai lệch chi phí từng công tác",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 3,
    "source": "Đề HK202 Bài 2 (N=0)",
    "prompt": "Dự án Alpha (HK202, N=0): Công tác A (3 tuần, PV=400 USD, AC=450 USD, hoàn thành thực tế 100% tại tuần 4). Sai lệch chi phí $CV_A$ và nhận xét là:",
    "options": [
      "−50 USD (Vượt chi phí)",
      "+50 USD (Dưới chi phí)",
      "0 USD (Đúng chi phí)",
      "−100 USD (Vượt chi phí)"
    ],
    "correctIndex": 0,
    "explanation": "$EV_A = 400 \\times 100\\% = 400$. $CV_A = EV_A - AC_A = 400 - 450 = -50$ USD ($< 0 \\Rightarrow$ **Vượt chi phí**).",
    "tip": "Luôn nhớ **EV đứng trước** trong mọi phép trừ: $CV = EV - AC$, $SV = EV - PV$."
  },
  {
    "id": "ql-bt-062",
    "syllabusCode": "BT-062",
    "chapter": "CH7",
    "subtopic": "EVM · Sai lệch tiến độ từng công tác",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 3,
    "source": "Đề HK202 Bài 2",
    "prompt": "Cùng dự án Alpha tại tuần 4: Công tác C dài 7 tuần (bắt đầu tuần 0), ngân sách 700 USD, AC=700 USD, hoàn thành thực tế **75%**. Sai lệch tiến độ $SV_C$ là:",
    "options": [
      "0 USD (Đúng tiến độ)",
      "+125 USD (Vượt tiến độ)",
      "−125 USD (Trễ tiến độ)",
      "+175 USD (Vượt tiến độ)"
    ],
    "correctIndex": 1,
    "explanation": "$PV_C = 700 \\times (4/7) = 400$. $EV_C = 700 \\times 75\\% = 525$. $SV_C = 525 - 400 = +125$ USD ($> 0 \\Rightarrow$ **Vượt tiến độ**).",
    "tip": "Đừng nhầm AC với PV: để tính SV, chỉ cần **EV và PV**!"
  },
  {
    "id": "ql-bt-063",
    "syllabusCode": "BT-063",
    "chapter": "CH7",
    "subtopic": "EVM · CV & SV toàn dự án (HK202)",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 3,
    "source": "Đề HK202 Bài 2 (N=4)",
    "prompt": "Dự án Alpha (HK202, N=4) tại tuần 4 có $BAC = 3{,}380$, $PV = 2{,}280$, $AC = 2{,}400$, $EV = 2{,}005$ USD. Giá trị $CV$ và $SV$ toàn dự án lần lượt là:",
    "options": [
      "CV = +395 USD; SV = −275 USD",
      "CV = −395 USD; SV = +275 USD",
      "CV = −395 USD; SV = −275 USD",
      "CV = −275 USD; SV = −395 USD"
    ],
    "correctIndex": 2,
    "explanation": "$CV = EV - AC = 2{,}005 - 2{,}400 = -395$ USD (vượt CP). $SV = EV - PV = 2{,}005 - 2{,}280 = -275$ USD (trễ tiến độ).",
    "tip": "Cả CV và SV đều âm ⇒ dự án vừa **vượt chi phí** vừa **trễ tiến độ**."
  },
  {
    "id": "ql-bt-064",
    "syllabusCode": "BT-064",
    "chapter": "CH7",
    "subtopic": "EVM · Dự báo ETC (HK202)",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 3,
    "source": "Đề HK202 Bài 2 (N=0)",
    "prompt": "Dự án Alpha (HK202, N=0) tại tuần 4 có $BAC = 3{,}340$, $AC = 2{,}400$, $EV = 1{,}965$ USD. Chi phí dự báo còn lại **ETC** bằng:",
    "options": [
      "1,375.00 USD",
      "4,079.39 USD",
      "1,945.12 USD",
      "1,679.39 USD"
    ],
    "correctIndex": 3,
    "explanation": "$CPI = 1{,}965/2{,}400 = 0.81875$. $ETC = (BAC - EV)/CPI = (3{,}340 - 1{,}965)/0.81875 = 1{,}679.39$ USD.",
    "tip": "Nhớ `ETC` là phần **còn lại**; `EAC` mới là **tổng** ($EAC = AC + ETC$)."
  },
  {
    "id": "ql-bt-065",
    "syllabusCode": "BT-065",
    "chapter": "CH7",
    "subtopic": "EVM · Dự báo EACf (HK202)",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 3,
    "source": "Đề HK202 Bài 2 (N=0)",
    "prompt": "Với cùng dữ liệu trên ($AC = 2{,}400$, $ETC = 1{,}679.39$ USD), tổng chi phí dự báo toàn bộ dự án **EACf** và sai lệch **VACf** là:",
    "options": [
      "EAC = 4,079.39 USD; VAC = −739.39 USD",
      "EAC = 4,079.39 USD; VAC = +739.39 USD",
      "EAC = 3,775.00 USD; VAC = −435.00 USD",
      "EAC = 3,340.00 USD; VAC = 0 USD"
    ],
    "correctIndex": 0,
    "explanation": "$EAC_f = AC + ETC = 2{,}400 + 1{,}679.39 = 4{,}079.39$ USD. $VAC_f = BAC - EAC_f = 3{,}340 - 4{,}079.39 = -739.39$ USD (dự kiến vượt ngân sách).",
    "tip": "Kiểm tra chéo nhanh: $EAC_f = BAC / CPI = 3{,}340 / (1{,}965/2{,}400) = 4{,}079.39$."
  },
  {
    "id": "ql-bt-066",
    "syllabusCode": "BT-066",
    "chapter": "CH7",
    "subtopic": "EVM · Bảng tích lũy (SV tuần 2)",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 3,
    "source": "Đề HK211 P2 Q25",
    "prompt": "Theo bảng tích lũy HK211, tại tuần 2 có $PV = 3{,}000$, $AC = 2{,}000$, $EV = 2{,}500$. Giá trị **SV** tại cuối tuần 2 là:",
    "options": [
      "+1,000",
      "−500",
      "+500",
      "−1,000"
    ],
    "correctIndex": 1,
    "explanation": "$SV_2 = EV_2 - PV_2 = 2{,}500 - 3{,}000 = -500$ (trễ tiến độ so với kế hoạch).",
    "tip": "Đề ghi rõ **số liệu tích lũy** nên không cộng dồn tuần 1 vào tuần 2 nữa!"
  },
  {
    "id": "ql-bt-067",
    "syllabusCode": "BT-067",
    "chapter": "CH7",
    "subtopic": "EVM · Bảng tích lũy (SPI tuần 3)",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 3,
    "source": "Đề HK211 P2 Q23",
    "prompt": "Tại tuần 3 (bảng HK211): $PV = 5{,}000$, $AC = 5{,}000$, $EV = 6{,}000$. Chỉ số **SPI** và **CPI** tại tuần 3 là:",
    "options": [
      "SPI = 1.000; CPI = 1.200",
      "SPI = 1.500; CPI = 0.833",
      "SPI = 1.200; CPI = 1.200",
      "SPI = 0.833; CPI = 1.000"
    ],
    "correctIndex": 2,
    "explanation": "$SPI_3 = 6{,}000/5{,}000 = 1.200$; $CPI_3 = 6{,}000/5{,}000 = 1.200$. Cả hai $> 1$ ⇒ vượt tiến độ và dưới chi phí!",
    "tip": "Khi $PV = AC$, hiển nhiên $SPI = CPI$."
  },
  {
    "id": "ql-bt-068",
    "syllabusCode": "BT-068",
    "chapter": "CH7",
    "subtopic": "EVM · Bảng tích lũy (ETC tuần 3)",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 3,
    "source": "Đề HK211 P2 Q29",
    "prompt": "Bảng HK211 có $BAC = 20{,}000$ (PV tuần 8). Tại tuần 3: $EV = 6{,}000$, $AC = 5{,}000$ ($CPI = 1.2$). Giá trị **ETC** tại cuối tuần 3 là:",
    "options": [
      "14,000",
      "16,667",
      "15,555",
      "11,667"
    ],
    "correctIndex": 3,
    "explanation": "$ETC_3 = (20{,}000 - 6{,}000) / 1.2 = 14{,}000 / 1.2 = 11{,}666.67 \\approx 11{,}667$.",
    "tip": "Phân biệt kỹ $ETC = (BAC - EV)/CPI$ (phần còn lại) vs $EAC = BAC/CPI$ (tổng dự án)."
  },
  {
    "id": "ql-bt-069",
    "syllabusCode": "BT-069",
    "chapter": "CH7",
    "subtopic": "EVM · Bảng tích lũy (CPI & SPI tuần 4)",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 3,
    "source": "Đề HK211 P2 Q24 & Q26",
    "prompt": "Tại tuần 4 (bảng HK211): $PV = 7{,}000$, $AC = 9{,}000$, $EV = 7{,}000$. Giá trị **CPI** và **SPI** lần lượt là:",
    "options": [
      "CPI = 0.778; SPI = 1.000",
      "CPI = 1.286; SPI = 1.000",
      "CPI = 1.000; SPI = 0.778",
      "CPI = 0.778; SPI = 1.286"
    ],
    "correctIndex": 0,
    "explanation": "$CPI_4 = 7{,}000/9{,}000 \\approx 0.778$ (< 1, vượt CP); $SPI_4 = 7{,}000/7{,}000 = 1.000$ (đúng tiến độ).",
    "tip": "Mẹo nhớ: **C** đi với **A** (AC), **S** đi với **P** (PV), **EV** luôn ở **tử số**!"
  },
  {
    "id": "ql-bt-070",
    "syllabusCode": "BT-070",
    "chapter": "CH7",
    "subtopic": "EVM · Bảng tích lũy (Đánh giá tuần 4)",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 3,
    "source": "Đề HK211 P2 Q28",
    "prompt": "Với $CPI_4 = 0.778$, $SPI_4 = 1.000$ ($CV_4 = -2{,}000$, $SV_4 = 0$), nhận xét chính xác về dự án cuối tuần 4 là:",
    "options": [
      "Dưới chi phí, trễ tiến độ",
      "Vượt chi phí, đúng tiến độ",
      "Dưới chi phí, đúng tiến độ",
      "Vượt chi phí, vượt tiến độ"
    ],
    "correctIndex": 1,
    "explanation": "$CV < 0$ ($CPI < 1$) là **vượt chi phí**; $SV = 0$ ($SPI = 1$) là **đúng tiến độ**.",
    "tip": "Đừng lẫn lộn giữa 'vượt chi phí' (xấu) và 'vượt tiến độ' (tốt)!"
  },
  {
    "id": "ql-bt-071",
    "syllabusCode": "BT-071",
    "chapter": "CH7",
    "subtopic": "EVM · Bảng tích lũy (EAC tuần 4)",
    "kind": "exercise",
    "frequency": "Rất hay ra",
    "roadmapDay": 3,
    "source": "Đề HK211 P2 Q27",
    "prompt": "Với $BAC = 20{,}000$, $EV_4 = 7{,}000$, $AC_4 = 9{,}000$, tổng chi phí dự báo **EACf** cuối tuần 4 là:",
    "options": [
      "17,717",
      "15,555",
      "25,714",
      "20,000"
    ],
    "correctIndex": 2,
    "explanation": "$EAC_4 = BAC / CPI_4 = 20{,}000 / (7{,}000/9{,}000) = 25{,}714.29 \\approx 25{,}714$.",
    "tip": "Vì $CPI < 1$, dự án đang tiêu tốn nhiều hơn kế hoạch nên $EAC > BAC$."
  },
  {
    "id": "ql-bt-072",
    "syllabusCode": "BT-072",
    "chapter": "CH7",
    "subtopic": "EVM · Tình huống làm đường 1000m",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 3,
    "source": "Slide Ch.7 (slide 40)",
    "prompt": "Dự án làm 1,000 m đường (tổng CP 200,000 USD, kế hoạch 25 m/ngày, 200 USD/m). Cuối ngày 18 làm được 400 m, thực chi 80,000 USD. Giá trị $PV, EV, SV, CV$ là:",
    "options": [
      "PV=80,000; EV=90,000; SV=+10,000; CV=0",
      "PV=90,000; EV=80,000; SV=0; CV=−10,000",
      "PV=72,000; EV=80,000; SV=+8,000; CV=0",
      "PV=90,000; EV=80,000; SV=−10,000; CV=0"
    ],
    "correctIndex": 3,
    "explanation": "Kế hoạch ngày 18: $18 \\times 25 = 450$ m $\\Rightarrow PV = 450 \\times 200 = 90{,}000$. Thực tế: $EV = 400 \\times 200 = 80{,}000 = AC$. Vậy $SV = -10{,}000$ (trễ), $CV = 0$ (đúng CP).",
    "tip": "Mặc dù thực chi 80,000 < kế hoạch 90,000, dự án KHÔNG hề tiết kiệm tiền mà thực chất chỉ **trễ tiến độ**!",
    "figureId": "fig_ch7_cost_curve"
  },
  {
    "id": "ql-bt-073",
    "syllabusCode": "BT-073",
    "chapter": "CH7",
    "subtopic": "EVM · Tình huống làm đường (SPI & CPI)",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 3,
    "source": "Slide Ch.7 (slide 40)",
    "prompt": "Tiếp tục tình huống làm đường 1,000 m tại ngày 18 ($PV=90{,}000, EV=80{,}000, AC=80{,}000$), kết luận đúng là:",
    "options": [
      "Đúng chi phí (CPI=1.00), trễ tiến độ (SPI=0.89)",
      "Tiết kiệm chi phí (CPI=1.12), đúng tiến độ",
      "Vượt chi phí (CPI=0.89), trễ tiến độ",
      "Đúng chi phí, vượt tiến độ"
    ],
    "correctIndex": 0,
    "explanation": "$CPI = 80{,}000/80{,}000 = 1.00$; $SPI = 80{,}000/90{,}000 \\approx 0.889$.",
    "tip": "Đây là ví dụ kinh điển chứng minh nhược điểm của phương pháp truyền thống."
  },
  {
    "id": "ql-bt-074",
    "syllabusCode": "BT-074",
    "chapter": "CH7",
    "subtopic": "EVM · Dự báo từ File ôn tập VD4",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 3,
    "source": "File ôn tập 222 (tr.36)",
    "prompt": "Dự án lắp thiết bị có $BAC = 2{,}450$, tại tuần 6 có $EV = 1{,}330$, $AC = 2{,}200$. Giá trị **ETC** và **EACf** xấp xỉ là:",
    "options": [
      "ETC = 1,452.15; EAC = 3,652.15",
      "ETC = 1,852.63; EAC = 4,052.63",
      "ETC = 1,120.00; EAC = 3,320.00",
      "ETC = 2,200.00; EAC = 4,650.00"
    ],
    "correctIndex": 1,
    "explanation": "$CPI = 1{,}330/2{,}200 \\approx 0.6045$. $ETC = (2{,}450 - 1{,}330)/0.6045 = 1{,}852.63$; $EAC_f = 2{,}200 + 1{,}852.63 = 4{,}052.63$.",
    "tip": "Luôn kiểm tra $EAC_f \\approx BAC / CPI = 2{,}450 / 0.6045 = 4{,}052.63$."
  },
  {
    "id": "ql-bt-075",
    "syllabusCode": "BT-075",
    "chapter": "CH7",
    "subtopic": "EVM · Sai lệch kế toán AV",
    "kind": "exercise",
    "frequency": "Đã ra",
    "roadmapDay": 3,
    "source": "Slide Ch.7 (slide 42)",
    "prompt": "Tại thời điểm báo cáo, $PV = 550$, $AC = 650$, $EV = 450$. Sai lệch kế toán **AV** (Accounting Variance) bằng:",
    "options": [
      "−200",
      "−150",
      "−100",
      "+100"
    ],
    "correctIndex": 2,
    "explanation": "Theo slide Ch.7: $AV = PV - AC = 550 - 650 = -100$. (Còn $CV = EV - AC = -200$, $SV = EV - PV = -100$.)",
    "tip": "Mối liên hệ hình học trên đường cong S: $CV = SV + AV$!",
    "figureId": "fig_ch7_evm_scurve"
  },
  {
    "id": "ql-bt-076",
    "syllabusCode": "BT-076",
    "chapter": "CH7",
    "subtopic": "EVM · Tỷ lệ hoàn thành PCIB",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 3,
    "source": "Slide Ch.7 (slide 46)",
    "prompt": "Một dự án có tổng ngân sách $BAC = 20{,}000$ USD, giá trị làm ra tích lũy hiện tại $EV = 7{,}000$ USD. Chỉ số **PCIB** (% hoàn thành theo ngân sách) bằng:",
    "options": [
      "45%",
      "30%",
      "28%",
      "35%"
    ],
    "correctIndex": 3,
    "explanation": "$PCIB = EV / BAC = 7{,}000 / 20{,}000 = 0.35 = 35\\%$.",
    "tip": "PCIB đo % khối lượng thực tế hoàn thành dựa trên ngân sách chuẩn (dùng $EV$, không dùng $AC$)."
  },
  {
    "id": "ql-bt-077",
    "syllabusCode": "BT-077",
    "chapter": "CH7",
    "subtopic": "EVM · Sai lệch thời gian TV",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 3,
    "source": "File ôn tập 222 VD3 (tr.35)",
    "prompt": "Tại thời điểm báo cáo $SD = 4$ tuần, giá trị $EV = 1{,}080$. Theo đường cong kế hoạch, giá trị $PV = 1{,}080$ đạt được tại tuần $BCSP = 3.2$. Sai lệch thời gian **TV** bằng:",
    "options": [
      "+0.8 tuần (trễ 0.8 tuần)",
      "−0.8 tuần (sớm 0.8 tuần)",
      "+1.2 tuần",
      "0 tuần"
    ],
    "correctIndex": 0,
    "explanation": "Theo công thức slide Ch.7: $TV = SD - BCSP = 4 - 3.2 = +0.8$ tuần (tức đã trễ 0.8 tuần so với kế hoạch).",
    "tip": "Trên đường cong chữ S, **TV** là khoảng cách **nằm ngang** giữa đường BCWS (PV) và BCWP (EV)!"
  },
  {
    "id": "ql-bt-078",
    "syllabusCode": "BT-078",
    "chapter": "CH7",
    "subtopic": "EVM · Tính EV từ % thực tế",
    "kind": "exercise",
    "frequency": "Hay ra",
    "roadmapDay": 3,
    "source": "Slide Ch.7 / File 222",
    "prompt": "Công tác có ngân sách dự toán 1,200 USD (AC thực tế đã chi 950 USD). Đến ngày kiểm tra mới hoàn thành 60% khối lượng. Giá trị **EV** và **CV** là:",
    "options": [
      "EV = 950 USD; CV = 0 USD",
      "EV = 720 USD; CV = −230 USD",
      "EV = 570 USD; CV = −380 USD",
      "EV = 720 USD; CV = +230 USD"
    ],
    "correctIndex": 1,
    "explanation": "$EV = 1{,}200 \\times 60\\% = 720$ USD. $CV = EV - AC = 720 - 950 = -230$ USD (vượt chi phí).",
    "tip": "EV luôn nhân **% hoàn thành thực tế** với **ngân sách dự toán (BAC/PV gốc)**, không nhân với AC!"
  },
  {
    "id": "ql-bt-079",
    "syllabusCode": "BT-079",
    "chapter": "CH7",
    "subtopic": "EVM · Ước tính khi CPI = 1",
    "kind": "exercise",
    "frequency": "Đã ra",
    "roadmapDay": 3,
    "source": "Bài tập ôn Ch.7",
    "prompt": "Nếu một dự án có $BAC = 50{,}000$, $EV = 20{,}000$, $AC = 20{,}000$ và $PV = 25{,}000$, giá trị $EAC_f$ và đánh giá tiến độ là:",
    "options": [
      "EAC = 50,000; đúng CP và đúng tiến độ",
      "EAC = 40,000; tiết kiệm CP và sớm tiến độ",
      "EAC = 50,000; đúng CP nhưng trễ tiến độ",
      "EAC = 62,500; vượt CP và trễ tiến độ"
    ],
    "correctIndex": 2,
    "explanation": "$CPI = 1.00 \\Rightarrow EAC_f = BAC / 1 = 50{,}000$. $SPI = 20{,}000/25{,}000 = 0.80 < 1 \\Rightarrow$ trễ tiến độ.",
    "tip": "Hai chỉ số độc lập: $CPI=1$ vẫn có thể trễ tiến độ nếu $SPI < 1$."
  },
  {
    "id": "ql-bt-080",
    "syllabusCode": "BT-080",
    "chapter": "CH7",
    "subtopic": "EVM · Tính ngược AC từ CPI & EV",
    "kind": "exercise",
    "frequency": "Đã ra",
    "roadmapDay": 3,
    "source": "Bài tập ôn Ch.7",
    "prompt": "Một dự án đạt $EV = 12{,}000$ USD và $CPI = 0.80$. Chi phí thực tế đã chi (**AC**) và sai lệch chi phí (**CV**) là:",
    "options": [
      "AC = 9,600 USD; CV = +2,400 USD",
      "AC = 15,000 USD; CV = +3,000 USD",
      "AC = 12,000 USD; CV = 0 USD",
      "AC = 15,000 USD; CV = −3,000 USD"
    ],
    "correctIndex": 3,
    "explanation": "$CPI = EV / AC \\Rightarrow AC = EV / CPI = 12{,}000 / 0.80 = 15{,}000$ USD. $CV = 12{,}000 - 15{,}000 = -3{,}000$ USD.",
    "tip": "Kiểm tra trực giác: $CPI < 1$ nghĩa là chi **nhiều hơn** giá trị làm ra ⇒ $AC > EV$."
  }
];
