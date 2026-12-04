package com.dmz2.festivos;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/festivos")
public class FestivoController {

    private final FestivoService service;
    private final FestivoRepository repository;

    public FestivoController(FestivoService service, FestivoRepository repository) {
        this.service = service;
        this.repository = repository;
    }

    @PostMapping("/upload")
    public ResponseEntity<String> subirCsv(@RequestParam("file") MultipartFile file) {
        try {
            service.procesarCsv(file);
            return ResponseEntity.ok("Archivo CSV de Festivos procesado correctamente");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.badRequest().body("Error al procesar el CSV: " + e.getMessage());
        }
    }

    @GetMapping
    public List<Festivo> listarFestivos() {
        return repository.findAll();
    }

    @GetMapping("/top")
    public List<Festivo> obtenerTopFestivos() {
        return repository.findTop3ByOrderByDiasFestivosDesc();
    }
}

