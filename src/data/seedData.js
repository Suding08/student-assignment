export const SEED_USERS = [
  // 2 Admins (Professors)
  {
    id: 'admin-1',
    name: 'Dr. Subhankar Ghosh',
    email: 'subhankarg@gmail.com',
    role: 'admin',
    department: 'Computer Science',
    avatarInitials: 'SG',
    avatarColor: 'bg-indigo-600',
  },
  {
    id: 'admin-2',
    name: 'Prof. Amartya Ghosh',
    email: 'amartyag0@gmail.com',
    role: 'admin',
    department: 'AI & ML',
    avatarInitials: 'AG',
    avatarColor: 'bg-emerald-600',
  },

  // 5 Students
  {
    id: 'student-1',
    name: 'Sumit Malakar',
    email: 'sumitmalakar@gmail.com',
    role: 'student',
    program: 'B.Tech CS • Sem 6',
    avatarInitials: 'SM',
    avatarColor: 'bg-blue-600',
  },
  {
    id: 'student-2',
    name: 'Sneha Das',
    email: 'snehadas@gmail.com',
    role: 'student',
    program: 'B.Tech CS • Sem 6',
    avatarInitials: 'SD',
    avatarColor: 'bg-violet-600',
  },
  {
    id: 'student-3',
    name: 'Ankan Laha',
    email: 'ankanlaha@gmail.com',
    role: 'student',
    program: 'B.Tech CS • Sem 6',
    avatarInitials: 'AL',
    avatarColor: 'bg-amber-600',
  },
  {
    id: 'student-4',
    name: 'Rahul Gupta',
    email: 'rahulg@gmail.com',
    role: 'student',
    program: 'B.Tech AI & ML • Sem 6',
    avatarInitials: 'RG',
    avatarColor: 'bg-rose-600',
  },
  {
    id: 'student-5',
    name: 'Suman Sen',
    email: 'sumansen@gmail.com',
    role: 'student',
    program: 'B.Tech AI & ML • Sem 6',
    avatarInitials: 'SS',
    avatarColor: 'bg-teal-600',
  },
];

export const SEED_ASSIGNMENTS = [
  {
    id: 'asg-101',
    title: 'Distributed Systems: Raft Consensus Lab',
    description:
      'Implement leader election and log replication in Go or Python. Upload your source zip and architecture report PDF to the shared Drive folder.',
    dueDate: '2026-12-24',
    driveLink: 'https://drive.google.com/drive/folders/1RaftConsensusLabDemo',
    createdBy: 'admin-1',
    targetType: 'all', // 'all' | 'selected'
    assignedTo: ['student-1', 'student-2', 'student-3', 'student-4', 'student-5'],
    createdAt: '2026-12-10T09:00:00.000Z',
    submissions: {
      'student-1': { submitted: true, submittedAt: '2026-12-16T14:20:00.000Z' },
      'student-2': { submitted: true, submittedAt: '2026-12-17T10:05:00.000Z' },
      'student-4': { submitted: true, submittedAt: '2026-12-18T08:45:00.000Z' },
    },
  },
  {
    id: 'asg-102',
    title: 'Compiler Design: Lexical Analyzer',
    description:
      'Build a DFA-based tokenizer supporting arithmetic expressions, identifiers, and error recovery. Submit your test suite output and code link.',
    dueDate: '2026-12-21',
    driveLink: 'https://drive.google.com/drive/folders/1CompilerLexerDemo',
    createdBy: 'admin-1',
    targetType: 'all',
    assignedTo: ['student-1', 'student-2', 'student-3', 'student-4', 'student-5'],
    createdAt: '2026-12-08T11:30:00.000Z',
    submissions: {
      'student-1': { submitted: true, submittedAt: '2026-12-15T18:10:00.000Z' },
      'student-3': { submitted: true, submittedAt: '2026-12-16T09:30:00.000Z' },
    },
  },
  {
    id: 'asg-103',
    title: 'Advanced Algorithms: Dynamic Programming Problem Set',
    description:
      'Solve problems 1–6 covering bitmask DP, tree DP, and convex hull optimization. Export solutions as a single PDF named with your student ID.',
    dueDate: '2026-12-15',
    driveLink: 'https://drive.google.com/drive/folders/1AlgorithmsDPSetDemo',
    createdBy: 'admin-1',
    targetType: 'all',
    assignedTo: ['student-1', 'student-2', 'student-3', 'student-4', 'student-5'],
    createdAt: '2026-12-01T08:00:00.000Z',
    submissions: {
      'student-1': { submitted: true, submittedAt: '2026-12-14T21:15:00.000Z' },
      'student-2': { submitted: true, submittedAt: '2026-12-14T19:40:00.000Z' },
      'student-3': { submitted: true, submittedAt: '2026-12-15T11:00:00.000Z' },
      'student-4': { submitted: true, submittedAt: '2026-12-13T16:50:00.000Z' },
      'student-5': { submitted: true, submittedAt: '2026-12-15T17:55:00.000Z' },
    },
  },
  {
    id: 'asg-104',
    title: 'Honors Seminar: Zero-Knowledge Proofs Critique',
    description:
      'Write a 1,500-word critical review comparing zk-SNARKs and zk-STARKs. Assigned specifically to Honors track students.',
    dueDate: '2026-12-28',
    driveLink: 'https://drive.google.com/drive/folders/1HonorsZKPReviewDemo',
    createdBy: 'admin-1',
    targetType: 'selected',
    assignedTo: ['student-1', 'student-2', 'student-4'],
    createdAt: '2026-12-12T15:00:00.000Z',
    submissions: {
      'student-2': { submitted: true, submittedAt: '2026-12-17T22:10:00.000Z' },
    },
  },
  {
    id: 'asg-201',
    title: 'Database Internals: B+ Tree Index Implementation',
    description:
      'Implement page splitting, merging, and range scans for an in-memory B+ Tree. Upload benchmark charts and code archive to Drive.',
    dueDate: '2026-12-22',
    driveLink: 'https://drive.google.com/drive/folders/2BPlusTreeIndexDemo',
    createdBy: 'admin-2',
    targetType: 'all',
    assignedTo: ['student-1', 'student-2', 'student-3', 'student-4', 'student-5'],
    createdAt: '2026-12-09T10:15:00.000Z',
    submissions: {
      'student-2': { submitted: true, submittedAt: '2026-12-16T12:00:00.000Z' },
      'student-4': { submitted: true, submittedAt: '2026-12-17T15:35:00.000Z' },
      'student-5': { submitted: true, submittedAt: '2026-12-18T09:20:00.000Z' },
    },
  },
  {
    id: 'asg-202',
    title: 'Stream Processing Pipeline Case Study',
    description:
      'Design a fault-tolerant Kafka + Flink telemetry pipeline handling late-arriving events. Upload system diagram and SQL window queries.',
    dueDate: '2026-12-30',
    driveLink: 'https://drive.google.com/drive/folders/2StreamProcessingDemo',
    createdBy: 'admin-2',
    targetType: 'selected',
    assignedTo: ['student-3', 'student-4', 'student-5'],
    createdAt: '2026-12-14T13:45:00.000Z',
    submissions: {
      'student-5': { submitted: true, submittedAt: '2026-12-18T11:10:00.000Z' },
    },
  },
];

