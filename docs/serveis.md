# Serveis de l'aplicació

## AgendaService

Fitxer: `src/app/services/agenda.service.ts`

- Obté les tasques de l'API amb peticions GET a `http://localhost:3000/agenda`.
- Crea tasques amb peticions POST.
- Adapta les dades de l'API al model intern `AgendaItem`.
- Gestiona l'estat de càrrega amb `cargando$` i els errors amb `error$`.
- Permet tornar a carregar les tasques amb `reintentar()`.
- Gestiona les cerques amb `switchMap` per utilitzar la petició més recent.
- Comprova si una cerca té resultats amb `comprobarTermino()`.