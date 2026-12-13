export default function Pagination({ page, totalPages, onPageChange }) {
  return (
    <div>
      <button onClick={() => onPageChange(page - 1)}> prev</button>
      <span>
        page{page} of {totalPages}
      </span>
      <button onClick={() => onPageChange(page + 1)}> next</button>
    </div>
  );
}
