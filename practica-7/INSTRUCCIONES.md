# Cómo entregar la práctica 7

Este paquete prepara la documentación. No crea commits ni un pull request en GitHub.

## 1. Crear la rama

En tu repositorio de prácticas, parte de la rama principal y crea una rama llamada exactamente `feature/practica-7`. Si ya existe, úsala y revisa su contenido antes de continuar.

## 2. Primer commit: ADR

Descomprime este ZIP. En la rama `feature/practica-7`, sube la carpeta `practica-7` con su archivo `adr-001-arquitectura.md`. Debe quedar directamente en la raíz del repositorio, sin otra carpeta envolviéndola.

Mensaje sugerido: `docs: agregar ADR de arquitectura para practica 7`.

## 3. Segundo commit: README

Abre el `README.md` de la raíz del repositorio y agrega al final el contenido de `README-agregar.md`. Conserva lo que ya tenga. Si no existe un README, créalo con ese contenido. No basta con subir README-agregar.md: el token tiene que aparecer dentro de README.md.

Mensaje sugerido: `docs: documentar practica 7 y token en README`.

## 4. Tercer commit si hace falta

El requisito es al menos 3 commits en total en el repositorio, con 2 de ellos dentro de los últimos 10 días. Si tu repositorio ya tenía un commit y haces los dos anteriores hoy, alcanzarás esos mínimos al conservarlos en la rama principal. Si no tenía historial suficiente, realiza una mejora real adicional en la documentación, por ejemplo adaptar el contexto al proyecto definitivo y explicar una restricción concreta de tu equipo.

No cambies fechas ni generes commits vacíos para simular trabajo.

## 5. Crear y fusionar el pull request

Crea un pull request cuya rama de origen sea `feature/practica-7` y cuyo destino sea la rama principal del repositorio. Usa este texto:

**Título:** Práctica 7: ADR de arquitectura de Repremerc

**Descripción:** Se agrega el ADR-001 con contexto, evaluación de monolito modular, microservicios y serverless, decisión propuesta, consecuencias y diagrama Mermaid. También se agrega el token de propiedad al README del repositorio.

Revisa los cambios y fusiona el PR. Cuando esté disponible, elige la opción de crear un merge commit para conservar los commits individuales; evitar el squash facilita mantener visible el historial requerido. No basta con cerrar el PR: debe figurar como fusionado (Merged).

## 6. Verificar y entregar

- La rama principal contiene `practica-7/adr-001-arquitectura.md`.
- El ADR tiene Contexto, las tres Opciones, Decisión, Consecuencias y un bloque Mermaid.
- El `README.md` de la raíz contiene exactamente `LEARN-CAP-43765146`.
- Existe un PR fusionado desde `feature/practica-7`.
- El repositorio tiene al menos 3 commits en total y 2 en los últimos 10 días.
- Pega en la plataforma la URL del repositorio, no la del ZIP ni la del archivo individual.

La nota inferior de la captura menciona entregables del proyecto final (C4, dos ADRs y modelo de datos JSON). Este paquete cubre el ADR de la práctica 7; no afirma completar esos entregables adicionales.
