import type { State } from "./state";

export async function commandInspect(state: State, pokemonName: string) {
    if(state.pokedex?.[pokemonName]) {
        console.log(state.pokedex[pokemonName]) 
    } else {
        console.log("No pokemon found")
    }
}