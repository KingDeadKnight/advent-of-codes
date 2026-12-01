// Crée le dossier du jour :  node aoc.js          (jour courant)
//                            node aoc.js 3        (jour 3)
//                            node aoc.js 3 2025   (jour 3 de 2025)
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const now = new Date();
const day = Number(process.argv[2] ?? now.getDate());
const year = Number(process.argv[3] ?? now.getFullYear());

const template = `// https://adventofcode.com/${year}/day/${day}
import { readFileSync } from "node:fs";

function part1(data) {
  const lines = data.split("\\n");
  return "";
}

function part2(data) {
  const lines = data.split("\\n");
  return "";
}

for (const name of ["example.txt", "input.txt"]) {
  const data = readFileSync(\`\${import.meta.dirname}/\${name}\`, "utf8").replace(/\\r/g, "").trim();
  if (data) console.log(\`\${name.padEnd(12)} partie 1 : \${part1(data)}   partie 2 : \${part2(data)}\`);
}
`;

const folder = join(import.meta.dirname, String(year), `day${String(day).padStart(2, "0")}`);
mkdirSync(folder, { recursive: true });
for (const name of ["example.txt", "input.txt"]) {
  if (!existsSync(join(folder, name))) writeFileSync(join(folder, name), "");
}
const solution = join(folder, "solution.js");
if (!existsSync(solution)) writeFileSync(solution, template);
console.log(`${solution}\nhttps://adventofcode.com/${year}/day/${day}`);
