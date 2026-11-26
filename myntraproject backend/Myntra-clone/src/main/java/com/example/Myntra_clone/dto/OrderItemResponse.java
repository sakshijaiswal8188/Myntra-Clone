
package com.example.Myntra_clone.dto;

public record OrderItemResponse(
        Long productId,
        String brand,
        String name,
        String image,
        int quantity,
        double price
) {}
