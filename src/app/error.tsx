"use client";

export default function ErrorPage({
  reset,
}: {
  reset: () => void;
}) {
  return (
    <div className="empty-page">
      <h1>SOMETHING WENT WRONG</h1>

      <button className="btn" onClick={reset}>
        TRY AGAIN
      </button>
    </div>
  );
}