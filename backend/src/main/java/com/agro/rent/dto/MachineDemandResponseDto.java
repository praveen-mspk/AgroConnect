package com.agro.rent.dto;

import com.agro.rent.entity.DemandStatus;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
public class MachineDemandResponseDto {
    private Long id;
    private String machineName;
    private String category;
    private String description;
    private String location;
    private LocalDate requiredDate;
    private Long farmerId;
    private String farmerName;
    private DemandStatus status;
    private LocalDateTime createdAt;
}
