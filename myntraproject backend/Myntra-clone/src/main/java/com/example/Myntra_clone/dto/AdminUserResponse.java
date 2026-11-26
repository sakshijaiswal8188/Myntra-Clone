
package com.example.Myntra_clone.dto;

import com.example.Myntra_clone.entity.Role;

public class AdminUserResponse {

    private Long id;
    private String name;
    private String email;
    private String phone;
    private String role;

    public AdminUserResponse(
            Long id,
            String name,
            String email,
            String phone,
            Role role) {

        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.role = role == null ? null : role.name();
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    public String getPhone() {
        return phone;
    }

    public String getRole() {
        return role;
    }
}
