import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  ExternalLink,
  Filter,
  Lightbulb,
  PlayCircle,
  RotateCcw,
  Search,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import { ALL_QUESTIONS, LECTURE_PLAYLIST, LECTURE_VIDEOS } from '../data';
import { useStudyStore } from '../hooks/useStudyStore';
import {
  CHAPTER_IDS,
  CHAPTER_META,
  type ActiveTab,
  type ChapterId,
  type FrequencyLevel,
  type Question,
  type QuestionKind,
  type RoadmapDay,
} from '../types';
import FigureViewer from './FigureViewer';
import MathText from './MathText';

export interface RoadmapTaskDef {
  id: string;
  title: string;
  detail: string;
}

export interface RoadmapDayDef {
  day: RoadmapDay;
  title: string;
  subtitle: string;
  goalBadge: string;
  tasks: RoadmapTaskDef[];
}

export const ROADMAP_DAYS: RoadmapDayDef[] = [
  {
    day: 1,
    title: 'Ngày 1: Ch.4 Hoạch định & Sơ đồ mạng AON',
    subtitle: 'Ăn chắc lý thuyết SMART/WBS/Gantt và thành thạo tính ES/EF/LS/LF/TF',
    goalBadge: 'Nền tảng +2.5đ',
    tasks: [
      { id: 'd1-smart', title: 'Tiêu chuẩn SMART, 5W1H & 4 tiêu chuẩn hoạch định', detail: 'Chú ý Specific/Assignable; hoạch định làm liên tục chứ không phải 1 lần.' },
      { id: 'd1-wbs-gantt', title: 'WBS, Ma trận trách nhiệm, Gantt & công tác ảo/chờ', detail: 'Phân biệt WBS vs OBS; Gantt trục tung = công việc, trục hoành = thời gian.' },
      { id: 'd1-aon', title: 'Luyện thành thạo AON/CPM (18 bài tập)', detail: 'Đi xuôi lấy MAX, đi ngược lấy MIN, kiểm tra kép TF = LS−ES = LF−EF.' },
      { id: 'd1-lags', title: 'Quan hệ độ trễ FS/SS/FF & Tự luận TL-01, TL-02', detail: 'Giải lại Bài 1 đề HK202 cả hai trường hợp n=6 (2 đường găng) và n=7.' },
      { id: 'd1-lewis', title: 'Tư duy hệ thống (Lewis) & 4 chức năng quản lý', detail: 'Ghi nhớ từ khóa: phản hồi (feedback) là khác biệt với tư duy tuyến tính.' },
    ],
  },
  {
    day: 2,
    title: 'Ngày 2: Ch.5 Rủi ro/PERT & Ch.6 Crashing/Nguồn lực',
    subtitle: 'Làm chủ 2 dạng bài tập chiếm tỷ trọng điểm cao nhất cuối kỳ',
    goalBadge: 'Trọng tâm +4.0đ',
    tasks: [
      { id: 'd2-risk', title: 'Quy trình 4 bước rủi ro, Bảo hiểm & FMEA', detail: 'Risk Value = I×P×D; bảo hiểm = chuyển giao; rủi ro hiếm = chấp nhận.' },
      { id: 'd2-pert', title: 'PERT thuận P(T≤D) & ngược tìm D theo P%', detail: 'Luyện đủ 16 bài tập PERT; chỉ cộng phương sai trên đường găng!' },
      { id: 'd2-crash', title: 'Crashing & Điểm tối ưu chi phí gián tiếp', detail: 'Giải Greendale HK211 (đáy tối ưu 15 ngày, 33,800 USD) & HK203 A–E.' },
      { id: 'd2-parallel', title: 'Xử lý 2 đường găng song song & kéo dài tiến độ', detail: 'Rút tổ hợp rẻ nhất hoặc công tác giao nhau; kéo dài ưu tiên không găng lớn nhất.' },
      { id: 'd2-resource', title: 'Biểu đồ phụ tải & Điều hòa nguồn lực', detail: 'Luyện HK202 Bài 4 (đỉnh 14, đáy 3) và Slide Ch.6 A–G (17→12, trần 10→24t).' },
    ],
  },
  {
    day: 3,
    title: 'Ngày 3: Ch.7 EVM, Ch.8 Kết thúc & Thi thử 70p',
    subtitle: 'Chốt chắc EVM, Kiểm toán/Thẩm định và cọ xát đề thi thật',
    goalBadge: 'Mục tiêu ≥ 7–8.5đ',
    tasks: [
      { id: 'd3-control', title: 'Giám sát vs Đánh giá & Nhược điểm PP truyền thống', detail: 'PP truyền thống không cho biết % hoàn thành & chi phí tương lai.' },
      { id: 'd3-evm', title: 'Thành thạo EVM (từng công tác & bảng tích lũy)', detail: 'Thuộc dấu CV/SV, CPI/SPI, ETC, EACf, VACf, PCIB, TV (20 bài tập).' },
      { id: 'd3-closure', title: '4 vấn đề kết thúc, 5 việc đóng, Audit vs Appraisal', detail: 'Lo lắng công việc tương lai; không so sánh hiệu suất cá nhân lẫn nhau.' },
      { id: 'd3-past', title: 'Làm lại 3 đề thật HK202, HK203, HK211', detail: 'Dùng chế độ bấm giờ ở tab Đề thi thật rồi đối chiếu đáp án Python.' },
      { id: 'd3-mock', title: 'Thi thử tối thiểu 2 đề 70p & dọn sạch Kho câu sai', detail: 'Làm tới khi Kho câu sai về 0 và lướt hết 35 flashcards công thức.' },
    ],
  },
];

