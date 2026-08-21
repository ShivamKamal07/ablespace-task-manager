'use client';

import { FormEvent, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { useTask } from '@/hooks/useTask';
import { useAuth } from '@/lib/auth-context';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { PriorityDropdown } from '@/components/tasks/PriorityDropdown';
import { StatusDropdown } from '@/components/tasks/StatusDropdown';
import { PriorityBadge } from '@/components/ui/PriorityBadge';

export default function TaskDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();
  const {
    task,
    loading,
    error,
    update,
    addSubtask,
    updateSubtask,
    removeSubtask,
    addComment,
  } = useTask(params.id);

  const [newSubtask, setNewSubtask] = useState('');
  const [newComment, setNewComment] = useState('');
  const [commentSubmitting, setCommentSubmitting] = useState(false);

  if (loading) return <p className="px-6 py-8 text-sm text-text-muted">Loading task…</p>;
  if (error || !task) return <p className="px-6 py-8 text-sm text-red-600">{error || 'Task not found'}</p>;

  const handleAddSubtask = async (e: FormEvent) => {
    e.preventDefault();
    if (!newSubtask.trim()) return;
    await addSubtask({ title: newSubtask.trim() });
    setNewSubtask('');
  };

  const handleAddComment = async (e: FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setCommentSubmitting(true);
    try {
      await addComment(newComment.trim());
      setNewComment('');
    } finally {
      setCommentSubmitting(false);
    }
  };

  return (
    <div className="flex h-full flex-col bg-surface lg:flex-row">
      <div className="flex-1 overflow-y-auto px-5 py-6 lg:px-10 lg:py-7">
        <button
          onClick={() => router.back()}
          className="sr-only"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <h1 className="text-2xl font-semibold tracking-tight text-text">{task.title}</h1>
        <p className="mt-2 max-w-2xl text-xs leading-5 text-text-muted">
          {task.description || 'No description yet.'}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-text-muted">
          <span className="flex items-center gap-1.5">
            <Avatar
              name={task.reporter?.fullName ?? 'Unassigned'}
              src={task.reporter?.avatarUrl}
              size="xs"
            />
            {task.reporter?.fullName ?? 'Unassigned'}
          </span>
          {task.dueDate && (
            <span className="rounded-md bg-red-50 px-2 py-0.5 text-xs text-red-600 dark:bg-red-950/30 dark:text-red-400">
              {format(new Date(task.dueDate), 'd MMM yyyy')}
            </span>
          )}
        </div>

        {task.labels.length > 0 && (
          <div className="mt-4">
            <p className="mb-1.5 text-xs font-medium text-text-muted">Labels</p>
            <div className="flex flex-wrap gap-1.5">
              {task.labels.map((label) => (
                <Badge key={label}>{label}</Badge>
              ))}
            </div>
          </div>
        )}

        {/* Subtasks */}
        <div className="mt-8 max-w-[650px]">
          <p className="mb-2 text-xs font-semibold text-text">
            Subtasks <span className="text-text-subtle">({task.subtasks.length})</span>
          </p>

          {task.subtasks.length > 0 && (
            <div className="overflow-hidden rounded-lg border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-surface-hover/50 text-left text-xs text-text-muted">
                    <th className="px-3 py-2 font-medium">Task</th>
                    <th className="px-3 py-2 font-medium">Priority</th>
                    <th className="px-3 py-2 font-medium">Members</th>
                    <th className="px-3 py-2 font-medium">Due Date</th>
                    <th className="w-10 px-3 py-2" />
                  </tr>
                </thead>
                <tbody>
                  {task.subtasks.map((subtask) => (
                    <tr key={subtask._id} className="border-b border-border last:border-0">
                      <td className="px-3 py-2">
                        <label className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={subtask.completed}
                            onChange={(e) =>
                              updateSubtask(subtask._id, { completed: e.target.checked })
                            }
                            className="h-3.5 w-3.5 accent-accent"
                          />
                          <span className={subtask.completed ? 'text-text-subtle line-through' : 'text-text'}>
                            {subtask.title}
                          </span>
                        </label>
                      </td>
                      <td className="px-3 py-2">
                        <PriorityBadge priority={subtask.priority} />
                      </td>
                      <td className="px-3 py-2">
                        <div className="flex -space-x-1.5">
                          {(subtask.members.length > 0 ? subtask.members : task.reporter ? [task.reporter] : [])
                            .slice(0, 3)
                            .map((member) => (
                              <Avatar
                                key={member._id}
                                name={member.fullName}
                                src={member.avatarUrl}
                                size="xs"
                              />
                            ))}
                        </div>
                      </td>
                      <td className="px-3 py-2 text-text-muted">
                        {subtask.dueDate ? format(new Date(subtask.dueDate), 'd MMM yyyy') : '—'}
                      </td>
                      <td className="px-3 py-2">
                        <button
                          onClick={() => removeSubtask(subtask._id)}
                          aria-label="Remove subtask"
                          className="rounded-md p-1 text-text-subtle hover:bg-surface-hover hover:text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <form onSubmit={handleAddSubtask} className="mt-2 flex gap-2">
            <Input
              value={newSubtask}
              onChange={(e) => setNewSubtask(e.target.value)}
              placeholder="Add a subtask…"
              className="h-9"
            />
            <Button type="submit" size="sm" disabled={!newSubtask.trim()}>
              <Plus className="h-3.5 w-3.5" />
              Add
            </Button>
          </form>
        </div>

        {/* Comments */}
        <div className="mt-7 max-w-[650px]">
          <p className="mb-2 text-xs font-semibold text-text">Comments</p>
          <div className="flex flex-col gap-3">
            {task.comments.map((comment) => (
              <div key={comment._id} className="flex gap-2.5">
                <Avatar
                  name={comment.author?.fullName ?? 'Unknown'}
                  src={comment.author?.avatarUrl}
                  size="sm"
                />
                <div className="flex-1 rounded-lg border border-border bg-surface px-3 py-2">
                  <div className="flex items-center gap-2 text-xs text-text-muted">
                    <span className="font-medium text-text">{comment.author?.fullName ?? 'Unknown'}</span>
                    {format(new Date(comment.createdAt), 'd MMM, HH:mm')}
                  </div>
                  <p className="mt-1 text-sm text-text">{comment.body}</p>
                </div>
              </div>
            ))}
            {task.comments.length === 0 && (
              <p className="text-sm text-text-subtle">No comments yet.</p>
            )}
          </div>

          <form onSubmit={handleAddComment} className="mt-3 flex gap-2.5">
            <Avatar name={user?.fullName || 'You'} src={user?.avatarUrl} size="sm" />
            <div className="flex flex-1 flex-col gap-2">
              <Textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a comment…"
                rows={2}
              />
              <div>
                <Button type="submit" size="sm" disabled={!newComment.trim() || commentSubmitting}>
                  {commentSubmitting ? 'Posting…' : 'Comment'}
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Details panel */}
      <aside className="m-5 h-fit w-auto shrink-0 rounded-xl border border-border bg-surface p-4 shadow-xs lg:m-7 lg:ml-0 lg:w-[280px] lg:border">
        <p className="mb-5 text-sm font-semibold text-text">
          Details
        </p>
        <div className="flex flex-col gap-4 text-xs">
          <DetailRow label="Status">
            <StatusDropdown value={task.status} onChange={(status) => update({ status })} />
          </DetailRow>
          <DetailRow label="Priority">
            <PriorityDropdown value={task.priority} onChange={(priority) => update({ priority })} />
          </DetailRow>
          <DetailRow label="Members">
            <div className="flex -space-x-1.5">
              {task.members.length === 0 && <span className="text-text-subtle">—</span>}
              {task.members.map((m) => (
                <Avatar key={m._id} name={m.fullName} src={m.avatarUrl} size="xs" />
              ))}
            </div>
          </DetailRow>
          <div className="flex items-start justify-between gap-2">
            <span className="pt-1 text-text-muted">Dates</span>
            <div className="flex flex-col items-end gap-1.5">
              <DateControl
                value={task.startDate}
                label="Start"
                onChange={(startDate) => update({ startDate })}
              />
              <DateControl
                value={task.dueDate}
                label="End"
                onChange={(dueDate) => update({ dueDate })}
              />
            </div>
          </div>
          <DetailRow label="Reporter">
            <span className="flex items-center gap-1.5 text-text-muted">
              <Avatar
                name={task.reporter?.fullName ?? 'Unassigned'}
                src={task.reporter?.avatarUrl}
                size="xs"
              />
              {task.reporter?.fullName ?? 'Unassigned'}
            </span>
          </DetailRow>
        </div>
      </aside>
    </div>
  );
}

function DetailRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-text-muted">{label}</span>
      {children}
    </div>
  );
}

function DateControl({
  value,
  label,
  onChange,
}: {
  value?: string;
  label: string;
  onChange: (value: string | undefined) => void;
}) {
  return (
    <label className="flex items-center gap-1.5 rounded-md border border-border bg-surface px-1.5 py-1 text-[10px] text-text-muted">
      <span>{label}</span>
      <input
        aria-label={`${label} date`}
        type="date"
        value={value ? toDateInputValue(value) : ''}
        onChange={(event) => onChange(event.target.value || undefined)}
        className="min-w-0 bg-transparent text-[10px] text-text outline-none"
      />
    </label>
  );
}

function toDateInputValue(value: string) {
  return value.slice(0, 10);
}
