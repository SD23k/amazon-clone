function Pagination({ currentPage, totalPages, setCurrentPage }) {
  return (
    <div style={{ marginTop: "1.5rem" }}>
      <button onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))} disabled={currentPage === 1}>
        Prev
      </button>
      <span style={{ margin: "0 1rem" }}>
        Page {currentPage} of {totalPages}
      </span>
      <button onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))} disabled={currentPage === totalPages}>
        Next
      </button>
    </div>
  );
}

export default Pagination;
