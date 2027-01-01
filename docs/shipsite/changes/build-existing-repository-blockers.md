# Existing repository build blockers

## Scope

This artifact documents the repository as it exists. It does not change application source, copy, routes, behavior, deployment configuration, or the live target (`https://clothesswap.online`).

## Existing build commands

Frontend commands from `frontend/package.json`:

- Build: `npm run build --prefix frontend`
  - Runs `node scripts/build.mjs`.
- Static checks: `npm run check --prefix frontend`
  - Runs `node test/check-static.mjs`.
- Browser-state checks: `npm run test:browser --prefix frontend`
  - Runs `node test/browser-states.mjs`.

Backend commands from `backend/package.json`:

- Dry-run build: `npm run build --prefix backend`
  - Runs `wrangler deploy --dry-run --outdir dist-dryrun`.
- Tests: `npm test --prefix backend`
  - Runs `node --test test/`.
- Local development: `npm run dev --prefix backend`
  - Runs `wrangler dev --local --port 8787`.

The repository workflow `.github/workflows/shipsite-check.yml` installs dependencies with `npm ci --prefix frontend` and `npm ci --prefix backend`, then runs the frontend build/static checks and backend dry-run build/tests. The separate `Build check` job invokes `shipsite-link --ci-check --ci-check-source=checkout`; it does not deploy or write to the repository.

## Recorded repository-check results

The supplied check logs contain these completed results:

- `frontend/checks/static-check.log`: frontend build completed, then **110 passed, 0 failed**.
- `backend/checks/dry-run-build.log`: Wrangler dry-run completed successfully and exited from `--dry-run`.
- `backend/checks/api-check.log`: **41 passed, 0 failed**.

## Failing checks and sealed-source authorization

The requested seven failing repository-check names are **not present in the supplied output**. The available logs identify only successful frontend and backend checks and their aggregate pass counts; they do not contain the names of seven failing checks. Their names therefore cannot be reproduced from the provided evidence and are not inferred here.

The separate sealed-source build check failed while obtaining the source under check with **HTTP 401 Unauthorized**. This is an external build-check access/authorization failure between the ShipSite checker and the sealed-source service. It is not evidence of an unsupported source repair and has not been attributed to missing source changes.

## Change confirmation

Only this documentation artifact is added. No application source files, approved copy, URLs, canonical values, headings, links, routes, deployment configuration, Worker target, or production site content are changed.
