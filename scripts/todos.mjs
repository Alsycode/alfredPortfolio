// Lists every {{TODO ...}} placeholder in src/ so nothing is forgotten before launch.
// Usage: npm run todos
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = join(import.meta.dirname, "..");
const hits = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (/\.(ts|tsx|md|mdx)$/.test(name)) {
      readFileSync(path, "utf8")
        .split("\n")
        .forEach((line, i) => {
          for (const m of line.matchAll(/\{\{TODO:?\s*([^}]*)\}\}/g)) {
            hits.push(`${relative(root, path)}:${i + 1}  ${m[1].trim()}`);
          }
        });
    }
  }
}

walk(join(root, "src"));
console.log(hits.length ? hits.join("\n") : "No TODO placeholders left.");
console.log(`\n${hits.length} placeholder(s).`);
