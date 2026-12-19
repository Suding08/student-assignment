import { useState } from 'react';
import ProgressBar from '../common/ProgressBar';
import StatusBadge from '../common/StatusBadge';
import {
  CalendarIcon,
  ChevronDownIcon,
  DriveIcon,
  EditIcon,
  ExternalLinkIcon,
  TrashIcon,
  UsersIcon,
} from '../icons/Icons';
import { formatDisplayDate, formatTimestamp } from '../../utils/dateUtils';

export default function AdminAssignmentCard({
  assignment,
  usersById,
  onEdit,
  onDelete,
}) {
  const [showRoster, setShowRoster] = useState(true);

  const assignedStudents = assignment.assignedTo
    .map((id) => usersById[id])
    .filter(Boolean);

  const submittedCount = assignedStudents.filter(
    (s) => assignment.submissions?.[s.id]?.submitted
  ).length;

  return (
    <article className="bg-slate-900 rounded-2xl border border-slate-800 shadow-sm shadow-black/30 overflow-hidden">
      <div className="p-5 sm:p-6">
        {/* Top Row */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                  assignment.targetType === 'all'
                    ? 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30'
                    : 'bg-violet-500/15 text-violet-300 border-violet-500/30'
                }`}
              >
                <UsersIcon className="w-3.5 h-3.5" />
                {assignment.targetType === 'all'
                  ? `All Students (${assignedStudents.length})`
                  : `Selected Students (${assignedStudents.length})`}
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
                <CalendarIcon className="w-3.5 h-3.5 text-slate-400" />
                Due {formatDisplayDate(assignment.dueDate)}
              </span>
            </div>

            <h3 className="text-lg font-semibold text-slate-100">{assignment.title}</h3>
            <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
              {assignment.description}
            </p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 shrink-0 self-start">
            <a
              href={assignment.driveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-700 bg-slate-800/60 text-xs font-medium text-slate-200 hover:bg-slate-800 transition-colors"
              title="Open Google Drive submission link"
            >
              <DriveIcon className="w-3.5 h-3.5 text-indigo-400" />
              <span className="hidden sm:inline">Drive</span>
              <ExternalLinkIcon className="w-3 h-3 text-slate-400" />
            </a>
            <button
              type="button"
              onClick={() => onEdit(assignment)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-700 bg-slate-800/60 text-xs font-medium text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <EditIcon className="w-3.5 h-3.5" />
              Edit
            </button>
            <button
              type="button"
              onClick={() => onDelete(assignment)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-rose-500/30 bg-rose-500/10 text-xs font-medium text-rose-300 hover:bg-rose-500/20 transition-colors cursor-pointer"
            >
              <TrashIcon className="w-3.5 h-3.5" />
              Delete
            </button>
          </div>
        </div>

        {/* Completion Progress Bar */}
        <div className="mt-5 pt-4 border-t border-slate-800">
          <ProgressBar
            completed={submittedCount}
            total={assignedStudents.length}
            label={`Class completion rate — ${submittedCount} of ${assignedStudents.length} students submitted`}
          />
        </div>
      </div>

      {/* Per-student submission roster */}
      <div className="border-t border-slate-800 bg-slate-950/50">
        <button
          type="button"
          onClick={() => setShowRoster((prev) => !prev)}
          className="w-full px-5 sm:px-6 py-3 flex items-center justify-between text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
        >
          <span>Student Submission Status ({assignedStudents.length})</span>
          <ChevronDownIcon
            className={`w-4 h-4 transition-transform ${showRoster ? 'rotate-180' : ''}`}
          />
        </button>

        {showRoster && (
          <div className="px-5 sm:px-6 pb-4">
            {assignedStudents.length === 0 ? (
              <p className="text-xs text-slate-500 py-2">No students assigned.</p>
            ) : (
              <div className="bg-slate-900 rounded-xl border border-slate-800 divide-y divide-slate-800">
                {assignedStudents.map((student) => {
                  const sub = assignment.submissions?.[student.id];
                  const isSubmitted = Boolean(sub?.submitted);
                  return (
                    <div
                      key={student.id}
                      className="px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-7 h-7 rounded-lg ${student.avatarColor} text-white text-[11px] font-semibold flex items-center justify-center shrink-0`}
                        >
                          {student.avatarInitials}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-slate-100 truncate">
                            {student.name}
                          </p>
                          <p className="text-xs text-slate-400 truncate">{student.program}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-3 pl-9 sm:pl-0">
                        {isSubmitted && sub?.submittedAt && (
                          <span className="text-xs text-slate-500">
                            {formatTimestamp(sub.submittedAt)}
                          </span>
                        )}
                        <StatusBadge submitted={isSubmitted} dueTone="danger" />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
