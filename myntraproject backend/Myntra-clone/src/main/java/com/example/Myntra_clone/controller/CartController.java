package com.example.Myntra_clone.controller;

import com.example.Myntra_clone.dto.AddToCartRequest;
import com.example.Myntra_clone.dto.CartItemResponse;
import com.example.Myntra_clone.dto.CartQuantityRequest;
import com.example.Myntra_clone.service.CartService;

import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    @GetMapping
    public List<CartItemResponse> getCart(
            @AuthenticationPrincipal UserDetails user) {
        return cartService.getCart(user.getUsername());
    }

    @PostMapping
    public CartItemResponse addToCart(
            @AuthenticationPrincipal UserDetails user,
            @Valid @RequestBody AddToCartRequest request) {
        return cartService.addToCart(user.getUsername(), request);
    }

    @PutMapping("/{id}")
    public CartItemResponse updateQuantity(
            @AuthenticationPrincipal UserDetails user,
            @PathVariable Long id,
            @Valid @RequestBody CartQuantityRequest request) {
        return cartService.updateQuantity(
                user.getUsername(), id, request.quantity());
    }

    @DeleteMapping("/{id}")
    public String removeFromCart(
            @AuthenticationPrincipal UserDetails user,
            @PathVariable Long id) {
        cartService.removeFromCart(user.getUsername(), id);
        return "Product removed from cart";
    }
}