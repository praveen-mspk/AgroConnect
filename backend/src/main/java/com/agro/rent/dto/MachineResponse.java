package com.agro.rent.dto;

import java.util.List;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MachineResponse {

    private Long id;
    private String name;
    private String category;
    private String description;
    private Double pricePerDay;
    private Double operatorCharge;
    private Integer totalQuantity;
    private String location;
    private String status;
    private String ownerName;

    private List<String> images;
    private List<String> videos;

    private Double averageRating;
    private Integer reviewCount;

}
