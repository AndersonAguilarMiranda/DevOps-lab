package com.dmz2.auth;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        // Si no existe el usuario admin, lo creamos
        if (userRepository.findByEmail("admin@dmz2.com").isEmpty()) {
            User admin = new User();
            admin.setEmail("admin@dmz2.com");
            // Aquí encriptamos la contraseña "admin123" de forma segura
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole("ADMIN");
            userRepository.save(admin);
            System.out.println("✅ Usuario Admin creado con contraseña encriptada.");
        }
    }
}
