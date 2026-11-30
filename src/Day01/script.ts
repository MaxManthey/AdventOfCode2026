import { getInput } from "../util/getInput.ts";

const input = getInput("Day01", "\n");

function parseDocument(document: string[]) {
  const lines = document.map((el) => el.split("   "));

  return lines;
}

function part1(document: string[]) {
  return parseDocument(document) + "\nHi :)";
}

function part2(document: string[]) {
  return document + "\nBye :)";
}

console.log("PART 1:\n", part1(input));
// console.log("\n\n PART 2:\n", part2(input));
