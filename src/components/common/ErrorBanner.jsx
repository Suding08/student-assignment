import { AlertCircleIcon, RefreshIcon } from '../icons/Icons';

export default function ErrorBanner({ message, onRetry, onReset }) {
  if (!message) return null;

  return (
    <div
      role="alert"
      className="bg-rose-950/60 border border-rose-500/30 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
    >
      <div className="flex items-start gap-3">
        <AlertCircleIcon className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
        <div>
          <h3 className="text-sm font-semibold text-rose-200">Something went wrong</h3>
          <p className="text-sm text-rose-300/90 mt-0.5">{message}</p>
        </div>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-rose-500/30 text-rose-200 text-xs font-medium hover:bg-rose-950 transition-colors cursor-pointer"
          >
            <RefreshIcon className="w-3.5 h-3.5" />
            Retry
          </button>
        )}
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-medium hover:bg-rose-500 transition-colors cursor-pointer"
          >
            Reset Demo Data
          </button>
        )}
      </div>
    </div>
  );
}
