import React, { useMemo } from 'react';
import {
  AlertTriangle,
  Award,
  BarChart3,
  BookOpen,
  Bookmark,
  Calculator,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  FileText,
  Flame,
  Layers,
  PlayCircle,
  TrendingUp,
} from 'lucide-react';
import { ALL_QUESTIONS, FLASHCARDS, LECTURE_PLAYLIST, MOCK_EXAMS, PAST_EXAMS, QUESTION_MAP } from '../data';
import { useStudyStore } from '../hooks/useStudyStore';
import { CHAPTER_IDS, CHAPTER_META, type ActiveTab, type ChapterId } from '../types';
import { ROADMAP_DAYS, TOTAL_ROADMAP_TASKS } from './RoadmapView';

export interface NavigateOptions {
  theoryMode?: 'all' | 'top20' | 'speed30' | 'wrong';
  examSubTab?: 'exams' | 'wrong' | 'bookmarks' | 'history';
  examId?: string;
  pastExamId?: string;
  pastQuestionId?: string;
}

interface DashboardProps {
  onNavigate: (tab: ActiveTab, options?: NavigateOptions) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const {
    directAnswers,
    wrongIds,
    bookmarkedIds,
    completedRoadmapTasks,
    masteredFlashcardIds,
    examHistory,
    pastExamProgress,
  } = useStudyStore();

  const completedPastExamsCount = useMemo(
    () => PAST_EXAMS.filter((e) => pastExamProgress[e.id]?.completed).length,
    [pastExamProgress]
  );

  const stats = useMemo(() => {
    const totalQuestions = ALL_QUESTIONS.length;
    const totalTheory = ALL_QUESTIONS.filter((q) => q.kind === 'theory').length;
    const totalExercise = ALL_QUESTIONS.filter((q) => q.kind === 'exercise').length;

    const byChapter: Record<ChapterId, { total: number; answered: number; correct: number }> = {
      CH4: { total: 0, answered: 0, correct: 0 },
      CH5: { total: 0, answered: 0, correct: 0 },
      CH6: { total: 0, answered: 0, correct: 0 },
      CH7: { total: 0, answered: 0, correct: 0 },
      CH8: { total: 0, answered: 0, correct: 0 },
    };

    for (const q of ALL_QUESTIONS) {
      byChapter[q.chapter].total += 1;
    }

    let answeredCount = 0;
    let correctDirectCount = 0;
    let theoryAnswered = 0;
    let exerciseAnswered = 0;

    for (const [qId, optIdx] of Object.entries(directAnswers)) {
      const q = QUESTION_MAP[qId];
      if (!q) continue;
      answeredCount += 1;
      const isRight = optIdx === q.correctIndex;
      if (isRight) correctDirectCount += 1;
      if (q.kind === 'theory') theoryAnswered += 1;
      else exerciseAnswered += 1;

      byChapter[q.chapter].answered += 1;
      if (isRight) byChapter[q.chapter].correct += 1;
    }

    const accuracyPct =
      answeredCount > 0 ? Math.round((correctDirectCount / answeredCount) * 100) : 0;

    const avgExamScore =
      examHistory.length > 0
        ? examHistory.reduce((sum, a) => sum + a.score10, 0) / examHistory.length
        : null;

    const bestExamScore =
      examHistory.length > 0 ? Math.max(...examHistory.map((a) => a.score10)) : null;

    const roadmapPct =
      TOTAL_ROADMAP_TASKS > 0
        ? Math.round((completedRoadmapTasks.length / TOTAL_ROADMAP_TASKS) * 100)
        : 0;

    return {
      totalQuestions,
      totalTheory,
      totalExercise,
      answeredCount,
      correctDirectCount,
      accuracyPct,
      theoryAnswered,
      exerciseAnswered,
      byChapter,
      avgExamScore,
      bestExamScore,
      roadmapPct,
    };
  }, [directAnswers, examHistory, completedRoadmapTasks]);

