import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '找不到這一頁',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <h1>找不到這一頁</h1>
      <p>
        網址可能打錯了。回到 <Link href="/">首頁</Link> 或看 <Link href="/notes">全部筆記</Link>。
      </p>
    </>
  );
}
