package com.agro.rent.controller;

import com.agro.rent.dto.ExtensionRequestDto;
import com.agro.rent.dto.ExtensionResponseDto;
import com.agro.rent.entity.Role;
import com.agro.rent.service.BookingExtensionService;
import com.agro.rent.util.SessionUtils;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/extensions")
@RequiredArgsConstructor
public class BookingExtensionController {

    private final BookingExtensionService extensionService;

    @PostMapping("/{bookingId}")
    public ResponseEntity<ExtensionResponseDto> requestExtension(
            @PathVariable Long bookingId,
            @Valid @RequestBody ExtensionRequestDto requestDto,
            HttpSession session) {
        SessionUtils.requireRole(session, Role.FARMER);
        Long farmerId = SessionUtils.getUserId(session);
        ExtensionResponseDto response = extensionService.requestExtension(farmerId, bookingId, requestDto);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/owner")
    public ResponseEntity<List<ExtensionResponseDto>> getOwnerRequests(HttpSession session) {
        SessionUtils.requireRole(session, Role.OWNER);
        Long ownerId = SessionUtils.getUserId(session);
        List<ExtensionResponseDto> requests = extensionService.getOwnerExtensionRequests(ownerId);
        return ResponseEntity.ok(requests);
    }

    @PutMapping("/{id}/approve")
    public ResponseEntity<Void> approveExtension(
            @PathVariable Long id,
            HttpSession session) {
        SessionUtils.requireRole(session, Role.OWNER);
        Long ownerId = SessionUtils.getUserId(session);
        extensionService.approveExtension(ownerId, id);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/{id}/reject")
    public ResponseEntity<Void> rejectExtension(
            @PathVariable Long id,
            HttpSession session) {
        SessionUtils.requireRole(session, Role.OWNER);
        Long ownerId = SessionUtils.getUserId(session);
        extensionService.rejectExtension(ownerId, id);
        return ResponseEntity.ok().build();
    }
}
