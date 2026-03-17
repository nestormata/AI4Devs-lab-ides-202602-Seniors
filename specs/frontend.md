# Frontend Standards

## Objetivo

Definir los estándares de desarrollo para el frontend del proyecto LTI, construido actualmente con React, TypeScript y Create React App.

Estas reglas aplican a nuevas pantallas, componentes, hooks, servicios, validaciones y pruebas.

## Principios

- Mantener componentes simples, cohesivos y orientados a una sola responsabilidad.
- Priorizar legibilidad y mantenibilidad sobre microoptimizaciones.
- Mantener el dominio y la lógica de negocio fuera de los componentes visuales siempre que sea posible.
- Favorecer composición sobre componentes monolíticos.
- Toda funcionalidad nueva debe desarrollarse con TDD.

## Stack actual confirmado

- React 18
- TypeScript
- Create React App
- Jest
- ts-jest
- React Testing Library

## Estado actual del frontend

- El frontend actual está todavía en estado inicial y conserva la estructura base de Create React App.
- Hoy la aplicación vive principalmente en `frontend/src/App.tsx`.
- Existe configuración de pruebas en `frontend/jest.config.js`.
- `tsconfig.json` tiene `strict: true`.
- No hay actualmente router, librería de estado global, librería de formularios ni cliente HTTP externo definidos en `package.json`.

## Restricciones actuales

- No asumir React Router mientras no se agregue explícitamente al proyecto.
- No asumir Axios, React Query, Redux, Zustand, Formik o React Hook Form mientras no se agreguen explícitamente.
- Si se necesita acceso HTTP, usar la solución más simple compatible con el stack actual.
- Si se introducen nuevas dependencias, deben justificarse y documentarse.

## Estructura recomendada

Dentro de `frontend/src/`, cuando la aplicación crezca, preferir esta organización:

- `pages/` para pantallas o vistas de ruta.
- `components/` para componentes reutilizables o específicos de una vista.
- `services/` para llamadas HTTP y adaptación de respuestas.
- `types/` para tipos de dominio y DTOs.
- `utils/` para validadores y helpers puros.
- `hooks/` para lógica reutilizable de estado o interacción, solo si realmente aparece la necesidad.

## Convenciones de código

- Usar TypeScript estricto; evitar `any`.
- Mantener compatibilidad con la configuración TypeScript actual del proyecto.
- Preferir tipos e interfaces con nombres de dominio claros.
- Un componente por archivo.
- Nombrar componentes React en PascalCase.
- Nombrar helpers y utilidades en camelCase.
- Mantener funciones pequeñas y expresivas.
- No mezclar renderizado, validación compleja y acceso a red en el mismo archivo si puede evitarse.
- No introducir lógica de negocio relevante directamente en JSX.

## Patrones recomendados

### Componentes

- `pages/` orquestan la pantalla.
- `components/` reciben datos y callbacks explícitos.
- Los componentes de formulario deben ser controlados o consistentemente desacoplados, pero sin mezclar ambos enfoques sin necesidad.

### Servicios

- Toda llamada al backend debe salir desde `services/`.
- Los componentes no deben construir URLs directamente.
- Los servicios deben devolver datos tipados o errores manejables.

### Validación

- La validación de campos debe existir en frontend para mejorar UX.
- La validación del frontend nunca reemplaza la del backend.
- Los mensajes de error deben ser claros, específicos y cercanos al campo.

### Estado

- Mantener el estado lo más local posible.
- Elevar estado solo cuando sea necesario compartirlo entre componentes hermanos o vistas.
- No introducir manejo global de estado sin necesidad real.

## UI y accesibilidad

- Toda interacción importante debe ser accesible con teclado.
- Todo `input` debe tener `label` asociado.
- Los botones y enlaces deben tener texto visible y explícito.
- Los mensajes de error y confirmación deben ser legibles y comprensibles.
- Evitar depender únicamente de color para comunicar errores o estados.

## Formularios

- Definir explícitamente campos obligatorios y opcionales.
- Bloquear el envío cuando el formulario sea inválido.
- Mostrar errores por campo y, si aplica, un mensaje general.
- Deshabilitar doble envío mientras la solicitud está en curso.
- Mantener la estructura del formulario alineada con el DTO del backend.

## Manejo de errores

- No ocultar errores silenciosamente.
- Diferenciar errores de validación de errores técnicos.
- Mostrar feedback útil al usuario sin exponer detalles internos del servidor.

## TDD obligatorio

Toda funcionalidad de frontend debe seguir TDD:

1. escribir una prueba que falle;
2. implementar el mínimo código necesario para que pase;
3. refactorizar manteniendo el comportamiento cubierto.

### Casos mínimos a cubrir

- render del componente o pantalla;
- interacción principal del usuario;
- validación relevante;
- manejo del estado de éxito o error;
- integración de la vista con el servicio, al menos con mocks.

## Testing

- Preferir pruebas centradas en comportamiento y no en detalles internos.
- Usar React Testing Library para verificar lo que el usuario ve y hace.
- Respetar la configuración actual de Jest en `frontend/jest.config.js`.
- Mantener las pruebas del frontend dentro de `frontend/src`, que es el alcance actual configurado.
- Evitar pruebas frágiles basadas en implementación interna.
- Mockear servicios HTTP en pruebas de UI.
- Nombrar archivos de prueba de forma consistente, por ejemplo `CandidateForm.test.tsx`.

## Anti-patrones

- Componentes gigantes con demasiadas responsabilidades.
- Lógica de negocio incrustada en JSX.
- Uso de `any`.
- Mensajes de error genéricos sin contexto.
- Llamadas HTTP directas desde múltiples componentes para el mismo caso de uso.
- Implementar funcionalidad sin prueba previa.
