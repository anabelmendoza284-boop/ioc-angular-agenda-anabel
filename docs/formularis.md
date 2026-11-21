# Formularis de l'aplicació

## Formulari de cerca

Fitxer: `src/app/components/agenda-filter/agenda-filter.component.ts`

- Utilitza formularis reactius amb `FormGroup`.
- El terme de cerca és obligatori i ha de tenir com a mínim 3 caràcters.
- Inclou un validador asíncron per comprovar si la cerca té resultats.
- Desa l'historial de cerques a `localStorage` amb la clau `agenda-busquedas`.
- Evita repetir cerques consecutives i limita la mida de l'historial.
- Gestiona possibles errors de lectura i escriptura de `localStorage`.