'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { MoreHorizontal, Plus, Search, Filter, SlidersHorizontal } from 'lucide-react';
import { format } from 'date-fns';
import { useProjects } from '@/hooks/useProjects';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Avatar } from '@/components/ui/Avatar';
import { PriorityBadge } from '@/components/ui/PriorityBadge';
import { AddProjectModal } from '@/components/projects/AddProjectModal';
import { Dropdown } from '@/components/ui/Dropdown';
import { PRIORITY_LABELS, PRIORITY_ORDER, TaskPriority } from '@/lib/types';

type ProjectFields = {
  priority: boolean;
  lead: boolean;
  dueDate: boolean;
  description: boolean;
};

const DEFAULT_PROJECT_FIELDS: ProjectFields = {
  priority: true,
  lead: true,
  dueDate: true,
  description: false,
};

const PROJECT_FIELD_LABELS: { key: keyof ProjectFields; label: string }[] = [
  { key: 'priority', label: 'Priority' },
  { key: 'lead', label: 'Lead' },
  { key: 'dueDate', label: 'Due Date' },
  { key: 'description', label: 'Description' },
];

export default function ProjectsPage() {
  const { projects, loading, error, createProject } = useProjects();
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [fields, setFields] = useState<ProjectFields>(DEFAULT_PROJECT_FIELDS);
  const [priorityFilter, setPriorityFilter] = useState<TaskPriority[]>([]);
  const router = useRouter();

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesSearch = !query || project.name.toLowerCase().includes(query);
      const matchesPriority = priorityFilter.length === 0 || priorityFilter.includes(project.priority);
      return matchesSearch && matchesPriority;
    });
  }, [projects, priorityFilter, search]);

  const togglePriority = (priority: TaskPriority) => {
    setPriorityFilter((current) =>
      current.includes(priority)
        ? current.filter((value) => value !== priority)
        : [...current, priority],
    );
  };

  return (
    <div className="flex h-full flex-col">
      <header className="flex min-h-[59px] flex-col gap-2 border-b border-border bg-surface px-4 py-3 lg:flex-row lg:items-center lg:justify-between lg:px-5">
        <h1 className="text-sm font-semibold text-text">Projects</h1>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-text-subtle" />
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search projects..."
              className="h-7 w-8 cursor-pointer rounded-md pl-7 text-xs transition-all placeholder:text-transparent focus:w-52 focus:cursor-text focus:placeholder:text-text-subtle sm:focus:w-64"
            />
          </div>

          <Dropdown
            align="right"
            trigger={
              <button aria-label="Choose project fields" className="flex h-7 items-center gap-1 rounded-md border border-border bg-surface px-2 text-xs text-text hover:bg-surface-hover">
                <SlidersHorizontal className="h-3.5 w-3.5" /> Fields
              </button>
            }
          >
            {() => (
              <div className="w-48 p-1.5">
                <p className="px-2 py-1.5 text-xs font-medium text-text-muted">Show fields</p>
                {PROJECT_FIELD_LABELS.map(({ key, label }) => (
                  <label key={key} className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm text-text hover:bg-surface-hover">
                    <input
                      type="checkbox"
                      checked={fields[key]}
                      onChange={(event) => setFields((current) => ({ ...current, [key]: event.target.checked }))}
                      className="h-3.5 w-3.5 accent-accent"
                    />
                    {label}
                  </label>
                ))}
              </div>
            )}
          </Dropdown>

          <Dropdown
            align="right"
            trigger={
              <button
                aria-label="Filter projects"
                aria-pressed={priorityFilter.length > 0}
                className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-surface text-text hover:bg-surface-hover aria-pressed:border-accent aria-pressed:text-accent"
              >
                <Filter className="h-3.5 w-3.5" />
              </button>
            }
          >
            {(close) => (
              <div className="w-52 py-1.5">
                <div className="flex items-center justify-between px-3 py-1.5">
                  <p className="text-xs font-medium text-text-muted">Priority</p>
                  {priorityFilter.length > 0 && (
                    <button onClick={() => setPriorityFilter([])} className="text-xs font-medium text-accent hover:underline">
                      Clear
                    </button>
                  )}
                </div>
                {PRIORITY_ORDER.map((priority) => {
                  const active = priorityFilter.includes(priority);
                  return (
                    <button
                      key={priority}
                      onClick={() => togglePriority(priority)}
                      className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-text hover:bg-surface-hover"
                    >
                      <span className={`flex h-4 w-4 items-center justify-center rounded border ${active ? 'border-accent bg-accent text-accent-fg' : 'border-border'}`}>
                        {active && '✓'}
                      </span>
                      {PRIORITY_LABELS[priority]}
                    </button>
                  );
                })}
                <div className="mt-1 border-t border-border px-2 pt-1">
                  <button onClick={close} className="w-full rounded-md px-2 py-1.5 text-xs text-text-muted hover:bg-surface-hover">Done</button>
                </div>
              </div>
            )}
          </Dropdown>

          <Button size="sm" onClick={() => setModalOpen(true)}>
            <Plus className="h-4 w-4" />
            Add Project
          </Button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-5 lg:px-5">
        {loading && <p className="text-sm text-text-muted">Loading projects...</p>}
        {error && <p className="text-sm text-red-600">{error}</p>}

        {!loading && !error && filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-2 py-16 text-center">
            <p className="text-sm font-medium text-text">{projects.length ? 'No matching projects' : 'No projects yet'}</p>
            <p className="text-sm text-text-muted">{projects.length ? 'Try changing your search or filters.' : 'Group related tasks by starting a project.'}</p>
            {!projects.length && (
              <Button size="sm" className="mt-2" onClick={() => setModalOpen(true)}>
                <Plus className="h-4 w-4" />
                Add Project
              </Button>
            )}
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div className="overflow-x-auto rounded-lg border border-border bg-surface">
            <table className="min-w-[640px] w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-surface-hover/50 text-left text-xs text-text-muted">
                  <th className="px-4 py-2.5 font-medium">Projects</th>
                  {fields.priority && <th className="px-4 py-2.5 font-medium">Priority</th>}
                  {fields.lead && <th className="px-4 py-2.5 font-medium">Lead</th>}
                  {fields.dueDate && <th className="px-4 py-2.5 font-medium">Due Date</th>}
                  {fields.description && <th className="px-4 py-2.5 font-medium">Description</th>}
                  <th className="w-10 px-4 py-2.5 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((project) => (
                  <tr
                    key={project._id}
                    onClick={() => router.push(`/projects/${project._id}`)}
                    className="cursor-pointer border-b border-border last:border-0 hover:bg-surface-hover"
                  >
                    <td className="px-4 py-2.5"><p className="font-medium text-text">{project.name}</p></td>
                    {fields.priority && <td className="px-4 py-2.5"><PriorityBadge priority={project.priority} /></td>}
                    {fields.lead && (
                      <td className="px-4 py-2.5">
                        <span className="flex items-center gap-1.5 text-text-muted">
                          <Avatar name={project.lead?.fullName ?? 'Unassigned'} src={project.lead?.avatarUrl} size="xs" />
                          {project.lead?.fullName ?? 'Unassigned'}
                        </span>
                      </td>
                    )}
                    {fields.dueDate && <td className="px-4 py-2.5 text-text-muted">{project.dueDate ? format(new Date(project.dueDate), 'd MMM yyyy') : '—'}</td>}
                    {fields.description && <td className="max-w-xs px-4 py-2.5 text-text-muted"><p className="line-clamp-1 text-xs">{project.description || '—'}</p></td>}
                    <td className="px-4 py-2.5 text-right" onClick={(event) => event.stopPropagation()}>
                      <button
                        aria-label={`Open ${project.name}`}
                        onClick={() => router.push(`/projects/${project._id}`)}
                        className="rounded-md p-1 text-text-subtle hover:bg-surface-hover hover:text-text"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <AddProjectModal open={modalOpen} onClose={() => setModalOpen(false)} onCreate={createProject} />
    </div>
  );
}