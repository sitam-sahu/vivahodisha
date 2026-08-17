package com.vivahodisha.dto;

import java.time.LocalDate;
import java.time.LocalTime;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WeddingResponse {

    private Long id;

    private String weddingTitle;

    private String brideName;

    private String groomName;

    private LocalDate weddingDate;

    private LocalTime weddingTime;

    private String venue;

    private String city;

    private String state;

    private Double budget;

    private Integer guestCount;

    private String status;
}