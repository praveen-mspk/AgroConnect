package com.agro.rent.controller;

import com.agro.rent.dto.ReviewRequest;
import com.agro.rent.dto.ReviewResponse;
import com.agro.rent.exception.BadRequestException;
import com.agro.rent.service.ReviewService;
import com.agro.rent.util.SessionUtils;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewService reviewService;

    @PostMapping("/{machineId}")
    public ReviewResponse addReview(
            @PathVariable Long machineId,
            @Valid @RequestBody ReviewRequest request,
            HttpSession session) {

        Long userId = SessionUtils.getUserId(session);
        if (userId == null) {
            throw new BadRequestException("Login required");
        }

        return reviewService.addReview(userId, machineId, request);
    }

    @GetMapping("/{machineId}")
    public List<ReviewResponse> getReviews(@PathVariable Long machineId) {
        return reviewService.getReviewsByMachineId(machineId);
    }
}
