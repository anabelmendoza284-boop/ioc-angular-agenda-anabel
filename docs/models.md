# Models i adaptador

| Camp API | Normalització a l'adaptador | Camp del model intern |
|---|---|---|
| `id` | Es converteix amb `Number()` | `id` |
| `nombre` | `trim()`; si queda buit, s'usa `Sin nombre` | `nombre` |
| `descripcion` | `trim()`; si queda buit, s'usa `Sin descripción` | `descripcion` |
| `categoria` | `trim()`, minúscules i inicial en majúscula; valor per defecte `Sin categoría` | `categoria` |
| `fecha` | Es converteix a `Date`; si no és vàlida, s'usa una data per defecte | `fecha` |
| `prioridad` | Es converteix amb `Number()` i es comprova amb `Number.isFinite()`; valor per defecte `0` | `prioridad` |
| `destacado` | Si falta, s'assigna `false` | `destacado` |