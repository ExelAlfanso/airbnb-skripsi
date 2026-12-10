import { D1, providers, state, Website, Worker } from "@alchemy.run/cloudflare";
import { Stack } from "alchemy";
import { gen } from "effect/Effect";

export default Stack(
  "airbnb-skripsi-large-catalog",
  {
    providers: providers(),
    state: state(),
  },
  gen(function* () {
    const database = yield* D1.Database("CatalogDatabase", {
      migrations: "../../packages/db/migrations",
      importFiles: [
        "../../packages/db/seeds/catalog.sql",
        "../../packages/db/seeds/catalog-large-additions.sql",
      ],
      name: "airbnb-skripsi-catalog-10000",
      primaryLocationHint: "apac",
    });

    const api = yield* Worker("Api", {
      main: "./src/worker.ts",
      workersDev: true,
      compatibility: {
        date: "2026-08-12",
      },
      env: {
        DB: database,
      },
    });

    const prototypeA = yield* Website.Vite("PrototypeA", {
      rootDir: "../airbnb-vue-app",
      workersDev: true,
      env: {
        VITE_API_URL: api.url.as<string>(),
        VITE_CATALOG_36_API_URL: "https://airbnb-skripsi-api.alfanso.dev",
        VITE_CATALOG_SWITCH_ENABLED: "true",
      },
      assets: {
        htmlHandling: "auto-trailing-slash",
        notFoundHandling: "single-page-application",
      },
    });

    const prototypeB = yield* Website.Vite("PrototypeB", {
      rootDir: "../airbnb-svelte-app",
      workersDev: true,
      env: {
        VITE_API_URL: api.url.as<string>(),
        VITE_CATALOG_36_API_URL: "https://airbnb-skripsi-api.alfanso.dev",
        VITE_CATALOG_SWITCH_ENABLED: "true",
      },
      assets: {
        htmlHandling: "auto-trailing-slash",
        notFoundHandling: "single-page-application",
      },
    });

    return {
      apiUrl: api.url,
      databaseId: database.databaseId,
      databaseName: database.databaseName,
      prototypeA: prototypeA.url,
      prototypeB: prototypeB.url,
    };
  })
);
