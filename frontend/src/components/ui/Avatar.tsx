import { cn } from '@/lib/cn';

const PALETTE = [
  'bg-rose-200 text-rose-800',
  'bg-amber-200 text-amber-800',
  'bg-emerald-200 text-emerald-800',
  'bg-sky-200 text-sky-800',
  'bg-violet-200 text-violet-800',
  'bg-pink-200 text-pink-800',
];

function hashName(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return Math.abs(hash);
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

interface AvatarProps {
  name: string;
  src?: string;
  size?: 'xs' | 'sm' | 'md';
  className?: string;
}

const SIZE_CLASSES = {
  xs: 'h-5 w-5 text-[10px]',
  sm: 'h-6 w-6 text-[11px]',
  md: 'h-9 w-9 text-sm',
};

export function Avatar({ name, src, size = 'sm', className }: AvatarProps) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={src}
        alt={name}
        className={cn('rounded-full object-cover shrink-0', SIZE_CLASSES[size], className)}
      />
    );
  }

  const colorClass = PALETTE[hashName(name) % PALETTE.length];

  return (
    <div
      title={name}
      className={cn(
        'flex items-center justify-center rounded-full font-semibold shrink-0',
        SIZE_CLASSES[size],
        colorClass,
        className,
      )}
    >
      {initials(name)}
    </div>
  );
}
