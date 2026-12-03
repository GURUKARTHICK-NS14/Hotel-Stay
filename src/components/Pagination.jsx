export default function Pagination({ page, totalItems, perPage, onChange }) {
  const totalPages = Math.ceil(totalItems / perPage);
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className="pagination" aria-label="Pagination">
      <button className="btn" disabled={page === 1} onClick={() => onChange(page - 1)}>Previous</button>
      {pages.map((p) => (
        <button key={p} className={`btn ${p === page ? "btn-primary" : ""}`} aria-current={p === page ? "page" : undefined} onClick={() => onChange(p)}>
          {p}
        </button>
      ))}
      <button className="btn" disabled={page === totalPages} onClick={() => onChange(page + 1)}>Next</button>
    </nav>
  );
}
