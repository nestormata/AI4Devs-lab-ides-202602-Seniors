# Herramienta usada: GitHub Copilot (CLI)
# Modelo: gpt-5.4

# Expandir la tarea
expande el tiquete @tasks/001-anadir-candidato-al-sistema.md , expande los detalles, analiza que archivos y cambios habría que modificar potencialmente, crea una sección de gherkin con los casos que vamos a cubrir, define el o los flujos que se agregarian, y cualquier detalle adicional que pueda ayudar a clarificar la tarea. Hazme preguntas si es necesario.

# Separar las tareas
Hagamos una siguiente iteración donde separemos el trabajo en 3 tiquetes (crea los 2 archivos adicionales y separa las tareas), primero la base de datos, segundo el backend y por ultimo el front end. Define acceptance criteria para cada tarea

# Crear specs
crea un directorio /specs y crea dentro documentos que especifiquen los code standards, patrones y demás guias para frontend, para backend, y para base de datos, además de un code-workflow que especifique el flujo que debe seguirse, incluyendo muy importante, TDD para todo. Y luego, crea un agents.md file en el root directory, donde enlaces a estos documentos, y describas brevemente el proyecto y las reglas básicas a seguir

# Alinea specs
analiza el proyecto actual y asegurate que los specs contemplan las arquitecturas y tecnologias que se estan usando actualmente en el proyecto y no otras

# Crea agentes para este proyecto
crea 3 agentes expertos, uno para frontend experto en arquitectura front end y las tecnologias  utilizadas en este proyecto, otro para frontend experto en arquitectura backend y las tecnologias usadas en el proyecto, y otro agente experto para la base de datos

# En este punto inicialicé openspec

# Crear plan de implementacion
/openspec-explore create a new change plan for the following tasks: @tasks/001-base-de-datos-para-alta-de-candidatos.md , @tasks/002-backend-para-alta-de-candidatos.md and @tasks/003-frontend-para-alta-de-candidatos.md

# Proceda al desarrollo
/openspec-apply-change

# Cors was failing:
having a cors problem: (index):1 Access to fetch at 'http://localhost:3010/candidates' from origin 'http://localhost:3000' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.

# Create a task for listing candidates
create a new task in @tasks/ to list the current candidates in the dashboard, read the other tasks to learn about what the task should contain and be as detail and specific as possible. Ask me any questions that can help you define what you need

# Create openspec plan
create an openspec change proposal for this task

# Apply change
/openspec-apply-change