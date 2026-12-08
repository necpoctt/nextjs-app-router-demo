import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/lib/site';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    template: `%s｜${site.author}`,
    default: `${site.name}｜${site.author}`,
  },
  description:
    '廖哲皓（Howard Liao）的 Next.js App Router 範例：Server Component、Client Component、渲染模式與 Metadata API 的實作筆記。',
  authors: [{ name: site.author, url: site.authorUrl }],
  verification: { google: '0E98jY6O5tkovSJRyuQf4rmvoRGx3W8EUmng4wB_yiE' },
  openGraph: { type: 'website', locale: 'zh_TW', siteName: site.name },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant-TW">
      <body>
        <header className="site-header">
          <Link href="/" className="brand">
            Next.js App Router 範例
          </Link>
          <nav>
            <Link href="/notes">筆記</Link>
            <Link href="/render-modes">渲染模式</Link>
            <Link href="/about">關於</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          作者：<a href={site.authorUrl}>{site.author}</a>・<a href={site.repoUrl}>原始碼</a>
        </footer>
      </body>
    </html>
  );
}
