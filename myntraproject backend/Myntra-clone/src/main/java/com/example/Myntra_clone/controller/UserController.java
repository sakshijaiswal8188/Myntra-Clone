package com.example.Myntra_clone.controller;

import com.example.Myntra_clone.dto.ProfileResponse;
import com.example.Myntra_clone.dto.UpdateProfileRequest;
import com.example.Myntra_clone.entity.User;
import com.example.Myntra_clone.repository.UserRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    private final UserRepository userRepository;

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // GET USER PROFILE
    @GetMapping("/profile")
    public ResponseEntity<?> getProfile(
            @AuthenticationPrincipal UserDetails userDetails) {

        Optional<User> optionalUser =
                userRepository.findByEmail(userDetails.getUsername());

        if (optionalUser.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        User user = optionalUser.get();

        ProfileResponse response = new ProfileResponse(
                user.getName(),
                user.getEmail(),
                user.getPhone(),
                user.getRole().name()
        );

        return ResponseEntity.ok(response);
    }

    // UPDATE USER PROFILE
    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody UpdateProfileRequest request) {

        Optional<User> optionalUser =
                userRepository.findByEmail(userDetails.getUsername());

        if (optionalUser.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        User user = optionalUser.get();

        if (request.getName() == null ||
                request.getName().trim().isEmpty()) {

            return ResponseEntity.badRequest()
                    .body("Name cannot be empty");
        }

        user.setName(request.getName().trim());
        user.setPhone(request.getPhone());

        User updatedUser = userRepository.save(user);

        ProfileResponse response = new ProfileResponse(
                updatedUser.getName(),
                updatedUser.getEmail(),
                updatedUser.getPhone(),
                updatedUser.getRole().name()
        );

        return ResponseEntity.ok(response);
    }
}