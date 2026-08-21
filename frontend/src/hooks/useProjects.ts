'use client';

import { useCallback, useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { Project } from '@/lib/types';

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.get<Project[]>('/projects');
      setProjects(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load projects');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const createProject = useCallback(async (input: Partial<Project> & { name: string }) => {
    const created = await api.post<Project>('/projects', input);
    setProjects((prev) => [created, ...prev]);
    return created;
  }, []);

  return { projects, loading, error, reload: load, createProject };
}
