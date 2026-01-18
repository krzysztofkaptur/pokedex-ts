import { commandHelp } from "./command_help.js";
import { commandExit } from "./command_exit.js";
import { commandMap } from "./command_map.js";
import { commandMapb } from "./command_mapb.js";
import type { CLICommand } from "./state.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { inspect } from "node:util";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },
    map: {
      name: "map",
      description: "Displays 20 locations",
      callback: commandMap
    },
    mapb: {
      name: "mapb",
      description: "Displays previous 20 locations",
      callback: commandMapb
    },
    explore: {
      name: "explore",
      description: "Displays pokemons in specific location",
      callback: commandExplore
    },
    catch: {
      name: "catch",
      description: "Catches a pokemon",
      callback: commandCatch
    },
    inspect: {
      name: "inspect",
      description: "Shows pokemon's details",
      callback: commandInspect
    },
    pokedex: {
      name: "pokedex",
      description: "Shows all caught pokemons",
      callback: commandPokedex
    }
  };
}