export const TOTAL_ROADMAP_TASKS = ROADMAP_DAYS.reduce((sum, d) => sum + d.tasks.length, 0);

const PAGE_SIZE = 15;
const LABELS = ['A', 'B', 'C', 'D', 'E', 'F'];

export const RoadmapView: React.FC<{ onNavigate?: (tab: ActiveTab) => void }> = ({ onNavigate }) => {
  const {
    directAnswers,
    wrongIds,
    bookmarkedIds,
    completedRoadmapTasks,
    recordDirectAnswer,
    clearDirectAnswer,
    toggleBookmark,
    toggleRoadmapTask,
  } = useStudyStore();

  const [chapterFilter, setChapterFilter] = useState<'all' | ChapterId>('all');
  const [kindFilter, setKindFilter] = useState<'all' | QuestionKind>('all');
  const [freqFilter, setFreqFilter] = useState<'all' | FrequencyLevel>('all');
  const [dayFilter, setDayFilter] = useState<'all' | RoadmapDay>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unanswered' | 'wrong' | 'bookmarked'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [lectureFilter, setLectureFilter] = useState<'final' | 'all'>('final');

  const wrongSet = useMemo(() => new Set(wrongIds), [wrongIds]);
  const bmSet = useMemo(() => new Set(bookmarkedIds), [bookmarkedIds]);
  const doneSet = useMemo(() => new Set(completedRoadmapTasks), [completedRoadmapTasks]);

  const filtered = useMemo<Question[]>(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_QUESTIONS.filter((item) => {
      if (chapterFilter !== 'all' && item.chapter !== chapterFilter) return false;
      if (kindFilter !== 'all' && item.kind !== kindFilter) return false;
      if (freqFilter !== 'all' && item.frequency !== freqFilter) return false;
      if (dayFilter !== 'all' && item.roadmapDay !== dayFilter) return false;
      if (statusFilter === 'unanswered' && item.id in directAnswers) return false;
      if (statusFilter === 'wrong' && !wrongSet.has(item.id)) return false;
      if (statusFilter === 'bookmarked' && !bmSet.has(item.id)) return false;
      if (q) {
        const hay = `${item.syllabusCode} ${item.subtopic} ${item.prompt} ${item.source}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [chapterFilter, kindFilter, freqFilter, dayFilter, statusFilter, searchQuery, directAnswers, wrongSet, bmSet]);

  const visibleLectures = useMemo(
    () =>
      lectureFilter === 'final'
        ? LECTURE_VIDEOS.filter((v) => v.recommendedForFinal)
        : LECTURE_VIDEOS,
    [lectureFilter]
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const resetFilters = () => {
    setChapterFilter('all');
    setKindFilter('all');
    setFreqFilter('all');
    setDayFilter('all');
    setStatusFilter('all');
    setSearchQuery('');
    setPage(1);
  };

  const overallDone = completedRoadmapTasks.length;
  const overallPct = Math.round((overallDone / TOTAL_ROADMAP_TASKS) * 100);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 mb-2">
              <Target className="w-3.5 h-3.5" />
              Lộ trình cấp tốc 3 ngày · Ch.4 – Ch.8 (IM1025)
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100">
              Checklist 3 ngày &amp; Ngân hàng {ALL_QUESTIONS.length} câu hỏi tương tác
            </h2>
          </div>
          <div className="shrink-0 min-w-[200px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-3.5">
            <div className="flex items-center justify-between text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
              <span>Tiến độ</span>
              <span className="text-indigo-700 dark:text-indigo-300">
                {overallDone}/{TOTAL_ROADMAP_TASKS} ({overallPct}%)
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
              <div className="h-full bg-indigo-600 dark:bg-indigo-500 transition-all" style={{ width: `${overallPct}%` }} />
            </div>
          </div>
        </div>
        {onNavigate && (
          <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate('calculator')}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-200 border border-amber-200 dark:border-amber-800 cursor-pointer"
            >
              Mở Máy tính nhanh (PERT/EVM/AON/Crashing) →
            </button>
            <button
              type="button"
              onClick={() => onNavigate('flashcards')}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800 cursor-pointer"
            >
              Ôn 35 Flashcards công thức →
            </button>
          </div>
        )}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {ROADMAP_DAYS.map((dayDef) => {
          const done = dayDef.tasks.filter((t) => doneSet.has(t.id)).length;
          const pct = Math.round((done / dayDef.tasks.length) * 100);
          return (
            <div
              key={dayDef.day}
              className="flex flex-col rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs overflow-hidden"
            >
              <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-[#1e293b] text-white dark:bg-indigo-700">
                    Ngày {dayDef.day}
                  </span>
                  <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/70 px-2 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-800">
                    {dayDef.goalBadge}
                  </span>
                </div>
                <h3 className="text-base font-bold text-stone-900 dark:text-stone-100">{dayDef.title}</h3>
                <p className="text-xs text-stone-600 dark:text-stone-400 mt-1">{dayDef.subtitle}</p>
                <div className="mt-3 flex items-center gap-2">
                  <div className="flex-1 h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div className="h-full bg-emerald-600 dark:bg-emerald-500 transition-all" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-xs font-semibold text-stone-700 dark:text-stone-300">
                    {done}/{dayDef.tasks.length}
                  </span>
                </div>
              </div>
              <div className="flex-1 p-3 space-y-2">
                {dayDef.tasks.map((task) => {
                  const checked = doneSet.has(task.id);
                  return (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => toggleRoadmapTask(task.id)}
                      className={`w-full text-left rounded-xl border p-2.5 flex items-start gap-2.5 cursor-pointer ${
                        checked
                          ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50/70 dark:bg-emerald-950/35'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {checked ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <div className={`text-xs sm:text-sm font-semibold ${checked ? 'line-through text-stone-500' : 'text-stone-900 dark:text-stone-100'}`}>
                          {task.title}
                        </div>
                        <p className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">{task.detail}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
              <div className="px-4 py-3 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
                <button
                  type="button"
                  onClick={() => {
                    setDayFilter(dayDef.day);
                    setChapterFilter('all');
                    setPage(1);
                    document.getElementById('qlda-browser')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-300 border border-indigo-300 dark:border-indigo-700 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Lọc câu hỏi Ngày {dayDef.day}
                </button>
              </div>
            </div>
          );
        })}
      </section>

      <section
        id="qlda-browser"
        className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-xs space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
              <Filter className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              Ngân hàng câu hỏi đa chiều ({filtered.length}/{ALL_QUESTIONS.length} câu)
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
              Đáp án đang chọn tự động lưu qua <code className="font-mono text-[11px]">localStorage</code> — F5 hay chuyển tab không bị mất.
            </p>
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-stone-700 dark:text-stone-200 border border-slate-200 dark:border-slate-700 cursor-pointer self-start"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Xóa bộ lọc
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70">
          <div className="lg:col-span-2 relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Tìm mã LT-001, PERT, EVM, Crashing..."
              className="w-full pl-9 pr-3 py-2 rounded-lg text-sm bg-white dark:bg-slate-900 text-stone-900 dark:text-stone-100 border border-slate-300 dark:border-slate-600"
            />
          </div>
          <select
            value={chapterFilter}
            onChange={(e) => {
              setChapterFilter(e.target.value as 'all' | ChapterId);
              setPage(1);
            }}
            className="px-2.5 py-2 rounded-lg text-sm bg-white dark:bg-slate-900 text-stone-900 dark:text-stone-100 border border-slate-300 dark:border-slate-600"
          >
            <option value="all">Mọi chương</option>
            {CHAPTER_IDS.map((ch) => (
              <option key={ch} value={ch}>
                {CHAPTER_META[ch].label}
              </option>
            ))}
          </select>
          <select
            value={kindFilter}
            onChange={(e) => {
              setKindFilter(e.target.value as 'all' | QuestionKind);
              setPage(1);
            }}
            className="px-2.5 py-2 rounded-lg text-sm bg-white dark:bg-slate-900 text-stone-900 dark:text-stone-100 border border-slate-300 dark:border-slate-600"
          >
            <option value="all">Lý thuyết &amp; Bài tập</option>
            <option value="theory">Lý thuyết (80)</option>
            <option value="exercise">Bài tập (80)</option>
          </select>
          <select
            value={freqFilter}
            onChange={(e) => {
              setFreqFilter(e.target.value as 'all' | FrequencyLevel);
              setPage(1);
            }}
            className="px-2.5 py-2 rounded-lg text-sm bg-white dark:bg-slate-900 text-stone-900 dark:text-stone-100 border border-slate-300 dark:border-slate-600"
          >
            <option value="all">Mọi tần suất</option>
            <option value="Rất hay ra">Rất hay ra</option>
            <option value="Hay ra">Hay ra</option>
            <option value="Đã ra">Đã ra</option>
          </select>
          <div className="flex gap-1.5">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as 'all' | 'unanswered' | 'wrong' | 'bookmarked');
                setPage(1);
              }}
              className="w-full px-2 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 text-stone-900 dark:text-stone-100 border border-slate-300 dark:border-slate-600"
            >
              <option value="all">Mọi trạng thái</option>
              <option value="unanswered">Chưa làm</option>
              <option value="wrong">Làm sai ({wrongIds.length})</option>
              <option value="bookmarked">Đã lưu ({bookmarkedIds.length})</option>
            </select>
            <select
              value={dayFilter}
              onChange={(e) => {
                const v = e.target.value;
                setDayFilter(v === 'all' ? 'all' : (Number(v) as RoadmapDay));
                setPage(1);
              }}
              className="w-20 shrink-0 px-2 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 text-stone-900 dark:text-stone-100 border border-slate-300 dark:border-slate-600"
            >
              <option value="all">Mọi ngày</option>
              <option value="1">N1</option>
              <option value="2">N2</option>
              <option value="3">N3</option>
            </select>
          </div>
        </div>

        <div className="space-y-4">
          {visible.length === 0 ? (
            <div className="py-10 text-center rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-sm text-stone-600 dark:text-stone-400">
              Không có câu hỏi khớp bộ lọc hiện tại.
            </div>
          ) : (
            visible.map((q) => {
              const picked = directAnswers[q.id];
              const isAnswered = picked !== undefined;
              const isCorrect = isAnswered && picked === q.correctIndex;
              const isBm = bmSet.has(q.id);
              return (
                <article
                  key={q.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-[#1e293b] text-white dark:bg-slate-700">
                        {q.syllabusCode}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-xs font-semibold border ${CHAPTER_META[q.chapter].badgeClass}`}>
                        {CHAPTER_META[q.chapter].shortLabel}
                      </span>
                      <span className="px-2 py-0.5 rounded text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-stone-700 dark:text-stone-200">
                        {q.kind === 'theory' ? 'Lý thuyết' : 'Bài tập'}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-xs font-semibold ${
                          q.frequency === 'Rất hay ra'
                            ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                            : q.frequency === 'Hay ra'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                            : 'bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300'
                        }`}
                      >
                        {q.frequency}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {isAnswered && (
                        <button
                          type="button"
                          onClick={() => clearDirectAnswer(q.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-stone-700 dark:text-stone-200 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          Làm lại
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => toggleBookmark(q.id)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs border cursor-pointer ${
                          isBm
                            ? 'bg-amber-50 border-amber-300 text-amber-800 dark:bg-amber-950/60 dark:border-amber-700 dark:text-amber-300'
                            : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-stone-600 dark:text-stone-300'
                        }`}
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${isBm ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>
                  <div className="text-xs text-stone-500 dark:text-stone-400">
                    {q.subtopic} · {q.source}
                  </div>
                  <div className="text-sm sm:text-base font-medium text-stone-900 dark:text-stone-100">
                    <MathText text={q.prompt} />
                  </div>
                  {q.figureId && <FigureViewer figureId={q.figureId} compact />}
                  <div className={`grid gap-2 ${q.options.length === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 md:grid-cols-2'}`}>
                    {q.options.map((opt, idx) => {
                      const isSel = picked === idx;
                      const isRight = idx === q.correctIndex;
                      let cls =
                        'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 text-stone-900 dark:text-stone-100 hover:border-indigo-400';
                      if (isAnswered) {
                        if (isRight) {
                          cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100 ring-1 ring-emerald-500/40';
                        } else if (isSel) {
                          cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-950 dark:text-rose-100 ring-1 ring-rose-500/40';
                        } else {
                          cls = 'border-slate-200 dark:border-slate-800 text-stone-500 dark:text-stone-400 opacity-75';
                        }
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => recordDirectAnswer(q.id, idx, isRight)}
                          className={`text-left rounded-lg border px-3 py-2.5 flex items-start gap-2.5 cursor-pointer ${cls}`}
                        >
                          <span className="shrink-0 w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-stone-700 dark:text-stone-200">
                            {LABELS[idx]}
                          </span>
                          <span className="text-sm flex-1">
                            <MathText text={opt} />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {isAnswered && (
                    <div className="space-y-2 pt-1">
                      <div
                        className={`rounded-lg border p-3 text-sm ${
                          isCorrect
                            ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950 dark:bg-emerald-950/30 dark:border-emerald-800 dark:text-emerald-100'
                            : 'bg-rose-50/80 border-rose-200 text-rose-950 dark:bg-rose-950/30 dark:border-rose-800 dark:text-rose-100'
                        }`}
                      >
                        <div className="font-semibold flex items-center gap-1.5 mb-1">
                          {isCorrect ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <XCircle className="w-4 h-4 text-rose-600" />}
                          {isCorrect
                            ? `Chính xác! (${LABELS[q.correctIndex]})`
                            : `Chưa đúng — Đáp án đúng là ${LABELS[q.correctIndex]}`}
                        </div>
                        <MathText text={q.explanation} />
                      </div>
                      {q.tip && (
                        <div className="rounded-lg border border-amber-200 dark:border-amber-800 bg-amber-50/80 dark:bg-amber-950/30 p-2.5 text-xs sm:text-sm text-amber-950 dark:text-amber-100 flex items-start gap-2">
                          <Lightbulb className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
                          <span>
                            <strong>Mẹo:</strong> <MathText text={q.tip} />
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-700 text-xs">
            <span className="text-stone-600 dark:text-stone-400">
              Trang {safePage}/{totalPages}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-stone-800 dark:text-stone-100 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Trước
              </button>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-stone-800 dark:text-stone-100 disabled:opacity-40 cursor-pointer"
              >
                Sau
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </section>
      {/* YouTube Lecture Playlist */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
              <PlayCircle className="w-3.5 h-3.5" />
              Playlist YouTube · {LECTURE_PLAYLIST.channelName}
            </div>
            <h3 className="text-base sm:text-lg font-bold text-stone-900 dark:text-stone-100">
              Video Bài giảng Giảng viên ({LECTURE_PLAYLIST.totalVideos} video)
            </h3>
            <p className="text-xs text-stone-600 dark:text-stone-400">
              {LECTURE_PLAYLIST.note}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setLectureFilter('final')}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  lectureFilter === 'final'
                    ? 'bg-indigo-600 text-white'
                    : 'text-stone-700 dark:text-stone-300 hover:bg-slate-200/70 dark:hover:bg-slate-700'
                }`}
              >
                Trọng tâm cuối kỳ ({LECTURE_VIDEOS.filter((v) => v.recommendedForFinal).length})
              </button>
              <button
                type="button"
                onClick={() => setLectureFilter('all')}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  lectureFilter === 'all'
                    ? 'bg-indigo-600 text-white'
                    : 'text-stone-700 dark:text-stone-300 hover:bg-slate-200/70 dark:hover:bg-slate-700'
                }`}
              >
                Tất cả ({LECTURE_VIDEOS.length})
              </button>
            </div>
            <a
              href={LECTURE_PLAYLIST.playlistUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-500 text-white transition-colors"
            >
              Mở playlist trên YouTube
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {visibleLectures.map((v) => {
            const badgeCls =
              v.scope === 'final-review'
                ? 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/70 dark:text-amber-200 dark:border-amber-700'
                : v.scope === 'final-core'
                ? 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/70 dark:text-emerald-200 dark:border-emerald-700'
                : v.scope === 'midterm-ref'
                ? 'bg-slate-100 text-slate-700 border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-600'
                : 'bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950/70 dark:text-rose-200 dark:border-rose-700';

            return (
              <a
                key={v.id}
                href={v.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group rounded-xl border p-3.5 flex flex-col gap-2 transition-colors ${
                  v.scope === 'final-review'
                    ? 'border-amber-300 dark:border-amber-700 bg-amber-50/50 dark:bg-amber-950/25 hover:bg-amber-50 dark:hover:bg-amber-950/40'
                    : v.recommendedForFinal
                    ? 'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 hover:border-indigo-400 dark:hover:border-indigo-500'
                    : 'border-slate-200/80 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/60 opacity-80 hover:opacity-100'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className={`px-2 py-0.5 rounded-md border text-[10px] font-bold ${badgeCls}`}>
                    {v.scopeLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-stone-500 dark:text-stone-400 shrink-0">
                    <Clock className="w-3 h-3" />
                    {v.duration}
                  </span>
                </div>
                <div className="text-sm font-bold text-stone-900 dark:text-stone-100 group-hover:text-indigo-700 dark:group-hover:text-indigo-300 flex items-start justify-between gap-2">
                  <span>{v.title}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 mt-0.5 text-slate-400 group-hover:text-indigo-500" />
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                  {v.description}
                </p>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default RoadmapView;
