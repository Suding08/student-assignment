export default function ProgressBar({ completed, total, label, size = 'md', tone = 'indigo' }) {
  const safeTotal = Math.max(total, 0);
  const pct = safeTotal === 0 ? 0 : Math.min(100, Math.round((completed / safeTotal) * 100));

  const barColors = {
    indigo: pct === 100 ? 'bg-emerald-500' : 'bg-indigo-500',
    emerald: 'bg-emerald-500',
  };

  const heightClass = size === 'sm' ? 'h-2' : 'h-2.5';

  return (
    <div className="w-full">
      {label !== undefined && (
        <div className="flex items-center justify-between text-xs font-medium text-slate-400 mb-1.5">
          <span>{label}</span>
          <span className="tabular-nums font-semibold text-slate-200">{pct}%</span>
        </div>
      )}
      <div className={`w-full ${heightClass} bg-slate-800 rounded-full overflow-hidden`}>
        <div
          className={`${heightClass} ${barColors[tone] || barColors.indigo} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
