
export default function StatusMsg({ Children, onRetry }) {
  return (
    <div>
      <p>{Children}</p>

      {onRetry && <button onClick={onRetry}>Try Again</button>}
    </div>
  );
}
