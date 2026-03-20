package com.agro.rent.controller;

import com.agro.rent.dto.BookingRequest;
import com.agro.rent.dto.BookingResponse;
import com.agro.rent.entity.Role;
import com.agro.rent.exception.BadRequestException;
import com.agro.rent.service.BookingService;
import com.agro.rent.util.SessionUtils;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;

    @PostMapping("/{machineId}")
    public BookingResponse createBooking(@PathVariable Long machineId,
                                         @Valid @RequestBody BookingRequest request,
                                         HttpSession session) {

        Long userId = SessionUtils.getUserId(session);
        Role role = SessionUtils.getRole(session);

        if (userId == null || role == null)
            throw new BadRequestException("Login required");

        if (role != Role.FARMER)
            throw new BadRequestException("Only farmers can book");

        return bookingService.createBooking(userId, machineId, request);
    }

    @PutMapping("/{bookingId}/approve")
    public Map<String, Object> approveBooking(@PathVariable Long bookingId,
                                              HttpSession session) {

        Long userId = SessionUtils.getUserId(session);
        Role role = SessionUtils.getRole(session);

        if (role != Role.OWNER)
            throw new BadRequestException("Only owners can approve");

        bookingService.approveBooking(bookingId, userId);

        return Map.of("message", "Booking approved");
    }

    @PutMapping("/{bookingId}/reject")
    public Map<String, Object> rejectBooking(@PathVariable Long bookingId,
                                             HttpSession session) {

        Long userId = SessionUtils.getUserId(session);
        Role role = SessionUtils.getRole(session);

        if (role != Role.OWNER)
            throw new BadRequestException("Only owners can reject");

        bookingService.rejectBooking(bookingId, userId);

        return Map.of("message", "Booking rejected");
    }

    @GetMapping("/machine/{machineId}")
    public List<BookingResponse> getBookingsByMachine(@PathVariable Long machineId) {
        return bookingService.getBookingsByMachineId(machineId);
    }

    @GetMapping("/my")
    public List<BookingResponse> getMyBookings(HttpSession session) {

        Long userId = SessionUtils.getUserId(session);
        if (userId == null)
            throw new BadRequestException("Login required");

        return bookingService.getFarmerBookings(userId);
    }

    @GetMapping("/owner")
    public List<BookingResponse> getOwnerBookings(HttpSession session) {
        Long userId = SessionUtils.getUserId(session);
        Role role = SessionUtils.getRole(session);

        if (userId == null || role != Role.OWNER)
            throw new BadRequestException("Owner access required");

        return bookingService.getOwnerBookings(userId);
    }

    @GetMapping("/{id}")
    public BookingResponse getBookingById(@PathVariable Long id,
                                          HttpSession session) {

        Long userId = SessionUtils.getUserId(session);
        Role role = SessionUtils.getRole(session);

        if (userId == null || role == null)
            throw new BadRequestException("Login required");

        return bookingService.getBookingDetails(id, userId, role);
    }
}