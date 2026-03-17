# 001 - Base de datos para alta de candidatos

## Objetivo

Definir la base de datos necesaria para soportar el alta manual de candidatos en el ATS.

Este tiquete reemplaza el enfoque monolítico original y representa la primera parte del trabajo. Su salida habilita la implementación del backend y posteriormente del frontend.

## Alcance

- Modelar la entidad `Candidate` en Prisma.
- Definir los campos mínimos del MVP.
- Definir la estrategia inicial para almacenar la referencia del CV.
- Crear la migración correspondiente.
- Dejar preparada la base para que el backend pueda crear candidatos.

## Datos propuestos para el MVP

### Campos obligatorios

- `firstName`
- `lastName`
- `email`

### Campos opcionales

- `phone`
- `address`
- `education`
- `experience`

### Documento CV

Para esta primera iteración se recomienda guardar metadatos del archivo en la base de datos y no modelar aún parsing ni procesamiento documental.

Opciones válidas para el MVP:

- guardar los metadatos del CV dentro de `Candidate` si se quiere minimizar complejidad;
- o crear una entidad simple relacionada, por ejemplo `CandidateDocument`, si se quiere dejar preparada la evolución futura.

## Archivos potencialmente afectados

- `backend/prisma/schema.prisma`
- `backend/prisma/migrations/*`
- `backend/package.json` si hiciera falta ajustar scripts Prisma

## Consideraciones de modelado

- Se recomienda usar el correo electrónico como criterio inicial de unicidad.
- Educación y experiencia pueden modelarse como texto libre en esta fase.
- La base no necesita todavía modelar vacantes, postulaciones ni etapas del pipeline.
- La decisión de almacenamiento físico del archivo puede quedar fuera de este tiquete, pero la base debe soportar al menos la referencia o metadatos.

## Fuera de alcance

- Endpoints HTTP.
- Validaciones de formulario en frontend.
- Pantallas de dashboard o formulario.
- Parsing del CV.
- Asociación del candidato a una vacante.

## Acceptance Criteria

1. Existe un modelo Prisma que representa al candidato y contempla los campos obligatorios y opcionales del MVP.

2. El modelo define una política explícita de unicidad para el correo electrónico, o documenta claramente si esa restricción se difiere.

3. La solución deja resuelto cómo persistir la referencia del CV o sus metadatos mínimos.

4. Existe una migración aplicable que crea la estructura de base de datos necesaria para candidatos.

5. El cliente de Prisma puede generarse correctamente a partir del nuevo esquema.

6. El modelado resultante soporta la implementación posterior del endpoint de alta sin requerir rediseño inmediato.

## Dependencias

- No depende de otros tiquetes.
- Desbloquea `002 - Backend para alta de candidatos`.

## Nota de implementación sugerida

Para reducir complejidad, se recomienda comenzar con un modelo `Candidate` simple y usar texto libre para `education` y `experience`.
