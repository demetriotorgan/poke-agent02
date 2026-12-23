import app from "./app.js";

app.listen(3333, "127.0.0.1", () => {
    console.log("Servidor MCP HTTP em http://127.0.0.1:3333/mcp");
});