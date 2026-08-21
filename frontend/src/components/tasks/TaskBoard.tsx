'use client';

import { Plus } from 'lucide-react';
import { STATUS_LABELS, STATUS_ORDER, Task, TaskStatus } from '@/lib/types';
import { TaskCard } from './TaskCard';
import { VisibleFields } from './FieldsMenu';

export function TaskBoard({
  tasks,
  fields,
  fallbackMember,
  onAddTask,
}: {
  tasks: Task[];
  fields: VisibleFields;
  fallbackMember?: Task['reporter'];
  onAddTask: (status: TaskStatus) => void;
}) {
  return (
    <div className="flex h-full min-w-max gap-3 overflow-x-auto pb-4">
      {STATUS_ORDER.map((status) => {
        const columnTasks = tasks.filter((t) => t.status === status);
        return (
          <div
            key={status}
            className="flex w-[min(248px,78vw)] shrink-0 flex-col rounded-lg border border-border bg-surface-hover/70"
          >
            {/* Column Header */}
            <div className="flex items-center justify-between gap-2 px-3 py-2.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-text">
                  {STATUS_LABELS[status]}
                </span>
                <span className="flex items-center justify-center h-5 w-5 rounded-full bg-surface-hover text-xs font-medium text-text-muted">
                  {columnTasks.length}
                </span>
              </div>
              <button
                onClick={() => onAddTask(status)}
                aria-label={`Add task to ${STATUS_LABELS[status]}`}
                className="rounded-md p-1.5 text-text-muted hover:bg-surface-hover hover:text-text transition-colors"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            {/* Tasks Container */}
            <div className="flex flex-1 flex-col gap-2 overflow-y-auto px-2 pb-2">
              {columnTasks.map((task) => (
                <TaskCard key={task._id} task={task} fields={fields} fallbackMember={fallbackMember} />
              ))}
              {columnTasks.length === 0 && (
                <div className="flex-1 flex items-center justify-center py-8">
                  <p className="text-center text-xs text-text-subtle">No tasks</p>
                </div>
              )}
            </div>

            {/* Add Task Button */}
            <button
              onClick={() => onAddTask(status)}
              className="mx-3 mb-2 mt-auto flex items-center gap-1.5 rounded-md px-1 py-1.5 text-xs font-medium text-text hover:bg-surface transition-all"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Task
            </button>
          </div>
        );
      })}
    </div>
  );
}
