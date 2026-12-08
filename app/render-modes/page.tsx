import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '渲染模式實驗：revalidate 定時重新產生',
  description:
    '廖哲皓（Howard Liao）的 Next.js 渲染模式實驗頁：用 revalidate = 600 讓靜態頁每 10 分鐘重新產生一次。',
};

// 這一頁是靜態頁，但最多每 10 分鐘在背景重新產生一次
export const revalidate = 600;

const sample = `export const revalidate = 600;

export default function RenderModesPage() {
  const generatedAt = new Date().toLocaleString('zh-TW', {
    timeZone: 'Asia/Taipei',
  });
  return <p>這頁產生於：{generatedAt}</p>;
}`;

export default function RenderModesPage() {
  const generatedAt = new Date().toLocaleString('zh-TW', {
    timeZone: 'Asia/Taipei',
    hour12: false,
  });

  return (
    <>
      <h1>渲染模式實驗</h1>
      <p className="lead">
        這一頁設定了 revalidate = 600，下面的時間是伺服器產生這頁 HTML 的時間。
      </p>

      <div className="box">
        <p style={{ margin: 0 }}>
          這頁產生於（台灣時間）：<strong>{generatedAt}</strong>
        </p>
      </div>

      <h2>怎麼觀察</h2>
      <ol>
        <li>重新整理幾次，時間不會變：你拿到的是快取的靜態頁。</li>
        <li>超過 10 分鐘後再重新整理，第一次仍是舊頁面，同時伺服器在背景重新產生。</li>
        <li>再重新整理一次，就會看到新的時間。</li>
      </ol>

      <h2>和其他頁面的差別</h2>
      <ul>
        <li>筆記頁：建置時產生，部署之前內容都不會變。</li>
        <li>這一頁：靜態頁加上定時重新產生。</li>
        <li>如果頁面讀取 cookies() 或 headers()，就會變成每次請求都產生的動態頁。</li>
      </ul>
      <p>
        說明請看筆記〈
        <Link href="/notes/rendering-modes">渲染模式：靜態、動態與定時重新驗證</Link>〉。
      </p>

      <h2>程式碼</h2>
      <pre>
        <code>{sample}</code>
      </pre>
    </>
  );
}
