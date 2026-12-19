import StatusBadge from '../common/StatusBadge';
import { CalendarIcon, CheckCircleIcon, DriveIcon, ExternalLinkIcon } from '../icons/Icons';
import { formatTimestamp, getDueDateMeta } from '../../utils/dateUtils';

export default function StudentAssignmentCard({
  assignment,
  professorName,
  submission,
  onStartSubmission,
}) {
  const isSubmitted = Boolean(submission?.submitted);
  const dueMeta = getDueDateMeta(assignment.dueDate, isSubmitted);

  const duePillStyles = {
    danger: 'text-rose-300 bg-rose-500/15 border-rose-500/30',
    warning: 'text-amber-300 bg-amber-500/15 border-amber-500/30',
    neutral: 'text-slate-300 bg-slate-800/80 border-slate-700',
  };

  return (
    <article
      className={`bg-slate-900 rounded-2xl border transition-all flex flex-col justify-between p-5 ${
        isSubmitted
          ? 'border-emerald-500/30 shadow-sm shadow-black/30'
          : 'border-slate-800 hover:border-slate-700 shadow-sm shadow-black/30'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-medium text-indigo-400 mb-1">
              {professorName || 'Professor'}
            </p>
            <h3 className="text-base font-semibold text-slate-100 leading-snug">
              {assignment.title}
            </h3>
          </div>
          <div className="shrink-0">
            <StatusBadge submitted={isSubmitted} dueTone={dueMeta.tone} />
          </div>
        </div>

        <p className="text-sm text-slate-400 mt-2.5 leading-relaxed">
          {assignment.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${duePillStyles[dueMeta.tone]}`}
          >
            <CalendarIcon className="w-3.5 h-3.5" />
            {dueMeta.label}
          </span>
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <a
          href={assignment.driveLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center sm:justify-start gap-2 px-3.5 py-2 rounded-xl border border-slate-700 bg-slate-800/60 text-xs sm:text-sm font-medium text-slate-200 hover:bg-slate-800 hover:border-slate-600 transition-colors"
        >
          <DriveIcon className="w-4 h-4 text-indigo-400 shrink-0" />
          <span>Open Drive Link</span>
          <ExternalLinkIcon className="w-3.5 h-3.5 text-slate-400" />
        </a>

        {isSubmitted ? (
          <div className="inline-flex items-center justify-center sm:justify-end gap-1.5 text-xs font-medium text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-3 py-2 rounded-xl">
            <CheckCircleIcon className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              Submitted {submission?.submittedAt ? `on ${formatTimestamp(submission.submittedAt)}` : ''}
            </span>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onStartSubmission(assignment)}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs sm:text-sm font-semibold hover:bg-indigo-500 active:bg-indigo-700 transition-colors cursor-pointer shadow-xs shadow-indigo-950/60"
          >
            <CheckCircleIcon className="w-4 h-4" />
            Yes, I have submitted
          </button>
        )}
      </div>
    </article>
  );
}
