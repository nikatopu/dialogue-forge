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
    // Claude Code worktrees: other checkouts of this repo, with their own builds.
    ".claude/**",
    // The npm package's build output.
    "packages/*/dist/**",
  ]),
  {
    // The npm package isn't a Next.js app: it renders plain <img> for portraits.
    files: ["packages/**"],
    rules: { "@next/next/no-img-element": "off" },
  },
]);

export default eslintConfig;
