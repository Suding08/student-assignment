import { useState } from 'react';
import { GraduationCapIcon, ShieldIcon } from '../icons/Icons';

export default function LoginView({ users, onSelectUser }) {
  const [roleFilter, setRoleFilter] = useState('all'); // 'all' | 'student' | 'admin'

  const admins = users.filter((u) => u.role === 'admin');
  const students = users.filter((u) => u.role === 'student');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950/70 flex flex-col justify-center py-10 px-4 sm:px-6">
      <div className="max-w-3xl w-full mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-950/80 border border-indigo-400/30 mb-4">
            <GraduationCapIcon className="w-7 h-7" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-100 tracking-tight">
            Assignment Portal
          </h1>
          <p className="text-sm sm:text-base text-slate-400 mt-1.5 max-w-lg mx-auto">
            In this portal teachers can assign assignments to students and students can submit their assignments.
          </p>

          {/* Role Filter Pills */}
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-900 border border-slate-800 shadow-xs mt-5">
            {[
              { id: 'all', label: `All Accounts (${users.length})` },
              { id: 'student', label: `Students (${students.length})` },
              { id: 'admin', label: `Admins / Professors (${admins.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setRoleFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${roleFilter === tab.id
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {(roleFilter === 'all' || roleFilter === 'admin') && (
            <section>
              <div className="flex items-center gap-2 mb-3">
                <ShieldIcon className="w-4 h-4 text-indigo-400" />
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Admins / Professors
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {admins.map((user) => (
                  <button
                    key={user.id}
                    type="button"
                    onClick={() => onSelectUser(user.id)}
                    className="group bg-slate-900/90 rounded-2xl border border-slate-800 p-4 text-left hover:border-indigo-500/60 hover:bg-slate-900 hover:shadow-lg hover:shadow-indigo-950/30 transition-all flex items-center gap-3.5 cursor-pointer"
                  >
                    <div
                      className={`w-11 h-11 rounded-xl ${user.avatarColor} text-white font-semibold flex items-center justify-center shrink-0`}
                    >
                      {user.avatarInitials}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-semibold text-slate-100 truncate group-hover:text-indigo-300 transition-colors">
                          {user.name}
                        </p>
                        <span className="shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                          Admin
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 truncate mt-0.5">{user.department}</p>
                      <p className="text-xs text-slate-500 truncate">{user.email}</p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {(roleFilter === 'all' || roleFilter === 'student') && (
            <section>
              <div className="flex items-center gap-2 mb-3">
                <GraduationCapIcon className="w-4 h-4 text-sky-400" />
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Students
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {students.map((user) => (
                  <button
                    key={user.id}
                    type="button"
                    onClick={() => onSelectUser(user.id)}
                    className="group bg-slate-900/90 rounded-2xl border border-slate-800 p-4 text-left hover:border-sky-500/60 hover:bg-slate-900 hover:shadow-lg hover:shadow-sky-950/30 transition-all flex items-center gap-3 cursor-pointer"
                  >
                    <div
                      className={`w-10 h-10 rounded-xl ${user.avatarColor} text-white text-sm font-semibold flex items-center justify-center shrink-0`}
                    >
                      {user.avatarInitials}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-slate-100 text-sm truncate group-hover:text-sky-300 transition-colors">
                        {user.name}
                      </p>
                      <p className="text-xs text-slate-400 truncate">{user.program}</p>
                      <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
