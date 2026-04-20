package com.smartbill.bill_analyzer.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.util.List;

@Data
public class CompareReportDto {
    private String storeName;
    private BigDecimal totalBillAmount;
    private BigDecimal totalOnlineSavings;
    private List<ProductCompareDto> products;
}
