package com.agro.rent.controller;

import com.agro.rent.dto.PaymentRequest;
import com.agro.rent.entity.Payment;
import com.agro.rent.entity.PaymentStatus;
import com.agro.rent.entity.Role;
import com.agro.rent.exception.BadRequestException;
import com.agro.rent.service.PaymentService;
import com.agro.rent.util.SessionUtils;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping("/{bookingId}")
    public Map<String, Object> createPayment(@PathVariable Long bookingId,
            @Valid @RequestBody PaymentRequest request,
            HttpSession session) {

        Role role = SessionUtils.getRole(session);

        if (role != Role.FARMER)
            throw new BadRequestException("Only farmers can pay");

        Payment payment = paymentService.createPayment(bookingId, request);

        return Map.of(
                "success", true,
                "paymentId", payment.getId(),
                "stripeSessionId", payment.getStripeSessionId() != null ? payment.getStripeSessionId() : "",
                "checkoutUrl", payment.getCheckoutUrl() != null ? payment.getCheckoutUrl() : "");
    }

    @PutMapping("/{paymentId}/complete")
    public Map<String, Object> completePayment(
            @PathVariable Long paymentId,
            @RequestParam PaymentStatus status) {

        paymentService.completePayment(paymentId, status);

        return Map.of("message", "Payment updated");
    }

    @PutMapping("/booking/{bookingId}/offline-paid")
    public Map<String, Object> completeOfflinePayment(@PathVariable Long bookingId) {
        paymentService.completeOfflinePayment(bookingId);
        return Map.of("message", "Offline payment received and booking confirmed");
    }
}