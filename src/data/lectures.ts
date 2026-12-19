export type LectureScope = 'final-review' | 'final-core' | 'midterm-ref' | 'btl-excluded';

export interface LecturePlaylistMeta {
  title: string;
  channelName: string;
  channelUrl: string;
  playlistUrl: string;
  totalVideos: number;
  note: string;
}

export interface LectureVideo {
  id: string;
  order: number;
  title: string;
  duration: string;
  url: string;
  scope: LectureScope;
  scopeLabel: string;
  recommendedForFinal: boolean;
  description: string;
}

export const LECTURE_PLAYLIST: LecturePlaylistMeta = {
  title: 'IM1025 - Quản lí dự án cho kỹ sư',
  channelName: 'Little Something',
  channelUrl: 'https://www.youtube.com/@littlesomething6886',
  playlistUrl: 'https://youtube.com/playlist?list=PLTpNwHSD94uu9KIKr3YYA8LW_-9vaQhf0',
  totalVideos: 15,
  note: 'Đã gắn nhãn phạm vi rõ ràng: ưu tiên video Ôn bài tập cuối kỳ & Buổi 7–12 (Ch.4–Ch.8). Các buổi giữa kỳ và BTL được tách riêng để tránh ôn lan man.',
};

export const LECTURE_VIDEOS: LectureVideo[] = [
  {
    id: 'lec-15',
    order: 15,
    title: 'Bùi Xuân Hùng - Ôn Bài tập QLDA HCMUT cuối kì',
    duration: '2:02:38',
    url: 'https://www.youtube.com/watch?v=X5nw0HdwyL8',
    scope: 'final-review',
    scopeLabel: 'Trọng tâm cuối kỳ',
    recommendedForFinal: true,
    description: 'Buổi tổng ôn giải chi tiết các dạng bài tập thi cuối kỳ HCMUT (AON, PERT, Crashing, Nguồn lực, EVM). Nên xem đầu tiên!',
  },
  {
    id: 'lec-07',
    order: 7,
    title: 'QLDA — Buổi 7',
    duration: '1:14:22',
    url: 'https://www.youtube.com/watch?v=9gSM-37xTqA',
    scope: 'final-core',
    scopeLabel: 'Bài giảng Cuối kỳ (Ch.4–Ch.8)',
    recommendedForFinal: true,
    description: 'Bài giảng phần cuối kỳ — bắt đầu mạch nội dung hoạch định, lập tiến độ và sơ đồ mạng.',
  },
  {
    id: 'lec-08',
    order: 8,
    title: 'QLDA — Buổi 8',
    duration: '1:35:33',
    url: 'https://www.youtube.com/watch?v=ZnOGL6spCqM',
    scope: 'final-core',
    scopeLabel: 'Bài giảng Cuối kỳ (Ch.4–Ch.8)',
    recommendedForFinal: true,
    description: 'Bài giảng phần cuối kỳ — sơ đồ mạng, thời gian dự trữ và quản lý rủi ro.',
  },
  {
    id: 'lec-09',
    order: 9,
    title: 'QLDA — Buổi 9',
    duration: '1:05:31',
    url: 'https://www.youtube.com/watch?v=jU_1MoQ6MY4',
    scope: 'final-core',
    scopeLabel: 'Bài giảng Cuối kỳ (Ch.4–Ch.8)',
    recommendedForFinal: true,
    description: 'Bài giảng phần cuối kỳ — phương pháp PERT và đánh giá xác suất hoàn thành dự án.',
  },
  {
    id: 'lec-10',
    order: 10,
    title: 'QLDA — Buổi 10',
    duration: '1:41:49',
    url: 'https://www.youtube.com/watch?v=lWtdUxaRxRg',
    scope: 'final-core',
    scopeLabel: 'Bài giảng Cuối kỳ (Ch.4–Ch.8)',
    recommendedForFinal: true,
    description: 'Bài giảng phần cuối kỳ — rút ngắn tiến độ (Crashing), chi phí gián tiếp và điều hòa nguồn lực.',
  },
  {
    id: 'lec-11',
    order: 11,
    title: 'QLDA — Buổi 11',
    duration: '1:17:03',
    url: 'https://www.youtube.com/watch?v=b7wYvRInOuY',
    scope: 'final-core',
    scopeLabel: 'Bài giảng Cuối kỳ (Ch.4–Ch.8)',
    recommendedForFinal: true,
    description: 'Bài giảng phần cuối kỳ — kiểm soát dự án và phương pháp Giá trị làm ra (EVM).',
  },
  {
    id: 'lec-12',
    order: 12,
    title: 'QLDA — Buổi 12',
    duration: '1:00:14',
    url: 'https://www.youtube.com/watch?v=mrIQZ0lGleY',
    scope: 'final-core',
    scopeLabel: 'Bài giảng Cuối kỳ (Ch.4–Ch.8)',
    recommendedForFinal: true,
    description: 'Bài giảng phần cuối kỳ — kết thúc dự án (nhân sự, kiểm toán, thẩm định, chuyển giao) & tổng kết.',
  },
  {
    id: 'lec-01',
    order: 1,
    title: 'QLDA — Buổi 1',
    duration: '1:25:35',
    url: 'https://www.youtube.com/watch?v=1VfA98pVEoY',
    scope: 'midterm-ref',
    scopeLabel: 'Nền tảng Giữa kỳ (tham khảo)',
    recommendedForFinal: false,
    description: 'Nội dung đầu kỳ (tham khảo nền tảng, không thuộc trọng tâm thi cuối kỳ Ch.4–Ch.8).',
  },
  {
    id: 'lec-02',
    order: 2,
    title: 'QLDA — Buổi 2',
    duration: '1:23:21',
    url: 'https://www.youtube.com/watch?v=-r88T8apVj4',
    scope: 'midterm-ref',
    scopeLabel: 'Nền tảng Giữa kỳ (tham khảo)',
    recommendedForFinal: false,
    description: 'Nội dung đầu kỳ (tham khảo nền tảng, không thuộc trọng tâm thi cuối kỳ Ch.4–Ch.8).',
  },
  {
    id: 'lec-03',
    order: 3,
    title: 'QLDA — Buổi 3',
    duration: '1:30:06',
    url: 'https://www.youtube.com/watch?v=NYoFr6b-2Rk',
    scope: 'midterm-ref',
    scopeLabel: 'Nền tảng Giữa kỳ (tham khảo)',
    recommendedForFinal: false,
    description: 'Nội dung đầu kỳ (tham khảo nền tảng, không thuộc trọng tâm thi cuối kỳ Ch.4–Ch.8).',
  },
  {
    id: 'lec-04',
    order: 4,
    title: 'QLDA — Buổi 4',
    duration: '1:15:02',
    url: 'https://www.youtube.com/watch?v=3fmDMfMfwyI',
    scope: 'midterm-ref',
    scopeLabel: 'Nền tảng Giữa kỳ (tham khảo)',
    recommendedForFinal: false,
    description: 'Nội dung đầu kỳ (tham khảo nền tảng, không thuộc trọng tâm thi cuối kỳ Ch.4–Ch.8).',
  },
  {
    id: 'lec-05',
    order: 5,
    title: 'QLDA — Buổi 5',
    duration: '1:31:18',
    url: 'https://www.youtube.com/watch?v=CdOa8jqygTc',
    scope: 'midterm-ref',
    scopeLabel: 'Nền tảng Giữa kỳ (tham khảo)',
    recommendedForFinal: false,
    description: 'Nội dung đầu kỳ (tham khảo nền tảng, không thuộc trọng tâm thi cuối kỳ Ch.4–Ch.8).',
  },
  {
    id: 'lec-06',
    order: 6,
    title: 'QLDA — Buổi 6',
    duration: '1:12:33',
    url: 'https://www.youtube.com/watch?v=r0m-JUi9kcM',
    scope: 'midterm-ref',
    scopeLabel: 'Nền tảng Giữa kỳ (tham khảo)',
    recommendedForFinal: false,
    description: 'Nội dung đầu kỳ (tham khảo nền tảng, không thuộc trọng tâm thi cuối kỳ Ch.4–Ch.8).',
  },
  {
    id: 'lec-13',
    order: 13,
    title: 'QLDA - Bài tập lớn chủ đề 8',
    duration: '15:48',
    url: 'https://www.youtube.com/watch?v=76EpWLPh1u0',
    scope: 'btl-excluded',
    scopeLabel: 'BTL (không thi cuối kỳ)',
    recommendedForFinal: false,
    description: 'Video thuyết trình Bài tập lớn nhóm — KHÔNG nằm trong phạm vi thi cuối kỳ.',
  },
  {
    id: 'lec-14',
    order: 14,
    title: 'QLDA - Bài tập lớn chủ đề x',
    duration: '14:48',
    url: 'https://www.youtube.com/watch?v=_nOE9fGLhnQ',
    scope: 'btl-excluded',
    scopeLabel: 'BTL (không thi cuối kỳ)',
    recommendedForFinal: false,
    description: 'Video thuyết trình Bài tập lớn nhóm — KHÔNG nằm trong phạm vi thi cuối kỳ.',
  },
];
