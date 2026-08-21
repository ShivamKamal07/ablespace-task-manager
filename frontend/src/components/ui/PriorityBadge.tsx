import { cn } from '@/lib/cn';
import { PRIORITY_LABELS, TaskPriority } from '@/lib/types';

// Hand-drawn ascending-bars icon (matches the priority glyph in the Figma design)
// instead of importing one from lucide-react — icon names in that package get
// renamed/removed between versions, and this avoids that risk entirely.
function PriorityBars({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <rect x="1" y="9" width="3" height="5" rx="0.5" fill="currentColor" />
      <rect x="6.5" y="5.5" width="3" height="8.5" rx="0.5" fill="currentColor" />
      <rect x="12" y="1.5" width="3" height="12.5" rx="0.5" fill="currentColor" />
    </svg>
  );
}

const PRIORITY_STYLES: Record<TaskPriority, string> = {
  no_priority: 'text-text-subtle',
  low: 'text-text-muted',
  medium: 'text-amber-600 dark:text-amber-400',
  high: 'text-red-600 dark:text-red-400',
  urgent: 'text-red-700 dark:text-red-400 font-semibold',
};

export function PriorityBadge({
  priority,
  className,
}: {
  priority: TaskPriority;
  className?: string;
}) {
  if (priority === 'no_priority') {
    return (
      <span className={cn('inline-flex items-center gap-1.5 text-xs', PRIORITY_STYLES[priority], className)}>
        <span className="text-sm leading-none">·</span>
        {PRIORITY_LABELS[priority]}
      </span>
    );
  }

  return (
    <span className={cn('inline-flex items-center gap-1 text-xs', PRIORITY_STYLES[priority], className)}>
      <PriorityBars className="h-3.5 w-3.5" />
      {PRIORITY_LABELS[priority]}
    </span>
  );
}
