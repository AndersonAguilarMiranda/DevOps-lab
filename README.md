# DevOps-lab (dmz2) 🚀

[![Backend CI](https://github.com/AndersonAguilarMiranda/DevOps-lab/actions/workflows/backend-ci.yml/badge.svg?branch=main)](https://github.com/AndersonAguilarMiranda/DevOps-lab/actions)

Una plataforma Full-Stack para la gestión de jornada laboral, diseñada no solo como una aplicación funcional, sino como un **laboratorio de prácticas DevOps y Cloud**. El objetivo es demostrar el ciclo de vida completo del software: desde el desarrollo seguro hasta la integración continua, la infraestructura como código y la futura emulación de servicios en la nube.

## 🎯 ¿Qué hace la aplicación?

El sistema permite a los administradores gestionar la plantilla de trabajadores y subir datos masivos a través de archivos CSV. Los datos se clasifican en:
- **Flexis:** Horas positivas, negativas y parciales.
- **Complementarias:** Días trabajados semanales.
- **Festivos:** Días festivos mensuales.

La aplicación cuenta con una **Vista Pública** para que los empleados consulten sus datos (solo lectura) y un **Panel de Administración** protegido con autenticación JWT y roles para la gestión de archivos y trabajadores.

## 🛠️ Stack Tecnológico (El "Cómo")

- **Backend:** Java 21 + Spring Boot 4.1 + Spring Data JPA + Spring Security + JWT (JJWT).
- **Base de Datos:** PostgreSQL 16, con migraciones versionadas mediante **Flyway**.
- **Frontend:** React + TypeScript + Vite, con una interfaz responsiva basada en **Bootstrap 5**.
- **Infraestructura Local:** Podman (Contenedores).
- **CI/CD:** GitHub Actions (pipeline automatizado con tests de integración en H2) + **Jenkins** en Podman para pipelines declarativos self-hosted.
- **Infraestructura como Código (IaC):** **Terraform** para definir recursos (S3/SQS/Lambda emulados con Floci y futura migración a AWS real).
- **Gestión de Configuración:** **Ansible** para automatizar la preparación del entorno y el despliegue reproducible del stack.

## 🏗️ Decisiones de Arquitectura (El "Por qué")

- **Upsert en la carga de CSV:** El backend está preparado para recibir archivos CSV repetidos sin duplicar información. Si el ID de un trabajador ya existe para ese mes/semana, el sistema actualiza los datos; si no, los crea.
- **Seguridad First:** Las contraseñas nunca se guardan en texto plano (BCrypt). La API está protegida mediante **JWT** con roles (`ADMIN`), y las claves secretas se gestionan mediante variables de entorno fuera del repositorio (`.env` en local, propiedades aisladas en `application-test.properties` para CI).
- **Modelo de permisos:** Lectura pública para el dashboard (`GET` de flexis, complementarias, festivos e historial) y escritura restringida exclusivamente a `ADMIN` (`POST` de subida de CSV y alta de trabajadores).
- **Validación Estricta:** Si un CSV intenta subir datos de un trabajador cuyo ID no existe en la tabla maestra, el sistema rechaza la operación para mantener la integridad referencial.
- **Tests en CI:** El pipeline de GitHub Actions levanta una base de datos H2 en memoria para ejecutar los tests de integración (incluyendo pruebas de seguridad 401/2xx con tokens reales).
- **Infraestructura reproducible:** Terraform describe la infraestructura (primero emulada con Floci, luego AWS real) y Ansible automatiza el despliegue, para que cualquier entorno se pueda levantar desde cero con comandos, no con pasos manuales.

## 📂 Estructura del repositorio

- **backend/**: Spring Boot (API REST, Seguridad JWT, Lógica de Negocio, Tests).
- **frontend/**: React + TypeScript (Dashboard, Panel Admin).
- **docs/**: Arquitectura, Cheatsheet de defensa, Decisiones técnicas.
- **infra/**: (Próximamente) Terraform (IaC) y Ansible (automatización).
- **compose.yaml**: Infraestructura local (PostgreSQL y, más adelante, backend + frontend).
- **.github/**: Workflows de CI/CD (GitHub Actions).
- **Jenkinsfile**: (Próximamente) Pipeline declarativo self-hosted.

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
- [x] Autenticación real mediante **JWT** (JSON Web Tokens).
- [x] Autorización por roles: lectura pública, escritura solo para `ADMIN`.
- [x] Tests de seguridad en CI (401 sin token, acceso con token de admin).

### 📦 Fase 3: Contenerización y Automatización (Próximamente)
- [ ] Creación de `Containerfile` para Backend y Frontend.
- [ ] Orquestación completa con Podman Compose (backend + frontend + PostgreSQL).
- [ ] **Ansible** para automatizar la preparación del entorno y el despliegue reproducible.
- [ ] Tests E2E (End-to-End) contra PostgreSQL real en contenedor.

### ☁️ Fase 4: Cloud e Infraestructura como Código (Futuro)
- [ ] Integración con **Floci** (emulador de AWS: S3, SQS, Lambda).
- [ ] **Terraform** para describir la infraestructura emulada (bucket S3, cola SQS, Lambda, IAM).
- [ ] Almacenamiento de informes en S3 emulado.
- [ ] (Roadmap) Cambiar el provider de Terraform a AWS real sin reescribir la infraestructura.

### ⚙️ Fase 5: CI/CD Avanzado (Futuro)
- [ ] **Jenkins** en Podman con `Jenkinsfile` declarativo (build, test, imágenes, push).
- [ ] Integración con Ansible para despliegue automatizado desde el pipeline.
- [ ] (Opcional) Comparativa GitHub Actions vs Jenkins documentada en `docs/`.

### 🤖 Fase 6: Auditoría con IA (Futuro)
- [ ] Preparación de **DeepSeek Harness** (agentes de auditoría y propuesta de mejoras sobre el repo real).
- [ ] Evolución a arquitectura Master + Subagentes (estilo Habbo).
