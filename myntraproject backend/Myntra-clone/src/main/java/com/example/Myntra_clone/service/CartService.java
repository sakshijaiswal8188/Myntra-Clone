package com.example.Myntra_clone.service;

import com.example.Myntra_clone.dto.AddToCartRequest;
import com.example.Myntra_clone.dto.CartItemResponse;
import com.example.Myntra_clone.entity.CartItem;
import com.example.Myntra_clone.entity.Product;
import com.example.Myntra_clone.entity.User;
import com.example.Myntra_clone.repository.CartItemRepository;
import com.example.Myntra_clone.repository.ProductRepository;
import com.example.Myntra_clone.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CartService {

    private final CartItemRepository cartRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public CartService(
            CartItemRepository cartRepository,
            ProductRepository productRepository,
            UserRepository userRepository) {
        this.cartRepository = cartRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    private User findUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));
    }

    private CartItemResponse toResponse(CartItem item) {
        Product product = item.getProduct();

        return new CartItemResponse(
                item.getId(),
                product.getId(),
                product.getBrand(),
                product.getName(),
                product.getPrice(),
                product.getImage(),
                item.getQuantity()
        );
    }

    @Transactional(readOnly = true)
    public List<CartItemResponse> getCart(String email) {
        User user = findUser(email);

        return cartRepository.findByUser(user)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public CartItemResponse addToCart(
            String email, AddToCartRequest request) {

        User user = findUser(email);

        Product product = productRepository
                .findById(request.productId())
                .orElseThrow(() ->
                        new RuntimeException("Product not found"));

        CartItem item = cartRepository
                .findByUserAndProductId(user, product.getId())
                .orElseGet(() -> {
                    CartItem newItem = new CartItem();
                    newItem.setUser(user);
                    newItem.setProduct(product);
                    newItem.setQuantity(0);
                    return newItem;
                });

        item.setQuantity(item.getQuantity() + request.quantity());

        return toResponse(cartRepository.save(item));
    }

    @Transactional
    public CartItemResponse updateQuantity(
            String email, Long itemId, int quantity) {

        User user = findUser(email);

        CartItem item = cartRepository.findById(itemId)
                .filter(cartItem ->
                        cartItem.getUser().getId().equals(user.getId()))
                .orElseThrow(() ->
                        new RuntimeException("Cart item not found"));

        if (quantity < 1) {
            throw new RuntimeException("Quantity must be at least 1");
        }

        item.setQuantity(quantity);

        return toResponse(cartRepository.save(item));
    }

    @Transactional
    public void removeFromCart(String email, Long itemId) {
        User user = findUser(email);

        CartItem item = cartRepository.findById(itemId)
                .filter(cartItem ->
                        cartItem.getUser().getId().equals(user.getId()))
                .orElseThrow(() ->
                        new RuntimeException("Cart item not found"));

        cartRepository.delete(item);
    }
}