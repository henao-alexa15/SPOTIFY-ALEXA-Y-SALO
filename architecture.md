# Arquitectura de la Aplicación Web Similar a Spotify

## Diagrama de Arquitectura

```mermaid
graph TD;
    A[Usuario] --> B[Frontend];
    B --> C[Backend];
    C --> D[MongoDB];
    C --> E[Servicios Externos];
    E --> F[API de Streaming];
    E --> G[API de Recomendaciones];
    E --> H[API de Autenticación];
```

## Descripción de Componentes

1. **Usuario**: Interactúa con la aplicación a través del frontend.
2. **Frontend**: Interfaz de usuario desarrollada con HTML, CSS y JavaScript.
3. **Backend**: Servidor desarrollado con Node.js y Express.js.
4. **MongoDB**: Base de datos NoSQL para almacenar datos de usuarios, canciones, listas de reproducción, etc.
5. **Servicios Externos**: APIs externas para funcionalidades adicionales como streaming de música, recomendaciones y autenticación.

## Interacción entre Componentes

- **Usuario** interactúa con el **Frontend**.
- El **Frontend** envía solicitudes al **Backend**.
- El **Backend** interactúa con **MongoDB** para almacenar y recuperar datos.
- El **Backend** también interactúa con **Servicios Externos** para funcionalidades adicionales.