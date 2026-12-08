import Link from 'next/link';
import { notes } from '@/lib/notes';
import { site } from '@/lib/site';

export default function HomePage() {
  return (
    <>
      <h1>Next.js App Router 範例</h1>
      <p className="lead">
        這是廖哲皓（Howard Liao）用 Next.js 16 App Router 做的小網站。網站本身就是範例：每一頁用到的
        Server Component、Client Component、渲染模式和 Metadata API，都在筆記裡說明。
      </p>

      <h2>這個網站示範了什麼</h2>
      <ul>
        <li>資料夾即路由、動態路由與共用 layout</li>
        <li>預設的 Server Component，只有按鈕是 Client Component</li>
        <li>筆記頁在建置時產生（generateStaticParams），「渲染模式」頁每 10 分鐘重新產生</li>
        <li>每頁獨立的 title、description，自動產生 sitemap.xml 與 robots.txt</li>
        <li>loading.tsx、error.tsx 與 404 頁面</li>
      </ul>

      <h2>最新筆記</h2>
      <ul className="card-list">
        {notes.slice(0, 3).map((n) => (
          <li key={n.slug} className="card">
            <h3>
              <Link href={`/notes/${n.slug}`}>{n.title}</Link>
            </h3>
            <p>{n.summary}</p>
          </li>
        ))}
      </ul>
      <p>
        <Link href="/notes">看全部 {notes.length} 篇筆記 →</Link>
      </p>

      <h2>原始碼</h2>
      <p>
        程式碼放在 <a href={site.repoUrl}>GitHub</a>。作者的其他作品與文章請看
        <a href={site.authorUrl}>個人網站</a>。
      </p>
    </>
  );
}
