package com.smartbill.bill_analyzer.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.math.BigDecimal;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class GemmaItemDto {
    private String name;
    private BigDecimal quantity;
    @JsonProperty("unit_price")
    private BigDecimal unitPrice;
    @JsonProperty("total_price")
    private BigDecimal totalPrice;
}
