function CategoryMenu({ setCategory }) {
  const categories = ["All", "Men", "Women", "Kids", "Beauty"];

  return (
    <div className="d-flex flex-wrap justify-content-center gap-3 my-4">
      {categories.map((category) => (
        <button
          key={category}
          className="btn btn-outline-danger"
          onClick={() => setCategory(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryMenu;