Analizá los cambios no commiteados del repositorio y agrupalos en commits lógicos.

## Pasos

1. Ejecutá `git status --short` y `git diff --stat HEAD` para ver qué cambió.
2. Clasificá cada archivo en uno de estos grupos según su naturaleza:
   - `chore` — dependencias, config, tooling (package.json, vite.config, tsconfig, etc.)
   - `feat` — funcionalidad nueva (componentes, hooks, utils, contextos, rutas)
   - `refactor` — cambios de estructura o naming sin comportamiento nuevo
   - `fix` — corrección de bugs
   - `style` — cambios puramente visuales (SCSS, clases CSS) sin lógica
   - `docs` — documentación (CLAUDE.md, README, comentarios)
   - `test` — archivos `.test.tsx` / `.test.ts`

3. Presentale al usuario los grupos propuestos con su commit message antes de hacer nada. Formato:

   **Commit 1** — `tipo: descripción concisa`
   - `ruta/al/archivo.tsx`
   - `ruta/al/archivo.scss`

   **Commit 2** — `tipo: descripción concisa`
   - ...

4. Esperá confirmación explícita del usuario antes de ejecutar cualquier commit.

5. Una vez confirmado, ejecutá los commits en orden usando `git add <archivos>` + `git commit -m "mensaje"` para cada grupo. Nunca uses `git add .` ni `git add -A`.

## Reglas

- Un commit por responsabilidad. No mezcles feat con chore ni style con refactor.
- Si un archivo SCSS acompaña a su componente (mismo nombre), van en el mismo commit.
- Si hay cambios en `package.json` + `package-lock.json`, siempre van juntos en un único commit `chore`.
- Los archivos de i18n (`src/i18n/**`) van con el componente al que pertenecen.
- No agregues "Co-Authored-By" ni ninguna línea extra al mensaje del commit.
- No hagas push salvo que el usuario lo pida explícitamente.
