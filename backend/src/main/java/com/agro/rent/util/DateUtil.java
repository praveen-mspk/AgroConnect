package com.agro.rent.util;

import com.agro.rent.exception.BadRequestException;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;

public class DateUtil {

    public static void validateDateRange(LocalDate start, LocalDate end) {

        if (start == null || end == null) {
            throw new BadRequestException("Start date and end date required");
        }

        if (end.isBefore(start)) {
            throw new BadRequestException("End date cannot be before start date");
        }

        if (start.isBefore(LocalDate.now())) {
            throw new BadRequestException("Start date cannot be in the past");
        }
        if (!start.isAfter(LocalDate.now())) {
            throw new BadRequestException("Start date must be after today");
        }
    }

    public static long calculateDays(LocalDate start, LocalDate end) {

        return ChronoUnit.DAYS.between(start, end) + 1;
    }
}