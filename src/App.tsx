import React, { useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  Calculator,
  CalendarDays,
  ClipboardCheck,
  FileCheck2,
  FileText,
  Kanban,
  Layers,
  LayoutDashboard,
  Menu,
  Moon,
  MoreHorizontal,
  RotateCcw,
  Sun,
  X,
} from 'lucide-react';
import { ALL_QUESTIONS } from './data';
import { StudyProvider, useStudyStore } from './hooks/useStudyStore';
import type { ActiveTab } from './types';
import Dashboard, { type NavigateOptions } from './components/Dashboard';
import ExamAnalyticsView from './components/ExamAnalyticsView';
import PastExamsView from './components/PastExamsView';
import RoadmapView from './components/RoadmapView';
import TheoryPractice from './components/TheoryPractice';
import ExamRoom from './components/ExamRoom';
import EssayGuide from './components/EssayGuide';
import QuickCalculator from './components/QuickCalculator';
import FlashcardsView from './components/FlashcardsView';

interface NavItem {
  id: ActiveTab;
  label: string;
  shortLabel: string;
  group: 'strategy' | 'practice';
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Tổng quan', shortLabel: 'Tổng quan', group: 'strategy', icon: LayoutDashboard },
  { id: 'analytics', label: 'Thống kê & Lọc Drive', shortLabel: 'Thống kê', group: 'strategy', icon: BarChart3 },
  { id: 'roadmap', label: 'Lộ trình 3 ngày', shortLabel: 'Lộ trình', group: 'strategy', icon: CalendarDays },
  { id: 'past-exams', label: 'Đề thi & Luyện chuẩn (4)', shortLabel: 'Đề thi', group: 'practice', icon: FileCheck2 },
  { id: 'theory', label: 'Ôn Lý thuyết (100)', shortLabel: 'Lý thuyết', group: 'practice', icon: BookOpen },
  { id: 'exam', label: 'Phòng Thi & Câu sai', shortLabel: 'Phòng thi', group: 'practice', icon: ClipboardCheck },
  { id: 'essays', label: 'Tự luận mẫu (10)', shortLabel: 'Tự luận', group: 'practice', icon: FileText },
  { id: 'flashcards', label: 'Flashcards (35)', shortLabel: 'Thẻ nhớ', group: 'practice', icon: Layers },
  { id: 'calculator', label: 'Máy tính nhanh (5)', shortLabel: 'Máy tính', group: 'practice', icon: Calculator },
];

const MOBILE_PRIMARY_IDS: ActiveTab[] = ['dashboard', 'analytics', 'past-exams', 'exam'];
const MOBILE_PRIMARY = NAV_ITEMS.filter((item) => MOBILE_PRIMARY_IDS.includes(item.id));
const MOBILE_MORE = NAV_ITEMS.filter((item) => !MOBILE_PRIMARY_IDS.includes(item.id));

