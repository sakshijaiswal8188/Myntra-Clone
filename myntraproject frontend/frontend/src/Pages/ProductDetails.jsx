
import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";


import Footer from "../components/Footer";
import products from "../data/products";
import { useCart } from "../context/CartContext";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const [selectedSize, setSelectedSize] = useState("");
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    setCurrentImage(0);
    setSelectedSize("");
  }, [id]);

  if (!product) {
    return (
      <>
        <Navbar />
        <div className="container text-center my-5">
          <h2>Product not found</h2>
          <Link to="/products" className="btn btn-danger mt-3">
            Back to Products
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  const images =
    product.images?.filter(Boolean).length > 0
      ? product.images.filter(Boolean)
      : [product.image || "https://placehold.co/400x500?text=Product"];

  const sizes = product.sizes?.length
    ? product.sizes
    : ["S", "M", "L", "XL", "XXL"];

  // NEXT IMAGE
  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  // PREVIOUS IMAGE
  const previousImage = () => {
    setCurrentImage(
      (prev) => (prev - 1 + images.length) % images.length
    );
  };

  // SELECT THUMBNAIL
  const selectImage = (index) => {
    setCurrentImage(index);
  };

  // ADD TO BAG
  const handleAddToBag = () => {
    if (!selectedSize) {
      alert("Please select your size!");
      return;
    }

    addToCart({
      ...product,
      cartItemId: `${product.id}-${selectedSize}`,
      size: selectedSize,
    });

    alert("Product added to your bag!");
  };

  return (
    <>
      <Navbar />

      <div className="container product-details-container my-5">
        <div className="row g-5">

          {/* PRODUCT IMAGE SLIDER */}
          <div className="col-md-5">

            <div className="product-slider">

              <img
                src={images[currentImage]}
                key={`${product.id}-${currentImage}`}
                alt={product.name}
                className="product-main-image"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src =
                    "https://placehold.co/400x500?text=Image+Not+Available";
                }}
              />

              {/* PREVIOUS BUTTON */}
              {images.length > 1 && (
                <button
                  type="button"
                  className="slider-button slider-left"
                  onClick={previousImage}
                  aria-label="Previous image"
                >
                  &#10094;
                </button>
              )}

              {/* NEXT BUTTON */}
              {images.length > 1 && (
                <button
                  type="button"
                  className="slider-button slider-right"
                  onClick={nextImage}
                  aria-label="Next image"
                >
                  &#10095;
                </button>
              )}

              {/* IMAGE COUNTER */}
              <div className="image-counter">
                {currentImage + 1} / {images.length}
              </div>

            </div>

            {/* IMAGE THUMBNAILS */}
            <div className="product-thumbnails">
              {images.map((image, index) => (
                <button
                  type="button"
                  key={`${product.id}-thumbnail-${index}`}
                  className={
                    currentImage === index
                      ? "thumbnail-button active"
                      : "thumbnail-button"
                  }
                  onClick={() => selectImage(index)}
                >
                  <img
                    src={image}
                    alt={`Product view ${index + 1}`}
                    className="product-thumbnail"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        "https://placehold.co/100x120?text=Image";
                    }}
                  />
                </button>
              ))}
            </div>

          </div>

          {/* PRODUCT INFORMATION */}
          <div className="col-md-7 product-information">

            <h2 className="product-brand">
              {product.brand}
            </h2>

            <h4 className="product-name">
              {product.name}
            </h4>

            <h3 className="product-price">
              ₹{product.price}
            </h3>

            <p className="product-category">
              <strong>Category:</strong> {product.category}
            </p>

            <hr />

            {/* SIZE SELECTION */}
            <h5 className="fw-bold">SELECT SIZE</h5>

            <div className="size-container">
              {sizes.map((size) => (
                <button
                  type="button"
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={
                    selectedSize === size
                      ? "size-option selected"
                      : "size-option"
                  }
                >
                  {size}
                </button>
              ))}
            </div>

            {selectedSize && (
              <p className="selected-size-text">
                Selected Size: {selectedSize}
              </p>
            )}

            <hr />

            {/* ADD TO BAG */}
            <button
              type="button"
              className="add-to-bag-button"
              onClick={handleAddToBag}
            >
              ADD TO BAG
            </button>

            <Link
              to="/products"
              className="back-products-button"
            >
              Back to Products
            </Link>

          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default ProductDetails;
