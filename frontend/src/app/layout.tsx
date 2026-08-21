import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/lib/auth-context';
import { ThemeProvider, themeInitScript } from '@/lib/theme-context';

export const metadata: Metadata = {
  title: 'AbleSpace Tasks',
  description: 'Task management system — AbleSpace technical assessment',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the inline script below sets data-theme/data-accent
    // from localStorage before React hydrates, so the attributes React sees on the
    // real DOM can legitimately differ from what it rendered on the server — that's
    // expected here, not a bug, so we tell React not to warn about it.
    <html lang="en" data-theme="light" data-accent="blue" suppressHydrationWarning>
      <head>
        {/* Runs before React hydrates so the stored theme/accent applies on first paint. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider>
          <AuthProvider>{children}</AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
