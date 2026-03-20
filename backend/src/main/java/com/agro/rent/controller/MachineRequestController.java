package com.agro.rent.controller;

import com.agro.rent.dto.MachineDemandRequestDto;
import com.agro.rent.dto.MachineDemandResponseDto;
import com.agro.rent.entity.Role;
import com.agro.rent.service.MachineRequestService;
import com.agro.rent.util.SessionUtils;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/machine-requests")
@RequiredArgsConstructor
public class MachineRequestController {

    private final MachineRequestService requestService;

    @PostMapping
    public ResponseEntity<MachineDemandResponseDto> createDemandRequest(
            @Valid @RequestBody MachineDemandRequestDto requestDto,
            HttpSession session) {
        SessionUtils.requireRole(session, Role.FARMER);
        Long farmerId = SessionUtils.getUserId(session);
        MachineDemandResponseDto response = requestService.createDemandRequest(farmerId, requestDto);
        return ResponseEntity.ok(response);
    }

    @GetMapping
    public ResponseEntity<List<MachineDemandResponseDto>> getAllOpenRequests(HttpSession session) {
        // Owners use this to view open requests in the market
        SessionUtils.requireRole(session, Role.OWNER);
        List<MachineDemandResponseDto> requests = requestService.getAllOpenRequests();
        return ResponseEntity.ok(requests);
    }

    @GetMapping("/me")
    public ResponseEntity<List<MachineDemandResponseDto>> getMyRequests(HttpSession session) {
        // Farmers use this to view their own requests
        SessionUtils.requireRole(session, Role.FARMER);
        Long farmerId = SessionUtils.getUserId(session);
        List<MachineDemandResponseDto> requests = requestService.getFarmerRequests(farmerId);
        return ResponseEntity.ok(requests);
    }

    @PutMapping("/{id}/accept")
    public ResponseEntity<Void> acceptRequest(
            @PathVariable Long id,
            HttpSession session) {
        SessionUtils.requireRole(session, Role.OWNER);
        Long ownerId = SessionUtils.getUserId(session);
        requestService.acceptRequest(ownerId, id);
        return ResponseEntity.ok().build();
    }
}
