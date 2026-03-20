package com.agro.rent.repository;

import com.agro.rent.entity.Review;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ReviewRepository extends JpaRepository<Review, Long> {
    List<Review> findByMachineIdOrderByCreatedAtDesc(Long machineId);

    Optional<Review> findByMachineIdAndFarmerId(Long machineId, Long farmerId);
}
