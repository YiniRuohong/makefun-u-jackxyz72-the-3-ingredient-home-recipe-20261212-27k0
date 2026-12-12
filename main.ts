import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const entry: string =
  "Spaghetti, butter, parmesan: brown the butter till it smells like hazelnuts, loosen with pasta water off heat - a $3 bowl that tastes like a $90 check.";

const outPath: string = resolve(
  process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt",
);

if (entry.length < 1 || entry.length > 199) {
  throw new Error(`entry length out of range: ${entry.length}`);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry + "\n", "utf8");

console.log(entry.length);