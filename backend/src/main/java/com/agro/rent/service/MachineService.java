package com.agro.rent.service;

import com.agro.rent.dto.MachineRequest;
import com.agro.rent.dto.MachineResponse;
import com.agro.rent.entity.*;
import com.agro.rent.exception.AccessDeniedException;
import com.agro.rent.exception.ResourceNotFoundException;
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
public class MachineService {

        private final MachineRepository machineRepository;
        private final UserRepository userRepository;
        private final ReviewRepository reviewRepository;
        private final CloudinaryService cloudinaryService;

        @Transactional
        public MachineResponse addMachine(Long ownerId, MachineRequest request) {

                User owner = userRepository.findById(ownerId)
                                .orElseThrow(() -> new ResourceNotFoundException("Owner not found"));

                Machine machine = Machine.builder()
                                .name(request.getName())
                                .category(request.getCategory())
                                .description(request.getDescription())
                                .pricePerDay(request.getPricePerDay())
                                .operatorCharge(request.getOperatorCharge())
                                .totalQuantity(request.getTotalQuantity())
                                .location(request.getLocation())
                                .status(MachineStatus.ACTIVE)
                                .owner(owner)
                                .createdAt(LocalDateTime.now())
                                .build();

                Machine savedMachine = machineRepository.save(machine);

                return mapToResponse(savedMachine);
        }

        @Transactional(readOnly = true)
        public List<MachineResponse> getOwnerMachines(Long ownerId) {

                List<Machine> machines = machineRepository.findByOwnerId(ownerId);

                return machines.stream()
                                .map(this::mapToResponse)
                                .toList();
        }

        @Transactional
        public void deleteMachine(Long machineId, Long ownerId) {

                Machine machine = machineRepository.findById(machineId)
                                .orElseThrow(() -> new ResourceNotFoundException("Machine not found"));

                if (!machine.getOwner().getId().equals(ownerId))
                        throw new AccessDeniedException("Access denied");

                // Cleanup Cloudinary Media
                if (machine.getImages() != null) {
                        machine.getImages().forEach(img -> cloudinaryService.deleteFile(img.getImageUrl()));
                }
                if (machine.getVideos() != null) {
                        machine.getVideos().forEach(vid -> cloudinaryService.deleteFile(vid.getVideoUrl()));
                }

                machineRepository.delete(machine);
        }

        @Transactional(readOnly = true)
        public List<MachineResponse> searchActiveMachines(String name,
                        String category,
                        String location) {

                List<Machine> machines = machineRepository.searchMachines(
                                MachineStatus.ACTIVE,
                                name,
                                category,
                                location);

                return machines.stream()
                                .map(this::mapToResponse)
                                .toList();
        }

        @Transactional(readOnly = true)
        public MachineResponse getMachineById(Long id) {

                Machine machine = machineRepository.findById(id)
                                .orElseThrow(() -> new ResourceNotFoundException("Machine not found"));

                return mapToResponse(machine);
        }

        private MachineResponse mapToResponse(Machine machine) {
                MachineResponse.MachineResponseBuilder builder = MachineResponse.builder()
                                .id(machine.getId())
                                .name(machine.getName())
                                .category(machine.getCategory())
                                .description(machine.getDescription())
                                .pricePerDay(machine.getPricePerDay())
                                .operatorCharge(machine.getOperatorCharge())
                                .totalQuantity(machine.getTotalQuantity())
                                .location(machine.getLocation())
                                .status(machine.getStatus().name())
                                .ownerName(machine.getOwner().getName());

                if (machine.getImages() != null && !machine.getImages().isEmpty()) {
                        builder.images(machine.getImages().stream().map(MachineImage::getImageUrl).toList());
                }
                if (machine.getVideos() != null && !machine.getVideos().isEmpty()) {
                        builder.videos(machine.getVideos().stream().map(MachineVideo::getVideoUrl).toList());
                }

                List<Review> reviews = reviewRepository.findByMachineIdOrderByCreatedAtDesc(machine.getId());
                if (reviews.isEmpty()) {
                        builder.averageRating(0.0);
                        builder.reviewCount(0);
                } else {
                        double avg = reviews.stream().mapToInt(Review::getRating).average().orElse(0.0);
                        builder.averageRating(Math.round(avg * 10.0) / 10.0);
                        builder.reviewCount(reviews.size());
                }

                return builder.build();
        }
}