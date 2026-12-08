import type { Metadata } from 'next';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: '關於這個範例',
  description:
    '關於廖哲皓（Howard Liao）的 Next.js App Router 範例網站：使用的技術、檔案結構與原始碼。',
};

export default function AboutPage() {
  return (
    <>
      <h1>關於這個範例</h1>
      <p>
        我是廖哲皓（Howard Liao），台北的 Principal Engineer，寫前端 14 年以上，React、Vue、Angular
        都在正式專案用過。這個網站是我整理 Next.js App Router 觀念時做的範例，內容和程式碼都公開。
      </p>

      <h2>使用的技術</h2>
      <ul>
        <li>Next.js 16（App Router）</li>
        <li>React 19、TypeScript</li>
        <li>部署在 Vercel</li>
      </ul>

      <h2>相關連結</h2>
      <ul>
        <li>
          <a href={site.repoUrl}>GitHub 原始碼</a>
        </li>
        <li>
          <a href={site.authorUrl}>個人網站：作品與文章</a>
        </li>
        <li>
          <a href="https://medium.com/@necpoctt">Medium 技術文章</a>
        </li>
      </ul>
    </>
  );
}
