
package com.example.Myntra_clone.service;

import com.example.Myntra_clone.dto.WishlistItemResponse;
import com.example.Myntra_clone.entity.Product;
import com.example.Myntra_clone.entity.User;
import com.example.Myntra_clone.entity.WishlistItem;
import com.example.Myntra_clone.repository.ProductRepository;
import com.example.Myntra_clone.repository.UserRepository;
import com.example.Myntra_clone.repository.WishlistRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class  WishlistService {

    private final WishlistRepository wishlistRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;

    public WishlistService(
            WishlistRepository wishlistRepository,
            UserRepository userRepository,
            ProductRepository productRepository) {
        this.wishlistRepository = wishlistRepository;
        this.userRepository = userRepository;
        this.productRepository = productRepository;
    }

    private User getUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"));
    }

    private WishlistItemResponse toResponse(WishlistItem item) {
        Product product = item.getProduct();

        return new WishlistItemResponse(
                item.getId(),
                product.getId(),
                product.getBrand(),
                product.getName(),
                product.getPrice(),
                product.getImage()
        );
    }

    @Transactional(readOnly = true)
    public List<WishlistItemResponse> getWishlist(String email) {
        User user = getUser(email);

        return wishlistRepository.findByUser(user)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public WishlistItemResponse addToWishlist(
            String email, Long productId) {
        User user = getUser(email);

        WishlistItem existing = wishlistRepository
                .findByUserAndProductId(user, productId)
                .orElse(null);

        if (existing != null) {
            return toResponse(existing);
        }

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Product not found"));

        WishlistItem item = new WishlistItem(user, product);

        return toResponse(wishlistRepository.save(item));
    }

    @Transactional
    public void removeFromWishlist(String email, Long itemId) {
        User user = getUser(email);

        WishlistItem item = wishlistRepository.findById(itemId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Wishlist item not found"));

        if (!item.getUser().getId().equals(user.getId())) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "You cannot remove another user's wishlist item");
        }

        wishlistRepository.delete(item);
    }
}
