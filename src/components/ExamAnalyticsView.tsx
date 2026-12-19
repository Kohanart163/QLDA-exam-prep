import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Calculator,
  CheckCircle2,
  ExternalLink,
  Flame,
  Layers,
  ShieldAlert,
  ShieldCheck,
  Target,
} from 'lucide-react';
import {
  EXAM_ANALYTICS,
  EXERCISE_FREQUENCY_STATS,
  THEORY_FREQUENCY_STATS,
} from '../data';
import { CHAPTER_IDS, CHAPTER_META, type ChapterId, type FrequencyStatItem } from '../types';
import MathText from './MathText';

interface ExamAnalyticsViewProps {
  onJumpToPastExam: (examId: string, questionId: string) => void;
}

type CategoryFilter = 'all' | 'exercise' | 'theory';

function getPriorityBadgeClass(priority: FrequencyStatItem['priority']): string {
  switch (priority) {
    case 'Cực kỳ hay ra':
      return 'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/70 dark:text-rose-300 dark:border-rose-800';
    case 'Hay ra':
      return 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800';
    case 'Thỉnh thoảng':
      return 'bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-950/70 dark:text-sky-300 dark:border-sky-800';
  }
}

export const ExamAnalyticsView: React.FC<ExamAnalyticsViewProps> = ({ onJumpToPastExam }) => {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [chapterFilter, setChapterFilter] = useState<'all' | ChapterId>('all');

  const combinedStats = useMemo<FrequencyStatItem[]>(() => {
    const base =
      categoryFilter === 'exercise'
        ? EXERCISE_FREQUENCY_STATS
        : categoryFilter === 'theory'
        ? THEORY_FREQUENCY_STATS
        : [...EXERCISE_FREQUENCY_STATS, ...THEORY_FREQUENCY_STATS];
    return base.filter((item) => chapterFilter === 'all' || item.chapter === chapterFilter);
  }, [categoryFilter, chapterFilter]);

  const exerciseItems = useMemo(
    () => combinedStats.filter((item) => item.category === 'exercise'),
    [combinedStats]
  );
  const theoryItems = useMemo(
    () => combinedStats.filter((item) => item.category === 'theory'),
    [combinedStats]
  );

  return (
    <div className="space-y-6">
      {/* Hero */}
      <section className="rounded-2xl border border-indigo-900/30 dark:border-indigo-800/60 bg-gradient-to-br from-[#1e293b] via-[#1e3a5f] to-indigo-800 text-white p-5 sm:p-6 shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/15 text-indigo-100 border border-white/20">
              <BarChart3 className="w-3.5 h-3.5 text-emerald-300" />
              Phân tích trực tiếp {EXAM_ANALYTICS.totalExams} đề cuối kỳ chính thức ({EXAM_ANALYTICS.semesterRange})
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">
              Thống kê Tần suất Ra đề &amp; Kết quả Sàng lọc Kho Drive
            </h1>
            <p className="text-sm text-slate-200 leading-relaxed">
              Tổng hợp từ {EXAM_ANALYTICS.totalMcqs} câu hỏi trắc nghiệm &amp; {EXAM_ANALYTICS.totalProblems} bài toán định lượng trong kho đề thật ĐHBK TP.HCM. Nhấn vào từng chip mã đề để nhảy thẳng tới đề gốc &amp; đáp án chi tiết.
            </p>
          </div>
          <div className="shrink-0 rounded-xl bg-slate-950/35 border border-white/15 px-4 py-3 text-xs space-y-1">
            <div className="text-emerald-300 font-semibold">Phạm vi thi cuối kỳ</div>
            <div className="text-lg font-bold text-white">5 chương (Ch.4 – Ch.8)</div>
            <div className="text-slate-300">Thời gian đề cương: 70 phút</div>
          </div>
        </div>
      </section>

      {/* Drive Screening Transparency */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 p-4 sm:p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-bold text-emerald-900 dark:text-emerald-200">
            <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            Tài liệu Drive ĐÃ CHỌN ĐƯA VÀO ÔN TẬP
          </div>
          <ul className="space-y-1.5 text-xs sm:text-sm text-emerald-950 dark:text-emerald-100">
            {EXAM_ANALYTICS.keptFromDrive.map((line, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-amber-200 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 p-4 sm:p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-bold text-amber-900 dark:text-amber-200">
            <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
            Tài liệu Drive ĐÃ SÀNG LỌC LOẠI BỎ (không ôn nhầm)
          </div>
          <div className="space-y-2">
            {EXAM_ANALYTICS.excludedFromDrive.map((ex, i) => (
              <div
                key={i}
                className="rounded-lg bg-white/80 dark:bg-slate-900/70 border border-amber-200 dark:border-amber-800/60 px-3 py-2 text-xs"
              >
                <div className="font-bold text-stone-900 dark:text-stone-100">{ex.item}</div>
                <p className="text-stone-600 dark:text-stone-400 mt-0.5">{ex.reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5 Pillars */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-xs space-y-4">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <Target className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            5 Trụ cột cốt lõi chắc chắn gặp trong đề cuối kỳ
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-0.5">
            Tập trung làm chủ 5 trụ cột dưới đây trước tiên để tối đa hóa điểm số trong thời gian ngắn.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {EXAM_ANALYTICS.topMustKnowPillars.map((pillar, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 p-4 space-y-2.5 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`px-2 py-0.5 rounded-md text-xs font-bold border ${CHAPTER_META[pillar.chapter].badgeClass}`}
                  >
                    {CHAPTER_META[pillar.chapter].shortLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                    <Flame className="w-3 h-3" />
                    {pillar.weightLabel}
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-stone-900 dark:text-stone-100">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  <MathText text={pillar.description} />
                </p>
              </div>
              <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex flex-wrap gap-1.5">
                {pillar.targetExamRefs.map((ref, rIdx) => (
                  <button
                    key={`${ref.examId}-${ref.questionId}-${rIdx}`}
                    type="button"
                    onClick={() => onJumpToPastExam(ref.examId, ref.questionId)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 transition-colors cursor-pointer"
                  >
                    <span>
                      {ref.shortCode} · {ref.label}
                    </span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Detailed Frequency Bars */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-xs space-y-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
              <Layers className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              Bảng Tần suất theo Dạng bài &amp; Lý thuyết ({combinedStats.length} mục)
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700">
              {(
                [
                  { id: 'all', label: 'Tất cả' },
                  { id: 'exercise', label: 'Bài tập' },
                  { id: 'theory', label: 'Lý thuyết' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategoryFilter(tab.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    categoryFilter === tab.id
                      ? 'bg-indigo-600 text-white'
                      : 'text-stone-700 dark:text-stone-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <select
              value={chapterFilter}
              onChange={(e) => setChapterFilter(e.target.value as 'all' | ChapterId)}
              aria-label="Lọc theo chương"
              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 text-stone-900 dark:text-stone-100 border border-slate-200 dark:border-slate-700"
            >
              <option value="all">Mọi chương (Ch.4–Ch.8)</option>
              {CHAPTER_IDS.map((ch) => (
                <option key={ch} value={ch}>
                  {CHAPTER_META[ch].label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {exerciseItems.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
              <Calculator className="w-4 h-4" />
              Dạng bài tập định lượng ({exerciseItems.length})
            </h3>
            <div className="space-y-3">
              {exerciseItems.map((item) => (
                <StatRow key={item.id} item={item} onJumpToPastExam={onJumpToPastExam} />
              ))}
            </div>
          </div>
        )}

        {theoryItems.length > 0 && (
          <div className="space-y-3 pt-2">
            <h3 className="text-sm font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" />
              Chủ đề lý thuyết L.O.1 ({theoryItems.length})
            </h3>
            <div className="space-y-3">
              {theoryItems.map((item) => (
                <StatRow key={item.id} item={item} onJumpToPastExam={onJumpToPastExam} />
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-xs space-y-3">
        <h2 className="text-base font-bold text-stone-900 dark:text-stone-100">
          Kinh nghiệm rút ra từ đề thi thật IM1025 HCMUT
        </h2>
        <ul className="space-y-2 text-xs sm:text-sm text-stone-700 dark:text-stone-300 list-disc pl-5">
          {EXAM_ANALYTICS.strategyNotes.map((note, idx) => (
            <li key={idx}>
              <MathText text={note} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

const StatRow: React.FC<{
  item: FrequencyStatItem;
  onJumpToPastExam: (examId: string, questionId: string) => void;
}> = ({ item, onJumpToPastExam }) => {
  const pct = Math.min(100, Math.round((item.appearances / item.totalExams) * 100));
  const barColor =
    item.priority === 'Cực kỳ hay ra'
      ? 'bg-rose-500'
      : item.priority === 'Hay ra'
      ? 'bg-indigo-600 dark:bg-indigo-500'
      : 'bg-sky-600';

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 p-4 space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`px-2 py-0.5 rounded-md text-xs font-bold border ${CHAPTER_META[item.chapter].badgeClass}`}
          >
            {CHAPTER_META[item.chapter].shortLabel}
          </span>
          <h4 className="text-sm sm:text-base font-bold text-stone-900 dark:text-stone-100">
            {item.title}
          </h4>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <span
            className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getPriorityBadgeClass(item.priority)}`}
          >
            {item.priority}
          </span>
          <span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-white dark:bg-slate-900 text-stone-700 dark:text-stone-200 border border-slate-200 dark:border-slate-700">
            {item.avgPointsLabel}
          </span>
        </div>
      </div>

      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-stone-600 dark:text-stone-400">
            Xuất hiện trong {item.appearances}/{item.totalExams} đề thi chính thức
          </span>
          <span className="font-bold text-stone-900 dark:text-stone-100">{pct}%</span>
        </div>
        <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
          <div className={`h-full rounded-full ${barColor}`} style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
        <MathText text={item.coreTakeaway} />
      </div>

      <div className="flex flex-wrap items-center gap-1.5 pt-1">
        <span className="text-[11px] font-semibold text-stone-500 dark:text-stone-400 mr-1">
          Đề đã ra:
        </span>
        {item.examRefs.map((ref, idx) => (
          <button
            key={`${ref.examId}-${ref.questionId}-${idx}`}
            type="button"
            onClick={() => onJumpToPastExam(ref.examId, ref.questionId)}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-300 border border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-500 cursor-pointer"
          >
            <span>
              {ref.shortCode} · {ref.label}
            </span>
            <ExternalLink className="w-3 h-3" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ExamAnalyticsView;
