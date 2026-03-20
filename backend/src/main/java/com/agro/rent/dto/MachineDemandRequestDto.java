package com.agro.rent.dto;

import lombok.Data;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

@Data
public class MachineDemandRequestDto {
    @NotBlank(message = "Machine name is required")
    private String machineName;

    @NotBlank(message = "Category is required")
    private String category;

    @NotBlank(message = "Location is required")
    private String location;

    private String description;

    @NotNull(message = "Required date is required")
    private LocalDate requiredDate;
}
