function Filter({ category, setCategory }) {
  return (
    <select
      className="form-select my-3"
      value={category}
      onChange={(e) => setCategory(e.target.value)}
    >
      <option value="All">All Categories</option>
      <option value="Men">Men</option>
      <option value="Women">Women</option>
      <option value="Kids">Kids</option>
      <option value="Beauty">Beauty</option>
    </select>
  );
}

export default Filter;