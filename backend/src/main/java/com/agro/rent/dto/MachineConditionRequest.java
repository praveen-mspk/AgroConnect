package com.agro.rent.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class MachineConditionRequest {

    @NotBlank(message = "Damaged part name is required")
    private String damagedPartName;

    @NotBlank(message = "Description is required")
    private String description;

    private String note;
}
