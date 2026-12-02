package com.dmz2.flexis;

import com.dmz2.historial.HistorialCarga;
import com.dmz2.historial.HistorialCargaRepository;
import com.dmz2.trabajadores.TrabajadorRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class FlexiService {

    private final FlexiRepository flexiRepository;
    private final HistorialCargaRepository historialRepository;
    private final TrabajadorRepository trabajadorRepository;

    public FlexiService(FlexiRepository flexiRepository, HistorialCargaRepository historialRepository, TrabajadorRepository trabajadorRepository) {
        this.flexiRepository = flexiRepository;
        this.historialRepository = historialRepository;
        this.trabajadorRepository = trabajadorRepository;
    }

    public void procesarCsv(MultipartFile file) throws Exception {
        try (BufferedReader br = new BufferedReader(new InputStreamReader(file.getInputStream()))) {
            String line;
            boolean isFirstLine = true;

            while ((line = br.readLine()) != null) {
                if (isFirstLine) { isFirstLine = false; continue; }
                String[] data = line.split(",");

                if (data.length >= 7) {
                    Long trabajadorId = Long.parseLong(data[0].trim());
                    Integer mes = Integer.parseInt(data[1].trim());
                    Integer anio = Integer.parseInt(data[2].trim());

                    // CONTROL ESTRICTO
                    if (!trabajadorRepository.existsById(trabajadorId)) {
                        throw new Exception("El trabajador con ID " + trabajadorId + " no existe. Regístralo primero.");
                    }

                    Optional<Flexi> flexiExistente = flexiRepository.findByTrabajadorIdAndMesAndAnio(trabajadorId, mes, anio);
                    Flexi flexi = flexiExistente.orElseGet(() -> {
                        Flexi nuevo = new Flexi();
                        nuevo.setTrabajadorId(trabajadorId);
                        nuevo.setMes(mes);
                        nuevo.setAnio(anio);
                        return nuevo;
                    });

                    flexi.setPositivas(new BigDecimal(data[3].trim()));
                    flexi.setNegativas(new BigDecimal(data[4].trim()));
                    flexi.setParcialesPositivas(new BigDecimal(data[5].trim()));
                    flexi.setParcialesNegativas(new BigDecimal(data[6].trim()));
                    flexiRepository.save(flexi);
                }
            }
        }
        HistorialCarga historial = new HistorialCarga();
        historial.setTipo("FLEXIS");
        historial.setFechaCarga(LocalDateTime.now());
        historial.setNombreArchivo(file.getOriginalFilename());
        historialRepository.save(historial);
    }
}
