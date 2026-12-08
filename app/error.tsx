'use client';

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="box">
      <h1>發生錯誤</h1>
      <p>這一頁暫時無法顯示。</p>
      <button type="button" onClick={() => reset()}>
        重試
      </button>
    </div>
  );
}
