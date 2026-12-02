# DevOps-lab (dmz2) 🚀

[![Backend CI](https://github.com/AndersonAguilarMiranda/DevOps-lab/actions/workflows/backend-ci.yml/badge.svg)](https://github.com/AndersonAguilarMiranda/DevOps-lab/actions)

Una plataforma Full-Stack para la gestión de jornada laboral, diseñada no solo como una aplicación funcional, sino como un **laboratorio de prácticas DevOps y Cloud**. El objetivo es demostrar el ciclo de vida completo del software: desde el desarrollo seguro hasta la integración continua y la futura emulación de servicios en la nube.

## 🎯 ¿Qué hace la aplicación?

El sistema permite a los administradores gestionar la plantilla de trabajadores y subir datos masivos a través de archivos CSV. Los datos se clasifican en:
- **Flexis:** Horas positivas, negativas y parciales.
- **Complementarias:** Días trabajados semanales.
- **Festivos:** Días festivos mensuales.

La aplicación cuenta con una **Vista Pública** para que los empleados consulten sus datos y un **Panel de Administración** protegido para la gestión de archivos.

## 🛠️ Stack Tecnológico (El "Cómo")

- **Backend:** Java 21 + Spring Boot 4.1 + Spring Data JPA + Spring Security.
- **Base de Datos:** PostgreSQL 16, con migraciones versionadas mediante **Flyway**.
- **Frontend:** React + TypeScript + Vite, con una interfaz responsiva basada en **Bootstrap 5**.
- **Infraestructura Local:** Podman (Contenedores).
- **CI/CD:** GitHub Actions (Pipeline automatizado con tests de integración en H2).

## 🏗️ Decisiones de Arquitectura (El "Por qué")

- **Upsert en la carga de CSV:** El backend está preparado para recibir archivos CSV repetidos sin duplicar información. Si el ID de un trabajador ya existe para ese mes/semana, el sistema actualiza los datos; si no, los crea.
- **Seguridad First:** Las contraseñas nunca se guardan en texto plano. Utilizamos **BCrypt** para el hashing y el sistema está preparado para implementar **JWT** para la autenticación de sesiones.
- **Validación Estricta:** Si un CSV intenta subir datos de un trabajador cuyo ID no existe en la tabla maestra, el sistema rechaza la operación para mantener la integridad referencial.
- **Tests en CI:** El pipeline de GitHub Actions levanta una base de datos H2 en memoria para ejecutar los tests de integración, asegurando que los endpoints funcionan sin depender de un PostgreSQL externo.

## 📂 Estructura del repositorio

- **backend/**: Spring Boot (API REST, Seguridad, Lógica de Negocio)
- **frontend/**: React + TypeScript (Dashboard, Panel Admin)
- **docs/**: Arquitectura, Cheatsheet de defensa, Decisiones técnicas
- **compose.yaml**: Infraestructura local (PostgreSQL)
- **.github/**: Workflows de CI/CD

## 🗺️ Roadmap del Proyecto (El "Hacia dónde vamos")

Este proyecto no es solo una app, es un ecosistema en evolución. El roadmap está diseñado para cubrir las áreas clave de un perfil DevOps/Cloud:

### ✅ Fase 1: Cimientos y Backend (Completado)
- [x] Estructura del monorepo y CI/CD con GitHub Actions.
- [x] Backend Spring Boot + PostgreSQL + Flyway.
- [x] Lógica de carga de CSVs con **Upsert** (actualización sin duplicados).
- [x] Tests de integración automatizados con H2.

### ✅ Fase 2: Seguridad y Frontend (Completado)
- [x] Interfaz React (Vista Pública vs Panel Admin).
- [x] Encriptación de contraseñas con **BCrypt**.
- [x] Login simulado conectado al backend.

### 🚧 Fase 3: Seguridad Avanzada (En progreso)
- [ ] Implementación de **JWT** (JSON Web Tokens) para autenticación real y protección de endpoints.
- [ ] Refactorización de tests para incluir tokens reales.

### 📦 Fase 4: Contenerización Total (Próximamente)
- [ ] Creación de `Dockerfile` para Backend y Frontend.
- [ ] Orquestación completa con Podman Compose (todo en uno).
- [ ] Tests E2E (End-to-End) contra PostgreSQL real en contenedor.

### ☁️ Fase 5: Cloud y Emulación (Futuro)
- [ ] Integración con **Floci** (Emulador de AWS).
- [ ] Almacenamiento de informes en **S3** emulado.
- [ ] Definición de infraestructura como código con **Terraform**.


