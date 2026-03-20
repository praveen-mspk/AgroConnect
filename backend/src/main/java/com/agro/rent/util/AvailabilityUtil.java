package com.agro.rent.util;

import com.agro.rent.entity.BookingStatus;
import com.agro.rent.exception.BadRequestException;
import com.agro.rent.repository.BookingRepository;

import java.time.LocalDate;
import java.util.List;

public class AvailabilityUtil {

    public static void validateAvailability(
            BookingRepository bookingRepository,
            Long machineId,
            int requestedQuantity,
            int totalQuantity,
            LocalDate startDate,
            LocalDate endDate) {

        List<BookingStatus> statuses = List.of(
                BookingStatus.APPROVED,
                BookingStatus.PAID,
                BookingStatus.PAYMENT_PENDING,
                BookingStatus.IN_PROGRESS);

        Integer bookedQuantity = bookingRepository
                .sumBookedQuantityForDateRange(
                        machineId,
                        statuses,
                        startDate,
                        endDate);

        int currentBooked = bookedQuantity != null ? bookedQuantity : 0;

        if (currentBooked + requestedQuantity > totalQuantity) {
            throw new BadRequestException("Not enough quantity available for selected dates");
        }
    }
}