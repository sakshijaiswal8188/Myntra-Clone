
package com.example.Myntra_clone.dto;

public record CartItemResponse(
        Long id,
        Long productId,
        String brand,
        String name,
        double price,
        String image,
        int quantity
) {}
