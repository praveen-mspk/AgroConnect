package com.agro.rent.service;

import com.agro.rent.dto.BookingRequest;
import com.agro.rent.dto.BookingResponse;
import com.agro.rent.entity.*;
import com.agro.rent.exception.AccessDeniedException;
import com.agro.rent.exception.BadRequestException;
import com.agro.rent.exception.ResourceNotFoundException;
import com.agro.rent.repository.BookingRepository;
import com.agro.rent.repository.MachineRepository;
import com.agro.rent.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Isolation;
import org.springframework.transaction.annotation.Transactional;
import com.agro.rent.exception.MachineUnavailableException;
import com.agro.rent.util.DateUtil;
import com.agro.rent.util.PriceCalculator;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final MachineRepository machineRepository;
    private final UserRepository userRepository;
    private final SmsService smsService;

    @Transactional(isolation = Isolation.SERIALIZABLE)
    public BookingResponse createBooking(Long farmerId, Long machineId, BookingRequest request) {

        Machine machine = machineRepository.findById(machineId)
                .orElseThrow(() -> new ResourceNotFoundException("Machine not found"));

        if (machine.getStatus() != MachineStatus.ACTIVE) {
            throw new BadRequestException("Machine is not available");
        }

        User farmer = userRepository.findById(farmerId)
                .orElseThrow(() -> new ResourceNotFoundException("Farmer not found"));

        DateUtil.validateDateRange(request.getStartDate(), request.getEndDate());

        List<BookingStatus> confirmingStatuses = List.of(BookingStatus.APPROVED, BookingStatus.PAID);
        List<Booking> existingBookings = bookingRepository.findByMachineIdAndStatusIn(machineId, confirmingStatuses);

        for (LocalDate date = request.getStartDate(); !date.isAfter(request.getEndDate()); date = date.plusDays(1)) {
            int bookedOnDay = 0;
            for (Booking b : existingBookings) {
                if (!date.isBefore(b.getStartDate()) && !date.isAfter(b.getEndDate())) {
                    bookedOnDay += b.getQuantity();
                }
            }
            if (bookedOnDay + request.getQuantity() > machine.getTotalQuantity()) {
                throw new MachineUnavailableException("Not enough machines available for " + date);
            }
        }

        long days = DateUtil.calculateDays(request.getStartDate(), request.getEndDate());
        double total = PriceCalculator.calculateTotalPrice(machine, request.getQuantity(), days, request.getOperatorRequired());

        Booking booking = Booking.builder()
                .machine(machine)
                .farmer(farmer)
                .quantity(request.getQuantity())
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .operatorRequired(request.getOperatorRequired())
                .totalPrice(total)
                .status(BookingStatus.PENDING)
                .createdAt(LocalDateTime.now())
                .build();

        booking = bookingRepository.save(booking);
        return toResponse(booking);
    }

    @Transactional(isolation = Isolation.SERIALIZABLE)
    public void approveBooking(Long bookingId, Long ownerId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

        if (!booking.getMachine().getOwner().getId().equals(ownerId))
            throw new AccessDeniedException("Access denied");

        List<BookingStatus> confirmingStatuses = List.of(BookingStatus.APPROVED, BookingStatus.PAID);
        List<Booking> existingBookings = bookingRepository.findByMachineIdAndStatusIn(booking.getMachine().getId(), confirmingStatuses);

        for (LocalDate date = booking.getStartDate(); !date.isAfter(booking.getEndDate()); date = date.plusDays(1)) {
            int bookedOnDay = 0;
            for (Booking b : existingBookings) {
                if (b.getId().equals(bookingId)) continue;
                if (!date.isBefore(b.getStartDate()) && !date.isAfter(b.getEndDate())) {
                    bookedOnDay += b.getQuantity();
                }
            }
            if (bookedOnDay + booking.getQuantity() > booking.getMachine().getTotalQuantity()) {
                throw new MachineUnavailableException("Cannot approve: Not enough machines available for " + date);
            }
        }

        booking.setStatus(BookingStatus.APPROVED);
        bookingRepository.save(booking);

        smsService.sendApprovalSms(booking.getFarmer().getPhone(), booking.getMachine().getName());
    }

    public void rejectBooking(Long bookingId, Long ownerId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

        if (!booking.getMachine().getOwner().getId().equals(ownerId))
            throw new AccessDeniedException("Access denied");

        booking.setStatus(BookingStatus.REJECTED);
        bookingRepository.save(booking);
    }

    @Transactional(readOnly = true)
    public List<BookingResponse> getFarmerBookings(Long farmerId) {
        User farmer = userRepository.findById(farmerId)
                .orElseThrow(() -> new ResourceNotFoundException("Farmer not found"));

        return bookingRepository.findByFarmer(farmer).stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<BookingResponse> getOwnerBookings(Long ownerId) {
        return bookingRepository.findByMachineOwnerId(ownerId).stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public BookingResponse getBookingDetails(Long bookingId, Long userId, Role role) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

        if (role == Role.FARMER) {
            if (!booking.getFarmer().getId().equals(userId)) {
                throw new AccessDeniedException("Access denied");
            }
        } else if (role == Role.OWNER) {
            if (!booking.getMachine().getOwner().getId().equals(userId)) {
                throw new AccessDeniedException("Access denied");
            }
        } else {
            throw new AccessDeniedException("Access denied");
        }

        return toResponse(booking);
    }

    @Transactional(readOnly = true)
    public List<BookingResponse> getBookingsByMachineId(Long machineId) {
        return bookingRepository.findByMachineId(machineId).stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    private BookingResponse toResponse(Booking booking) {
        return BookingResponse.builder()
                .id(booking.getId())
                .machineName(booking.getMachine().getName())
                .farmerName(booking.getFarmer().getName())
                .quantity(booking.getQuantity())
                .startDate(booking.getStartDate())
                .endDate(booking.getEndDate())
                .totalPrice(booking.getTotalPrice())
                .status(booking.getStatus().name())
                .build();
    }
}