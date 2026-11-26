package com.example.Myntra_clone.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class ProductRequest {

        @NotBlank(message = "Brand is required")
        private String brand;

        @NotBlank(message = "Product name is required")
        private String name;

        @NotNull(message = "Price is required")
        @DecimalMin(value = "1.0", message = "Price must be at least 1")
        private Double price;

        @NotBlank(message = "Category is required")
        private String category;

        private String image;

        @Min(value = 0, message = "Stock cannot be negative")
        private Integer stock = 0;

        public ProductRequest() {
        }

        public ProductRequest(String brand, String name, Double price,
                              String category, String image) {
                this.brand = brand;
                this.name = name;
                this.price = price;
                this.category = category;
                this.image = image;
                this.stock = 0;
        }

        public String getBrand() {
                return brand;
        }

        public void setBrand(String brand) {
                this.brand = brand;
        }

        public String getName() {
                return name;
        }

        public void setName(String name) {
                this.name = name;
        }

        public Double getPrice() {
                return price;
        }

        public void setPrice(Double price) {
                this.price = price;
        }

        public String getCategory() {
                return category;
        }

        public void setCategory(String category) {
                this.category = category;
        }

        public String getImage() {
                return image;
        }

        public void setImage(String image) {
                this.image = image;
        }

        public Integer getStock() {
                return stock;
        }

        public void setStock(Integer stock) {
                this.stock = stock;
        }
}