  const completedTaskSet = useMemo(() => new Set(completedRoadmapTasks), [completedRoadmapTasks]);
  const progressPct =
    stats.totalQuestions > 0 ? Math.round((stats.answeredCount / stats.totalQuestions) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="rounded-2xl border border-indigo-900/30 dark:border-indigo-800/60 bg-gradient-to-br from-[#1e293b] via-[#1e3a5f] to-indigo-800 text-white p-5 sm:p-7 shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-white/15 text-indigo-100 border border-white/20">
              <Flame className="w-3.5 h-3.5 text-amber-300" />
              Đã sàng lọc gắt theo Đề cương Cuối kỳ IM1025 · Loại bỏ GK &amp; BTL
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Hệ thống Ôn tập &amp; Luyện thi Quản lý dự án cho kỹ sư (IM1025)
            </h1>
            <p className="text-sm text-slate-200 leading-relaxed">
              Bao phủ trọn vẹn {stats.totalTheory} câu lý thuyết + {stats.totalExercise} bài tập định lượng đã kiểm chứng bằng Python (Ch.4–Ch.8), {PAST_EXAMS.length} đề thi chính thức &amp; luyện tập chuẩn (HK202–HK211 + Đề luyện tập số 1), {MOCK_EXAMS.length} đề thi thử bấm giờ, 10 bài tự luận mẫu, {FLASHCARDS.length} flashcards, 5 máy tính nhanh và playlist {LECTURE_PLAYLIST.totalVideos} video bài giảng giảng viên.
            </p>
          </div>

          <div className="shrink-0 w-full lg:w-72 rounded-xl bg-slate-950/35 border border-white/15 p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-semibold text-indigo-100">
              <span>Lộ trình 3 ngày</span>
              <span>
                {completedRoadmapTasks.length}/{TOTAL_ROADMAP_TASKS} mục ({stats.roadmapPct}%)
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-white/20 overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-400 transition-all duration-300"
                style={{ width: `${stats.roadmapPct}%` }}
              />
            </div>
            <button
              type="button"
              onClick={() => onNavigate('roadmap')}
              className="w-full py-2 px-3 rounded-lg text-xs font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors cursor-pointer"
            >
              Mở Lộ trình 3 ngày →
            </button>
          </div>
        </div>
      </section>

      {/* KPI Metrics */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
              Tiến độ câu hỏi
            </span>
            <CheckCircle2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-stone-900 dark:text-stone-100">
              {stats.answeredCount}
            </span>
            <span className="text-sm font-medium text-stone-500 dark:text-stone-400">
              / {stats.totalQuestions} câu ({progressPct}%)
            </span>
          </div>
          <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-indigo-600 dark:bg-indigo-500 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <p className="text-xs text-stone-600 dark:text-stone-400">
            Lý thuyết: {stats.theoryAnswered}/{stats.totalTheory} · Bài tập: {stats.exerciseAnswered}/{stats.totalExercise}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
              Độ chính xác luyện trực tiếp
            </span>
            <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-stone-900 dark:text-stone-100">
              {stats.answeredCount > 0 ? `${stats.accuracyPct}%` : '—'}
            </span>
            <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
              ({stats.correctDirectCount} câu đúng)
            </span>
          </div>
          <p className="text-xs text-stone-600 dark:text-stone-400 pt-1">
            {stats.accuracyPct >= 75
              ? 'Rất chắc tay — sẵn sàng chinh phục điểm cao!'
              : stats.answeredCount > 0
              ? 'Xem lại giải thích & dọn sạch Kho câu sai.'
              : 'Bắt đầu làm câu hỏi để đo độ chính xác.'}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
              Điểm thi thử trung bình
            </span>
            <Award className="w-5 h-5 text-sky-600 dark:text-sky-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-stone-900 dark:text-stone-100">
              {stats.avgExamScore !== null ? stats.avgExamScore.toFixed(2) : '—'}
            </span>
            <span className="text-sm font-medium text-stone-500 dark:text-stone-400">/ 10 điểm</span>
          </div>
          <p className="text-xs text-stone-600 dark:text-stone-400 pt-1">
            {examHistory.length > 0
              ? `Đã làm ${examHistory.length} lượt · Cao nhất: ${stats.bestExamScore?.toFixed(2)}/10`
              : 'Thử sức ngay Đề thi thử 1 (70 phút)!'}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
              Câu sai &amp; Flashcards
            </span>
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          </div>
          <div className="flex items-center gap-4">
            <div>
              <span className="text-2xl font-bold text-rose-600 dark:text-rose-400">
                {wrongIds.length}
              </span>
              <span className="ml-1 text-xs text-stone-600 dark:text-stone-400">sai</span>
            </div>
            <div className="h-6 w-px bg-slate-200 dark:bg-slate-700" />
            <div className="flex items-center gap-1">
              <Bookmark className="w-4 h-4 text-amber-500" />
              <span className="text-2xl font-bold text-stone-900 dark:text-stone-100">
                {bookmarkedIds.length}
              </span>
            </div>
            <div className="h-6 w-px bg-slate-200 dark:bg-slate-700" />
            <div className="text-xs text-stone-600 dark:text-stone-400">
              <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                {masteredFlashcardIds.length}
              </span>
              /{FLASHCARDS.length} thẻ
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('exam', { examSubTab: 'wrong' })}
            className="text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:underline cursor-pointer"
          >
            Vào Kho câu sai để xử lý ngay →
          </button>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-bold text-stone-900 dark:text-stone-100">
            Lối tắt ôn luyện trọng tâm
          </h2>
          <span className="text-xs text-stone-500 dark:text-stone-400">
            Bám sát cấu trúc đề cuối kỳ IM1025 HCMUT
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => onNavigate('analytics')}
            className="flex items-center justify-between gap-3 p-4 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/80 dark:bg-emerald-950/40 hover:bg-emerald-100/80 dark:hover:bg-emerald-900/50 text-left transition-colors cursor-pointer"
          >
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-emerald-600 text-white shrink-0">
                <BarChart3 className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-stone-900 dark:text-stone-100">
                  Thống kê đề thật &amp; Lọc Drive
                </div>
                <div className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
                  Tần suất HK202–HK211 &amp; tài liệu đã loại bỏ
                </div>
              </div>
            </div>
            <span className="shrink-0 text-xs font-bold text-emerald-700 dark:text-emerald-300">
              Xem →
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('past-exams')}
            className="flex items-center justify-between gap-3 p-4 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/80 dark:bg-indigo-950/40 hover:bg-indigo-100/80 dark:hover:bg-indigo-900/50 text-left transition-colors cursor-pointer"
          >
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-indigo-600 text-white shrink-0">
                <FileCheck2 className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-stone-900 dark:text-stone-100">
                  Kho Đề thi thật &amp; Luyện chuẩn
                </div>
                <div className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
                  {PAST_EXAMS.length} đề (HK202–HK211 + LT1) · Xong {completedPastExamsCount}/{PAST_EXAMS.length}
                </div>
              </div>
            </div>
            <span className="shrink-0 text-xs font-bold text-indigo-700 dark:text-indigo-300">
              Mở kho →
            </span>
          </button>

          <a
            href={LECTURE_PLAYLIST.playlistUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 p-4 rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50/80 dark:bg-rose-950/40 hover:bg-rose-100/80 dark:hover:bg-rose-900/50 text-left transition-colors"
          >
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-rose-600 text-white shrink-0">
                <PlayCircle className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-stone-900 dark:text-stone-100">
                  Playlist Bài giảng Giảng viên
                </div>
                <div className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
                  {LECTURE_PLAYLIST.totalVideos} video YouTube (đã lọc trọng tâm tại Lộ trình)
                </div>
              </div>
            </div>
            <span className="shrink-0 text-xs font-bold text-rose-700 dark:text-rose-300">
              Mở →
            </span>
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <button
            type="button"
            onClick={() => onNavigate('theory', { theoryMode: 'top20' })}
            className="flex flex-col items-start gap-2 p-4 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/70 dark:bg-indigo-950/35 hover:bg-indigo-100/80 dark:hover:bg-indigo-900/45 text-left transition-colors cursor-pointer"
          >
            <BookOpen className="w-5 h-5 text-indigo-700 dark:text-indigo-300" />
            <div>
              <div className="text-sm font-bold text-stone-900 dark:text-stone-100">Top 20 hay ra</div>
              <div className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
                Lý thuyết ưu tiên cao nhất
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('exam', { examSubTab: 'exams' })}
            className="flex flex-col items-start gap-2 p-4 rounded-xl border border-sky-200 dark:border-sky-800 bg-sky-50/70 dark:bg-sky-950/35 hover:bg-sky-100/80 dark:hover:bg-sky-900/45 text-left transition-colors cursor-pointer"
          >
            <ClipboardCheck className="w-5 h-5 text-sky-700 dark:text-sky-300" />
            <div>
              <div className="text-sm font-bold text-stone-900 dark:text-stone-100">Thi thử 70 phút</div>
              <div className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
                {MOCK_EXAMS.length} đề chuẩn + sinh đề mới
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('essays')}
            className="flex flex-col items-start gap-2 p-4 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/35 hover:bg-emerald-100/80 dark:hover:bg-emerald-900/45 text-left transition-colors cursor-pointer"
          >
            <FileText className="w-5 h-5 text-emerald-700 dark:text-emerald-300" />
            <div>
              <div className="text-sm font-bold text-stone-900 dark:text-stone-100">Tự luận mẫu</div>
              <div className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
                10 bài giải chi tiết thang 10đ
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('calculator')}
            className="flex flex-col items-start gap-2 p-4 rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/35 hover:bg-amber-100/80 dark:hover:bg-amber-900/45 text-left transition-colors cursor-pointer"
          >
            <Calculator className="w-5 h-5 text-amber-700 dark:text-amber-300" />
            <div>
              <div className="text-sm font-bold text-stone-900 dark:text-stone-100">Máy tính nhanh</div>
              <div className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
                PERT, EVM, AON, Crashing, FMEA
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('flashcards')}
            className="flex flex-col items-start gap-2 p-4 rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/35 hover:bg-rose-100/80 dark:hover:bg-rose-900/45 text-left transition-colors cursor-pointer"
          >
            <Layers className="w-5 h-5 text-rose-700 dark:text-rose-300" />
            <div>
              <div className="text-sm font-bold text-stone-900 dark:text-stone-100">Flashcards</div>
              <div className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
                {FLASHCARDS.length} thẻ thuật ngữ &amp; công thức
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* 5-Chapter Breakdown + 3-Day Summary */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-xs space-y-4">
          <h2 className="text-base font-bold text-stone-900 dark:text-stone-100">
            Tiến độ theo 5 chương cuối kỳ (Ch.4 – Ch.8)
          </h2>
          <div className="space-y-3">
            {CHAPTER_IDS.map((ch) => {
              const meta = CHAPTER_META[ch];
              const d = stats.byChapter[ch];
              const pct = d.total > 0 ? Math.round((d.answered / d.total) * 100) : 0;
              return (
                <div
                  key={ch}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-stone-900 dark:text-stone-100 gap-2">
                    <span className="truncate">{meta.label}</span>
                    <span className="shrink-0 text-stone-700 dark:text-stone-300 font-mono">
                      {d.answered}/{d.total} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${meta.barClass}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  {d.answered > 0 && (
                    <div className="text-[11px] text-stone-500 dark:text-stone-400 text-right">
                      Đúng {d.correct}/{d.answered} ({Math.round((d.correct / d.answered) * 100)}%)
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
              <CalendarCheck className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              Tiến độ từng ngày
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('roadmap')}
              className="text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:underline cursor-pointer"
            >
              Chi tiết lộ trình →
            </button>
          </div>

          <div className="space-y-2.5">
            {ROADMAP_DAYS.map((d) => {
              const done = d.tasks.filter((t) => completedTaskSet.has(t.id)).length;
              const pct = Math.round((done / d.tasks.length) * 100);
              return (
                <div
                  key={d.day}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60"
                >
                  <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-stone-900 dark:text-stone-100 mb-1.5">
                    <span>{d.title}</span>
                    <span className="text-indigo-700 dark:text-indigo-300">
                      {done}/{d.tasks.length}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 dark:bg-indigo-500 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {examHistory.length > 0 && (
            <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                  Kết quả thi thử gần nhất
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('exam', { examSubTab: 'history' })}
                  className="text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:underline cursor-pointer"
                >
                  Xem tất cả
                </button>
              </div>
              <div className="space-y-1.5">
                {examHistory.slice(0, 2).map((attempt) => (
                  <div
                    key={attempt.id}
                    className="flex items-center justify-between text-xs px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  >
                    <span className="font-medium text-stone-800 dark:text-stone-200 truncate pr-2">
                      {attempt.examTitle}
                    </span>
                    <span
                      className={`shrink-0 font-bold ${
                        attempt.score10 >= 6
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      {attempt.score10.toFixed(2)} đ ({attempt.correctCount}/{attempt.totalCount})
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
