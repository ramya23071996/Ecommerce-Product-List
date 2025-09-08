import React from 'react';

function FilterBar({ category, setCategory, maxPrice, setMaxPrice }) {
  return (
    <div className="d-flex gap-3 mb-3">
      <select value={category} onChange={(e) => setCategory(e.target.value)} className="form-select">
        <option value="">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Fashion">Fashion</option>
        <option value="Accessories">Accessories</option>
      </select>
      <input
        type="number"
        value={maxPrice}
        onChange={(e) => setMaxPrice(e.target.value)}
        placeholder="Max Price"
        className="form-control"
      />
    </div>
  );
}

export default FilterBar;