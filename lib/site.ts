export const site = {
  // 部署到 Vercel 後，若網址不同，改這一行即可
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://nextjs-app-router-necpoctt.vercel.app',
  name: 'Next.js App Router 範例',
  author: '廖哲皓 Howard Liao',
  authorUrl: 'https://necpoctt.github.io/',
  repoUrl: 'https://github.com/necpoctt/nextjs-app-router-demo',
};

export function pageTitle(title: string) {
  return `${title}｜${site.author}`;
}
