import { createInterface, type Interface } from "readline";
import { getCommands } from "./get_commands.js";
import { PokeAPI } from "./pokeapi.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  readline: Interface;
  commands: Record<string, CLICommand>;
  pokeapi: PokeAPI;
  nextLocationsURL: string | null;
  prevLocationsURL: string | null;
  pokedex: Record<string, any>;
};

export function initState(cacheInterval: number): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  const api = new PokeAPI(cacheInterval)

  return {
    readline: rl,
    commands: getCommands(),
    pokeapi: api,
    nextLocationsURL: null,
    prevLocationsURL: null,
    pokedex: {}
  };
}