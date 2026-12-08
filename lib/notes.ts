export type Section = {
  heading: string;
  paragraphs: string[];
  code?: string;
};

export type Note = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  tags: string[];
  sections: Section[];
};

export const notes: Note[] = [
  {
    slug: 'folders-are-routes',
    title: '資料夾就是路由：App Router 的檔案結構',
    summary: 'app 資料夾裡的每個資料夾對應一段網址，page.tsx 決定這段網址顯示什麼，layout.tsx 決定共用的外框。',
    date: '2026-12-08',
    tags: ['路由', '檔案結構'],
    sections: [
      {
        heading: '一個資料夾，一段網址',
        paragraphs: [
          'App Router 不需要另外寫路由設定。app 底下的資料夾名稱就是網址，資料夾裡放 page.tsx，這個網址才會有頁面。',
          '這個範例網站本身就是這樣組成的：首頁、筆記列表、筆記內頁、渲染模式和關於頁，各自是一個資料夾。',
        ],
        code: `app/
  layout.tsx            // 全站外框：頁首、頁尾
  page.tsx              // /
  notes/
    page.tsx            // /notes
    [slug]/
      page.tsx          // /notes/folders-are-routes
      loading.tsx       // 載入中畫面
  render-modes/
    page.tsx            // /render-modes
  about/
    page.tsx            // /about`,
      },
      {
        heading: '動態路由用中括號',
        paragraphs: [
          '[slug] 這種資料夾代表「這段網址是參數」。在 Next.js 15 之後，page 收到的 params 是 Promise，要先 await 才能拿到值。',
        ],
        code: `export default async function NotePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  // 用 slug 找資料…
}`,
      },
      {
        heading: 'layout 不會重新渲染',
        paragraphs: [
          '在同一個 layout 底下切換頁面時，layout 會保留，只有 page 的部分換掉。頁首的狀態、捲動位置不會因為換頁被重設，這是 App Router 和舊的 pages 資料夾很大的不同。',
        ],
      },
    ],
  },
  {
    slug: 'server-components',
    title: 'Server Component：預設在伺服器執行的元件',
    summary: 'app 資料夾裡的元件預設都是 Server Component，可以直接 await 資料，程式碼不會送到瀏覽器。',
    date: '2026-12-08',
    tags: ['Server Component', '效能'],
    sections: [
      {
        heading: '直接 await，不用 useEffect',
        paragraphs: [
          'Server Component 是 async 函式，可以在元件裡直接讀資料庫或呼叫 API。資料拿到後在伺服器組好 HTML，瀏覽器收到的是已經有內容的頁面。',
          '這個網站的筆記列表就是 Server Component：筆記資料只在伺服器讀，瀏覽器下載的 JavaScript 裡沒有這份資料的讀取程式。',
        ],
        code: `// app/notes/page.tsx
import { notes } from '@/lib/notes';

export default function NotesPage() {
  return (
    <ul>
      {notes.map((n) => (
        <li key={n.slug}>{n.title}</li>
      ))}
    </ul>
  );
}`,
      },
      {
        heading: '什麼時候不能用',
        paragraphs: [
          'Server Component 不能用 useState、useEffect、onClick，也不能碰 window、localStorage 這些瀏覽器 API。需要這些功能時，把那一小塊拆成 Client Component。',
        ],
      },
      {
        heading: '好處不只是 SEO',
        paragraphs: [
          '搜尋引擎拿到的 HTML 有完整內容是一個好處，但我覺得更大的好處是 bundle 變小：大型的 Markdown 解析、日期格式化套件留在伺服器，不會拖慢使用者的手機。',
        ],
      },
    ],
  },
  {
    slug: 'client-components',
    title: "Client Component：'use client' 越往葉子放越好",
    summary: "需要互動的元件才加 'use client'。把它放在元件樹的末端，送到瀏覽器的 JavaScript 就會很少。",
    date: '2026-12-08',
    tags: ['Client Component', '互動'],
    sections: [
      {
        heading: "'use client' 是一條邊界",
        paragraphs: [
          "檔案最上面寫 'use client'，代表這個元件和它 import 的東西都會打包進瀏覽器的 JavaScript。它不是「這個元件在瀏覽器跑」而已，而是「從這裡往下都是瀏覽器的範圍」。",
        ],
        code: `'use client';
import { useState } from 'react';

export function LikeButton() {
  const [liked, setLiked] = useState(false);
  return (
    <button onClick={() => setLiked(!liked)}>
      {liked ? '已收藏' : '收藏這篇'}
    </button>
  );
}`,
      },
      {
        heading: '放在葉子節點',
        paragraphs: [
          "每篇筆記下方的「收藏這篇」按鈕就是 Client Component，整個筆記頁其他部分都還是 Server Component。如果把 'use client' 寫在整個頁面上，文章內容也會跟著打包進 JavaScript，就失去 Server Component 的好處。",
        ],
      },
      {
        heading: 'Server Component 可以當 children 傳進去',
        paragraphs: [
          'Client Component 不能 import Server Component，但可以透過 children 接收。需要在外層包一個有狀態的容器（例如可收合的區塊）時，用這個方式就不必把裡面的內容也變成 Client Component。',
        ],
      },
    ],
  },
  {
    slug: 'rendering-modes',
    title: '渲染模式：靜態、動態與定時重新驗證',
    summary: 'Next.js 會依頁面用到的東西決定在建置時還是請求時產生 HTML，也可以用 revalidate 定時更新靜態頁。',
    date: '2026-12-08',
    tags: ['SSG', 'ISR', 'SSR'],
    sections: [
      {
        heading: '三種常見情況',
        paragraphs: [
          '靜態：建置時產生，適合文章、說明頁。這個網站的筆記頁都是靜態頁。',
          '動態：每次請求才產生，頁面用到 cookies()、headers() 或搜尋參數時就會變成動態。',
          '定時重新驗證：先用靜態頁回應，超過設定秒數後，下一次請求會在背景重新產生。',
        ],
      },
      {
        heading: '用 revalidate 設定更新頻率',
        paragraphs: [
          '「渲染模式」那一頁設定了 revalidate = 600，頁面上的產生時間最多每 10 分鐘更新一次。重新整理幾次會看到時間不變，過一陣子再看才會變。',
        ],
        code: `// app/render-modes/page.tsx
export const revalidate = 600;

export default function Page() {
  const generatedAt = new Date().toISOString();
  return <p>這頁產生於 {generatedAt}</p>;
}`,
      },
      {
        heading: '把快取設定寫清楚',
        paragraphs: [
          '不同版本的 Next.js 對 fetch 預設是否快取有過調整。我的習慣是在重要的資料請求上明確寫出 cache 或 revalidate，看程式就知道這頁多久更新一次，升級時也比較不會出意外。',
        ],
      },
    ],
  },
  {
    slug: 'metadata-api',
    title: 'Metadata API：每一頁都有自己的標題與描述',
    summary: '用 metadata 和 generateMetadata 設定 title、description 與 Open Graph，sitemap 和 robots 也能用程式產生。',
    date: '2026-12-08',
    tags: ['SEO', 'Metadata'],
    sections: [
      {
        heading: '靜態頁用 metadata，動態頁用 generateMetadata',
        paragraphs: [
          '固定內容的頁面直接匯出 metadata 物件。筆記內頁這種每頁內容不同的，用 generateMetadata 依參數產生。',
        ],
        code: `export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = getNote(slug);
  return {
    title: note.title,
    description: note.summary,
  };
}`,
      },
      {
        heading: 'title 範本',
        paragraphs: [
          '在根 layout 設定 title.template，子頁面只要給自己的標題，就會自動接上網站名稱。這個網站每一頁的標題後面都會接上作者名字，就是這樣做的。',
        ],
        code: `export const metadata = {
  title: {
    template: '%s｜廖哲皓 Howard Liao',
    default: 'Next.js App Router 範例｜廖哲皓 Howard Liao',
  },
};`,
      },
      {
        heading: 'sitemap.ts 與 robots.ts',
        paragraphs: [
          'app 底下放 sitemap.ts 和 robots.ts，Next.js 會產生 /sitemap.xml 和 /robots.txt。筆記新增時 sitemap 會跟著更新，不用手動維護。',
        ],
      },
    ],
  },
  {
    slug: 'loading-and-error',
    title: 'loading.tsx 與 error.tsx：載入中與錯誤畫面',
    summary: '在路由資料夾放 loading.tsx、error.tsx，Next.js 會自動包成 Suspense 和 Error Boundary。',
    date: '2026-12-08',
    tags: ['Suspense', '錯誤處理'],
    sections: [
      {
        heading: '不用自己寫 Suspense',
        paragraphs: [
          'loading.tsx 會在頁面資料還沒準備好時顯示。它的範圍是所在的資料夾，所以可以只替筆記內頁做一個骨架畫面，其他頁面不受影響。',
        ],
        code: `// app/notes/[slug]/loading.tsx
export default function Loading() {
  return <p>筆記載入中…</p>;
}`,
      },
      {
        heading: "error.tsx 一定要是 Client Component",
        paragraphs: [
          "error.tsx 會收到 error 和 reset 兩個參數，reset 可以讓使用者重試。因為要處理點擊，所以檔案一定要加 'use client'。",
        ],
      },
      {
        heading: '找不到頁面用 notFound()',
        paragraphs: [
          '網址的 slug 找不到資料時，呼叫 notFound()，Next.js 會顯示 not-found.tsx 並回傳 404 狀態碼。這對 SEO 很重要：不存在的頁面不應該回 200。',
        ],
      },
    ],
  },
];

export function getNote(slug: string) {
  return notes.find((n) => n.slug === slug);
}
