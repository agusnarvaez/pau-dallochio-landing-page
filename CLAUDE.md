# CLAUDE.md

Sitio público y catálogo de propiedades de **Paula Dallochio**, Martillera y Corredora Inmobiliaria
(pauladallochio.com.ar). Angular 22 estático (SPA, sin SSR). Las propiedades salen de TokkoBroker y las fichas propias
de Sanity.

## Comandos

```bash
npm install
npm run dev          # http://localhost:4589
npm run lint         # eslint
npm run test:ci      # karma + jasmine en ChromeHeadless (verificación desatendida)
npm run build        # dist/pau-dallochio-landing-page/browser (genera sitemap e indexa URLs nuevas)
npx playwright test  # e2e/flujos.spec.ts contra testing
```

`npm run test` abre watch mode: sólo para debug local a mano.

## Dónde está cada cosa

- `src/app/app.routes.ts`: rutas y los datos de SEO de cada una (`title`, `description`, `keywords`).
- `src/app/pages/`: una carpeta por pantalla (home, catálogo, ficha, cómo trabajamos, vender, contacto, 404).
- `src/app/sections/`: las secciones que arma cada página.
- `src/app/services/`: product (Tokko + Sanity), email, reviews, seo, maps-loader, pdf, filters, loader, toast, scroll.
- `src/environments/`: `environment.ts` (dev) y `environment.example.ts` como plantilla. `environment.prod.ts` está
  gitignorado y lo genera `scripts/generate-env.mjs` desde el `BUILD_ENV` del deploy.
- `src/assets/revision/`: herramienta de revisión (ver abajo).
- `e2e/flujos.spec.ts`: un test por flujo crítico de `bapps.yml`; el título del test es el flujo.

## Entornos y deploys

`bapps.yml` manda. Testing sale de cada push a `main` (`deploy-testing.yml`) y prod sólo del tag que arma
release-please (`release.yml` → `deploy-prod.yml`): nunca se deploya prod a mano desde un push.

- testing: https://pau-dallochio-testing.bapps.com.ar
- prod: https://pauladallochio.com.ar

En GitHub corren `ci.yml` (qa + security en cada PR, y security semanal) y `e2e.yml` (Playwright contra testing después
de cada deploy y los lunes). El resto de los checks los corre el hook de pre-push local.

## Herramienta de revisión

Para que Pau marque zonas de la página y las mande por mail con una captura (la misma de `map` y `sistemas-aida`).
Vive en `src/assets/revision/` y la carga `app.component.ts` sólo si `environment.review` es `true`.

Ese flag lo escribe `generate-env.mjs` con `REVIEW=1`, que pasa únicamente `deploy-testing.yml`: **en prod no se
carga**. Para probarla en local, poner `review: true` a mano en `src/environments/environment.ts` y volverlo a `false`
antes de commitear. Manda a mailing-api (`POST /mail/form`, `site: 'pauladallochio'`), igual que el formulario de
contacto.

## Reglas

- Verificación desatendida con `npm run test:ci`; watch mode sólo para debug explícito.
- La clave de Tokko nunca va al navegador (también da acceso a los contactos de la inmobiliaria). La usa sólo
  `scripts/generate-properties.mjs` en `postbuild`: baja las propiedades, publica `propiedades.json` con los campos que
  muestra el sitio y falla el build si la clave aparece en `dist/`. El front filtra y ordena ese JSON
  (`filterTokko`). Una propiedad nueva en Tokko aparece en el sitio con el próximo deploy.
- Las keys reales nunca en el repo: van en el `BUILD_ENV` del deploy. `environment.example.ts` se mantiene al día con
  cada campo nuevo (y `generate-env.mjs` tiene que escribirlo).
- `postbuild` manda las URLs nuevas del sitemap a la Indexing API de Google y actualiza `scripts/indexed-urls.json`:
  un build local también lo hace.
- Un flujo crítico nuevo en `bapps.yml` lleva su test en `e2e/flujos.spec.ts`.

<!-- dotclaude -->
## Harness: dotclaude

Este repo se trabaja con la config de Claude Code / Codex de [agusnarvaez/dotclaude](https://github.com/agusnarvaez/dotclaude)
(privado): reglas compartidas, headroom (compresión de contexto) y graphify (grafo de código).

- PC nueva: `gh repo clone agusnarvaez/dotclaude ~/.claude-sync && bash ~/.claude-sync/bin/bootstrap.sh`
- Verificar: `headroom doctor`. Las reglas globales viven en `~/.claude/rules/` (Codex: `~/.codex/AGENTS.md`).
