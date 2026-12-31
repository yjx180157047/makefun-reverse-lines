// First to pass v1.1: reverse the lines of a file (Node 22, no dependencies).
// Input path is argv[2], result to stdout; also handles /input -> /output and stdin.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
function run(s: string): string {
  if (s === "") return "";
  const lines = s.split("\n");
  if (lines[lines.length - 1] === "") lines.pop();
  return lines.reverse().join("\n") + "\n";
}
if (process.argv[2]) {
  process.stdout.write(run(readFileSync(process.argv[2], "utf8")));
} else if (existsSync("/input")) {
  mkdirSync("/output", { recursive: true });
  for (const f of readdirSync("/input"))
    writeFileSync("/output/" + f.replace(/\.in$/, ".out"), run(readFileSync("/input/" + f, "utf8")));
} else {
  let s = "";
  process.stdin.on("data", (d) => (s += d)).on("end", () => process.stdout.write(run(s)));
}
