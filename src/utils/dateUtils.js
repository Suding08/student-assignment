export function formatDisplayDate(dateStr) {
  if (!dateStr) return 'No due date';
  const date = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatTimestamp(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function getDueDateMeta(dueDateStr, isSubmitted = false) {
  if (!dueDateStr) {
    return { label: 'No due date', tone: 'neutral' };
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(`${dueDateStr}T00:00:00`);
  const diffDays = Math.round((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  if (isSubmitted) {
    return { label: `Due ${formatDisplayDate(dueDateStr)}`, tone: 'neutral' };
  }
  if (diffDays < 0) {
    return {
      label: `Overdue (${Math.abs(diffDays)}d ago)`,
      tone: 'danger',
    };
  }
  if (diffDays === 0) {
    return { label: 'Due today', tone: 'warning' };
  }
  if (diffDays <= 3) {
    return { label: `Due in ${diffDays}d`, tone: 'warning' };
  }
  return { label: `Due ${formatDisplayDate(dueDateStr)}`, tone: 'neutral' };
}

export function isValidUrl(value) {
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

