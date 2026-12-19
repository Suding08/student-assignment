import { BookOpenIcon } from '../icons/Icons';

export default function EmptyState({ title, description, actionLabel, onAction }) {
  return (
    <div className="bg-slate-900/70 rounded-2xl border border-dashed border-slate-700 px-6 py-12 text-center">
      <div className="mx-auto w-12 h-12 rounded-xl bg-slate-800 text-slate-400 flex items-center justify-center mb-4">
        <BookOpenIcon className="w-6 h-6" />
      </div>
      <h3 className="text-base font-semibold text-slate-100">{title}</h3>
      <p className="text-sm text-slate-400 max-w-md mx-auto mt-1">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500 transition-colors cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
