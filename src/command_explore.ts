import type { State } from "./state.js";

export async function commandExplore(state: State, area: string) {
    const location = await state.pokeapi.fetchLocation(area);

    console.log(`Exploring ${area}...`)
    console.log("Found Pokemon:")
    location.pokemon_encounters?.map((i) => console.log(`- ${i.pokemon.name}`))
}