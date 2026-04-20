package com.smartbill.bill_analyzer.service;

import net.sourceforge.tess4j.ITesseract;
import net.sourceforge.tess4j.Tesseract;
import org.springframework.stereotype.Service;

import java.io.File;

@Service
public class OcrService {

    public String extractText(File file) {
        try {
            ITesseract tesseract = new Tesseract();
            tesseract.setLanguage("eng");
            return tesseract.doOCR(file);

        } catch (Exception e) {
            throw new RuntimeException("OCR failed", e);
        }
    }
}