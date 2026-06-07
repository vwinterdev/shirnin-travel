import { serve } from "@hono/node-server";
import { Hono } from "hono";

const app = new Hono();
app.get("/", (c) => c.text("Hello Node.js!"));

app.get("/travels", (c) => {
  return c.json({
    message: "ok",
    data: [{ alias: "2" }, { alias: "3" }, { alias: "4" }],
  });
});

serve({
  fetch: app.fetch,
  port: 8000,
});
