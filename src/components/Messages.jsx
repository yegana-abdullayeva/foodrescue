export function Loading() {
  return <p className="message" role="status">Loading...</p>;
}

export function Empty({ text }) {
  return <p className="message">{text}</p>;
}

export function ErrorMessage({ text, onRetry }) {
  if (!text) return null;
  return (
    <div className="message error" role="alert">
      {text} {onRetry && <button onClick={onRetry}>Try again</button>}
    </div>
  );
}