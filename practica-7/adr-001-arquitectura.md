# ADR-001: Arquitectura de Repremerc

- Fecha: 2026-11-30
- Estado: Propuesta para la práctica
- Proyecto: Repremerc, sistema de seguimiento de demandas de un bufete

## Contexto

Repremerc necesita centralizar la información de las entidades representadas, los demandados y las demandas mercantiles. Cada demanda debe registrar el juzgado, el juez, el colaborador responsable, su estado y el historial de actuaciones, como escritos, exhortos y embargos. También se necesitan usuarios con permisos según su rol.

El proyecto se desarrolla en un entorno académico, con un equipo reducido y tiempo limitado. Se busca una solución que permita aplicar Clean Code, SOLID, pruebas unitarias y separación de responsabilidades sin introducir una infraestructura difícil de administrar. Se contempla Vue para la interfaz y Supabase para PostgreSQL y autenticación. La elección del backend y la organización de la lógica de negocio se documentan en este ADR como propuesta.

Los criterios de decisión son la facilidad de desarrollo, el mantenimiento, la consistencia de los datos, la seguridad y la posibilidad de crecer. Para esta etapa se asume una carga moderada y no se requiere desplegar o escalar cada módulo de manera independiente.

## Opciones

### 1. Monolito modular

Un backend en Node.js con Express y TypeScript, desplegado como una sola aplicación, con módulos de clientes, demandas, actuaciones y acceso. Cada módulo separa dominio, casos de uso e infraestructura. Vue consume su API y Supabase proporciona autenticación y PostgreSQL.

**Ventajas:** facilita las pruebas, el despliegue y las operaciones que necesitan una transacción. Permite mantener límites claros entre módulos con menor complejidad operativa.

**Desventajas:** se despliega y escala el backend completo. Sin disciplina, los módulos pueden terminar dependiendo de detalles internos de otros módulos.

### 2. Microservicios

Separar clientes, demandas, actuaciones y acceso en servicios con despliegues independientes y contratos de comunicación explícitos.

**Ventajas:** permite escalar y publicar servicios por separado y asignar su desarrollo a equipos diferentes.

**Desventajas:** exige gestionar comunicación de red, autenticación entre servicios, observabilidad y fallos parciales. Las operaciones que afectan varios servicios requieren coordinar la consistencia de datos. Para un equipo pequeño, este trabajo aumenta el esfuerzo sin un beneficio inmediato suficiente.

### 3. Serverless

Implementar los casos de uso mediante funciones administradas que se ejecuten bajo demanda, manteniendo Vue como interfaz y Supabase como proveedor de datos y autenticación.

**Ventajas:** reduce la administración directa de servidores y permite ejecutar funciones según los eventos o solicitudes recibidos.

**Desventajas:** impone límites de ejecución y condiciones específicas del proveedor. Una distribución excesiva en funciones puede dificultar el seguimiento de una operación, las pruebas integradas y la reutilización de lógica. Los costos dependen del uso y del servicio contratado.

Aunque serverless describe principalmente un modelo de ejecución y puede combinarse con otras arquitecturas, aquí se evalúa como alternativa de un backend compuesto por funciones administradas.

## Decisión

Se propone adoptar un **monolito modular** para el backend de Repremerc, utilizando **Node.js, Express y TypeScript**, con **Vue** en el frontend y **Supabase** para autenticación y PostgreSQL.

Esta opción se ajusta al tamaño del equipo y al alcance inicial. Mantiene la lógica de negocio organizada, permite probar los casos de uso y evita tener que coordinar varios servicios desde el inicio. Supabase es un servicio externo administrado; la denominación monolito modular se refiere al backend de negocio, no a que todos los componentes se ejecuten en un único proceso.

Se aplicarán estas reglas:

1. Los controladores reciben solicitudes y delegan en casos de uso; no contienen reglas de negocio.
2. El dominio no depende de Express ni del SDK de Supabase. Los casos de uso utilizan interfaces de repositorio y la infraestructura implementa esas interfaces.
3. Los módulos se comunican mediante contratos definidos y no modifican directamente las tablas de otros módulos.
4. El backend verifica el token de autenticación y los permisos en cada operación protegida. Ocultar botones en Vue no sustituye esta autorización.
5. Las credenciales privilegiadas permanecen en el servidor. Si se expone acceso de datos al cliente, se deberán definir y verificar políticas RLS adecuadas.
6. La creación de una actuación y la actualización relacionada del estado de la demanda se ejecutan en una transacción de PostgreSQL para evitar registros incompletos.

## Diagrama Mermaid

```mermaid
flowchart TD
    U["Colaborador del bufete"] --> V["Frontend Vue"]
    V -->|Inicio de sesión| A["Supabase Auth"]
    V -->|HTTPS y token| API["API: validación y autorización"]

    subgraph B["Backend Node.js: monolito modular"]
        API --> C["Clientes"]
        API --> D["Demandas"]
        API --> T["Actuaciones"]
        API --> R["Roles y permisos"]
        T -->|Contrato de casos de uso| D
        C --> I["Adaptadores de persistencia"]
        D --> I
        T --> I
        R --> I
    end

    API -.->|Verificación de identidad| A
    I --> DB["PostgreSQL en Supabase"]
```

El backend se despliega como una unidad. Los módulos representan responsabilidades internas y los adaptadores implementan los contratos de persistencia. El diagrama muestra la estructura propuesta; no representa servicios ya implementados.

## Consecuencias

### Positivas

- Un único backend simplifica el desarrollo, el despliegue y la investigación de errores.
- Los límites entre módulos facilitan el mantenimiento y la aplicación de responsabilidad única e inversión de dependencias.
- Los casos de uso pueden probarse con repositorios simulados sin depender de la conexión a Supabase.
- PostgreSQL permite mantener consistencia en operaciones relacionadas mediante transacciones.
- Los módulos definidos ofrecen una base para evaluar una separación futura si aparece una necesidad real.

### Negativas y riesgos

- Una falla del proceso del backend puede afectar todos sus módulos.
- No se puede escalar un módulo de manera independiente sin cambiar la arquitectura.
- Los cambios requieren desplegar nuevamente el backend completo.
- Existe dependencia de la disponibilidad de Supabase para los servicios utilizados.
- Los límites internos pueden degradarse si se introducen consultas cruzadas o reglas de negocio en controladores.

### Mitigaciones y validación

- Revisar los cambios mediante pull requests y comprobar que respetan los límites de cada módulo.
- Incluir pruebas unitarias de casos de uso, pruebas de integración de persistencia y pruebas de autorización para operaciones protegidas.
- Verificar que un error en la actualización del estado también revierta la actuación asociada cuando ambas formen una sola operación.
- Registrar errores sin exponer información confidencial y definir procedimientos de respaldo y recuperación.
- Revisar esta decisión cuando existan necesidades medibles de escalado independiente, equipos separados por módulo o despliegues que se bloqueen entre sí. Una migración a microservicios requerirá un nuevo ADR.
