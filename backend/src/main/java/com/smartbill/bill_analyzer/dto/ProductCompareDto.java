package com.smartbill.bill_analyzer.dto;

import java.math.BigDecimal;
import java.util.List;
import lombok.Data;

@Data
public class ProductCompareDto {
    private String productName;
    private BigDecimal billPrice;
    private List<OnlinePriceDto> onlinePrices;
    private BigDecimal cheapestOnlinePrice;
    private String cheapestStore;
    private BigDecimal savings;
}
