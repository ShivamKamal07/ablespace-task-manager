'use client';

import { Dropdown, DropdownItem } from '@/components/ui/Dropdown';
import { StatusPill } from '@/components/ui/StatusPill';
import { STATUS_ORDER, STATUS_LABELS, TaskStatus } from '@/lib/types';

export function StatusDropdown({
  value,
  onChange,
}: {
  value: TaskStatus;
  onChange: (next: TaskStatus) => void;
}) {
  return (
    <Dropdown
      trigger={
        <button className="rounded-md px-1 py-0.5 hover:bg-surface-hover">
          <StatusPill status={value} />
        </button>
      }
    >
      {(close) => (
        <div className="py-1">
          {STATUS_ORDER.map((s) => (
            <DropdownItem
              key={s}
              active={s === value}
              onClick={() => {
                onChange(s);
                close();
              }}
            >
              {STATUS_LABELS[s]}
            </DropdownItem>
          ))}
        </div>
      )}
    </Dropdown>
  );
}
