package com.vivahodisha.service.impl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.vivahodisha.dto.WeddingRequest;
import com.vivahodisha.dto.WeddingResponse;
import com.vivahodisha.entity.User;
import com.vivahodisha.entity.Wedding;
import com.vivahodisha.repository.UserRepository;
import com.vivahodisha.repository.WeddingRepository;
import com.vivahodisha.service.WeddingService;

@Service
public class WeddingServiceImpl implements WeddingService {

    @Autowired
    private WeddingRepository weddingRepository;

    @Autowired
    private UserRepository userRepository;

    @Override
    public WeddingResponse createWedding(Long userId, WeddingRequest request) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Wedding wedding = Wedding.builder()
                .weddingTitle(request.getWeddingTitle())
                .brideName(request.getBrideName())
                .groomName(request.getGroomName())
                .weddingDate(request.getWeddingDate())
                .weddingTime(request.getWeddingTime())
                .venue(request.getVenue())
                .city(request.getCity())
                .state(request.getState())
                .budget(request.getBudget())
                .guestCount(request.getGuestCount())
                .status("PLANNING")
                .user(user)
                .build();

        weddingRepository.save(wedding);

        return mapToResponse(wedding);
    }

    @Override
    public List<WeddingResponse> getAllWeddings() {
        return weddingRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public WeddingResponse getWeddingById(Long id) {

        Wedding wedding = weddingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Wedding not found"));

        return mapToResponse(wedding);
    }

    @Override
    public List<WeddingResponse> getWeddingsByUser(Long userId) {

        return weddingRepository.findByUserId(userId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public WeddingResponse updateWedding(Long id, WeddingRequest request) {

        Wedding wedding = weddingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Wedding not found"));

        wedding.setWeddingTitle(request.getWeddingTitle());
        wedding.setBrideName(request.getBrideName());
        wedding.setGroomName(request.getGroomName());
        wedding.setWeddingDate(request.getWeddingDate());
        wedding.setWeddingTime(request.getWeddingTime());
        wedding.setVenue(request.getVenue());
        wedding.setCity(request.getCity());
        wedding.setState(request.getState());
        wedding.setBudget(request.getBudget());
        wedding.setGuestCount(request.getGuestCount());

        weddingRepository.save(wedding);

        return mapToResponse(wedding);
    }

    @Override
    public void deleteWedding(Long id) {

        weddingRepository.deleteById(id);
    }

    private WeddingResponse mapToResponse(Wedding wedding) {

        return WeddingResponse.builder()
                .id(wedding.getId())
                .weddingTitle(wedding.getWeddingTitle())
                .brideName(wedding.getBrideName())
                .groomName(wedding.getGroomName())
                .weddingDate(wedding.getWeddingDate())
                .weddingTime(wedding.getWeddingTime())
                .venue(wedding.getVenue())
                .city(wedding.getCity())
                .state(wedding.getState())
                .budget(wedding.getBudget())
                .guestCount(wedding.getGuestCount())
                .status(wedding.getStatus())
                .build();
    }
}