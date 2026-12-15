import * as z from 'zod/v4';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { buscarPokemonAPI } from '../adapters/pokeapi.adapter.js';

export function registrarGetPokemonData(servidor: McpServer): void {
    servidor.registerTool(
        "get-pokemon-data",
        {
            description:
                "Consulta dados básicos de um Pokémon pelo nome: altura, peso e tipos. Use para perguntas sobre esses dados.",
            inputSchema: {
                name: z.string().min(1).describe("Nome do Pokémon, ex.: pikachu"),
            },
        },
        async ({ name }) => {
            try {
                const dto = await buscarPokemonAPI(name);
                return {
                    content: [
                        { type: "text", text: JSON.stringify(dto) },
                    ],
                };
            } catch (erro) {
                const mensagem =
                    erro instanceof Error ? erro.message : String(erro);
                return {
                    content: [
                        { type: "text", text: mensagem },
                    ],
                    isError: true,
                };
            }
        }
    );
};