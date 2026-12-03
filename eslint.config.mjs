import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Images are pre-optimised (WebP, JPEG q78, max 1600 px) and sized by the design's CSS, which
      // next/image's width/height attributes would fight. Swap to <Image> per image if you want variants.
      "@next/next/no-img-element": "off",
      // Copy is written with real apostrophes; React renders them correctly.
      "react/no-unescaped-entities": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Design source and its Node test scripts (not part of the app).
    "design/**",
  ]),
]);

export default eslintConfig;
