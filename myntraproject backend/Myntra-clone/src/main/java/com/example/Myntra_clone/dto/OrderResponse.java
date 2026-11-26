
package com.example.Myntra_clone.dto;

import com.example.Myntra_clone.entity.OrderStatus;

import java.time.LocalDateTime;
import java.time.LocalDate;
import java.util.List;

public record OrderResponse(

        Long id,

        String address,

        double totalAmount,

        OrderStatus status,

        LocalDateTime orderDate,

        LocalDate expectedDeliveryDate,

        List<OrderItemResponse> items

) {
}
