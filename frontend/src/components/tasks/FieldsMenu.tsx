'use client';

import { SlidersHorizontal, List, LayoutGrid } from 'lucide-react';
import { Dropdown } from '@/components/ui/Dropdown';
import { cn } from '@/lib/cn';
import { ViewMode } from './ViewToggle';

export interface VisibleFields {
  priority: boolean;
  members: boolean;
  dueDate: boolean;
  labels: boolean;
  status: boolean;
  reporter: boolean;
}

export const DEFAULT_VISIBLE_FIELDS: VisibleFields = {
  priority: true,
  members: true,
  dueDate: true,
  labels: false,
  status: false,
  reporter: false,
};

const FIELD_LABELS: { key: keyof VisibleFields; label: string }[] = [
  { key: 'priority', label: 'Priority' },
  { key: 'members', label: 'Members' },
  { key: 'dueDate', label: 'Due Date' },
  { key: 'labels', label: 'Labels' },
  { key: 'status', label: 'Status' },
  { key: 'reporter', label: 'Reporter' },
];

export function FieldsMenu({
  value,
  onChange,
  viewMode,
  onViewModeChange,
}: {
  value: VisibleFields;
  onChange: (next: VisibleFields) => void;
  viewMode?: ViewMode;
  onViewModeChange?: (mode: ViewMode) => void;
}) {
  return (
    <Dropdown
      align="right"
      trigger={
        <button className="flex h-7 items-center gap-1.5 rounded-md border border-border bg-surface px-2 text-xs text-text hover:bg-surface-hover">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Fields
        </button>
      }
    >
      {() => (
        <div className="w-60 py-2">
          {/* View Mode Toggle */}
          {viewMode && onViewModeChange && (
            <>
              <div className="px-3 py-2">
                <p className="mb-2 text-xs font-medium text-text-muted">
                  View
                </p>
                <div className="flex gap-1 rounded-lg border border-border p-1 bg-surface-hover/50">
                  <button
                    onClick={() => onViewModeChange('list')}
                    className={cn(
                      'flex flex-1 items-center justify-center gap-1 rounded-md py-1.5 text-xs font-medium transition-colors',
                      viewMode === 'list'
                        ? 'bg-surface text-text shadow-xs'
                        : 'text-text-muted hover:text-text'
                    )}
                  >
                    <List className="h-3.5 w-3.5" />
                    List
                  </button>
                  <button
                    onClick={() => onViewModeChange('board')}
                    className={cn(
                      'flex flex-1 items-center justify-center gap-1 rounded-md py-1.5 text-xs font-medium transition-colors',
                      viewMode === 'board'
                        ? 'bg-surface text-text shadow-xs'
                        : 'text-text-muted hover:text-text'
                    )}
                  >
                    <LayoutGrid className="h-3.5 w-3.5" />
                    Board
                  </button>
                </div>
              </div>
              <div className="my-1.5 border-t border-border" />
            </>
          )}

          {/* Field Toggles */}
          <div className="px-3 py-2">
            <p className="mb-2 text-xs font-medium text-text-muted">
              Fields
            </p>
            <div className="flex flex-col gap-1">
              {FIELD_LABELS.map(({ key, label }) => (
                <label
                  key={key}
                  className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm text-text hover:bg-surface-hover transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={value[key]}
                    onChange={(e) => onChange({ ...value, [key]: e.target.checked })}
                    className="h-3.5 w-3.5 accent-accent"
                  />
                  {label}
                </label>
              ))}
            </div>
          </div>
        </div>
      )}
    </Dropdown>
  );
}
