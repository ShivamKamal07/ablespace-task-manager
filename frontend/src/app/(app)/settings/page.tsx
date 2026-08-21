'use client';

import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Check, Moon, Sun, User as UserIcon, Palette } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { useTheme } from '@/lib/theme-context';
import { api, ApiError } from '@/lib/api';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { cn } from '@/lib/cn';
import { ColorMode } from '@/lib/types';

type Tab = 'profile' | 'theme' | 'color';

const COLOR_MODES: { value: ColorMode; label: string; swatch: string }[] = [
  { value: 'amber', label: 'Amber', swatch: 'bg-amber-600' },
  { value: 'blue', label: 'Blue', swatch: 'bg-blue-600' },
  { value: 'pink', label: 'Pink', swatch: 'bg-pink-600' },
  { value: 'rose', label: 'Rose', swatch: 'bg-rose-600' },
  { value: 'emerald', label: 'Emerald', swatch: 'bg-emerald-600' },
  { value: 'black', label: 'Black', swatch: 'bg-neutral-900 dark:bg-neutral-100' },
];

export default function SettingsPage() {
  const { user, refreshUser } = useAuth();
  const { theme, colorMode, setTheme, setColorMode } = useTheme();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('profile');

  const [fullName, setFullName] = useState('');
  const [title, setTitle] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!user) return;
    setFullName(user.fullName || '');
    setTitle(user.title || '');
    setUsername(user.username || '');
    setEmail(user.email || '');
  }, [user]);

  if (!user) return null;

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    try {
      await api.patch('/users/me', { fullName, title, username, email: email || undefined });
      await refreshUser();
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (error) {
      if (error instanceof ApiError && (error.status === 401 || error.status === 404)) {
        await refreshUser();
        return;
      }
      throw error;
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 lg:px-10 lg:py-8">
      <button
        onClick={() => router.back()}
        className="mb-7 flex items-center gap-1.5 text-xs text-text-muted hover:text-text"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to app
      </button>

      <div className="flex flex-col gap-8 sm:flex-row">
        <nav className="flex shrink-0 flex-row gap-1 sm:w-40 sm:flex-col">
          <TabButton icon={<UserIcon className="h-4 w-4" />} label="Profile" active={tab === 'profile'} onClick={() => setTab('profile')} />
          <TabButton icon={<Sun className="h-4 w-4" />} label="Theme" active={tab === 'theme'} onClick={() => setTab('theme')} />
          <TabButton icon={<Palette className="h-4 w-4" />} label="Color" active={tab === 'color'} onClick={() => setTab('color')} />
        </nav>

        <div className="flex-1">
          {tab === 'profile' && (
            <div className="rounded-card border border-border bg-surface p-4 sm:p-5">
              <h2 className="mb-4 text-sm font-semibold text-text">Profile</h2>
              <form onSubmit={handleSaveProfile} className="flex flex-col gap-0">
                <div className="flex items-center justify-between">
                  <label className="text-sm text-text-muted">Profile picture</label>
                  <Avatar name={fullName || 'Guest'} src={user.avatarUrl} size="md" />
                </div>

                <Field label="Email">
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                </Field>

                <Field label="Full name">
                  <Input value={fullName} onChange={(e) => setFullName(e.target.value)} />
                </Field>

                <Field label="Title" hint="Your job title or role">
                  <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Designer" />
                </Field>

                <Field label="Username" hint="One word, like a nickname or first name">
                  <Input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Dexuser" />
                </Field>

                <div className="mt-5 flex items-center gap-3">
                  <Button type="submit" size="sm" disabled={saving}>
                    {saving ? 'Saving…' : 'Save changes'}
                  </Button>
                  {saved && (
                    <span className="flex items-center gap-1 text-xs text-emerald-600">
                      <Check className="h-3.5 w-3.5" /> Saved
                    </span>
                  )}
                </div>
              </form>
            </div>
          )}

          {tab === 'theme' && (
            <div className="rounded-card border border-border bg-surface p-5">
              <h2 className="mb-4 text-base font-semibold text-text">Theme</h2>
              <div className="grid grid-cols-2 gap-3">
                <ThemeCard
                  label="Light"
                  icon={<Sun className="h-5 w-5" />}
                  active={theme === 'light'}
                  onClick={() => setTheme('light')}
                />
                <ThemeCard
                  label="Dark"
                  icon={<Moon className="h-5 w-5" />}
                  active={theme === 'dark'}
                  onClick={() => setTheme('dark')}
                />
              </div>
            </div>
          )}

          {tab === 'color' && (
            <div className="rounded-card border border-border bg-surface p-5">
              <h2 className="mb-4 text-base font-semibold text-text">Color Mode</h2>
              <div className="grid grid-cols-3 gap-3">
                {COLOR_MODES.map((mode) => (
                  <button
                    key={mode.value}
                    onClick={() => setColorMode(mode.value)}
                    className={cn(
                      'flex flex-col items-center gap-2 rounded-lg border p-4 text-sm',
                      colorMode === mode.value ? 'border-accent' : 'border-border hover:bg-surface-hover',
                    )}
                  >
                    <span className={cn('h-6 w-6 rounded-full', mode.swatch)} />
                    <span className="text-text">{mode.label}</span>
                    {colorMode === mode.value && <Check className="h-3.5 w-3.5 text-accent" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function TabButton({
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
      className={cn(
        'flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium',
        active ? 'bg-accent-soft text-accent' : 'text-text-muted hover:bg-surface-hover hover:text-text',
      )}
    >
      {icon}
      {label}
    </button>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1 border-b border-border pb-4 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
      <div>
        <p className="text-sm text-text">{label}</p>
        {hint && <p className="text-xs text-text-subtle">{hint}</p>}
      </div>
      <div className="w-full sm:w-56">{children}</div>
    </div>
  );
}

function ThemeCard({
  label,
  icon,
  active,
  onClick,
}: {
  label: string;
  icon: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex items-center justify-center gap-2 rounded-lg border p-4 text-sm font-medium',
        active ? 'border-accent text-accent' : 'border-border text-text-muted hover:bg-surface-hover',
      )}
    >
      {icon}
      {label}
      {active && <Check className="h-3.5 w-3.5" />}
    </button>
  );
}
