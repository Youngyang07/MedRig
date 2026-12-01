import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // The GitHub Pages site merged in from the other history. It is
    // hand-written browser JS and CommonJS build scripts, not part of the
    // Next app, so the app's TypeScript rules do not apply to it.
    "atlas/**",
    // The site's own Node test suite, CommonJS by design. Scoped to .cjs so
    // any future TypeScript tests in tests/ are still linted.
    "tests/**/*.cjs",
  ]),
]);

export default eslintConfig;
