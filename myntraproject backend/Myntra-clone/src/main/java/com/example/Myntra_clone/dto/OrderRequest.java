
package com.example.Myntra_clone.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record OrderRequest(
        @NotBlank(message = "Delivery address is required")
        @Size(max = 500, message = "Address must be 500 characters or fewer")
        String address
) {}
