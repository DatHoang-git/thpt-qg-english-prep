import { ArrowLeft, BookOpen, BookmarkX } from 'lucide-react';

interface HeaderProps {
  answeredCount: number;
  totalQuestions: number;
  mistakeCount: number;
  activeTab: 'topics' | 'testbank' | 'mistakes';
  showBackButton: boolean;
  onGoHome: () => void;
  onOpenTestBank: () => void;
  onOpenMistakes: () => void;
  onBack: () => void;
}

export function Header({
  answeredCount,
  totalQuestions,
  mistakeCount,
  activeTab,
  showBackButton,
  onGoHome,
  onOpenTestBank,
  onOpenMistakes,
  onBack,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E7E5E4] bg-[#FAF9F6]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 px-4 sm:gap-3 sm:px-6">
        <button
          type="button"
          onClick={onGoHome}
          className="group flex min-w-0 items-center gap-2 rounded-lg py-1 text-left transition-colors hover:opacity-85 cursor-pointer sm:gap-2.5"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1C1917] text-[#FAF9F6] transition-transform duration-150 group-hover:scale-[1.03]">
            <BookOpen className="h-4 w-4" strokeWidth={1.85} />
          </span>
          <span className="hidden truncate text-sm font-semibold tracking-tight text-[#1C1917] md:inline sm:text-[15px]">
            Ôn thi Tiếng Anh · Thanh
          </span>
          <span className="truncate text-sm font-semibold tracking-tight text-[#1C1917] md:hidden">
            THPT QG · Thanh
          </span>
        </button>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <nav
            aria-label="Điều hướng chính"
            className="inline-flex items-center rounded-full border border-[#E7E5E4] bg-white p-0.5"
          >
            <button
              type="button"
              onClick={onGoHome}
              aria-current={activeTab === 'topics' ? 'page' : undefined}
              className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer sm:px-3 ${
                activeTab === 'topics'
                  ? 'bg-[#1C1917] text-white'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Chuyên đề
            </button>
            <button
              type="button"
              onClick={onOpenTestBank}
              aria-current={activeTab === 'testbank' ? 'page' : undefined}
              className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer sm:px-3 ${
                activeTab === 'testbank'
                  ? 'bg-[#1C1917] text-white'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Test Bank
            </button>
          </nav>

          {mistakeCount > 0 && (
            <button
              type="button"
              onClick={onOpenMistakes}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer sm:px-3 ${
                activeTab === 'mistakes'
                  ? 'border-rose-300 bg-rose-100 text-rose-800'
                  : 'border-rose-200/90 bg-rose-50/90 text-rose-700 hover:bg-rose-100/80'
              }`}
            >
              <BookmarkX className="h-3.5 w-3.5 shrink-0" strokeWidth={1.85} />
              <span className="hidden sm:inline">Ôn câu sai ({mistakeCount})</span>
              <span className="sm:hidden">({mistakeCount})</span>
            </button>
          )}

          {totalQuestions > 0 && (
            <span
              className="hidden items-center rounded-full border border-[#E7E5E4] bg-white px-3 py-1 text-xs font-medium text-[#57534E] tabular-nums sm:inline-flex"
              aria-label={`Đã làm ${answeredCount} trên ${totalQuestions} câu`}
            >
              {answeredCount}/{totalQuestions} câu
            </span>
          )}

          {showBackButton && (
            <button
              type="button"
              onClick={onBack}
              aria-label="Quay lại"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E5E4] bg-white px-2.5 py-1 text-xs font-medium text-[#1C1917] transition-colors hover:border-stone-300 hover:bg-stone-50 cursor-pointer sm:px-3"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.85} />
              <span className="hidden sm:inline">Quay lại</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
