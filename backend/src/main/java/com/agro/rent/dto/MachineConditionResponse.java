package com.agro.rent.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class MachineConditionResponse {

    private Long id;
    private Long bookingId;
    private String damagedPartName;
    private String description;
    private String note;
    private List<String> images;
    private LocalDateTime createdAt;
}
