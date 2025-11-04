function SortDropdown({ sortOrder, onSortChange }) {
  return (
    <div className="mb-3">
      <label htmlFor="sortOrder" className="form-label">
        Sortuj według liczby komentarzy:
      </label>
      <select
        id="sortOrder"
        className="form-select"
        value={sortOrder}
        onChange={(e) => onSortChange(e.target.value)}
      >
        <option value="natural">Natural order</option>
        <option value="ascending">Ascending order</option>
        <option value="descending">Descending order</option>
      </select>
    </div>
  );
}

export default SortDropdown;
