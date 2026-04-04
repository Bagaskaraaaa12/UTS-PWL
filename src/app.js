import { Hono } from "hono";
import router from "./routes/web.js";
import { serveStatic } from "hono/bun";

const app = new Hono();

// static file
app.use("/css/*", serveStatic({ root: "./src/public" }));

// middleware current path
app.use("*", async (c, next) => {
  c.set("currentPath", c.req.path);
  await next();
});

// routes
app.route("/", router);

export default {
  port: 3000,
  fetch: app.fetch,
};