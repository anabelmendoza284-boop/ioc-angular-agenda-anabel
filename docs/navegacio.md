# Navegación y arquitectura

## Mapa de carpetas

- `src/app/pages/`: páginas de agenda, detalle, inicio de sesión y zona privada.
- `src/app/components/`: componentes reutilizables para filtros, lista, tarjetas y categorías.
- `src/app/services/`: servicios de agenda y autenticación, y configuración de la API.
- `src/app/models/`: modelos y adaptadores de datos.
- `src/app/guards/`: guard de acceso a la ruta privada.
- `src/app/app.routes.ts`: definición de las rutas.
- `src/app/app.config.ts`: configuración de Angular y preloading.
- `src/app/data/`: datos de ejemplo de la agenda (`agenda-mock.ts`).

## Decisiones de navegación

La página de agenda se carga de forma diferida con `loadComponent`. El router usa `PreloadAllModules` para precargar rutas diferidas. La ruta `/privado` está protegida con `authGuard`.