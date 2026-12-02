import { getInput } from "../util/getInput.ts";

const input = getInput("Day02", "");

const waypoints = ["r", "o", "y", "g", "b", "v"];
const waypointLen = waypoints.length;

function getNextPos(pos: number) {
  if (pos + 1 < waypointLen) return pos + 1;
  return 0;
}

function part1(program: string[]) {
  let distance = 0;
  let pos = 0;
  for (const step of program) {
    pos = getNextPos(pos);
    distance += 1;
    while (step !== waypoints[pos]) {
      pos = getNextPos(pos);
      distance += 1;
    }
  }
  return distance;
}

function part2(document: string[]) {
  const sorted = document.sort();
  let distance = 0;
  let currentWp = sorted[0];
  for (let i = 0; i < sorted.length; ++i) {
    if (i + 1 < sorted.length && currentWp !== sorted[i + 1]) {
      if (currentWp === "g") distance += 4;
      else distance += 5;
      currentWp = sorted[i + 1];
    } else {
      distance += 6;
    }
  }
  return distance;
}

console.log("PART 1:", part1(input));
console.log("\n\nPART 2:", part2(input));
