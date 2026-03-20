package com.agro.rent.dto;

import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BookingResponse {

    private Long id;
    private String machineName;
    private String farmerName;
    private Integer quantity;
    private LocalDate startDate;
    private LocalDate endDate;
    private Double totalPrice;
    private String status;
}