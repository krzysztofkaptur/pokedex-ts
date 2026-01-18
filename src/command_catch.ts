import type { State } from "./state.js";

export async function commandCatch(state: State, pokemonName: string) {
    const pokemon = await state.pokeapi.fetchPokemon(pokemonName);

    console.log(`Throwing a Pokeball at ${pokemonName}...`)

    if(Math.random() < 0.5) {
        console.log(`${pokemon.name} escaped!`)
    } else {
        console.log(`${pokemon.name} was caught!`)
        state.pokedex[pokemon.name] = pokemon
    }
}