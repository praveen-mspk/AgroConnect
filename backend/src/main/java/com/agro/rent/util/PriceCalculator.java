package com.agro.rent.util;

import com.agro.rent.entity.Machine;

public class PriceCalculator {

    public static double calculateTotalPrice(
            Machine machine,
            int quantity,
            long days,
            boolean operatorRequired) {

        double total = days * machine.getPricePerDay() * quantity;

        if (operatorRequired) {
            total += machine.getOperatorCharge() * days * quantity;
        }

        return total;
    }
}