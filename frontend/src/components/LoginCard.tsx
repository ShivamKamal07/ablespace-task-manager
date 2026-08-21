type LoginCardProps = {
  onGuestLogin: () => void;
  onGoogleLogin: () => void;
};

export default function LoginCard({ onGuestLogin, onGoogleLogin }: LoginCardProps) {
  return (
    <div className="flex w-[384px] flex-col items-center gap-6 rounded-xl border border-[#E5E5E5] bg-white p-6 shadow-sm">
      <div className="text-center">
        <h1 className="text-lg font-semibold text-[#0A0A0A]">
          Let&apos;s get back on track
        </h1>
      </div>

      <p className="text-center text-sm font-normal text-[#6B7280]">
        Enter your email below to login to your account.
      </p>

      <button
        type="button"
        onClick={onGuestLogin}
        className="w-full rounded-lg bg-[#000000] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1A1A1A]"
      >
        Continue as Guest
      </button>

      <button
        type="button"
        onClick={onGoogleLogin}
        className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#E5E5E5] bg-white px-4 py-2.5 text-sm font-medium text-[#0A0A0A] transition-colors hover:bg-[#F5F5F5]"
      >
        <GoogleGIcon />
        <span>Login with Google</span>
      </button>
    </div>
  );
}

function GoogleGIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
      <path
        d="M21.6 12.23c0-.75-.07-1.47-.2-2.17H12v4.11h5.39a4.6 4.6 0 0 1-1.99 3.02v2.5h3.22c1.88-1.73 2.98-4.28 2.98-7.46Z"
        fill="#4285F4"
      />
      <path
        d="M12 22c2.7 0 4.96-.9 6.61-2.44l-3.22-2.5c-.9.6-2.05.96-3.39.96-2.61 0-4.82-1.76-5.6-4.13H.7v2.62A10 10 0 0 0 12 22Z"
        fill="#34A853"
      />
      <path
        d="M6.4 18.89A6 6 0 0 1 5.8 16.1V13.5H2.67a9.95 9.95 0 0 0 0 8.9L6.4 18.89Z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.98c1.48 0 2.81.51 3.86 1.51l2.9-2.9A9.95 9.95 0 0 0 12 2a10 10 0 0 0-9.3 5.5L6.4 10.1A6 6 0 0 1 12 5.98Z"
        fill="#EA4335"
      />
    </svg>
  );
}
