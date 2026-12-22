import express from "express";
import httpsRoutes from './routes/http.routes.js';

const app = express();
app.use(express.json());

app.get('/', (_req, res) => {
    res.status(200).json({
        sucesso: true,
        mensagem: 'API PokeAgent conectada'
    })
});

app.use('/', httpsRoutes);

app.listen(3333, "127.0.0.1", () => {
    console.log("Servidor MCP HTTP em http://127.0.0.1:3333/mcp");
});