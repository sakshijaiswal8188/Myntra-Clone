import React, { useState } from "react";
import "./SizeSelector.css";

function SizeSelector({ sizes, onSizeChange }) {
  const [selectedSize, setSelectedSize] = useState("");

  const handleSize = (size) => {
    setSelectedSize(size);
    onSizeChange(size);
  };

  return (
    <div className="size-container">
      <h4>Select Size</h4>

      <div className="size-options">
        {sizes.map((size) => (
          <button
            key={size}
            className={
              selectedSize === size ? "size-btn active" : "size-btn"
            }
            onClick={() => handleSize(size)}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SizeSelector;