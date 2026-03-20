package com.agro.rent.controller;

import com.agro.rent.dto.MachineConditionRequest;
import com.agro.rent.dto.MachineConditionResponse;
import com.agro.rent.exception.BadRequestException;
import com.agro.rent.service.MachineConditionService;
import com.agro.rent.util.SessionUtils;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/conditions")
@RequiredArgsConstructor
public class MachineConditionController {

    private final MachineConditionService conditionService;

    @PostMapping("/{bookingId}")
    public MachineConditionResponse addCondition(
            @PathVariable Long bookingId,
            @Valid @RequestBody MachineConditionRequest request,
            HttpSession session) {

        Long userId = SessionUtils.getUserId(session);
        if (userId == null)
            throw new BadRequestException("Login required");

        return conditionService.addCondition(userId, bookingId, request);
    }

    @GetMapping("/{bookingId}")
    public MachineConditionResponse getCondition(
            @PathVariable Long bookingId,
            HttpSession session) {

        Long userId = SessionUtils.getUserId(session);
        if (userId == null)
            throw new BadRequestException("Login required");

        return conditionService.getConditionByBookingId(bookingId, userId);
    }
}
