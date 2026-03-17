# 004 - Dashboard para listado y gestion basica de candidatos

## Objetivo

Permitir que el reclutador vea en el dashboard los candidatos ya cargados y pueda, desde esa misma experiencia, abrir el detalle de un candidato y editar su informacion.

Este tiquete extiende el MVP actual de alta manual y transforma el dashboard placeholder en una vista de trabajo util para revisar y mantener candidatos existentes.

## Dependencia

Este tiquete depende de:

- `001 - Base de datos para alta de candidatos`
- `002 - Backend para alta de candidatos`
- `003 - Frontend para alta de candidatos`

## Alcance

- Exponer un endpoint de backend para listar candidatos existentes.
- Exponer un endpoint de backend para obtener el detalle de un candidato.
- Exponer un endpoint de backend para editar un candidato existente.
- Mostrar en el dashboard un listado visible de candidatos actuales.
- Permitir navegar desde el dashboard hacia una vista de detalle por candidato.
- Permitir iniciar y completar la edicion de un candidato existente desde la UI.
- Reutilizar, cuando sea razonable, tipos, validadores y componentes ya creados para alta de candidatos.
- Mostrar estados de carga, vacio, error y exito en la experiencia de dashboard y edicion.

## Comportamiento esperado

- Al entrar al dashboard, el reclutador puede ver los candidatos ya registrados en el sistema.
- Si no existen candidatos, la UI muestra un estado vacio claro y accionable.
- Si existen candidatos, la UI presenta al menos la informacion minima necesaria para identificarlos rapidamente.
- El reclutador puede abrir un candidato concreto para ver su informacion completa disponible en el MVP.
- El reclutador puede editar datos del candidato y guardar los cambios.
- La UI valida los campos obligatorios antes de enviar la edicion.
- El backend valida nuevamente los datos editados y rechaza payloads invalidos.
- Si se intenta guardar un correo duplicado en otro candidato, el backend rechaza la operacion con una respuesta consistente.
- Tras una edicion exitosa, la UI refleja el cambio sin dejar al usuario en un estado ambiguo.

## Datos visibles minimos sugeridos en el dashboard

Para esta iteracion, el listado deberia mostrar al menos:

- `firstName`
- `lastName`
- `email`

Datos recomendados si mejoran la utilidad del dashboard sin complejidad excesiva:

- `phone`
- indicador de presencia de CV
- `updatedAt` o `createdAt`

## Archivos potencialmente afectados

### Backend

- `backend/src/app.ts`
- `backend/src/routes/candidateRoutes.ts`
- `backend/src/controllers/candidateController.ts`
- `backend/src/services/candidateService.ts`
- `backend/src/middleware/validation.ts`
- `backend/src/utils/validators.ts`
- `backend/src/types/candidate.ts`
- `backend/src/tests/candidateRoutes.test.ts`
- `backend/package.json`

### Frontend

- `frontend/src/App.tsx`
- `frontend/src/pages/DashboardPage.tsx`
- `frontend/src/pages/AddCandidatePage.tsx`
- `frontend/src/pages/CandidateDetailPage.tsx`
- `frontend/src/pages/EditCandidatePage.tsx`
- `frontend/src/components/CandidateList.tsx`
- `frontend/src/components/CandidateForm.tsx`
- `frontend/src/services/candidateService.ts`
- `frontend/src/utils/validators.ts`
- `frontend/src/types/candidate.ts`
- `frontend/src/tests/App.test.tsx`
- `frontend/package.json`

## Responsabilidades tecnicas

### Backend

- Exponer una ruta tipo `GET /candidates` para listar candidatos.
- Definir una politica clara de orden del listado. Para este MVP se recomienda mostrar primero los mas recientes o recientemente actualizados.
- Exponer una ruta tipo `GET /candidates/:id` para recuperar el detalle de un candidato.
- Exponer una ruta tipo `PATCH /candidates/:id` o equivalente para editar parcialmente un candidato.
- Validar nombre, apellido y correo tambien en la edicion.
- Reaplicar la politica de unicidad de correo al editar.
- Responder con codigos de estado y payloads consistentes para:
  - exito;
  - candidato inexistente;
  - validacion invalida;
  - conflicto por correo duplicado;
  - error interno.

