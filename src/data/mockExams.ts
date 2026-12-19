import type { ChapterId, MockExam, Question } from '../types';
import { CHAPTER_IDS } from '../types';

/**
 * 4 Curated 70-minute Mock Exams (30 Qs each: 18 exercises [60%] + 12 theory [40%])
 * Balanced across CH4–CH8: CH4=7, CH5=6, CH6=6, CH7=7, CH8=4
 * Target split per chapter:
 *   CH4: 4 ex + 3 th = 7
 *   CH5: 4 ex + 2 th = 6
 *   CH6: 4 ex + 2 th = 6
 *   CH7: 5 ex + 2 th = 7
 *   CH8: 0 ex + 3 th = 3  -> adjust to 17 ex + 13 th or CH7: 5 ex + 2 th, CH6: 5 ex + 1 th, CH4: 4 ex + 3 th, CH5: 4 ex + 2 th, CH8: 0 ex + 4 th => 18 ex + 12 th = 30!
 */
const CHAPTER_QUOTA: Record<ChapterId, { ex: number; th: number }> = {
  CH4: { ex: 4, th: 3 },
  CH5: { ex: 4, th: 2 },
  CH6: { ex: 5, th: 1 },
  CH7: { ex: 5, th: 2 },
  CH8: { ex: 0, th: 4 },
};

