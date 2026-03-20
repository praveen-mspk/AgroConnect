package com.agro.rent.service;

import org.springframework.stereotype.Service;

@Service
public class SmsService {

    public void sendApprovalSms(String phone, String machineName) {
        System.out.println("SMS sent to " + phone +
                " for approved machine: " + machineName);
    }
}