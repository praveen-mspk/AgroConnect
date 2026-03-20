package com.agro.rent.service;

import com.agro.rent.dto.ExtensionRequestDto;
import com.agro.rent.dto.ExtensionResponseDto;
import com.agro.rent.entity.*;
import com.agro.rent.exception.AccessDeniedException;
import com.agro.rent.exception.BadRequestException;
import com.agro.rent.exception.ResourceNotFoundException;
import com.agro.rent.repository.BookingExtensionRepository;
import com.agro.rent.repository.BookingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.agro.rent.util.PriceCalculator;
import com.agro.rent.util.DateUtil;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BookingExtensionService {

    private final BookingExtensionRepository extensionRepository;
    private final BookingRepository bookingRepository;

    @Transactional
    public ExtensionResponseDto requestExtension(Long farmerId, Long bookingId, ExtensionRequestDto dto) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

        if (!booking.getFarmer().getId().equals(farmerId)) {
            throw new AccessDeniedException("Not authorized to extend this booking");
        }

        if (booking.getStatus() != BookingStatus.PAID && booking.getStatus() != BookingStatus.APPROVED && booking.getStatus() != BookingStatus.PAYMENT_PENDING) {
            throw new BadRequestException("Only confirmed bookings can be extended.");
        }

        BookingExtensionRequest request = BookingExtensionRequest.builder()
                .booking(booking)
                .farmer(booking.getFarmer())
                .owner(booking.getMachine().getOwner())
                .requestedDays(dto.getRequestedDays())
                .reason(dto.getReason())
                .status(ExtensionStatus.PENDING)
                .createdAt(LocalDateTime.now())
                .build();

        return mapToDto(extensionRepository.save(request));
    }

    @Transactional(readOnly = true)
    public List<ExtensionResponseDto> getOwnerExtensionRequests(Long ownerId) {
        return extensionRepository.findByOwnerIdAndStatus(ownerId, ExtensionStatus.PENDING)
                .stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Transactional
    public void approveExtension(Long ownerId, Long extensionId) {
        BookingExtensionRequest request = extensionRepository.findById(extensionId)
                .orElseThrow(() -> new ResourceNotFoundException("Extension request not found"));

        if (!request.getOwner().getId().equals(ownerId)) {
            throw new AccessDeniedException("Not authorized to approve this request.");
        }

        if (request.getStatus() != ExtensionStatus.PENDING) {
            throw new BadRequestException("Request is already " + request.getStatus());
        }

        Booking booking = request.getBooking();
        LocalDate newEndDate = booking.getEndDate().plusDays(request.getRequestedDays());

        // Validate availability (Algorithm 1 Extension)
        List<BookingStatus> confirmingStatuses = List.of(BookingStatus.APPROVED, BookingStatus.PAID, BookingStatus.PAYMENT_PENDING);
        List<Booking> existingBookings = bookingRepository.findByMachineIdAndStatusIn(booking.getMachine().getId(), confirmingStatuses);

        for (LocalDate date = booking.getEndDate().plusDays(1); !date.isAfter(newEndDate); date = date.plusDays(1)) {
            int bookedOnDay = 0;
            for (Booking b : existingBookings) {
                if (b.getId().equals(booking.getId())) continue;
                if (!date.isBefore(b.getStartDate()) && !date.isAfter(b.getEndDate())) {
                    bookedOnDay += b.getQuantity();
                }
            }
            if (bookedOnDay + booking.getQuantity() > booking.getMachine().getTotalQuantity()) {
                throw new BadRequestException("Machine capacity reached for extension dates on " + date);
            }
        }

        request.setStatus(ExtensionStatus.APPROVED);
        extensionRepository.save(request);

        booking.setEndDate(newEndDate);
        double newTotal = PriceCalculator.calculateTotalPrice(
                booking.getMachine(),
                booking.getQuantity(),
                DateUtil.calculateDays(booking.getStartDate(), newEndDate),
                booking.getOperatorRequired());
        booking.setTotalPrice(newTotal);
        bookingRepository.save(booking);
    }

    @Transactional
    public void rejectExtension(Long ownerId, Long extensionId) {
        BookingExtensionRequest request = extensionRepository.findById(extensionId)
                .orElseThrow(() -> new ResourceNotFoundException("Extension request not found"));

        if (!request.getOwner().getId().equals(ownerId)) {
            throw new AccessDeniedException("Not authorized to reject this request.");
        }

        request.setStatus(ExtensionStatus.REJECTED);
        extensionRepository.save(request);
    }

    private ExtensionResponseDto mapToDto(BookingExtensionRequest req) {
        return ExtensionResponseDto.builder()
                .id(req.getId())
                .bookingId(req.getBooking().getId())
                .machineName(req.getBooking().getMachine().getName())
                .farmerName(req.getFarmer().getName())
                .farmerPhone(req.getFarmer().getPhone())
                .requestedDays(req.getRequestedDays())
                .reason(req.getReason())
                .status(req.getStatus())
                .createdAt(req.getCreatedAt())
                .build();
    }
}
