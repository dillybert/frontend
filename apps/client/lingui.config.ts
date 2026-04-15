// lingui.config.ts
import { defineConfig } from "@lingui/cli"

export default defineConfig({
  locales: ["ru", "kk"],
  sourceLocale: "ru",
  catalogs: [
    {
      path: "<rootDir>/src/locales/{locale}/messages",
      include: ["src"],
    },
  ],
  format: "po",
  compileNamespace: "es",
})
