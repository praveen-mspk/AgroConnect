package com.agro.rent.repository;

import com.agro.rent.entity.Booking;
import com.agro.rent.entity.BookingStatus;
import com.agro.rent.entity.Machine;
import com.agro.rent.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDate;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByFarmer(User farmer);

    List<Booking> findByMachine(Machine machine);

    List<Booking> findByMachineId(Long machineId);

    List<Booking> findByMachineOwnerId(Long ownerId);

    List<Booking> findByMachineIdAndStatusIn(Long machineId, List<BookingStatus> statuses);

    @Query("""
                SELECT COUNT(b) > 0
                FROM Booking b
                WHERE b.machine.id = :machineId
                AND b.status IN (com.agro.rent.entity.BookingStatus.APPROVED, com.agro.rent.entity.BookingStatus.PAID, com.agro.rent.entity.BookingStatus.IN_PROGRESS)
                AND b.startDate <= :endDate
                AND b.endDate >= :startDate
            """)
    boolean existsOverlappingBooking(
            Long machineId,
            LocalDate startDate,
            LocalDate endDate);

    @Query("""
                SELECT COALESCE(SUM(b.quantity),0)
                FROM Booking b
                WHERE b.machine.id = :machineId
                AND b.status IN :statuses
                AND (
                    b.startDate <= :endDate
                    AND b.endDate >= :startDate
                )
            """)
    Integer sumBookedQuantityForDateRange(
            Long machineId,
            List<BookingStatus> statuses,
            LocalDate startDate,
            LocalDate endDate);
}