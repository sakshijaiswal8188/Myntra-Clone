
package com.example.Myntra_clone.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record WishlistRequest(
        @NotNull
        @Positive
        Long productId
) {
}
