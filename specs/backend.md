# Backend Standards

## Objetivo

Definir los estándares de desarrollo para el backend del proyecto LTI, construido actualmente con Express, TypeScript y Prisma.

Estas reglas aplican a rutas, controladores, servicios, middlewares, validadores, tipos y pruebas.

## Principios

- El backend debe ser claro, predecible y fácil de testear.
- La validación del servidor es obligatoria.
- La lógica de negocio debe estar separada de la capa HTTP.
- Los errores deben ser explícitos y consistentes.
- Toda funcionalidad nueva debe desarrollarse con TDD.

## Stack actual confirmado

- Node.js
- Express
- TypeScript
- Prisma
- Jest
- ts-jest
- Supertest
- ts-node-dev
- ESLint + Prettier

## Estado actual del backend

- El backend está en fase inicial y hoy concentra su arranque en `backend/src/index.ts`.
- Actualmente existe una ruta raíz simple y un middleware básico de error.
- Prisma está configurado con PostgreSQL en `backend/prisma/schema.prisma`.
- La configuración TypeScript del backend tiene `strict: true`.
- Existe configuración de Jest en `backend/jest.config.js`.
- Existe configuración explícita de ESLint en `backend/.eslintrc.js`.

## Estructura recomendada

Dentro de `backend/src/`, a medida que el backend crezca, preferir esta organización:

- `routes/` para definición de endpoints y wiring HTTP.
- `controllers/` para traducción entre request/response y capa de aplicación.
- `services/` para lógica de negocio y orquestación.
- `middleware/` para validación, manejo de archivos y otros cross-cutting concerns que se introduzcan realmente.
- `utils/` para helpers puros.
- `types/` para contratos internos, DTOs y tipos de dominio.

## Responsabilidades por capa

### Routes

- Definen endpoints y conectan middlewares con controladores.
- No deben contener lógica de negocio.

### Controllers

- Leen parámetros, body y archivos.
- Invocan servicios.
- Transforman el resultado a respuesta HTTP.
- No deben contener lógica de persistencia compleja.

### Services

- Implementan reglas de negocio.
- Orquestan validaciones de dominio y persistencia.
- Deben ser fácilmente testeables.

### Middleware

- Manejan validaciones transversales.
- No deben esconder errores ni alterar silenciosamente la intención del request.

## Convenciones de código

- Usar TypeScript estricto; evitar `any`.
- Mantener compatibilidad con la configuración TypeScript actual del proyecto.
- Preferir tipos claros para `Request`, `Response` y DTOs.
- Mantener funciones cortas y con una sola responsabilidad.
- Nombrar archivos según su responsabilidad, por ejemplo `candidateController.ts`.
- No duplicar validaciones o helpers si ya existen.

## API y contratos

- Los endpoints deben usar nombres consistentes y orientados a recursos.
- Las respuestas deben ser previsibles.
- Los códigos de estado deben representar correctamente el resultado.
- Los errores de validación y conflicto deben diferenciarse de errores internos.

## Validación

- Validar siempre en servidor aunque el frontend ya valide.
- Validar campos obligatorios, formato de correo y restricciones de negocio.
- Validar tipo de archivo, tamaño y presencia cuando aplique.
- Rechazar entradas inválidas con mensajes claros.

## Manejo de errores

- No usar `catch` amplios para ocultar problemas.
- No devolver respuestas exitosas cuando la operación falló.
- Registrar errores internos en servidor.
- No exponer stack traces ni detalles sensibles al cliente.

## Persistencia

- Toda interacción con base de datos debe pasar por Prisma.
- Mantener la lógica de consulta agrupada y coherente.
- Respetar restricciones de integridad definidas en el esquema.
- Evitar consultas duplicadas si una restricción de base puede resolver el caso.

## Seguridad

- No confiar en datos del cliente.
- Validar y sanitizar entradas según corresponda.
- Restringir formatos de archivo explícitamente.
- No persistir datos no necesarios.
- No registrar información sensible innecesaria.

## TDD obligatorio

Toda funcionalidad de backend debe seguir TDD:

1. escribir una prueba que falle;
2. implementar el mínimo código necesario;
3. refactorizar sin romper el comportamiento validado.

### Casos mínimos a cubrir

- caso exitoso;
- validación de request;
- conflicto o duplicado;
- error técnico relevante;
- contrato HTTP principal.

## Testing

- Usar Jest para pruebas unitarias e integración.
- Usar Supertest para probar endpoints HTTP.
- Respetar la configuración actual de Jest en `backend/jest.config.js`.
- Ubicar las pruebas de backend en `backend/src/tests/`, que es el root configurado actualmente.
- Probar comportamiento observable, no detalles accidentales.
- Aislar dependencias cuando sea conveniente, pero mantener al menos pruebas integradas por endpoint crítico.
- Nombrar archivos de prueba de forma consistente, por ejemplo `candidateRoutes.test.ts`.

## Anti-patrones

- Lógica de negocio en rutas.
- Persistencia distribuida entre múltiples capas sin criterio.
- Validación solo en frontend.
- Respuestas de error ambiguas.
- Uso de `any` o casts innecesarios.
- Implementar endpoints sin pruebas previas.
