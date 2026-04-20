package com.smartbill.bill_analyzer.dto;

import java.util.List;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class BillRequestDto {
    private String storeName;
    private List<BillItemRequestDto> items;
}
