// https://adventofcode.com/2026/day/1
import { readFileSync } from "node:fs";

function part1(data) {
  let lines = data.split("\n");
  let countDict = {};
  for (const line of lines) {
    countDict[line] = (countDict[line] || 0) + 1;
  }
  const sortedKeys = Object.keys(countDict).sort((a, b) => countDict[b] - countDict[a]);

  return sortedKeys[0] * sortedKeys[1] * sortedKeys[2];
}

function part2(data) {
  let lines = data.split("\n");
  let countDict = {};
  for (const line of lines) {
    countDict[line] = (countDict[line] || 0) + 1;
  }
  const sortedKeys = Object.keys(countDict).sort((a, b) => countDict[a] - countDict[b]);

  return sortedKeys[0] * sortedKeys[1] * sortedKeys[2];
}

for (const name of ["example.txt", "input.txt"]) {
  const data = readFileSync(`${import.meta.dirname}/${name}`, "utf8").replace(/\r/g, "").trim();
  if (data) console.log(`${name.padEnd(12)} partie 1 : ${part1(data)}   partie 2 : ${part2(data)}`);
}
