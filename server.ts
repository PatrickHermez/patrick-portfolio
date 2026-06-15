import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dns from "dns";

// Set default DNS resolution to ipv4first to avoid lookups failing inside container
dns.setDefaultResultOrder("ipv4first");

const app = express();
const PORT = 3000;

app.use(express.json());

// REST Api endpoints
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString()
  });
});

// Vite middleware setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Hermez Suite Server] Running on http://localhost:${PORT}`);
    console.log(`[Hermez Suite Server] Dev Server HMR state: ${process.env.DISABLE_HMR !== "true" ? "enabled" : "disabled"}`);
  });
}

startServer();
