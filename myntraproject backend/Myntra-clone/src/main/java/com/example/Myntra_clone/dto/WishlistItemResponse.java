
package com.example.Myntra_clone.dto;

public record WishlistItemResponse(
        Long id,
        Long productId,
        String brand,
        String name,
        double price,
        String image
) {
}
