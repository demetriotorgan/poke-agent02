import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const cliente = new Client({
    name: "poke-agent-cliente-teste",
    version: "1.0.0",
});

const transporte = new StreamableHTTPClientTransport(
    new URL(process.env.MCP_URL ?? "http://127.0.0.1:3333/mcp"),
    {
        requestInit: {
            headers: {
                Authorization: `Bearer ${process.env.MCP_TOKEN}`,
            },
        },
    }
);

await cliente.connect(transporte);
console.log("Servidor:", cliente.getServerVersion());

const ferramentas = await cliente.listTools();
console.log("Ferramentas:", JSON.stringify(ferramentas, null, 2));

const resultado = await cliente.callTool({
    name: "get-pokemon-data",
    arguments: { name: "pikachu" },
});
console.log("pikachu:", JSON.stringify(resultado, null, 2));

const resultadoErro = await cliente.callTool({
    name: "get-pokemon-data",
    arguments: { name: "pikachuu" },
});
console.log("pikachuu:", JSON.stringify(resultadoErro, null, 2));

await cliente.close();