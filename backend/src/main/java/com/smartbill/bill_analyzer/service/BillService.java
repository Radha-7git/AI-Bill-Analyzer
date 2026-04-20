package com.smartbill.bill_analyzer.service;

import com.smartbill.bill_analyzer.dto.BillItemRequestDto;
import com.smartbill.bill_analyzer.dto.BillRequestDto;
import com.smartbill.bill_analyzer.entity.Bill;
import com.smartbill.bill_analyzer.entity.Users;
import java.util.ArrayList;
import java.math.BigDecimal;
import java.util.List;
import com.smartbill.bill_analyzer.entity.BillItem;
import org.springframework.stereotype.Service;
import com.smartbill.bill_analyzer.enums.BillSource;
import com.smartbill.bill_analyzer.repository.BillRepository;
import com.smartbill.bill_analyzer.dto.BillResponseDto;
import com.smartbill.bill_analyzer.dto.GemmaItemDto;
import com.smartbill.bill_analyzer.dto.UserResponseDto;
import com.smartbill.bill_analyzer.dto.BillItemResponseDto;
import org.springframework.web.multipart.MultipartFile;
import java.io.File;
import java.io.IOException;

@Service
public class BillService {
    private final BillRepository billrepository;
    private final OcrService ocrService;
    private final GemmaService gemmaService;

    public BillService(BillRepository billRepository, OcrService ocrService, GemmaService gemmaService) {
        this.billrepository = billRepository;
        this.ocrService = ocrService;
        this.gemmaService = gemmaService;
    }

    public BillResponseDto processUploadedBill(MultipartFile file, Users user) throws IOException {
        File tempFile = File.createTempFile("upload", ".jpg");
        file.transferTo(tempFile);
        String text = ocrService.extractText(tempFile);
        List<GemmaItemDto> items = gemmaService.extractAndParse(text);
        Bill bill = createBillFromGemma(items, user);
        return mapToDto(bill);
    }

    public BillResponseDto mapToDto(Bill bill) {
        BillResponseDto dto = new BillResponseDto();
        dto.setId(bill.getId());
        dto.setStoreName(bill.getStoreName());
        dto.setTotalAmount(bill.getTotalAmount());
        dto.setSource(bill.getSource().name());
        dto.setCreatedAt(bill.getCreatedAt());

        UserResponseDto userDto = new UserResponseDto();
        userDto.setId(bill.getUser().getId());
        userDto.setEmail(bill.getUser().getEmail());
        dto.setUser(userDto);
        List<BillItemResponseDto> itemDtos = new ArrayList<>();
        for (BillItem item : bill.getItems()) {
            BillItemResponseDto itemDto = new BillItemResponseDto();
            itemDto.setId(item.getId());
            itemDto.setProductName(item.getProductName());
            itemDto.setQuantity(item.getQuantity());
            itemDto.setUnitPrice(item.getUnitPrice());
            itemDto.setTotalPrice(item.getTotalPrice());
            itemDtos.add(itemDto);
        }
        dto.setItems(itemDtos);
        return dto;
    }

    public Bill createManualBill(BillRequestDto request, Users user) {
        Bill bill = new Bill();
        bill.setUser(user);
        bill.setStoreName(request.getStoreName());
        bill.setSource(BillSource.MANUAL);
        List<BillItem> items = new ArrayList<>();
        BigDecimal totalAmount = BigDecimal.ZERO;
        if (request.getItems() == null || request.getItems().isEmpty()) {
            throw new IllegalArgumentException("Bill must have at least one item");
        }
        for (BillItemRequestDto itemDto : request.getItems()) {
            BillItem item = new BillItem();
            item.setProductName(itemDto.getProductName());
            item.setQuantity(itemDto.getQuantity());
            item.setUnitPrice(itemDto.getUnitPrice());
            item.setManuallyEdited(false);
            BigDecimal totalPrice = item.getQuantity().multiply(item.getUnitPrice());
            item.setTotalPrice(totalPrice);
            totalAmount = totalAmount.add(totalPrice);
            item.setBill(bill);
            items.add(item);
        }
        bill.setItems(items);
        bill.setTotalAmount(totalAmount);
        return billrepository.save(bill);
    }

    public Bill createBillFromGemma(List<GemmaItemDto> items, Users user) {
        Bill bill = new Bill();
        bill.setUser(user);
        bill.setStoreName("Scanned Bill");
        bill.setSource(BillSource.SCANNED);
        List<BillItem> billItems = new ArrayList<>();
        BigDecimal totalAmount = BigDecimal.ZERO;

        for (GemmaItemDto dto : items) {
            if (dto.getUnitPrice() == null || dto.getQuantity() == null) {
                continue;
            }
            BillItem billItem = new BillItem();
            billItem.setProductName(dto.getName());
            billItem.setQuantity(dto.getQuantity());
            billItem.setUnitPrice(dto.getUnitPrice());
            billItem.setManuallyEdited(false);
            billItem.setTotalPrice(dto.getTotalPrice());
            totalAmount = totalAmount.add(dto.getTotalPrice());
            billItem.setBill(bill);
            billItems.add(billItem);
        }
        bill.setItems(billItems);
        bill.setTotalAmount(totalAmount);
        return billrepository.save(bill);
    }

}
