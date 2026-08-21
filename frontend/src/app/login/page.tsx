'use client';

import { useState } from 'react';
import { Triangle } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { Button } from '@/components/ui/Button';
import { ApiError } from '@/lib/api';

export default function LoginPage() {
  const { loginAsGuest } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGuestLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      await loginAsGuest();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not start a guest session.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-surface px-4">
      <div className="flex items-center gap-2 text-text">
        <Triangle className="h-5 w-5 fill-text" />
        <span className="font-semibold">Pyramid</span>
      </div>

      <div className="w-full max-w-[384px] rounded-[22px] border border-border bg-surface p-5 shadow-xs">
        <div className="mb-5 text-center">
          <h1 className="text-base font-semibold text-text">Let&apos;s get back on track</h1>
          <p className="mt-1 text-sm text-text-muted">
            Enter your email below to login to your account.
          </p>
        </div>

        <div className="flex flex-col gap-2.5">
          <Button
            variant="primary"
            className="h-8 w-full rounded-full bg-neutral-900 text-xs text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
            onClick={handleGuestLogin}
            disabled={loading}
          >
            {loading ? 'Signing in…' : 'Continue as Guest'}
          </Button>

          <Button
            variant="secondary"
            className="h-8 w-full rounded-full text-xs"
            disabled
            title="Google sign-in isn't wired up in this assessment build — see README"
          >
            <GoogleIcon />
            Login with Google
          </Button>
        </div>

        {error && <p className="mt-4 text-center text-xs text-red-600">{error}</p>}

        <p className="mt-5 text-center text-[10px] leading-4 text-text-subtle">
          By continuing, you agree to our{' '}
          <a href="#" className="underline hover:text-text-muted">
            Terms of Service
          </a>{' '}
          and{' '}
          <a href="#" className="underline hover:text-text-muted">
            Privacy Policy
          </a>
        </p>
      </div>
    </main>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.28 1.48-1.13 2.73-2.4 3.58v2.98h3.89c2.28-2.1 3.53-5.2 3.53-8.8z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.89-2.98c-1.08.72-2.45 1.15-4.04 1.15-3.11 0-5.74-2.1-6.68-4.92H1.3v3.07C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.32 14.34c-.24-.72-.38-1.49-.38-2.34s.14-1.62.38-2.34V6.59H1.3A11.96 11.96 0 0 0 0 12c0 1.93.46 3.76 1.3 5.41l4.02-3.07z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.6 4.58 1.79l3.44-3.44C17.94 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.3 6.59l4.02 3.07C6.26 6.85 8.89 4.75 12 4.75z"
      />
    </svg>
  );
}
