import { useMemo, useState } from 'react';
import EmptyState from '../common/EmptyState';
import ProgressBar from '../common/ProgressBar';
import { SearchIcon } from '../icons/Icons';
import StudentAssignmentCard from './StudentAssignmentCard';
import SubmissionConfirmModal from './SubmissionConfirmModal';

export default function StudentDashboard({
  currentUser,
  assignments,
  usersById,
  onMarkSubmitted,
}) {
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'pending' | 'submitted'
  const [searchQuery, setSearchQuery] = useState('');
  const [pendingConfirmAssignment, setPendingConfirmAssignment] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Student only sees assignments assigned to them
  const myAssignments = useMemo(() => {
    return assignments.filter((a) => a.assignedTo.includes(currentUser.id));
  }, [assignments, currentUser.id]);

  const submittedCount = useMemo(() => {
    return myAssignments.filter((a) => a.submissions?.[currentUser.id]?.submitted).length;
  }, [myAssignments, currentUser.id]);

  const pendingCount = myAssignments.length - submittedCount;

  const filteredAssignments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return myAssignments.filter((a) => {
      const isSubmitted = Boolean(a.submissions?.[currentUser.id]?.submitted);
      if (statusFilter === 'pending' && isSubmitted) return false;
      if (statusFilter === 'submitted' && !isSubmitted) return false;

      if (!query) return true;
      const profName = usersById[a.createdBy]?.name?.toLowerCase() || '';
      return (
        a.title.toLowerCase().includes(query) ||
        a.description.toLowerCase().includes(query) ||
        profName.includes(query)
      );
    });
  }, [myAssignments, currentUser.id, statusFilter, searchQuery, usersById]);

  const handleConfirmSubmission = async (assignmentId) => {
    setIsSubmitting(true);
    try {
      await onMarkSubmitted(assignmentId);
      setPendingConfirmAssignment(null);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Greeting & Progress Card */}
      <section className="bg-slate-900 rounded-2xl border border-slate-800 p-5 sm:p-6 shadow-sm shadow-black/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
              Student Dashboard
            </p>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-100 mt-1">
              Welcome back, {currentUser.name.split(' ')[0]}
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Upload your work to the assignment Drive link, then confirm your submission below.
            </p>
          </div>

          <div className="w-full md:w-80 bg-slate-950/70 rounded-xl border border-slate-800 p-4">
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Overall Progress
              </span>
              <span className="text-sm font-bold text-slate-100">
                {submittedCount} of {myAssignments.length} submitted
              </span>
            </div>
            <ProgressBar
              completed={submittedCount}
              total={myAssignments.length}
              label={pendingCount === 0 && myAssignments.length > 0 ? 'All caught up!' : `${pendingCount} remaining`}
            />
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-900 border border-slate-800 self-start">
          {[
            { id: 'all', label: `All (${myAssignments.length})` },
            { id: 'pending', label: `Pending (${pendingCount})` },
            { id: 'submitted', label: `Submitted (${submittedCount})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                statusFilter === tab.id
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <SearchIcon className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search assignments or professor..."
            aria-label="Search assignments"
            className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
          />
        </div>
      </div>

      {/* Assignment List / Empty States */}
      {myAssignments.length === 0 ? (
        <EmptyState
          title="No assignments assigned yet"
          description="You don't have any assignments assigned to your account right now. Check back later when your professors publish new coursework."
        />
      ) : filteredAssignments.length === 0 ? (
        <EmptyState
          title="No matching assignments"
          description="Try clearing your search query or switching the status filter above."
          actionLabel="Clear Filters"
          onAction={() => {
            setStatusFilter('all');
            setSearchQuery('');
          }}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredAssignments.map((assignment) => (
            <StudentAssignmentCard
              key={assignment.id}
              assignment={assignment}
              professorName={usersById[assignment.createdBy]?.name}
              submission={assignment.submissions?.[currentUser.id]}
              onStartSubmission={setPendingConfirmAssignment}
            />
          ))}
        </div>
      )}

      {/* Step 2 Final Confirmation Modal */}
      <SubmissionConfirmModal
        assignment={pendingConfirmAssignment}
        isOpen={Boolean(pendingConfirmAssignment)}
        onClose={() => setPendingConfirmAssignment(null)}
        onConfirm={handleConfirmSubmission}
        isSubmitting={isSubmitting}
      />
    </div>
  );
}
