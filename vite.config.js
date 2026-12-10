import { Buffer } from "node:buffer";
import process from "node:process";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

/**
 * Local Development API Plugin
 * Emulates Vercel Serverless Functions during `vite` dev and preview mode.
 * Dispatches `/api/send-telegram` and `/api/send-email` to the respective handlers.
 */
function apiDevPlugin() {
  const handleApi = async (req, res, next) => {
    const url = req.url || "";
    if (
      url.startsWith("/api/send-telegram") ||
      url.startsWith("/api/send-email")
    ) {
      // Ensure environment variables from .env are fresh in process.env
      const env = loadEnv(process.env.NODE_ENV || "development", process.cwd(), "");
      Object.assign(process.env, env);

      res.setHeader("Access-Control-Allow-Origin", "*");
      res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
      res.setHeader("Access-Control-Allow-Headers", "Content-Type");

      if (req.method === "OPTIONS") {
        res.statusCode = 200;
        res.end();
        return;
      }

      // Polyfill Vercel response helper methods
      res.status = (code) => {
        res.statusCode = code;
        return res;
      };
      res.json = (data) => {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(data));
        return res;
      };

      // Read and parse request body if not already parsed
      if (!req.body) {
        const chunks = [];
        for await (const chunk of req) {
          chunks.push(chunk);
        }
        const rawBody = Buffer.concat(chunks).toString("utf-8");
        try {
          req.body = rawBody ? JSON.parse(rawBody) : {};
        } catch {
          req.body = {};
        }
      }

      try {
        if (url.startsWith("/api/send-telegram")) {
          const { default: handler } = await import("./api/send-telegram.js");
          await handler(req, res);
        } else if (url.startsWith("/api/send-email")) {
          const { default: handler } = await import("./api/send-email.js");
          await handler(req, res);
        }
      } catch (err) {
        console.error("[API Dev Server Error]:", err);
        res.statusCode = 500;
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
      return;
    }

    next();
  };

  return {
    name: "api-dev-server",
    configureServer(server) {
      server.middlewares.use(handleApi);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handleApi);
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  Object.assign(process.env, env);

  return {
    plugins: [react(), apiDevPlugin()],

    server: {
      host: "0.0.0.0",
      allowedHosts: [".trycloudflare.com"],
    },
  };
});
