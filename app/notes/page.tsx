import type { Metadata } from 'next';
import Link from 'next/link';
import { notes } from '@/lib/notes';

export const metadata: Metadata = {
  title: 'App Router 筆記',
  description:
    '廖哲皓（Howard Liao）整理的 Next.js App Router 筆記：路由、Server Component、Client Component、渲染模式與 SEO。',
};

export default function NotesPage() {
  return (
    <>
      <h1>App Router 筆記</h1>
      <p className="lead">這個列表是 Server Component，資料只在伺服器讀取。</p>
      <ul className="card-list">
        {notes.map((n) => (
          <li key={n.slug} className="card">
            <h3>
              <Link href={`/notes/${n.slug}`}>{n.title}</Link>
            </h3>
            <p>{n.summary}</p>
            <div className="tags">
              {n.tags.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
