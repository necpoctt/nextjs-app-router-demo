'use client';

import { useEffect, useState } from 'react';

// 整個筆記頁只有這個按鈕是 Client Component
export function LikeButton({ slug }: { slug: string }) {
  const key = `liked:${slug}`;
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    setLiked(localStorage.getItem(key) === '1');
  }, [key]);

  function toggle() {
    const nextValue = !liked;
    setLiked(nextValue);
    localStorage.setItem(key, nextValue ? '1' : '0');
  }

  return (
    <button type="button" aria-pressed={liked} onClick={toggle}>
      {liked ? '★ 已收藏（存在這台瀏覽器）' : '☆ 收藏這篇'}
    </button>
  );
}
