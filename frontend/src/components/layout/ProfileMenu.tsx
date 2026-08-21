'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronDown, ChevronRight, Moon, Palette, Settings, Sun, LogOut } from 'lucide-react';
import { Avatar } from '@/components/ui/Avatar';
import { useAuth } from '@/lib/auth-context';
import { useTheme } from '@/lib/theme-context';
import { cn } from '@/lib/cn';
import { ColorMode } from '@/lib/types';

const COLOR_MODES: { value: ColorMode; label: string; swatch: string }[] = [
  { value: 'amber', label: 'Amber', swatch: 'bg-amber-600' },
  { value: 'blue', label: 'Blue', swatch: 'bg-blue-600' },
  { value: 'pink', label: 'Pink', swatch: 'bg-pink-600' },
  { value: 'rose', label: 'Rose', swatch: 'bg-rose-600' },
  { value: 'emerald', label: 'Emerald', swatch: 'bg-emerald-600' },
  { value: 'black', label: 'Black', swatch: 'bg-neutral-900 dark:bg-neutral-100' },
];

export function ProfileMenu() {
  const { user, logout } = useAuth();
  const { theme, colorMode, setTheme, setColorMode } = useTheme();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [submenu, setSubmenu] = useState<'theme' | 'color' | null>(null);

  if (!user) return null;

  const close = () => {
    setOpen(false);
    setSubmenu(null);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left hover:bg-surface-hover"
      >
        <Avatar name={user.fullName} src={user.avatarUrl} size="sm" />
        <span className="flex-1 truncate text-sm font-medium text-text">{user.fullName}</span>
        <ChevronDown className="h-3.5 w-3.5 text-text-muted" />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-30" onClick={close} />
          <div className="absolute left-0 top-full z-40 mt-1 w-56 rounded-lg border border-border bg-surface py-1 shadow-panel">
            <MenuRow
              icon={<Sun className="h-4 w-4" />}
              label="Change Theme"
              hasSubmenu
              onClick={() => setSubmenu(submenu === 'theme' ? null : 'theme')}
            />
            {submenu === 'theme' && (
              <div className="border-t border-border py-1">
                <ThemeOption
                  icon={<Sun className="h-4 w-4" />}
                  label="Light"
                  active={theme === 'light'}
                  onClick={() => setTheme('light')}
                />
                <ThemeOption
                  icon={<Moon className="h-4 w-4" />}
                  label="Dark"
                  active={theme === 'dark'}
                  onClick={() => setTheme('dark')}
                />
              </div>
            )}

            <MenuRow
              icon={<Palette className="h-4 w-4" />}
              label="Color Mode"
              hasSubmenu
              onClick={() => setSubmenu(submenu === 'color' ? null : 'color')}
            />
            {submenu === 'color' && (
              <div className="border-t border-border py-1">
                {COLOR_MODES.map((mode) => (
                  <ThemeOption
                    key={mode.value}
                    icon={<span className={cn('h-3.5 w-3.5 rounded-full', mode.swatch)} />}
                    label={mode.label}
                    active={colorMode === mode.value}
                    onClick={() => setColorMode(mode.value)}
                  />
                ))}
              </div>
            )}

            <div className="border-t border-border py-1">
              <MenuRow
                icon={<Settings className="h-4 w-4" />}
                label="Settings"
                onClick={() => {
                  router.push('/settings');
                  close();
                }}
              />
              <MenuRow
                icon={<LogOut className="h-4 w-4" />}
                label="Log out"
                onClick={() => {
                  logout();
                  close();
                }}
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function MenuRow({
  icon,
  label,
  onClick,
  hasSubmenu,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  hasSubmenu?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-2 px-3 py-2 text-sm text-text hover:bg-surface-hover"
    >
      {icon}
      <span className="flex-1 text-left">{label}</span>
      {hasSubmenu && <ChevronRight className="h-3.5 w-3.5 text-text-subtle" />}
    </button>
  );
}

function ThemeOption({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-2 px-3 py-2 pl-6 text-sm text-text hover:bg-surface-hover"
    >
      {icon}
      <span className="flex-1 text-left">{label}</span>
      {active && <span className="text-accent">✓</span>}
    </button>
  );
}
