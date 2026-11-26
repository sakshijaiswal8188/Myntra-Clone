package com.example.Myntra_clone.controller;

import com.example.Myntra_clone.dto.OrderRequest;
import com.example.Myntra_clone.dto.OrderResponse;
import com.example.Myntra_clone.service.OrderService;

import jakarta.validation.Valid;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public OrderResponse placeOrder(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody OrderRequest request) {

        return orderService.placeOrder(
                userDetails.getUsername(),
                request
        );
    }

    @GetMapping
    public List<OrderResponse> getMyOrders(
            @AuthenticationPrincipal UserDetails userDetails) {

        return orderService.getMyOrders(userDetails.getUsername());
    }

    @GetMapping("/{id}")
    public OrderResponse getOrderById(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long id) {

        return orderService.getOrderById(
                userDetails.getUsername(),
                id
        );
    }
}