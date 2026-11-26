package com.example.Myntra_clone.service;

import com.example.Myntra_clone.entity.Product;
import com.example.Myntra_clone.repository.ProductRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    // Get all active products
    public List<Product> getAllProducts() {
        return productRepository.findByActiveTrue();
    }

    // Get product by ID
    public Product getProductById(Long id) {
        return productRepository.findByIdAndActiveTrue(id)
                .orElseThrow(() ->
                        new RuntimeException("Product not found: " + id));
    }

    // Get products by category
    public List<Product> getProductsByCategory(String category) {
        return productRepository
                .findByCategoryIgnoreCaseAndActiveTrue(category);
    }

    // Search by name, brand and category
    public List<Product> searchProducts(String keyword) {

        if (keyword == null || keyword.trim().isEmpty()) {
            return productRepository.findByActiveTrue();
        }

        return productRepository.searchActiveProducts(keyword.trim());
    }

    // Add product
    public Product addProduct(Product product) {
        product.setId(null);
        product.setActive(true);

        if (product.getStock() == null) {
            product.setStock(0);
        }

        return productRepository.save(product);
    }

    // Update product
    public Product updateProduct(Long id, Product updatedProduct) {

        Product existing = getProductById(id);

        existing.setBrand(updatedProduct.getBrand());
        existing.setName(updatedProduct.getName());
        existing.setPrice(updatedProduct.getPrice());
        existing.setCategory(updatedProduct.getCategory());
        existing.setImage(updatedProduct.getImage());

        if (updatedProduct.getStock() != null) {
            existing.setStock(updatedProduct.getStock());
        }

        return productRepository.save(existing);
    }

    // Delete product
    public void deleteProduct(Long id) {
        Product product = getProductById(id);
        productRepository.delete(product);
    }

    // INVENTORY: Get all active products with stock
    public List<Product> getInventory() {
        return productRepository.findByActiveTrue();
    }

    // INVENTORY: Update stock quantity
    public Product updateStock(Long id, Integer quantity) {

        if (quantity == null || quantity < 0) {
            throw new IllegalArgumentException(
                    "Stock quantity cannot be negative"
            );
        }

        Product product = getProductById(id);
        product.setStock(quantity);

        return productRepository.save(product);
    }

    // INVENTORY: Get low-stock products
    public List<Product> getLowStockProducts(Integer threshold) {

        int limit = (threshold == null || threshold < 0)
                ? 5 : threshold;

        return productRepository.findByActiveTrue()
                .stream()
                .filter(product ->
                        product.getStock() != null
                                && product.getStock() <= limit)
                .toList();
    }
}