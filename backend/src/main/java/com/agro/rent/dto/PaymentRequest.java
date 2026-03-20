package com.agro.rent.dto;

import com.agro.rent.entity.PaymentType;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PaymentRequest {

    @NotNull
    private PaymentType paymentType;
}