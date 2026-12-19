import { useEffect, useRef, useState } from 'react';
import {
  ChevronDownIcon,
  GraduationCapIcon,
  LogOutIcon,
  RefreshIcon,
  ShieldIcon,
} from '../icons/Icons';

export default function Navbar({
  currentUser,
  users,
  onSwitchUser,
  onLogout,
  onResetDemoData,
  isResetting,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const admins = users.filter((u) => u.role === 'admin');
  const students = users.filter((u) => u.role === 'student');

  return (
    <header className="sticky top-0 z-30 bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-indigo-950/60">
            <GraduationCapIcon className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-100 tracking-tight truncate">Assignment Portal</span>
              <span
                className={`hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${currentUser.role === 'admin'
                    ? 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/30'
                    : 'bg-sky-500/15 text-sky-300 border border-sky-500/30'
                  }`}
              >
                {currentUser.role === 'admin' ? (
                  <>
                    <ShieldIcon className="w-3 h-3" />
                    Admin / Professor
                  </>
                ) : (
                  <>
                    <GraduationCapIcon className="w-3 h-3" />
                    Student
                  </>
                )}
              </span>
            </div>
            <p className="text-xs text-slate-400 truncate hidden sm:block">
              {currentUser.role === 'admin' ? currentUser.department : currentUser.program}
            </p>
          </div>
        </div>

        {/* User Switcher & Actions */}
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl border border-slate-700/80 bg-slate-800/60 hover:border-slate-600 hover:bg-slate-800 transition-colors cursor-pointer"
            aria-expanded={menuOpen}
            aria-haspopup="true"
          >
            <span
              className={`w-8 h-8 rounded-lg ${currentUser.avatarColor} text-white text-xs font-semibold flex items-center justify-center shrink-0`}
            >
              {currentUser.avatarInitials}
            </span>
            <div className="text-left hidden md:block">
              <p className="text-sm font-semibold text-slate-100 leading-tight">{currentUser.name}</p>
              <p className="text-[11px] text-slate-400 leading-tight">Switch role / user</p>
            </div>
            <ChevronDownIcon
              className={`w-4 h-4 text-slate-400 transition-transform ${menuOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-slate-900 rounded-2xl shadow-2xl shadow-black/70 border border-slate-800 py-2 z-40">
              <div className="px-3.5 py-2 border-b border-slate-800">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Signed in as
                </p>
                <p className="text-sm font-semibold text-slate-100 mt-0.5">{currentUser.name}</p>
                <p className="text-xs text-slate-400">{currentUser.email}</p>
              </div>

              <div className="max-h-72 overflow-y-auto py-1.5">
                <p className="px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Admins (Professors)
                </p>
                {admins.map((user) => {
                  const active = user.id === currentUser.id;
                  return (
                    <button
                      key={user.id}
                      type="button"
                      onClick={() => {
                        onSwitchUser(user.id);
                        setMenuOpen(false);
                      }}
                      className={`w-full px-3.5 py-2 flex items-center gap-2.5 text-left transition-colors cursor-pointer ${active ? 'bg-indigo-500/15' : 'hover:bg-slate-800/80'
                        }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg ${user.avatarColor} text-white text-xs font-semibold flex items-center justify-center shrink-0`}
                      >
                        {user.avatarInitials}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-slate-100 truncate">{user.name}</p>
                        <p className="text-xs text-slate-400 truncate">{user.department}</p>
                      </div>
                      {active && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                          Active
                        </span>
                      )}
                    </button>
                  );
                })}

                <p className="px-3.5 pt-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Students
                </p>
                {students.map((user) => {
                  const active = user.id === currentUser.id;
                  return (
                    <button
                      key={user.id}
                      type="button"
                      onClick={() => {
                        onSwitchUser(user.id);
                        setMenuOpen(false);
                      }}
                      className={`w-full px-3.5 py-2 flex items-center gap-2.5 text-left transition-colors cursor-pointer ${active ? 'bg-sky-500/15' : 'hover:bg-slate-800/80'
                        }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg ${user.avatarColor} text-white text-xs font-semibold flex items-center justify-center shrink-0`}
                      >
                        {user.avatarInitials}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-slate-100 truncate">{user.name}</p>
                        <p className="text-xs text-slate-400 truncate">{user.program}</p>
                      </div>
                      {active && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30">
                          Active
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-slate-800 mt-1 pt-1.5 px-2 space-y-1">
                <button
                  type="button"
                  disabled={isResetting}
                  onClick={() => {
                    onResetDemoData();
                    setMenuOpen(false);
                  }}
                  className="w-full px-2.5 py-2 rounded-lg text-left text-xs font-medium text-slate-300 hover:bg-slate-800 flex items-center gap-2 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <RefreshIcon className={`w-3.5 h-3.5 ${isResetting ? 'animate-spin' : ''}`} />
                  Reset Demo Data
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onLogout();
                  }}
                  className="w-full px-2.5 py-2 rounded-lg text-left text-xs font-medium text-rose-400 hover:bg-rose-500/10 flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <LogOutIcon className="w-3.5 h-3.5" />
                  Sign out to Login Screen
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
