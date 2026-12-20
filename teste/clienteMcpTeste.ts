import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const cliente = new Client({
    name: "poke-agent-cliente-teste",
    version: "1.0.0"
});

const transporte = new StdioClientTransport({
    command: "node",
    args: ["dist/index.js"]
});

//Passo 1: Cliente conecntando ao servidor MCP
await cliente.connect((transporte));

const servidor = cliente.getServerVersion();
console.log("Conectado ao servidor: ", servidor);

//Passo 2: Listando ferramentas - Tool list
const { tools } = await cliente.listTools();
console.log("Ferramentas anunciadas");
console.log(JSON.stringify(tools, null, 2));

//Passo 3: faznedo - Toll call
const resultado = await cliente.callTool({
    name: "get-pokemon-data",
    arguments: { name: "pikachu" },
});
console.log("Resultado da chamada: ");
console.log(JSON.stringify(resultado, null, 2));

//Caminho do erro A1
const resultadoErro = await cliente.callTool({
    name: 'get-pokemon-data',
    arguments: { name: 'pikachuu' }
});
console.log('Resultado da chamada de erro: ');
console.log(JSON.stringify(resultadoErro, null, 2));

//Passo 4: Host simulado - tratamento do resultado e síntese fundamentada no DTO
function textoDoResultado(resultado: any): string {
    const bloco = resultado.content?.find((item: any) => item.type === "text");
    return bloco?.text ?? "";
}

function sintetizar(resultado: any): string {
    const texto = textoDoResultado(resultado);

    if (resultado.isError) {
        if (texto.includes("não encontrado")) {
            return `Não encontrei esse Pokémon. Confira o nome e tente de novo. (${texto})`;
        }
        return `Não consegui consultar agora. Tente novamente mais tarde. (${texto})`;
    }

    const dto = JSON.parse(texto);
    const alturaMetros = (dto.height / 10).toFixed(1).replace(".", ",");
    const pesoKg = (dto.weight / 10).toFixed(1).replace(".", ",");
    return `${dto.name} é do tipo ${dto.types.join(", ")}, mede ${alturaMetros} m e pesa ${pesoKg} kg.`;
}

console.log("Fluxo feliz - síntese do host:", sintetizar(resultado));
console.log("A1 - síntese do host:", sintetizar(resultadoErro));

const resultadoSimuladoA2 = {
    content: [{ type: "text", text: "A PokeAPI demorou demais para responder. Tente novamente mais tarde." }],
    isError: true,
};
console.log("A2 - síntese do host (resultado simulado):", sintetizar(resultadoSimuladoA2));

const nomeExtraidoDaPergunta: string | null = null;
if (!nomeExtraidoDaPergunta) {
    console.log("A3 - decisão do host: pergunta sem nome de Pokémon, nenhuma chamada feita. Resposta: Qual Pokémon você quer consultar?");
}


await cliente.close();