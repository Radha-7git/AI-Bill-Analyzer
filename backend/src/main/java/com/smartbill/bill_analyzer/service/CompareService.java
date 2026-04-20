package com.smartbill.bill_analyzer.service;

import com.smartbill.bill_analyzer.dto.CompareReportDto;
import com.smartbill.bill_analyzer.dto.OnlinePriceDto;
import com.smartbill.bill_analyzer.dto.ProductCompareDto;
import com.smartbill.bill_analyzer.entity.Bill;
import com.smartbill.bill_analyzer.entity.BillItem;
import com.smartbill.bill_analyzer.repository.BillRepository;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.UUID;

@Service
public class CompareService {

    private final BillRepository billRepository;
    private final SerpService serpService;

    public CompareService(BillRepository billRepository, SerpService serpService) {
        this.billRepository = billRepository;
        this.serpService = serpService;
    }

    public CompareReportDto compareBill(UUID billId) {
        Bill bill = billRepository.findById(billId)
                .orElseThrow(() -> new RuntimeException("Bill not found"));

        CompareReportDto report = new CompareReportDto();
        report.setStoreName(bill.getStoreName());
        report.setTotalBillAmount(bill.getTotalAmount());

        List<ProductCompareDto> productComparisons = new ArrayList<>();
        BigDecimal totalSavings = BigDecimal.ZERO;

        for (BillItem item : bill.getItems()) {
            ProductCompareDto comparison = compareProduct(item);
            productComparisons.add(comparison);

            if (comparison.getSavings() != null &&
                    comparison.getSavings().compareTo(BigDecimal.ZERO) > 0) {
                totalSavings = totalSavings.add(comparison.getSavings());
            }
        }

        report.setProducts(productComparisons);
        report.setTotalOnlineSavings(totalSavings);
        return report;
    }

    private ProductCompareDto compareProduct(BillItem item) {
        ProductCompareDto dto = new ProductCompareDto();
        dto.setProductName(item.getProductName());
        dto.setBillPrice(item.getUnitPrice());
        List<OnlinePriceDto> onlinePrices = serpService.searchProductPrices(item.getProductName());
        dto.setOnlinePrices(onlinePrices);

        if (!onlinePrices.isEmpty()) {
            OnlinePriceDto cheapest = onlinePrices.stream()
                    .filter(p -> p.getPrice() != null)
                    .filter(p -> p.getPrice().compareTo(new BigDecimal("10000")) < 0)
                    .min(Comparator.comparing(OnlinePriceDto::getPrice))
                    .orElse(null);

            if (cheapest != null) {
                dto.setCheapestOnlinePrice(cheapest.getPrice());
                dto.setCheapestStore(cheapest.getStoreName());

                BigDecimal savings = item.getUnitPrice()
                        .subtract(cheapest.getPrice());
                dto.setSavings(savings.compareTo(BigDecimal.ZERO) > 0 ? savings : BigDecimal.ZERO);
            }
        }

        return dto;
    }
}