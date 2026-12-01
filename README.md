# Mi Jacarandá · Actividad 0 resuelta (prop drilling)

Solución de referencia de la actividad 0: fases 1, 2 y 3, más la ampliación del Footer.
Todo el estado vive en `App` y baja por props, a propósito: es el punto de partida
para refactorizar con Context en la sesión siguiente.

## Arrancar

```bash
npm install
npm run dev
```

## Dónde mirar

- `src/App.jsx`: todo el estado (sesión y avisos).
- Intermediarios puros (solo reenvían props): `Layout`, `Header`, `Toolbar`, `Body`, `Dashboard`.
- Reenvían parte de lo que reciben: `MainContent`, `NoticeList`, `Sidebar`.
- Experimento de la fase 4: en `Body.jsx`, quita `user={user}` de `<Sidebar />`.
