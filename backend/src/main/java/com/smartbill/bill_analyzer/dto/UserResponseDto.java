package com.smartbill.bill_analyzer.dto;

import java.util.UUID;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserResponseDto {
    private UUID id;
    private String email;
}
