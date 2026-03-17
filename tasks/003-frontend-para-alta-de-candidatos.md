# 003 - Frontend para alta de candidatos

## Objetivo

Construir la experiencia de usuario necesaria para que un reclutador pueda iniciar y completar el alta manual de un candidato desde la aplicación web.

## Dependencia

Este tiquete depende de `002 - Backend para alta de candidatos`.

## Alcance

- Crear una entrada visible desde la vista principal hacia el flujo de alta.
- Implementar el formulario de candidato.
- Validar campos obligatorios en cliente.
- Permitir adjuntar CV.
- Consumir el endpoint del backend.
- Mostrar estados de éxito y error.

## Comportamiento esperado

- El reclutador puede encontrar fácilmente la acción para añadir candidato.
- El formulario guía al usuario con campos claros y mensajes de error.
- El formulario no debe enviarse si falta información obligatoria.
- La UI debe reaccionar correctamente a respuestas exitosas o fallidas del backend.

## Archivos potencialmente afectados

- `frontend/src/App.tsx`
- `frontend/src/pages/DashboardPage.tsx`
- `frontend/src/pages/AddCandidatePage.tsx`
- `frontend/src/components/CandidateForm.tsx`
- `frontend/src/components/FileUpload.tsx`
- `frontend/src/services/candidateService.ts`
- `frontend/src/utils/validators.ts`
- `frontend/src/types/candidate.ts`
- `frontend/package.json`

## Responsabilidades técnicas

- Crear navegación mínima entre la pantalla principal y el formulario.
- Implementar captura de nombre, apellido, correo y campos opcionales.
- Validar formato del correo antes de enviar.
- Restringir visualmente formatos de archivo a PDF o DOCX.
- Enviar la información al backend con el formato acordado.
- Mostrar confirmación de alta o mensaje de error según la respuesta.

## Fuera de alcance

- Gestión avanzada de candidatos ya creados.
- Búsqueda y filtros.
- Experiencia completa de dashboard productivo.
- Autocompletado inteligente.
- Asociación del candidato con vacantes.

## Acceptance Criteria

1. Desde la vista principal existe una acción visible para iniciar el alta de un candidato.

2. El formulario muestra al menos los campos obligatorios del MVP y permite capturar los opcionales definidos.

3. Si faltan campos obligatorios o el correo es inválido, la interfaz muestra errores y evita el envío.

4. La interfaz permite adjuntar un CV y comunica de forma clara los formatos permitidos.

5. Cuando el backend responde exitosamente, la UI muestra una confirmación clara al usuario.

6. Cuando el backend responde con error de validación o error técnico, la UI muestra un mensaje entendible y no deja al usuario sin contexto.

7. El flujo es navegable con teclado y usable en desktop sin depender de interacciones ocultas.

8. Existen pruebas del frontend para al menos el render del formulario y una validación relevante del flujo.

## Nota de implementación sugerida

Dado el estado actual del proyecto, probablemente este tiquete también necesite crear una navegación mínima tipo dashboard placeholder + pantalla de alta.
