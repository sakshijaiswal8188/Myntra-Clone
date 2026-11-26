
package com.example.Myntra_clone.service;

import com.example.Myntra_clone.dto.*;
import com.example.Myntra_clone.entity.*;
import com.example.Myntra_clone.repository.*;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.List;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final CartItemRepository cartItemRepository;

    public OrderService(
            OrderRepository orderRepository,
            UserRepository userRepository,
            CartItemRepository cartItemRepository) {

        this.orderRepository = orderRepository;
        this.userRepository = userRepository;
        this.cartItemRepository = cartItemRepository;
    }

    // Find user by email
    private User getUser(String email) {

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"
                ));
    }

    // Convert Order entity into customer response
    private OrderResponse toResponse(Order order) {

        List<OrderItemResponse> items = order.getItems()
                .stream()
                .map(item -> new OrderItemResponse(
                        item.getProduct().getId(),
                        item.getProduct().getBrand(),
                        item.getProduct().getName(),
                        item.getProduct().getImage(),
                        item.getQuantity(),
                        item.getPrice()
                ))
                .toList();

        return new OrderResponse(
                order.getId(),
                order.getAddress(),
                order.getTotalAmount(),
                order.getStatus(),
                order.getOrderDate(),
                order.getExpectedDeliveryDate(),
                items
        );
    }

    // Convert Order entity into admin response
    private AdminOrderResponse toAdminResponse(Order order) {

        OrderResponse response = toResponse(order);

        return new AdminOrderResponse(
                order.getId(),
                order.getUser().getName(),
                order.getUser().getEmail(),
                order.getAddress(),
                order.getTotalAmount(),
                order.getStatus(),
                order.getOrderDate(),
                order.getExpectedDeliveryDate(),
                response.items()
        );
    }

    // CUSTOMER: Place order
    @Transactional
    public OrderResponse placeOrder(
            String email,
            OrderRequest request) {

        User user = getUser(email);

        if (request == null ||
                request.address() == null ||
                request.address().isBlank()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Delivery address is required"
            );
        }

        List<CartItem> cartItems =
                cartItemRepository.findByUser(user);

        if (cartItems.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Your cart is empty"
            );
        }

        Order order = new Order();

        order.setUser(user);
        order.setAddress(request.address().trim());

        // Expected delivery date: 5 days
        order.setExpectedDeliveryDate(
                LocalDate.now().plusDays(5)
        );

        double total = 0;

        for (CartItem cartItem : cartItems) {

            Product product = cartItem.getProduct();
            int quantity = cartItem.getQuantity();

            if (product == null) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Product not found in cart"
                );
            }

            if (quantity <= 0) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Invalid cart quantity"
                );
            }

            double price = product.getPrice();

            if (price < 0) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Invalid product price"
                );
            }

            total += price * quantity;

            OrderItem orderItem =
                    new OrderItem(product, quantity, price);

            order.addItem(orderItem);
        }

        order.setTotalAmount(total);

        Order savedOrder = orderRepository.save(order);

        cartItemRepository.deleteAll(cartItems);

        return toResponse(savedOrder);
    }

    // CUSTOMER: Get my orders
    @Transactional(readOnly = true)
    public List<OrderResponse> getMyOrders(String email) {

        User user = getUser(email);

        return orderRepository
                .findByUserOrderByOrderDateDesc(user)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // CUSTOMER: Get particular order
    @Transactional(readOnly = true)
    public OrderResponse getOrderById(
            String email,
            Long orderId) {

        User user = getUser(email);

        Order order = orderRepository
                .findByIdAndUser(orderId, user)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Order not found"
                ));

        return toResponse(order);
    }

    // ==========================================
    // ADMIN ORDER MANAGEMENT
    // ==========================================

    // ADMIN: Get all customer orders
    @Transactional(readOnly = true)
    public List<AdminOrderResponse> getAllOrdersForAdmin() {

        return orderRepository
                .findAllByOrderByOrderDateDesc()
                .stream()
                .map(this::toAdminResponse)
                .toList();
    }

    // ADMIN: Get order details
    @Transactional(readOnly = true)
    public AdminOrderResponse getAdminOrderById(Long id) {

        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Order not found"
                ));

        return toAdminResponse(order);
    }

    // ADMIN: Update order status
    @Transactional
    public AdminOrderResponse updateOrderStatusForAdmin(
            Long id,
            OrderStatus status) {

        if (status == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Order status is required"
            );
        }

        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Order not found"
                ));

        order.setStatus(status);

        Order updatedOrder = orderRepository.save(order);

        return toAdminResponse(updatedOrder);
    }
}
