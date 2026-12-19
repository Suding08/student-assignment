import { SEED_ASSIGNMENTS, SEED_USERS } from '../data/seedData';

const ASSIGNMENTS_KEY = 'joineazy_assignments_v1';
const CURRENT_USER_KEY = 'joineazy_current_user_v1';

const delay = (ms = 220) => new Promise((resolve) => setTimeout(resolve, ms));

function safeReadStorage(key) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return { exists: false, data: null };
    return { exists: true, data: JSON.parse(raw) };
  } catch (err) {
    throw new Error(`Failed to read from local storage (${err.message}).`, { cause: err });
  }
}

function safeWriteStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    throw new Error(`Failed to save changes to local storage (${err.message}).`, { cause: err });
  }
}

export function getSeededUsers() {
  return SEED_USERS;
}

export function getSavedUserId() {
  try {
    return window.localStorage.getItem(CURRENT_USER_KEY);
  } catch {
    return null;
  }
}

export function saveCurrentUserId(userId) {
  try {
    if (userId) {
      window.localStorage.setItem(CURRENT_USER_KEY, userId);
    } else {
      window.localStorage.removeItem(CURRENT_USER_KEY);
    }
  } catch {
    // Non-fatal if user preference can't be persisted
  }
}

export async function fetchAssignments({ simulateError = false } = {}) {
  await delay(260);
  if (simulateError) {
    throw new Error('Unable to load assignments right now. Please try again.');
  }

  const stored = safeReadStorage(ASSIGNMENTS_KEY);
  if (!stored.exists) {
    safeWriteStorage(ASSIGNMENTS_KEY, SEED_ASSIGNMENTS);
    return structuredClone(SEED_ASSIGNMENTS);
  }

  if (!Array.isArray(stored.data)) {
    throw new Error('Stored assignment data appears corrupted. Reset demo data to recover.');
  }

  return stored.data;
}

export async function createAssignment(payload, adminId) {
  await delay(180);
  const stored = safeReadStorage(ASSIGNMENTS_KEY);
  const current = Array.isArray(stored.data) ? stored.data : structuredClone(SEED_ASSIGNMENTS);

  const studentIds = SEED_USERS.filter((u) => u.role === 'student').map((s) => s.id);
  const assignedTo =
    payload.targetType === 'all'
      ? studentIds
      : payload.assignedTo.filter((id) => studentIds.includes(id));

  const newAssignment = {
    id: `asg-${Date.now()}`,
    title: payload.title.trim(),
    description: payload.description.trim(),
    dueDate: payload.dueDate,
    driveLink: payload.driveLink.trim(),
    createdBy: adminId,
    targetType: payload.targetType,
    assignedTo,
    createdAt: new Date().toISOString(),
    submissions: {},
  };

  const updated = [newAssignment, ...current];
  safeWriteStorage(ASSIGNMENTS_KEY, updated);
  return newAssignment;
}

export async function updateAssignment(assignmentId, payload, adminId) {
  await delay(180);
  const stored = safeReadStorage(ASSIGNMENTS_KEY);
  const current = Array.isArray(stored.data) ? stored.data : [];
  const index = current.findIndex((a) => a.id === assignmentId);

  if (index === -1) {
    throw new Error('Assignment not found. It may have been deleted.');
  }
  if (current[index].createdBy !== adminId) {
    throw new Error('You can only edit assignments that you created.');
  }

  const studentIds = SEED_USERS.filter((u) => u.role === 'student').map((s) => s.id);
  const assignedTo =
    payload.targetType === 'all'
      ? studentIds
      : payload.assignedTo.filter((id) => studentIds.includes(id));

  const existingSubmissions = current[index].submissions || {};
  const prunedSubmissions = {};
  for (const sid of assignedTo) {
    if (existingSubmissions[sid]) {
      prunedSubmissions[sid] = existingSubmissions[sid];
    }
  }

  const updatedItem = {
    ...current[index],
    title: payload.title.trim(),
    description: payload.description.trim(),
    dueDate: payload.dueDate,
    driveLink: payload.driveLink.trim(),
    targetType: payload.targetType,
    assignedTo,
    submissions: prunedSubmissions,
    updatedAt: new Date().toISOString(),
  };

  const updated = [...current];
  updated[index] = updatedItem;
  safeWriteStorage(ASSIGNMENTS_KEY, updated);
  return updatedItem;
}

export async function deleteAssignment(assignmentId, adminId) {
  await delay(160);
  const stored = safeReadStorage(ASSIGNMENTS_KEY);
  const current = Array.isArray(stored.data) ? stored.data : [];
  const target = current.find((a) => a.id === assignmentId);

  if (!target) {
    throw new Error('Assignment not found.');
  }
  if (target.createdBy !== adminId) {
    throw new Error('You can only delete assignments that you created.');
  }

  const updated = current.filter((a) => a.id !== assignmentId);
  safeWriteStorage(ASSIGNMENTS_KEY, updated);
  return assignmentId;
}

export async function markAssignmentSubmitted(assignmentId, studentId) {
  await delay(180);
  const stored = safeReadStorage(ASSIGNMENTS_KEY);
  const current = Array.isArray(stored.data) ? stored.data : [];
  const index = current.findIndex((a) => a.id === assignmentId);

  if (index === -1) {
    throw new Error('Assignment not found.');
  }

  const assignment = current[index];
  if (!assignment.assignedTo.includes(studentId)) {
    throw new Error('You are not assigned to this assignment.');
  }

  const updatedItem = {
    ...assignment,
    submissions: {
      ...(assignment.submissions || {}),
      [studentId]: {
        submitted: true,
        submittedAt: new Date().toISOString(),
      },
    },
  };

  const updated = [...current];
  updated[index] = updatedItem;
  safeWriteStorage(ASSIGNMENTS_KEY, updated);
  return updatedItem;
}

export async function resetDemoData() {
  await delay(200);
  const fresh = structuredClone(SEED_ASSIGNMENTS);
  safeWriteStorage(ASSIGNMENTS_KEY, fresh);
  return fresh;
}
