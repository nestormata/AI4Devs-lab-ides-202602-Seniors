# 002 - Backend para alta de candidatos

## Objetivo

Implementar la API y la lógica de servidor necesarias para dar de alta candidatos usando el modelo definido en base de datos.

## Dependencia

Este tiquete depende de `001 - Base de datos para alta de candidatos`.

## Alcance

- Crear el endpoint de alta de candidatos.
- Validar el payload recibido.
- Manejar la carga de CV si el diseño final del endpoint la incluye en esta fase.
- Persistir el candidato usando Prisma.
- Responder con mensajes y códigos de estado consistentes.

## Comportamiento esperado

- El backend debe aceptar datos válidos de candidato.
- Debe rechazar solicitudes incompletas o inválidas.
- Debe manejar duplicados según la política definida en base de datos.
- Debe devolver errores controlados en caso de fallo.

## Archivos potencialmente afectados

- `backend/src/index.ts`
- `backend/src/routes/candidateRoutes.ts`
- `backend/src/controllers/candidateController.ts`
- `backend/src/services/candidateService.ts`
- `backend/src/middleware/validation.ts`
- `backend/src/middleware/fileUpload.ts`
- `backend/src/utils/validators.ts`
- `backend/src/types/candidate.ts`
- `backend/package.json`

## Responsabilidades técnicas

- Exponer una ruta tipo `POST /candidates` o equivalente.
- Validar nombre, apellido y correo.
- Validar el formato del correo en servidor.
- Rechazar duplicados por correo si aplica.
- Validar tipos de archivo permitidos para el CV.
- Persistir candidato y referencia del documento.
- Centralizar respuestas de error lo suficiente para que el frontend pueda reaccionar.

## Fuera de alcance

- Implementación de UI.
- Dashboard del reclutador.
- Listado o búsqueda de candidatos.
- Edición de candidatos.
- Flujos completos de postulación a vacantes.

## Acceptance Criteria

1. Existe un endpoint de backend para crear candidatos y está integrado en el servidor Express.

2. Una solicitud válida crea correctamente un candidato en la base de datos.

3. Una solicitud con campos obligatorios faltantes responde con error de validación claro y no crea registros.

4. Una solicitud con correo inválido responde con error de validación claro.

5. Si se intenta crear un candidato duplicado según la política definida, el backend rechaza la operación con una respuesta consistente.

6. Si se envía un CV en formato no permitido, el backend rechaza la solicitud con un mensaje entendible.

7. Ante un fallo interno, el backend devuelve un error controlado sin exponer detalles sensibles.

8. Existen pruebas automáticas para al menos el caso exitoso, el caso de validación y el caso de duplicado o conflicto equivalente.

## Nota de implementación sugerida

Si la carga de archivo complica demasiado el primer corte, puede implementarse en este tiquete como metadato o referencia simple, siempre que la API quede preparada para evolucionar.
