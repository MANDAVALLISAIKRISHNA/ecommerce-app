package com.ecommerce.backend.controller;

import java.util.List;
import org.springframework.web.bind.annotation.*;
import com.ecommerce.backend.entity.Product;
import com.ecommerce.backend.repository.ProductRepository;

@RestController
@RequestMapping("/products")
@CrossOrigin(origins = "http://localhost:3000")
public class ProductController {

	private final ProductRepository repo;

	public ProductController(ProductRepository repo) {
		this.repo = repo;
	}

	@GetMapping
	public List<Product> getAllProducts() {
		return repo.findAll();
	}

	@PostMapping
	public Product addProduct(@RequestBody Product product) {
		return repo.save(product);
	}

	@DeleteMapping("/{id}")
	public void deleteProduct(@PathVariable Long id) {
		repo.deleteById(id);
	}
}