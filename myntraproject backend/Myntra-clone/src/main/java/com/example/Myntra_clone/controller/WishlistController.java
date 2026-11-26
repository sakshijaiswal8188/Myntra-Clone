
package com.example.Myntra_clone.controller;

import com.example.Myntra_clone.dto.WishlistItemResponse;
import com.example.Myntra_clone.dto.WishlistRequest;
import com.example.Myntra_clone.service.WishlistService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
public class WishlistController {

    private final WishlistService wishlistService;

    public WishlistController(WishlistService wishlistService) {
        this.wishlistService = wishlistService;
    }

    @GetMapping
    public List<WishlistItemResponse> getWishlist(
            @AuthenticationPrincipal UserDetails userDetails) {
        return wishlistService.getWishlist(userDetails.getUsername());
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public WishlistItemResponse addToWishlist(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody WishlistRequest request) {
        return wishlistService.addToWishlist(
                userDetails.getUsername(),
                request.productId()
        );
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void removeFromWishlist(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long id) {
        wishlistService.removeFromWishlist(
                userDetails.getUsername(), id
        );
    }
}