function seededShuffle<T>(arr: T[], seed: number): T[] {
  const copy = [...arr];
  let s = seed >>> 0;
  const nextRand = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function pickExamQuestionIds(allQuestions: Question[], seed: number): string[] {
  const picked: string[] = [];
  for (const ch of CHAPTER_IDS) {
    const q = CHAPTER_QUOTA[ch];
    const exPool = seededShuffle(
      allQuestions.filter((item) => item.chapter === ch && item.kind === 'exercise'),
      seed * 31 + ch.charCodeAt(2)
    );
    const thPool = seededShuffle(
      allQuestions.filter((item) => item.chapter === ch && item.kind === 'theory'),
      seed * 53 + ch.charCodeAt(2)
    );
    picked.push(...exPool.slice(0, q.ex).map((i) => i.id));
    picked.push(...thPool.slice(0, q.th).map((i) => i.id));
  }
  return picked;
}

export const MOCK_EXAMS: MockExam[] = [
  {
    id: 'mock-de-lt1',
    title: 'Đề luyện tập số 1 — 50 câu chuẩn (50 phút)',
    subtitle: 'Nguyên bản PDF đính kèm: Phần 1 Lý thuyết (20 câu · 15p) + Phần 2 Bài tập (30 câu · 35p: Camera PERT, Delta Crashing, Omega EVM)',
    durationMinutes: 50,
    questionIds: Array.from({ length: 50 }, (_, i) => `ql-lt1-${String(i + 1).padStart(3, '0')}`),
  },
  {
    id: 'mock-de-01',
    title: 'Đề thi thử 1 — Chuẩn cấu trúc IM1025 (70 phút)',
    subtitle: 'Trọng tâm HK202–HK211: AON/CPM, PERT, Crashing, EVM & Lý thuyết Ch.4–Ch.8',
    durationMinutes: 70,
    questionIds: [
      // CH4 (4 ex + 3 th)
      'ql-bt-001', 'ql-bt-002', 'ql-bt-004', 'ql-bt-013',
      'ql-lt-001', 'ql-lt-002', 'ql-lt-005',
      // CH5 (4 ex + 2 th)
      'ql-bt-019', 'ql-bt-021', 'ql-bt-022', 'ql-bt-023',
      'ql-lt-025', 'ql-lt-027',
      // CH6 (5 ex + 1 th)
      'ql-bt-035', 'ql-bt-036', 'ql-bt-037', 'ql-bt-040', 'ql-bt-051',
      'ql-lt-039',
      // CH7 (5 ex + 2 th)
      'ql-bt-061', 'ql-bt-062', 'ql-bt-064', 'ql-bt-067', 'ql-bt-070',
      'ql-lt-051', 'ql-lt-053',
      // CH8 (4 th)
      'ql-lt-067', 'ql-lt-068', 'ql-lt-071', 'ql-lt-075',
    ],
  },
  {
    id: 'mock-de-02',
    title: 'Đề thi thử 2 — Nâng cao PERT ngược & EVM tích lũy',
    subtitle: 'Tăng cường các dạng bẫy đường găng song song, CP gián tiếp & đọc bảng tích lũy',
    durationMinutes: 70,
    questionIds: [
      // CH4 (4 ex + 3 th)
      'ql-bt-003', 'ql-bt-005', 'ql-bt-009', 'ql-bt-014',
      'ql-lt-003', 'ql-lt-010', 'ql-lt-013',
      // CH5 (4 ex + 2 th)
      'ql-bt-024', 'ql-bt-026', 'ql-bt-028', 'ql-bt-030',
      'ql-lt-026', 'ql-lt-029',
      // CH6 (5 ex + 1 th)
      'ql-bt-038', 'ql-bt-039', 'ql-bt-041', 'ql-bt-042', 'ql-bt-052',
      'ql-lt-040',
      // CH7 (5 ex + 2 th)
      'ql-bt-063', 'ql-bt-066', 'ql-bt-068', 'ql-bt-069', 'ql-bt-071',
      'ql-lt-052', 'ql-lt-055',
      // CH8 (4 th)
      'ql-lt-069', 'ql-lt-070', 'ql-lt-072', 'ql-lt-076',
    ],
  },
  {
    id: 'mock-de-03',
    title: 'Đề thi thử 3 — Trọng tâm Điều hòa nguồn lực & Crashing tối ưu',
    subtitle: 'Kiểm tra kỹ biểu đồ phụ tải, kéo dài tiến độ & phân biệt Kiểm toán / Thẩm định',
    durationMinutes: 70,
    questionIds: [
      // CH4 (4 ex + 3 th)
      'ql-bt-006', 'ql-bt-007', 'ql-bt-012', 'ql-bt-016',
      'ql-lt-006', 'ql-lt-011', 'ql-lt-016',
      // CH5 (4 ex + 2 th)
      'ql-bt-027', 'ql-bt-029', 'ql-bt-032', 'ql-bt-033',
      'ql-lt-030', 'ql-lt-038',
      // CH6 (5 ex + 1 th)
      'ql-bt-043', 'ql-bt-044', 'ql-bt-045', 'ql-bt-054', 'ql-bt-056',
      'ql-lt-041',
      // CH7 (5 ex + 2 th)
      'ql-bt-065', 'ql-bt-072', 'ql-bt-073', 'ql-bt-074', 'ql-bt-076',
      'ql-lt-056', 'ql-lt-059',
      // CH8 (4 th)
      'ql-lt-073', 'ql-lt-074', 'ql-lt-077', 'ql-lt-078',
    ],
  },
  {
    id: 'mock-de-04',
    title: 'Đề thi thử 4 — Tổng duyệt trước giờ thi (Full Coverage)',
    subtitle: 'Bao phủ các câu ít lặp hơn: FS/SS/FF, FMEA, TV/AV/PCIB & chuyển giao quyền lực',
    durationMinutes: 70,
    questionIds: [
      // CH4 (4 ex + 3 th)
      'ql-bt-008', 'ql-bt-010', 'ql-bt-015', 'ql-bt-017',
      'ql-lt-008', 'ql-lt-019', 'ql-lt-020',
      // CH5 (4 ex + 2 th)
      'ql-bt-020', 'ql-bt-025', 'ql-bt-031', 'ql-bt-034',
      'ql-lt-032', 'ql-lt-034',
      // CH6 (5 ex + 1 th)
      'ql-bt-047', 'ql-bt-049', 'ql-bt-050', 'ql-bt-055', 'ql-bt-057',
      'ql-lt-043',
      // CH7 (5 ex + 2 th)
      'ql-bt-075', 'ql-bt-077', 'ql-bt-078', 'ql-bt-079', 'ql-bt-080',
      'ql-lt-057', 'ql-lt-061',
      // CH8 (4 th)
      'ql-lt-071', 'ql-lt-075', 'ql-lt-079', 'ql-lt-080',
    ],
  },
];

export function generateRandomMockExam(allQuestions: Question[], seed: number): MockExam {
  return {
    id: `random-de-${seed}`,
    title: `Đề ngẫu nhiên #${seed} — Chuẩn IM1025 (70 phút)`,
    subtitle: 'Sinh tự động đúng tỷ lệ 18 bài tập (60%) : 12 lý thuyết (40%), phủ đều Ch.4–Ch.8',
    durationMinutes: 70,
    questionIds: pickExamQuestionIds(allQuestions, seed),
  };
}
