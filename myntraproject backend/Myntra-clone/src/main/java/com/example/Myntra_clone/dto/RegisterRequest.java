
package com.example.Myntra_clone.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record RegisterRequest(

        @NotBlank(message = "Name is required")
        @Size(min = 3, max = 50, message = "Name must contain 3 to 50 characters")
        @Pattern(
                regexp = "^[a-zA-Z ]+$",
                message = "Name must contain only alphabets"
        )
        String name,

        @NotBlank(message = "Email is required")
        @Email(message = "Please enter a valid email address")
        String email,

        @NotBlank(message = "Password is required")
        @Size(min = 8, max = 100, message = "Password must contain at least 8 characters")
        String password

) {
}
