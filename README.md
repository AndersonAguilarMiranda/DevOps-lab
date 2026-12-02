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

```text
DevOps-lab/
├── backend/       Spring Boot (API REST, Seguridad, Lógica de Negocio)
├── frontend/      React + TypeScript (Dashboard, Panel Admin)
├── docs/          Arquitectura, Cheatsheet de defensa, Decisiones técnicas
├── compose.yaml   Infraestructura local (PostgreSQL)
└── .github/       Workflows de CI/CD
