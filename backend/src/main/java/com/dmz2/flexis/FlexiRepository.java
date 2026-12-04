package com.dmz2.flexis;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface FlexiRepository extends JpaRepository<Flexi, Long> {
    Optional<Flexi> findByTrabajadorIdAndMesAndAnio(Long trabajadorId, Integer mes, Integer anio);


    List<Flexi> findTop3ByOrderByPositivasDesc();
}
