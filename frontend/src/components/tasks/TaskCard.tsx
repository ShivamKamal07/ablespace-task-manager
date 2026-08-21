'use client';

import { useRouter } from 'next/navigation';
import { CalendarDays, MoreHorizontal } from 'lucide-react';
import { format } from 'date-fns';
import { Task } from '@/lib/types';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { PriorityBadge } from '@/components/ui/PriorityBadge';
import { VisibleFields } from './FieldsMenu';

export function TaskCard({
  task,
  fields,
  fallbackMember,
}: {
  task: Task;
  fields: VisibleFields;
  fallbackMember?: Task['reporter'];
}) {
  const router = useRouter();
  const visiblePeople =
    task.members.length > 0
      ? task.members
      : task.reporter
        ? [task.reporter]
        : fallbackMember
          ? [fallbackMember]
          : [];

  return (
    <button
      onClick={() => router.push(`/tasks/${task._id}`)}
      className="group flex w-full flex-col gap-2 rounded-md border border-border bg-surface p-2.5 text-left shadow-xs transition-all hover:shadow-sm hover:border-accent/30 active:bg-surface-hover"
    >
      <div className="flex items-start justify-between gap-2">
        <p className="flex-1 text-xs font-medium leading-5 text-text line-clamp-2">{task.title}</p>
        <MoreHorizontal className="h-4 w-4 shrink-0 text-text-subtle opacity-0 transition-opacity group-hover:opacity-100" />
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {fields.members &&
          visiblePeople.slice(0, 2).map((m) => (
            <Avatar key={m._id} name={m.fullName} src={m.avatarUrl} size="xs" />
          ))}
        {fields.members && visiblePeople.length > 2 && (
          <span className="text-xs text-text-muted">+{visiblePeople.length - 2}</span>
        )}
        {fields.dueDate && task.dueDate && (
          <span className="ml-auto flex items-center gap-1 rounded-md bg-red-50 px-1.5 py-0.5 text-xs text-red-600 dark:bg-red-950/30 dark:text-red-400">
            <CalendarDays className="h-3 w-3" />
            {format(new Date(task.dueDate), 'd MMM')}
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {fields.priority && task.priority !== 'no_priority' && (
          <PriorityBadge priority={task.priority} />
        )}
        {fields.labels && task.labels.length > 0 && (
          <>
            {task.labels.slice(0, 2).map((label) => (
              <Badge key={label} className="text-[10px]">{label}</Badge>
            ))}
            {task.labels.length > 2 && (
              <Badge className="text-[10px]">+{task.labels.length - 2}</Badge>
            )}
          </>
        )}
      </div>
    </button>
  );
}
