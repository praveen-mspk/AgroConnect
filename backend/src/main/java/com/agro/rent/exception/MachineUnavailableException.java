package com.agro.rent.exception;

public class MachineUnavailableException extends RuntimeException {
    public MachineUnavailableException(String message) {
        super(message);
    }
}
