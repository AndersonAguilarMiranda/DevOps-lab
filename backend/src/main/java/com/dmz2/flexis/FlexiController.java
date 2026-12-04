package com.dmz2.flexis;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/flexis")
public class FlexiController {

    private final FlexiService service;
    private final FlexiRepository repository;

    public FlexiController(FlexiService service, FlexiRepository repository) {
        this.service = service;
        this.repository = repository;
    }

    @PostMapping("/upload")
    public ResponseEntity<String> subirCsv(@RequestParam("file") MultipartFile file) {
        try {
            service.procesarCsv(file);
            return ResponseEntity.ok("Archivo CSV de Flexis procesado correctamente");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping
    public List<Flexi> listarFlexis() {
        return repository.findAll();
    }
    @GetMapping("/top")
    public List<Flexi> obtenerTopFlexis() {
        return repository.findTop3ByOrderByPositivasDesc();
    }
}
