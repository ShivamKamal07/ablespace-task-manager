'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ChevronDown, MoreHorizontal, Plus } from 'lucide-react';
import { format } from 'date-fns';
import { STATUS_LABELS, STATUS_ORDER, Task, TaskStatus } from '@/lib/types';
import { Avatar } from '@/components/ui/Avatar';
import { PriorityDropdown } from './PriorityDropdown';
import { VisibleFields } from './FieldsMenu';
import { cn } from '@/lib/cn';

export function TaskListView({
  tasks,
  fields,
  onAddTask,
  onUpdateTask,
}: {
  tasks: Task[];
  fields: VisibleFields;
  onAddTask: (status: TaskStatus) => void;
  onUpdateTask: (id: string, updates: Partial<Task>) => void;
}) {
  return (
    <div className="flex flex-col gap-5 px-4 pb-8 lg:px-5">
      {STATUS_ORDER.map((status) => (
        <StatusGroup
          key={status}
          status={status}
          tasks={tasks.filter((t) => t.status === status)}
          fields={fields}
          onAddTask={onAddTask}
          onUpdateTask={onUpdateTask}
        />
      ))}
    </div>
  );
}

function StatusGroup({
  status,
  tasks,
  fields,
  onAddTask,
  onUpdateTask,
}: {
  status: TaskStatus;
  tasks: Task[];
  fields: VisibleFields;
  onAddTask: (status: TaskStatus) => void;
  onUpdateTask: (id: string, updates: Partial<Task>) => void;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const router = useRouter();

  return (
    <div>
      <button
        onClick={() => setCollapsed((c) => !c)}
        className="mb-2 flex items-center gap-1 text-xs font-semibold text-text hover:text-accent transition-colors"
      >
        <ChevronDown className={cn('h-4 w-4 transition-transform', collapsed && '-rotate-90')} />
        {STATUS_LABELS[status]}
        <span className="flex items-center justify-center h-5 w-5 rounded-full bg-surface-hover text-xs font-medium text-text-muted">
          {tasks.length}
        </span>
      </button>

      {!collapsed && (
        <div className="overflow-hidden rounded-lg border border-border bg-surface">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-hover/70 text-left text-xs text-text font-medium">
                <th className="px-3 py-2.5 font-semibold">Task</th>
                {fields.priority && <th className="px-3 py-2.5 font-semibold">Priority</th>}
                {fields.members && <th className="px-3 py-2.5 font-semibold">Members</th>}
                {fields.dueDate && <th className="px-3 py-2.5 font-semibold">Due Date</th>}
                {fields.labels && <th className="px-4 py-3 font-semibold">Labels</th>}
                {fields.reporter && <th className="px-4 py-3 font-semibold">Reporter</th>}
                <th className="w-10 px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {tasks.map((task, idx) => (
                <tr
                  key={task._id}
                  className="group cursor-pointer border-b border-border last:border-0 hover:bg-surface-hover transition-colors"
                  onClick={() => router.push(`/tasks/${task._id}`)}
                >
                  <td className="px-4 py-3 text-text font-medium">{task.title}</td>
                  {fields.priority && (
                    <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                      <PriorityDropdown
                        value={task.priority}
                        onChange={(priority) => onUpdateTask(task._id, { priority })}
                      />
                    </td>
                  )}
                  {fields.members && (
                    <td className="px-4 py-3">
                      <div className="flex -space-x-1.5">
                        {task.members.length === 0 && !task.reporter && (
                          <span className="text-text-subtle text-xs">—</span>
                        )}
                        {(task.members.length > 0 ? task.members : task.reporter ? [task.reporter] : [])
                          .slice(0, 3)
                          .map((m) => (
                          <Avatar key={m._id} name={m.fullName} src={m.avatarUrl} size="xs" />
                          ))}
                        {task.members.length > 3 && (
                          <div className="flex items-center justify-center h-6 w-6 rounded-full bg-surface-hover text-xs font-medium text-text-muted border border-border">
                            +{task.members.length - 3}
                          </div>
                        )}
                      </div>
                    </td>
                  )}
                  {fields.dueDate && (
                    <td className="px-4 py-3 text-text-muted text-xs">
                      {task.dueDate ? format(new Date(task.dueDate), 'd MMM yyyy') : '—'}
                    </td>
                  )}
                  {fields.labels && (
                    <td className="px-4 py-3 text-text-muted text-xs">
                      {task.labels.length > 0 ? (
                        <span className="inline-flex items-center gap-1">
                          {task.labels.slice(0, 2).join(', ')}
                          {task.labels.length > 2 && ` +${task.labels.length - 2}`}
                        </span>
                      ) : (
                        '—'
                      )}
                    </td>
                  )}
                  {fields.reporter && (
                    <td className="px-4 py-3 text-text-muted text-xs">
                      {task.reporter?.fullName || '—'}
                    </td>
                  )}
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <button className="rounded-md p-1 text-text-subtle hover:bg-surface-hover hover:text-text opacity-0 group-hover:opacity-100 transition-opacity">
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button
            onClick={() => onAddTask(status)}
            className="w-full flex items-center gap-1.5 px-3 py-2.5 text-left text-xs font-medium text-text hover:bg-surface-hover transition-colors border-t border-border"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Task
          </button>
        </div>
      )}
    </div>
  );
}
