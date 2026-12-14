import {buscarPokemonAPI} from '../src/adapters/pokeapi.adapter.js'
//Teste do Adapter: npx tsx teste/buscarPokemonTeste.ts

//1. Tesde de sucesso
const nome = ' Pikachu ';
const resposta = await buscarPokemonAPI(nome);
console.log('Resutlado do Adapter', resposta);

//2. Teste de erro
try {
    const respostaErroBusca = await buscarPokemonAPI("Pikachuu");
    console.log('Resposta de erro: ', respostaErroBusca)
} catch (error) {
    console.error('Erro retornado pela API: ', error);
};

//3. Teste de erro nome vazio
try {
    const nomeVazio = ' ';
    const respostaGenerica = await buscarPokemonAPI(nomeVazio);
} catch (error) {
    console.error('Erro de nome vazio: ', error);
}