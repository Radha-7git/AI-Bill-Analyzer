package com.smartbill.bill_analyzer.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import com.smartbill.bill_analyzer.service.BillService;
import com.smartbill.bill_analyzer.entity.Bill;
import com.smartbill.bill_analyzer.dto.BillRequestDto;
import com.smartbill.bill_analyzer.dto.BillResponseDto;
import org.springframework.security.core.Authentication;
import com.smartbill.bill_analyzer.security.UserPrincipal;

@RestController
@RequestMapping("/api/bills")
public class BillController {
    private final BillService billService;

    public BillController(BillService billService) {
        this.billService = billService;
    }

    @PostMapping("/manual")
    public ResponseEntity<?> createManualBill(@RequestBody BillRequestDto request, Authentication authentication) {
        UserPrincipal principal = (UserPrincipal) authentication.getPrincipal();
        Bill bill = billService.createManualBill(request, principal.getUser());
        BillResponseDto response = billService.mapToDto(bill);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/upload")
    public ResponseEntity<?> uploadBill(@RequestParam("file") MultipartFile file, Authentication authentication)
            throws Exception {

        UserPrincipal principal = (UserPrincipal) authentication.getPrincipal();

        return ResponseEntity.ok(
                billService.processUploadedBill(file, principal.getUser()));
    }

}
