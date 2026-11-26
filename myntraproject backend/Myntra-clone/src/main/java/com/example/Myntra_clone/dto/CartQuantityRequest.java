package com.example.Myntra_clone.dto;

import jakarta.validation.constraints.Min;

public record CartQuantityRequest(
        @Min(1) int quantity
) {}
