package com.agro.rent.service;

import com.agro.rent.dto.PaymentRequest;
import com.agro.rent.entity.*;
import com.agro.rent.exception.BadRequestException;
import com.agro.rent.exception.ResourceNotFoundException;
import com.agro.rent.repository.BookingRepository;
import com.agro.rent.repository.PaymentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import org.springframework.beans.factory.annotation.Value;
import com.stripe.Stripe;
import com.stripe.model.checkout.Session;
import com.stripe.param.checkout.SessionCreateParams;

@Service
@RequiredArgsConstructor
public class PaymentService {

    private final BookingRepository bookingRepository;
    private final PaymentRepository paymentRepository;

    @Value("${stripe.secret.key}")
    private String stripeSecretKey;

    public Payment createPayment(Long bookingId, PaymentRequest request) {

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

        if (booking.getStatus() != BookingStatus.APPROVED)
            throw new BadRequestException("Payment not allowed before approval");

        Payment payment = Payment.builder()
                .booking(booking)
                .amount(booking.getTotalPrice())
                .paymentType(request.getPaymentType())
                .createdAt(LocalDateTime.now())
                .build();

        if (request.getPaymentType() == PaymentType.ONLINE) {

            payment.setStatus(PaymentStatus.PROCESSING);
            booking.setStatus(BookingStatus.PAYMENT_PENDING);
            paymentRepository.save(payment);
            bookingRepository.save(booking);

            try {
                Stripe.apiKey = stripeSecretKey;

                String frontendUrl = System.getenv("FRONTEND_URL");
                if (frontendUrl == null || frontendUrl.isEmpty()) {
                    frontendUrl = "http://localhost:5173";
                }
                // Normalize trailing slash
                if (frontendUrl.endsWith("/")) {
                    frontendUrl = frontendUrl.substring(0, frontendUrl.length() - 1);
                }

                SessionCreateParams params = SessionCreateParams.builder()
                        .addPaymentMethodType(SessionCreateParams.PaymentMethodType.CARD)
                        .setMode(SessionCreateParams.Mode.PAYMENT)
                        .setSuccessUrl(frontendUrl + "/payment-success?session_id={CHECKOUT_SESSION_ID}&payment_id="
                                + payment.getId())
                        .setCancelUrl(frontendUrl + "/payment-cancel?payment_id=" + payment.getId())
                        .addLineItem(
                                SessionCreateParams.LineItem.builder()
                                        .setQuantity(1L)
                                        .setPriceData(
                                                SessionCreateParams.LineItem.PriceData.builder()
                                                        .setCurrency("inr")
                                                        .setUnitAmount((long) (booking.getTotalPrice() * 100)) // Stripe
                                                                                                               // expects
                                                                                                               // amount
                                                                                                               // in
                                                                                                               // cents/paise
                                                        .setProductData(
                                                                SessionCreateParams.LineItem.PriceData.ProductData
                                                                        .builder()
                                                                        .setName("Machine Rental: "
                                                                                + booking.getMachine().getName())
                                                                        .setDescription(
                                                                                "Booking ID: " + booking.getId())
                                                                        .build())
                                                        .build())
                                        .build())
                        .build();

                Session session = Session.create(params);

                payment.setStripeSessionId(session.getId());
                payment.setCheckoutUrl(session.getUrl());
                paymentRepository.save(payment);

            } catch (Exception e) {
                e.printStackTrace();
                throw new com.agro.rent.exception.BadRequestException(
                        "Could not initiate Stripe payment: " + e.getMessage());
            }

        } else {

            payment.setStatus(PaymentStatus.PENDING);
            booking.setStatus(BookingStatus.PAYMENT_PENDING);
            paymentRepository.save(payment);
            bookingRepository.save(booking);
        }

        return payment;
    }

    public void completePayment(Long paymentId, PaymentStatus status) {

        Payment payment = paymentRepository.findById(paymentId)
                .orElseThrow(() -> new ResourceNotFoundException("Payment not found"));

        Booking booking = payment.getBooking();

        if (status == PaymentStatus.PAID) {

            payment.setStatus(PaymentStatus.PAID);
            booking.setStatus(BookingStatus.PAID);

        } else if (status == PaymentStatus.FAILED) {

            payment.setStatus(PaymentStatus.FAILED);
            booking.setStatus(BookingStatus.APPROVED);

        } else {
            throw new BadRequestException("Invalid payment status");
        }

        paymentRepository.save(payment);
        bookingRepository.save(booking);
    }

    public void completeOfflinePayment(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

        if (booking.getStatus() != BookingStatus.PAYMENT_PENDING) {
            throw new BadRequestException("Booking is not awaiting payment");
        }

        // Find the pending payment record for this booking
        Payment payment = paymentRepository.findAll().stream()
                .filter(p -> p.getBooking().getId().equals(bookingId) && p.getStatus() == PaymentStatus.PENDING)
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Pending offline payment record not found"));

        payment.setStatus(PaymentStatus.PAID);
        booking.setStatus(BookingStatus.PAID);

        paymentRepository.save(payment);
        bookingRepository.save(booking);
    }

}