package com.agro.rent.service;

import com.agro.rent.dto.MachineConditionRequest;
import com.agro.rent.dto.MachineConditionResponse;
import com.agro.rent.entity.Booking;
import com.agro.rent.entity.BookingStatus;
import com.agro.rent.entity.MachineCondition;
import com.agro.rent.exception.BadRequestException;
import com.agro.rent.exception.ResourceNotFoundException;
import com.agro.rent.repository.BookingRepository;
import com.agro.rent.repository.MachineConditionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@Transactional
@RequiredArgsConstructor
public class MachineConditionService {

    private final MachineConditionRepository conditionRepository;
    private final BookingRepository bookingRepository;

    public MachineConditionResponse addCondition(Long userId, Long bookingId, MachineConditionRequest request) {

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

        if (!booking.getFarmer().getId().equals(userId)) {
            throw new BadRequestException("Only the booking farmer can upload a condition report");
        }

        if (booking.getStatus() != BookingStatus.APPROVED && 
            booking.getStatus() != BookingStatus.PAID && 
            booking.getStatus() != BookingStatus.PAYMENT_PENDING) {
            throw new BadRequestException("Condition can only be uploaded if booking is approved, paid, or awaiting offline payment confirmation");
        }

        if (conditionRepository.findByBookingId(bookingId).isPresent()) {
            throw new BadRequestException("A condition report already exists for this booking");
        }

        MachineCondition condition = MachineCondition.builder()
                .booking(booking)
                .damagedPartName(request.getDamagedPartName())
                .description(request.getDescription())
                .note(request.getNote())
                .createdAt(LocalDateTime.now())
                .build();

        MachineCondition saved = conditionRepository.save(condition);

        return mapToResponse(saved);
    }

    public MachineConditionResponse getConditionByBookingId(Long bookingId, Long userId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

        // Only owner or farmer can view
        if (!booking.getFarmer().getId().equals(userId) && !booking.getMachine().getOwner().getId().equals(userId)) {
            throw new BadRequestException("Not authorized to view this condition report");
        }

        MachineCondition condition = conditionRepository.findByBookingId(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Condition report not found"));

        return mapToResponse(condition);
    }

    private MachineConditionResponse mapToResponse(MachineCondition condition) {
        // Eagerly initialize the lazily-loaded images collection to prevent Jackson
        // serialization errors
        if (condition.getImages() != null) {
            condition.getImages().size();
        }

        return MachineConditionResponse.builder()
                .id(condition.getId())
                .bookingId(condition.getBooking().getId())
                .damagedPartName(condition.getDamagedPartName())
                .description(condition.getDescription())
                .note(condition.getNote())
                .images(condition.getImages())
                .createdAt(condition.getCreatedAt())
                .build();
    }
}
