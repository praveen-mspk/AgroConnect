package com.agro.rent.service;

import com.agro.rent.dto.MachineDemandRequestDto;
import com.agro.rent.dto.MachineDemandResponseDto;
import com.agro.rent.entity.DemandStatus;
import com.agro.rent.entity.MachineRequest;
import com.agro.rent.entity.User;
import com.agro.rent.exception.BadRequestException;
import com.agro.rent.exception.ResourceNotFoundException;
import com.agro.rent.repository.MachineRequestRepository;
import com.agro.rent.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MachineRequestService {

    private final MachineRequestRepository requestRepository;
    private final UserRepository userRepository;

    @Transactional
    public MachineDemandResponseDto createDemandRequest(Long farmerId, MachineDemandRequestDto dto) {
        User farmer = userRepository.findById(farmerId)
                .orElseThrow(() -> new ResourceNotFoundException("Farmer not found"));

        MachineRequest request = MachineRequest.builder()
                .machineName(dto.getMachineName())
                .category(dto.getCategory())
                .location(dto.getLocation())
                .description(dto.getDescription())
                .requiredDate(dto.getRequiredDate())
                .farmer(farmer)
                .status(DemandStatus.OPEN)
                .createdAt(LocalDateTime.now())
                .build();

        request = requestRepository.save(request);
        return mapToDto(request);
    }

    @Transactional(readOnly = true)
    public List<MachineDemandResponseDto> getAllOpenRequests() {
        return requestRepository.findByStatus(DemandStatus.OPEN).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<MachineDemandResponseDto> getFarmerRequests(Long farmerId) {
        return requestRepository.findByFarmerId(farmerId).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Transactional
    public void acceptRequest(Long ownerId, Long requestId) {
        MachineRequest request = requestRepository.findById(requestId)
                .orElseThrow(() -> new ResourceNotFoundException("Demand request not found"));

        if (request.getStatus() != DemandStatus.OPEN) {
            throw new BadRequestException("Request is already " + request.getStatus());
        }

        // Technically, any owner can accept it
        request.setStatus(DemandStatus.ACCEPTED);
        requestRepository.save(request);
    }

    private MachineDemandResponseDto mapToDto(MachineRequest req) {
        return MachineDemandResponseDto.builder()
                .id(req.getId())
                .machineName(req.getMachineName())
                .category(req.getCategory())
                .description(req.getDescription())
                .location(req.getLocation())
                .requiredDate(req.getRequiredDate())
                .farmerId(req.getFarmer().getId())
                .farmerName(req.getFarmer().getName())
                .status(req.getStatus())
                .createdAt(req.getCreatedAt())
                .build();
    }
}
