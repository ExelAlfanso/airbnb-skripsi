# API deployment with Alchemy and Cloudflare

`apps/api` runs locally on Bun through `src/index.ts` and deploys to Cloudflare Workers through `src/worker.ts`. Both entrypoints reuse the same Elysia routes and the Drizzle schema in `packages/db`.

## 1. Install dependencies

From the repository root:

```bash
pnpm install
```

## 2. Verify the API locally

```bash
cd apps/api
bun run check
bun test
```

## 3. Sign in to Cloudflare

Alchemy stores credentials in its profile directory. Do not add Cloudflare credentials to project environment files.

```bash
bun alchemy login --configure
```

## 4. Review the infrastructure plan

Use a separate stage for each developer or environment:

```bash
bun run infra:plan --stage dev_yourname
```

The first Alchemy command for a Cloudflare account can request permission to bootstrap its shared remote state store. That bootstrap creates Cloudflare resources, so review and approve the prompt deliberately.

## 5. Deploy the Worker

After reviewing the plan:

```bash
bun run infra:deploy --stage dev_yourname
```

Alchemy provisions a D1 database for the stage, applies schema migrations from
`packages/db/migrations`, imports `packages/db/seeds/catalog.sql`, binds the
database to the Worker as `DB`, deploys Prototype A (Vue), Prototype B (Svelte),
and Prototype C (React), and prints their URLs.
Verify it with:

```bash
curl https://your-worker-url/health
```

## 6. Run cloud-backed development

```bash
bun run infra:dev --stage dev_yourname
```

## Optional large-catalog check

The large-catalog stack uses synthetic variants and is separate from the 36-property thesis database and regular deployment. Treat its results as extra technical or exploratory evidence, separate from the main UEQ study.

From `apps/api`, review and deploy it with:

```bash
bun run infra:large-catalog:plan
bun run infra:large-catalog:deploy
```

This uses the `ux_large_catalog` stage and prints separate API, Vue, and Svelte URLs. Remove only that stage with:

```bash
bun run infra:large-catalog:destroy
```

## 7. Remove a stage

This deletes resources managed by that stack stage:

```bash
bun run infra:destroy --stage dev_yourname
```

Local Bun development uses an in-memory SQLite database populated from the same
migrations and seed. R2 and a custom domain are not provisioned because the
current catalog references external image URLs; add R2 only when image files are
by this project.
