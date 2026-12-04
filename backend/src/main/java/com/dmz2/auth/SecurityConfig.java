package com.dmz2.auth;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.http.HttpStatus;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthFilter;

    public SecurityConfig(JwtAuthenticationFilter jwtAuthFilter) {
        this.jwtAuthFilter = jwtAuthFilter;
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable())
            .cors(cors -> cors.configure(http))
            .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .exceptionHandling(ex -> ex
                .authenticationEntryPoint(
                    new HttpStatusEntryPoint(HttpStatus.UNAUTHORIZED)
                )
            )
            .authorizeHttpRequests(auth -> auth
                // 1. Login público
                .requestMatchers("/api/auth/**").permitAll()

                // 2. Lectura pública (GET) para el Dashboard
                .requestMatchers(HttpMethod.GET, "/api/flexis", "/api/flexis/top",
                                "/api/complementarias", "/api/complementarias/top",
                                "/api/festivos", "/api/festivos/top",
                                "/api/historial/**").permitAll()

                // 3. Escritura (POST) solo para ADMIN
                .requestMatchers(HttpMethod.POST, "/api/flexis/upload",
                                "/api/complementarias/upload", "/api/festivos/upload").hasRole("ADMIN")

                // 4. Añadir trabajadores solo para ADMIN
                .requestMatchers(HttpMethod.POST, "/api/trabajadores").hasRole("ADMIN")

                // 5. Todo lo demás requiere estar autenticado
                .anyRequest().authenticated()
            )
            .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
