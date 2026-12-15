import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registrarGetPokemonData } from "./tools/get-pokemon-data.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const servidor = new McpServer({
    name:'poke-agent',
    version:'1.0.0'
});

registrarGetPokemonData(servidor);

const transporte = new StdioServerTransport();
await servidor.connect(transporte);