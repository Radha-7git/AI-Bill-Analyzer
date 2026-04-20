package com.smartbill.bill_analyzer.service;

import org.springframework.ai.chat.model.ChatModel;
import org.springframework.ai.chat.prompt.Prompt;
import org.springframework.stereotype.Service;
import com.smartbill.bill_analyzer.dto.GemmaItemDto;

import java.math.BigDecimal;
import java.util.List;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.core.type.TypeReference;

@Service
public class GemmaService {

    private final ChatModel chatModel;

    public GemmaService(ChatModel chatModel) {
        this.chatModel = chatModel;
    }

    public String extractItems(String ocrText) {

        String prompt = """
                Extract all products from this bill text.

                Return ONLY a JSON array.
                No explanation.
                No markdown.

                Format:
                [
                  {"name":"","quantity":0,"unit_price":0,"total_price":0}
                ]

                Bill text:
                """ + ocrText;

        return chatModel.call(new Prompt(prompt))
                .getResult()
                .getOutput()
                .getText();
    }

    public String cleanResponse(String result) {
        return result.replace("```json", "")
                .replace("```", "")
                .trim();
    }

    public List<GemmaItemDto> parseItems(String cleanedJson) {
        try {
            ObjectMapper mapper = new ObjectMapper();
            return mapper.readValue(cleanedJson, new TypeReference<List<GemmaItemDto>>() {
            });
        } catch (Exception e) {
            System.out.println("Gemma raw output: " + cleanedJson);
            throw new RuntimeException("Failed to parse JSON", e);
        }
    }

    public List<GemmaItemDto> filterItems(List<GemmaItemDto> items) {
        return items.stream()
                .filter(i -> i.getName() != null && i.getName().length() > 2)
                .filter(i -> i.getUnitPrice() != null && i.getUnitPrice().compareTo(BigDecimal.ZERO) > 0)
                .filter(i -> i.getQuantity() != null && i.getQuantity().compareTo(BigDecimal.ZERO) > 0)
                .toList();
    }

    public List<GemmaItemDto> extractAndParse(String ocrText) {

        String raw = extractItems(ocrText);

        String cleaned = cleanResponse(raw);

        List<GemmaItemDto> parsed = parseItems(cleaned);

        return filterItems(parsed);
    }
}