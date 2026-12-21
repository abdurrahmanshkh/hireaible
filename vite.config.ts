import { defineConfig } from "vitest/config";
import { sveltekit } from "@sveltejs/kit/vite";
import staticSite from "@sveltejs/adapter-static";
import tailwind from "@tailwindcss/vite";
if (
  (process.env.PUBLIC_APP_ENV ?? "demo") !== "demo" ||
  process.env.DEMO_ENABLED === "false"
)
  throw Error("Demo artifact only");
export default defineConfig({
  plugins: process.env.VITEST
    ? []
    : [tailwind(), sveltekit({ adapter: staticSite() })],
  test: { include: ["tests/**/*.test.ts"] },
});
