
package com.example.Myntra_clone.controller;

import com.example.Myntra_clone.dto.AuthResponse;
import com.example.Myntra_clone.dto.LoginRequest;
import com.example.Myntra_clone.dto.RegisterRequest;
import com.example.Myntra_clone.service.AuthService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    // User Registration
    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(
            @Valid @RequestBody RegisterRequest request) {

        System.out.println("REGISTER CONTROLLER REACHED");

        AuthResponse response = authService.register(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // User Login
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(
            @Valid @RequestBody LoginRequest request) {

        System.out.println("LOGIN CONTROLLER REACHED");

        AuthResponse response = authService.login(request);

        System.out.println("LOGIN SUCCESSFUL");

        return ResponseEntity.ok(response);
    }
}
