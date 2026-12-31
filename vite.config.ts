import react from "@vitejs/plugin-react";
import { readFileSync } from "fs";
import path from "path";
import { defineConfig } from "vite";
import { visualizer } from "rollup-plugin-visualizer";
import { defineConfig as defineVitestConfig } from "vitest/config";

// Read version from package.json
interface PackageJson {
  version: string;
  name: string;
  [key: string]: unknown;
}

const packageJson: PackageJson = JSON.parse(
  readFileSync(path.resolve("./package.json"), "utf8")
);

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    // Enable React features
    react(),
    // Bundle size visualization (only in production builds)
    ...(mode === 'production' ? [visualizer({
      filename: "./build/stats.html",
      open: false,
      gzipSize: true,
      brotliSize: true,
      template: 'treemap',
      projectRoot: process.cwd(),
    })] : []),
  ],
  publicDir: "public",
  server: {
    port: 5173,
    open: true,
    headers: {
      // Security Headers for development
      "Content-Security-Policy": "default-src 'self'; script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self' https://cloudflareinsights.com; font-src 'self' data: https://fonts.gstatic.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests;",
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "DENY",
      // COOP/COEP are HTTP-header-only policies: browsers ignore the
      // <meta http-equiv> forms, so headers are the only effective delivery
      // (dev/preview here; CloudFront response headers in production).
      "Cross-Origin-Opener-Policy": "same-origin",
      "Cross-Origin-Embedder-Policy": "require-corp",
      "Referrer-Policy": "strict-origin-when-cross-origin",
    },
  },
  // Make APP_VERSION available globally
  define: {
    APP_VERSION: JSON.stringify(packageJson.version),
  },
  resolve: {
    tsconfigPaths: true,
  },
  base: "./",
  build: {
    outDir: "build",
    sourcemap: true,
    commonjsOptions: {
      include: [/node_modules/],
    },
    // Set target for rollup
    target: "es2025",
    // Remove terser configuration for now - use oxc minification
    minify: "oxc",
    // Add chunk size reporting
    reportCompressedSize: true,
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // Create separate chunks for better code splitting. Match exact
          // package names / path segments instead of substrings: a bare
          // includes("react") also catches unrelated packages, and
          // "\/widgets\/.../" breaks on Windows path separators.
          const normalizedId = id.replace(/\\/g, "/");

          const nodeModulesMatch = /\/node_modules\/((?:@[^/]+\/)?[^/]+)\//.exec(
            normalizedId
          );
          if (nodeModulesMatch) {
            const pkg = nodeModulesMatch[1];
            // React, React DOM, scheduler and the error boundary share a chunk
            if (
              pkg === "react" ||
              pkg === "react-dom" ||
              pkg === "scheduler" ||
              pkg === "react-error-boundary"
            ) {
              return "react-vendor";
            }
            // Chart.js in separate chunk for lazy loading
            // @kurkle/color is a required Chart.js dependency for color handling
            if (pkg === "chart.js" || pkg === "@kurkle/color") {
              return "chart";
            }
            // Other vendor dependencies
            return "vendor";
          }

          // Group widgets by category for better chunking efficiency
          const segments = normalizedId.split("/");
          const widgetsIndex = segments.indexOf("widgets");
          if (widgetsIndex >= 0) {
            const category = segments[widgetsIndex + 1];
            const fileName = segments[segments.length - 1] ?? "";
            switch (category) {
              case "assessmentcenter":
                // SecurityLevelWidget stays in the entry chunk (above the fold)
                return fileName.includes("SecurityLevelWidget")
                  ? undefined
                  : "widgets-assessment";
              case "businessvalue":
                return "widgets-business";
              case "impactanalysis":
                return "widgets-impact";
              case "implementationguide":
                // Chart.js widgets separate from other implementation widgets
                return fileName.includes("SecurityVisualizationWidget")
                  ? "widgets-visualization"
                  : "widgets-implementation";
            }
          }
          return undefined;
        },
      },
      external: (id) => id.includes(".test.") || id.includes("__mocks__"),
    },
  },
  // Use defineConfig for test configuration from vitest/config to properly type the test property
  ...defineVitestConfig({
    test: {
      globals: true,
      environment: "jsdom",
      setupFiles: ["./src/tests/vitest-setup.ts", "./src/tests/setup-tests.ts"],
      include: ["src/**/*.test.{ts,tsx}"],
      coverage: {
        provider: "v8",
        reporter: ["text", "json", "html", "lcov"],
        reportsDirectory: "./build/coverage",
        exclude: [
          "node_modules/**/*",
          "**/node_modules/**/*",
          "node_module",
          "**/@kurkle/color/**",
          "**/chart.js/**",
          "**/react/**",
          "**/react-dom/**",
          "**/scheduler/**",
          "**/*jsx-runtime*",
          "dist/",
          "cypress/**",
          "scripts/",
          "docs/",
          "**/*.d.ts",
          "**/*.config.{js,ts}",
          "**/.eslintrc.js",
          "**/vite.config.ts",
          "**/*.cy.{js,jsx,ts,tsx}",
          "src/tests/",
          "**/*.stories.{js,jsx,ts,tsx}",
          "src/index.tsx",
          ".dependency-cruiser.cjs",
        ],
        // ISMS Secure Development Policy requirements (v1.0 release)
        thresholds: {
          statements: 80,
          branches: 75,
          functions: 80,
          lines: 80,
        },
      },
      reporters: [
        [
          "verbose",
          {
            showSummary: true,
            showSuccesses: true,
            showSkipped: true,
            showFailed: true,
            renderSuccesses: true,
          },
        ],
        ["html", { outputDir: "./build/test-results" }],
      ],
      // Configure types to ensure testing library matchers are recognized
      typecheck: {
        include: ["**/*.{test,spec}.{ts,tsx}"],
        tsconfig: "./tsconfig.json",
      },
    },
  }),
}));
