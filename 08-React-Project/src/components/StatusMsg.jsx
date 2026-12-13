export default function StatusMsg({ children, onRetry }) {
  return (
    <div>
      <p>{children}</p>

      {onRetry && <button onClick={onRetry}>Try Again</button>}
    </div>
  );
}
