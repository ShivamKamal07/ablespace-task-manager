'use client';

import { useCallback, useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { Task, TaskPriority } from '@/lib/types';

export function useTask(id: string) {
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.get<Task>(`/tasks/${id}`);
      setTask(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load task');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  const update = useCallback(
    async (updates: Partial<Task>) => {
      const updated = await api.patch<Task>(`/tasks/${id}`, updates);
      setTask(updated);
      return updated;
    },
    [id],
  );

  const addSubtask = useCallback(
    async (input: { title: string; priority?: TaskPriority; dueDate?: string }) => {
      const updated = await api.post<Task>(`/tasks/${id}/subtasks`, input);
      setTask(updated);
      return updated;
    },
    [id],
  );

  const updateSubtask = useCallback(
    async (subtaskId: string, updates: Record<string, unknown>) => {
      const updated = await api.patch<Task>(`/tasks/${id}/subtasks/${subtaskId}`, updates);
      setTask(updated);
      return updated;
    },
    [id],
  );

  const removeSubtask = useCallback(
    async (subtaskId: string) => {
      const updated = await api.delete<Task>(`/tasks/${id}/subtasks/${subtaskId}`);
      setTask(updated);
      return updated;
    },
    [id],
  );

  const addComment = useCallback(
    async (body: string) => {
      const updated = await api.post<Task>(`/tasks/${id}/comments`, { body });
      setTask(updated);
      return updated;
    },
    [id],
  );

  return { task, loading, error, reload: load, update, addSubtask, updateSubtask, removeSubtask, addComment };
}
