import type { IncomingMessage, ServerResponse } from "node:http";
import type { Plugin } from "vite";
import { loadEnv } from "vite";
import { CONTACT_LIMITS } from "../src/lib/contact-schema";
import { handleContactRequest } from "./contact-handler";
import type { ServerContactEnv } from "./email-adapter";

function readNodeRequestBody(req: IncomingMessage, maxBytes: number): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;

    req.on("data", (chunk: Buffer) => {
      totalBytes += chunk.byteLength;
      if (totalBytes > maxBytes + 1024) {
        req.destroy();
        reject(new Error("PAYLOAD_EXCEEDED"));
        return;
      }
      chunks.push(chunk);
    });

    req.on("end", () => {
      resolve(Buffer.concat(chunks).toString("utf8"));
    });

    req.on("error", reject);
  });
}

function getServerContactEnv(mode: string, cwd: string): ServerContactEnv {
  // Load non-VITE server-only env vars for local dev without exposing them to client bundles.
  const fileEnv = loadEnv(mode, cwd, "");
  return {
    RESEND_API_KEY: process.env.RESEND_API_KEY ?? fileEnv.RESEND_API_KEY,
    CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL ?? fileEnv.CONTACT_FROM_EMAIL,
    CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL ?? fileEnv.CONTACT_TO_EMAIL,
    TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY ?? fileEnv.TURNSTILE_SECRET_KEY,
  };
}

/**
 * Vite dev-server middleware mounting POST /api/contact locally using the exact same
 * portable Web Standards contact handler that deploys to serverless/Node hosts.
 */
export function contactApiPlugin(): Plugin {
  let serverEnv: ServerContactEnv = {};

  return {
    name: "portfolio-contact-api",
    configResolved(config) {
      serverEnv = getServerContactEnv(config.mode, config.root);
    },
    configureServer(server) {
      server.middlewares.use("/api/contact", async (req: IncomingMessage, res: ServerResponse) => {
        try {
          const method = (req.method ?? "GET").toUpperCase();
          const headers = new Headers();
          for (const [key, value] of Object.entries(req.headers)) {
            if (typeof value === "string") {
              headers.set(key, value);
            } else if (Array.isArray(value)) {
              headers.set(key, value.join(", "));
            }
          }

          let body: string | undefined;
          if (method !== "GET" && method !== "HEAD") {
            body = await readNodeRequestBody(req, CONTACT_LIMITS.maxPayloadBytes);
          }

          const webRequest = new Request("http://127.0.0.1/api/contact", {
            method,
            headers,
            body,
          });

          const webResponse = await handleContactRequest(webRequest, {
            env: serverEnv,
            clientIp: req.socket.remoteAddress ?? "127.0.0.1",
          });

          res.statusCode = webResponse.status;
          webResponse.headers.forEach((headerValue, headerKey) => {
            res.setHeader(headerKey, headerValue);
          });
          res.end(await webResponse.text());
        } catch (error) {
          const isTooLarge = error instanceof Error && error.message === "PAYLOAD_EXCEEDED";
          res.statusCode = isTooLarge ? 413 : 500;
          res.setHeader("Content-Type", "application/json; charset=utf-8");
          res.end(
            JSON.stringify({
              ok: false,
              code: isTooLarge ? "PAYLOAD_TOO_LARGE" : "EMAIL_PROVIDER_ERROR",
              message: isTooLarge
                ? "Request body exceeds the maximum allowed payload size."
                : "Unexpected server error while processing contact inquiry.",
            }),
          );
        }
      });
    },
  };
}
