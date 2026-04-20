package com.smartbill.bill_analyzer.dto;

import lombok.Getter;
import lombok.Setter;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;
import java.util.List;

@Getter
@Setter
public class BillResponseDto {
    private UUID id;
    private String storeName;
    private BigDecimal totalAmount;
    private String source;
    private LocalDateTime createdAt;
    private UserResponseDto user;
    private List<BillItemResponseDto> items;
}