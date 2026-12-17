import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const cliente =  new Client({
    name: "poke-agent-cliente-teste",
    version: "1.0.0"
});

const transporte = new StdioClientTransport({
    command: "node",
    args:["dist/index.js"]
});

//Passo 1: Cliente conecntando ao servidor MCP
await cliente.connect((transporte));

const servidor = cliente.getServerVersion();
console.log("Conectado ao servidor: ", servidor);

//Passo 2: Listando ferramentas - Tool list
const {tools} = await cliente.listTools();
console.log("Ferramentas anunciadas");
console.log(JSON.stringify(tools, null,2));

//Passo 3: faznedo - Toll call
const resultado = await cliente.callTool({
    name:"get-pokemon-data",
    arguments: {name: "pikachu"},
});
console.log("Resultado da chamada: ");
console.log(JSON.stringify(resultado, null,2));

//Passo 3: Caminho do erro
const resultadoErro = await cliente.callTool({
    name:'get-pokemon-data',
    arguments:{name:'pikachuu'}
});
console.log('Resultado da chamada de erro: ');
console.log(JSON.stringify(resultadoErro, null, 2));

await cliente.close();