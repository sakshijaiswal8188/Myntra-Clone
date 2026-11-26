
package com.example.Myntra_clone.dto;

import com.example.Myntra_clone.entity.OrderStatus;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public record AdminOrderResponse(
        Long id,
        String customerName,
        String customerEmail,
        String address,
        double totalAmount,
        OrderStatus status,
        LocalDateTime orderDate,
        LocalDate expectedDeliveryDate,
        List<OrderItemResponse> items
) {
}
