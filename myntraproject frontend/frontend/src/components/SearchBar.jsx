function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      className="form-control my-3"
      placeholder="Search products..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}

export default SearchBar;