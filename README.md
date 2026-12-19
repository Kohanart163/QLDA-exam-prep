# IM1025 Exam Prep — Ôn tập & Luyện thi Quản lý dự án cho kỹ sư (HCMUT)

Ứng dụng web ôn tập và luyện thi cuối kỳ môn **Quản lý dự án cho kỹ sư (IM1025 / IM2011 — ĐHBK TP.HCM)** được thiết kế theo mô hình **Active Recall**, bám sát đề cương chính thức, các đề thi cuối kỳ đã ra (`HK202`, `HK203`, `HK211`), **Đề luyện tập số 1 (50 câu chuẩn)** và playlist bài giảng giảng viên.

## Phạm vi ôn tập (đã sàng lọc gắt theo đề cương cuối kỳ)
- **Chương 4:** Hoạch định & Lập tiến độ (5W1H, SMART, WBS, Ma trận trách nhiệm, Gantt, Sơ đồ mạng AON/CPM, lý thuyết nhận diện AOA công tác ảo/chờ, Tư duy hệ thống Lewis).
- **Chương 5:** Quản lý Rủi ro (4 bước, Ma trận P×I, FMEA `Risk Value = I×P×D`, chiến lược phản ứng) & **PERT** (thuận $P(T \le D)$ và ngược tìm $D$ theo $P\%$).
- **Chương 6:** Rút ngắn tiến độ (**Crashing**, 2 đường găng song song, **Chi phí gián tiếp & điểm tối ưu**, kéo dài tiến độ) & Điều hòa nguồn lực.
- **Chương 7:** Kiểm soát dự án (Giám sát vs Đánh giá, nhược điểm PP truyền thống) & **EVM** (PV/BCWS, AC/ACWP, EV/BCWP, SV, CV, AV, TV, SPI, CPI, ETC, EACf, VACf, PCIB).
- **Chương 8:** Kết thúc dự án (Con người, Truyền thông, Thông tin, Quyền lực, 5 việc đóng chuẩn, phân biệt Kiểm toán sau DA vs Thẩm định sau DA).

> **Đã loại bỏ hoàn toàn** tài liệu Giữa kỳ (`Ch.1–Ch.3` bài toán tài chính NPV/IRR/Payback/đa tiêu chí, đề `mid211/mid212/mid203`), thư mục BTL/báo cáo nhóm và phần vẽ tay AOA phức tạp.

## Các module chính
- **Tổng quan (Dashboard):** Thống kê tiến độ 5 chương, điểm thi thử, câu sai, flashcards, lộ trình 3 ngày.
- **Thống kê & Lọc Drive:** Phân tích tần suất ra đề từ 3 đề chính thức (`HK202–HK211`), 5 trụ cột lõi và danh sách minh bạch các tài liệu Drive đã giữ lại / loại bỏ.
- **Lộ trình 3 ngày:** Checklist theo ngày + playlist **15 video bài giảng giảng viên (YouTube)** đã gắn nhãn phạm vi + ngân hàng **210 câu hỏi tương tác** (lọc đa chiều).
- **Kho Đề thi thật & Luyện chuẩn (`LT1`, `HK202`, `HK203`, `HK211`):** Kèm ảnh/bảng cắt gốc từ PDF, đồng hồ bấm giờ, tự chấm & đáp án kiểm chứng bằng Python (HK202 khớp 100% đáp án gốc của khoa QLCN).
- **Ôn Lý thuyết (100 câu):** Chế độ Tất cả, Top 20 hay ra nhất, Thi tốc độ 30 câu / 15 phút (giống format LMS BKU), Ôn câu sai.
- **Phòng Thi thử:** Gồm **Đề luyện tập số 1 (50 câu · 50 phút)** + 4 đề tuyển chọn (30 câu · 70 phút = 18 bài tập [60%] + 12 lý thuyết [40%]) + trình sinh đề ngẫu nhiên, Kho câu làm sai tự động gỡ khi làm đúng, Đánh dấu & Lịch sử làm bài.
- **Playlist Video bài giảng:** [IM1025 - Quản lí dự án cho kỹ sư (YouTube)](https://youtube.com/playlist?list=PLTpNwHSD94uu9KIKr3YYA8LW_-9vaQhf0) (15 video, lọc sẵn trọng tâm cuối kỳ).
- **Tự luận mẫu (10 bài):** Bài giải chi tiết thang 10 điểm kèm rubric từng bước, chế độ tự ẩn bước và danh sách lỗi hay mất điểm.
- **Flashcards (35 thẻ):** Lật thẻ ghi nhớ thuật ngữ & công thức (hỗ trợ phím `Space`, `←`, `→`).
- **5 Máy tính kiểm tra nhanh:** PERT & Z-table, EVM, AON/CPM tự động, Crashing độ dốc & FMEA.

## Chạy ở máy local

```bash
npm install
npm run validate   # Kiểm tra dữ liệu, ảnh, ID trùng & từ khóa ngoài đề cương
npm run dev        # Chạy server dev Vite
npm run build      # Kiểm tra TypeScript (tsc -b) & build bản production (dist/)
```

## Triển khai GitHub Pages
Repository đã cấu hình sẵn `base: './'` trong `vite.config.ts` và workflow tự động tại `.github/workflows/deploy.yml`.
1. Tạo repo mới trên GitHub và push mã nguồn lên nhánh `main`.
2. Vào **Settings → Pages → Source**, chọn **GitHub Actions**.
3. Workflow sẽ tự động build và xuất bản trang web lên GitHub Pages.

## Giấy phép
Phát hành theo giấy phép [MIT](./LICENSE).
