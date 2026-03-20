package com.agro.rent.controller;

import com.agro.rent.dto.LoginRequest;
import com.agro.rent.dto.RegisterRequest;
import com.agro.rent.entity.User;
import com.agro.rent.exception.BadRequestException;
import com.agro.rent.service.AuthService;
import com.agro.rent.util.SessionUtils;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import java.util.Map;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public Map<String, Object> register(@Valid @RequestBody RegisterRequest request) {
        authService.register(request);

        return Map.of(
                "success", true,
                "message", "User registered successfully");
    }

    @PostMapping("/login")
    public Map<String, Object> login(@Valid @RequestBody LoginRequest request,
            HttpSession session) {

        User user = authService.login(request, session);

        return Map.of(
                "success", true,
                "role", user.getRole().name());
    }

    @PostMapping("/logout")
    public Map<String, Object> logout(HttpSession session) {
        authService.logout(session);

        return Map.of(
                "success", true,
                "message", "Logged out successfully");
    }

    @GetMapping("/me")
    public Map<String, Object> me(HttpSession session) {
        Long userId = SessionUtils.getUserId(session);
        if (userId == null) {
            throw new BadRequestException("Not logged in");
        }
        User user = authService.getUserById(userId);
        return Map.of(
                "success", true,
                "role", user.getRole().name());
    }
}