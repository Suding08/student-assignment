
import { useCallback, useEffect, useMemo, useState } from 'react';
import AdminDashboard from './components/admin/AdminDashboard';
import LoginView from './components/auth/LoginView';
import ErrorBanner from './components/common/ErrorBanner';
import LoadingSkeleton from './components/common/LoadingSkeleton';
import { CheckCircleIcon } from './components/icons/Icons';
import Navbar from './components/layout/Navbar';
import StudentDashboard from './components/student/StudentDashboard';
import {
    createAssignment,
    deleteAssignment,
    fetchAssignments,
    getSavedUserId,
    getSeededUsers,
    markAssignmentSubmitted,
    resetDemoData,
    saveCurrentUserId,
    updateAssignment,
} from './services/mockApi';

export function App() {
    const users = useMemo(() => getSeededUsers(), []);
    const usersById = useMemo(
        () => Object.fromEntries(users.map((u) => [u.id, u])),
        [users]
    );

    const [currentUserId, setCurrentUserId] = useState(() => {
        const saved = getSavedUserId();
        return saved && users.some((u) => u.id === saved) ? saved : null;
    });

    const [assignments, setAssignments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isResetting, setIsResetting] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const currentUser = currentUserId ? usersById[currentUserId] || null : null;

    const showToast = useCallback((msg) => {
        setToastMessage(msg);
    }, []);

    useEffect(() => {
        if (!toastMessage) return undefined;
        const timer = setTimeout(() => setToastMessage(''), 3200);
        return () => clearTimeout(timer);
    }, [toastMessage]);

    const loadAssignments = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await fetchAssignments();
            setAssignments(data);
        } catch (err) {
            setError(err.message || 'Failed to load assignments.');
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        let ignore = false;
        fetchAssignments()
            .then((data) => {
                if (!ignore) {
                    setAssignments(data);
                }
            })
            .catch((err) => {
                if (!ignore) {
                    setError(err.message || 'Failed to load assignments.');
                }
            })
            .finally(() => {
                if (!ignore) {
                    setIsLoading(false);
                }
            });
        return () => {
            ignore = true;
        };
    }, []);

    const handleSelectUser = (userId) => {
        setCurrentUserId(userId);
        saveCurrentUserId(userId);
    };

    const handleLogout = () => {
        setCurrentUserId(null);
        saveCurrentUserId(null);
    };

    const handleResetDemoData = async () => {
        setIsResetting(true);
        setError(null);
        try {
            const fresh = await resetDemoData();
            setAssignments(fresh);
            showToast('Demo data restored to defaults.');
        } catch (err) {
            setError(err.message || 'Could not reset demo data.');
        } finally {
            setIsResetting(false);
        }
    };

    const handleMarkSubmitted = async (assignmentId) => {
        if (!currentUser) return;
        setError(null);
        try {
            const updated = await markAssignmentSubmitted(assignmentId, currentUser.id);
            setAssignments((prev) =>
                prev.map((a) => (a.id === updated.id ? updated : a))
            );
            showToast('Assignment marked as Submitted.');
        } catch (err) {
            setError(err.message || 'Unable to submit assignment.');
            throw err;
        }
    };

    const handleCreateAssignment = async (formData) => {
        if (!currentUser) return;
        setError(null);
        const created = await createAssignment(formData, currentUser.id);
        setAssignments((prev) => [created, ...prev]);
        showToast('Assignment published.');
    };

    const handleUpdateAssignment = async (assignmentId, formData) => {
        if (!currentUser) return;
        setError(null);
        const updated = await updateAssignment(assignmentId, formData, currentUser.id);
        setAssignments((prev) =>
            prev.map((a) => (a.id === updated.id ? updated : a))
        );
        showToast('Assignment updated.');
    };

    const handleDeleteAssignment = async (assignmentId) => {
        if (!currentUser) return;
        setError(null);
        try {
            await deleteAssignment(assignmentId, currentUser.id);
            setAssignments((prev) => prev.filter((a) => a.id !== assignmentId));
            showToast('Assignment deleted.');
        } catch (err) {
            setError(err.message || 'Unable to delete assignment.');
            throw err;
        }
    };

    if (!currentUser) {
        return <LoginView users={users} onSelectUser={handleSelectUser} />;
    }

    return (
        <div className="min-h-screen bg-slate-950 flex flex-col">
            <Navbar
                currentUser={currentUser}
                users={users}
                onSwitchUser={handleSelectUser}
                onLogout={handleLogout}
                onResetDemoData={handleResetDemoData}
                isResetting={isResetting}
            />

            <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
                <ErrorBanner
                    message={error}
                    onRetry={loadAssignments}
                    onReset={handleResetDemoData}
                />

                {isLoading ? (
                    <LoadingSkeleton count={4} />
                ) : currentUser.role === 'admin' ? (
                    <AdminDashboard
                        currentUser={currentUser}
                        assignments={assignments}
                        users={users}
                        usersById={usersById}
                        onCreateAssignment={handleCreateAssignment}
                        onUpdateAssignment={handleUpdateAssignment}
                        onDeleteAssignment={handleDeleteAssignment}
                    />
                ) : (
                    <StudentDashboard
                        currentUser={currentUser}
                        assignments={assignments}
                        usersById={usersById}
                        onMarkSubmitted={handleMarkSubmitted}
                    />
                )}
            </main>

            {/* Toast feedback */}
            {toastMessage && (
                <div
                    role="status"
                    className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-slate-100 text-sm font-medium shadow-2xl shadow-black/60"
                >
                    <CheckCircleIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{toastMessage}</span>
                </div>
            )}
        </div>
    );
}

export default App;