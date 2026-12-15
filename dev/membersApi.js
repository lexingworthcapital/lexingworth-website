// Runs api/members.js inside `npm run dev`, since Vite doesn't run Vercel
// functions itself. Settings come from .env.local.
import { loadEnv } from "vite";
import * as handlers from "../api/members.js";

export function membersApi() {
  return {
    name: "members-api",
    apply: "serve",
    configureServer(server) {
      const { mode, envDir, root } = server.config;
      Object.assign(process.env, loadEnv(mode, envDir || root, "MEMBERS_"));

      server.middlewares.use("/api/members", async (req, res, next) => {
        try {
          const handler = handlers[req.method];
          if (!handler) {
            res.statusCode = 405;
            return res.end();
          }
          const chunks = [];
          for await (const chunk of req) chunks.push(chunk);

          const response = await handler(
            new Request(`http://${req.headers.host}${req.originalUrl}`, {
              method: req.method,
              headers: { cookie: req.headers.cookie ?? "" },
              body: chunks.length ? Buffer.concat(chunks) : undefined,
            })
          );
          res.statusCode = response.status;
          response.headers.forEach((value, key) => res.setHeader(key, value));
          res.end(Buffer.from(await response.arrayBuffer()));
        } catch (error) {
          next(error);
        }
      });
    },
  };
}
