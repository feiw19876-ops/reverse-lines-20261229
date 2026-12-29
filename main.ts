import { readFileSync } from "node:fs";

const input = readFileSync(0, "utf8");
const lines = input.split(/\r\n|\n/);

if (lines.length > 0 && lines[lines.length - 1] === "") {
  lines.pop();
}

if (lines.length === 0) {
  process.stdout.write("");
} else {
  process.stdout.write(lines.reverse().join("\n") + "\n");
}