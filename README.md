# Nom de l'aplicació

Agenda Personal

## Autor/a

Anabel Mendoza Gonzales

## Descripció

Aplicació d'agenda personal per consultar tasques, cercar-les per text i categoria, i seleccionar una tasca per veure'n el detall.

## Versions utilitzades

- Node.js 24.21.0 (branca 24.x LTS)
- npm 11.19.0
- Angular 22.2.0
- Angular CLI 22.2.0
- TypeScript 6.0.x
- Git 2.x
- Visual Studio Code

## Com crear i executar el projecte

Des de la carpeta arrel del projecte:

```bash
npm install
npx ng serve
```

Obre `http://localhost:4200/`. El servidor de desenvolupament actualitza l'aplicació automàticament en desar els canvis (hot reload).

Per compilar el projecte i executar les proves:

```bash
npx ng build
npx ng test
```

## Estat de l'EAC1

EAC1 aprovat. Aquest projecte parteix de la base creada a l'EAC1. El treball de l'EAC2 es fa a la branca `ra2-components`.

## Enllaç del repositori

https://github.com/anabelmendoza284-boop/ioc-angular-agenda-anabel

## Branca de treball

`ra2-components`

## Components creats

- `AppComponent`: aplica els filtres i mostra els resultats, el comptador i el detall de la tasca seleccionada.
- `AgendaFilterComponent`: permet cercar per text i categoria, aplicar els filtres i restablir-los.
- `AgendaListComponent`: mostra la llista de tasques.
- `AgendaCardComponent`: mostra el resum d'una tasca i permet seleccionar-la.
- `CategoryBadgeComponent`: mostra la categoria de la tasca com una etiqueta.


## EAC3: integració amb serveis i formularis

### Versions i comandes

- Angular: 22.2.0
- json-server: 0.17.4
- Instal·lació: `npm install`
- API: `npm run api`
- Aplicació Angular: `ng serve`

### Branca de treball

- `ra3-serveis`

### API

- Fitxer de dades: `db.json`
- URL: `http://localhost:3000/agenda`

### Serveis

- `AgendaService`: `src/app/services/agenda.service.ts`
- Centralització de la URL: `src/app/services/api.config.ts`
- Documentació: [Serveis](docs/serveis.md)

### Models i adaptadors

- Documentació: [Models i adaptadors](docs/models.md)

### Formularis

- Formulari reactiu de cerca: `src/app/components/agenda-filter/agenda-filter.component.ts`
- Documentació: [Formularis](docs/formularis.md)

## EAC4: navegación, arquitectura y rendimiento

### Comandos

- Instalar dependencias: `npm install`
- Ejecutar la API: `npm run api`
- Ejecutar Angular: `ng serve`
- Compilar para producción: `ng build`

### Rama y rutas

- Rama de trabajo: `ra4-navegacio`
- `/agenda`: catálogo y búsqueda; carga lazy con `loadComponent`.
- `/agenda/:id`: detalle de una tarea.
- `/login`: inicio de sesión.
- `/privado`: ruta protegida con `authGuard`.
- `**`: redirige a `/agenda`.

La zona privada se prueba con el usuario `alumna` y la contraseña `agenda123`. Si se intenta acceder sin iniciar sesión, `returnUrl` permite volver a la ruta solicitada después de entrar.

### Decisiones de rendimiento

- `AgendaListComponent` y `AgendaCardComponent` usan `ChangeDetectionStrategy.OnPush`.
- `AgendaListComponent` virtualiza las tareas con Angular CDK, `cdk-virtual-scroll-viewport` y `*cdkVirtualFor`.
- La lista se difiere con `@defer (on viewport)` hasta acercarse a la pantalla.
- El router usa `PreloadAllModules`, configurado en `src/app/app.config.ts`.