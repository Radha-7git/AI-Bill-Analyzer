package com.smartbill.bill_analyzer.controller;

import com.smartbill.bill_analyzer.dto.CompareReportDto;
import com.smartbill.bill_analyzer.service.CompareService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/compare")
public class CompareController {

    private final CompareService compareService;

    public CompareController(CompareService compareService) {
        this.compareService = compareService;
    }

    @GetMapping("/{billId}")
    public ResponseEntity<?> compareBill(@PathVariable UUID billId) {
        CompareReportDto report = compareService.compareBill(billId);
        return ResponseEntity.ok(report);
    }
}