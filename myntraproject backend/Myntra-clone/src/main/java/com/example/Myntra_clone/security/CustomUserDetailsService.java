
package com.example.Myntra_clone.security;

import com.example.Myntra_clone.entity.User;
import com.example.Myntra_clone.repository.UserRepository;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Locale;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    private final UserRepository userRepository;

    public CustomUserDetailsService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String email)
            throws UsernameNotFoundException {

        // Normalize email
        String normalizedEmail =
                email.trim().toLowerCase(Locale.ROOT);

        // Find user from database
        User user = userRepository.findByEmail(normalizedEmail)
                .orElseThrow(() ->
                        new UsernameNotFoundException(
                                "User not found: " + normalizedEmail
                        )
                );

        // Convert database role into Spring Security authority
        String role = user.getRole().name();

        if (!role.startsWith("ROLE_")) {
            role = "ROLE_" + role;
        }

        // Return authenticated user details
        return org.springframework.security.core.userdetails.User
                .withUsername(user.getEmail())
                .password(user.getPassword())
                .authorities(role)
                .build();
    }
}
