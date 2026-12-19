import { CheckCircleIcon, ClockIcon } from '../icons/Icons';

export default function StatusBadge({ submitted, dueTone = 'neutral' }) {
  if (submitted) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
        <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-400" />
        Submitted
      </span>
    );
  }

  if (dueTone === 'danger') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-rose-500/15 text-rose-300 border border-rose-500/30">
        <ClockIcon className="w-3.5 h-3.5 text-rose-400" />
        Not Submitted
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/15 text-amber-300 border border-amber-500/30">
      <ClockIcon className="w-3.5 h-3.5 text-amber-400" />
      Pending
    </span>
  );
}
