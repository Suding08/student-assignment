import Modal from '../common/Modal';
import { CheckCircleIcon, ExternalLinkIcon } from '../icons/Icons';

export default function SubmissionConfirmModal({
  assignment,
  isOpen,
  onClose,
  onConfirm,
  isSubmitting,
}) {
  if (!assignment) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={isSubmitting ? () => {} : onClose}
      title="Final Submission Confirmation"
      subtitle="Step 2 of 2 — Confirm your assignment upload"
      maxWidth="max-w-md"
    >
      <div className="space-y-4">
        <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 p-3.5 text-sm text-amber-200">
          <p className="font-medium text-amber-300">Please double-check before confirming:</p>
          <p className="text-amber-200/85 mt-1 text-xs leading-relaxed">
            Once marked as <span className="font-semibold text-amber-100">Submitted</span>, your professor will see your submission status immediately. Ensure your files have finished uploading to Google Drive.
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Assignment
          </p>
          <p className="text-sm font-semibold text-slate-100">{assignment.title}</p>
          <a
            href={assignment.driveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-400 hover:text-indigo-300 hover:underline"
          >
            <ExternalLinkIcon className="w-3.5 h-3.5" />
            Verify uploaded file in Google Drive
          </a>
        </div>

        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 pt-2">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-slate-700 text-sm font-medium text-slate-300 hover:bg-slate-800 transition-colors disabled:opacity-50 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => onConfirm(assignment.id)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-500 transition-colors disabled:opacity-60 cursor-pointer"
          >
            <CheckCircleIcon className="w-4 h-4" />
            {isSubmitting ? 'Saving...' : 'Confirm Submission'}
          </button>
        </div>
      </div>
    </Modal>
  );
}
