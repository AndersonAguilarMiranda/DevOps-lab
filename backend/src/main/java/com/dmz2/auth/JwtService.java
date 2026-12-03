package com.dmz2.auth;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

@Service
public class JwtService {

    // Clave secreta (en producción debería estar en una variable de entorno)
    private static final String SECRET = "dmz2_super_secret_key_for_portfolio_1234567890";
    private final SecretKey key = Keys.hmacShaKeyFor(SECRET.getBytes());
    // Genera un token para un usuario con su rol
    public String generarToken(String email, String role) {
        Map<String, Object> claims = new HashMap<>();
        claims.put("role", role);

        return Jwts.builder()
                .setClaims(claims)
                .setSubject(email)
                .setIssuedAt(new Date(System.currentTimeMillis()))
                .setExpiration(new Date(System.currentTimeMillis() + 1000 * 60 * 60 * 10)) // 10 horas
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();
    }

    // Extrae el email del token
    public String extraerEmail(String token) {
        return extraerClaims(token).getSubject();
    }

    // Valida si el token es correcto
    public boolean validarToken(String token, String email) {
        try {
            final String tokenEmail = extraerEmail(token);
            return (tokenEmail.equals(email) && !estaExpirado(token));
        } catch (Exception e) {
            return false;
        }
    }

    private Claims extraerClaims(String token) {
    return Jwts.parser()
            .verifyWith(key)
            .build()
            .parseSignedClaims(token)            // parseSignedClaims sustituye a parseClaimsJws
            .getPayload();                       // getPayload sustituye a getBody
}

    private boolean estaExpirado(String token) {
        return extraerClaims(token).getExpiration().before(new Date());
    }
}
