import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Notion Todo',
  description: 'Une application Todo moderne avec filtres, dark mode et sauvegarde locale.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className="bg-[#f8fafc] text-slate-900 transition-colors duration-300 selection:bg-sky-300 selection:text-slate-950 dark:bg-slate-950 dark:text-slate-100">
        {children}
      </body>
    </html>
  );
}