### Frontend

- Reemplazar el dashboard actual por una vista que consuma el listado real de candidatos.
- Mostrar el estado de carga mientras se consulta el backend.
- Mostrar un estado vacio entendible si no hay candidatos registrados.
- Renderizar un listado o tabla simple, legible y navegable con teclado.
- Permitir abrir el detalle de un candidato desde el listado.
- Permitir iniciar la edicion desde el detalle o desde el propio listado.
- Reutilizar `CandidateForm` si resulta viable, diferenciando claramente modo alta y modo edicion.
- Refrescar o sincronizar el listado despues de una edicion exitosa.
- Mostrar mensajes claros de error cuando falle la carga del listado, del detalle o del guardado.

## Fuera de alcance

- Busqueda avanzada o filtros complejos.
- Paginacion.
- Ordenamiento configurable por multiples columnas.
- Eliminacion de candidatos.
- Descarga o visualizacion del archivo CV.
- Historial de cambios o auditoria.
- Asociacion del candidato con vacantes.
- Permisos, roles o seguridad avanzada.

## Acceptance Criteria

1. Existe un endpoint de backend para listar candidatos y esta integrado en el servidor Express.

2. Existe un endpoint de backend para obtener el detalle de un candidato por identificador.

3. Existe un endpoint de backend para editar un candidato existente y persistir los cambios en la base de datos.

4. El endpoint de listado devuelve los candidatos existentes con una estructura consistente y utilizable por el frontend.

5. Si se solicita el detalle de un candidato inexistente, el backend responde con un error controlado y entendible.

6. Si se intenta editar un candidato con datos invalidos, el backend responde con un error de validacion claro.

7. Si se intenta editar un candidato usando un correo que ya pertenece a otro candidato, el backend rechaza la operacion con una respuesta consistente.

8. El dashboard muestra un listado visible de candidatos actuales consumiendo datos reales del backend.

9. Si no hay candidatos, el dashboard muestra un estado vacio claro y no una pantalla rota o ambigua.

10. Desde el dashboard se puede abrir la vista de detalle de un candidato.

11. Desde la experiencia de dashboard o detalle se puede abrir y completar la edicion de un candidato existente.

12. Cuando una edicion se guarda correctamente, la interfaz muestra confirmacion clara y refleja los datos actualizados.

13. Cuando la carga del listado, del detalle o la edicion fallan, la interfaz muestra un mensaje entendible y no deja al usuario sin contexto.

14. El flujo de listado, detalle y edicion es navegable con teclado y usable en desktop sin depender de interacciones ocultas.

15. Existen pruebas automáticas de backend para al menos:
    - listado exitoso;
    - detalle exitoso;
    - error por candidato inexistente;
    - edicion exitosa;
    - validacion invalida o conflicto por duplicado.

16. Existen pruebas automáticas de frontend para al menos:
    - render del dashboard con candidatos;
    - estado vacio;
    - apertura del detalle;
    - una validacion relevante en la edicion;
    - feedback de exito o error.

## Nota de implementacion sugerida

Para mantener el cambio enfocado y compatible con el estado actual del proyecto:

- se recomienda reutilizar la navegacion local ya existente en `App.tsx` en lugar de introducir router si aun no es necesario;
- se recomienda reutilizar el formulario de candidatos para alta y edicion, diferenciando comportamiento via props o un contenedor especifico;
- se recomienda que el backend devuelva DTOs estables y simples, evitando exponer directamente detalles innecesarios del modelo;
- se recomienda mantener el dashboard como una pantalla funcional basica, sin convertir este tiquete en un rediseño completo de la aplicacion.
