package com.smartbill.bill_analyzer.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.smartbill.bill_analyzer.dto.OnlinePriceDto;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.ArrayList;
import java.util.List;

@Service
public class SerpService {

    @Value("${serper.api.key}")
    private String apiKey;

    private final ObjectMapper objectMapper = new ObjectMapper();
    private final HttpClient httpClient = HttpClient.newHttpClient();

    public List<OnlinePriceDto> searchProductPrices(String productName) {
        try {
            String requestBody = String.format(
                    "{\"q\":\"%s grocery price india\",\"gl\":\"in\",\"hl\":\"en\",\"num\":5}",
                    productName.replace("\"", ""));

            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create("https://google.serper.dev/shopping"))
                    .header("X-API-KEY", apiKey)
                    .header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString(requestBody))
                    .build();

            HttpResponse<String> response = httpClient.send(request,
                    HttpResponse.BodyHandlers.ofString());

            return parseShoppingResults(response.body());

        } catch (Exception e) {
            System.out.println("Serper API error: " + e.getMessage());
            return List.of();
        }
    }

    private List<OnlinePriceDto> parseShoppingResults(String responseBody) {
        List<OnlinePriceDto> prices = new ArrayList<>();
        try {
            JsonNode root = objectMapper.readTree(responseBody);
            JsonNode shopping = root.get("shopping");

            if (shopping == null || !shopping.isArray())
                return prices;

            for (JsonNode item : shopping) {
                try {
                    OnlinePriceDto dto = new OnlinePriceDto();

                    dto.setStoreName(item.has("source") ? item.get("source").asText() : "Unknown");

                    dto.setLink(item.has("link") ? item.get("link").asText() : "");

                    if (item.has("price")) {
                        String priceStr = item.get("price").asText()
                                .replaceAll("[^0-9.]", "");
                        if (!priceStr.isEmpty()) {
                            dto.setPrice(new BigDecimal(priceStr));
                            prices.add(dto);
                        }
                    }
                } catch (Exception ignored) {
                }
            }
        } catch (Exception e) {
            System.out.println("Parse error: " + e.getMessage());
        }
        return prices;
    }
}