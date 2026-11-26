
import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import localProducts from "../data/products";

import "./ProductListing.css";

const API_URL = "http://localhost:8080/api/products";

// Convert values into searchable text
const normalize = (value) =>
  String(value ?? "").toLowerCase().trim();

function ProductListing() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  const [searchParams, setSearchParams] = useSearchParams();

  const searchText = searchParams.get("search") || "";

  // STEP 1: Fetch products from Spring Boot
  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL, {
          headers: {
            Accept: "application/json",
          },
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(
            `Product API failed: ${response.status}`
          );
        }

        const data = await response.json();

        // Support different Spring Boot response formats
        const backendProducts = Array.isArray(data)
          ? data
          : Array.isArray(data.content)
          ? data.content
          : Array.isArray(data.products)
          ? data.products
          : [];

        const updatedProducts = backendProducts.map((product) => {
          const localProduct = localProducts.find(
            (item) => Number(item.id) === Number(product.id)
          );

          return {
            ...product,

            // Support common backend field names
            name:
              product.name ||
              product.productName ||
              product.title ||
              "",

            brand: product.brand || "",

            category:
              product.category ||
              product.categoryName ||
              "",

            price: Number(product.price) || 0,

            image:
              product.image ||
              product.imageUrl ||
              localProduct?.image ||
              "https://placehold.co/400x500?text=Product",

            images:
              product.images?.length > 0
                ? product.images
                : localProduct?.images || [],

            sizes:
              product.sizes || localProduct?.sizes || [],
          };
        });

        setProducts(updatedProducts);

        // Helpful for checking the actual API response
        console.log("Backend products:", updatedProducts);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Product fetch error:", err);
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => controller.abort();
  }, []);

  // STEP 2: Search + category + sorting
  const filteredProducts = useMemo(() => {
    const query = normalize(searchText);

    let result = products.filter((product) => {
      // Search in multiple product fields
      const searchableText = [
        product.name,
        product.productName,
        product.title,
        product.brand,
        product.category,
        product.description,
        product.subCategory,
      ]
        .map(normalize)
        .join(" ");

      const matchesSearch =
        query === "" || searchableText.includes(query);

      const productCategory = normalize(product.category);

      const matchesCategory =
        category === "All" ||
        productCategory.includes(normalize(category));

      return matchesSearch && matchesCategory;
    });

    // STEP 3: Sorting
    if (sortBy === "price-low") {
      result.sort(
        (a, b) => Number(a.price) - Number(b.price)
      );
    } else if (sortBy === "price-high") {
      result.sort(
        (a, b) => Number(b.price) - Number(a.price)
      );
    } else if (sortBy === "name") {
      result.sort((a, b) =>
        normalize(a.name).localeCompare(normalize(b.name))
      );
    }

    return result;
  }, [products, category, searchText, sortBy]);

  // STEP 4: Update URL when searching
  const handleSearchChange = (event) => {
    const value = event.target.value;

    const params = new URLSearchParams(searchParams);

    if (value.trim()) {
      params.set("search", value);
    } else {
      params.delete("search");
    }

    setSearchParams(params, { replace: true });
  };

  // STEP 5: Clear all filters
  const clearFilters = () => {
    setCategory("All");
    setSortBy("default");
    setSearchParams({});
  };

  // STEP 6: Loading screen
  if (loading) {
    return (
      <>
        <div className="container text-center py-5">
          <div className="spinner-border text-danger" />
          <p className="mt-3">Loading products...</p>
        </div>
        <Footer />
      </>
    );
  }

  // STEP 7: Error screen
  if (error) {
    return (
      <>
        <div className="container py-5">
          <div className="alert alert-danger">
            <strong>Error:</strong> {error}
          </div>

          <button
            className="btn btn-danger"
            onClick={() => window.location.reload()}
          >
            Try Again
          </button>
        </div>
        <Footer />
      </>
    );
  }

  // STEP 8: Display products
  return (
    <>
      <div className="container-fluid px-4 py-4 product-listing-page">

        <div className="listing-header mb-4">
          <div>
            <h2 className="fw-bold">
              {searchText
                ? `Search Results: ${searchText}`
                : "Fashion & Lifestyle"}
            </h2>

            <p className="text-muted">
              {filteredProducts.length} products found
            </p>
          </div>

          <div className="listing-filters">

            <input
              type="search"
              className="form-control"
              placeholder="Search products, brands..."
              value={searchText}
              onChange={handleSearchChange}
            />

            <select
              className="form-select"
              value={category}
              onChange={(event) =>
                setCategory(event.target.value)
              }
            >
              <option value="All">All Categories</option>
              <option value="Men">Men</option>
              <option value="Women">Women</option>
              <option value="Kids">Kids</option>
              <option value="Beauty">Beauty</option>
              <option value="Home">Home & Living</option>
            </select>

            <select
              className="form-select"
              value={sortBy}
              onChange={(event) =>
                setSortBy(event.target.value)
              }
            >
              <option value="default">Recommended</option>
              <option value="price-low">
                Price: Low to High
              </option>
              <option value="price-high">
                Price: High to Low
              </option>
              <option value="name">Name: A to Z</option>
            </select>

            <button
              className="btn btn-outline-danger"
              onClick={clearFilters}
            >
              Clear Filters
            </button>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-5">
            <h4>No products found!</h4>

            <p className="text-muted">
              Try searching with another product name or brand.
            </p>

            <button
              className="btn btn-outline-danger"
              onClick={clearFilters}
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="row g-4">
            {filteredProducts.map((product) => (
              <div
                className="col-6 col-sm-6 col-md-4 col-lg-3 col-xl-2"
                key={product.id}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}

export default ProductListing;
