export default function Pagination({ pagination, onChange }) {
  if (!pagination || pagination.totalPages <= 1) return null;
  const { page, totalPages, hasNextPage, hasPreviousPage } = pagination;
  return (
    <div className="row center">
      <button disabled={!hasPreviousPage} onClick={() => onChange(page - 1)}>Previous</button>
      <span>Page {page} of {totalPages}</span>
      <button disabled={!hasNextPage} onClick={() => onChange(page + 1)}>Next</button>
    </div>
  );
}