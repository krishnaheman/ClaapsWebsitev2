import type { Metadata } from 'next';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { site } from '@/content/site';
import { archivo, atkinson } from './fonts';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: `${site.name}: Practical AI built for real business impact`,
    template: `%s | ${site.name}`,
  },
  description:
    'CLAAPS designs, builds and integrates practical AI for business teams—with clear sources and people in charge of key decisions.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${atkinson.variable}`}>
      <body className="flex min-h-screen flex-col bg-surface text-ink">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
