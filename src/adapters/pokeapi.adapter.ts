//1. Importando os types RawAPI e PokemonDTO para saida dos dados

import type { RawAPI } from "../types/pokeapi-raw.js";
import type { PokemonDTO } from "../dtos/pokemon.dto.js";

// 1. Função que faz a busca na PokeAPI, recebe nome como parametro e promete devolver um PokemonDTO

export async function buscarPokemonAPI(nome:string):Promise<PokemonDTO>{
    const TIMEOUT_POKEAPI_MS = 5000;
    const nomePokemon = nome.trim().toLowerCase();    
    
    if(!nomePokemon){
        throw new Error('O nome não pode ser vazio')
    };
    
    const urlConsulta = `https://pokeapi.co/api/v2/pokemon/${nomePokemon}`

    //1. Fetch faz a consulta a PokeAPI
    let resposta : Response;
    try {
        resposta = await fetch(urlConsulta,{
            signal: AbortSignal.timeout(TIMEOUT_POKEAPI_MS)
        });    
    } catch (erro) {
        if(erro instanceof Error && erro.name === 'TimeoutError'){
            throw new Error ('A PokeAPI demorou demais para responder. Tente novamente mais tarde')
        }
        throw new Error('A PokeAPI está indisponível no momento. Tente mais tarde')
    }
    

    //2. trata erro 404 da pokeAPI antes de converter
    if(!resposta.ok){
        if(resposta.status === 404){
            throw new Error(`Pokemon não encontrado: ${nomePokemon}`)
        }
        throw new Error(`Erro na PokeAPI: status ${resposta.status}`)
    }

    //3. Extraindo o JSON raw
    const pokemonRaw: RawAPI = await resposta.json();

    //4.Mapeia para o DTO 
    const pokemonDTO: PokemonDTO = {
        name: pokemonRaw.name,
        height: pokemonRaw.height,
        weight: pokemonRaw.weight,
        types: pokemonRaw.types.map((t)=>t.type.name)
    };

return pokemonDTO
}

