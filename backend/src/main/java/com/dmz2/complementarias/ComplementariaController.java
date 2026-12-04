package com.dmz2.complementarias;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/complementarias")
public class ComplementariaController {

    private final ComplementariaService service;
    private final ComplementariaRepository repository;

    public ComplementariaController(ComplementariaService service, ComplementariaRepository repository) {
        this.service = service;
        this.repository = repository;
    }

    @PostMapping("/upload")
    public ResponseEntity<String> subirCsv(@RequestParam("file") MultipartFile file) {
        try {
            service.procesarCsv(file);
            return ResponseEntity.ok("Archivo CSV de Complementarias procesado correctamente");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping
    public List<Complementaria> listarComplementarias() {
        return repository.findAll();
    }

    @GetMapping("/top")
    public List<Complementaria> obtenerTopComplementarias() {
        return repository.findTop3ByOrderByDiasTrabajadosDesc();
    }
}
