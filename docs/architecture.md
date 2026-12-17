# Arquitectura — dmz2 (DevOps-lab)

## Visión general

    ┌─────────────┐      HTTP/JSON      ┌──────────────┐      JDBC      ┌────────────┐
    │  Frontend   │ ──────────────────► │   Backend    │ ─────────────► │ PostgreSQL │
    │ React + TS  │ ◄────────────────── │ Spring Boot 4│ ◄───────────── │    16      │
    └─────────────┘                     └──────────────┘                └────────────┘
                                               │
                                               │ Flyway
                                               ▼
                                        Migraciones SQL

## Componentes

- **Frontend:** React + TypeScript + Vite + Bootstrap 5. Vista pública (solo lectura) y Panel Admin (subida de CSV y gestión de trabajadores).
- **Backend:** Java 21 + Spring Boot 4.1, API REST, Spring Data JPA, Spring Security + JWT (JJWT), validaciones.
- **Base de datos:** PostgreSQL 16 en Podman para desarrollo; H2 en memoria para el perfil `test` en CI.
- **Migraciones:** Flyway (versionadas en `backend/src/main/resources/db/migration`).
- **Seguridad:**
  - Contraseñas con BCrypt.
  - Autenticación JWT (`JwtService`, `JwtAuthenticationFilter`).
  - Autorización por roles: `GET` públicos para el dashboard; `POST` de upload CSV y alta de trabajadores solo para `ADMIN`.
  - Clave `JWT_SECRET` fuera del repositorio (`.env` local / propiedad aislada en `application-test.properties` para CI).
- **CI:** GitHub Actions (`backend-ci.yml`) con H2 en memoria, ejecutando tests unitarios y de integración (incluyendo `SecurityTests`: 401 sin token, 2xx con token `ADMIN`).

## Flujo de una petición protegida

1. El cliente hace login en `POST /api/auth/login` y recibe un JWT.
2. En peticiones posteriores envía `Authorization: Bearer <token>`.
3. `JwtAuthenticationFilter` valida el token, extrae el rol y lo monta como autoridad (`ROLE_ADMIN`).
4. `SecurityConfig` decide:
   - `GET` de dashboard e historial → `permitAll()`.
   - `POST /api/flexis/upload`, `/api/complementarias/upload`, `/api/festivos/upload`, `/api/trabajadores` → `hasRole("ADMIN")`.
   - Resto → `authenticated()`.

## Fuera de alcance en v1 (roadmap)

- **Contenerización total** (backend + frontend + BD en `compose.yaml`) → siguiente fase.
- **Tests E2E** contra PostgreSQL real en contenedor.
- **Floci** (emulación AWS: S3, colas, Lambda) → fase Cloud.
- **Terraform** para infraestructura como código → fase Cloud.
- **DeepSeek Harness** (auditoría IA sobre el repo) → fase final.
- **Despliegue en AWS real** → roadmap a largo plazo.

## Módulos actuales

| Módulo | Estado |
|---|---|
| Auth (usuarios/roles + JWT + BCrypt) | ✅ Completado |
| Carga CSV (flexis, complementarias, festivos) con Upsert | ✅ Completado |
| Gestión de trabajadores (alta solo ADMIN) | ✅ Completado |
| Dashboard público (GET) | ✅ Completado |
| Panel Admin (upload CSV) | ✅ Completado |
| Tests de integración y seguridad (H2) | ✅ Completado |
| CI GitHub Actions | ✅ En verde |

## Evolución prevista

1. Contenerización (Podman/Dockerfiles + compose completo).
2. Tests E2E con PostgreSQL real.
3. Floci + Terraform (infraestructura emulada).
4. DeepSeek Harness (auditoría y propuestas de mejora).
