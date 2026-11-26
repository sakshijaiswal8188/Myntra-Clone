
package com.example.Myntra_clone.repository;

import com.example.Myntra_clone.entity.User;
import com.example.Myntra_clone.entity.WishlistItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface WishlistRepository
        extends JpaRepository<WishlistItem, Long> {

    List<WishlistItem> findByUser(User user);

    Optional<WishlistItem> findByUserAndProductId(
            User user, Long productId
    );

    boolean existsByUserAndProductId(User user, Long productId);
}
