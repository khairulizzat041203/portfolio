// Lists every missing fact in src/content.ts. Run: npm run placeholders
import * as content from "../src/content.ts";

const found = [];
function walk(value, path) {
  if (typeof value === "string") {
    if (value.startsWith("[ADD:")) found.push(`${value}  (${path})`);
  } else if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) walk(child, path ? `${path}.${key}` : key);
  }
}
walk({ ...content }, "");

console.log(found.length ? `${found.length} still to add:\n${found.join("\n")}` : "Nothing missing.");
