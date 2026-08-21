'use client';

import { useMemo, useState } from 'react';
import { Search, Plus, Filter } from 'lucide-react';
import { useTasks } from '@/hooks/useTasks';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { FieldsMenu, DEFAULT_VISIBLE_FIELDS, VisibleFields } from '@/components/tasks/FieldsMenu';
import { TaskBoard } from '@/components/tasks/TaskBoard';
import { TaskListView } from '@/components/tasks/TaskListView';
import { AddTaskModal } from '@/components/tasks/AddTaskModal';
import { TaskStatus } from '@/lib/types';
import { useAuth } from '@/lib/auth-context';

export default function TasksPage() {
  const { user } = useAuth();
  const { tasks, loading, error, createTask, updateTask } = useTasks();
  const [view, setView] = useState<'board' | 'list'>('board');
  const [fields, setFields] = useState<VisibleFields>(DEFAULT_VISIBLE_FIELDS);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalStatus, setModalStatus] = useState<TaskStatus>('todo');

  const filteredTasks = useMemo(() => {
    if (!search.trim()) return tasks;
    const q = search.toLowerCase();
    return tasks.filter((t) => t.title.toLowerCase().includes(q));
  }, [tasks, search]);

  const openAddModal = (status: TaskStatus) => {
    setModalStatus(status);
    setModalOpen(true);
  };

  return (
    <div className="flex h-full flex-col">
      <header className="flex min-h-[59px] flex-col gap-2 border-b border-border bg-surface px-4 py-3 lg:flex-row lg:items-center lg:justify-between lg:px-5">
        <h1 className="text-sm font-semibold text-text">Tasks</h1>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-text-subtle" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks…"
              className="h-7 w-8 cursor-pointer rounded-md pl-7 text-xs transition-all placeholder:text-transparent focus:w-52 focus:cursor-text focus:placeholder:text-text-subtle sm:focus:w-64"
            />
          </div>
          <FieldsMenu 
            value={fields} 
            onChange={setFields}
            viewMode={view}
            onViewModeChange={setView}
          />
          <button aria-label="Filter tasks" className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-surface text-text hover:bg-surface-hover">
            <Filter className="h-3.5 w-3.5" />
          </button>
          <Button size="sm" onClick={() => openAddModal('todo')}>
            <Plus className="h-4 w-4" />
            Add Task
          </Button>
        </div>
      </header>

      <div className="flex-1 overflow-hidden">
        {loading && <p className="px-6 py-8 text-sm text-text-muted">Loading tasks…</p>}
        {error && <p className="px-6 py-8 text-sm text-red-600">{error}</p>}

        {!loading && !error && filteredTasks.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-2 px-6 py-16 text-center">
            <p className="text-sm font-medium text-text">No tasks yet</p>
            <p className="text-sm text-text-muted">Add your first task to get the board moving.</p>
            <Button size="sm" className="mt-2" onClick={() => openAddModal('todo')}>
              <Plus className="h-4 w-4" />
              Add Task
            </Button>
          </div>
        )}

        {!loading && !error && filteredTasks.length > 0 && view === 'board' && (
          <div className="h-full overflow-x-auto px-4 py-4 lg:px-5">
            <TaskBoard
              tasks={filteredTasks}
              fields={fields}
              fallbackMember={user ?? undefined}
              onAddTask={openAddModal}
            />
          </div>
        )}

        {!loading && !error && filteredTasks.length > 0 && view === 'list' && (
          <div className="h-full overflow-y-auto pt-5">
            <TaskListView
              tasks={filteredTasks}
              fields={fields}
              onAddTask={openAddModal}
              onUpdateTask={updateTask}
            />
          </div>
        )}
      </div>

      <AddTaskModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultStatus={modalStatus}
        onCreate={createTask}
      />
    </div>
  );
}
