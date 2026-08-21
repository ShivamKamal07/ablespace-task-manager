'use client';

import { useCallback, useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { Task } from '@/lib/types';

export function useTasks(projectId?: string) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const query = projectId ? `?project=${projectId}` : '';
      const data = await api.get<Task[]>(`/tasks${query}`);
      setTasks(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    load();
  }, [load]);

  const createTask = useCallback(
    async (input: Partial<Task> & { title: string }) => {
      const created = await api.post<Task>('/tasks', input);
      setTasks((prev) => [created, ...prev]);
      return created;
    },
    [],
  );

  const updateTask = useCallback(async (id: string, updates: Partial<Task>) => {
    const updated = await api.patch<Task>(`/tasks/${id}`, updates);
    setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
    return updated;
  }, []);

  const deleteTask = useCallback(async (id: string) => {
    await api.delete(`/tasks/${id}`);
    setTasks((prev) => prev.filter((t) => t._id !== id));
  }, []);

  return { tasks, loading, error, reload: load, createTask, updateTask, deleteTask };
}
