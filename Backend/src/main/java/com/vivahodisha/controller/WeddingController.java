package com.vivahodisha.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.vivahodisha.dto.WeddingRequest;
import com.vivahodisha.dto.WeddingResponse;
import com.vivahodisha.service.WeddingService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/weddings")
@CrossOrigin(origins = "http://localhost:5173")
public class WeddingController {

    @Autowired
    private WeddingService weddingService;

    @PostMapping("/user/{userId}")
    public ResponseEntity<WeddingResponse> createWedding(
            @PathVariable Long userId,
            @Valid @RequestBody WeddingRequest request) {

        return new ResponseEntity<>(
                weddingService.createWedding(userId, request),
                HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<WeddingResponse>> getAllWeddings() {
        return ResponseEntity.ok(weddingService.getAllWeddings());
    }

    @GetMapping("/{id}")
    public ResponseEntity<WeddingResponse> getWeddingById(
            @PathVariable Long id) {

        return ResponseEntity.ok(weddingService.getWeddingById(id));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<WeddingResponse>> getWeddingsByUser(
            @PathVariable Long userId) {

        return ResponseEntity.ok(weddingService.getWeddingsByUser(userId));
    }

    @PutMapping("/{id}")
    public ResponseEntity<WeddingResponse> updateWedding(
            @PathVariable Long id,
            @Valid @RequestBody WeddingRequest request) {

        return ResponseEntity.ok(
                weddingService.updateWedding(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteWedding(
            @PathVariable Long id) {

        weddingService.deleteWedding(id);

        return ResponseEntity.ok("Wedding deleted successfully");
    }
}