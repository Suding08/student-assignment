export default function LoadingSkeleton({ count = 3 }) {
  return (
    <div className="space-y-4" aria-busy="true" aria-label="Loading assignments">
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 animate-pulse">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2 w-full sm:w-1/2">
            <div className="h-4 bg-slate-800 rounded w-1/3" />
            <div className="h-7 bg-slate-800 rounded w-1/2" />
          </div>
          <div className="h-3 bg-slate-800 rounded-full w-full sm:w-64" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Array.from({ length: count }).map((_, idx) => (
          <div key={idx} className="bg-slate-900 rounded-2xl border border-slate-800 p-5 animate-pulse space-y-3">
            <div className="flex items-center justify-between">
              <div className="h-5 bg-slate-800 rounded w-2/3" />
              <div className="h-5 bg-slate-800 rounded-full w-20" />
            </div>
            <div className="h-3.5 bg-slate-800/70 rounded w-full" />
            <div className="h-3.5 bg-slate-800/70 rounded w-4/5" />
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
              <div className="h-8 bg-slate-800 rounded-lg w-28" />
              <div className="h-8 bg-slate-800 rounded-lg w-36" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
