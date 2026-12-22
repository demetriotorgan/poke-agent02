import type { Request, Response } from "express";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registrarGetPokemonData } from "../tools/get-pokemon-data.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";

function criarServidorMcp(): McpServer {
    const servidor = new McpServer({
        name: "poke-agent",
        version: "1.0.0",
    });
    registrarGetPokemonData(servidor);
    return servidor;
}

export async function iniciarServidorMCP(req: Request, res: Response): Promise<void> {
    const servidor = criarServidorMcp();
    const transporte = new StreamableHTTPServerTransport({
        sessionIdGenerator: undefined,
    });

    res.on("close",()=>{
        transporte.close();
        servidor.close();
    });

    await servidor.connect(transporte);
    await transporte.handleRequest(req,res,req.body);
}