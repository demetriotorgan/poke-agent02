// DTO da V1 — UC01 (Dia 1)
// Contrato enxuto de saida.Só fato, nenhuma interpretação.
// height e weight guardam os números CRUS da PokeAPI:
// height em decímetros (4 = 0,4 m) e weight em hectogramas (60 = 6,0 kg).
// A conversão para "0,4 m / 6 kg" é papel da síntese do Quati (RF04).
export interface PokemonDTO {
  name: string;
  height: number;
  weight: number;
  types: string[];
}

// Contrato de entrada da ferramenta get-pokemon-data
export interface GetPokemonDataInput {
  name: string;
}