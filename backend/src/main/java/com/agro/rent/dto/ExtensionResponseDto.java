package com.agro.rent.dto;

import com.agro.rent.entity.ExtensionStatus;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class ExtensionResponseDto {
    private Long id;
    private Long bookingId;
    private String machineName;
    private String farmerName;
    private String farmerPhone;
    private Integer requestedDays;
    private String reason;
    private ExtensionStatus status;
    private LocalDateTime createdAt;
}
