package com.ecommerce.backend.controller;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import com.ecommerce.backend.entity.User;
import com.ecommerce.backend.repository.UserRepository;
import com.ecommerce.backend.security.JwtUtil;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

	private final UserRepository repo;
	private final PasswordEncoder encoder;
	private final JwtUtil jwtUtil;

	public AuthController(UserRepository repo, PasswordEncoder encoder, JwtUtil jwtUtil) {
		this.repo = repo;
		this.encoder = encoder;
		this.jwtUtil = jwtUtil;
	}

	@PostMapping("/register")
	public String register(@RequestBody User newUser) {
		if (repo.findByUsername(newUser.getUsername()).isPresent()) {
			throw new RuntimeException("Username already exists");
		}

		newUser.setPassword(encoder.encode(newUser.getPassword()));

		if (newUser.getRole() == null || newUser.getRole().isBlank()) {
			newUser.setRole("ROLE_USER");
		}

		repo.save(newUser);
		return "User registered successfully";
	}

	@PostMapping("/login")
	public String login(@RequestBody User loginUser) {
		User user = repo.findByUsername(loginUser.getUsername())
				.orElseThrow(() -> new RuntimeException("User not found"));

		if (!encoder.matches(loginUser.getPassword(), user.getPassword())) {
			throw new RuntimeException("Invalid password");
		}

		return jwtUtil.generateToken(user.getUsername(), user.getRole());
	}
}