import js from "@eslint/js";
import nextPlugin from "@next/eslint-plugin-next";
import tsParser from "@typescript-eslint/parser";
import tsPlugin from "@typescript-eslint/eslint-plugin";

const browserGlobals = {
  AbortController: "readonly",
  Blob: "readonly",
  CanvasImageSource: "readonly",
  CanvasRenderingContext2D: "readonly",
  console: "readonly",
  createImageBitmap: "readonly",
  crypto: "readonly",
  DedicatedWorkerGlobalScope: "readonly",
  document: "readonly",
  DOMRect: "readonly",
  Event: "readonly",
  EventTarget: "readonly",
  fetch: "readonly",
  File: "readonly",
  globalThis: "readonly",
  HTMLAnchorElement: "readonly",
  HTMLButtonElement: "readonly",
  HTMLCanvasElement: "readonly",
  HTMLDetailsElement: "readonly",
  HTMLDivElement: "readonly",
  HTMLElement: "readonly",
  HTMLInputElement: "readonly",
  HTMLSelectElement: "readonly",
  HTMLSpanElement: "readonly",
  ImageBitmap: "readonly",
  ImageData: "readonly",
  KeyboardEvent: "readonly",
  localStorage: "readonly",
  MessageEvent: "readonly",
  navigator: "readonly",
  OffscreenCanvas: "readonly",
  OffscreenCanvasRenderingContext2D: "readonly",
  performance: "readonly",
  process: "readonly",
  requestAnimationFrame: "readonly",
  cancelAnimationFrame: "readonly",
  ResizeObserver: "readonly",
  self: "readonly",
  setTimeout: "readonly",
  clearTimeout: "readonly",
  Uint8Array: "readonly",
  Uint8ClampedArray: "readonly",
  URL: "readonly",
  Worker: "readonly",
  window: "readonly",
};

const config = [
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "next-env.d.ts",
      "public/gif.worker.js",
      "scripts/**",
      "coverage/**",
      "playwright-report/**",
      "test-results/**",
    ],
  },
  js.configs.recommended,
  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        ecmaFeatures: { jsx: true },
      },
      globals: browserGlobals,
    },
    plugins: {
      "@typescript-eslint": tsPlugin,
      "@next/next": nextPlugin,
    },
    rules: {
      ...tsPlugin.configs.recommended.rules,
      ...nextPlugin.configs.recommended.rules,
      "prefer-const": "error",
      "no-var": "error",
      "no-param-reassign": ["error", { props: false }],
      curly: ["error", "all"],
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/consistent-type-imports": "error",
      "@typescript-eslint/no-explicit-any": "error",
    },
  },
  {
    files: ["**/*.config.*", "workers/**/*.ts", "tests/**/*.ts", "tests/**/*.tsx"],
    rules: {
      "no-param-reassign": "off",
    },
  },
];

export default config;
