'use client';

import { List, LayoutGrid } from 'lucide-react';
import { cn } from '@/lib/cn';

export type ViewMode = 'list' | 'board';

export function ViewToggle({
  value,
  onChange,
}: {
  value: ViewMode;
  onChange: (v: ViewMode) => void;
}) {
  return (
    <div className="flex items-center rounded-lg border border-border p-0.5">
      <button
        onClick={() => onChange('list')}
        className={cn(
          'flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium',
          value === 'list' ? 'bg-surface-hover text-text' : 'text-text-muted',
        )}
      >
        <List className="h-3.5 w-3.5" />
        List
      </button>
      <button
        onClick={() => onChange('board')}
        className={cn(
          'flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium',
          value === 'board' ? 'bg-surface-hover text-text' : 'text-text-muted',
        )}
      >
        <LayoutGrid className="h-3.5 w-3.5" />
        Board
      </button>
    </div>
  );
}
