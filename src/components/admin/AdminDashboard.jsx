import { useMemo, useState } from 'react';
import EmptyState from '../common/EmptyState';
import { PlusIcon, SearchIcon } from '../icons/Icons';
import AdminAssignmentCard from './AdminAssignmentCard';
import AssignmentFormModal from './AssignmentFormModal';
import DeleteConfirmModal from './DeleteConfirmModal';

export default function AdminDashboard({
  currentUser,
  assignments,
  users,
  usersById,
  onCreateAssignment,
  onUpdateAssignment,
  onDeleteAssignment,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingAssignment, setEditingAssignment] = useState(null);
  const [deletingAssignment, setDeletingAssignment] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const students = useMemo(
    () => users.filter((u) => u.role === 'student'),
    [users]
  );

  // Admins see ONLY assignments they created
  const myAssignments = useMemo(() => {
    return assignments.filter((a) => a.createdBy === currentUser.id);
  }, [assignments, currentUser.id]);

  const stats = useMemo(() => {
    let totalExpected = 0;
    let totalSubmitted = 0;
    for (const asg of myAssignments) {
      totalExpected += asg.assignedTo.length;
      for (const sid of asg.assignedTo) {
        if (asg.submissions?.[sid]?.submitted) {
          totalSubmitted += 1;
        }
      }
    }
    const completionPct =
      totalExpected === 0 ? 0 : Math.round((totalSubmitted / totalExpected) * 100);
    return {
      totalAssignments: myAssignments.length,
      totalSubmitted,
      totalExpected,
      completionPct,
    };
  }, [myAssignments]);

  const filteredAssignments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return myAssignments;
    return myAssignments.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q)
    );
  }, [myAssignments, searchQuery]);

  const openCreateModal = () => {
    setEditingAssignment(null);
    setIsFormOpen(true);
  };

  const openEditModal = (assignment) => {
    setEditingAssignment(assignment);
    setIsFormOpen(true);
  };

  const handleFormSubmit = async (formData) => {
    if (editingAssignment) {
      await onUpdateAssignment(editingAssignment.id, formData);
    } else {
      await onCreateAssignment(formData);
    }
  };

  const handleConfirmDelete = async (assignmentId) => {
    setIsDeleting(true);
    try {
      await onDeleteAssignment(assignmentId);
      setDeletingAssignment(null);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Summary Stats */}
      <section className="bg-slate-900 rounded-2xl border border-slate-800 p-5 sm:p-6 shadow-sm shadow-black/30">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
              Admin / Professor Dashboard
            </p>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-100 mt-1">
              {currentUser.name}
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Manage the assignments you created and monitor student completion rates.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
              <div className="bg-slate-950/70 rounded-xl border border-slate-800 px-3.5 py-2.5 text-center">
                <p className="text-lg font-bold text-slate-100 tabular-nums">
                  {stats.totalAssignments}
                </p>
                <p className="text-[11px] font-medium text-slate-400">Created</p>
              </div>
              <div className="bg-slate-950/70 rounded-xl border border-slate-800 px-3.5 py-2.5 text-center">
                <p className="text-lg font-bold text-slate-100 tabular-nums">
                  {stats.totalSubmitted}/{stats.totalExpected}
                </p>
                <p className="text-[11px] font-medium text-slate-400">Submissions</p>
              </div>
              <div className="bg-slate-950/70 rounded-xl border border-slate-800 px-3.5 py-2.5 text-center">
                <p className="text-lg font-bold text-indigo-400 tabular-nums">
                  {stats.completionPct}%
                </p>
                <p className="text-[11px] font-medium text-slate-400">Avg Rate</p>
              </div>
            </div>

            <button
              type="button"
              onClick={openCreateModal}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-500 transition-colors shadow-xs shadow-indigo-950/60 cursor-pointer shrink-0"
            >
              <PlusIcon className="w-4 h-4" />
              Create Assignment
            </button>
          </div>
        </div>
      </section>

      {/* Search bar */}
      {myAssignments.length > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-slate-300">
            Your Assignments ({filteredAssignments.length})
          </h2>
          <div className="relative w-full sm:w-72">
            <SearchIcon className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search your assignments..."
              aria-label="Search your assignments"
              className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
            />
          </div>
        </div>
      )}

      {/* Assignments List / Empty State */}
      {myAssignments.length === 0 ? (
        <EmptyState
          title="No assignments created yet"
          description="Create your first assignment with a Google Drive submission link and assign it to all students or a selected group."
          actionLabel="+ Create Assignment"
          onAction={openCreateModal}
        />
      ) : filteredAssignments.length === 0 ? (
        <EmptyState
          title="No matching assignments"
          description="No assignments matched your search query."
          actionLabel="Clear Search"
          onAction={() => setSearchQuery('')}
        />
      ) : (
        <div className="space-y-4">
          {filteredAssignments.map((assignment) => (
            <AdminAssignmentCard
              key={assignment.id}
              assignment={assignment}
              usersById={usersById}
              onEdit={openEditModal}
              onDelete={setDeletingAssignment}
            />
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      {isFormOpen && (
        <AssignmentFormModal
          key={editingAssignment?.id ?? 'new'}
          isOpen={isFormOpen}
          onClose={() => {
            setIsFormOpen(false);
            setEditingAssignment(null);
          }}
          onSubmit={handleFormSubmit}
          students={students}
          editingAssignment={editingAssignment}
        />
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        assignment={deletingAssignment}
        isOpen={Boolean(deletingAssignment)}
        onClose={() => setDeletingAssignment(null)}
        onConfirm={handleConfirmDelete}
        isDeleting={isDeleting}
      />
    </div>
  );
}
