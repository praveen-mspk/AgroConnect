package com.agro.rent.repository;

import com.agro.rent.entity.BookingExtensionRequest;
import com.agro.rent.entity.ExtensionStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BookingExtensionRepository extends JpaRepository<BookingExtensionRequest, Long> {

    List<BookingExtensionRequest> findByOwnerId(Long ownerId);

    List<BookingExtensionRequest> findByOwnerIdAndStatus(Long ownerId, ExtensionStatus status);

    List<BookingExtensionRequest> findByFarmerId(Long farmerId);
}
