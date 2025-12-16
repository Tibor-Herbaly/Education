package hu.her.education.controller;

import hu.her.education.dto.incoming.TranslateRequest;
import hu.her.education.service.TranslationService;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/dictionary")
@CrossOrigin(origins = "http://localhost:4200")
public class DictionaryController {

    private final TranslationService translationService;

    public DictionaryController(TranslationService translationService) {
        this.translationService = translationService;
    }

    @PostMapping("/translate")
    public Map<String, Object> translate(@RequestBody TranslateRequest req) {
        RestTemplate restTemplate = new RestTemplate();

        Map<String, Object> body = new HashMap<>();
        body.put("q", req.text());
        body.put("source", req.from());
        body.put("target", req.to());
        body.put("format", "text");

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(body, headers);

        ResponseEntity<Map> response = restTemplate.postForEntity(
                "https://libretranslate.de/translate",
                entity,
                Map.class
        );

        // Ellenőrzés, hogy a fordítás nem null
        Map<String, Object> resBody = response.getBody();
        if (resBody == null || !resBody.containsKey("translatedText")) {
            throw new RuntimeException("Fordítás sikertelen, a LibreTranslate nem válaszolt.");
        }

        return resBody;
    }
}