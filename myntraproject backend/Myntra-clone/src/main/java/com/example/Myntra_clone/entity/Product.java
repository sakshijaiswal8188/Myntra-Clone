
package com.example.Myntra_clone.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "products")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String brand;
    private String name;
    private Double price;
    private String category;

    @Column(length = 1000)
    private String image;

    @Column(nullable = false)
    private Boolean active = true;

    // Inventory stock quantity
    @Column(nullable = false)
    private Integer stock = 0;

    public Product() {
    }

    public Product(String brand, String name, Double price,
                   String category, String image) {
        this.brand = brand;
        this.name = name;
        this.price = price;
        this.category = category;
        this.image = image;
        this.active = true;
        this.stock = 0;
    }

    public Product(Long id, String brand, String name, Double price,
                   String category, String image) {
        this.id = id;
        this.brand = brand;
        this.name = name;
        this.price = price;
        this.category = category;
        this.image = image;
        this.active = true;
        this.stock = 0;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getBrand() {
        return brand;
    }

    public void setBrand(String brand) {
        this.brand = brand;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public Boolean getActive() {
        return active;
    }

    public void setActive(Boolean active) {
        this.active = active;
    }

    public Integer getStock() {
        return stock;
    }

    public void setStock(Integer stock) {
        this.stock = stock;
    }
}
