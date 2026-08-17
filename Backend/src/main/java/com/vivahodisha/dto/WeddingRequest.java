package com.vivahodisha.dto;

import java.time.LocalDate;
import java.time.LocalTime;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class WeddingRequest {

    @NotBlank(message = "Wedding title is required")
    private String weddingTitle;

    @NotBlank(message = "Bride name is required")
    private String brideName;

    @NotBlank(message = "Groom name is required")
    private String groomName;

    @NotNull(message = "Wedding date is required")
    private LocalDate weddingDate;

    @NotNull(message = "Wedding time is required")
    private LocalTime weddingTime;

    @NotBlank(message = "Venue is required")
    private String venue;

    @NotBlank(message = "City is required")
    private String city;

    @NotBlank(message = "State is required")
    private String state;

    @NotNull(message = "Budget is required")
    private Double budget;

    @Min(value = 1, message = "Guest count must be greater than 0")
    private Integer guestCount;
}