package com.vivahodisha.service;

import java.util.List;

import com.vivahodisha.dto.WeddingRequest;
import com.vivahodisha.dto.WeddingResponse;

public interface WeddingService {

    WeddingResponse createWedding(Long userId, WeddingRequest request);

    List<WeddingResponse> getAllWeddings();

    WeddingResponse getWeddingById(Long id);

    List<WeddingResponse> getWeddingsByUser(Long userId);

    WeddingResponse updateWedding(Long id, WeddingRequest request);

    void deleteWedding(Long id);

}