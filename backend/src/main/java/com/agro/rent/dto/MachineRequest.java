package com.agro.rent.dto;

import jakarta.validation.constraints.*;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MachineRequest {

    @NotBlank
    @Size(max = 100)
    private String name;

    @NotBlank
    @Size(max = 50)
    private String category;

    @NotBlank
    @Size(max = 1000)
    private String description;

    @NotNull
    @Positive
    private Double pricePerDay;

    @NotNull
    @PositiveOrZero
    private Double operatorCharge;

    @NotNull
    @Positive
    private Integer totalQuantity;

    @NotBlank
    @Size(max = 100)
    private String location;
}