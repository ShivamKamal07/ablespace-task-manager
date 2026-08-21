'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronsUpDown, LayoutGrid, FolderKanban, X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { ProfileMenu } from './ProfileMenu';

const NAV_ITEMS = [
  { href: '/tasks', label: 'Tasks', icon: LayoutGrid },
  { href: '/projects', label: 'Projects', icon: FolderKanban },
];

export function Sidebar({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-[236px] flex-col border-r border-border bg-surface">
      <div className="flex items-center justify-between px-4 pt-4">
        <ProfileMenu />
        {onClose && (
          <button
            onClick={onClose}
            className="rounded-md p-1.5 text-text-muted hover:bg-surface-hover lg:hidden"
            aria-label="Close menu"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="mt-7 flex items-center justify-between px-5">
        <p className="text-xs font-medium text-text">
          Workspace
        </p>
        <ChevronsUpDown className="h-3 w-3 text-text-subtle" />
      </div>

      <nav className="mt-1 flex flex-col gap-0.5 px-3">
        {NAV_ITEMS.map((item) => {
          const active = pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                'flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors',
                active
                  ? 'bg-surface-hover text-text'
                  : 'text-text hover:bg-surface-hover',
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto p-4 text-[10px] text-text-subtle">AbleSpace Tasks</div>
    </aside>
  );
}
