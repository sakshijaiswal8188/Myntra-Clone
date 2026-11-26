package com.example.Myntra_clone.controller;

import com.example.Myntra_clone.dto.ProductRequest;
import com.example.Myntra_clone.entity.Product;
import com.example.Myntra_clone.service.ProductService;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;

import org.springframework.http.HttpStatus;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/products")
@Validated
public class AdminController {

    private final ProductService productService;

    public AdminController(ProductService productService) {
        this.productService = productService;
    }

    // Get all products
    @GetMapping
    public List<Product> getAllProducts() {
        return productService.getAllProducts();
    }

    // Add a product
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Product addProduct(@Valid @RequestBody ProductRequest request) {

        Product product = new Product(
                request.getBrand(),
                request.getName(),
                request.getPrice(),
                request.getCategory(),
                request.getImage()
        );

        product.setStock(
                request.getStock() == null ? 0 : request.getStock()
        );

        return productService.addProduct(product);
    }

    // Update a product
    @PutMapping("/{id}")
    public Product updateProduct(
            @PathVariable Long id,
            @Valid @RequestBody ProductRequest request) {

        Product updatedProduct = new Product(
                request.getBrand(),
                request.getName(),
                request.getPrice(),
                request.getCategory(),
                request.getImage()
        );

        updatedProduct.setStock(request.getStock());

        return productService.updateProduct(id, updatedProduct);
    }

    // Delete a product
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
    }

    // INVENTORY: Get all products with stock
    @GetMapping("/inventory")
    public List<Product> getInventory() {
        return productService.getInventory();
    }

    // INVENTORY: Update stock quantity
    // Example: PUT /api/admin/products/inventory/5/stock?quantity=20
    @PutMapping("/inventory/{id}/stock")
    public Product updateStock(
            @PathVariable Long id,
            @RequestParam @Min(0) Integer quantity) {

        return productService.updateStock(id, quantity);
    }

    // INVENTORY: Get low-stock products
    // Example: GET /api/admin/products/inventory/low-stock?threshold=5
    @GetMapping("/inventory/low-stock")
    public List<Product> getLowStockProducts(
            @RequestParam(defaultValue = "5") @Min(0) Integer threshold) {

        return productService.getLowStockProducts(threshold);
    }
}