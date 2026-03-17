# Database Standards

## Objetivo

Definir los estándares de modelado y evolución de base de datos para el proyecto LTI usando PostgreSQL y Prisma.

Estas reglas aplican al esquema Prisma, migraciones y decisiones de integridad de datos.

## Principios

- Modelar el dominio con claridad antes de optimizar.
- La base de datos debe proteger la integridad de los datos.
- Preferir restricciones explícitas a validaciones implícitas dispersas.
- Diseñar para evolución incremental.
- Todo cambio de esquema debe pasar por TDD o validación automatizada equivalente.

## Stack actual confirmado

- PostgreSQL
- Prisma ORM
- Prisma CLI para generación y migraciones

## Estado actual de la base de datos

- La fuente de verdad del esquema es `backend/prisma/schema.prisma`.
- El datasource actual usa PostgreSQL mediante `DATABASE_URL`.
- El entorno local dispone de PostgreSQL por Docker Compose.
- El esquema actual todavía es mínimo y hoy solo define el modelo `User`.

## Reglas de modelado

- Nombrar modelos en singular y PascalCase, por ejemplo `Candidate`.
- Nombrar campos con camelCase.
- Definir con claridad qué campos son obligatorios y cuáles opcionales.
- Preferir tipos simples en el MVP cuando la estructura avanzada no sea necesaria aún.
- Añadir relaciones solo cuando representen una necesidad real del dominio.

## Integridad de datos

- Toda regla importante del dominio que pueda protegerse en base de datos debe evaluarse para definirse ahí.
- Usar `@unique` cuando exista una unicidad clara, por ejemplo el correo si así se decide para candidatos.
- Usar claves foráneas para relaciones reales.
- Evitar duplicados que la aplicación no pueda resolver de forma fiable.

## Evolución del esquema

- Todo cambio en `schema.prisma` debe acompañarse de su migración.
- No modificar directamente tablas en producción fuera del flujo de migraciones.
- Mantener migraciones pequeñas, entendibles y asociadas a una intención concreta.
- Revisar el impacto de cada cambio sobre datos existentes y código consumidor.

## Diseño para el MVP

- Favorecer modelos simples al inicio.
- Si educación y experiencia no requieren estructura compleja, representarlas como texto en primera instancia.
- Para documentos, preferir inicialmente metadatos o referencias antes que procesamiento avanzado.
- Separar futuros conceptos como vacantes, postulaciones o pipeline si aún no forman parte del caso de uso actual.

## Prisma

- Mantener `schema.prisma` legible y ordenado.
- Agrupar campos relacionados.
- Evitar duplicar información que pueda derivarse de otro dato.
- Generar el cliente Prisma después de cambios relevantes.
- Mantener el esquema alineado con lo que el código realmente usa hoy, evitando modelado especulativo.

## TDD y validación de cambios

Para cambios de base de datos, TDD se interpreta como validación automatizada previa al cierre del trabajo:

1. definir primero el comportamiento esperado del modelo o la restricción;
2. escribir o ajustar pruebas de integración, repositorio o servicio que fallen con el esquema anterior;
3. aplicar el cambio mínimo de esquema y migración;
4. verificar que las pruebas y la generación del cliente pasen.

## Verificaciones mínimas por cambio de esquema

- la migración aplica correctamente;
- Prisma genera cliente sin errores;
- las restricciones esperadas se comportan como se definió;
- el código que depende del esquema sigue siendo compatible.

## Anti-patrones

- Modelado excesivamente complejo para el primer caso de uso.
- Falta de restricciones para reglas de integridad importantes.
- Migraciones grandes con múltiples objetivos mezclados.
- Resolver todo en código cuando una restricción de base sería más confiable.
- Cambiar esquema sin validación automatizada.
