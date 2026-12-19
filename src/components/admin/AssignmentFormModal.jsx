import { useState } from 'react';
import Modal from '../common/Modal';
import { isValidUrl } from '../../utils/dateUtils';

const getInitialFormState = (assignment, students) => {
  if (assignment) {
    return {
      title: assignment.title || '',
      description: assignment.description || '',
      dueDate: assignment.dueDate || '',
      driveLink: assignment.driveLink || '',
      targetType: assignment.targetType || 'all',
      assignedTo:
        assignment.targetType === 'selected'
          ? [...(assignment.assignedTo || [])]
          : students.map((s) => s.id),
    };
  }
  return {
    title: '',
    description: '',
    dueDate: '',
    driveLink: '',
    targetType: 'all',
    assignedTo: students.map((s) => s.id),
  };
};

export default function AssignmentFormModal({
  isOpen,
  onClose,
  onSubmit,
  students,
  editingAssignment,
}) {
  const [form, setForm] = useState(() => getInitialFormState(editingAssignment, students));
  const [errors, setErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.title.trim()) nextErrors.title = 'Title is required.';
    if (!form.description.trim()) nextErrors.description = 'Description is required.';
    if (!form.dueDate) nextErrors.dueDate = 'Due date is required.';
    if (!form.driveLink.trim()) {
      nextErrors.driveLink = 'Google Drive link is required.';
    } else if (!isValidUrl(form.driveLink)) {
      nextErrors.driveLink = 'Enter a valid URL starting with http:// or https://';
    }
    if (form.targetType === 'selected' && form.assignedTo.length === 0) {
      nextErrors.assignedTo = 'Select at least one student.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const toggleStudent = (studentId) => {
    setForm((prev) => {
      const exists = prev.assignedTo.includes(studentId);
      const nextAssigned = exists
        ? prev.assignedTo.filter((id) => id !== studentId)
        : [...prev.assignedTo, studentId];
      return { ...prev, assignedTo: nextAssigned };
    });
    if (errors.assignedTo) {
      setErrors((prev) => ({ ...prev, assignedTo: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSaving(true);
    try {
      await onSubmit(form);
      onClose();
    } catch (err) {
      setErrors({ form: err.message || 'Unable to save assignment.' });
    } finally {
      setIsSaving(false);
    }
  };

  const isEditMode = Boolean(editingAssignment);

  return (
    <Modal
      isOpen={isOpen}
      onClose={isSaving ? () => {} : onClose}
      title={isEditMode ? 'Edit Assignment' : 'Create Assignment'}
      subtitle={
        isEditMode
          ? 'Update assignment details, Drive link, or assigned students.'
          : 'Publish a new assignment with an external Drive submission link.'
      }
      maxWidth="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {errors.form && (
          <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-xs font-medium text-rose-300">
            {errors.form}
          </div>
        )}

        <div>
          <label htmlFor="asg-title" className="block text-xs font-semibold text-slate-300 mb-1.5">
            Assignment Title <span className="text-rose-400">*</span>
          </label>
          <input
            id="asg-title"
            type="text"
            value={form.title}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, title: e.target.value }));
              if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
            }}
            placeholder="e.g., Distributed Systems: Raft Lab"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
          />
          {errors.title && <p className="text-xs text-rose-400 mt-1">{errors.title}</p>}
        </div>

        <div>
          <label htmlFor="asg-desc" className="block text-xs font-semibold text-slate-300 mb-1.5">
            Description & Instructions <span className="text-rose-400">*</span>
          </label>
          <textarea
            id="asg-desc"
            rows={3}
            value={form.description}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, description: e.target.value }));
              if (errors.description) setErrors((prev) => ({ ...prev, description: undefined }));
            }}
            placeholder="Describe deliverables, file naming convention, and grading notes..."
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 resize-y"
          />
          {errors.description && <p className="text-xs text-rose-400 mt-1">{errors.description}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="asg-due" className="block text-xs font-semibold text-slate-300 mb-1.5">
              Due Date <span className="text-rose-400">*</span>
            </label>
            <input
              id="asg-due"
              type="date"
              value={form.dueDate}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, dueDate: e.target.value }));
                if (errors.dueDate) setErrors((prev) => ({ ...prev, dueDate: undefined }));
              }}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
            />
            {errors.dueDate && <p className="text-xs text-rose-400 mt-1">{errors.dueDate}</p>}
          </div>

          <div>
            <label htmlFor="asg-drive" className="block text-xs font-semibold text-slate-300 mb-1.5">
              Google Drive Submission Link <span className="text-rose-400">*</span>
            </label>
            <input
              id="asg-drive"
              type="url"
              value={form.driveLink}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, driveLink: e.target.value }));
                if (errors.driveLink) setErrors((prev) => ({ ...prev, driveLink: undefined }));
              }}
              placeholder="https://drive.google.com/drive/folders/..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
            />
            {errors.driveLink && <p className="text-xs text-rose-400 mt-1">{errors.driveLink}</p>}
          </div>
        </div>

        {/* Assignment Audience */}
        <div>
          <span className="block text-xs font-semibold text-slate-300 mb-2">
            Assign To
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <label
              className={`flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer transition-colors ${
                form.targetType === 'all'
                  ? 'border-indigo-500 bg-indigo-500/15'
                  : 'border-slate-700 bg-slate-950/60 hover:bg-slate-800/60'
              }`}
            >
              <input
                type="radio"
                name="targetType"
                value="all"
                checked={form.targetType === 'all'}
                onChange={() =>
                  setForm((prev) => ({
                    ...prev,
                    targetType: 'all',
                    assignedTo: students.map((s) => s.id),
                  }))
                }
                className="mt-0.5 accent-indigo-500"
              />
              <div>
                <p className="text-sm font-semibold text-slate-100">All Students</p>
                <p className="text-xs text-slate-400">Assign to all {students.length} students</p>
              </div>
            </label>

            <label
              className={`flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer transition-colors ${
                form.targetType === 'selected'
                  ? 'border-indigo-500 bg-indigo-500/15'
                  : 'border-slate-700 bg-slate-950/60 hover:bg-slate-800/60'
              }`}
            >
              <input
                type="radio"
                name="targetType"
                value="selected"
                checked={form.targetType === 'selected'}
                onChange={() =>
                  setForm((prev) => ({
                    ...prev,
                    targetType: 'selected',
                  }))
                }
                className="mt-0.5 accent-indigo-500"
              />
              <div>
                <p className="text-sm font-semibold text-slate-100">Selected Students</p>
                <p className="text-xs text-slate-400">Pick specific students</p>
              </div>
            </label>
          </div>

          {form.targetType === 'selected' && (
            <div className="mt-3 rounded-xl border border-slate-800 bg-slate-950/70 p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-slate-400">
                  {form.assignedTo.length} of {students.length} selected
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({ ...prev, assignedTo: students.map((s) => s.id) }))
                    }
                    className="text-xs font-medium text-indigo-400 hover:underline cursor-pointer"
                  >
                    Select all
                  </button>
                  <span className="text-slate-600">•</span>
                  <button
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, assignedTo: [] }))}
                    className="text-xs font-medium text-slate-400 hover:underline cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {students.map((student) => {
                  const checked = form.assignedTo.includes(student.id);
                  return (
                    <label
                      key={student.id}
                      className={`flex items-center gap-2.5 p-2 rounded-lg border text-left cursor-pointer transition-colors ${
                        checked
                          ? 'bg-slate-900 border-indigo-500/60'
                          : 'bg-slate-900/50 border-slate-800 hover:bg-slate-900'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleStudent(student.id)}
                        className="accent-indigo-500 rounded"
                      />
                      <span
                        className={`w-6 h-6 rounded-md ${student.avatarColor} text-white text-[10px] font-semibold flex items-center justify-center shrink-0`}
                      >
                        {student.avatarInitials}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-100 truncate">
                          {student.name}
                        </p>
                        <p className="text-[11px] text-slate-400 truncate">{student.program}</p>
                      </div>
                    </label>
                  );
                })}
              </div>
              {errors.assignedTo && (
                <p className="text-xs text-rose-400 mt-2">{errors.assignedTo}</p>
              )}
            </div>
          )}
        </div>

        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 pt-3 border-t border-slate-800">
          <button
            type="button"
            disabled={isSaving}
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-slate-700 text-sm font-medium text-slate-300 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSaving}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-500 transition-colors disabled:opacity-60 cursor-pointer"
          >
            {isSaving
              ? 'Saving...'
              : isEditMode
                ? 'Save Changes'
                : 'Publish Assignment'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
