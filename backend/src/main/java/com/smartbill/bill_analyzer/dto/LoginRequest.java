package com.smartbill.bill_analyzer.dto;

import lombok.Data;

@Data
public class LoginRequest {
    private String email;
    private String password;
}