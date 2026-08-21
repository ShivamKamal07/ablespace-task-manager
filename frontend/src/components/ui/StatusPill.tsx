import { cn } from '@/lib/cn';
import { STATUS_LABELS, TaskStatus } from '@/lib/types';

const STATUS_DOT_COLOR: Record<TaskStatus, string> = {
  todo: 'bg-neutral-400',
  doing: 'bg-blue-500',
  completed: 'bg-emerald-500',
  on_hold: 'bg-amber-500',
};

export function StatusPill({ status, className }: { status: TaskStatus; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 text-xs text-text-muted', className)}>
      <span className={cn('h-1.5 w-1.5 rounded-full', STATUS_DOT_COLOR[status])} />
      {STATUS_LABELS[status]}
    </span>
  );
}
