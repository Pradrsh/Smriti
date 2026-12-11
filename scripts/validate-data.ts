import fs from "node:fs";
import path from "node:path";
import { AttackSchema } from "../src/lib/schema";

const ATTACKS_DIR = path.join(process.cwd(), "src", "data", "attacks");
const PUBLIC_DIR = path.join(process.cwd(), "public");

const files = fs
  .readdirSync(ATTACKS_DIR)
  .filter((f) => f.endsWith(".json"))
  .sort();

let hasError = false;

for (const file of files) {
  const raw = fs.readFileSync(path.join(ATTACKS_DIR, file), "utf-8");
  const json = JSON.parse(raw);
  const res = AttackSchema.safeParse(json);
  if (!res.success) {
    console.error(`❌ ${file} failed schema validation:`, res.error.format());
    hasError = true;
    continue;
  }

  for (const img of res.data.images) {
    if (img.src.startsWith("/")) {
      const diskPath = path.join(PUBLIC_DIR, img.src);
      if (!fs.existsSync(diskPath)) {
        console.error(`❌ ${file}: missing local image ${img.src}`);
        hasError = true;
      }
    }
  }

  console.log(`✓ ${file} (${res.data.sources.length} sources, ${res.data.people.length} people, ${res.data.images.length} images)`);
}

if (hasError) {
  process.exit(1);
}
console.log(`\nValidated ${files.length} attack entries successfully.`);
