import { getCommands } from "./get_commands.js";
import { State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .filter((word) => word !== "");
}

export function startREPL(state: State) {
    state.readline.prompt()
    state.readline.on("line", async (input) => {
        const [command, ...args] = cleanInput(input)

        await getCommands()[command].callback(state, ...args)

        state.readline.prompt()
    })
}