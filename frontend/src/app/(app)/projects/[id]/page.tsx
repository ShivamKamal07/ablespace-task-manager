'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ChevronRight, Plus } from 'lucide-react';
import { api } from '@/lib/api';
import { useTasks } from '@/hooks/useTasks';
import { useEffect } from 'react';
import { Project, TaskStatus } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import { ViewToggle, ViewMode } from '@/components/tasks/ViewToggle';
import { FieldsMenu, DEFAULT_VISIBLE_FIELDS, VisibleFields } from '@/components/tasks/FieldsMenu';
import { TaskBoard } from '@/components/tasks/TaskBoard';
import { TaskListView } from '@/components/tasks/TaskListView';
import { AddTaskModal } from '@/components/tasks/AddTaskModal';

export default function ProjectDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [project, setProject] = useState<Project | null>(null);
  const { tasks, loading, error, createTask, updateTask } = useTasks(params.id);
  const [view, setView] = useState<ViewMode>('board');
  const [fields, setFields] = useState<VisibleFields>(DEFAULT_VISIBLE_FIELDS);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalStatus, setModalStatus] = useState<TaskStatus>('todo');

  useEffect(() => {
    api.get<Project>(`/projects/${params.id}`).then(setProject).catch(() => setProject(null));
  }, [params.id]);

  const openAddModal = (status: TaskStatus) => {
    setModalStatus(status);
    setModalOpen(true);
  };

  return (
    <div className="flex h-full flex-col">
      <header className="flex flex-col gap-3 border-b border-border px-4 py-4 lg:px-6">
        <div className="flex items-center gap-1.5 text-sm text-text-muted">
          <button onClick={() => router.push('/projects')} className="hover:text-text">
            Projects
          </button>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-text">{project?.name || 'Loading…'}</span>
        </div>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <h1 className="text-lg font-semibold text-text">Tasks</h1>
          <div className="flex flex-wrap items-center gap-2">
            <FieldsMenu value={fields} onChange={setFields} />
            <ViewToggle value={view} onChange={setView} />
            <Button size="sm" onClick={() => openAddModal('todo')}>
              <Plus className="h-4 w-4" />
              Add Task
            </Button>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-hidden">
        {loading && <p className="px-6 py-8 text-sm text-text-muted">Loading tasks…</p>}
        {error && <p className="px-6 py-8 text-sm text-red-600">{error}</p>}

        {!loading && !error && tasks.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-2 px-6 py-16 text-center">
            <p className="text-sm font-medium text-text">No tasks in this project yet</p>
            <Button size="sm" className="mt-2" onClick={() => openAddModal('todo')}>
              <Plus className="h-4 w-4" />
              Add Task
            </Button>
          </div>
        )}

        {!loading && !error && tasks.length > 0 && view === 'board' && (
          <div className="h-full overflow-x-auto px-4 py-4 lg:px-6">
            <TaskBoard tasks={tasks} fields={fields} onAddTask={openAddModal} />
          </div>
        )}

        {!loading && !error && tasks.length > 0 && view === 'list' && (
          <div className="h-full overflow-y-auto pt-4">
            <TaskListView
              tasks={tasks}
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
        projectId={params.id}
        onCreate={createTask}
      />
    </div>
  );
}
