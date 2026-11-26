
package com.example.Myntra_clone.controller;

import com.example.Myntra_clone.dto.AdminOrderResponse;
import com.example.Myntra_clone.dto.UpdateOrderStatusRequest;
import com.example.Myntra_clone.service.OrderService;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/orders")
public class AdminOrderController {

    private final OrderService orderService;

    public AdminOrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // Get all orders
    @GetMapping
    public List<AdminOrderResponse> getAllOrders() {
        return orderService.getAllOrdersForAdmin();
    }

    // Get order details
    @GetMapping("/{id}")
    public AdminOrderResponse getOrderById(
            @PathVariable Long id
    ) {
        return orderService.getAdminOrderById(id);
    }

    // Update order status
    @PutMapping("/{id}/status")
    public AdminOrderResponse updateOrderStatus(
            @PathVariable Long id,
            @Valid @RequestBody UpdateOrderStatusRequest request
    ) {
        return orderService.updateOrderStatusForAdmin(
                id,
                request.status()
        );
    }
}
