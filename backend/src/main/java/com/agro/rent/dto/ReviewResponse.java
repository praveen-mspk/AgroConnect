package com.agro.rent.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class ReviewResponse {
    private Long id;
    private Long machineId;
    private Long farmerId;
    private String farmerName;
    private Integer rating;
    private String comment;
    private LocalDateTime createdAt;
}