const AppShell: React.FC = () => {
  const { theme, toggleTheme, directAnswers, wrongIds, resetAllProgress } = useStudyStore();
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const [theoryMode, setTheoryMode] = useState<'all' | 'top20' | 'speed30' | 'wrong' | undefined>(undefined);
  const [examSubTab, setExamSubTab] = useState<'exams' | 'wrong' | 'bookmarks' | 'history' | undefined>(undefined);
  const [examId, setExamId] = useState<string | undefined>(undefined);
  const [examNavKey, setExamNavKey] = useState(0);
  const [pastExamId, setPastExamId] = useState<string | undefined>(undefined);
  const [pastQId, setPastQId] = useState<string | undefined>(undefined);

  const answeredCount = Object.keys(directAnswers).length;
  const totalCount = ALL_QUESTIONS.length;
  const currentNav = NAV_ITEMS.find((i) => i.id === activeTab) ?? NAV_ITEMS[0];

  const handleNavigate = (tab: ActiveTab, options?: NavigateOptions) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    setMobileMoreOpen(false);
    if (tab === 'theory') setTheoryMode(options?.theoryMode);
    if (tab === 'exam' && options) {
      setExamSubTab(options.examSubTab);
      setExamId(options.examId);
      setExamNavKey((k) => k + 1);
    }
    if (tab === 'past-exams' && options?.pastExamId) {
      setPastExamId(options.pastExamId);
      setPastQId(options.pastQuestionId);
    }
  };

  const handleJumpPast = (eid: string, qid: string) => {
    setPastExamId(eid);
    setPastQId(qid);
    setActiveTab('past-exams');
    setMobileMenuOpen(false);
    setMobileMoreOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-stone-900 dark:text-stone-100 flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-[#1e293b] dark:bg-slate-900 text-slate-100 border-r border-slate-800 z-30">
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center shrink-0">
              <Kanban className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold tracking-tight text-white truncate">IM1025 Exam Prep</div>
              <div className="text-[11px] text-emerald-300 truncate">Quản lý dự án cho kỹ sư</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-4 overflow-y-auto">
          {([
            { key: 'strategy', title: 'Tổng quan & Chiến lược' },
            { key: 'practice', title: 'Đề thi & Thực hành' },
          ] as const).map((sec) => (
            <div key={sec.key} className="space-y-1">
              <div className="px-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {sec.title}
              </div>
              {NAV_ITEMS.filter((i) => i.group === sec.key).map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    className={`w-full flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                      active ? 'bg-indigo-600 text-white' : 'text-slate-200 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.id === 'exam' && wrongIds.length > 0 && (
                      <span className="shrink-0 px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500 text-white">
                        {wrongIds.length}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="rounded-xl bg-white/10 p-3 text-xs space-y-1.5">
            <div className="flex items-center justify-between text-slate-200">
              <span>Đã luyện trực tiếp</span>
              <span className="font-bold text-emerald-300">{answeredCount}/{totalCount}</span>
            </div>
            <div className="h-1.5 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full bg-emerald-400 transition-all"
                style={{ width: `${totalCount > 0 ? Math.round((answeredCount / totalCount) * 100) : 0}%` }}
              />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen pb-20 lg:pb-0">
        <header className="sticky top-0 z-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xs border-b border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-stone-700 dark:text-stone-200 border border-slate-200 dark:border-slate-700 cursor-pointer"
                aria-label="Mở menu"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <h2 className="text-sm sm:text-base font-bold text-stone-900 dark:text-stone-100 truncate">
                  {currentNav.label}
                </h2>
                <p className="hidden sm:block text-xs text-stone-500 dark:text-stone-400 truncate">
                  IM1025 Quản lý dự án cho kỹ sư · Đã làm {answeredCount}/{totalCount} · {wrongIds.length} câu sai
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-stone-800 dark:text-stone-100 border border-slate-200 dark:border-slate-700 cursor-pointer"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-4 h-4 text-amber-400" />
                    <span className="hidden sm:inline">Sáng</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4 text-indigo-600" />
                    <span className="hidden sm:inline">Tối</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setConfirmResetOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Đặt lại</span>
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-6">
          {activeTab === 'dashboard' && <Dashboard onNavigate={handleNavigate} />}
          {activeTab === 'analytics' && <ExamAnalyticsView onJumpToPastExam={handleJumpPast} />}
          {activeTab === 'past-exams' && (
            <PastExamsView
              initialExamId={pastExamId}
              initialQuestionId={pastQId}
              onClearInitial={() => {
                setPastExamId(undefined);
                setPastQId(undefined);
              }}
            />
          )}
          {activeTab === 'roadmap' && <RoadmapView onNavigate={handleNavigate} />}
          {activeTab === 'theory' && (
            <TheoryPractice
              initialMode={theoryMode}
              onClearInitialMode={() => setTheoryMode(undefined)}
            />
          )}
          {activeTab === 'exam' && (
            <ExamRoom key={examNavKey} initialSubTab={examSubTab} initialExamId={examId} />
          )}
          {activeTab === 'essays' && <EssayGuide />}
          {activeTab === 'flashcards' && <FlashcardsView />}
          {activeTab === 'calculator' && <QuickCalculator />}
        </main>
      </div>

      {/* Mobile More Popover */}
      {mobileMoreOpen && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-slate-950/50 backdrop-blur-xs"
          onClick={() => setMobileMoreOpen(false)}
        >
          <div
            className="fixed bottom-16 right-2 left-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-2 shadow-2xl grid grid-cols-2 gap-1.5"
            onClick={(e) => e.stopPropagation()}
          >
            {MOBILE_MORE.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold cursor-pointer ${
                    activeTab === item.id
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-50 dark:bg-slate-800 text-stone-800 dark:text-stone-100'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Mobile Bottom Nav */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-20 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-1 py-1 grid grid-cols-5 gap-0.5">
        {MOBILE_PRIMARY.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigate(item.id)}
              className={`relative flex flex-col items-center justify-center py-1.5 rounded-lg text-[10px] font-medium cursor-pointer ${
                active ? 'text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 font-semibold' : 'text-stone-600 dark:text-stone-400'
              }`}
            >
              <Icon className="w-4 h-4 mb-0.5" />
              <span className="truncate">{item.shortLabel}</span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setMobileMoreOpen((o) => !o)}
          className="flex flex-col items-center justify-center py-1.5 rounded-lg text-[10px] font-medium text-stone-600 dark:text-stone-400 cursor-pointer"
        >
          <MoreHorizontal className="w-4 h-4 mb-0.5" />
          <span>Thêm</span>
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex bg-slate-950/70 backdrop-blur-xs" onClick={() => setMobileMenuOpen(false)}>
          <div className="w-72 max-w-[85vw] bg-[#1e293b] dark:bg-slate-900 text-slate-100 h-full flex flex-col shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="p-4 flex items-center justify-between border-b border-white/10">
              <span className="text-sm font-bold text-white">IM1025 Exam Prep</span>
              <button type="button" onClick={() => setMobileMenuOpen(false)} className="p-1.5 rounded-lg bg-white/10 text-white cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium cursor-pointer ${
                      activeTab === item.id ? 'bg-indigo-600 text-white' : 'text-slate-200 hover:bg-white/10'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* Reset Confirm Modal */}
      {confirmResetOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs" onClick={() => setConfirmResetOpen(false)}>
          <div className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 shadow-2xl space-y-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-rose-100 dark:bg-rose-950/70 text-rose-600 shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-stone-900 dark:text-stone-100">Đặt lại toàn bộ tiến độ?</h3>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-1">
                  Toàn bộ đáp án đã chọn, kho câu sai, bookmark, checklist 3 ngày, flashcards đã thuộc, tiến độ đề thi thật và lịch sử thi thử sẽ bị xóa.
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setConfirmResetOpen(false)} className="px-4 py-2 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-stone-700 dark:text-stone-200 cursor-pointer">
                Hủy
              </button>
              <button
                type="button"
                onClick={() => {
                  resetAllProgress();
                  setConfirmResetOpen(false);
                }}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-rose-600 text-white cursor-pointer"
              >
                Xóa &amp; Đặt lại
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export function App() {
  return (
    <StudyProvider>
      <AppShell />
    </StudyProvider>
  );
}

export default App;
