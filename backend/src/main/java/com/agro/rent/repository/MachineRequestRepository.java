package com.agro.rent.repository;

import com.agro.rent.entity.DemandStatus;
import com.agro.rent.entity.MachineRequest;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MachineRequestRepository extends JpaRepository<MachineRequest, Long> {

    List<MachineRequest> findByStatus(DemandStatus status);

    List<MachineRequest> findByFarmerId(Long farmerId);

}
