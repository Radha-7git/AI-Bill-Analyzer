package com.smartbill.bill_analyzer.dto;

import java.math.BigDecimal;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class BillItemRequestDto {
    private String productName;
    private BigDecimal quantity;
    private BigDecimal unitPrice;
}
