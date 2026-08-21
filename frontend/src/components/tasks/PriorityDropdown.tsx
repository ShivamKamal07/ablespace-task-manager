'use client';

import { Dropdown, DropdownItem } from '@/components/ui/Dropdown';
import { PriorityBadge } from '@/components/ui/PriorityBadge';
import { PRIORITY_ORDER, PRIORITY_LABELS, TaskPriority } from '@/lib/types';

export function PriorityDropdown({
  value,
  onChange,
}: {
  value: TaskPriority;
  onChange: (next: TaskPriority) => void;
}) {
  return (
    <Dropdown trigger={<button className="rounded-md px-1 py-0.5 hover:bg-surface-hover"><PriorityBadge priority={value} /></button>}>
      {(close) => (
        <div className="py-1">
          {PRIORITY_ORDER.map((p) => (
            <DropdownItem
              key={p}
              active={p === value}
              onClick={() => {
                onChange(p);
                close();
              }}
            >
              {PRIORITY_LABELS[p]}
            </DropdownItem>
          ))}
        </div>
      )}
    </Dropdown>
  );
}
