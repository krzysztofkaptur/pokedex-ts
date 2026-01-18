import { test, describe, expect } from "vitest";
import { cleanInput } from "./repl";

describe.each([
    {
        input: "  hello  world  ",
        expected: ["hello", "world"],
    },
    {
        input: "Charmander Bulbasaur PIKACHU",
        expected: ["charmander", "bulbasaur", "pikachu"],
    },
    {
        input: "\t  hello\tworld\n",
        expected: ["hello", "world"],
    },
    {
        input: "ONE   two    ThReE",
        expected: ["one", "two", "three"],
    },
    {
        input: "   singleword   ",
        expected: ["singleword"],
    },
    {
        input: "",
        expected: [],
    },
    {
        input: "   ",
        expected: [],
    },
])("cleanInput($input)", ({ input, expected }) => {
  test(`Expected: ${expected}`, () => {
    const actual = cleanInput(input)

    expect(actual).toHaveLength(expected.length);
    for (const i in expected) {
      expect(actual[i]).toBe(expected[i]);
    }
  });
});