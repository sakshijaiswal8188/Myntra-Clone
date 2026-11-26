
package com.example.Myntra_clone.repository;

import com.example.Myntra_clone.entity.Order;
import com.example.Myntra_clone.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface OrderRepository extends JpaRepository<Order, Long> {

    // Customer: get their own orders
    List<Order> findByUserOrderByOrderDateDesc(User user);

    Optional<Order> findByIdAndUser(Long id, User user);

    // Admin: get all customer orders
    List<Order> findAllByOrderByOrderDateDesc();
}
