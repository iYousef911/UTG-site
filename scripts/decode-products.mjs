import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
for (const dir of ["public/assets/products", "public/assets/games"]) {
for (const f of readdirSync(dir)) {
  if (f.endsWith(".jpg.b64")) {
    writeFileSync(join(dir, f.slice(0, -4)), Buffer.from(readFileSync(join(dir, f), "utf8"), "base64"));
  }
}
}
console.log("decoded product + game images");
