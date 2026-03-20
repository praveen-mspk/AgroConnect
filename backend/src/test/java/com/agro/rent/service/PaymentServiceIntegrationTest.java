package com.agro.rent.service;

import com.agro.rent.dto.PaymentRequest;
import com.agro.rent.entity.*;
import com.agro.rent.repository.BookingRepository;
import com.agro.rent.repository.MachineRepository;
import com.agro.rent.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.time.LocalDate;
import java.time.LocalDateTime;

@SpringBootTest
public class PaymentServiceIntegrationTest {

    @Autowired
    private PaymentService paymentService;

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private MachineRepository machineRepository;

    @Test
    public void testCreatePayment() {
        try {
            // Create dummy user
            String unique = java.util.UUID.randomUUID().toString().substring(0, 10);
            User user = User.builder().name("Test").email(unique + "@payment.com").password("pass").phone(unique)
                    .role(Role.FARMER)
                    .build();
            userRepository.save(user);

            // Create dummy machine
            Machine machine = Machine.builder().name("Tractor").pricePerDay(100.0).totalQuantity(1).location("Test")
                    .owner(user).build();
            machineRepository.save(machine);

            // Create dummy booking
            Booking booking = Booking.builder()
                    .farmer(user)
                    .machine(machine)
                    .startDate(LocalDate.now())
                    .endDate(LocalDate.now().plusDays(1))
                    .quantity(1)
                    .totalPrice(100.0)
                    .status(BookingStatus.APPROVED)
                    .createdAt(LocalDateTime.now())
                    .build();
            booking = bookingRepository.save(booking);

            System.out.println("TEST_START: Booking saved with ID " + booking.getId());

            PaymentRequest req = new PaymentRequest();
            req.setPaymentType(PaymentType.ONLINE);

            Payment payment = paymentService.createPayment(booking.getId(), req);
            System.out.println("TEST_SUCCESS: Payment created with ID " + payment.getId());

        } catch (Exception e) {
            System.out.println("TEST_EXCEPTION_CAUGHT");
            e.printStackTrace();
        }
    }
}
