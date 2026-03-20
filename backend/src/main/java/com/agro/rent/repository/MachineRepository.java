package com.agro.rent.repository;

import com.agro.rent.entity.Machine;
import com.agro.rent.entity.MachineStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface MachineRepository extends JpaRepository<Machine, Long> {

    @Query("SELECT m FROM Machine m WHERE m.owner.id = :ownerId ORDER BY m.id")
    List<Machine> findByOwnerId(@Param("ownerId") Long ownerId);

    @Query("SELECT m FROM Machine m WHERE m.status = :status ORDER BY m.id")
    List<Machine> findByStatus(@Param("status") MachineStatus status);

    List<Machine> findByStatusAndCategoryContainingIgnoreCase(
            MachineStatus status, String category);

    List<Machine> findByStatusAndLocationContainingIgnoreCase(
            MachineStatus status, String location);

    List<Machine> findByStatusAndNameContainingIgnoreCase(
            MachineStatus status, String name);

    @Query("""
            SELECT m FROM Machine m
            WHERE m.status = :status
            AND (CAST(:name AS string) IS NULL OR LOWER(CAST(m.name AS string)) LIKE LOWER(CONCAT('%', CAST(:name AS string), '%')))
            AND (CAST(:category AS string) IS NULL OR LOWER(CAST(m.category AS string)) LIKE LOWER(CONCAT('%', CAST(:category AS string), '%')))
            AND (CAST(:location AS string) IS NULL OR LOWER(CAST(m.location AS string)) LIKE LOWER(CONCAT('%', CAST(:location AS string), '%')))
            ORDER BY m.id
            """)
    List<Machine> searchMachines(
            @Param("status") MachineStatus status,
            @Param("name") String name,
            @Param("category") String category,
            @Param("location") String location);

}