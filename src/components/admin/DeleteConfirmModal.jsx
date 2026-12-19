import Modal from '../common/Modal';
import { TrashIcon } from '../icons/Icons';

export default function DeleteConfirmModal({
  assignment,
  isOpen,
  onClose,
  onConfirm,
  isDeleting,
}) {
  if (!assignment) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={isDeleting ? () => {} : onClose}
      title="Delete Assignment"
      subtitle="This action cannot be undone."
      maxWidth="max-w-md"
    >
      <div className="space-y-4">
        <p className="text-sm text-slate-400 leading-relaxed">
          Are you sure you want to delete{' '}
          <span className="font-semibold text-slate-100">&ldquo;{assignment.title}&rdquo;</span>? All student submission records for this assignment will also be removed.
        </p>

        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 pt-2">
          <button
            type="button"
            disabled={isDeleting}
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-slate-700 text-sm font-medium text-slate-300 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isDeleting}
            onClick={() => onConfirm(assignment.id)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 text-white text-sm font-semibold hover:bg-rose-500 transition-colors disabled:opacity-60 cursor-pointer"
          >
            <TrashIcon className="w-4 h-4" />
            {isDeleting ? 'Deleting...' : 'Delete Assignment'}
          </button>
        </div>
      </div>
    </Modal>
  );
}
