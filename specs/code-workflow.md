# Code Workflow

## Objetivo

Definir el flujo de trabajo obligatorio para desarrollar en este repositorio.

Este workflow aplica a backend, frontend y base de datos.

Está alineado con el estado actual del repositorio:

- frontend en React + TypeScript con Create React App;
- backend en Express + TypeScript + Prisma;
- PostgreSQL por Docker Compose;
- pruebas con Jest en frontend y backend.

## Regla principal

Todo desarrollo debe seguir TDD.

No se considera terminado un cambio que no haya sido guiado por pruebas o, en el caso de cambios de esquema, por validación automatizada equivalente.

## Flujo obligatorio

### 1. Entender el trabajo

- Leer el tiquete o requerimiento completo.
- Identificar alcance, dependencias y restricciones.
- Confirmar qué capa o capas están afectadas: base de datos, backend, frontend.

### 2. Diseñar antes de tocar código

- Definir el comportamiento esperado.
- Identificar contratos, datos de entrada, resultados y errores.
- Decidir la mínima solución que satisface el requerimiento.

### 3. Escribir primero la prueba

- Crear una prueba que falle y represente el comportamiento deseado.
- La prueba debe capturar el objetivo funcional principal del cambio.
- Si el cambio afecta varias capas, empezar por la capa más interna o más estable.

Orden recomendado:

1. base de datos o modelo;
2. backend;
3. frontend.

### 4. Implementar el mínimo código necesario

- Hacer el cambio más pequeño posible para que la prueba pase.
- Evitar refactors prematuros antes de tener la prueba en verde.

### 5. Refactorizar

- Mejorar nombres, estructura y legibilidad.
- Eliminar duplicación.
- Mantener todas las pruebas en verde.

### 6. Verificar completamente

- Ejecutar las pruebas relevantes de la capa afectada.
- Ejecutar build o type-check existentes si aplican.
- Confirmar que no se rompió comportamiento previo.

## TDD por capa

### Base de datos

- Definir primero la regla o restricción que se necesita.
- Escribir o ajustar pruebas que fallen con el esquema actual.
- Crear migración y validar generación de Prisma.

### Backend

- Escribir primero pruebas de servicio o endpoint.
- Cubrir caso exitoso, validación y error relevante.
- Luego implementar ruta, controlador, servicio y persistencia.

### Frontend

- Escribir primero pruebas de render e interacción.
- Cubrir validación, envío y feedback de éxito o error.
- Luego implementar la UI y el wiring con servicios.
- Mantenerse dentro del stack actual y no asumir librerías no instaladas.

## Definition of Done

Un cambio se considera listo solo si:

- existe prueba previa o validación automatizada equivalente;
- la prueba falla antes del cambio;
- la prueba pasa después del cambio;
- el código resultante es legible y consistente;
- se ejecutaron pruebas relevantes;
- se actualizó documentación cuando el cambio lo requería.

## Reglas complementarias

- Cambios pequeños y enfocados.
- No mezclar refactor masivo con cambio funcional salvo necesidad real.
- No agregar dependencias sin justificación clara.
- No introducir comportamiento silencioso ante errores.
- Mantener coherencia con los documentos en `specs/`.

## Comandos de verificación sugeridos

### Backend

- `cd backend && npm test`
- `cd backend && npm run build`

### Frontend

- `cd frontend && npm test`
- `cd frontend && npm run build`

Nota: actualmente no existen scripts dedicados de lint en ambos proyectos. Si se agregan más adelante, deben incorporarse a este workflow.

### Base de datos

- `cd backend && npm run prisma:generate`
- `cd backend && npx prisma migrate dev` para cambios locales de esquema cuando aplique
- aplicar y verificar la migración correspondiente

## Regla para agentes y contribuidores

Si un cambio no puede justificarse con una prueba o validación automatizada clara, debe considerarse incompleto.
