package com.ecommerce.backend.controller;

import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;

import com.ecommerce.backend.entity.User;
import com.ecommerce.backend.repository.UserRepository;

@RestController
@RequestMapping("/user")
@CrossOrigin
public class UserController {

    private final UserRepository repo;

    public UserController(UserRepository repo) {
        this.repo = repo;
    }

    @GetMapping("/profile")
    public User getProfile(HttpServletRequest request) {
        String username = (String) request.getAttribute("username");
        return repo.findByUsername(username).orElse(null);
    }

    @PutMapping("/profile")
    public User updateProfile(@RequestBody User updatedUser,
                              HttpServletRequest request) {

        String username = (String) request.getAttribute("username");

        User user = repo.findByUsername(username).orElseThrow();

        user.setEmail(updatedUser.getEmail());

        return repo.save(user);
    }
}