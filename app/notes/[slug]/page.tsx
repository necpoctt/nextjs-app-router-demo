import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getNote, notes } from '@/lib/notes';
import { site } from '@/lib/site';
import { LikeButton } from '@/components/LikeButton';

type Props = { params: Promise<{ slug: string }> };

// 建置時就產生每一篇筆記的 HTML
export function generateStaticParams() {
  return notes.map((n) => ({ slug: n.slug }));
}

// 列表以外的網址一律 404
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) return {};
  return {
    title: note.title,
    description: note.summary,
    alternates: { canonical: `/notes/${note.slug}` },
    openGraph: { type: 'article', title: note.title, description: note.summary },
  };
}

export default async function NotePage({ params }: Props) {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) notFound();

  const index = notes.findIndex((n) => n.slug === note.slug);
  const prev = notes[index - 1];
  const next = notes[index + 1];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: note.title,
    description: note.summary,
    datePublished: note.date,
    inLanguage: 'zh-Hant-TW',
    author: { '@type': 'Person', name: site.author, url: site.authorUrl },
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <p className="meta">
        <Link href="/notes">筆記</Link> ・ {note.date} ・ {site.author}
      </p>
      <h1>{note.title}</h1>
      <p className="lead">{note.summary}</p>

      {note.sections.map((s) => (
        <section key={s.heading}>
          <h2>{s.heading}</h2>
          {s.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {s.code && (
            <pre>
              <code>{s.code}</code>
            </pre>
          )}
        </section>
      ))}

      <p>
        <LikeButton slug={note.slug} />
      </p>

      <nav className="pager">
        {prev ? <Link href={`/notes/${prev.slug}`}>← {prev.title}</Link> : <span />}
        {next ? <Link href={`/notes/${next.slug}`}>{next.title} →</Link> : <span />}
      </nav>
    </article>
  );
}
