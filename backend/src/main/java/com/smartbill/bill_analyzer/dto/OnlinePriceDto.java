package com.smartbill.bill_analyzer.dto;

import java.math.BigDecimal;

import lombok.Data;

@Data
public class OnlinePriceDto {
    private String storeName;
    private BigDecimal price;
    private String link;
}
