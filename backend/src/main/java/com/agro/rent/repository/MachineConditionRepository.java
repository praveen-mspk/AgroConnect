package com.agro.rent.repository;

import com.agro.rent.entity.MachineCondition;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface MachineConditionRepository extends JpaRepository<MachineCondition, Long> {
    Optional<MachineCondition> findByBookingId(Long bookingId);
}
