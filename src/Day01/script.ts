import { getInput } from "../util/getInput.ts";

const input = getInput("Day01", "\n");

interface Things {
  [key: string]: number;
}

function parseDocument(document: string[]) {
  const allThings: Things = {};

  for (const item of document) {
    if (item in allThings) {
      allThings[item] += 1;
    } else {
      allThings[item] = 1;
    }
  }

  return Object.entries(allThings).sort((a, b) => b[1] - a[1]);
}

function part1(document: string[]) {
  const sortedThings = parseDocument(document);

  return (
    parseInt(sortedThings[0][0]) *
    parseInt(sortedThings[1][0]) *
    parseInt(sortedThings[2][0])
  );
}

function part2(document: string[]) {
  const sortedThings = parseDocument(document);

  return (
    parseInt(sortedThings[sortedThings.length - 1][0]) *
    parseInt(sortedThings[sortedThings.length - 2][0]) *
    parseInt(sortedThings[sortedThings.length - 3][0])
  );
}

console.log("PART 1:\n", part1(input));
console.log("\n\n PART 2:\n", part2(input));
