
package com.example.Myntra_clone.config;

import com.example.Myntra_clone.entity.Product;
import com.example.Myntra_clone.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedProducts(ProductRepository repository) {
        return args -> {
            if (repository.count() == 0) {

                repository.save(new Product(
                        "Roadster", "Men Casual T-Shirt", 599.0,
                        "Men",
                        "https://placehold.co/300x400?text=Men+T-Shirt"
                ));

                repository.save(new Product(
                        "DressBerry", "Women Floral Dress", 999.0,
                        "Women",
                        "https://placehold.co/300x400?text=Women+Dress"
                ));

                repository.save(new Product(
                        "HRX", "Men Sports Shoes", 1499.0,
                        "Men",
                        "https://placehold.co/300x400?text=Sports+Shoes"
                ));

                repository.save(new Product(
                        "Mast and Harbour", "Women Handbag", 1299.0,
                        "Women",
                        "https://placehold.co/300x400?text=Handbag"
                ));

                System.out.println("Sample products inserted successfully!");
            }
        };
    }
}
