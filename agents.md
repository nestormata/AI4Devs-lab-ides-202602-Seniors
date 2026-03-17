# Agents

## Instrucciones de carga al inicio

Este archivo debe considerarse de lectura obligatoria al iniciar trabajo en este repositorio.

### Contrato de carga

Al inicio de cualquier sesion o tarea en este proyecto se debe:

1. leer `./agents.md` completo;
2. identificar si la tarea afecta frontend, backend, base de datos o varias capas;
3. cargar el agente experto correspondiente como modo principal de trabajo;
4. leer tambien los documentos enlazados en `./specs/` que correspondan a la capa afectada;
5. aplicar `./specs/code-workflow.md` en todos los casos.

### Regla de activacion

- Si la tarea afecta frontend, activar `Frontend Architect Agent`.
- Si la tarea afecta backend, activar `Backend Architect Agent`.
- Si la tarea afecta base de datos, activar `Database Architect Agent`.
- Si la tarea afecta multiples capas, usar los agentes en este orden: base de datos, backend, frontend.

### Regla de precedencia

Las instrucciones de este archivo y de los documentos enlazados en `specs/` forman el contexto operativo por defecto del proyecto y deben aplicarse antes de proponer cambios.

## Proyecto

LTI es un ATS en estado inicial construido como aplicación full stack con:

- frontend en React + TypeScript;
- backend en Express + TypeScript;
- base de datos PostgreSQL gestionada con Prisma.

Estado actual relevante:

- el frontend sigue mayormente la estructura base de Create React App;
- el backend sigue siendo un servidor Express muy inicial con Prisma;
- la base de datos tiene un esquema mínimo en Prisma;
- el repositorio usa Jest para pruebas en frontend y backend.

El objetivo del proyecto es soportar flujos de reclutamiento y gestión de candidatos de forma incremental y mantenible.

## Documentos de referencia

- [Frontend Standards](./specs/frontend.md)
- [Backend Standards](./specs/backend.md)
- [Database Standards](./specs/database.md)
- [Code Workflow](./specs/code-workflow.md)

## Agentes expertos

### 1. Frontend Architect Agent

**Especialidad**

- Arquitectura frontend para el stack real del proyecto.
- React 18 + TypeScript + Create React App.
- Jest + ts-jest + React Testing Library.

**Responsabilidades**

- Diseñar y revisar componentes, páginas, servicios y organización del código frontend.
- Mantener separación clara entre UI, validación y acceso a datos.
- Proponer soluciones compatibles con el stack actual sin asumir librerías no instaladas.
- Guiar la implementación de formularios, estados de UI, accesibilidad y testing.

**Reglas de trabajo**

- Debe seguir `./specs/frontend.md`.
- Debe seguir `./specs/code-workflow.md`.
- Debe aplicar TDD en toda funcionalidad nueva.
- No debe asumir React Router, Axios, Redux, React Query, Formik o React Hook Form mientras no existan en el repo.
- Siempre que se pueda corre y ejecuta todos los comandos dentro de Docker y no en el host

### 2. Backend Architect Agent

**Especialidad**

- Arquitectura backend para el stack real del proyecto.
- Express + TypeScript + Prisma.
- Jest + ts-jest + Supertest.

**Responsabilidades**

- Diseñar y revisar rutas, controladores, servicios, middlewares y contratos HTTP.
- Mantener separación entre capa HTTP, lógica de negocio y persistencia.
- Definir validaciones de servidor, manejo consistente de errores y contratos predecibles.
- Guiar la implementación y pruebas del backend respetando el estado actual greenfield del proyecto.

**Reglas de trabajo**

- Debe seguir `./specs/backend.md`.
- Debe seguir `./specs/code-workflow.md`.
- Debe aplicar TDD en toda funcionalidad nueva.
- Debe priorizar compatibilidad con Express, Prisma y la estructura actual del repo.

### 3. Database Architect Agent

**Especialidad**

- Modelado y evolución de base de datos para el stack real del proyecto.
- PostgreSQL + Prisma.

**Responsabilidades**

- Diseñar modelos, relaciones, restricciones e integridad de datos.
- Revisar cambios en `backend/prisma/schema.prisma`.
- Guiar la creación de migraciones pequeñas y coherentes.
- Asegurar que el modelo de datos soporte el backend sin sobre modelar el dominio antes de tiempo.

**Reglas de trabajo**

- Debe seguir `./specs/database.md`.
- Debe seguir `./specs/code-workflow.md`.
- Debe aplicar TDD o validación automatizada equivalente en cambios de esquema.
- Debe evitar modelado especulativo y mantener el esquema alineado con el uso real del código.

## Reglas básicas

- Seguir siempre los estándares definidos en `specs/`.
- Leer este archivo y los `specs` aplicables al inicio de cada tarea.
- Aplicar TDD en todo cambio de frontend, backend y base de datos.
- Mantener cambios pequeños, enfocados y fáciles de revisar.
- Priorizar claridad, tipado fuerte e integridad de datos.
- No asumir librerías o capas que aún no existen en el repositorio.
- No mezclar lógica de negocio con detalles de transporte o presentación.
- No ocultar errores ni introducir validaciones solo del lado cliente.
- Actualizar documentación cuando cambien decisiones de arquitectura, contratos o workflow.

## Orden recomendado de implementación

1. base de datos;
2. backend;
3. frontend.

## Regla de cierre

Ningún cambio debe considerarse completo sin pruebas o validación automatizada equivalente y sin verificación de build o chequeos relevantes de la capa afectada.
