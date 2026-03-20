package com.agro.rent.service;

import com.agro.rent.dto.ReviewRequest;
import com.agro.rent.dto.ReviewResponse;
import com.agro.rent.entity.Booking;
import com.agro.rent.entity.BookingStatus;
import com.agro.rent.entity.Machine;
import com.agro.rent.entity.Review;
import com.agro.rent.entity.User;
import com.agro.rent.exception.BadRequestException;
import com.agro.rent.exception.ResourceNotFoundException;
import com.agro.rent.repository.BookingRepository;
import com.agro.rent.repository.MachineRepository;
import com.agro.rent.repository.ReviewRepository;
import com.agro.rent.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final MachineRepository machineRepository;
    private final UserRepository userRepository;
    private final BookingRepository bookingRepository;

    @Transactional
    public ReviewResponse addReview(Long farmerId, Long machineId, ReviewRequest request) {
        User farmer = userRepository.findById(farmerId)
                .orElseThrow(() -> new ResourceNotFoundException("Farmer not found"));

        Machine machine = machineRepository.findById(machineId)
                .orElseThrow(() -> new ResourceNotFoundException("Machine not found"));

        // Verify if farmer has booked and used this machine
        List<Booking> farmerBookings = bookingRepository.findByFarmer(farmer);
        boolean hasCompletedBooking = farmerBookings.stream()
                .anyMatch(b -> b.getMachine().getId().equals(machineId) &&
                        (b.getStatus() == BookingStatus.APPROVED || b.getStatus() == BookingStatus.PAID));

        if (!hasCompletedBooking) {
            throw new BadRequestException("You can only review machines you have booked and had approved/paid.");
        }

        // Check if review already exists
        if (reviewRepository.findByMachineIdAndFarmerId(machineId, farmerId).isPresent()) {
            throw new BadRequestException("You have already reviewed this machine.");
        }

        Review review = Review.builder()
                .machine(machine)
                .farmer(farmer)
                .rating(request.getRating())
                .comment(request.getComment())
                .createdAt(LocalDateTime.now())
                .build();

        Review savedReview = reviewRepository.save(review);
        return mapToResponse(savedReview);
    }

    @Transactional(readOnly = true)
    public List<ReviewResponse> getReviewsByMachineId(Long machineId) {
        return reviewRepository.findByMachineIdOrderByCreatedAtDesc(machineId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    private ReviewResponse mapToResponse(Review review) {
        return ReviewResponse.builder()
                .id(review.getId())
                .machineId(review.getMachine().getId())
                .farmerId(review.getFarmer().getId())
                .farmerName(review.getFarmer().getName())
                .rating(review.getRating())
                .comment(review.getComment())
                .createdAt(review.getCreatedAt())
                .build();
    }
}
