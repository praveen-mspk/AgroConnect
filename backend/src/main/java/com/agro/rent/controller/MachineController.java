package com.agro.rent.controller;

import com.agro.rent.dto.MachineRequest;
import com.agro.rent.dto.MachineResponse;
import com.agro.rent.exception.BadRequestException;
import com.agro.rent.service.MachineService;
import com.agro.rent.util.SessionUtils;
import jakarta.servlet.http.HttpSession;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/machines")
@RequiredArgsConstructor
public class MachineController {

    private final MachineService machineService;

    @PostMapping
    public MachineResponse addMachine(@RequestBody MachineRequest request,
                                      HttpSession session) {

        Long userId = SessionUtils.getUserId(session);
        if (userId == null)
            throw new BadRequestException("Login required");

        return machineService.addMachine(userId, request);
    }

    @GetMapping("/owner")
    public List<MachineResponse> getOwnerMachines(HttpSession session) {

        Long userId = SessionUtils.getUserId(session);
        if (userId == null)
            throw new BadRequestException("Login required");

        return machineService.getOwnerMachines(userId);
    }

    @DeleteMapping("/{id}")
    public Map<String, Object> deleteMachine(@PathVariable Long id,
                                             HttpSession session) {

        Long userId = SessionUtils.getUserId(session);
        if (userId == null)
            throw new BadRequestException("Login required");

        machineService.deleteMachine(id, userId);

        return Map.of(
                "success", true,
                "message", "Machine deleted"
        );
    }

    @GetMapping
    public List<MachineResponse> searchMachines(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String location) {

        return machineService.searchActiveMachines(name, category, location);
    }

    @GetMapping("/{id}")
    public MachineResponse getMachine(@PathVariable Long id) {
        return machineService.getMachineById(id);
    }
}