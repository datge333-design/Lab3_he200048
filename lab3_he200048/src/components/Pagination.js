function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  return (
    <ul className="pagination justify-content-center mt-4">
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        <li key={n} className={`page-item ${n === page ? "active" : ""}`}>
          <button className="page-link" onClick={() => onChange(n)}>
            {n}
          </button>
        </li>
      ))}
    </ul>
  );
}

export default Pagination;
