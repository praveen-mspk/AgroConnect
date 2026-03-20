package com.agro.rent.dto;

import lombok.Data;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

@Data
public class ExtensionRequestDto {
    @NotNull(message = "Requested days cannot be null")
    @Min(value = 1, message = "Requested days must be at least 1")
    private Integer requestedDays;

    private String reason;
}
