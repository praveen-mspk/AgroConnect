package com.agro.rent.controller;

import com.agro.rent.entity.Machine;
import com.agro.rent.entity.MachineImage;
import com.agro.rent.entity.MachineVideo;
import com.agro.rent.exception.BadRequestException;
import com.agro.rent.exception.ResourceNotFoundException;
import com.agro.rent.repository.MachineImageRepository;
import com.agro.rent.repository.MachineRepository;
import com.agro.rent.repository.MachineVideoRepository;
import com.agro.rent.service.CloudinaryService;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Set;

@RestController
@RequestMapping("/api/upload")
public class FileUploadController {

    private final MachineRepository machineRepository;
    private final MachineImageRepository imageRepository;
    private final MachineVideoRepository videoRepository;
    private final com.agro.rent.repository.MachineConditionRepository conditionRepository;
    private final CloudinaryService cloudinaryService;

    public FileUploadController(MachineRepository machineRepository,
            MachineImageRepository imageRepository,
            MachineVideoRepository videoRepository,
            com.agro.rent.repository.MachineConditionRepository conditionRepository,
            CloudinaryService cloudinaryService) {
        this.machineRepository = machineRepository;
        this.imageRepository = imageRepository;
        this.videoRepository = videoRepository;
        this.conditionRepository = conditionRepository;
        this.cloudinaryService = cloudinaryService;
    }

    private static final Set<String> IMAGE_EXTENSIONS = Set.of("jpg", "jpeg", "png", "webp");
    private static final Set<String> VIDEO_EXTENSIONS = Set.of("mp4", "mov", "avi");

    @PostMapping("/{machineId}")
    public String uploadFile(@PathVariable Long machineId,
            @RequestParam("file") MultipartFile file)
            throws IOException {

        Machine machine = machineRepository.findById(machineId)
                .orElseThrow(() -> new ResourceNotFoundException("Machine not found"));

        if (file.isEmpty()) {
            throw new BadRequestException("File is empty");
        }

        String originalName = file.getOriginalFilename();
        if (originalName == null || !originalName.contains(".")) {
            throw new BadRequestException("Invalid file name");
        }

        String extension = originalName
                .substring(originalName.lastIndexOf(".") + 1)
                .toLowerCase();

        if (IMAGE_EXTENSIONS.contains(extension)) {
            String imageUrl = cloudinaryService.uploadFile(file, "machines/images");

            MachineImage image = new MachineImage();
            image.setMachine(machine);
            image.setImageUrl(imageUrl);
            imageRepository.save(image);

            return imageUrl;

        } else if (VIDEO_EXTENSIONS.contains(extension)) {
            if (file.getSize() > 50 * 1024 * 1024) {
                throw new BadRequestException("Video must be less than 50MB");
            }

            String videoUrl = cloudinaryService.uploadFile(file, "machines/videos");

            MachineVideo video = new MachineVideo();
            video.setMachine(machine);
            video.setVideoUrl(videoUrl);
            videoRepository.save(video);

            return videoUrl;

        } else {
            throw new BadRequestException("Unsupported file type");
        }
    }

    @PostMapping("/condition/{bookingId}")
    public String uploadConditionImage(@PathVariable Long bookingId,
            @RequestParam("file") MultipartFile file) throws IOException {

        com.agro.rent.entity.MachineCondition condition = conditionRepository.findByBookingId(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Condition report not found"));

        if (file.isEmpty())
            throw new BadRequestException("File is empty");

        String originalName = file.getOriginalFilename();
        if (originalName == null || !originalName.contains(".")) {
            throw new BadRequestException("Invalid file name");
        }

        String extension = originalName.substring(originalName.lastIndexOf(".") + 1).toLowerCase();
        if (!IMAGE_EXTENSIONS.contains(extension)) {
            throw new BadRequestException("Only images allowed for condition reports");
        }

        String imageUrl = cloudinaryService.uploadFile(file, "conditions");

        if (condition.getImages() == null) {
            condition.setImages(new java.util.ArrayList<>());
        }
        condition.getImages().add(imageUrl);
        conditionRepository.save(condition);

        return imageUrl;
    }
}