import express from "express";
import httpRoutes from "./routes/http.routes.js";
import { autenticarMcp } from "./middlewares/autenticacao.js";

const app = express();
app.use(express.json());

app.get("/", (_req, res) => {
    res.status(200).json({
        sucesso: true,
        mensagem: "API PokeAgent conectada",
    });
});

app.use("/mcp", autenticarMcp);
app.use("/", httpRoutes);
app.use("/api", httpRoutes);

export default app;