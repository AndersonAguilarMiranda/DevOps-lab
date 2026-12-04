package com.dmz2.trabajadores;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/trabajadores")
public class TrabajadorController {

    private final TrabajadorRepository repository;

    public TrabajadorController(TrabajadorRepository repository) {
        this.repository = repository;
    }

    // Endpoint para listar todos los trabajadores
    @GetMapping
    public List<Trabajador> listarTodos() {
        return repository.findAll();
    }

    // Endpoint para crear un trabajador (simula la subida del CSV)
    @PostMapping("/bulk")
    public ResponseEntity<String> crearVarios(@RequestBody List<Long> ids) {
        int nuevos = 0;
        for (Long id : ids) {
            if (!repository.existsById(id)) {
                Trabajador t = new Trabajador();
                t.setId(id);
                repository.save(t);
                nuevos++;
            }
        }
        return ResponseEntity.ok("Se han añadido " + nuevos + " trabajadores nuevos.");
    }
}
