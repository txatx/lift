import legacy from "@vitejs/plugin-legacy";
import react from "@vitejs/plugin-react";
import jsconfigPaths from "vite-jsconfig-paths";
import { defineConfig } from "vite";
import dotenv from "dotenv";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const envFile = path.resolve(process.cwd(), `.env-${mode}`);
  const env = dotenv.config({ path: envFile }).parsed;

  const envVariables = Object.keys(env || {}).reduce((acc, key) => {
    if (key.startsWith("VITE_")) {
      acc[key] = env[key];
    }
    return acc;
  }, {});

  return {
    define: {
      "import.meta.env": JSON.stringify(envVariables)
    },
    plugins: [jsconfigPaths(), react(), legacy()],
    server: {
      open: true,
      port: 3000
    }
  };
});
