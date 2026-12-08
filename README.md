# Next.js App Router 範例｜廖哲皓 Howard Liao

廖哲皓（Howard Liao）用 Next.js 16 App Router 做的小網站。網站本身就是範例：每一頁用到的 Server Component、Client Component、渲染模式和 Metadata API，都在網站的筆記裡說明。

線上展示：https://nextjs-app-router-necpoctt.vercel.app/

## 示範內容

- 資料夾即路由、動態路由 `[slug]` 與共用 `layout.tsx`
- 預設的 Server Component，只有「收藏這篇」按鈕是 Client Component（`'use client'`）
- 筆記頁用 `generateStaticParams` 在建置時產生，`dynamicParams = false` 讓其他網址回 404
- 「渲染模式」頁用 `revalidate = 600` 每 10 分鐘重新產生
- `metadata`、`generateMetadata`、title 範本，以及 `sitemap.ts`、`robots.ts`
- `loading.tsx`、`error.tsx`、`not-found.tsx`

## 檔案結構

```
app/
  layout.tsx
  page.tsx                 // /
  notes/
    page.tsx               // /notes
    [slug]/
      page.tsx             // /notes/:slug
      loading.tsx
  render-modes/page.tsx    // /render-modes
  about/page.tsx           // /about
  error.tsx
  not-found.tsx
  sitemap.ts
  robots.ts
components/LikeButton.tsx  // 唯一的 Client Component
lib/notes.ts               // 筆記資料
lib/site.ts                // 網站網址與作者
```

## 本機執行

```bash
npm install
npm run dev
```

## 技術

Next.js 16、React 19、TypeScript，部署在 Vercel。

## 作者

廖哲皓 Howard Liao，台北的 Principal Engineer，寫前端 14 年以上。

- 個人網站：https://necpoctt.github.io/
- Medium：https://medium.com/@necpoctt
