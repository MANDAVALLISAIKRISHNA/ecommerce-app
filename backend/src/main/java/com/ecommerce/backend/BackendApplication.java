package com.ecommerce.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import org.springframework.context.annotation.Bean;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.ecommerce.backend.entity.User;
import com.ecommerce.backend.repository.UserRepository;

@SpringBootApplication
public class BackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(BackendApplication.class, args);
	}

	@Bean
	CommandLineRunner run(UserRepository repo, PasswordEncoder encoder) {
		return args -> {
			if (repo.findByUsername("admin").isEmpty()) {
				repo.save(new User(null, "admin", encoder.encode("password"), "ROLE_ADMIN", "admin@gmail.com"));
			}

			if (repo.findByUsername("user").isEmpty()) {
				repo.save(new User(null, "user", encoder.encode("password"), "ROLE_USER", "user@gmail.com"));
			}
		};
	}
}